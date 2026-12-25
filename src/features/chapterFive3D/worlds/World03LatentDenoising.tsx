import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { disposeResourceLists, disposeWorldObject3D } from '../worldDisposal';
import type { WorldTransitionRole } from '../worldTypes';

export interface World03LatentDenoisingProps {
  readonly genStepRef: React.MutableRefObject<number>;
  readonly genPaused: boolean;
  readonly noiseCount?: number;
  readonly onAutoStepSample: (stepT: number) => void;
  readonly opacityFactorRef: React.RefObject<number>;
  readonly transitionRoleRef?: React.RefObject<WorldTransitionRole>;
}

const SLICE_COUNT = 7;
const SHARDS_PER_SLICE = 52;
const TOTAL_SHARDS = SLICE_COUNT * SHARDS_PER_SLICE; // 364

interface ShardSpec {
  readonly sliceIdx: number;
  readonly targetX: number;
  readonly targetY: number;
  readonly targetZ: number;
  readonly targetRotX: number;
  readonly targetRotY: number;
  readonly targetRotZ: number;
  readonly targetScaleX: number;
  readonly noiseX: number;
  readonly noiseY: number;
  readonly noiseZ: number;
  readonly noiseRotX: number;
  readonly noiseRotY: number;
  readonly noiseRotZ: number;
  readonly curlSign: number;
}

function hash01(seed: number): number {
  const x = Math.sin(seed * 27.193 + 91.47) * 43758.5453;
  return x - Math.floor(x);
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const u = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return u * u * (3 - 2 * u);
}

export function World03LatentDenoising({
  genStepRef,
  genPaused,
  noiseCount = 780,
  onAutoStepSample,
  opacityFactorRef,
  transitionRoleRef,
}: World03LatentDenoisingProps) {
  const rootRef = useRef<THREE.Group>(null);
  const sculptureGroupRef = useRef<THREE.Group>(null);
  const shardsMeshRef = useRef<THREE.InstancedMesh>(null);
  const coreRibsMeshRef = useRef<THREE.InstancedMesh>(null);
  const slicesGroupRef = useRef<THREE.Group>(null);

  const genPausedRef = useRef(genPaused);
  genPausedRef.current = genPaused;
  const wasPausedRef = useRef(genPaused);
  const onSampleRef = useRef(onAutoStepSample);
  onSampleRef.current = onAutoStepSample;

  const autoClockRef = useRef(0.4);
  const lastSampleEmitRef = useRef(0);
  const elapsedRef = useRef(0);

  const scratchObj = useMemo(() => new THREE.Object3D(), []);
  const scratchColor = useMemo(() => new THREE.Color(), []);
  const noiseShardColor = useMemo(() => new THREE.Color('#3b424f'), []);
  const orderedShardColor = useMemo(() => new THREE.Color('#eef1f6'), []);

  const shardSpecs = useMemo<readonly ShardSpec[]>(() => {
    const list: ShardSpec[] = [];
    for (let s = 0; s < SLICE_COUNT; s += 1) {
      const sliceNorm = s / (SLICE_COUNT - 1) - 0.5; // -0.5 .. +0.5
      const zBase = sliceNorm * 4.4;
      // Architectural cantilevered vaulted arch aperture widens cleanly toward midplane
      const archSpan = 1.95 - Math.abs(sliceNorm) * 0.65;
      const archHeight = 1.28 - Math.abs(sliceNorm) * 0.42;

      for (let k = 0; k < SHARDS_PER_SLICE; k += 1) {
        const idx = s * SHARDS_PER_SLICE + k;
        const frac = k / SHARDS_PER_SLICE;
        let tx = 0;
        let ty = 0;
        let tz = zBase;
        let rX = 0;
        let rY = 0;
        let rZ = 0;
        let sx = 1;

        if (k < 34) {
          // Sweeping hyperbolic vaulted ribs
          const ribU = (k / 33) * Math.PI * 1.4 - Math.PI * 0.2;
          const mirrorSign = k % 2 === 0 ? 1 : -1;
          tx = Math.cos(ribU) * archSpan * 0.92;
          ty = Math.sin(ribU) * archHeight * 0.88 - 0.28 + mirrorSign * 0.04;
          rZ = ribU + Math.PI * 0.5;
          sx = 0.85 + 0.35 * Math.cos(sliceNorm * Math.PI);
        } else {
          // Longitudinal structural spine flutes spanning across Z slices
          const spineIdx = k - 34;
          const theta = (spineIdx / 18) * Math.PI * 2;
          const r = 0.48 + (spineIdx % 3) * 0.22;
          tx = Math.cos(theta) * r;
          ty = Math.sin(theta) * r * 0.72;
          tz = zBase + ((spineIdx % 2) - 0.5) * 0.22;
          rY = Math.PI * 0.5;
          sx = 1.15;
        }

        const nRadius = 1.1 + hash01(idx * 7 + 1) * 2.9;
        const nTheta = hash01(idx * 7 + 2) * Math.PI * 2;
        const nPhi = (hash01(idx * 7 + 3) - 0.5) * Math.PI;

        list.push({
          sliceIdx: s,
          targetX: tx,
          targetY: ty,
          targetZ: tz,
          targetRotX: rX,
          targetRotY: rY,
          targetRotZ: rZ,
          targetScaleX: sx,
          noiseX: Math.cos(nTheta) * Math.cos(nPhi) * nRadius,
          noiseY: Math.sin(nPhi) * nRadius * 0.82,
          noiseZ: Math.sin(nTheta) * Math.cos(nPhi) * nRadius * 1.1,
          noiseRotX: hash01(idx * 7 + 4) * Math.PI * 2,
          noiseRotY: hash01(idx * 7 + 5) * Math.PI * 2,
          noiseRotZ: hash01(idx * 7 + 6) * Math.PI * 2,
          curlSign: frac > 0.5 ? 1 : -1,
        });
      }
    }
    return list;
  }, []);

  const resources = useMemo(() => {
    // 1. Spacetime slice perimeter brackets (7 parallel architectural frames)
    const slicePts: number[] = [];
    const halfW = 2.45;
    const halfH = 1.55;
    const corner = 0.42;
    for (let s = 0; s < SLICE_COUNT; s += 1) {
      const z = (s / (SLICE_COUNT - 1) - 0.5) * 4.4;
      // 4 crisp corner L-brackets per spacetime slice
      const corners = [
        [-halfW, halfH, 1, -1],
        [halfW, halfH, -1, -1],
        [-halfW, -halfH, 1, 1],
        [halfW, -halfH, -1, 1],
      ];
      for (const [cx, cy, dx, dy] of corners) {
        slicePts.push(cx, cy, z, cx + dx * corner, cy, z);
        slicePts.push(cx, cy, z, cx, cy + dy * corner, z);
      }
    }
    const slicesGeo = new THREE.BufferGeometry();
    slicesGeo.setAttribute('position', new THREE.Float32BufferAttribute(slicePts, 3));
    const slicesMat = new THREE.LineBasicMaterial({
      color: '#6b7280',
      transparent: true,
      opacity: 0.28,
    });

    // 2. 364 Anisotropic architectural beams (never spheres/cubes)
    const shardGeo = new THREE.BoxGeometry(0.32, 0.068, 0.082);
    const shardMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      metalness: 0.78,
      roughness: 0.26,
      emissive: new THREE.Color('#474f5e'),
      emissiveIntensity: 0.16,
    });

    // 3. 7 Core architectural focal aperture ribs
    const coreRibGeo = new THREE.TorusGeometry(0.68, 0.022, 6, 6);
    const coreRibMat = new THREE.MeshStandardMaterial({
      color: '#d4d8e0',
      metalness: 0.85,
      roughness: 0.22,
      emissive: new THREE.Color('#8e96a6'),
      emissiveIntensity: 0.18,
    });

    // 4. Adaptive isotropic latent noise micro-grains dissolving cleanly as t -> 0
    const safeNoiseCount = Math.max(60, noiseCount);
    const noisePositions = new Float32Array(safeNoiseCount * 3);
    const noiseSeeds = new Float32Array(safeNoiseCount);
    for (let i = 0; i < safeNoiseCount; i += 1) {
      noisePositions[i * 3 + 0] = (hash01(i * 5 + 11) - 0.5) * 6.8;
      noisePositions[i * 3 + 1] = (hash01(i * 5 + 12) - 0.5) * 4.2;
      noisePositions[i * 3 + 2] = (hash01(i * 5 + 13) - 0.5) * 5.6;
      noiseSeeds[i] = hash01(i * 5 + 14) * Math.PI * 2;
    }
    const noiseGeo = new THREE.BufferGeometry();
    noiseGeo.setAttribute('position', new THREE.BufferAttribute(noisePositions, 3));
    noiseGeo.setAttribute('aSeed', new THREE.BufferAttribute(noiseSeeds, 1));
    const noiseMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uNoiseWeight: { value: 1 },
        uOpacity: { value: 1 },
        uColor: { value: new THREE.Color('#b6bdc9') },
      },
      vertexShader: `
        attribute float aSeed;
        uniform float uTime;
        uniform float uNoiseWeight;
        varying float vAlpha;

        void main() {
          vec3 pos = position;
          float jitter = uNoiseWeight;
          pos.x += sin(uTime * 1.4 + aSeed) * 0.18 * jitter;
          pos.y += cos(uTime * 1.1 + aSeed * 1.7) * 0.16 * jitter;
          vec4 mvPosition = modelViewMatrix * vec4(pos * mix(0.65, 1.0, jitter), 1.0);
          gl_Position = projectionMatrix * mvPosition;

          float dist = max(1.5, -mvPosition.z);
          gl_PointSize = clamp((22.0 / dist) * (0.4 + 0.6 * jitter), 1.0, 3.6);
          vAlpha = pow(jitter, 1.25) * 0.52 * smoothstep(20.0, 4.0, dist);
        }
      `,
      fragmentShader: `
        uniform float uOpacity;
        uniform vec3 uColor;
        varying float vAlpha;

        void main() {
          vec2 uv = gl_PointCoord - vec2(0.5);
          float d = length(uv);
          if (d > 0.5) discard;
          float soft = 1.0 - smoothstep(0.24, 0.5, d);
          gl_FragColor = vec4(uColor, vAlpha * soft * uOpacity);
        }
      `,
    });

    return {
      slicesGeo,
      slicesMat,
      shardGeo,
      shardMat,
      coreRibGeo,
      coreRibMat,
      noiseGeo,
      noiseMat,
    };
  }, [noiseCount]);

  useEffect(() => {
    const mesh = shardsMeshRef.current;
    if (mesh) {
      for (let i = 0; i < TOTAL_SHARDS; i += 1) {
        mesh.setColorAt(i, noiseShardColor);
      }
      if (mesh.instanceColor) {
        mesh.instanceColor.needsUpdate = true;
      }
    }
  }, [noiseShardColor]);

  useEffect(() => {
    const root = rootRef.current;
    return () => {
      disposeWorldObject3D(root);
      disposeResourceLists(
        [resources.slicesGeo, resources.shardGeo, resources.coreRibGeo, resources.noiseGeo],
        [resources.slicesMat, resources.shardMat, resources.coreRibMat, resources.noiseMat],
      );
    };
  }, [resources]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    elapsedRef.current += dt;

    // Auto-loop t = 1.0 -> 0.0 when not paused; strictly frozen while scrubbed
    const pausedNow = genPausedRef.current;
    if (pausedNow) {
      wasPausedRef.current = true;
    } else {
      if (wasPausedRef.current) {
        // Resume seamlessly from the user's selected t along denoising ramp
        wasPausedRef.current = false;
        const clampedT = Math.max(0, Math.min(1, genStepRef.current));
        autoClockRef.current = 0.4 + (1 - clampedT) * 6.0;
      }
      const cycle = 9.2;
      autoClockRef.current = (autoClockRef.current + dt) % cycle;
      const ph = autoClockRef.current;

      let computedT: number;
      if (ph < 0.4) {
        computedT = 1.0;
      } else if (ph < 6.4) {
        computedT = 1.0 - smoothstep(0.4, 6.4, ph);
      } else if (ph < 8.0) {
        computedT = 0.0;
      } else {
        computedT = smoothstep(8.0, 9.2, ph);
      }
      genStepRef.current = computedT;

      if (elapsedRef.current - lastSampleEmitRef.current >= 0.095) {
        lastSampleEmitRef.current = elapsedRef.current;
        onSampleRef.current(computedT);
      }
    }

    const t = Math.max(0, Math.min(1, genStepRef.current));
    const coherence = Math.pow(1 - t, 1.5);
    const opacityFactor = Math.max(0, Math.min(1, opacityFactorRef.current ?? 1));
    const role = transitionRoleRef?.current ?? 'steady';

    const dispersion = role === 'entering' ? (1 - opacityFactor) * 0.95 : 0;
    const sliceTraverseZ = role === 'exiting' ? (1 - opacityFactor) * 2.4 : 0;

    if (sculptureGroupRef.current) {
      sculptureGroupRef.current.rotation.y =
        -0.36 + Math.sin(elapsedRef.current * 0.2) * 0.11;
    }

    if (slicesGroupRef.current) {
      slicesGroupRef.current.position.z = sliceTraverseZ;
    }

    resources.slicesMat.opacity = (0.18 + coherence * 0.24) * opacityFactor;
    resources.noiseMat.uniforms.uTime.value = elapsedRef.current;
    resources.noiseMat.uniforms.uNoiseWeight.value = t;
    resources.noiseMat.uniforms.uOpacity.value = opacityFactor;

    const shardOpaque = opacityFactor >= 0.995;
    resources.shardMat.transparent = !shardOpaque;
    resources.shardMat.depthWrite = shardOpaque;
    resources.shardMat.opacity = opacityFactor;

    resources.coreRibMat.transparent = !shardOpaque;
    resources.coreRibMat.depthWrite = shardOpaque;
    resources.coreRibMat.opacity = opacityFactor;

    // 1. Interpolate 364 shards from isotropic disorder -> cantilevered vaulted monument
    const shardsMesh = shardsMeshRef.current;
    if (shardsMesh) {
      const swirl = Math.sin(t * Math.PI) * 0.42;
      const expand = 1 + dispersion;
      for (let i = 0; i < shardSpecs.length; i += 1) {
        const spec = shardSpecs[i];
        const px =
          THREE.MathUtils.lerp(spec.noiseX, spec.targetX, coherence) * expand;
        const py =
          THREE.MathUtils.lerp(spec.noiseY, spec.targetY, coherence) * expand +
          swirl * spec.curlSign * 0.35;
        const pz =
          THREE.MathUtils.lerp(spec.noiseZ, spec.targetZ, coherence) * expand +
          sliceTraverseZ * (0.4 + spec.sliceIdx * 0.12);

        scratchObj.position.set(px, py, pz);
        scratchObj.rotation.set(
          THREE.MathUtils.lerp(spec.noiseRotX, spec.targetRotX, coherence),
          THREE.MathUtils.lerp(spec.noiseRotY, spec.targetRotY, coherence) + swirl * spec.curlSign,
          THREE.MathUtils.lerp(spec.noiseRotZ, spec.targetRotZ, coherence),
        );

        const sX =
          THREE.MathUtils.lerp(0.45, spec.targetScaleX, coherence) * opacityFactor;
        const sYZ = THREE.MathUtils.lerp(0.62, 1.0, coherence) * opacityFactor;
        scratchObj.scale.set(
          Math.max(0.001, sX),
          Math.max(0.001, sYZ),
          Math.max(0.001, sYZ),
        );
        scratchObj.updateMatrix();
        shardsMesh.setMatrixAt(i, scratchObj.matrix);

        scratchColor.copy(noiseShardColor).lerp(orderedShardColor, coherence);
        shardsMesh.setColorAt(i, scratchColor);
      }
      shardsMesh.instanceMatrix.needsUpdate = true;
      if (shardsMesh.instanceColor) {
        shardsMesh.instanceColor.needsUpdate = true;
      }
    }

    // 2. Progressive focal core ribs appearing for t < 0.65
    const coreMesh = coreRibsMeshRef.current;
    if (coreMesh) {
      const corePresence = smoothstep(0.68, 0.08, t) * opacityFactor;
      for (let s = 0; s < SLICE_COUNT; s += 1) {
        const z = (s / (SLICE_COUNT - 1) - 0.5) * 4.4 + sliceTraverseZ;
        const taper = 1 - Math.abs(s / (SLICE_COUNT - 1) - 0.5) * 0.36;
        scratchObj.position.set(0, 0, z);
        scratchObj.rotation.set(0, 0, Math.PI / 6);
        scratchObj.scale.setScalar(Math.max(0.001, corePresence * taper));
        scratchObj.updateMatrix();
        coreMesh.setMatrixAt(s, scratchObj.matrix);
      }
      coreMesh.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={rootRef} name="world03-latent-denoising-field" scale={0.88}>
      <group ref={sculptureGroupRef} rotation={[0.14, -0.36, 0]}>
        <group ref={slicesGroupRef}>
          <lineSegments geometry={resources.slicesGeo} material={resources.slicesMat} />
        </group>

        <instancedMesh
          ref={shardsMeshRef}
          args={[resources.shardGeo, resources.shardMat, TOTAL_SHARDS]}
          frustumCulled={false}
        />

        <instancedMesh
          ref={coreRibsMeshRef}
          args={[resources.coreRibGeo, resources.coreRibMat, SLICE_COUNT]}
          frustumCulled={false}
        />

        <points
          geometry={resources.noiseGeo}
          material={resources.noiseMat}
          frustumCulled={false}
        />
      </group>
    </group>
  );
}
