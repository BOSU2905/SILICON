import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { disposeResourceLists, disposeWorldObject3D } from '../worldDisposal';
import type { NeuralViewMode, WorldTransitionRole } from '../worldTypes';

export interface World02NeuralRadianceProps {
  readonly neuralMode: NeuralViewMode;
  readonly opacityFactorRef: React.RefObject<number>;
  readonly transitionRoleRef?: React.RefObject<WorldTransitionRole>;
}

const FACET_COLS = 16;
const FACET_ROWS = 12;
const FACET_COUNT = FACET_COLS * FACET_ROWS; // 192
const RAY_COUNT = 42;
const RELIEF_W = 5.2;
const RELIEF_H = 3.6;
const EMITTER_LOCAL_POS = new THREE.Vector3(-4.1, 1.55, 2.15);

interface FacetSample {
  readonly px: number;
  readonly py: number;
  readonly pz: number;
  readonly nx: number;
  readonly ny: number;
  readonly nz: number;
  readonly isSparseSample: boolean;
  readonly jitterOffset: number;
  readonly phase: number;
}

interface RaySpec {
  readonly hitX: number;
  readonly hitY: number;
  readonly hitZ: number;
  readonly dirX: number;
  readonly dirY: number;
  readonly dirZ: number;
  readonly length: number;
  readonly phase: number;
  readonly speed: number;
}

function evaluateRelief(u: number, v: number): number {
  const ridge = 0.44 * Math.sin(u * 2.55 + v * 0.85) * Math.cos(v * 2.05 - u * 0.35);
  const dome =
    0.34 * Math.exp(-((u - 0.12) * (u - 0.12) * 2.1 + (v + 0.08) * (v + 0.08) * 2.5));
  const ripple = 0.12 * Math.cos(u * 4.1) * Math.sin(v * 3.0);
  return ridge + dome + ripple;
}

function evaluateNormal(u: number, v: number): [number, number, number] {
  const eps = 0.025;
  const hw = RELIEF_W * 0.5;
  const hh = RELIEF_H * 0.5;
  const dzdu = (evaluateRelief(u + eps, v) - evaluateRelief(u - eps, v)) / (2 * eps * hw);
  const dzdv = (evaluateRelief(u, v + eps) - evaluateRelief(u, v - eps)) / (2 * eps * hh);
  const len = Math.hypot(-dzdu, -dzdv, 1);
  return [-dzdu / len, -dzdv / len, 1 / len];
}

function deterministicSeed(i: number): number {
  const x = Math.sin(i * 19.37 + 4.91) * 43758.5453;
  return x - Math.floor(x);
}

export function World02NeuralRadiance({
  neuralMode,
  opacityFactorRef,
  transitionRoleRef,
}: World02NeuralRadianceProps) {
  const rootRef = useRef<THREE.Group>(null);
  const stageGroupRef = useRef<THREE.Group>(null);
  const facetMeshRef = useRef<THREE.InstancedMesh>(null);
  const photonMeshRef = useRef<THREE.InstancedMesh>(null);
  const reticleMeshRef = useRef<THREE.InstancedMesh>(null);
  const rayLinesRef = useRef<THREE.LineSegments>(null);

  const neuralModeRef = useRef<NeuralViewMode>(neuralMode);
  neuralModeRef.current = neuralMode;

  const reconBlendRef = useRef(neuralMode === 'reconstructed' ? 1 : 0);
  const elapsedRef = useRef(0);

  const scratchObj = useMemo(() => new THREE.Object3D(), []);
  const scratchNormal = useMemo(() => new THREE.Vector3(), []);
  const scratchTarget = useMemo(() => new THREE.Vector3(), []);
  const scratchColor = useMemo(() => new THREE.Color(), []);
  const rawTileColor = useMemo(() => new THREE.Color('#8e96a6'), []);
  const reconTileColor = useMemo(() => new THREE.Color('#d9dee8'), []);

  const facetSamples = useMemo<readonly FacetSample[]>(() => {
    const list: FacetSample[] = [];
    for (let r = 0; r < FACET_ROWS; r += 1) {
      for (let c = 0; c < FACET_COLS; c += 1) {
        const idx = r * FACET_COLS + c;
        const u = ((c + 0.5) / FACET_COLS) * 2 - 1;
        const v = ((r + 0.5) / FACET_ROWS) * 2 - 1;
        const px = u * (RELIEF_W * 0.5);
        const py = v * (RELIEF_H * 0.5);
        const pz = evaluateRelief(u, v);
        const [nx, ny, nz] = evaluateNormal(u, v);
        list.push({
          px,
          py,
          pz,
          nx,
          ny,
          nz,
          isSparseSample: idx % 5 === 0 || (r + c) % 7 === 0,
          jitterOffset: (deterministicSeed(idx + 3) - 0.5) * 0.38,
          phase: deterministicSeed(idx + 9) * Math.PI * 2,
        });
      }
    }
    return list;
  }, []);

  const raySpecs = useMemo<readonly RaySpec[]>(() => {
    const list: RaySpec[] = [];
    for (let i = 0; i < RAY_COUNT; i += 1) {
      const u = (deterministicSeed(i * 5 + 1) * 1.84) - 0.92;
      const v = (deterministicSeed(i * 5 + 2) * 1.82) - 0.91;
      const hitX = u * (RELIEF_W * 0.5);
      const hitY = v * (RELIEF_H * 0.5);
      const hitZ = evaluateRelief(u, v);

      const dx = hitX - EMITTER_LOCAL_POS.x;
      const dy = hitY - EMITTER_LOCAL_POS.y;
      const dz = hitZ - EMITTER_LOCAL_POS.z;
      const len = Math.hypot(dx, dy, dz) || 1;

      list.push({
        hitX,
        hitY,
        hitZ,
        dirX: dx / len,
        dirY: dy / len,
        dirZ: dz / len,
        length: len,
        phase: deterministicSeed(i * 5 + 3),
        speed: 0.42 + deterministicSeed(i * 5 + 4) * 0.32,
      });
    }
    return list;
  }, []);

  const resources = useMemo(() => {
    // 1. Continuous topographic relief shell revealed under RECONSTRUCTED
    const reliefGeo = new THREE.PlaneGeometry(RELIEF_W, RELIEF_H, 48, 34);
    const reliefPos = reliefGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < reliefPos.count; i += 1) {
      const x = reliefPos.getX(i);
      const y = reliefPos.getY(i);
      const u = x / (RELIEF_W * 0.5);
      const v = y / (RELIEF_H * 0.5);
      reliefPos.setZ(i, evaluateRelief(u, v));
    }
    reliefPos.needsUpdate = true;
    reliefGeo.computeVertexNormals();

    const reliefMat = new THREE.MeshStandardMaterial({
      color: '#222732',
      metalness: 0.78,
      roughness: 0.27,
      emissive: new THREE.Color('#2c3240'),
      emissiveIntensity: 0.14,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    });

    // 2. Coarse structural iso-contour cage
    const wireCols = 14;
    const wireRows = 10;
    const wirePts: number[] = [];
    for (let r = 0; r <= wireRows; r += 1) {
      const v = (r / wireRows) * 2 - 1;
      for (let c = 0; c < wireCols; c += 1) {
        const u0 = (c / wireCols) * 2 - 1;
        const u1 = ((c + 1) / wireCols) * 2 - 1;
        wirePts.push(
          u0 * RELIEF_W * 0.5,
          v * RELIEF_H * 0.5,
          evaluateRelief(u0, v) + 0.014,
          u1 * RELIEF_W * 0.5,
          v * RELIEF_H * 0.5,
          evaluateRelief(u1, v) + 0.014,
        );
      }
    }
    for (let c = 0; c <= wireCols; c += 1) {
      const u = (c / wireCols) * 2 - 1;
      for (let r = 0; r < wireRows; r += 1) {
        const v0 = (r / wireRows) * 2 - 1;
        const v1 = ((r + 1) / wireRows) * 2 - 1;
        wirePts.push(
          u * RELIEF_W * 0.5,
          v0 * RELIEF_H * 0.5,
          evaluateRelief(u, v0) + 0.014,
          u * RELIEF_W * 0.5,
          v1 * RELIEF_H * 0.5,
          evaluateRelief(u, v1) + 0.014,
        );
      }
    }
    const wireGeo = new THREE.BufferGeometry();
    wireGeo.setAttribute('position', new THREE.Float32BufferAttribute(wirePts, 3));
    const wireMat = new THREE.LineBasicMaterial({
      color: '#737c8e',
      transparent: true,
      opacity: 0.28,
    });

    // 3. Emitter optical assembly
    const emitterBarrelGeo = new THREE.CylinderGeometry(0.42, 0.5, 0.34, 18, 1, true);
    const emitterOuterRingGeo = new THREE.TorusGeometry(0.44, 0.025, 10, 36);
    const emitterInnerRingGeo = new THREE.TorusGeometry(0.22, 0.018, 10, 28);
    const emitterMat = new THREE.MeshStandardMaterial({
      color: '#2d3340',
      metalness: 0.86,
      roughness: 0.24,
      side: THREE.DoubleSide,
    });

    // 4. Parametric micro-facets & photon/ray primitives
    const facetGeo = new THREE.BoxGeometry(0.28, 0.26, 0.036);
    const facetMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      metalness: 0.72,
      roughness: 0.26,
      emissive: new THREE.Color('#424957'),
      emissiveIntensity: 0.16,
    });

    const rayPositions = new Float32Array(RAY_COUNT * 2 * 3);
    for (let i = 0; i < raySpecs.length; i += 1) {
      const ray = raySpecs[i];
      rayPositions[i * 6 + 0] = EMITTER_LOCAL_POS.x;
      rayPositions[i * 6 + 1] = EMITTER_LOCAL_POS.y;
      rayPositions[i * 6 + 2] = EMITTER_LOCAL_POS.z;
      rayPositions[i * 6 + 3] = ray.hitX;
      rayPositions[i * 6 + 4] = ray.hitY;
      rayPositions[i * 6 + 5] = ray.hitZ;
    }
    const raysGeo = new THREE.BufferGeometry();
    raysGeo.setAttribute('position', new THREE.BufferAttribute(rayPositions, 3));
    const raysMat = new THREE.LineBasicMaterial({
      color: '#bfc6d4',
      transparent: true,
      opacity: 0.52,
    });

    const photonGeo = new THREE.BoxGeometry(0.026, 0.026, 0.24);
    const photonMat = new THREE.MeshBasicMaterial({
      color: '#f2f2f0',
      transparent: true,
      opacity: 0.9,
    });

    const reticleGeo = new THREE.RingGeometry(0.055, 0.088, 16);
    const reticleMat = new THREE.MeshBasicMaterial({
      color: '#eef1f6',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.82,
    });

    return {
      reliefGeo,
      reliefMat,
      wireGeo,
      wireMat,
      emitterBarrelGeo,
      emitterOuterRingGeo,
      emitterInnerRingGeo,
      emitterMat,
      facetGeo,
      facetMat,
      raysGeo,
      raysMat,
      photonGeo,
      photonMat,
      reticleGeo,
      reticleMat,
      rayPositions,
    };
  }, [raySpecs]);

  useEffect(() => {
    const mesh = facetMeshRef.current;
    if (mesh) {
      for (let i = 0; i < FACET_COUNT; i += 1) {
        mesh.setColorAt(i, rawTileColor);
      }
      if (mesh.instanceColor) {
        mesh.instanceColor.needsUpdate = true;
      }
    }
  }, [rawTileColor]);

  useEffect(() => {
    const root = rootRef.current;
    return () => {
      disposeWorldObject3D(root);
      disposeResourceLists(
        [
          resources.reliefGeo,
          resources.wireGeo,
          resources.emitterBarrelGeo,
          resources.emitterOuterRingGeo,
          resources.emitterInnerRingGeo,
          resources.facetGeo,
          resources.raysGeo,
          resources.photonGeo,
          resources.reticleGeo,
        ],
        [
          resources.reliefMat,
          resources.wireMat,
          resources.emitterMat,
          resources.facetMat,
          resources.raysMat,
          resources.photonMat,
          resources.reticleMat,
        ],
      );
    };
  }, [resources]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    elapsedRef.current += dt;

    const targetRecon = neuralModeRef.current === 'reconstructed' ? 1 : 0;
    reconBlendRef.current +=
      (targetRecon - reconBlendRef.current) * (1 - Math.exp(-dt * 4.0));
    const recon = reconBlendRef.current;

    const opacityFactor = Math.max(0, Math.min(1, opacityFactorRef.current ?? 1));
    const role = transitionRoleRef?.current ?? 'steady';

    // Matrix <-> Radial Ray Scatter on entry; Geo Disintegration on exit
    const scatterSpread = role === 'entering' ? 1 - opacityFactor : 0;
    const peelOut = role === 'exiting' ? 1 - opacityFactor : 0;

    if (stageGroupRef.current) {
      stageGroupRef.current.rotation.y =
        -0.22 + Math.sin(elapsedRef.current * 0.24) * 0.09;
    }

    // Solid sculpted relief shell strengthens strongly above recon = 0.35
    const shellPresence = THREE.MathUtils.smoothstep(recon, 0.28, 0.92);
    resources.reliefMat.opacity = shellPresence * 0.94 * opacityFactor;
    resources.reliefMat.emissiveIntensity = 0.08 + recon * 0.14;

    resources.wireMat.opacity = (0.34 - recon * 0.22) * opacityFactor;
    resources.raysMat.opacity = (0.58 - recon * 0.42) * opacityFactor;
    resources.photonMat.opacity = (0.9 - recon * 0.65) * opacityFactor;
    resources.reticleMat.opacity = (0.82 - recon * 0.66) * opacityFactor;
    resources.emitterMat.transparent = opacityFactor < 0.995;
    resources.emitterMat.opacity = opacityFactor;

    const facetOpaque = opacityFactor >= 0.995;
    resources.facetMat.transparent = !facetOpaque;
    resources.facetMat.depthWrite = facetOpaque;
    resources.facetMat.opacity = opacityFactor;

    // 1. Update 192 surface facets
    const facetMesh = facetMeshRef.current;
    if (facetMesh) {
      for (let i = 0; i < facetSamples.length; i += 1) {
        const f = facetSamples[i];
        const uncertainty = (1 - recon) * f.jitterOffset;
        const peelDistance = peelOut * (0.45 + (i % 6) * 0.18);
        const scatterLift = scatterSpread * (0.35 + (i % 4) * 0.22);

        scratchNormal.set(f.nx, f.ny, f.nz);
        const px = f.px + f.nx * (uncertainty + peelDistance + scatterLift);
        const py = f.py + f.ny * (uncertainty + peelDistance + scatterLift);
        const pz = f.pz + f.nz * (uncertainty + peelDistance + scatterLift);

        scratchObj.position.set(px, py, pz);
        scratchTarget.set(px + f.nx, py + f.ny, pz + f.nz);
        scratchObj.lookAt(scratchTarget);

        const baseScale = f.isSparseSample
          ? THREE.MathUtils.lerp(0.38, 1.0, recon)
          : recon;
        const finalScale = Math.max(0.001, baseScale * (1 - peelOut * 0.72) * opacityFactor);

        scratchObj.scale.set(
          finalScale,
          finalScale,
          Math.max(0.001, (0.55 + recon * 0.45) * opacityFactor),
        );
        scratchObj.updateMatrix();
        facetMesh.setMatrixAt(i, scratchObj.matrix);

        scratchColor.copy(rawTileColor).lerp(reconTileColor, recon);
        facetMesh.setColorAt(i, scratchColor);
      }
      facetMesh.instanceMatrix.needsUpdate = true;
      if (facetMesh.instanceColor) {
        facetMesh.instanceColor.needsUpdate = true;
      }
    }

    // 2. Update 42 sparse directional rays, photon carriers & surface hit reticles
    const photonMesh = photonMeshRef.current;
    const reticleMesh = reticleMeshRef.current;
    const raysLine = rayLinesRef.current;
    const rayPosAttr = raysLine?.geometry.attributes.position as
      | THREE.BufferAttribute
      | undefined;

    if (rayPosAttr) {
      const rayExtend = 1 - scatterSpread * 0.85;
      for (let i = 0; i < raySpecs.length; i += 1) {
        const ray = raySpecs[i];
        const endX = THREE.MathUtils.lerp(EMITTER_LOCAL_POS.x, ray.hitX, rayExtend);
        const endY = THREE.MathUtils.lerp(EMITTER_LOCAL_POS.y, ray.hitY, rayExtend);
        const endZ = THREE.MathUtils.lerp(EMITTER_LOCAL_POS.z, ray.hitZ, rayExtend);
        resources.rayPositions[i * 6 + 3] = endX;
        resources.rayPositions[i * 6 + 4] = endY;
        resources.rayPositions[i * 6 + 5] = endZ;

        if (photonMesh) {
          const progress =
            ((ray.phase + elapsedRef.current * ray.speed) % 1 + 1) % 1;
          const pDist = progress * ray.length * rayExtend;
          const ppx = EMITTER_LOCAL_POS.x + ray.dirX * pDist;
          const ppy = EMITTER_LOCAL_POS.y + ray.dirY * pDist;
          const ppz = EMITTER_LOCAL_POS.z + ray.dirZ * pDist;
          scratchObj.position.set(ppx, ppy, ppz);
          scratchTarget.set(
            ppx + ray.dirX,
            ppy + ray.dirY,
            ppz + ray.dirZ,
          );
          scratchObj.lookAt(scratchTarget);
          const pScale =
            Math.sin(progress * Math.PI) *
            (1.15 - recon * 0.55) *
            opacityFactor;
          scratchObj.scale.setScalar(Math.max(0.001, pScale));
          scratchObj.updateMatrix();
          photonMesh.setMatrixAt(i, scratchObj.matrix);
        }

        if (reticleMesh) {
          const pulse = 0.72 + 0.32 * Math.sin(elapsedRef.current * 3.1 + i * 0.9);
          scratchObj.position.set(ray.hitX, ray.hitY, ray.hitZ + 0.03);
          scratchObj.rotation.set(0, 0, elapsedRef.current * 0.35 + i);
          scratchObj.scale.setScalar(
            Math.max(0.001, pulse * (1 - recon * 0.55) * opacityFactor * rayExtend),
          );
          scratchObj.updateMatrix();
          reticleMesh.setMatrixAt(i, scratchObj.matrix);
        }
      }
      rayPosAttr.needsUpdate = true;
      if (photonMesh) {
        photonMesh.instanceMatrix.needsUpdate = true;
      }
      if (reticleMesh) {
        reticleMesh.instanceMatrix.needsUpdate = true;
      }
    }
  });

  return (
    <group ref={rootRef} name="world02-sparse-radiance-reconstruction" scale={0.9}>
      <group
        ref={stageGroupRef}
        position={[0.55, -0.05, -0.15]}
        rotation={[-0.3, -0.22, 0.04]}
      >
        {/* Optical Emitter Aperture Assembly */}
        <group
          position={[EMITTER_LOCAL_POS.x, EMITTER_LOCAL_POS.y, EMITTER_LOCAL_POS.z]}
          rotation={[0.3, 0.92, 0]}
        >
          <mesh
            geometry={resources.emitterBarrelGeo}
            material={resources.emitterMat}
            rotation={[Math.PI * 0.5, 0, 0]}
          />
          <mesh
            geometry={resources.emitterOuterRingGeo}
            material={resources.emitterMat}
            position={[0, 0, 0.16]}
          />
          <mesh
            geometry={resources.emitterInnerRingGeo}
            material={resources.emitterMat}
            position={[0, 0, -0.04]}
          />
        </group>

        {/* Continuous Reconstructed Sculptural Relief Shell */}
        <mesh geometry={resources.reliefGeo} material={resources.reliefMat} />

        {/* Iso-Contour Structural Wireframe Cage */}
        <lineSegments geometry={resources.wireGeo} material={resources.wireMat} />

        {/* 192 Interlocking Parametric Surface Facets */}
        <instancedMesh
          ref={facetMeshRef}
          args={[resources.facetGeo, resources.facetMat, FACET_COUNT]}
          frustumCulled={false}
        />

        {/* 42 Sparse Directional Ray Trajectories */}
        <lineSegments
          ref={rayLinesRef}
          geometry={resources.raysGeo}
          material={resources.raysMat}
          frustumCulled={false}
        />

        {/* 42 Traveling Photon Pulses */}
        <instancedMesh
          ref={photonMeshRef}
          args={[resources.photonGeo, resources.photonMat, RAY_COUNT]}
          frustumCulled={false}
        />

        {/* 42 Surface Hit Reticles */}
        <instancedMesh
          ref={reticleMeshRef}
          args={[resources.reticleGeo, resources.reticleMat, RAY_COUNT]}
          frustumCulled={false}
        />
      </group>
    </group>
  );
}
