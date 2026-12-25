import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { AiLocalityMode } from '../../chapterFive/chapterFiveContent';
import { disposeResourceLists, disposeWorldObject3D } from '../worldDisposal';
import type { WorldTransitionRole } from '../worldTypes';

export interface World01AiVaultProps {
  readonly aiMode: AiLocalityMode;
  readonly opacityFactorRef: React.RefObject<number>;
  readonly transitionRoleRef?: React.RefObject<WorldTransitionRole>;
}

interface ModulePlacement {
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly angle: number;
  readonly phaseOffset: number;
}

interface HbmCarrierSpec {
  readonly side: -1 | 1;
  readonly tierY: number;
  readonly laneZ: number;
  readonly phase: number;
  readonly speedScale: number;
  readonly residualGroup: boolean;
}

interface SramCarrierSpec {
  readonly track: 'upper-ring' | 'lower-ring' | 'bridge';
  readonly bridgeIndex: number;
  readonly phase: number;
  readonly speedScale: number;
}

const MODULE_COUNT = 8;
const GRID_PER_MODULE = 4;
const TOTAL_MATRIX_CELLS = MODULE_COUNT * GRID_PER_MODULE * GRID_PER_MODULE; // 128
const TOTAL_HBM_CARRIERS = 80;
const TOTAL_SRAM_CARRIERS = 96;
const VAULT_STUDIO_SCALE = 0.84;

const MODULE_ANGLES = [
  Math.PI * 0.22,
  Math.PI * 0.78,
  Math.PI * 1.22,
  Math.PI * 1.78,
] as const;

const TIER_Y = [0.84, -0.84] as const;
const MODULE_RING_RADIUS = 2.04;

export function World01AiVault({
  aiMode,
  opacityFactorRef,
  transitionRoleRef,
}: World01AiVaultProps) {
  const rootRef = useRef<THREE.Group>(null);
  const vaultSpinRef = useRef<THREE.Group>(null);

  // Dynamic instanced refs
  const matrixMeshRef = useRef<THREE.InstancedMesh>(null);
  const hbmMeshRef = useRef<THREE.InstancedMesh>(null);
  const sramMeshRef = useRef<THREE.InstancedMesh>(null);

  // Static batched instanced refs (cuts ~125 static draw calls -> 14 draw calls)
  const chassisBeamXRef = useRef<THREE.InstancedMesh>(null);
  const chassisBeamZRef = useRef<THREE.InstancedMesh>(null);
  const chassisStanchionRef = useRef<THREE.InstancedMesh>(null);
  const spineCollarRef = useRef<THREE.InstancedMesh>(null);
  const sramRingRef = useRef<THREE.InstancedMesh>(null);
  const sramInnerRingRef = useRef<THREE.InstancedMesh>(null);
  const modSubstrateRef = useRef<THREE.InstancedMesh>(null);
  const modCavityRef = useRef<THREE.InstancedMesh>(null);
  const modRailXRef = useRef<THREE.InstancedMesh>(null);
  const modRailZRef = useRef<THREE.InstancedMesh>(null);
  const modCornerRef = useRef<THREE.InstancedMesh>(null);
  const modBridgeRef = useRef<THREE.InstancedMesh>(null);
  const hbmPlinthRef = useRef<THREE.InstancedMesh>(null);
  const hbmWaferRef = useRef<THREE.InstancedMesh>(null);
  const hbmRailRef = useRef<THREE.InstancedMesh>(null);

  const aiModeRef = useRef<AiLocalityMode>(aiMode);
  aiModeRef.current = aiMode;

  const tilingBlendRef = useRef(aiMode === 'sram' ? 1 : 0);
  const elapsedRef = useRef(0);
  const hbmClockRef = useRef(0);
  const sramClockRef = useRef(0);

  const scratchObj = useMemo(() => new THREE.Object3D(), []);
  const scratchColor = useMemo(() => new THREE.Color(), []);
  const lowCellColor = useMemo(() => new THREE.Color('#232833'), []);
  const highCellColor = useMemo(() => new THREE.Color('#edf0f6'), []);
  const activePulseColor = useMemo(() => new THREE.Color('#eef1f6'), []);
  const dimPulseColor = useMemo(() => new THREE.Color('#6f7786'), []);

  const modulePlacements = useMemo<readonly ModulePlacement[]>(() => {
    const items: ModulePlacement[] = [];
    for (let tierIdx = 0; tierIdx < TIER_Y.length; tierIdx += 1) {
      const y = TIER_Y[tierIdx];
      for (let q = 0; q < MODULE_ANGLES.length; q += 1) {
        const angle = MODULE_ANGLES[q] + (tierIdx === 1 ? 0.08 : 0);
        items.push({
          x: Math.cos(angle) * MODULE_RING_RADIUS,
          y,
          z: Math.sin(angle) * MODULE_RING_RADIUS * 0.78,
          angle,
          phaseOffset: (tierIdx * 4 + q) * 0.73,
        });
      }
    }
    return items;
  }, []);

  const hbmSpecs = useMemo<readonly HbmCarrierSpec[]>(() => {
    const specs: HbmCarrierSpec[] = [];
    const tierYs = [-0.84, -0.34, 0.34, 0.84];
    const laneZs = [-0.52, -0.18, 0.18, 0.52];
    for (let i = 0; i < TOTAL_HBM_CARRIERS; i += 1) {
      const side: -1 | 1 = i % 2 === 0 ? -1 : 1;
      const tierY = tierYs[Math.floor(i / 2) % tierYs.length];
      const laneZ = laneZs[Math.floor(i / 8) % laneZs.length];
      specs.push({
        side,
        tierY,
        laneZ,
        phase: ((i * 0.173) % 1 + 1) % 1,
        speedScale: 0.82 + (i % 5) * 0.09,
        residualGroup: i % 10 < 3,
      });
    }
    return specs;
  }, []);

  const sramSpecs = useMemo<readonly SramCarrierSpec[]>(() => {
    const specs: SramCarrierSpec[] = [];
    for (let i = 0; i < TOTAL_SRAM_CARRIERS; i += 1) {
      const trackRoll = i % 3;
      const track =
        trackRoll === 0
          ? 'upper-ring'
          : trackRoll === 1
            ? 'lower-ring'
            : 'bridge';
      specs.push({
        track,
        bridgeIndex: i % MODULE_COUNT,
        phase: ((i * 0.137) % 1 + 1) % 1,
        speedScale: 0.86 + (i % 4) * 0.1,
      });
    }
    return specs;
  }, []);

  const resources = useMemo(() => {
    const chassisMetalMat = new THREE.MeshStandardMaterial({
      color: '#1b1f27',
      metalness: 0.82,
      roughness: 0.34,
    });
    const darkSubstrateMat = new THREE.MeshStandardMaterial({
      color: '#12151c',
      metalness: 0.72,
      roughness: 0.42,
    });
    const cavityFloorMat = new THREE.MeshStandardMaterial({
      color: '#07080b',
      metalness: 0.35,
      roughness: 0.68,
    });
    const collarRimMat = new THREE.MeshStandardMaterial({
      color: '#343a46',
      metalness: 0.86,
      roughness: 0.25,
    });
    const sramRingMat = new THREE.MeshStandardMaterial({
      color: '#6b7280',
      metalness: 0.82,
      roughness: 0.28,
      emissive: new THREE.Color('#c8cdd6'),
      emissiveIntensity: 0.16,
    });
    const hbmStackMat = new THREE.MeshStandardMaterial({
      color: '#202530',
      metalness: 0.84,
      roughness: 0.3,
    });
    const hbmChannelMat = new THREE.MeshStandardMaterial({
      color: '#2e3442',
      metalness: 0.78,
      roughness: 0.36,
      emissive: new THREE.Color('#9ca3af'),
      emissiveIntensity: 0.08,
    });
    const reticleLineMat = new THREE.LineBasicMaterial({
      color: '#4b5263',
      transparent: true,
      opacity: 0.28,
    });

    const matrixCellMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      metalness: 0.62,
      roughness: 0.26,
      emissive: new THREE.Color('#5a6270'),
      emissiveIntensity: 0.22,
    });
    const hbmPulseMat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
    });
    const sramPulseMat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
    });

    const matrixCellGeo = new THREE.BoxGeometry(0.175, 0.095, 0.175);
    const hbmPulseGeo = new THREE.BoxGeometry(0.24, 0.03, 0.032);
    const sramPulseGeo = new THREE.BoxGeometry(0.18, 0.026, 0.034);

    const modSubstrateGeo = new THREE.BoxGeometry(1.16, 0.09, 1.16);
    const modCavityGeo = new THREE.BoxGeometry(0.96, 0.025, 0.96);
    const modRailXGeo = new THREE.BoxGeometry(1.14, 0.11, 0.075);
    const modRailZGeo = new THREE.BoxGeometry(0.075, 0.11, 0.99);
    const modCornerGeo = new THREE.BoxGeometry(0.15, 0.15, 0.15);
    const modBridgeGeo = new THREE.BoxGeometry(0.68, 0.045, 0.12);

    const spineCoreGeo = new THREE.CylinderGeometry(0.32, 0.32, 3.65, 8);
    const spineCollarGeo = new THREE.CylinderGeometry(0.46, 0.46, 0.14, 8);
    const sramRingGeo = new THREE.TorusGeometry(1.32, 0.028, 12, 64);
    const sramInnerRingGeo = new THREE.TorusGeometry(1.14, 0.016, 10, 64);
    const chassisBeamXGeo = new THREE.BoxGeometry(5.65, 0.07, 0.11);
    const chassisBeamZGeo = new THREE.BoxGeometry(0.11, 0.07, 4.1);
    const chassisStanchionGeo = new THREE.BoxGeometry(0.1, 4.14, 0.1);

    const hbmWaferGeo = new THREE.BoxGeometry(0.56, 0.18, 1.48);
    const hbmPlinthGeo = new THREE.BoxGeometry(0.72, 0.09, 1.66);
    const hbmRailGeo = new THREE.BoxGeometry(2.1, 0.02, 0.024);

    const reticlePts: number[] = [];
    const rx = 2.86;
    const ry = 2.08;
    const rz = 2.08;
    for (let i = -3; i <= 3; i += 1) {
      const x = i * 0.85;
      reticlePts.push(x, ry + 0.14, -rz, x, ry + 0.24, -rz);
      reticlePts.push(x, -ry - 0.14, rz, x, -ry - 0.24, rz);
    }
    reticlePts.push(-rx - 1.5, 0, -rz, rx + 1.5, 0, -rz);
    reticlePts.push(-rx - 1.5, 0, rz, rx + 1.5, 0, rz);
    const reticleGeo = new THREE.BufferGeometry();
    reticleGeo.setAttribute('position', new THREE.Float32BufferAttribute(reticlePts, 3));

    const materialRecords: Array<{
      readonly material: THREE.Material;
      readonly baseOpacity: number;
      readonly opaqueInSteadyState: boolean;
    }> = [
      { material: chassisMetalMat, baseOpacity: 1, opaqueInSteadyState: true },
      { material: darkSubstrateMat, baseOpacity: 1, opaqueInSteadyState: true },
      { material: cavityFloorMat, baseOpacity: 1, opaqueInSteadyState: true },
      { material: collarRimMat, baseOpacity: 1, opaqueInSteadyState: true },
      { material: sramRingMat, baseOpacity: 1, opaqueInSteadyState: true },
      { material: hbmStackMat, baseOpacity: 1, opaqueInSteadyState: true },
      { material: hbmChannelMat, baseOpacity: 1, opaqueInSteadyState: true },
      { material: reticleLineMat, baseOpacity: 0.28, opaqueInSteadyState: false },
      { material: matrixCellMat, baseOpacity: 1, opaqueInSteadyState: true },
      { material: hbmPulseMat, baseOpacity: 1, opaqueInSteadyState: true },
      { material: sramPulseMat, baseOpacity: 1, opaqueInSteadyState: true },
    ];

    return {
      chassisMetalMat,
      darkSubstrateMat,
      cavityFloorMat,
      collarRimMat,
      sramRingMat,
      hbmStackMat,
      hbmChannelMat,
      reticleLineMat,
      matrixCellMat,
      hbmPulseMat,
      sramPulseMat,
      matrixCellGeo,
      hbmPulseGeo,
      sramPulseGeo,
      modSubstrateGeo,
      modCavityGeo,
      modRailXGeo,
      modRailZGeo,
      modCornerGeo,
      modBridgeGeo,
      spineCoreGeo,
      spineCollarGeo,
      sramRingGeo,
      sramInnerRingGeo,
      chassisBeamXGeo,
      chassisBeamZGeo,
      chassisStanchionGeo,
      hbmWaferGeo,
      hbmPlinthGeo,
      hbmRailGeo,
      reticleGeo,
      materialRecords,
    };
  }, []);

  // Populate all static InstancedMesh transforms once on mount
  useLayoutEffect(() => {
    const helperObj = new THREE.Object3D();
    const modObj = new THREE.Object3D();
    const childObj = new THREE.Object3D();
    const finalMat = new THREE.Matrix4();

    const setStatic = (
      mesh: THREE.InstancedMesh | null,
      idx: number,
      px: number,
      py: number,
      pz: number,
      rx = 0,
      ry = 0,
      rz = 0,
    ) => {
      if (!mesh) return;
      helperObj.position.set(px, py, pz);
      helperObj.rotation.set(rx, ry, rz);
      helperObj.scale.set(1, 1, 1);
      helperObj.updateMatrix();
      mesh.setMatrixAt(idx, helperObj.matrix);
    };

    const markUpdated = (mesh: THREE.InstancedMesh | null) => {
      if (mesh) {
        mesh.instanceMatrix.needsUpdate = true;
      }
    };

    // 1. Chassis beams & stanchions
    let bxIdx = 0;
    let bzIdx = 0;
    for (const yPos of [2.05, -2.05]) {
      setStatic(chassisBeamXRef.current, bxIdx++, 0, yPos, 2.02);
      setStatic(chassisBeamXRef.current, bxIdx++, 0, yPos, -2.02);
      setStatic(chassisBeamZRef.current, bzIdx++, -2.78, yPos, 0);
      setStatic(chassisBeamZRef.current, bzIdx++, 2.78, yPos, 0);
    }
    const stanchionCoords: readonly [number, number][] = [
      [-2.78, 2.02],
      [2.78, 2.02],
      [-2.78, -2.02],
      [2.78, -2.02],
    ];
    stanchionCoords.forEach(([sx, sz], idx) => {
      setStatic(chassisStanchionRef.current, idx, sx, 0, sz);
    });
    markUpdated(chassisBeamXRef.current);
    markUpdated(chassisBeamZRef.current);
    markUpdated(chassisStanchionRef.current);

    // 2. Central spine collars & dual SRAM rings
    [-1.55, -0.62, 0, 0.62, 1.55].forEach((cy, idx) => {
      setStatic(spineCollarRef.current, idx, 0, cy, 0);
    });
    [0.62, -0.62].forEach((ry, idx) => {
      setStatic(sramRingRef.current, idx, 0, ry, 0, Math.PI * 0.5, 0, 0);
      setStatic(sramInnerRingRef.current, idx, 0, ry, 0, Math.PI * 0.5, 0, 0);
    });
    markUpdated(spineCollarRef.current);
    markUpdated(sramRingRef.current);
    markUpdated(sramInnerRingRef.current);

    // 3. 8 Multi-layered Tensor Modules & Bridges
    const setInModule = (
      mesh: THREE.InstancedMesh | null,
      idx: number,
      lx: number,
      ly: number,
      lz: number,
    ) => {
      if (!mesh) return;
      childObj.position.set(lx, ly, lz);
      childObj.rotation.set(0, 0, 0);
      childObj.scale.set(1, 1, 1);
      childObj.updateMatrix();
      finalMat.multiplyMatrices(modObj.matrix, childObj.matrix);
      mesh.setMatrixAt(idx, finalMat);
    };

    let railXIdx = 0;
    let railZIdx = 0;
    let cornerIdx = 0;
    modulePlacements.forEach((mod, mIdx) => {
      const yaw = -mod.angle + Math.PI * 0.5;
      modObj.position.set(mod.x, mod.y, mod.z);
      modObj.rotation.set(0, yaw, 0);
      modObj.scale.set(1, 1, 1);
      modObj.updateMatrix();

      setInModule(modSubstrateRef.current, mIdx, 0, 0, 0);
      setInModule(modCavityRef.current, mIdx, 0, 0.04, 0);

      setInModule(modRailXRef.current, railXIdx++, 0, 0.03, 0.54);
      setInModule(modRailXRef.current, railXIdx++, 0, 0.03, -0.54);
      setInModule(modRailZRef.current, railZIdx++, 0.54, 0.03, 0);
      setInModule(modRailZRef.current, railZIdx++, -0.54, 0.03, 0);

      for (const [cx, cz] of [
        [0.52, 0.52],
        [-0.52, 0.52],
        [0.52, -0.52],
        [-0.52, -0.52],
      ] as const) {
        setInModule(modCornerRef.current, cornerIdx++, cx, 0.04, cz);
      }

      setStatic(
        modBridgeRef.current,
        mIdx,
        mod.x * 0.52,
        mod.y * 0.72,
        mod.z * 0.52,
        0,
        -mod.angle,
        0,
      );
    });
    markUpdated(modSubstrateRef.current);
    markUpdated(modCavityRef.current);
    markUpdated(modRailXRef.current);
    markUpdated(modRailZRef.current);
    markUpdated(modCornerRef.current);
    markUpdated(modBridgeRef.current);

    // 4. External HBM Memory Towers & Guide Rails
    let plinthIdx = 0;
    let waferIdx = 0;
    let railIdx = 0;
    for (const side of [-1, 1] as const) {
      setStatic(hbmPlinthRef.current, plinthIdx++, side * 4.28, -0.96, 0);
      setStatic(hbmPlinthRef.current, plinthIdx++, side * 4.28, 0.96, 0);
      for (const wy of [-0.64, -0.22, 0.22, 0.64]) {
        setStatic(hbmWaferRef.current, waferIdx++, side * 4.28, wy, 0);
      }
      for (const ry of [-0.84, -0.34, 0.34, 0.84]) {
        setStatic(hbmRailRef.current, railIdx++, side * 3.02, ry, -0.52);
        setStatic(hbmRailRef.current, railIdx++, side * 3.02, ry, 0.52);
      }
    }
    markUpdated(hbmPlinthRef.current);
    markUpdated(hbmWaferRef.current);
    markUpdated(hbmRailRef.current);
  }, [modulePlacements]);

  useEffect(() => {
    const initColors = (mesh: THREE.InstancedMesh | null, count: number, color: THREE.Color) => {
      if (!mesh) {
        return;
      }
      for (let i = 0; i < count; i += 1) {
        mesh.setColorAt(i, color);
      }
      if (mesh.instanceColor) {
        mesh.instanceColor.needsUpdate = true;
      }
    };
    initColors(matrixMeshRef.current, TOTAL_MATRIX_CELLS, lowCellColor);
    initColors(hbmMeshRef.current, TOTAL_HBM_CARRIERS, activePulseColor);
    initColors(sramMeshRef.current, TOTAL_SRAM_CARRIERS, dimPulseColor);
  }, [activePulseColor, dimPulseColor, lowCellColor]);

  useEffect(() => {
    const root = rootRef.current;
    return () => {
      disposeWorldObject3D(root);
      disposeResourceLists(
        [
          resources.matrixCellGeo,
          resources.hbmPulseGeo,
          resources.sramPulseGeo,
          resources.modSubstrateGeo,
          resources.modCavityGeo,
          resources.modRailXGeo,
          resources.modRailZGeo,
          resources.modCornerGeo,
          resources.modBridgeGeo,
          resources.spineCoreGeo,
          resources.spineCollarGeo,
          resources.sramRingGeo,
          resources.sramInnerRingGeo,
          resources.chassisBeamXGeo,
          resources.chassisBeamZGeo,
          resources.chassisStanchionGeo,
          resources.hbmWaferGeo,
          resources.hbmPlinthGeo,
          resources.hbmRailGeo,
          resources.reticleGeo,
        ],
        [
          resources.chassisMetalMat,
          resources.darkSubstrateMat,
          resources.cavityFloorMat,
          resources.collarRimMat,
          resources.sramRingMat,
          resources.hbmStackMat,
          resources.hbmChannelMat,
          resources.reticleLineMat,
          resources.matrixCellMat,
          resources.hbmPulseMat,
          resources.sramPulseMat,
        ],
      );
    };
  }, [resources]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    elapsedRef.current += dt;

    const targetBlend = aiModeRef.current === 'sram' ? 1 : 0;
    const blendStep = 1 - Math.exp(-dt * 4.2);
    tilingBlendRef.current += (targetBlend - tilingBlendRef.current) * blendStep;
    const blend = tilingBlendRef.current;

    const opacityFactor = Math.max(0, Math.min(1, opacityFactorRef.current ?? 1));
    const role = transitionRoleRef?.current ?? 'steady';
    const isDissolvingOut = role === 'exiting' && opacityFactor < 0.995;
    const dissolveSpread = isDissolvingOut ? 1 - opacityFactor : 0;

    if (rootRef.current) {
      const scaled = VAULT_STUDIO_SCALE * (1 - dissolveSpread * 0.08);
      rootRef.current.scale.setScalar(scaled);
    }

    for (const rec of resources.materialRecords) {
      if (rec.opaqueInSteadyState) {
        const shouldBeTransparent = opacityFactor < 0.995;
        rec.material.transparent = shouldBeTransparent;
        rec.material.depthWrite = !shouldBeTransparent;
        rec.material.opacity = rec.baseOpacity * opacityFactor;
      } else {
        rec.material.transparent = true;
        rec.material.opacity = rec.baseOpacity * opacityFactor;
      }
    }

    resources.sramRingMat.emissiveIntensity = 0.14 + blend * 0.42;
    resources.hbmChannelMat.emissiveIntensity = 0.24 - blend * 0.18;

    if (vaultSpinRef.current) {
      vaultSpinRef.current.rotation.y = Math.sin(elapsedRef.current * 0.22) * 0.14;
      vaultSpinRef.current.rotation.x = Math.cos(elapsedRef.current * 0.17) * 0.035;
    }

    const hbmSpeed = 1.15 - blend * 0.68;
    const sramSpeed = 0.48 + blend * 1.48;
    hbmClockRef.current += dt * hbmSpeed;
    sramClockRef.current += dt * sramSpeed;

    // 1. Update 128 matrix compute cells
    const matrixMesh = matrixMeshRef.current;
    if (matrixMesh) {
      let cellIdx = 0;
      const t = elapsedRef.current;
      for (let m = 0; m < modulePlacements.length; m += 1) {
        const mod = modulePlacements[m];
        const yaw = -mod.angle + Math.PI * 0.5;
        const cosYaw = Math.cos(yaw);
        const sinYaw = Math.sin(yaw);

        for (let r = 0; r < GRID_PER_MODULE; r += 1) {
          for (let c = 0; c < GRID_PER_MODULE; c += 1) {
            const localX = (c - 1.5) * 0.225;
            const localZ = (r - 1.5) * 0.225;
            const diagCoord = r + c;

            const asyncModulation =
              0.55 + 0.45 * Math.sin(t * 2.1 + mod.phaseOffset * 1.9);
            const coherentWave =
              0.5 +
              0.5 *
                Math.sin(
                  t * (3.2 + blend * 3.6) -
                    diagCoord * 0.72 +
                    mod.phaseOffset * (1 - blend * 0.75),
                );
            const activity =
              coherentWave * ((1 - blend) * asyncModulation + blend);

            const dissolveLift =
              dissolveSpread * (((cellIdx % 5) - 2) * 0.36 + (mod.y >= 0 ? 0.32 : -0.32));
            const liftY = 0.055 + activity * (0.045 + blend * 0.035) + dissolveLift;
            const heightScale = 0.75 + activity * (0.65 + blend * 0.45);

            const wx = mod.x + localX * cosYaw + localZ * sinYaw;
            const wz = mod.z - localX * sinYaw + localZ * cosYaw;

            scratchObj.position.set(wx, mod.y + liftY, wz);
            scratchObj.rotation.set(0, yaw, 0);
            scratchObj.scale.set(
              Math.max(0.02, 1 - dissolveSpread * 0.72),
              heightScale * Math.max(0.04, opacityFactor),
              Math.max(0.02, 1 - dissolveSpread * 0.72),
            );
            scratchObj.updateMatrix();
            matrixMesh.setMatrixAt(cellIdx, scratchObj.matrix);

            const colorIntensity = Math.pow(activity, 1.35) * (0.58 + blend * 0.42);
            scratchColor.copy(lowCellColor).lerp(highCellColor, colorIntensity);
            matrixMesh.setColorAt(cellIdx, scratchColor);

            cellIdx += 1;
          }
        }
      }
      matrixMesh.instanceMatrix.needsUpdate = true;
      if (matrixMesh.instanceColor) {
        matrixMesh.instanceColor.needsUpdate = true;
      }
    }

    // 2. Update 80 directional HBM carrier bars (~30% residual in SRAM Tiled)
    const hbmMesh = hbmMeshRef.current;
    if (hbmMesh) {
      for (let i = 0; i < hbmSpecs.length; i += 1) {
        const spec = hbmSpecs[i];
        const progress =
          ((spec.phase + hbmClockRef.current * spec.speedScale * 0.36) % 1 + 1) % 1;

        const travelX = THREE.MathUtils.lerp(4.05, 1.72, progress) * spec.side;
        const densityPresence = spec.residualGroup ? 1 : Math.max(0, 1 - blend);
        const edgeEnvelope = Math.sin(progress * Math.PI);
        const scale = densityPresence * edgeEnvelope * opacityFactor;

        scratchObj.position.set(travelX, spec.tierY, spec.laneZ);
        scratchObj.rotation.set(0, 0, 0);
        scratchObj.scale.set(
          Math.max(0.001, scale * (1.1 - blend * 0.25)),
          Math.max(0.001, scale),
          Math.max(0.001, scale),
        );
        scratchObj.updateMatrix();
        hbmMesh.setMatrixAt(i, scratchObj.matrix);

        scratchColor
          .copy(dimPulseColor)
          .lerp(activePulseColor, 1 - blend * 0.62);
        hbmMesh.setColorAt(i, scratchColor);
      }
      hbmMesh.instanceMatrix.needsUpdate = true;
      if (hbmMesh.instanceColor) {
        hbmMesh.instanceColor.needsUpdate = true;
      }
    }

    // 3. Update 96 internal SRAM carrier bars
    const sramMesh = sramMeshRef.current;
    if (sramMesh) {
      for (let i = 0; i < sramSpecs.length; i += 1) {
        const spec = sramSpecs[i];
        const progress =
          ((spec.phase + sramClockRef.current * spec.speedScale * 0.28) % 1 + 1) % 1;

        if (spec.track === 'upper-ring' || spec.track === 'lower-ring') {
          const ringY = spec.track === 'upper-ring' ? 0.62 : -0.62;
          const theta = progress * Math.PI * 2;
          const radius = 1.32;
          scratchObj.position.set(
            Math.cos(theta) * radius,
            ringY,
            Math.sin(theta) * radius,
          );
          scratchObj.rotation.set(0, -theta + Math.PI * 0.5, 0);
        } else {
          const mod = modulePlacements[spec.bridgeIndex];
          const radialT = progress;
          scratchObj.position.set(
            mod.x * (0.28 + radialT * 0.58),
            mod.y * (0.45 + radialT * 0.55),
            mod.z * (0.28 + radialT * 0.58),
          );
          scratchObj.rotation.set(0, -mod.angle, 0);
        }

        const scaleBase = (0.48 + blend * 0.72) * opacityFactor;
        scratchObj.scale.set(
          Math.max(0.001, scaleBase * (0.9 + blend * 0.4)),
          Math.max(0.001, scaleBase),
          Math.max(0.001, scaleBase),
        );
        scratchObj.updateMatrix();
        sramMesh.setMatrixAt(i, scratchObj.matrix);

        scratchColor.copy(dimPulseColor).lerp(activePulseColor, 0.25 + blend * 0.75);
        sramMesh.setColorAt(i, scratchColor);
      }
      sramMesh.instanceMatrix.needsUpdate = true;
      if (sramMesh.instanceColor) {
        sramMesh.instanceColor.needsUpdate = true;
      }
    }
  });

  return (
    <group ref={rootRef} name="world01-systolic-tensor-vault" scale={VAULT_STUDIO_SCALE}>
      <group ref={vaultSpinRef}>
        {/* Batched Outer Architectural Chassis */}
        <instancedMesh
          ref={chassisBeamXRef}
          args={[resources.chassisBeamXGeo, resources.chassisMetalMat, 4]}
          frustumCulled={false}
        />
        <instancedMesh
          ref={chassisBeamZRef}
          args={[resources.chassisBeamZGeo, resources.chassisMetalMat, 4]}
          frustumCulled={false}
        />
        <instancedMesh
          ref={chassisStanchionRef}
          args={[resources.chassisStanchionGeo, resources.chassisMetalMat, 4]}
          frustumCulled={false}
        />
        <lineSegments
          geometry={resources.reticleGeo}
          material={resources.reticleLineMat}
        />

        {/* Batched Central On-Chip SRAM Core & Rings */}
        <mesh
          geometry={resources.spineCoreGeo}
          material={resources.chassisMetalMat}
        />
        <instancedMesh
          ref={spineCollarRef}
          args={[resources.spineCollarGeo, resources.collarRimMat, 5]}
          frustumCulled={false}
        />
        <instancedMesh
          ref={sramRingRef}
          args={[resources.sramRingGeo, resources.sramRingMat, 2]}
          frustumCulled={false}
        />
        <instancedMesh
          ref={sramInnerRingRef}
          args={[resources.sramInnerRingGeo, resources.collarRimMat, 2]}
          frustumCulled={false}
        />

        {/* Batched 8 Multi-Layered Tensor Modules + 128 Animated Matrix Cells */}
        <instancedMesh
          ref={modSubstrateRef}
          args={[resources.modSubstrateGeo, resources.darkSubstrateMat, MODULE_COUNT]}
          frustumCulled={false}
        />
        <instancedMesh
          ref={modCavityRef}
          args={[resources.modCavityGeo, resources.cavityFloorMat, MODULE_COUNT]}
          frustumCulled={false}
        />
        <instancedMesh
          ref={modRailXRef}
          args={[resources.modRailXGeo, resources.chassisMetalMat, MODULE_COUNT * 2]}
          frustumCulled={false}
        />
        <instancedMesh
          ref={modRailZRef}
          args={[resources.modRailZGeo, resources.chassisMetalMat, MODULE_COUNT * 2]}
          frustumCulled={false}
        />
        <instancedMesh
          ref={modCornerRef}
          args={[resources.modCornerGeo, resources.collarRimMat, MODULE_COUNT * 4]}
          frustumCulled={false}
        />
        <instancedMesh
          ref={modBridgeRef}
          args={[resources.modBridgeGeo, resources.collarRimMat, MODULE_COUNT]}
          frustumCulled={false}
        />
        <instancedMesh
          ref={matrixMeshRef}
          args={[resources.matrixCellGeo, resources.matrixCellMat, TOTAL_MATRIX_CELLS]}
          frustumCulled={false}
        />

        <instancedMesh
          ref={sramMeshRef}
          args={[resources.sramPulseGeo, resources.sramPulseMat, TOTAL_SRAM_CARRIERS]}
          frustumCulled={false}
        />
      </group>

      {/* Batched External HBM Towers & Channels + 80 Animated HBM Carriers */}
      <instancedMesh
        ref={hbmPlinthRef}
        args={[resources.hbmPlinthGeo, resources.chassisMetalMat, 4]}
        frustumCulled={false}
      />
      <instancedMesh
        ref={hbmWaferRef}
        args={[resources.hbmWaferGeo, resources.hbmStackMat, 8]}
        frustumCulled={false}
      />
      <instancedMesh
        ref={hbmRailRef}
        args={[resources.hbmRailGeo, resources.hbmChannelMat, 16]}
        frustumCulled={false}
      />
      <instancedMesh
        ref={hbmMeshRef}
        args={[resources.hbmPulseGeo, resources.hbmPulseMat, TOTAL_HBM_CARRIERS]}
        frustumCulled={false}
      />
    </group>
  );
}
