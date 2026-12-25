import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChapterFiveSourcesDialog } from '../chapterFive/ChapterFiveSourcesDialog';
import { ChapterFiveStaticVisual } from '../chapterFive/ChapterFiveStaticVisual';
import { detectWebGLSupport } from '../chapterFourPrototype/webglUtils';
import {
  CHAPTER_HASH,
  parseRequestedChapterFromLocation,
} from '../navigation/chapterProgression';
import {
  WorldAnnotationOverlay,
  type WorldAnnotationProjectionHandle,
} from './annotations/WorldAnnotationOverlay';
import { WORLD_ANNOTATIONS } from './annotations/worldAnnotations';
import {
  detectInitialQualityTier,
  downgradeQualityTier,
  getQualityProfile,
  type QualityTier,
} from './qualityTier';
import { WorldCanvasHost } from './WorldCanvasHost';
import { WorldSpatialOverlay } from './WorldSpatialOverlay';
import {
  getNextWorld,
  getPrevWorld,
  parseWorldFromSearch,
  type AiLocalityMode,
  type FrameloopMode,
  type NeuralViewMode,
  type SimResolutionMode,
  type WorldId,
  type WorldTransitionKind,
} from './worldTypes';
import styles from './ChapterFiveWorldsStage.module.css';

export interface ChapterFiveWorldsStageProps {
  readonly embedded?: boolean;
  readonly suspendWebGL?: boolean;
  readonly entryNonce?: number;
  readonly reducedMotionOverride?: boolean;
  readonly onReadyMount?: () => void;
  readonly onChapterEnter?: () => void;
  readonly onNavigatePreviousChapter?: () => void;
  readonly onReturnToOpening?: () => void;
}

type RenderMode =
  | 'webgl'
  | 'svg-mobile'
  | 'svg-reduced-motion'
  | 'svg-webgl-fallback';

const WHEEL_THRESHOLD_PX = 140;
const WHEEL_COOLDOWN_MS = 900;

export default function ChapterFiveWorldsStage({
  embedded = false,
  suspendWebGL = false,
  entryNonce = 0,
  reducedMotionOverride,
  onReadyMount,
  onChapterEnter,
  onNavigatePreviousChapter,
  onReturnToOpening,
}: ChapterFiveWorldsStageProps = {}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const pointerNdcRef = useRef({ x: 0, y: 0 });
  const pointerActiveRef = useRef(false);
  const wheelAccumRef = useRef(0);
  const wheelCooldownUntilRef = useRef(0);

  const genSliderRef = useRef<HTMLInputElement | null>(null);
  const genReadoutRef = useRef<HTMLSpanElement | null>(null);
  const genStepRef = useRef<number>(1.0);
  const annotationHandleRef = useRef<WorldAnnotationProjectionHandle | null>(null);

  const onChapterEnterRef = useRef(onChapterEnter);
  onChapterEnterRef.current = onChapterEnter;
  const onReadyMountRef = useRef(onReadyMount);
  onReadyMountRef.current = onReadyMount;

  const [qualityTier, setQualityTier] = useState<QualityTier>(() =>
    detectInitialQualityTier(),
  );
  const qualityProfile = useMemo(
    () => getQualityProfile(qualityTier),
    [qualityTier],
  );

  const [activeWorld, setActiveWorld] = useState<WorldId>(() =>
    typeof window !== 'undefined'
      ? (parseWorldFromSearch(window.location.search) ?? 'ai-acceleration')
      : 'ai-acceleration',
  );
  const activeWorldRef = useRef<WorldId>(activeWorld);
  activeWorldRef.current = activeWorld;
  const [aiMode, setAiMode] = useState<AiLocalityMode>('global');
  const [neuralMode, setNeuralMode] = useState<NeuralViewMode>('raw');
  const [genStep, setGenStep] = useState<number>(1.0);
  const [genPaused, setGenPaused] = useState<boolean>(false);
  const [simMode, setSimMode] = useState<SimResolutionMode>('global');

  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionKind, setTransitionKind] =
    useState<WorldTransitionKind>('aperture-push-in');
  const [finaleSettled, setFinaleSettled] = useState(false);
  const [sourcesOpen, setSourcesOpen] = useState(false);

  const [forceFallback] = useState(() =>
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('fallback') === '1',
  );
  const [webglAvailable, setWebglAvailable] = useState(() => detectWebGLSupport());
  const [canvasFailed, setCanvasFailed] = useState(false);
  const [webglReady, setWebglReady] = useState(false);
  const [canvasResetKey, setCanvasResetKey] = useState(0);
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(max-width: 767px)').matches
      : false,
  );
  const [systemReducedMotion, setSystemReducedMotion] = useState(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );
  const [inViewport, setInViewport] = useState(!embedded);
  const [isTabHidden, setIsTabHidden] = useState(() =>
    typeof document !== 'undefined' ? document.hidden : false,
  );

  const [canvasMountAllowed, setCanvasMountAllowed] = useState(!suspendWebGL);
  const wasSuspendedRef = useRef(suspendWebGL);
  const syncedEntryNonceRef = useRef<number>(-1);

  useEffect(() => {
    onReadyMountRef.current?.();
  }, []);

  const handleRequestQualityDowngrade = useCallback(() => {
    setQualityTier((prev) => downgradeQualityTier(prev));
  }, []);

  const syncGenDomDisplay = useCallback((stepT: number) => {
    const clamped = Math.max(0, Math.min(1, stepT));
    const pct = Math.round((1 - clamped) * 100);
    if (genSliderRef.current) {
      genSliderRef.current.value = String(pct);
      genSliderRef.current.style.setProperty('--slider-progress', `${pct}%`);
    }
    if (genReadoutRef.current) {
      genReadoutRef.current.textContent = `t = ${clamped.toFixed(2)}`;
    }
    if (stageRef.current) {
      stageRef.current.dataset.genStep = clamped.toFixed(2);
    }
  }, []);

  const handleAutoStepSample = useCallback(
    (stepT: number) => {
      syncGenDomDisplay(stepT);
    },
    [syncGenDomDisplay],
  );

  const handleScrubGenStep = useCallback(
    (nextT: number) => {
      const clamped = Math.max(0, Math.min(1, Number(nextT.toFixed(2))));
      genStepRef.current = clamped;
      syncGenDomDisplay(clamped);
      setGenStep(clamped);
      setGenPaused(true);
    },
    [syncGenDomDisplay],
  );

  const handleResumeGenLoop = useCallback(() => {
    setGenPaused(false);
  }, []);

  useEffect(() => {
    if (activeWorld === 'generative-ai') {
      syncGenDomDisplay(genStepRef.current);
    }
  }, [activeWorld, genPaused, syncGenDomDisplay]);

  useEffect(() => {
    if (suspendWebGL) {
      wasSuspendedRef.current = true;
      setCanvasMountAllowed(false);
      return;
    }
    if (!wasSuspendedRef.current) {
      setCanvasMountAllowed(true);
      return;
    }
    let rafA = 0;
    let rafB = 0;
    rafA = window.requestAnimationFrame(() => {
      rafB = window.requestAnimationFrame(() => {
        wasSuspendedRef.current = false;
        setCanvasMountAllowed(true);
      });
    });
    return () => {
      window.cancelAnimationFrame(rafA);
      window.cancelAnimationFrame(rafB);
    };
  }, [suspendWebGL]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mobileMq = window.matchMedia('(max-width: 767px)');
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setIsMobileViewport(mobileMq.matches);
      setSystemReducedMotion(motionMq.matches);
    };
    sync();
    mobileMq.addEventListener('change', sync);
    motionMq.addEventListener('change', sync);
    return () => {
      mobileMq.removeEventListener('change', sync);
      motionMq.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const visibleNow = entry.isIntersecting && entry.intersectionRatio >= 0.1;
          setInViewport(visibleNow);
          if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
            onChapterEnterRef.current?.();
          }
        }
      },
      { threshold: [0.05, 0.1, 0.35] },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const syncVisibility = () => {
      setIsTabHidden(document.hidden);
    };
    document.addEventListener('visibilitychange', syncVisibility);
    return () => {
      document.removeEventListener('visibilitychange', syncVisibility);
    };
  }, []);

  const reducedMotion = Boolean(reducedMotionOverride || systemReducedMotion);
  const renderMode: RenderMode = reducedMotion
    ? 'svg-reduced-motion'
    : isMobileViewport
      ? 'svg-mobile'
      : forceFallback || !webglAvailable || canvasFailed
        ? 'svg-webgl-fallback'
        : 'webgl';

  const useWebGL = renderMode === 'webgl';
  const hasRecoverableWebGLError =
    canvasFailed && webglAvailable && !forceFallback && !reducedMotion && !isMobileViewport;
  const activeAnnotations = WORLD_ANNOTATIONS[activeWorld];

  const syncWorldUrl = useCallback(
    (world: WorldId, mode: 'push' | 'replace') => {
      if (typeof window === 'undefined') {
        return;
      }
      const params = new URLSearchParams(window.location.search);
      params.set('world', world);
      const query = params.toString();
      const targetHash = embedded ? CHAPTER_HASH.ch05 : window.location.hash;
      const nextUrl = `${window.location.pathname}${query ? `?${query}` : ''}${targetHash}`;
      const currentFull = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (nextUrl === currentFull) {
        return;
      }
      const nextState = {
        ...(typeof window.history.state === 'object' && window.history.state !== null
          ? window.history.state
          : {}),
        chapter: embedded ? 'ch05' : undefined,
        world,
      };
      if (mode === 'push') {
        window.history.pushState(nextState, '', nextUrl);
      } else {
        window.history.replaceState(nextState, '', nextUrl);
      }
    },
    [embedded],
  );

  useEffect(() => {
    if (suspendWebGL) {
      setWebglReady(false);
      return;
    }
    if (entryNonce > 0 && syncedEntryNonceRef.current !== entryNonce) {
      syncedEntryNonceRef.current = entryNonce;
      const fromUrl =
        typeof window !== 'undefined' ? parseWorldFromSearch(window.location.search) : null;
      const entryWorld = fromUrl ?? 'ai-acceleration';
      if (entryWorld !== activeWorldRef.current) {
        setFinaleSettled(false);
        setActiveWorld(entryWorld);
      }
      syncWorldUrl(entryWorld, 'replace');
      return;
    }
    if (syncedEntryNonceRef.current === -1) {
      syncedEntryNonceRef.current = entryNonce;
    }
    syncWorldUrl(activeWorldRef.current, 'replace');
  }, [entryNonce, suspendWebGL, syncWorldUrl]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }
    const onPopState = () => {
      if (embedded) {
        const ch = parseRequestedChapterFromLocation(window.location);
        if (ch !== 'ch05') {
          return;
        }
      }
      const targetWorld =
        parseWorldFromSearch(window.location.search) ?? 'ai-acceleration';
      if (targetWorld !== activeWorldRef.current) {
        setFinaleSettled(false);
        setActiveWorld(targetWorld);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
    };
  }, [embedded]);

  const selectWorld = useCallback(
    (next: WorldId) => {
      if (next === activeWorld || isTransitioning) {
        return;
      }
      setFinaleSettled(false);
      setActiveWorld(next);
      syncWorldUrl(next, 'push');
    },
    [activeWorld, isTransitioning, syncWorldUrl],
  );

  useEffect(() => {
    if (useWebGL || typeof window === 'undefined') {
      return;
    }
    window.__SILICON_CH05B_DIAG__ = {
      activeWorld,
      qualityTier,
      dpr: 1,
      renderWidth: window.innerWidth,
      renderHeight: window.innerHeight,
      drawCalls: 0,
      triangles: 0,
      transitionKind,
      isTransitioning: false,
      frameloopMode: 'never',
      finaleSettled: true,
      aiMode,
      neuralMode,
      genStep: Number(genStepRef.current.toFixed(2)),
      genPaused,
      simMode,
      annotationCount: activeAnnotations.length,
      geometries: 0,
      textures: 0,
      programs: 0,
      transitionCount: 0,
    };
  }, [
    activeAnnotations.length,
    activeWorld,
    aiMode,
    genPaused,
    neuralMode,
    qualityTier,
    simMode,
    transitionKind,
    useWebGL,
  ]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (sourcesOpen) {
        return;
      }
      const target = event.target;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (event.key === 'ArrowRight') {
        const next = getNextWorld(activeWorld);
        if (next) {
          selectWorld(next);
        }
      } else if (event.key === 'ArrowLeft') {
        const prev = getPrevWorld(activeWorld);
        if (prev) {
          selectWorld(prev);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeWorld, selectWorld, sourcesOpen]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) {
      return;
    }
    const onWheel = (event: WheelEvent) => {
      if (sourcesOpen || isTransitioning || !inViewport) {
        return;
      }
      const now = performance.now();
      if (now < wheelCooldownUntilRef.current) {
        return;
      }

      if (event.deltaY > 0) {
        const next = getNextWorld(activeWorld);
        if (!next) {
          wheelAccumRef.current = 0;
          return;
        }
        wheelAccumRef.current += event.deltaY;
        if (wheelAccumRef.current >= WHEEL_THRESHOLD_PX) {
          wheelAccumRef.current = 0;
          wheelCooldownUntilRef.current = now + WHEEL_COOLDOWN_MS;
          selectWorld(next);
        }
      } else if (event.deltaY < 0) {
        const prev = getPrevWorld(activeWorld);
        if (!prev) {
          wheelAccumRef.current = 0;
          return;
        }
        wheelAccumRef.current += Math.abs(event.deltaY);
        if (wheelAccumRef.current >= WHEEL_THRESHOLD_PX) {
          wheelAccumRef.current = 0;
          wheelCooldownUntilRef.current = now + WHEEL_COOLDOWN_MS;
          selectWorld(prev);
        }
      }
    };

    stage.addEventListener('wheel', onWheel, { passive: true });
    return () => {
      stage.removeEventListener('wheel', onWheel);
    };
  }, [activeWorld, inViewport, isTransitioning, selectWorld, sourcesOpen]);

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const rect = event.currentTarget.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) {
        return;
      }
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
      pointerNdcRef.current.x = Math.max(-1, Math.min(1, nx));
      pointerNdcRef.current.y = Math.max(-1, Math.min(1, ny));
      pointerActiveRef.current = true;

      if (
        activeWorld === 'finale' &&
        finaleSettled &&
        qualityProfile.enableFinalePointer
      ) {
        setFinaleSettled(false);
      }
    },
    [activeWorld, finaleSettled, qualityProfile.enableFinalePointer],
  );

  const handlePointerLeave = useCallback(() => {
    pointerActiveRef.current = false;
  }, []);

  const handleTransitionStateChange = useCallback(
    (nextTransitioning: boolean, kind: WorldTransitionKind) => {
      setIsTransitioning(nextTransitioning);
      setTransitionKind(kind);
    },
    [],
  );

  const handleWebGLFailure = useCallback(() => {
    setWebglReady(false);
    setCanvasFailed(true);
  }, []);

  const handleWebGLReady = useCallback(() => {
    setWebglReady(true);
  }, []);

  const handleRetryWebGL = useCallback(() => {
    setWebglAvailable(detectWebGLSupport());
    setCanvasFailed(false);
    setWebglReady(false);
    setCanvasResetKey((prev) => prev + 1);
  }, []);

  const effectiveSuspend = suspendWebGL || !canvasMountAllowed || !useWebGL;
  const loadState = !useWebGL
    ? hasRecoverableWebGLError
      ? 'error'
      : 'fallback'
    : effectiveSuspend
      ? 'suspended'
      : webglReady
        ? 'ready'
        : 'loading';
  const frameloopMode: FrameloopMode =
    effectiveSuspend || !inViewport || isTabHidden
      ? 'never'
      : activeWorld === 'finale' && finaleSettled && !isTransitioning
        ? 'demand'
        : 'always';

  return (
    <div
      ref={stageRef}
      className={styles.stageRoot}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      data-ch05b-stage
      data-active-world={activeWorld}
      data-quality-tier={qualityTier}
      data-ai-mode={aiMode}
      data-neural-mode={neuralMode}
      data-gen-step={genStep.toFixed(2)}
      data-gen-paused={genPaused ? 'true' : 'false'}
      data-sim-mode={simMode}
      data-render-mode={renderMode}
      data-ch05b-load-state={loadState}
      data-frameloop-mode={frameloopMode}
      data-transition-kind={transitionKind}
    >
      {useWebGL ? (
        <div className={styles.canvasLayer} data-ch05b-webgl-host>
          <WorldCanvasHost
            activeWorld={activeWorld}
            qualityProfile={qualityProfile}
            onRequestQualityDowngrade={handleRequestQualityDowngrade}
            aiMode={aiMode}
            neuralMode={neuralMode}
            genStepRef={genStepRef}
            genPaused={genPaused}
            onAutoStepSample={handleAutoStepSample}
            simMode={simMode}
            entryNonce={entryNonce}
            resetKey={canvasResetKey}
            frameloopMode={frameloopMode}
            finaleSettled={finaleSettled}
            suspendWebGL={effectiveSuspend}
            onFinaleSettledChange={setFinaleSettled}
            onTransitionStateChange={handleTransitionStateChange}
            onReady={handleWebGLReady}
            onWebGLFailure={handleWebGLFailure}
            pointerNdcRef={pointerNdcRef}
            pointerActiveRef={pointerActiveRef}
            annotationHandleRef={annotationHandleRef}
          />
        </div>
      ) : null}

      <div className={styles.spatialScrim} aria-hidden="true" />

      {useWebGL && activeAnnotations.length > 0 ? (
        <WorldAnnotationOverlay
          key={activeWorld}
          worldId={activeWorld}
          annotations={activeAnnotations}
          reducedMotion={reducedMotion}
          projectionHandleRef={annotationHandleRef}
        />
      ) : null}

      <WorldSpatialOverlay
        activeWorld={activeWorld}
        annotations={activeAnnotations}
        isCompactFallback={!useWebGL}
        aiMode={aiMode}
        neuralMode={neuralMode}
        genStep={genStep}
        genPaused={genPaused}
        genSliderRef={genSliderRef}
        genReadoutRef={genReadoutRef}
        simMode={simMode}
        isTransitioning={isTransitioning}
        hasRecoverableWebGLError={hasRecoverableWebGLError}
        onRetryWebGL={handleRetryWebGL}
        fallbackVisual={
          !useWebGL ? (
            <ChapterFiveStaticVisual
              stageId={activeWorld}
              aiMode={aiMode}
              neuralSplit={neuralMode === 'reconstructed' ? 0.92 : 0.08}
              genStep={genStep}
              simMode={simMode}
              className={styles.svgVisual}
            />
          ) : null
        }
        onChangeAiMode={setAiMode}
        onChangeNeuralMode={setNeuralMode}
        onScrubGenStep={handleScrubGenStep}
        onResumeGenLoop={handleResumeGenLoop}
        onChangeSimMode={setSimMode}
        onSelectWorld={selectWorld}
        onOpenSources={() => setSourcesOpen(true)}
        onNavigatePreviousChapter={onNavigatePreviousChapter}
        onReturnToOpening={onReturnToOpening}
      />

      <ChapterFiveSourcesDialog
        open={sourcesOpen}
        onClose={() => setSourcesOpen(false)}
      />
    </div>
  );
}

export { ChapterFiveWorldsStage };
