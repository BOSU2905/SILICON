import { memo, useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { SiliconStoryRuntimeState } from './siliconGuidedStory';

interface SiliconPipeline3DProps {
  readonly storyRef: MutableRefObject<SiliconStoryRuntimeState>;
  readonly reducedMotion: boolean;
}

// Matches RTX 4090 upright 3/4 showcase tilt (+22° X, -4.5° Z) without coupling to model files
const CARD_PLANE_QUAT = new THREE.Quaternion().setFromEuler(
  new THREE.Euler(THREE.MathUtils.degToRad(22), 0, THREE.MathUtils.degToRad(-4.5), 'XYZ'),
);

const COMPUTE_COLS = 8;
const COMPUTE_ROWS = 8;
const COMPUTE_COUNT = COMPUTE_COLS * COMPUTE_ROWS;

const INPUT_RAIL_XS = [-0.42, -0.3, -0.18, -0.06, 0.06] as const;
const INPUT_PULSES_PER_RAIL = 3;
const INPUT_PULSE_COUNT = INPUT_RAIL_XS.length * INPUT_PULSES_PER_RAIL;

const MEMORY_BANK_COLS = 5;
const MEMORY_BANKS_PER_SIDE = 2;
const MEMORY_BANK_COUNT = MEMORY_BANK_COLS * MEMORY_BANKS_PER_SIDE;
const MEMORY_PULSE_COUNT = 20;

const RENDER_COLS = 8;
const RENDER_ROWS = 6;
const RENDER_TILE_COUNT = RENDER_COLS * RENDER_ROWS;

const OUTPUT_LANE_YS = [-0.075, -0.025, 0.025, 0.075] as const;
const OUTPUT_PULSES_PER_LANE = 4;
const OUTPUT_PULSE_COUNT = OUTPUT_LANE_YS.length * OUTPUT_PULSES_PER_LANE;

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothWindow(t: number, start: number, end: number, fade = 0.4): number {
  const enter = clamp01((t - (start - fade * 0.5)) / fade);
  const exit = clamp01((end + fade * 0.8 - t) / (fade * 1.1));
  return enter * exit;
}

function buildLineSegmentsGeometry(segments: readonly number[]): THREE.BufferGeometry {
  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(segments, 3));
  return geom;
}

/**
 * Restrained real-time geometric representation of the 5-stage GPU logical pipeline,
 * anchored to the mounted GeForce RTX 4090 showcase space.
 * Zero per-frame heap allocations; disposes every created geometry and material on unmount.
 */
export const SiliconPipeline3D = memo(function SiliconPipeline3D({
  storyRef,
  reducedMotion,
}: SiliconPipeline3DProps) {
  const inputPulsesRef = useRef<THREE.InstancedMesh>(null);
  const computeTilesRef = useRef<THREE.InstancedMesh>(null);
  const memoryBanksRef = useRef<THREE.InstancedMesh>(null);
  const memoryPulsesRef = useRef<THREE.InstancedMesh>(null);
  const renderTilesRef = useRef<THREE.InstancedMesh>(null);
  const outputPulsesRef = useRef<THREE.InstancedMesh>(null);
  const displayScreenRef = useRef<THREE.Mesh>(null);

  const lastRenderedTimeRef = useRef(-1);
  const prevReducedRef = useRef(reducedMotion);

  const assets = useMemo(() => {
    // Stage 1: Host -> PCIe input rails
    const inputSegs: number[] = [];
    for (let i = 0; i < INPUT_RAIL_XS.length; i += 1) {
      const x = INPUT_RAIL_XS[i];
      // Outer rail approaching PCIe edge, then routing up into the central compute zone
      inputSegs.push(x, 0.24, -1.24, x, 0.24, -0.38);
      inputSegs.push(x, 0.24, -0.38, x * 0.52, 0.24, -0.02);
    }
    const inputRailsGeo = buildLineSegmentsGeometry(inputSegs);

    // Stage 2: Parallel compute matrix perimeter & horizontal guide hairlines
    const cx0 = -0.3;
    const cx1 = 0.3;
    const cy = 0.245;
    const cz0 = -0.19;
    const cz1 = 0.19;
    const computeSegs: number[] = [
      cx0, cy, cz0, cx1, cy, cz0,
      cx1, cy, cz0, cx1, cy, cz1,
      cx1, cy, cz1, cx0, cy, cz1,
      cx0, cy, cz1, cx0, cy, cz0,
    ];
    for (let r = 1; r < COMPUTE_ROWS; r += 1) {
      const z = cz0 + ((cz1 - cz0) * r) / COMPUTE_ROWS;
      computeSegs.push(cx0, cy, z, cx1, cy, z);
    }
    const computeFrameGeo = buildLineSegmentsGeometry(computeSegs);

    // Stage 3: Flanking logical memory bus rails
    const memSegs: number[] = [];
    for (let i = 0; i < MEMORY_BANK_COLS; i += 1) {
      const x = -0.26 + i * 0.13;
      memSegs.push(x, 0.25, -0.31, x * 0.72, 0.25, -0.18);
      memSegs.push(x, 0.25, 0.31, x * 0.72, 0.25, 0.18);
    }
    const memoryBusGeo = buildLineSegmentsGeometry(memSegs);

    // Stage 4: Frame rendering canvas frame in the -X / output zone
    const rx = -0.62;
    const ry = 0.265;
    const rw = 0.52;
    const rh = 0.292;
    const rx0 = rx - rw * 0.5;
    const rx1 = rx + rw * 0.5;
    const rz0 = -rh * 0.5;
    const rz1 = rh * 0.5;
    const renderFrameGeo = buildLineSegmentsGeometry([
      rx0, ry, rz0, rx1, ry, rz0,
      rx1, ry, rz0, rx1, ry, rz1,
      rx1, ry, rz1, rx0, ry, rz1,
      rx0, ry, rz1, rx0, ry, rz0,
    ]);

    // Stage 5: Rear I/O ports -> floating 16:9 editorial display frame
    const outSegs: number[] = [];
    for (let i = 0; i < OUTPUT_LANE_YS.length; i += 1) {
      const oy = OUTPUT_LANE_YS[i] * 0.65 + 0.1;
      const oz = OUTPUT_LANE_YS[i] * 1.4;
      outSegs.push(-1.05, 0.08, oz, -1.86, oy, oz * 1.25);
    }
    const outputLanesGeo = buildLineSegmentsGeometry(outSegs);

    // Floating 16:9 minimal display plane at x = -1.96 facing viewer slightly
    const dx = -1.96;
    const dy = 0.16;
    const dw = 0.58;
    const dh = 0.326;
    const dz0 = -dw * 0.5;
    const dz1 = dw * 0.5;
    const dy0 = dy - dh * 0.5;
    const dy1 = dy + dh * 0.5;
    const displayFrameGeo = buildLineSegmentsGeometry([
      dx, dy0, dz0, dx, dy0, dz1,
      dx, dy0, dz1, dx, dy1, dz1,
      dx, dy1, dz1, dx, dy1, dz0,
      dx, dy1, dz0, dx, dy0, dz0,
      // Restrained corner L-ticks
      dx, dy1 + 0.03, dz0 - 0.03, dx, dy1 + 0.03, dz0 + 0.04,
      dx, dy1 + 0.03, dz0 - 0.03, dx, dy1 - 0.04, dz0 - 0.03,
      dx, dy0 - 0.03, dz1 + 0.03, dx, dy0 - 0.03, dz1 - 0.04,
      dx, dy0 - 0.03, dz1 + 0.03, dx, dy0 + 0.04, dz1 + 0.03,
    ]);
    const displayScreenGeo = new THREE.PlaneGeometry(dw * 0.96, dh * 0.94);

    // Shared small unit boxes for InstancedMeshes
    const unitBoxGeo = new THREE.BoxGeometry(1, 1, 1);

    // Materials (restrained darkroom hairline + silver/NVIDIA green signals)
    const inputRailMat = new THREE.LineBasicMaterial({
      color: '#9aa4b2',
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    });
    const computeFrameMat = new THREE.LineBasicMaterial({
      color: '#c9d0da',
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
    });
    const memoryBusMat = new THREE.LineBasicMaterial({
      color: '#94a0ad',
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    });
    const renderFrameMat = new THREE.LineBasicMaterial({
      color: '#dfe3ea',
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    });
    const outputLanesMat = new THREE.LineBasicMaterial({
      color: '#b4d67c',
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
    });
    const displayFrameMat = new THREE.LineBasicMaterial({
      color: '#e5e7eb',
      transparent: true,
      opacity: 0.4,
      depthWrite: false,
    });
    const displayScreenMat = new THREE.MeshBasicMaterial({
      color: '#98c448',
      transparent: true,
      opacity: 0.06,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    const pulseMat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
    });
    const computeTileMat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
    });
    const memoryBankMat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    });
    const renderTileMat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
    });

    return {
      inputRailsGeo,
      computeFrameGeo,
      memoryBusGeo,
      renderFrameGeo,
      outputLanesGeo,
      displayFrameGeo,
      displayScreenGeo,
      unitBoxGeo,
      inputRailMat,
      computeFrameMat,
      memoryBusMat,
      renderFrameMat,
      outputLanesMat,
      displayFrameMat,
      displayScreenMat,
      pulseMat,
      computeTileMat,
      memoryBankMat,
      renderTileMat,
      dummy: new THREE.Object3D(),
      colorScratch: new THREE.Color(),
      dimSilver: new THREE.Color('#252830'),
      midSilver: new THREE.Color('#7f8794'),
      brightSilver: new THREE.Color('#eaedf0'),
      signalGreen: new THREE.Color('#76b900'),
      softGreen: new THREE.Color('#97cf3a'),
    };
  }, []);

  // Deterministic cleanup of all Three.js geometries & materials created here
  useEffect(() => {
    return () => {
      assets.inputRailsGeo.dispose();
      assets.computeFrameGeo.dispose();
      assets.memoryBusGeo.dispose();
      assets.renderFrameGeo.dispose();
      assets.outputLanesGeo.dispose();
      assets.displayFrameGeo.dispose();
      assets.displayScreenGeo.dispose();
      assets.unitBoxGeo.dispose();
      assets.inputRailMat.dispose();
      assets.computeFrameMat.dispose();
      assets.memoryBusMat.dispose();
      assets.renderFrameMat.dispose();
      assets.outputLanesMat.dispose();
      assets.displayFrameMat.dispose();
      assets.displayScreenMat.dispose();
      assets.pulseMat.dispose();
      assets.computeTileMat.dispose();
      assets.memoryBankMat.dispose();
      assets.renderTileMat.dispose();
    };
  }, [assets]);

  useFrame(() => {
    const t = storyRef.current.time;
    const reducedChanged = prevReducedRef.current !== reducedMotion;
    prevReducedRef.current = reducedMotion;
    if (
      !reducedChanged &&
      Math.abs(t - lastRenderedTimeRef.current) < 1e-4 &&
      lastRenderedTimeRef.current >= 0
    ) {
      return;
    }
    lastRenderedTimeRef.current = t;

    const wInput = smoothWindow(t, 0, 2, 0.45);
    const wProc = smoothWindow(t, 2, 5, 0.5);
    const wMem = smoothWindow(t, 5, 7, 0.45);
    const wRender = smoothWindow(t, 7, 10, 0.5);
    const wOutput = smoothWindow(t, 10, 12, 0.5);

    const {
      dummy,
      colorScratch,
      dimSilver,
      midSilver,
      brightSilver,
      signalGreen,
      softGreen,
    } = assets;

    // Static rail opacities reflect active pipeline phase without visual clutter
    assets.inputRailMat.opacity = 0.08 + wInput * 0.46;
    assets.computeFrameMat.opacity = 0.08 + Math.max(wProc, wMem * 0.45) * 0.46;
    assets.memoryBusMat.opacity = 0.06 + wMem * 0.5;
    assets.renderFrameMat.opacity = 0.06 + Math.max(wRender, wOutput * 0.55) * 0.52;
    assets.outputLanesMat.opacity = 0.06 + wOutput * 0.56;
    assets.displayFrameMat.opacity = 0.08 + wOutput * 0.72;
    assets.displayScreenMat.opacity = wOutput * (0.14 + 0.14 * clamp01((t - 10.4) / 1.4));
    if (displayScreenRef.current) {
      displayScreenRef.current.visible = wOutput > 0.02;
    }

    // 1. Host -> PCIe instruction pulses
    const inputMesh = inputPulsesRef.current;
    if (inputMesh) {
      assets.pulseMat.opacity = 0.15 + Math.max(wInput, wOutput) * 0.8;
      let idx = 0;
      for (let r = 0; r < INPUT_RAIL_XS.length; r += 1) {
        const baseX = INPUT_RAIL_XS[r];
        for (let p = 0; p < INPUT_PULSES_PER_RAIL; p += 1) {
          const speed = reducedMotion ? 0 : 0.95;
          const u = ((t * speed + r * 0.17 + p / INPUT_PULSES_PER_RAIL) % 1 + 1) % 1;
          const z = -1.22 + u * 1.2;
          const funnel = clamp01((z + 0.38) / 0.36);
          const x = baseX * (1 - funnel * 0.48);
          const s = wInput > 0.03 ? 0.5 + wInput * 0.5 : 0.001;

          dummy.position.set(x, 0.245, z);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.set(0.02 * s, 0.008 * s, 0.085 * s);
          dummy.updateMatrix();
          inputMesh.setMatrixAt(idx, dummy.matrix);
          colorScratch.copy(p === 0 ? signalGreen : brightSilver);
          inputMesh.setColorAt(idx, colorScratch);
          idx += 1;
        }
      }
      inputMesh.instanceMatrix.needsUpdate = true;
      if (inputMesh.instanceColor) inputMesh.instanceColor.needsUpdate = true;
    }

    // 2. Parallel Compute Matrix (8x8 micro-tiles)
    const computeMesh = computeTilesRef.current;
    if (computeMesh) {
      const computeVis = Math.max(wInput * 0.25, wProc, wMem * 0.45, wRender * 0.35);
      const colStep = 0.54 / COMPUTE_COLS;
      const rowStep = 0.34 / COMPUTE_ROWS;
      let idx = 0;
      for (let row = 0; row < COMPUTE_ROWS; row += 1) {
        const z = -0.17 + (row + 0.5) * rowStep;
        for (let col = 0; col < COMPUTE_COLS; col += 1) {
          const x = -0.27 + (col + 0.5) * colStep;
          const diag = (row * 0.14 + col * 0.09) % 1;
          const wave = reducedMotion
            ? 0.55 + 0.45 * Math.sin((row + col) * 0.65)
            : 0.5 + 0.5 * Math.sin((t * 4.4 - diag * Math.PI * 2) * 1.4);
          const amp = computeVis * (0.28 + 0.72 * wave);
          const scaleXZ = Math.max(0.001, computeVis);
          const lift = wProc * wave * 0.024;

          dummy.position.set(x, 0.252 + lift * 0.5, z);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.set(
            colStep * 0.68 * scaleXZ,
            Math.max(0.001, (0.007 + lift) * scaleXZ),
            rowStep * 0.64 * scaleXZ,
          );
          dummy.updateMatrix();
          computeMesh.setMatrixAt(idx, dummy.matrix);

          if (amp > 0.78 && wProc > 0.25) {
            colorScratch.copy(signalGreen).lerp(softGreen, wave);
          } else {
            colorScratch.copy(dimSilver).lerp(midSilver, clamp01(amp * 1.15));
          }
          computeMesh.setColorAt(idx, colorScratch);
          idx += 1;
        }
      }
      computeMesh.instanceMatrix.needsUpdate = true;
      if (computeMesh.instanceColor) computeMesh.instanceColor.needsUpdate = true;
    }

    // 3A. Memory Bank modules & 3B. Bidirectional data bus pulses
    const bankMesh = memoryBanksRef.current;
    if (bankMesh) {
      const memVis = Math.max(wProc * 0.18, wMem, wRender * 0.22);
      let idx = 0;
      for (let side = 0; side < MEMORY_BANKS_PER_SIDE; side += 1) {
        const z = side === 0 ? -0.32 : 0.32;
        for (let col = 0; col < MEMORY_BANK_COLS; col += 1) {
          const x = -0.26 + col * 0.13;
          const activePhase = reducedMotion
            ? 0.8
            : 0.5 + 0.5 * Math.sin(t * 6.5 - col * 0.9 - side * 1.2);
          const s = Math.max(0.001, memVis);
          dummy.position.set(x, 0.255, z);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.set(0.088 * s, (0.012 + wMem * activePhase * 0.012) * s, 0.044 * s);
          dummy.updateMatrix();
          bankMesh.setMatrixAt(idx, dummy.matrix);
          colorScratch
            .copy(dimSilver)
            .lerp(wMem > 0.2 && activePhase > 0.62 ? softGreen : brightSilver, memVis * 0.85);
          bankMesh.setColorAt(idx, colorScratch);
          idx += 1;
        }
      }
      bankMesh.instanceMatrix.needsUpdate = true;
      if (bankMesh.instanceColor) bankMesh.instanceColor.needsUpdate = true;
    }

    const memPulseMesh = memoryPulsesRef.current;
    if (memPulseMesh) {
      let idx = 0;
      for (let i = 0; i < MEMORY_PULSE_COUNT; i += 1) {
        const side = i % 2 === 0 ? -1 : 1;
        const lane = Math.floor(i / 2) % MEMORY_BANK_COLS;
        const pairIdx = Math.floor(i / 10);
        const speed = reducedMotion ? 0 : 1.35;
        const ping = ((t * speed + lane * 0.19 + pairIdx * 0.5) % 1 + 1) % 1;
        const forward = pairIdx === 0;
        const u = forward ? ping : 1 - ping;
        const startZ = side * 0.31;
        const endZ = side * 0.17;
        const startX = -0.26 + lane * 0.13;
        const endX = startX * 0.72;
        const s = wMem > 0.03 ? wMem : 0.001;

        dummy.position.set(
          THREE.MathUtils.lerp(startX, endX, u),
          0.256,
          THREE.MathUtils.lerp(startZ, endZ, u),
        );
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(0.018 * s, 0.009 * s, 0.034 * s);
        dummy.updateMatrix();
        memPulseMesh.setMatrixAt(idx, dummy.matrix);
        colorScratch.copy(forward ? signalGreen : brightSilver);
        memPulseMesh.setColorAt(idx, colorScratch);
        idx += 1;
      }
      memPulseMesh.instanceMatrix.needsUpdate = true;
      if (memPulseMesh.instanceColor) memPulseMesh.instanceColor.needsUpdate = true;
    }

    // 4. Frame Rendering Canvas (8x6 progressive shaded micro-tiles)
    const renderMesh = renderTilesRef.current;
    if (renderMesh) {
      const renVis = Math.max(wRender, wOutput * 0.65);
      const renderProgress = clamp01((t - 7.1) / 2.65);
      const colStep = 0.48 / RENDER_COLS;
      const rowStep = 0.256 / RENDER_ROWS;
      let idx = 0;
      for (let row = 0; row < RENDER_ROWS; row += 1) {
        const z = -0.128 + (row + 0.5) * rowStep;
        for (let col = 0; col < RENDER_COLS; col += 1) {
          const x = -0.62 - 0.24 + (col + 0.5) * colStep;
          const tileThreshold = (row * RENDER_COLS + col) / RENDER_TILE_COUNT;
          const resolved = clamp01((renderProgress - tileThreshold * 0.78) / 0.22);
          const s = Math.max(0.001, renVis * (0.28 + 0.72 * resolved));

          dummy.position.set(x, 0.268 + resolved * 0.006, z);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.set(colStep * 0.78 * s, 0.007 * Math.max(0.001, renVis), rowStep * 0.74 * s);
          dummy.updateMatrix();
          renderMesh.setMatrixAt(idx, dummy.matrix);

          // Structured architectural shading gradient across the 16:9 test frame
          const horizonBand = row === 2 || row === 3;
          if (resolved > 0.65 && horizonBand && col >= 2 && col <= 5) {
            colorScratch.copy(softGreen).lerp(brightSilver, 0.35);
          } else {
            colorScratch.copy(dimSilver).lerp(brightSilver, resolved * (0.35 + (col / RENDER_COLS) * 0.55));
          }
          renderMesh.setColorAt(idx, colorScratch);
          idx += 1;
        }
      }
      renderMesh.instanceMatrix.needsUpdate = true;
      if (renderMesh.instanceColor) renderMesh.instanceColor.needsUpdate = true;
    }

    // 5. Rear I/O Display Output Pulses
    const outputMesh = outputPulsesRef.current;
    if (outputMesh) {
      let idx = 0;
      for (let l = 0; l < OUTPUT_LANE_YS.length; l += 1) {
        const yOff = OUTPUT_LANE_YS[l];
        const oy = yOff * 0.65 + 0.1;
        const oz = yOff * 1.4;
        for (let p = 0; p < OUTPUT_PULSES_PER_LANE; p += 1) {
          const speed = reducedMotion ? 0 : 1.15;
          const u = ((t * speed + l * 0.2 + p / OUTPUT_PULSES_PER_LANE) % 1 + 1) % 1;
          const s = wOutput > 0.03 ? wOutput : 0.001;

          dummy.position.set(
            THREE.MathUtils.lerp(-1.05, -1.86, u),
            THREE.MathUtils.lerp(0.08, oy, u),
            THREE.MathUtils.lerp(oz, oz * 1.25, u),
          );
          dummy.rotation.set(0, 0, 0);
          dummy.scale.set(0.075 * s, 0.01 * s, 0.014 * s);
          dummy.updateMatrix();
          outputMesh.setMatrixAt(idx, dummy.matrix);
          colorScratch.copy(p % 2 === 0 ? signalGreen : brightSilver);
          outputMesh.setColorAt(idx, colorScratch);
          idx += 1;
        }
      }
      outputMesh.instanceMatrix.needsUpdate = true;
      if (outputMesh.instanceColor) outputMesh.instanceColor.needsUpdate = true;
    }
  });

  return (
    <group quaternion={CARD_PLANE_QUAT} name="SiliconLogicalPipeline">
      <lineSegments geometry={assets.inputRailsGeo} material={assets.inputRailMat} />
      <lineSegments geometry={assets.computeFrameGeo} material={assets.computeFrameMat} />
      <lineSegments geometry={assets.memoryBusGeo} material={assets.memoryBusMat} />
      <lineSegments geometry={assets.renderFrameGeo} material={assets.renderFrameMat} />
      <lineSegments geometry={assets.outputLanesGeo} material={assets.outputLanesMat} />
      <lineSegments geometry={assets.displayFrameGeo} material={assets.displayFrameMat} />

      <mesh
        ref={displayScreenRef}
        position={[-1.96, 0.16, 0]}
        rotation={[0, Math.PI * 0.5, 0]}
        geometry={assets.displayScreenGeo}
        material={assets.displayScreenMat}
      />

      <instancedMesh
        ref={inputPulsesRef}
        args={[assets.unitBoxGeo, assets.pulseMat, INPUT_PULSE_COUNT]}
        frustumCulled={false}
      />
      <instancedMesh
        ref={computeTilesRef}
        args={[assets.unitBoxGeo, assets.computeTileMat, COMPUTE_COUNT]}
        frustumCulled={false}
      />
      <instancedMesh
        ref={memoryBanksRef}
        args={[assets.unitBoxGeo, assets.memoryBankMat, MEMORY_BANK_COUNT]}
        frustumCulled={false}
      />
      <instancedMesh
        ref={memoryPulsesRef}
        args={[assets.unitBoxGeo, assets.pulseMat, MEMORY_PULSE_COUNT]}
        frustumCulled={false}
      />
      <instancedMesh
        ref={renderTilesRef}
        args={[assets.unitBoxGeo, assets.renderTileMat, RENDER_TILE_COUNT]}
        frustumCulled={false}
      />
      <instancedMesh
        ref={outputPulsesRef}
        args={[assets.unitBoxGeo, assets.pulseMat, OUTPUT_PULSE_COUNT]}
        frustumCulled={false}
      />
    </group>
  );
});
