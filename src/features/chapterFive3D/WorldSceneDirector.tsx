import { useCallback, useEffect, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { gsap, useGSAP } from '../../motion/gsapSetup';
import type { WorldAnnotationProjectionHandle } from './annotations/WorldAnnotationOverlay';
import { WorldAnnotationProjector } from './annotations/WorldAnnotationProjector';
import { WORLD_ANNOTATIONS } from './annotations/worldAnnotations';
import { ChapterFiveDarkroomEnvironment } from './ChapterFiveDarkroomEnvironment';
import { ChapterFiveStudioAtmosphere } from './ChapterFiveStudioAtmosphere';
import type { QualityProfile } from './qualityTier';
import { WorldCameraRig } from './WorldCameraRig';
import { World01AiVault } from './worlds/World01AiVault';
import { World02NeuralRadiance } from './worlds/World02NeuralRadiance';
import { World03LatentDenoising } from './worlds/World03LatentDenoising';
import { World04ContinuumEngine } from './worlds/World04ContinuumEngine';
import { World05FinaleHorizon } from './worlds/World05FinaleHorizon';
import {
  resolveTransitionKind,
  type AiLocalityMode,
  type FrameloopMode,
  type NeuralViewMode,
  type SimResolutionMode,
  type WorldId,
  type WorldTransitionKind,
  type WorldTransitionRole,
} from './worldTypes';

export interface WorldSceneDirectorProps {
  readonly activeWorld: WorldId;
  readonly qualityProfile: QualityProfile;
  readonly onRequestQualityDowngrade: () => void;
  readonly aiMode: AiLocalityMode;
  readonly neuralMode: NeuralViewMode;
  readonly genStepRef: React.MutableRefObject<number>;
  readonly genPaused: boolean;
  readonly onAutoStepSample: (stepT: number) => void;
  readonly simMode: SimResolutionMode;
  readonly entryNonce: number;
  readonly frameloopMode: FrameloopMode;
  readonly finaleSettled: boolean;
  readonly onFinaleSettledChange: (settled: boolean) => void;
  readonly onTransitionStateChange: (
    transitioning: boolean,
    kind: WorldTransitionKind,
  ) => void;
  readonly onReady?: () => void;
  readonly pointerNdcRef: React.RefObject<{ x: number; y: number }>;
  readonly pointerActiveRef: React.RefObject<boolean>;
  readonly annotationHandleRef: React.RefObject<WorldAnnotationProjectionHandle | null>;
}

const FRAME_WINDOW_SIZE = 90;
const SLOW_FRAME_THRESHOLD_SEC = 0.036;
const DOWNGRADE_COOLDOWN_MS = 12000;

export function WorldSceneDirector({
  activeWorld,
  qualityProfile,
  onRequestQualityDowngrade,
  aiMode,
  neuralMode,
  genStepRef,
  genPaused,
  onAutoStepSample,
  simMode,
  entryNonce,
  frameloopMode,
  finaleSettled,
  onFinaleSettledChange,
  onTransitionStateChange,
  onReady,
  pointerNdcRef,
  pointerActiveRef,
  annotationHandleRef,
}: WorldSceneDirectorProps) {
  const { gl, invalidate } = useThree();
  const [outgoingWorld, setOutgoingWorld] = useState<WorldId | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const readyNotifiedRef = useRef(false);

  const prevWorldRef = useRef<WorldId>(activeWorld);
  const transitionKindRef = useRef<WorldTransitionKind>('aperture-push-in');
  const isTransitioningRef = useRef(false);
  const transitionCountRef = useRef(0);

  const incomingOpacityRef = useRef(1);
  const outgoingOpacityRef = useRef(0);
  const incomingRoleRef = useRef<WorldTransitionRole>('steady');
  const outgoingRoleRef = useRef<WorldTransitionRole>('exiting');

  const onTransitionStateChangeRef = useRef(onTransitionStateChange);
  onTransitionStateChangeRef.current = onTransitionStateChange;

  const onDowngradeRef = useRef(onRequestQualityDowngrade);
  onDowngradeRef.current = onRequestQualityDowngrade;

  const perfStateRef = useRef({
    frameCount: 0,
    deltaSum: 0,
    slowWindows: 0,
    lastDowngradeAt: 0,
  });

  const frameloopRef = useRef(frameloopMode);
  frameloopRef.current = frameloopMode;

  const publishDiagnostics = useCallback(() => {
    if (typeof window === 'undefined') {
      return;
    }
    const sizeVec = new THREE.Vector2();
    gl.getDrawingBufferSize(sizeVec);
    window.__SILICON_CH05B_DIAG__ = {
      activeWorld,
      qualityTier: qualityProfile.tier,
      dpr: Number(gl.getPixelRatio().toFixed(2)),
      renderWidth: sizeVec.x,
      renderHeight: sizeVec.y,
      drawCalls: gl.info.render.calls,
      triangles: gl.info.render.triangles,
      transitionKind: transitionKindRef.current,
      isTransitioning: isTransitioningRef.current,
      frameloopMode,
      finaleSettled,
      aiMode,
      neuralMode,
      genStep: Number(genStepRef.current.toFixed(2)),
      genPaused,
      simMode,
      annotationCount: WORLD_ANNOTATIONS[activeWorld]?.length ?? 0,
      geometries: gl.info.memory.geometries,
      textures: gl.info.memory.textures,
      programs: gl.info.programs?.length ?? 0,
      transitionCount: transitionCountRef.current,
    };
  }, [
    activeWorld,
    aiMode,
    finaleSettled,
    frameloopMode,
    genPaused,
    genStepRef,
    gl,
    neuralMode,
    qualityProfile.tier,
    simMode,
  ]);

  useEffect(() => {
    publishDiagnostics();
    if (!readyNotifiedRef.current) {
      readyNotifiedRef.current = true;
      onReady?.();
    }
    const timer = window.setTimeout(publishDiagnostics, 200);
    return () => {
      window.clearTimeout(timer);
    };
  }, [onReady, publishDiagnostics]);

  // Conservative one-way performance downgrade monitor with hysteresis (no oscillation)
  useFrame((_, rawDelta) => {
    if (
      qualityProfile.tier === 'low' ||
      frameloopRef.current !== 'always' ||
      isTransitioningRef.current
    ) {
      perfStateRef.current.frameCount = 0;
      perfStateRef.current.deltaSum = 0;
      return;
    }

    // Ignore tab-switch spikes > 250ms
    if (rawDelta > 0.25) {
      return;
    }

    const p = perfStateRef.current;
    p.frameCount += 1;
    p.deltaSum += rawDelta;

    if (p.frameCount >= FRAME_WINDOW_SIZE) {
      const avg = p.deltaSum / p.frameCount;
      p.frameCount = 0;
      p.deltaSum = 0;

      if (avg > SLOW_FRAME_THRESHOLD_SEC) {
        p.slowWindows += 1;
        const now = performance.now();
        if (
          p.slowWindows >= 2 &&
          now - p.lastDowngradeAt >= DOWNGRADE_COOLDOWN_MS
        ) {
          p.slowWindows = 0;
          p.lastDowngradeAt = now;
          onDowngradeRef.current();
        }
      } else {
        p.slowWindows = 0;
      }
    }
  });

  useGSAP(
    () => {
      const prevWorld = prevWorldRef.current;
      if (prevWorld === activeWorld) {
        incomingOpacityRef.current = 1;
        outgoingOpacityRef.current = 0;
        incomingRoleRef.current = 'steady';
        setOutgoingWorld(null);
        isTransitioningRef.current = false;
        setIsTransitioning(false);
        onTransitionStateChangeRef.current(false, transitionKindRef.current);
        return;
      }

      prevWorldRef.current = activeWorld;
      transitionCountRef.current += 1;

      const kind = resolveTransitionKind(prevWorld, activeWorld);
      transitionKindRef.current = kind;
      isTransitioningRef.current = true;
      setOutgoingWorld(prevWorld);
      setIsTransitioning(true);
      onTransitionStateChangeRef.current(true, kind);

      outgoingOpacityRef.current = 1;
      incomingOpacityRef.current = 0;
      outgoingRoleRef.current = 'exiting';
      incomingRoleRef.current = 'entering';

      const outProxy = { value: 1 };
      const inProxy = { value: 0 };

      const tl = gsap.timeline({
        onUpdate: () => {
          outgoingOpacityRef.current = outProxy.value;
          incomingOpacityRef.current = inProxy.value;
          invalidate();
        },
        onComplete: () => {
          outgoingOpacityRef.current = 0;
          incomingOpacityRef.current = 1;
          incomingRoleRef.current = 'steady';
          isTransitioningRef.current = false;
          setOutgoingWorld(null);
          setIsTransitioning(false);
          onTransitionStateChangeRef.current(false, kind);
          invalidate();
          window.setTimeout(publishDiagnostics, 160);
        },
      });

      tl.to(outProxy, { value: 0, duration: 0.44, ease: 'power2.in' }, 0).to(
        inProxy,
        { value: 1, duration: 0.62, ease: 'power2.out' },
        0.2,
      );

      return () => {
        tl.kill();
      };
    },
    { dependencies: [activeWorld, invalidate, publishDiagnostics] },
  );

  const renderWorld = (worldId: WorldId, isOutgoing: boolean) => {
    const opacityRef = isOutgoing ? outgoingOpacityRef : incomingOpacityRef;
    const roleRef = isOutgoing ? outgoingRoleRef : incomingRoleRef;
    const keyPrefix = isOutgoing ? 'out' : 'in';

    if (worldId === 'ai-acceleration') {
      return (
        <World01AiVault
          key={`${keyPrefix}-vault`}
          aiMode={aiMode}
          opacityFactorRef={opacityRef}
          transitionRoleRef={roleRef}
        />
      );
    }
    if (worldId === 'neural-rendering') {
      return (
        <World02NeuralRadiance
          key={`${keyPrefix}-neural`}
          neuralMode={neuralMode}
          opacityFactorRef={opacityRef}
          transitionRoleRef={roleRef}
        />
      );
    }
    if (worldId === 'generative-ai') {
      return (
        <World03LatentDenoising
          key={`${keyPrefix}-generative`}
          genStepRef={genStepRef}
          genPaused={genPaused}
          noiseCount={qualityProfile.world03NoiseCount}
          onAutoStepSample={onAutoStepSample}
          opacityFactorRef={opacityRef}
          transitionRoleRef={roleRef}
        />
      );
    }
    if (worldId === 'real-time-simulation') {
      return (
        <World04ContinuumEngine
          key={`${keyPrefix}-simulation`}
          simMode={simMode}
          opacityFactorRef={opacityRef}
          transitionRoleRef={roleRef}
        />
      );
    }
    return (
      <World05FinaleHorizon
        key={`${keyPrefix}-finale`}
        qualityProfile={qualityProfile}
        pointerNdcRef={pointerNdcRef}
        pointerActiveRef={pointerActiveRef}
        opacityFactorRef={opacityRef}
        transitionRoleRef={roleRef}
        onSettledChange={isOutgoing ? () => undefined : onFinaleSettledChange}
      />
    );
  };

  return (
    <>
      <color attach="background" args={['#050507']} />
      <fogExp2 attach="fog" args={['#050507', 0.036]} />

      <ChapterFiveDarkroomEnvironment />
      <ChapterFiveStudioAtmosphere
        isFinale={activeWorld === 'finale'}
        qualityProfile={qualityProfile}
        pointerNdcRef={pointerNdcRef}
      />

      <ambientLight intensity={0.24} color="#dce1ea" />
      <directionalLight position={[5.5, 6.2, 4.8]} intensity={1.78} color="#f5f7fb" />
      <directionalLight position={[-6.2, 3.0, -3.5]} intensity={1.08} color="#cfd6e2" />
      <directionalLight position={[0.4, -3.8, -5.2]} intensity={0.64} color="#9aa3b2" />

      <WorldCameraRig
        activeWorld={activeWorld}
        aiMode={aiMode}
        neuralMode={neuralMode}
        simMode={simMode}
        entryNonce={entryNonce}
        isTransitioning={isTransitioning}
        finaleSettled={finaleSettled}
        pointerNdcRef={pointerNdcRef}
      />

      <WorldAnnotationProjector
        activeWorld={activeWorld}
        projectionHz={qualityProfile.annotationProjectionHz}
        projectionHandleRef={annotationHandleRef}
      />

      {outgoingWorld ? renderWorld(outgoingWorld, true) : null}
      {renderWorld(activeWorld, false)}

      <ToneMappingSync />
    </>
  );
}

function ToneMappingSync() {
  const { gl } = useThree();
  useEffect(() => {
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.06;
  }, [gl]);
  return null;
}
