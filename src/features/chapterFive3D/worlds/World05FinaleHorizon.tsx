import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { QualityProfile } from '../qualityTier';
import { disposeResourceLists, disposeWorldObject3D } from '../worldDisposal';
import type { WorldTransitionRole } from '../worldTypes';

export interface World05FinaleHorizonProps {
  readonly qualityProfile: QualityProfile;
  readonly pointerNdcRef: React.RefObject<{ x: number; y: number }>;
  readonly pointerActiveRef: React.RefObject<boolean>;
  readonly opacityFactorRef: React.RefObject<number>;
  readonly transitionRoleRef?: React.RefObject<WorldTransitionRole>;
  readonly onSettledChange: (settled: boolean) => void;
}

export function World05FinaleHorizon({
  qualityProfile,
  pointerNdcRef,
  pointerActiveRef,
  opacityFactorRef,
  transitionRoleRef,
  onSettledChange,
}: World05FinaleHorizonProps) {
  const rootRef = useRef<THREE.Group>(null);
  const elapsedRef = useRef(0);
  const settledEmittedRef = useRef(false);
  const onSettledChangeRef = useRef(onSettledChange);
  onSettledChangeRef.current = onSettledChange;

  const { finaleCols: cols, finaleRows: rows, enableFinalePointer } = qualityProfile;

  // Preallocated delayed 4-node cursor trail (zero allocations per frame)
  const targetCursorRef = useRef(new THREE.Vector2(0, -6));
  const lastRawCursorRef = useRef(new THREE.Vector2(0, 0));
  const trail0Ref = useRef(new THREE.Vector2(0, -6));
  const trail1Ref = useRef(new THREE.Vector2(0, -6));
  const trail2Ref = useRef(new THREE.Vector2(0, -6));
  const trail3Ref = useRef(new THREE.Vector2(0, -6));
  const pointerEnergyRef = useRef(0);

  const { pointsGeo, pointsMat, meridianGeo, meridianMat } = useMemo(() => {
    const pointCount = cols * rows;
    const positions = new Float32Array(pointCount * 3);
    const phases = new Float32Array(pointCount);
    const weights = new Float32Array(pointCount);

    let ptr = 0;
    for (let r = 0; r < rows; r += 1) {
      const rz = r / Math.max(1, rows - 1);
      const z = THREE.MathUtils.lerp(4.2, -24.5, rz);
      const spreadX = THREE.MathUtils.lerp(9.5, 16.5, rz);
      for (let c = 0; c < cols; c += 1) {
        const cx = c / Math.max(1, cols - 1) - 0.5;
        const x = cx * spreadX;
        const y = -1.55 + Math.cos(cx * Math.PI * 1.6) * 0.14 - rz * 0.18;
        positions[ptr * 3] = x;
        positions[ptr * 3 + 1] = y;
        positions[ptr * 3 + 2] = z;
        phases[ptr] = c * 0.28 + r * 0.21;
        weights[ptr] = (1 - rz * 0.55) * (0.45 + ((r + c) % 3) * 0.22);
        ptr += 1;
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geo.setAttribute('aWeight', new THREE.BufferAttribute(weights, 1));

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uWaveAmp: { value: 0.26 },
        uConvergeOffset: { value: 0 },
        uTrail0: { value: new THREE.Vector2(0, -6) },
        uTrail1: { value: new THREE.Vector2(0, -6) },
        uTrail2: { value: new THREE.Vector2(0, -6) },
        uTrail3: { value: new THREE.Vector2(0, -6) },
        uPointerEnergy: { value: 0 },
        uOpacity: { value: 1 },
        uColor: { value: new THREE.Color('#f2f2f0') },
      },
      vertexShader: `
        attribute float aPhase;
        attribute float aWeight;
        uniform float uTime;
        uniform float uWaveAmp;
        uniform float uConvergeOffset;
        uniform vec2 uTrail0;
        uniform vec2 uTrail1;
        uniform vec2 uTrail2;
        uniform vec2 uTrail3;
        uniform float uPointerEnergy;
        varying float vAlpha;

        float nodeInfluence(vec2 xz, vec2 node, float radius) {
          vec2 d = xz - node;
          return exp(-dot(d, d) / radius);
        }

        void main() {
          vec3 pos = position;
          pos.y += sin(pos.x * 0.38 + uTime * 1.15 + aPhase) * uWaveAmp;
          pos.y += uConvergeOffset * (0.4 + aWeight * 0.6);

          // Delayed coherent trail response across the monochrome dot horizon
          vec2 xz = pos.xz;
          float inf0 = nodeInfluence(xz, uTrail0, 7.2) * 0.95;
          float inf1 = nodeInfluence(xz, uTrail1, 9.6) * 0.68;
          float inf2 = nodeInfluence(xz, uTrail2, 12.2) * 0.44;
          float inf3 = nodeInfluence(xz, uTrail3, 15.0) * 0.26;
          float trailField = clamp(inf0 + inf1 + inf2 + inf3, 0.0, 1.35) * uPointerEnergy;

          vec2 toLead = xz - uTrail0;
          float leadLen = length(toLead) + 0.001;
          vec2 leadDir = toLead / leadLen;

          pos.y += trailField * (0.48 + 0.16 * sin(aPhase + uTime * 1.8));
          pos.x += leadDir.x * trailField * 0.34;
          pos.z += leadDir.y * trailField * 0.28;

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPosition;

          float dist = max(1.0, -mvPosition.z);
          gl_PointSize = clamp((28.0 / dist) * (0.65 + aWeight * 0.5 + trailField * 0.32), 1.4, 5.2);

          float depthFade = smoothstep(28.0, 4.5, dist);
          vAlpha = depthFade * (0.28 + aWeight * 0.56 + trailField * 0.24);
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
          float soft = 1.0 - smoothstep(0.28, 0.5, d);
          gl_FragColor = vec4(uColor, vAlpha * soft * uOpacity);
        }
      `,
    });

    const lines: number[] = [];
    for (let i = -3; i <= 3; i += 1) {
      const nearX = i * 1.9;
      const farX = i * 3.1;
      lines.push(nearX, -1.78, 3.6, farX, -1.86, -24.0);
    }
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(lines, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: '#5a6272',
      transparent: true,
      opacity: 0.14,
    });

    return {
      pointsGeo: geo,
      pointsMat: mat,
      meridianGeo: lineGeo,
      meridianMat: lineMat,
    };
  }, [cols, rows]);

  useEffect(() => {
    settledEmittedRef.current = false;
    onSettledChangeRef.current(false);

    const root = rootRef.current;
    return () => {
      onSettledChangeRef.current(false);
      disposeWorldObject3D(root);
      disposeResourceLists([pointsGeo, meridianGeo], [pointsMat, meridianMat]);
    };
  }, [meridianGeo, meridianMat, pointsGeo, pointsMat]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    elapsedRef.current += dt;

    const entryAmp = 0.26 * Math.exp(-elapsedRef.current * 1.25);
    const entryDone = elapsedRef.current >= 2.85 && entryAmp < 0.008;

    // Delayed cursor inertia chain returning gradually to rest when pointer stops/leaves
    if (enableFinalePointer) {
      const rawX = pointerNdcRef.current?.x ?? 0;
      const rawY = pointerNdcRef.current?.y ?? 0;
      const moveDist = Math.hypot(
        rawX - lastRawCursorRef.current.x,
        rawY - lastRawCursorRef.current.y,
      );
      lastRawCursorRef.current.set(rawX, rawY);

      if (pointerActiveRef.current && moveDist > 0.0015) {
        pointerEnergyRef.current = Math.min(
          1.0,
          pointerEnergyRef.current + Math.min(0.45, moveDist * 3.8),
        );
      } else {
        pointerEnergyRef.current *= Math.exp(-dt * 1.25);
      }

      if (pointerActiveRef.current) {
        targetCursorRef.current.set(
          rawX * 8.2,
          THREE.MathUtils.lerp(-14.5, 2.5, (rawY + 1) * 0.5),
        );
      }

      const d0 = 1 - Math.exp(-dt * 7.2);
      const d1 = 1 - Math.exp(-dt * 4.4);
      const d2 = 1 - Math.exp(-dt * 2.8);
      const d3 = 1 - Math.exp(-dt * 1.8);

      trail0Ref.current.lerp(targetCursorRef.current, d0);
      trail1Ref.current.lerp(trail0Ref.current, d1);
      trail2Ref.current.lerp(trail1Ref.current, d2);
      trail3Ref.current.lerp(trail2Ref.current, d3);
    } else {
      pointerEnergyRef.current = 0;
    }

    const pointerIdle = pointerEnergyRef.current < 0.006;
    const settled = entryDone && pointerIdle;

    const opacityFactor = Math.max(0, Math.min(1, opacityFactorRef.current ?? 1));
    const role = transitionRoleRef?.current ?? 'steady';
    const convergeOffset =
      role === 'entering' ? (1 - opacityFactor) * 0.95 : 0;

    pointsMat.uniforms.uTime.value = elapsedRef.current;
    pointsMat.uniforms.uWaveAmp.value = entryDone ? 0 : entryAmp;
    pointsMat.uniforms.uConvergeOffset.value = convergeOffset;
    pointsMat.uniforms.uTrail0.value.copy(trail0Ref.current);
    pointsMat.uniforms.uTrail1.value.copy(trail1Ref.current);
    pointsMat.uniforms.uTrail2.value.copy(trail2Ref.current);
    pointsMat.uniforms.uTrail3.value.copy(trail3Ref.current);
    pointsMat.uniforms.uPointerEnergy.value = pointerIdle ? 0 : pointerEnergyRef.current;
    pointsMat.uniforms.uOpacity.value = opacityFactor;
    meridianMat.opacity = 0.14 * opacityFactor;

    if (settled && !settledEmittedRef.current) {
      settledEmittedRef.current = true;
      onSettledChangeRef.current(true);
    } else if (!settled && settledEmittedRef.current) {
      settledEmittedRef.current = false;
      onSettledChangeRef.current(false);
    }
  });

  return (
    <group ref={rootRef} name="world05-convergent-horizon">
      <points geometry={pointsGeo} material={pointsMat} frustumCulled={false} />
      <lineSegments geometry={meridianGeo} material={meridianMat} />
    </group>
  );
}
