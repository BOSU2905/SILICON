import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { SimResolutionMode } from '../../chapterFive/chapterFiveContent';
import { disposeResourceLists, disposeWorldObject3D } from '../worldDisposal';
import type { WorldTransitionRole } from '../worldTypes';

export interface World04ContinuumEngineProps {
  readonly simMode: SimResolutionMode;
  readonly opacityFactorRef: React.RefObject<number>;
  readonly transitionRoleRef?: React.RefObject<WorldTransitionRole>;
}

const STREAM_COUNT = 36;
const STREAM_STEPS = 26;
const MACRO_CARRIERS = 160;
const LOCAL_EDDY_CARRIERS = 120;

const DOMAIN_MIN_X = -4.2;
const DOMAIN_MAX_X = 4.2;
const DOMAIN_HALF_Y = 1.68;
const OBSTACLE_X = -0.95;

interface StreamSpec {
  readonly y0: number;
  readonly z0: number;
  readonly layerIdx: number;
}

interface MacroCarrierSpec {
  readonly streamIdx: number;
  readonly phase: number;
  readonly speedScale: number;
}

interface EddySpec {
  readonly vortexIndex: number;
  readonly radius: number;
  readonly anglePhase: number;
  readonly speed: number;
  readonly zOffset: number;
}

function sampleStreamCoordinate(
  x: number,
  y0: number,
  z0: number,
  flowTime: number,
  downscaleBlend: number,
  decelFlatten: number,
): [number, number, number] {
  const dx = x - OBSTACLE_X;
  const distSq = dx * dx + y0 * y0 * 1.1 + 0.16;

  // Potential cylinder deflection around upstream obstacle
  const deflectSign = y0 >= 0 ? 1 : -1;
  const obstacleDeflection =
    deflectSign * (0.46 / distSq) * Math.exp(-Math.abs(y0) * 0.55);

  // Downstream alternating Karman wake coupled across the continuum
  const wakeMask = THREE.MathUtils.smoothstep(x, -0.85, 0.25);
  const centralBandMask = Math.exp(-Math.abs(y0) * 0.48);
  const primaryWave =
    Math.sin(x * 1.85 - flowTime * 2.55 + z0 * 0.85) *
    0.26 *
    wakeMask *
    centralBandMask *
    decelFlatten;

  // Fine high-frequency turbulence inside the nested local downscale zone
  const inLocalZone =
    THREE.MathUtils.smoothstep(x, -0.3, 0.2) *
    (1 - THREE.MathUtils.smoothstep(x, 2.75, 3.35));
  const localHarmonic =
    downscaleBlend *
    inLocalZone *
    Math.sin(x * 4.8 - flowTime * 5.2 + y0 * 3.1) *
    0.11 *
    decelFlatten;

  const y = y0 + obstacleDeflection * (1 - (1 - decelFlatten) * 0.55) + primaryWave + localHarmonic;
  const z =
    z0 +
    downscaleBlend *
      inLocalZone *
      Math.cos(x * 3.6 - flowTime * 4.0 + y0 * 2.2) *
      0.08 *
      decelFlatten;

  return [x, y, z];
}

export function World04ContinuumEngine({
  simMode,
  opacityFactorRef,
  transitionRoleRef,
}: World04ContinuumEngineProps) {
  const rootRef = useRef<THREE.Group>(null);
  const domainGroupRef = useRef<THREE.Group>(null);
  const macroCarrierRef = useRef<THREE.InstancedMesh>(null);
  const eddyCarrierRef = useRef<THREE.InstancedMesh>(null);
  const streamLinesRef = useRef<THREE.LineSegments>(null);

  const simModeRef = useRef<SimResolutionMode>(simMode);
  simModeRef.current = simMode;

  const downscaleBlendRef = useRef(simMode === 'downscale' ? 1 : 0);
  const flowClockRef = useRef(0);
  const elapsedRef = useRef(0);

  const scratchObj = useMemo(() => new THREE.Object3D(), []);
  const scratchTarget = useMemo(() => new THREE.Vector3(), []);
  const scratchColor = useMemo(() => new THREE.Color(), []);
  const baseVelocityColor = useMemo(() => new THREE.Color('#5a6272'), []);
  const fastVelocityColor = useMemo(() => new THREE.Color('#f0f3f7'), []);

  const streamSpecs = useMemo<readonly StreamSpec[]>(() => {
    const list: StreamSpec[] = [];
    const zLayers = [-0.88, 0, 0.88];
    const rows = 12;
    for (let zi = 0; zi < zLayers.length; zi += 1) {
      for (let ri = 0; ri < rows; ri += 1) {
        const y0 = ((ri / (rows - 1)) * 2 - 1) * (DOMAIN_HALF_Y - 0.14);
        list.push({ y0, z0: zLayers[zi], layerIdx: zi });
      }
    }
    return list;
  }, []);

  const macroCarrierSpecs = useMemo<readonly MacroCarrierSpec[]>(() => {
    const list: MacroCarrierSpec[] = [];
    for (let i = 0; i < MACRO_CARRIERS; i += 1) {
      list.push({
        streamIdx: i % STREAM_COUNT,
        phase: ((i * 0.179) % 1 + 1) % 1,
        speedScale: 0.78 + (i % 5) * 0.11,
      });
    }
    return list;
  }, []);

  const eddySpecs = useMemo<readonly EddySpec[]>(() => {
    const list: EddySpec[] = [];
    for (let i = 0; i < LOCAL_EDDY_CARRIERS; i += 1) {
      const vortexIndex = i % 3;
      const tier = Math.floor(i / 3) % 4;
      list.push({
        vortexIndex,
        radius: 0.2 + tier * 0.14 + ((i % 7) * 0.025),
        anglePhase: (i * 0.43) % (Math.PI * 2),
        speed: (vortexIndex % 2 === 0 ? 1 : -1) * (1.85 + tier * 0.35),
        zOffset: ((i % 5) - 2) * 0.34,
      });
    }
    return list;
  }, []);

  const resources = useMemo(() => {
    // 1. Open flow tunnel perimeter datum frame (not a closed box)
    const framePts: number[] = [];
    const xs = DOMAIN_MIN_X;
    const xe = DOMAIN_MAX_X;
    const yh = DOMAIN_HALF_Y + 0.06;
    const zh = 1.12;
    // Upper/lower longitudinal guide rails
    for (const y of [-yh, yh]) {
      for (const z of [-zh, zh]) {
        framePts.push(xs, y, z, xe, y, z);
      }
    }
    // Upstream inflow & downstream outflow aperture portals
    for (const x of [xs, xe]) {
      framePts.push(x, -yh, -zh, x, yh, -zh);
      framePts.push(x, -yh, zh, x, yh, zh);
      framePts.push(x, -yh, -zh, x, -yh, zh);
      framePts.push(x, yh, -zh, x, yh, zh);
    }
    const domainFrameGeo = new THREE.BufferGeometry();
    domainFrameGeo.setAttribute('position', new THREE.Float32BufferAttribute(framePts, 3));
    const domainFrameMat = new THREE.LineBasicMaterial({
      color: '#5c6475',
      transparent: true,
      opacity: 0.34,
    });

    // 2. Coarse macro global grid lattice
    const macroGridPts: number[] = [];
    for (let xi = -3; xi <= 3; xi += 1) {
      const gx = xi * 1.25;
      macroGridPts.push(gx, -yh, 0, gx, yh, 0);
    }
    for (let yi = -2; yi <= 2; yi += 1) {
      const gy = yi * 0.72;
      macroGridPts.push(xs, gy, -zh * 0.5, xe, gy, -zh * 0.5);
    }
    const macroGridGeo = new THREE.BufferGeometry();
    macroGridGeo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(macroGridPts, 3),
    );
    const macroGridMat = new THREE.LineBasicMaterial({
      color: '#697282',
      transparent: true,
      opacity: 0.28,
    });

    // 3. Sculpted central aerodynamic boundary pylon
    const pylonGeo = new THREE.CylinderGeometry(0.42, 0.48, DOMAIN_HALF_Y * 2 + 0.14, 24);
    const pylonCollarGeo = new THREE.TorusGeometry(0.5, 0.025, 10, 32);
    const pylonMat = new THREE.MeshStandardMaterial({
      color: '#1b2029',
      metalness: 0.86,
      roughness: 0.24,
    });

    // 4. Nested local downscale fine sub-domain frame & fine grid
    const lx0 = -0.1;
    const lx1 = 2.95;
    const ly = 1.08;
    const lz = 1.02;
    const localPts: number[] = [];
    // Corner brackets & subdivided inner cell grid
    for (const y of [-ly, ly]) {
      for (const z of [-lz, lz]) {
        localPts.push(lx0, y, z, lx1, y, z);
      }
    }
    for (const x of [lx0, lx1]) {
      localPts.push(x, -ly, -lz, x, ly, -lz);
      localPts.push(x, -ly, lz, x, ly, lz);
      localPts.push(x, -ly, -lz, x, -ly, lz);
      localPts.push(x, ly, -lz, x, ly, lz);
    }
    // Fine local mesh subdivisions
    for (let i = 1; i <= 7; i += 1) {
      const fx = THREE.MathUtils.lerp(lx0, lx1, i / 8);
      localPts.push(fx, -ly, 0, fx, ly, 0);
    }
    for (let j = -2; j <= 2; j += 1) {
      const fy = j * 0.36;
      localPts.push(lx0, fy, 0, lx1, fy, 0);
    }
    const localSubGeo = new THREE.BufferGeometry();
    localSubGeo.setAttribute('position', new THREE.Float32BufferAttribute(localPts, 3));
    const localSubMat = new THREE.LineBasicMaterial({
      color: '#cfd5df',
      transparent: true,
      opacity: 0.2,
    });

    // 5. 36 Preallocated dynamic 3D streamline polylines (LineSegments)
    const streamVertexFloats = new Float32Array(STREAM_COUNT * STREAM_STEPS * 2 * 3);
    const streamGeo = new THREE.BufferGeometry();
    streamGeo.setAttribute('position', new THREE.BufferAttribute(streamVertexFloats, 3));
    const streamMat = new THREE.LineBasicMaterial({
      color: '#8f97a8',
      transparent: true,
      opacity: 0.36,
    });

    // 6. Macro & local instanced carrier fins
    const macroCarrierGeo = new THREE.BoxGeometry(0.032, 0.026, 0.24);
    const macroCarrierMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });

    const eddyCarrierGeo = new THREE.BoxGeometry(0.024, 0.022, 0.16);
    const eddyCarrierMat = new THREE.MeshBasicMaterial({
      color: '#f2f2f0',
      transparent: true,
      opacity: 0.2,
    });

    return {
      domainFrameGeo,
      domainFrameMat,
      macroGridGeo,
      macroGridMat,
      pylonGeo,
      pylonCollarGeo,
      pylonMat,
      localSubGeo,
      localSubMat,
      streamGeo,
      streamMat,
      streamVertexFloats,
      macroCarrierGeo,
      macroCarrierMat,
      eddyCarrierGeo,
      eddyCarrierMat,
    };
  }, []);

  useEffect(() => {
    const mesh = macroCarrierRef.current;
    if (mesh) {
      for (let i = 0; i < MACRO_CARRIERS; i += 1) {
        mesh.setColorAt(i, baseVelocityColor);
      }
      if (mesh.instanceColor) {
        mesh.instanceColor.needsUpdate = true;
      }
    }
  }, [baseVelocityColor]);

  useEffect(() => {
    const root = rootRef.current;
    return () => {
      disposeWorldObject3D(root);
      disposeResourceLists(
        [
          resources.domainFrameGeo,
          resources.macroGridGeo,
          resources.pylonGeo,
          resources.pylonCollarGeo,
          resources.localSubGeo,
          resources.streamGeo,
          resources.macroCarrierGeo,
          resources.eddyCarrierGeo,
        ],
        [
          resources.domainFrameMat,
          resources.macroGridMat,
          resources.pylonMat,
          resources.localSubMat,
          resources.streamMat,
          resources.macroCarrierMat,
          resources.eddyCarrierMat,
        ],
      );
    };
  }, [resources]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    elapsedRef.current += dt;

    const targetDownscale = simModeRef.current === 'downscale' ? 1 : 0;
    downscaleBlendRef.current +=
      (targetDownscale - downscaleBlendRef.current) * (1 - Math.exp(-dt * 4.0));
    const downscale = downscaleBlendRef.current;

    const opacityFactor = Math.max(0, Math.min(1, opacityFactorRef.current ?? 1));
    const role = transitionRoleRef?.current ?? 'steady';

    // Flow Deceleration on exit -> slows advection & flattens ripples toward Finale horizon
    const decelFactor = role === 'exiting' ? 0.1 + 0.9 * opacityFactor : 1;
    // Boundary Cube Lock on entry -> locks domain boundary cleanly inward from expanded perimeter
    const lockScale = role === 'entering' ? 1 + (1 - opacityFactor) * 0.16 : 1;

    flowClockRef.current += dt * (0.95 + downscale * 0.35) * decelFactor;
    const flowT = flowClockRef.current;

    if (domainGroupRef.current) {
      domainGroupRef.current.rotation.y = Math.sin(elapsedRef.current * 0.18) * 0.08;
      domainGroupRef.current.scale.setScalar(lockScale);
    }

    resources.domainFrameMat.opacity = 0.34 * opacityFactor;
    resources.macroGridMat.opacity = (0.32 - downscale * 0.18) * opacityFactor;
    resources.localSubMat.opacity = (0.14 + downscale * 0.72) * opacityFactor;
    resources.streamMat.opacity = (0.38 - downscale * 0.08) * opacityFactor;
    resources.eddyCarrierMat.opacity = (0.18 + downscale * 0.74) * opacityFactor;

    const solidOpaque = opacityFactor >= 0.995;
    resources.pylonMat.transparent = !solidOpaque;
    resources.pylonMat.depthWrite = solidOpaque;
    resources.pylonMat.opacity = opacityFactor;

    resources.macroCarrierMat.transparent = !solidOpaque;
    resources.macroCarrierMat.depthWrite = solidOpaque;
    resources.macroCarrierMat.opacity = opacityFactor;

    // 1. Update 36 dynamic streamlines in place (zero per-frame heap allocations)
    const streamPosAttr = streamLinesRef.current?.geometry.attributes.position as
      | THREE.BufferAttribute
      | undefined;
    if (streamPosAttr) {
      let ptr = 0;
      for (let s = 0; s < streamSpecs.length; s += 1) {
        const spec = streamSpecs[s];
        let prev = sampleStreamCoordinate(
          DOMAIN_MIN_X,
          spec.y0,
          spec.z0,
          flowT,
          downscale,
          decelFactor,
        );
        for (let step = 1; step <= STREAM_STEPS; step += 1) {
          const x = THREE.MathUtils.lerp(
            DOMAIN_MIN_X,
            DOMAIN_MAX_X,
            step / STREAM_STEPS,
          );
          const next = sampleStreamCoordinate(
            x,
            spec.y0,
            spec.z0,
            flowT,
            downscale,
            decelFactor,
          );
          resources.streamVertexFloats[ptr + 0] = prev[0];
          resources.streamVertexFloats[ptr + 1] = prev[1];
          resources.streamVertexFloats[ptr + 2] = prev[2];
          resources.streamVertexFloats[ptr + 3] = next[0];
          resources.streamVertexFloats[ptr + 4] = next[1];
          resources.streamVertexFloats[ptr + 5] = next[2];
          ptr += 6;
          prev = next;
        }
      }
      streamPosAttr.needsUpdate = true;
    }

    // 2. Update 160 macro directional carriers along coupled flow lines
    const macroMesh = macroCarrierRef.current;
    if (macroMesh) {
      for (let i = 0; i < macroCarrierSpecs.length; i += 1) {
        const c = macroCarrierSpecs[i];
        const s = streamSpecs[c.streamIdx];
        const progress =
          ((c.phase + flowT * c.speedScale * 0.14) % 1 + 1) % 1;
        const x = THREE.MathUtils.lerp(DOMAIN_MIN_X, DOMAIN_MAX_X, progress);
        const cur = sampleStreamCoordinate(
          x,
          s.y0,
          s.z0,
          flowT,
          downscale,
          decelFactor,
        );
        const ahead = sampleStreamCoordinate(
          x + 0.08,
          s.y0,
          s.z0,
          flowT,
          downscale,
          decelFactor,
        );

        scratchObj.position.set(cur[0], cur[1], cur[2]);
        scratchTarget.set(ahead[0], ahead[1], ahead[2]);
        scratchObj.lookAt(scratchTarget);

        const edgeFade = Math.sin(progress * Math.PI);
        const globalEmphasis = 1.08 - downscale * 0.25;
        const finalScale = Math.max(0.001, edgeFade * globalEmphasis * opacityFactor);
        scratchObj.scale.setScalar(finalScale);
        scratchObj.updateMatrix();
        macroMesh.setMatrixAt(i, scratchObj.matrix);

        // Velocity luminance intensifies cleanly near obstacle shear band
        const shearDist = Math.abs(x - OBSTACLE_X);
        const shearBoost = Math.exp(-shearDist * 0.65) * 0.72 + (s.layerIdx === 1 ? 0.28 : 0.06);
        scratchColor
          .copy(baseVelocityColor)
          .lerp(fastVelocityColor, Math.min(1, shearBoost));
        macroMesh.setColorAt(i, scratchColor);
      }
      macroMesh.instanceMatrix.needsUpdate = true;
      if (macroMesh.instanceColor) {
        macroMesh.instanceColor.needsUpdate = true;
      }
    }

    // 3. Update 120 localized nested downscale eddy carriers inside wake zone
    const eddyMesh = eddyCarrierRef.current;
    if (eddyMesh) {
      const eddyPresence = (0.35 + downscale * 0.85) * opacityFactor;
      const coreXs = [0.48, 1.45, 2.38];
      for (let i = 0; i < eddySpecs.length; i += 1) {
        const spec = eddySpecs[i];
        const baseCx = coreXs[spec.vortexIndex];
        const driftX = ((flowT * 0.28 + spec.vortexIndex * 0.95) % 2.8) - 0.1;
        const cx = baseCx * 0.4 + driftX * 0.72;
        const cy =
          Math.sin(cx * 1.9 - flowT * 2.55 + spec.vortexIndex) * 0.42 * decelFactor;
        const angle = spec.anglePhase + flowT * spec.speed * (0.6 + downscale * 1.25);

        const px = cx + Math.cos(angle) * spec.radius * 0.85;
        const py = cy + Math.sin(angle) * spec.radius * 0.72;
        const pz = spec.zOffset;

        const tangentX = -Math.sin(angle) * Math.sign(spec.speed);
        const tangentY = Math.cos(angle) * Math.sign(spec.speed);

        scratchObj.position.set(px, py, pz);
        scratchTarget.set(px + tangentX, py + tangentY, pz);
        scratchObj.lookAt(scratchTarget);
        scratchObj.scale.setScalar(Math.max(0.001, eddyPresence));
        scratchObj.updateMatrix();
        eddyMesh.setMatrixAt(i, scratchObj.matrix);
      }
      eddyMesh.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={rootRef} name="world04-coupled-continuum-engine" scale={0.88}>
      <group ref={domainGroupRef} rotation={[0.16, -0.14, 0]}>
        <lineSegments
          geometry={resources.domainFrameGeo}
          material={resources.domainFrameMat}
        />

        <lineSegments
          geometry={resources.macroGridGeo}
          material={resources.macroGridMat}
        />

        {/* Sculpted Boundary Obstacle Pylon */}
        <group position={[OBSTACLE_X, 0, 0]} scale={[0.72, 1, 1.32]}>
          <mesh geometry={resources.pylonGeo} material={resources.pylonMat} />
          <mesh
            geometry={resources.pylonCollarGeo}
            material={resources.pylonMat}
            position={[0, DOMAIN_HALF_Y, 0]}
            rotation={[Math.PI * 0.5, 0, 0]}
          />
          <mesh
            geometry={resources.pylonCollarGeo}
            material={resources.pylonMat}
            position={[0, -DOMAIN_HALF_Y, 0]}
            rotation={[Math.PI * 0.5, 0, 0]}
          />
        </group>

        {/* Nested Local Downscale Sub-Domain */}
        <lineSegments
          geometry={resources.localSubGeo}
          material={resources.localSubMat}
        />

        {/* 36 Continuous Coupled Streamlines */}
        <lineSegments
          ref={streamLinesRef}
          geometry={resources.streamGeo}
          material={resources.streamMat}
          frustumCulled={false}
        />

        {/* 160 Macro Velocity Field Carriers */}
        <instancedMesh
          ref={macroCarrierRef}
          args={[resources.macroCarrierGeo, resources.macroCarrierMat, MACRO_CARRIERS]}
          frustumCulled={false}
        />

        {/* 120 Localized Downscale Eddy Carriers */}
        <instancedMesh
          ref={eddyCarrierRef}
          args={[resources.eddyCarrierGeo, resources.eddyCarrierMat, LOCAL_EDDY_CARRIERS]}
          frustumCulled={false}
        />
      </group>
    </group>
  );
}
