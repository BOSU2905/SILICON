import { memo, useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { QualityProfile } from './qualityTier';
import { disposeResourceLists, disposeWorldObject3D } from './worldDisposal';

export interface ChapterFiveStudioAtmosphereProps {
  readonly isFinale: boolean;
  readonly qualityProfile: QualityProfile;
  readonly pointerNdcRef: React.RefObject<{ x: number; y: number }>;
}

interface TraceSpec {
  readonly y: number;
  readonly z: number;
  readonly phase: number;
  readonly speed: number;
  readonly dir: 1 | -1;
  readonly length: number;
}

function deterministicUnit(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Shared darkroom architectural studio backdrop with 3-tier adaptive complexity
 * and subtle delayed pointer reactivity (3–4 lean draw calls total).
 */
export const ChapterFiveStudioAtmosphere = memo(
  function ChapterFiveStudioAtmosphere({
    isFinale,
    qualityProfile,
    pointerNdcRef,
  }: ChapterFiveStudioAtmosphereProps) {
    const rootRef = useRef<THREE.Group>(null);
    const linesGroupRef = useRef<THREE.Group>(null);
    const tracesMeshRef = useRef<THREE.InstancedMesh>(null);

    const elapsedRef = useRef(0);
    const alphaBlendRef = useRef(isFinale ? 0.36 : 1);
    const isFinaleRef = useRef(isFinale);
    isFinaleRef.current = isFinale;

    const smoothedPointerRef = useRef(new THREE.Vector2(0, 0));
    const scratchObj = useMemo(() => new THREE.Object3D(), []);

    const {
      studioMoteCount,
      studioTraceCount,
      studioConnectionCount,
      enablePointerEnvironment,
    } = qualityProfile;

    const traceSpecs = useMemo<readonly TraceSpec[]>(() => {
      const list: TraceSpec[] = [];
      for (let i = 0; i < studioTraceCount; i += 1) {
        const u1 = deterministicUnit(i * 3 + 1);
        const u2 = deterministicUnit(i * 3 + 2);
        const u3 = deterministicUnit(i * 3 + 3);
        const sideY = i % 2 === 0 ? 1 : -1;
        list.push({
          y: sideY * (1.45 + u1 * 2.9),
          z: -4.6 - u2 * 6.4,
          phase: u3,
          speed: 0.03 + u1 * 0.025,
          dir: i % 3 === 0 ? -1 : 1,
          length: 0.52 + u2 * 1.15,
        });
      }
      return list;
    }, [studioTraceCount]);

    const resources = useMemo(() => {
      // 1. Floating studio micro-motes with soft delayed pointer displacement
      const positions = new Float32Array(studioMoteCount * 3);
      const phases = new Float32Array(studioMoteCount);
      const weights = new Float32Array(studioMoteCount);

      for (let i = 0; i < studioMoteCount; i += 1) {
        let x = (deterministicUnit(i * 7 + 11) - 0.5) * 26;
        const y = (deterministicUnit(i * 7 + 13) - 0.48) * 11.8;
        const z = -1.6 - deterministicUnit(i * 7 + 17) * 14.5;

        if (Math.abs(x) < 3.4 && Math.abs(y) < 2.2 && z > -4.6) {
          x += x >= 0 ? 3.8 : -3.8;
        }

        positions[i * 3] = x;
        positions[i * 3 + 1] = y;
        positions[i * 3 + 2] = z;
        phases[i] = deterministicUnit(i * 7 + 19) * Math.PI * 2;
        weights[i] = 0.45 + deterministicUnit(i * 7 + 23) * 0.55;
      }

      const motesGeo = new THREE.BufferGeometry();
      motesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      motesGeo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
      motesGeo.setAttribute('aWeight', new THREE.BufferAttribute(weights, 1));

      const motesMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTime: { value: 0 },
          uMasterAlpha: { value: 1 },
          uPointerPos: { value: new THREE.Vector2(0, 0) },
          uPointerEnabled: { value: enablePointerEnvironment ? 1 : 0 },
          uColor: { value: new THREE.Color('#d2d8e2') },
        },
        vertexShader: `
          attribute float aPhase;
          attribute float aWeight;
          uniform float uTime;
          uniform vec2 uPointerPos;
          uniform float uPointerEnabled;
          varying float vAlpha;

          void main() {
            vec3 pos = position;
            pos.x += sin(uTime * 0.16 + aPhase) * 0.28;
            pos.y += cos(uTime * 0.13 + aPhase * 1.3) * 0.22;

            vec2 worldCursor = uPointerPos * vec2(8.5, 4.4);
            vec2 delta = pos.xy - worldCursor;
            float distToCursor = length(delta) + 0.001;
            float influence = uPointerEnabled * exp(-distToCursor * 0.26);
            pos.xy += (delta / distToCursor) * influence * 0.38;

            vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
            gl_Position = projectionMatrix * mvPosition;

            float dist = max(1.5, -mvPosition.z);
            gl_PointSize = clamp((21.0 / dist) * (0.7 + aWeight * 0.45), 1.3, 3.3);

            float fade = smoothstep(23.0, 4.0, dist);
            vAlpha = fade * (0.14 + aWeight * 0.19 + influence * 0.12);
          }
        `,
        fragmentShader: `
          uniform float uMasterAlpha;
          uniform vec3 uColor;
          varying float vAlpha;

          void main() {
            vec2 uv = gl_PointCoord - vec2(0.5);
            float d = length(uv);
            if (d > 0.5) discard;
            float soft = 1.0 - smoothstep(0.2, 0.5, d);
            gl_FragColor = vec4(uColor, vAlpha * soft * uMasterAlpha);
          }
        `,
      });

      // 2. Architectural floor datum, deep vertical plumbs & spatial connection strokes
      const datumPts: number[] = [];
      const floorY = -3.38;
      for (let x = -12; x <= 12; x += 3) {
        datumPts.push(x, floorY, 2.5, x, floorY, -15.0);
      }
      for (let z = -15; z <= 2; z += 3.4) {
        datumPts.push(-12.5, floorY, z, 12.5, floorY, z);
      }
      for (const px of [-9.2, -5.4, -1.8, 1.8, 5.4, 9.2]) {
        datumPts.push(px, floorY, -10.2, px, 4.2, -10.2);
      }
      // Fine peripheral spatial connections linking deep architectural struts
      for (let c = 0; c < studioConnectionCount; c += 1) {
        const u1 = deterministicUnit(c * 11 + 2);
        const u2 = deterministicUnit(c * 11 + 5);
        const side = c % 2 === 0 ? -1 : 1;
        const ax = side * (4.2 + u1 * 6.8);
        const ay = (u2 - 0.5) * 6.2;
        const az = -6.0 - u1 * 6.5;
        const bx = ax + side * (1.2 + u2 * 1.8);
        const by = ay + (u1 - 0.5) * 1.8;
        const bz = az - 1.4;
        datumPts.push(ax, ay, az, bx, by, bz);
      }

      const datumGeo = new THREE.BufferGeometry();
      datumGeo.setAttribute('position', new THREE.Float32BufferAttribute(datumPts, 3));
      const datumMat = new THREE.LineBasicMaterial({
        color: '#525a6c',
        transparent: true,
        opacity: 0.14,
      });

      // 3. Slow peripheral horizontal computational traces
      const tracesGeo = new THREE.BoxGeometry(1, 0.015, 0.015);
      const tracesMat = new THREE.MeshBasicMaterial({
        color: '#7c8596',
        transparent: true,
        opacity: 0.24,
      });

      return {
        motesGeo,
        motesMat,
        datumGeo,
        datumMat,
        tracesGeo,
        tracesMat,
      };
    }, [enablePointerEnvironment, studioConnectionCount, studioMoteCount]);

    useEffect(() => {
      const root = rootRef.current;
      return () => {
        disposeWorldObject3D(root);
        disposeResourceLists(
          [resources.motesGeo, resources.datumGeo, resources.tracesGeo],
          [resources.motesMat, resources.datumMat, resources.tracesMat],
        );
      };
    }, [resources]);

    useFrame((_, rawDelta) => {
      const dt = Math.min(rawDelta, 0.05);
      elapsedRef.current += dt;

      const targetAlpha = isFinaleRef.current ? 0.36 : 1.0;
      alphaBlendRef.current +=
        (targetAlpha - alphaBlendRef.current) * (1 - Math.exp(-dt * 3.5));

      if (enablePointerEnvironment) {
        const px = pointerNdcRef.current?.x ?? 0;
        const py = pointerNdcRef.current?.y ?? 0;
        const lagFactor = 1 - Math.exp(-dt * 3.4);
        smoothedPointerRef.current.x += (px - smoothedPointerRef.current.x) * lagFactor;
        smoothedPointerRef.current.y += (py - smoothedPointerRef.current.y) * lagFactor;
      } else {
        smoothedPointerRef.current.set(0, 0);
      }

      const alpha = alphaBlendRef.current;
      resources.motesMat.uniforms.uTime.value = elapsedRef.current;
      resources.motesMat.uniforms.uMasterAlpha.value = alpha;
      resources.motesMat.uniforms.uPointerPos.value.copy(smoothedPointerRef.current);
      resources.motesMat.uniforms.uPointerEnabled.value = enablePointerEnvironment ? 1 : 0;

      resources.datumMat.opacity = 0.14 * alpha;
      resources.tracesMat.opacity = 0.24 * alpha;

      if (linesGroupRef.current && enablePointerEnvironment) {
        linesGroupRef.current.position.x = -smoothedPointerRef.current.x * 0.22;
        linesGroupRef.current.position.y = -smoothedPointerRef.current.y * 0.14;
      }

      const tracesMesh = tracesMeshRef.current;
      if (tracesMesh) {
        const span = 22.0;
        const ptrYShift = enablePointerEnvironment
          ? -smoothedPointerRef.current.y * 0.18
          : 0;
        for (let i = 0; i < traceSpecs.length; i += 1) {
          const spec = traceSpecs[i];
          const progress =
            ((spec.phase + elapsedRef.current * spec.speed) % 1 + 1) % 1;
          const x = (progress - 0.5) * span * spec.dir;
          const edgeFade = Math.sin(progress * Math.PI);
          scratchObj.position.set(x, spec.y + ptrYShift * ((i % 3) * 0.3 + 0.4), spec.z);
          scratchObj.rotation.set(0, 0, 0);
          scratchObj.scale.set(spec.length * (0.4 + 0.6 * edgeFade), 1, 1);
          scratchObj.updateMatrix();
          tracesMesh.setMatrixAt(i, scratchObj.matrix);
        }
        tracesMesh.instanceMatrix.needsUpdate = true;
      }
    });

    return (
      <group ref={rootRef} name="chapter-five-studio-atmosphere">
        <points
          geometry={resources.motesGeo}
          material={resources.motesMat}
          frustumCulled={false}
        />
        <group ref={linesGroupRef}>
          <lineSegments
            geometry={resources.datumGeo}
            material={resources.datumMat}
            frustumCulled={false}
          />
        </group>
        <instancedMesh
          ref={tracesMeshRef}
          args={[resources.tracesGeo, resources.tracesMat, studioTraceCount]}
          frustumCulled={false}
        />
      </group>
    );
  },
);
