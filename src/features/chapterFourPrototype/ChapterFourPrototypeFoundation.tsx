import {
  Component,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ErrorInfo,
  type ReactNode,
} from 'react';
import { useGSAP } from '@gsap/react';
import { useGLTF } from '@react-three/drei';
import { gsap } from '../../motion/gsapSetup';
import type {
  AnnotationProjectionFrame,
  HardwareSpecimenConfig,
  SpecimenDiagnostics,
  SpecimenId,
} from './annotationTypes';
import { EngineeringShowcaseBackdrop } from './EngineeringShowcaseBackdrop';
import { GPU_PCB_SPECIMEN_CONFIG } from './gpuPcbSpecimen';
import {
  HardwareAnnotationOverlay,
  type AnnotationProjectionHandle,
} from './HardwareAnnotationOverlay';
import { RTX_4090_SPECIMEN_CONFIG } from './rtx4090Annotations';
import {
  FAN_PORTAL_CAMERA_POS,
  FAN_PORTAL_TARGET,
  Rtx4090SceneCanvas,
  getCanvasMountCount,
  type CameraTelemetry,
  type SceneRigController,
} from './Rtx4090SceneCanvas';
import { SiliconArchitectureExplorer } from './silicon/SiliconArchitectureExplorer';
import {
  SILICON_HEADER_SUBTITLE,
  SILICON_HEADER_TITLE,
  SILICON_STORY_STAGES,
  type SiliconStoryRuntimeState,
} from './silicon/siliconGuidedStory';
import { getEnvironmentBuildCount } from './StudioDarkroomEnvironment';
import { detectWebGLSupport } from './webglUtils';
import { resolveAppUrl } from '../../utils/publicUrl';
import styles from './ChapterFourPrototypeFoundation.module.css';

interface BoundaryProps {
  readonly children: ReactNode;
  readonly resetKey?: number;
  readonly onErrorFallback: () => void;
}

interface BoundaryState {
  readonly hasError: boolean;
}

class ViewerErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  public state: BoundaryState = { hasError: false };

  public static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  public componentDidUpdate(prevProps: BoundaryProps): void {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  public componentDidCatch(_error: Error, _info: ErrorInfo): void {
    this.props.onErrorFallback();
  }

  public render(): ReactNode {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

export interface ChapterFourPrototypeProps {
  readonly embedded?: boolean;
  readonly activeInFlow?: boolean;
  readonly suspendWebGL?: boolean;
  readonly entryMode?: 'standard' | 'fan-portal';
  readonly portalEntryNonce?: number;
  readonly reducedMotionOverride?: boolean;
  readonly onReadyMount?: () => void;
  readonly onNavigatePreviousChapter?: () => void;
  readonly onNavigateNextChapter?: () => void;
}

type EntrancePhase = 'waiting' | 'playing' | 'done';
type ChapterFourViewId = SpecimenId | 'silicon';

const SPECIMENS: Record<SpecimenId, HardwareSpecimenConfig> = {
  exterior: RTX_4090_SPECIMEN_CONFIG,
  pcb: GPU_PCB_SPECIMEN_CONFIG,
};

const VIEW_ORDER: readonly ChapterFourViewId[] = ['exterior', 'pcb', 'silicon'];

const VIEW_LABELS: Record<ChapterFourViewId, string> = {
  exterior: 'EXTERIOR',
  pcb: 'ARCHITECTURE',
  silicon: 'INSIDE THE SILICON',
};

// Camera target aligned directly with PCB verified GPU die anchor for PCB -> Silicon package dive
const PCB_DIE_ANCHOR: readonly [number, number, number] = [-0.105, -0.033, -0.042];
const PCB_DIE_DIVE_CAMERA: readonly [number, number, number] = [-0.08, 0.72, 0.42];

function formatSignedDeg(deg: number): string {
  const normalized = Object.is(deg, -0) || Math.abs(deg) < 0.05 ? 0 : deg;
  return `${normalized >= 0 ? '+' : ''}${normalized.toFixed(1)}°`;
}

export default function ChapterFourPrototypeFoundation({
  embedded = false,
  activeInFlow = true,
  suspendWebGL = false,
  entryMode = 'standard',
  portalEntryNonce = 0,
  reducedMotionOverride,
  onReadyMount,
  onNavigatePreviousChapter,
  onNavigateNextChapter,
}: ChapterFourPrototypeProps = {}) {
  const [activeViewId, setActiveViewId] = useState<ChapterFourViewId>('exterior');
  const [isSiliconPlaying, setIsSiliconPlaying] = useState(false);

  const onReadyMountRef = useRef(onReadyMount);
  onReadyMountRef.current = onReadyMount;

  useEffect(() => {
    onReadyMountRef.current?.();
  }, []);

  const isSiliconView = activeViewId === 'silicon';
  const specimen: HardwareSpecimenConfig | null = isSiliconView ? null : SPECIMENS[activeViewId];
  const canvasSpecimen: HardwareSpecimenConfig = isSiliconView
    ? RTX_4090_SPECIMEN_CONFIG
    : SPECIMENS[activeViewId];

  const siliconStoryRef = useRef<SiliconStoryRuntimeState>({
    time: 0,
    progress: 0,
    stageIndex: 0,
    isPlaying: false,
  });

  const [forceFallback] = useState(() =>
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('fallback') === '1',
  );
  const [webglAvailable, setWebglAvailable] = useState(() => detectWebGLSupport());
  const [canvasFailed, setCanvasFailed] = useState(false);
  const [modelReady, setModelReady] = useState(false);
  const [systemReducedMotion, setSystemReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [entrancePhase, setEntrancePhase] = useState<EntrancePhase>('waiting');
  const [isResetting, setIsResetting] = useState(false);
  const [isTransitioningSpecimen, setIsTransitioningSpecimen] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const [activeAnnotationVisible, setActiveAnnotationVisible] = useState(true);

  const specimenRef = useRef<HardwareSpecimenConfig | null>(specimen);
  specimenRef.current = specimen;
  const latestProjectionFrameRef = useRef<AnnotationProjectionFrame | null>(null);

  const reducedMotion = Boolean(reducedMotionOverride || systemReducedMotion);
  const fanAnimationActive =
    Boolean(specimen?.hasFanAnimation) &&
    !reducedMotion &&
    !isTransitioningSpecimen &&
    (activeInFlow || (entryMode === 'fan-portal' && modelReady));
  const [canvasMountAllowed, setCanvasMountAllowed] = useState(!suspendWebGL);
  const [viewerResetKey, setViewerResetKey] = useState(0);
  const canvasFanAnimationActive = isSiliconView
    ? isSiliconPlaying && !reducedMotion && !isTransitioningSpecimen && modelReady
    : fanAnimationActive;
  const webglUnsupported = forceFallback || !webglAvailable;
  const hasRecoverableError = canvasFailed && webglAvailable && !forceFallback;
  const showFallback = webglUnsupported || canvasFailed;
  const effectiveSuspend = suspendWebGL || !canvasMountAllowed;
  const loadState = effectiveSuspend
    ? 'suspended'
    : webglUnsupported
      ? 'fallback'
      : canvasFailed
        ? 'error'
        : modelReady
          ? 'ready'
          : 'loading';
  const activeMobileAnnotation =
    specimen?.annotations.find((a) => a.id === (pinnedId ?? hoveredId)) ?? null;

  const headerTitle = specimen ? specimen.title : SILICON_HEADER_TITLE;
  const headerSubtitle = specimen ? specimen.subtitle : SILICON_HEADER_SUBTITLE;

  const stageRootRef = useRef<HTMLElement>(null);
  const canvasLayerRef = useRef<HTMLDivElement>(null);
  const siliconHostRef = useRef<HTMLDivElement>(null);
  const identityCopyRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<SceneRigController | null>(null);
  const projectionHandleRef = useRef<AnnotationProjectionHandle>(null);
  const entranceTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const specimenTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const entrancePlayedRef = useRef(false);
  const lastStagedNonceRef = useRef<number>(-1);
  const entranceRunsRef = useRef(0);
  const activeViewIdRef = useRef<ChapterFourViewId>(activeViewId);
  activeViewIdRef.current = activeViewId;
  const waitingForIncomingReadyRef = useRef(false);
  const transitionTargetIdRef = useRef<ChapterFourViewId | null>(null);
  const memRefreshTimerRef = useRef<number | null>(null);
  const wasSuspendedRef = useRef(suspendWebGL);
  const suspendWebGLRef = useRef(suspendWebGL);
  suspendWebGLRef.current = suspendWebGL;

  // Direct DOM refs for live X / Y coordinate updates (zero React re-renders during orbit or reset)
  const coordXRef = useRef<HTMLSpanElement>(null);
  const coordYRef = useRef<HTMLSpanElement>(null);

  const syncMemoryAttributes = useCallback(() => {
    const root = stageRootRef.current;
    const stats = controllerRef.current?.getMemoryStats();
    if (root && stats) {
      root.dataset.ch04MemGeoms = String(stats.geometries);
      root.dataset.ch04MemTexs = String(stats.textures);
    }
  }, []);

  const schedulePostDisposalTelemetry = useCallback(() => {
    if (memRefreshTimerRef.current !== null) {
      window.clearTimeout(memRefreshTimerRef.current);
    }
    memRefreshTimerRef.current = window.setTimeout(() => {
      memRefreshTimerRef.current = null;
      syncMemoryAttributes();
    }, 160);
  }, [syncMemoryAttributes]);

  const handleRetryThreeD = useCallback(() => {
    useGLTF.clear(RTX_4090_SPECIMEN_CONFIG.modelUrl);
    useGLTF.clear(GPU_PCB_SPECIMEN_CONFIG.modelUrl);
    setWebglAvailable(detectWebGLSupport());
    setCanvasFailed(false);
    setModelReady(false);
    wasSuspendedRef.current = false;
    entrancePlayedRef.current = false;
    setEntrancePhase('waiting');
    setViewerResetKey((k) => k + 1);
  }, []);

  useEffect(() => {
    if (suspendWebGL) {
      wasSuspendedRef.current = true;
      setCanvasMountAllowed(false);
      entranceTimelineRef.current?.kill();
      entranceTimelineRef.current = null;
      controllerRef.current?.cancelResetAnimation();
      specimenTimelineRef.current?.kill();
      specimenTimelineRef.current = null;
      controllerRef.current = null;
      waitingForIncomingReadyRef.current = false;
      transitionTargetIdRef.current = null;
      setPinnedId(null);
      setHoveredId(null);
      setIsSiliconPlaying(false);
      setIsResetting(false);
      setIsTransitioningSpecimen(false);
      setModelReady(false);
      setEntrancePhase('waiting');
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
        if (canvasFailed && !webglUnsupported) {
          useGLTF.clear(RTX_4090_SPECIMEN_CONFIG.modelUrl);
          useGLTF.clear(GPU_PCB_SPECIMEN_CONFIG.modelUrl);
          setCanvasFailed(false);
          setViewerResetKey((k) => k + 1);
        }
        setCanvasMountAllowed(true);
      });
    });
    return () => {
      window.cancelAnimationFrame(rafA);
      window.cancelAnimationFrame(rafB);
    };
  }, [suspendWebGL, canvasFailed, webglUnsupported]);

  useEffect(() => {
    return () => {
      if (memRefreshTimerRef.current !== null) {
        window.clearTimeout(memRefreshTimerRef.current);
      }
      specimenTimelineRef.current?.kill();
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setSystemReducedMotion(mq.matches);
      if (mq.matches) {
        if (entranceTimelineRef.current) {
          entranceTimelineRef.current.progress(1);
        }
        if (specimenTimelineRef.current) {
          specimenTimelineRef.current.progress(1);
        }
        controllerRef.current?.cancelResetAnimation();
        setIsResetting(false);
        setEntrancePhase('done');
      }
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Keyboard Escape dismisses pinned annotation in 3D view
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') {
        return;
      }
      if (activeViewIdRef.current !== 'silicon') {
        setPinnedId(null);
        setHoveredId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [entrancePhase]);

  const handleDiagnostics = useCallback((diag: SpecimenDiagnostics) => {
    setModelReady(diag.ready);

    const root = stageRootRef.current;
    if (root) {
      root.dataset.ch04CenterOffset = String(diag.centerDistanceFromOrigin);
      root.dataset.ch04Fans = diag.fanNodes.join(',');
      root.dataset.ch04Anims = diag.animationNames.join(',');
      root.dataset.ch04MemGeoms = String(diag.memoryGeometries);
      root.dataset.ch04MemTexs = String(diag.memoryTextures);
      root.dataset.ch04CanvasMounts = String(getCanvasMountCount());
      root.dataset.ch04EnvBuilds = String(getEnvironmentBuildCount());
    }
  }, []);

  const handleCameraChange = useCallback((telemetry: CameraTelemetry) => {
    const root = stageRootRef.current;
    if (root) {
      root.dataset.ch04CameraDist = String(telemetry.distance);
      root.dataset.ch04CameraAzim = String(telemetry.azimuthDeg);
      root.dataset.ch04CameraPolar = String(telemetry.polarDeg);
      root.dataset.ch04CameraElev = String(telemetry.elevationDeg);
    }

    if (coordXRef.current) {
      coordXRef.current.textContent = `X ${formatSignedDeg(telemetry.azimuthDeg)}`;
    }
    if (coordYRef.current) {
      coordYRef.current.textContent = `Y ${formatSignedDeg(telemetry.elevationDeg)}`;
    }
  }, []);

  const handleProjectAnnotations = useCallback((frame: AnnotationProjectionFrame) => {
    const currentSpecimen = specimenRef.current;
    if (!currentSpecimen || frame.specimenId !== currentSpecimen.specimenId) {
      return;
    }
    latestProjectionFrameRef.current = frame;
    projectionHandleRef.current?.updateProjections(frame);
  }, []);

  // Sync overlay & clear residual transition opacity whenever modelReady, specimen, or settled transition updates
  useEffect(() => {
    if (showFallback || isSiliconView || !modelReady || !specimen) {
      return;
    }
    if (!isTransitioningSpecimen && entrancePhase === 'done') {
      const pinElements = stageRootRef.current?.querySelectorAll<HTMLElement>('[data-ch04-pin]');
      if (pinElements) {
        for (const pin of pinElements) {
          pin.style.removeProperty('opacity');
        }
      }
    }
    const cachedFrame = latestProjectionFrameRef.current;
    if (cachedFrame && cachedFrame.specimenId === specimen.specimenId) {
      projectionHandleRef.current?.updateProjections(cachedFrame);
    }
    const rafId = requestAnimationFrame(() => {
      controllerRef.current?.forceProjectAnnotations();
      controllerRef.current?.invalidateFrame();
    });
    return () => cancelAnimationFrame(rafId);
  }, [showFallback, isSiliconView, modelReady, specimen, isTransitioningSpecimen, entrancePhase]);

  // Pre-stage close-up fan portal view behind the transition curtain on every Chapter 03 -> 04 entry
  useLayoutEffect(() => {
    if (showFallback || entryMode !== 'fan-portal' || activeInFlow) {
      return;
    }

    if (portalEntryNonce !== lastStagedNonceRef.current) {
      lastStagedNonceRef.current = portalEntryNonce;
      entrancePlayedRef.current = false;
      entranceTimelineRef.current?.kill();
      entranceTimelineRef.current = null;
      specimenTimelineRef.current?.kill();
      specimenTimelineRef.current = null;
      waitingForIncomingReadyRef.current = false;
      transitionTargetIdRef.current = null;
      setIsTransitioningSpecimen(false);
      controllerRef.current?.cancelResetAnimation();
      controllerRef.current?.setSpecimenTransform(1, 0);
      if (canvasLayerRef.current) {
        gsap.set(canvasLayerRef.current, { opacity: 1 });
      }
      setIsResetting(false);
      setPinnedId(null);
      setHoveredId(null);
      controllerRef.current?.clearHighlightedNodes(true);
      setEntrancePhase('waiting');

      if (activeViewIdRef.current !== 'exterior') {
        if (activeViewIdRef.current === 'pcb') {
          setModelReady(false);
        }
        setActiveViewId('exterior');
        return;
      }
    }

    if (!modelReady || entrancePlayedRef.current || activeViewId !== 'exterior') {
      return;
    }
    const rig = controllerRef.current;
    if (!rig) {
      return;
    }
    if (!reducedMotion) {
      rig.setLightingScale(0.35, 0.42, 0.55, 0.35, 0.15);
      rig.setIntroCameraPose(FAN_PORTAL_CAMERA_POS, FAN_PORTAL_TARGET);
      if (identityCopyRef.current) {
        gsap.set(identityCopyRef.current, {
          clipPath: 'inset(0 100% 0 0)',
          y: 12,
          opacity: 0.15,
        });
      }
      const pinElements = stageRootRef.current?.querySelectorAll('[data-ch04-pin]');
      if (pinElements && pinElements.length > 0) {
        gsap.set(pinElements, { opacity: 0 });
      }
    }
  }, [
    activeInFlow,
    activeViewId,
    entryMode,
    modelReady,
    portalEntryNonce,
    reducedMotion,
    showFallback,
  ]);

  // Single-run GSAP Cinematic Entrance or Fan-Portal Pull-Back Reveal per entry nonce
  useGSAP(
    () => {
      if (showFallback) {
        wasSuspendedRef.current = false;
        entrancePlayedRef.current = true;
        setEntrancePhase('done');
        return;
      }
      if (effectiveSuspend || !specimen || !modelReady || !activeInFlow) {
        return;
      }
      if (wasSuspendedRef.current) {
        wasSuspendedRef.current = false;
        entrancePlayedRef.current = true;
        entranceRunsRef.current += 1;
        const root = stageRootRef.current;
        if (root) {
          root.dataset.ch04EntranceRuns = String(entranceRunsRef.current);
        }
        const rig = controllerRef.current;
        if (rig) {
          rig.setSpecimenTransform(1, 0);
          rig.setLightingScale(
            specimen.lighting.env,
            specimen.lighting.key,
            specimen.lighting.rim,
            specimen.lighting.counterRim,
            specimen.lighting.shadowOpacity,
          );
          rig.setIntroCameraPose(specimen.heroCameraPos, specimen.heroCameraTarget);
          rig.forceProjectAnnotations();
          rig.invalidateFrame();
        }
        if (identityCopyRef.current) {
          gsap.set(identityCopyRef.current, {
            clipPath: 'inset(0 0% 0 0)',
            y: 0,
            opacity: 1,
          });
        }
        if (canvasLayerRef.current) {
          gsap.set(canvasLayerRef.current, { opacity: 1 });
        }
        setEntrancePhase('done');
        return;
      }
      if (entrancePlayedRef.current) {
        if (!isTransitioningSpecimen) {
          setEntrancePhase('done');
        }
        return;
      }

      entrancePlayedRef.current = true;
      entranceRunsRef.current += 1;

      const root = stageRootRef.current;
      if (root) {
        root.dataset.ch04EntranceRuns = String(entranceRunsRef.current);
      }

      const rig = controllerRef.current;
      const targetLighting = specimen.lighting;

      if (reducedMotion) {
        rig?.setSpecimenTransform(1, 0);
        rig?.setLightingScale(
          targetLighting.env,
          targetLighting.key,
          targetLighting.rim,
          targetLighting.counterRim,
          targetLighting.shadowOpacity,
        );
        rig?.setIntroCameraPose(specimen.heroCameraPos, specimen.heroCameraTarget);
        if (identityCopyRef.current) {
          gsap.set(identityCopyRef.current, {
            clipPath: 'inset(0 0% 0 0)',
            y: 0,
            opacity: 1,
          });
        }
        setEntrancePhase('done');
        return;
      }

      setEntrancePhase('playing');
      const isFanPortal = entryMode === 'fan-portal';

      const cameraProxy = isFanPortal
        ? {
          px: FAN_PORTAL_CAMERA_POS[0],
          py: FAN_PORTAL_CAMERA_POS[1],
          pz: FAN_PORTAL_CAMERA_POS[2],
          tx: FAN_PORTAL_TARGET[0],
          ty: FAN_PORTAL_TARGET[1],
          tz: FAN_PORTAL_TARGET[2],
          env: 0.35,
          key: 0.42,
          rim: 0.55,
          counterRim: 0.35,
          shadow: 0.15,
        }
        : {
          px: specimen.introStartCameraPos[0],
          py: specimen.introStartCameraPos[1],
          pz: specimen.introStartCameraPos[2],
          tx: specimen.heroCameraTarget[0],
          ty: specimen.heroCameraTarget[1],
          tz: specimen.heroCameraTarget[2],
          env: 0.05,
          key: 0.04,
          rim: 0.05,
          counterRim: 0.03,
          shadow: 0.0,
        };

      rig?.setSpecimenTransform(1, 0);
      rig?.setLightingScale(
        cameraProxy.env,
        cameraProxy.key,
        cameraProxy.rim,
        cameraProxy.counterRim,
        cameraProxy.shadow,
      );
      rig?.setIntroCameraPose(
        [cameraProxy.px, cameraProxy.py, cameraProxy.pz],
        [cameraProxy.tx, cameraProxy.ty, cameraProxy.tz],
      );

      const tl = gsap.timeline({
        onComplete: () => {
          entranceTimelineRef.current = null;
          setEntrancePhase('done');
          controllerRef.current?.invalidateFrame();
        },
      });
      entranceTimelineRef.current = tl;

      tl.to(
        cameraProxy,
        {
          env: targetLighting.env,
          key: targetLighting.key,
          rim: targetLighting.rim,
          counterRim: targetLighting.counterRim,
          shadow: targetLighting.shadowOpacity,
          duration: isFanPortal ? 1.6 : 1.85,
          ease: isFanPortal ? 'power2.out' : 'power2.inOut',
          onUpdate: () => {
            controllerRef.current?.setLightingScale(
              cameraProxy.env,
              cameraProxy.key,
              cameraProxy.rim,
              cameraProxy.counterRim,
              cameraProxy.shadow,
            );
          },
        },
        0,
      );

      tl.to(
        cameraProxy,
        {
          px: specimen.heroCameraPos[0],
          py: specimen.heroCameraPos[1],
          pz: specimen.heroCameraPos[2],
          tx: specimen.heroCameraTarget[0],
          ty: specimen.heroCameraTarget[1],
          tz: specimen.heroCameraTarget[2],
          duration: isFanPortal ? 2.15 : 2.3,
          ease: isFanPortal ? 'power2.inOut' : 'power3.out',
          onUpdate: () => {
            controllerRef.current?.setIntroCameraPose(
              [cameraProxy.px, cameraProxy.py, cameraProxy.pz],
              [cameraProxy.tx, cameraProxy.ty, cameraProxy.tz],
            );
          },
        },
        isFanPortal ? 0.08 : 0.15,
      );

      if (identityCopyRef.current) {
        tl.fromTo(
          identityCopyRef.current,
          { clipPath: 'inset(0 100% 0 0)', y: 12, opacity: 0.15 },
          {
            clipPath: 'inset(0 0% 0 0)',
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
          },
          isFanPortal ? 1.05 : 1.15,
        );
      }

      const pinElements = stageRootRef.current?.querySelectorAll('[data-ch04-pin]');
      if (pinElements && pinElements.length > 0) {
        tl.fromTo(
          pinElements,
          { opacity: 0 },
          { opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out' },
          isFanPortal ? 1.8 : 2.25,
        );
      }
    },
    {
      dependencies: [
        effectiveSuspend,
        modelReady,
        activeInFlow,
        showFallback,
        reducedMotion,
        entryMode,
        portalEntryNonce,
        specimen,
      ],
      scope: stageRootRef,
    },
  );

  // Stage 3A: Entering Inside the Silicon view cleanly with single RTX 4090 model ready
  useGSAP(
    () => {
      if (
        !isTransitioningSpecimen ||
        activeViewId !== 'silicon' ||
        transitionTargetIdRef.current !== 'silicon'
      ) {
        return;
      }
      if (!showFallback && !modelReady) {
        return;
      }

      const rig = controllerRef.current;
      const startStage = SILICON_STORY_STAGES[0];
      const rtxLighting = RTX_4090_SPECIMEN_CONFIG.lighting;

      rig?.setSpecimenTransform(1, 0);
      rig?.setLightingScale(
        rtxLighting.env,
        rtxLighting.key,
        rtxLighting.rim,
        rtxLighting.counterRim,
        rtxLighting.shadowOpacity,
      );
      if (!showFallback) {
        const initTime = reducedMotion ? startStage.reducedMotionTimeSec : 0;
        siliconStoryRef.current.time = initTime;
        siliconStoryRef.current.progress = initTime / 12;
        siliconStoryRef.current.stageIndex = 0;
        if (reducedMotion || canvasLayerRef.current?.style.opacity === '0') {
          rig?.setIntroCameraPose(startStage.cameraStartPos, startStage.cameraStartTarget);
        }
      }

      if (reducedMotion || showFallback) {
        if (canvasLayerRef.current) {
          gsap.set(canvasLayerRef.current, { opacity: 1 });
        }
        if (identityCopyRef.current) {
          gsap.set(identityCopyRef.current, {
            clipPath: 'inset(0 0% 0 0)',
            y: 0,
            opacity: 1,
          });
        }
        if (siliconHostRef.current) {
          gsap.set(siliconHostRef.current, { opacity: 1, scale: 1 });
        }
        transitionTargetIdRef.current = null;
        setIsTransitioningSpecimen(false);
        schedulePostDisposalTelemetry();
        return;
      }

      specimenTimelineRef.current?.kill();
      const tl = gsap.timeline({
        onComplete: () => {
          specimenTimelineRef.current = null;
          transitionTargetIdRef.current = null;
          setIsTransitioningSpecimen(false);
          schedulePostDisposalTelemetry();
        },
      });
      specimenTimelineRef.current = tl;

      if (canvasLayerRef.current) {
        tl.to(canvasLayerRef.current, { opacity: 1, duration: 0.42, ease: 'power2.out' }, 0);
      }

      if (siliconHostRef.current) {
        tl.fromTo(
          siliconHostRef.current,
          { opacity: 0, scale: 0.985 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.48,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          0.04,
        );
      }

      if (identityCopyRef.current) {
        tl.fromTo(
          identityCopyRef.current,
          { clipPath: 'inset(0 100% 0 0)', y: 10, opacity: 0.15 },
          {
            clipPath: 'inset(0 0% 0 0)',
            y: 0,
            opacity: 1,
            duration: 0.54,
            ease: 'power3.out',
          },
          0.08,
        );
      }
    },
    {
      dependencies: [isTransitioningSpecimen, activeViewId, modelReady, reducedMotion, showFallback],
      scope: stageRootRef,
    },
  );

  // Stage 3C: Restoring EXTERIOR smoothly after leaving INSIDE THE SILICON (same mounted RTX 4090 GLB)
  useGSAP(
    () => {
      if (
        !isTransitioningSpecimen ||
        activeViewId !== 'exterior' ||
        transitionTargetIdRef.current !== 'exterior' ||
        waitingForIncomingReadyRef.current
      ) {
        return;
      }

      if (canvasLayerRef.current) {
        gsap.set(canvasLayerRef.current, { opacity: 1 });
      }
      controllerRef.current?.setSpecimenTransform(1, 0);

      if (reducedMotion || showFallback) {
        controllerRef.current?.setIntroCameraPose(
          RTX_4090_SPECIMEN_CONFIG.heroCameraPos,
          RTX_4090_SPECIMEN_CONFIG.heroCameraTarget,
        );
        if (identityCopyRef.current) {
          gsap.set(identityCopyRef.current, {
            clipPath: 'inset(0 0% 0 0)',
            y: 0,
            opacity: 1,
          });
        }
        const pins = stageRootRef.current?.querySelectorAll('[data-ch04-pin]');
        if (pins && pins.length > 0) {
          gsap.set(pins, { opacity: 1 });
        }
        transitionTargetIdRef.current = null;
        setIsTransitioningSpecimen(false);
        schedulePostDisposalTelemetry();
        return;
      }

      controllerRef.current?.animateCameraTo(
        RTX_4090_SPECIMEN_CONFIG.heroCameraPos,
        RTX_4090_SPECIMEN_CONFIG.heroCameraTarget,
        {
          duration: 0.85,
          ease: 'power2.inOut',
          clearanceBoost: 0.14,
          onComplete: () => {
            transitionTargetIdRef.current = null;
            setIsTransitioningSpecimen(false);
            controllerRef.current?.forceProjectAnnotations();
            controllerRef.current?.invalidateFrame();
            schedulePostDisposalTelemetry();
          },
        },
      );

      specimenTimelineRef.current?.kill();
      const tl = gsap.timeline({
        onComplete: () => {
          specimenTimelineRef.current = null;
        },
      });
      specimenTimelineRef.current = tl;

      if (identityCopyRef.current) {
        tl.fromTo(
          identityCopyRef.current,
          { clipPath: 'inset(0 100% 0 0)', y: 10, opacity: 0.15 },
          {
            clipPath: 'inset(0 0% 0 0)',
            y: 0,
            opacity: 1,
            duration: 0.54,
            ease: 'power3.out',
            clearProps: 'clipPath,transform,opacity',
          },
          0.12,
        );
      }

      const incomingPins = stageRootRef.current?.querySelectorAll('[data-ch04-pin]');
      if (incomingPins && incomingPins.length > 0) {
        tl.fromTo(
          incomingPins,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.34,
            stagger: 0.04,
            ease: 'power2.out',
            clearProps: 'opacity',
          },
          0.32,
        );
      }
    },
    {
      dependencies: [isTransitioningSpecimen, activeViewId, reducedMotion, showFallback],
      scope: stageRootRef,
    },
  );

  // Stage 3B: Emerging into incoming 3D specimen (Exterior or PCB) cleanly after lazy GLB mount
  useGSAP(
    () => {
      if (
        !isTransitioningSpecimen ||
        isSiliconView ||
        !specimen ||
        !modelReady ||
        !waitingForIncomingReadyRef.current ||
        transitionTargetIdRef.current !== activeViewId
      ) {
        return;
      }

      waitingForIncomingReadyRef.current = false;
      const rig = controllerRef.current;

      if (canvasLayerRef.current) {
        gsap.set(canvasLayerRef.current, { opacity: 1 });
      }

      if (showFallback || reducedMotion) {
        rig?.setSpecimenTransform(1, 0);
        rig?.setLightingScale(
          specimen.lighting.env,
          specimen.lighting.key,
          specimen.lighting.rim,
          specimen.lighting.counterRim,
          specimen.lighting.shadowOpacity,
        );
        rig?.setIntroCameraPose(specimen.heroCameraPos, specimen.heroCameraTarget);
        if (identityCopyRef.current) {
          gsap.set(identityCopyRef.current, {
            clipPath: 'inset(0 0% 0 0)',
            y: 0,
            opacity: 1,
          });
        }
        const pins = stageRootRef.current?.querySelectorAll('[data-ch04-pin]');
        if (pins && pins.length > 0) {
          gsap.set(pins, { opacity: 1 });
        }
        transitionTargetIdRef.current = null;
        setIsTransitioningSpecimen(false);
        schedulePostDisposalTelemetry();
        return;
      }

      rig?.setSpecimenTransform(0.92, 0.12);
      rig?.setLightingScale(0.08, 0.08, 0.12, 0.06, 0.04);
      rig?.setIntroCameraPose(specimen.introStartCameraPos, specimen.heroCameraTarget);

      if (identityCopyRef.current) {
        gsap.set(identityCopyRef.current, {
          clipPath: 'inset(0 100% 0 0)',
          y: 10,
          opacity: 0.15,
        });
      }
      const initialPins = stageRootRef.current?.querySelectorAll('[data-ch04-pin]');
      if (initialPins && initialPins.length > 0) {
        gsap.set(initialPins, { opacity: 0 });
      }

      rig?.animateCameraTo(specimen.heroCameraPos, specimen.heroCameraTarget, {
        duration: 1.24,
        ease: 'power2.inOut',
        clearanceBoost: 0.22,
      });

      const stateProxy = {
        scale: 0.92,
        yOffset: 0.12,
        env: 0.08,
        key: 0.08,
        rim: 0.12,
        counterRim: 0.06,
        shadow: 0.04,
      };

      specimenTimelineRef.current?.kill();
      const tl = gsap.timeline({
        onComplete: () => {
          specimenTimelineRef.current = null;
          transitionTargetIdRef.current = null;
          rig?.setSpecimenTransform(1, 0);
          rig?.setLightingScale(
            specimen.lighting.env,
            specimen.lighting.key,
            specimen.lighting.rim,
            specimen.lighting.counterRim,
            specimen.lighting.shadowOpacity,
          );
          setIsTransitioningSpecimen(false);
          rig?.invalidateFrame();
          schedulePostDisposalTelemetry();
        },
      });
      specimenTimelineRef.current = tl;

      tl.to(
        stateProxy,
        {
          scale: 1,
          yOffset: 0,
          duration: 1.12,
          ease: 'power3.out',
          onUpdate: () => {
            controllerRef.current?.setSpecimenTransform(stateProxy.scale, stateProxy.yOffset);
          },
        },
        0,
      );

      tl.to(
        stateProxy,
        {
          env: specimen.lighting.env,
          key: specimen.lighting.key,
          rim: specimen.lighting.rim,
          counterRim: specimen.lighting.counterRim,
          shadow: specimen.lighting.shadowOpacity,
          duration: 1.14,
          ease: 'power2.out',
          onUpdate: () => {
            controllerRef.current?.setLightingScale(
              stateProxy.env,
              stateProxy.key,
              stateProxy.rim,
              stateProxy.counterRim,
              stateProxy.shadow,
            );
          },
        },
        0.04,
      );

      if (identityCopyRef.current) {
        tl.to(
          identityCopyRef.current,
          {
            clipPath: 'inset(0 0% 0 0)',
            y: 0,
            opacity: 1,
            duration: 0.78,
            ease: 'power3.out',
            clearProps: 'clipPath,transform,opacity',
          },
          0.26,
        );
      }

      const incomingPins = stageRootRef.current?.querySelectorAll('[data-ch04-pin]');
      if (incomingPins && incomingPins.length > 0) {
        tl.fromTo(
          incomingPins,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.44,
            stagger: 0.075,
            ease: 'power2.out',
            clearProps: 'opacity',
          },
          0.78,
        );
      }
    },
    {
      dependencies: [
        isTransitioningSpecimen,
        isSiliconView,
        specimen,
        modelReady,
        activeViewId,
        reducedMotion,
        showFallback,
      ],
      scope: stageRootRef,
    },
  );

  const handleSelectView = useCallback(
    (nextId: ChapterFourViewId) => {
      if (nextId === activeViewId || isResetting || isTransitioningSpecimen) {
        return;
      }
      if (!showFallback && entrancePhase !== 'done') {
        return;
      }

      setPinnedId(null);
      setHoveredId(null);
      setActiveAnnotationVisible(true);
      latestProjectionFrameRef.current = null;
      controllerRef.current?.cancelResetAnimation();

      if (showFallback) {
        setActiveViewId(nextId);
        return;
      }

      if (reducedMotion) {
        controllerRef.current?.setSpecimenTransform(1, 0);
        controllerRef.current?.clearHighlightedNodes(true);
        if (nextId === 'silicon' && activeViewId === 'exterior') {
          setIsTransitioningSpecimen(true);
          transitionTargetIdRef.current = 'silicon';
          setActiveViewId('silicon');
        } else if (nextId === 'silicon') {
          waitingForIncomingReadyRef.current = false;
          transitionTargetIdRef.current = 'silicon';
          setIsTransitioningSpecimen(true);
          setModelReady(false);
          setActiveViewId('silicon');
        } else if (activeViewId === 'silicon' && nextId === 'exterior') {
          waitingForIncomingReadyRef.current = false;
          transitionTargetIdRef.current = 'exterior';
          setIsTransitioningSpecimen(true);
          setActiveViewId('exterior');
        } else {
          waitingForIncomingReadyRef.current = true;
          transitionTargetIdRef.current = nextId;
          setIsTransitioningSpecimen(true);
          setModelReady(false);
          setActiveViewId(nextId);
        }
        return;
      }

      const rig = controllerRef.current;

      // Leaving Silicon view -> restore RTX 4090 hero or emerge PCB cleanly
      if (activeViewId === 'silicon') {
        setIsTransitioningSpecimen(true);
        transitionTargetIdRef.current = nextId;
        specimenTimelineRef.current?.kill();

        if (nextId === 'exterior') {
          rig?.clearHighlightedNodes(false);
          waitingForIncomingReadyRef.current = false;
        } else {
          rig?.clearHighlightedNodes(true);
          waitingForIncomingReadyRef.current = true;
        }

        const tl = gsap.timeline({
          onComplete: () => {
            specimenTimelineRef.current = null;
            controllerRef.current?.setSpecimenTransform(1, 0);
            if (nextId === 'pcb') {
              setModelReady(false);
            }
            setActiveViewId(nextId);
          },
        });
        specimenTimelineRef.current = tl;

        if (siliconHostRef.current) {
          tl.to(
            siliconHostRef.current,
            { opacity: 0, scale: 0.985, duration: 0.26, ease: 'power2.in' },
            0,
          );
        }
        if (nextId === 'pcb' && canvasLayerRef.current) {
          tl.to(
            canvasLayerRef.current,
            { opacity: 0, duration: 0.24, ease: 'power2.in' },
            0,
          );
        }
        if (identityCopyRef.current) {
          tl.to(identityCopyRef.current, { opacity: 0, y: -8, duration: 0.24, ease: 'power2.in' }, 0);
        }
        return;
      }

      // Leaving EXTERIOR directly into INSIDE THE SILICON -> keep mounted RTX 4090 GLB & glide cleanly into Stage 0 pose
      if (activeViewId === 'exterior' && nextId === 'silicon') {
        setIsTransitioningSpecimen(true);
        waitingForIncomingReadyRef.current = false;
        transitionTargetIdRef.current = 'silicon';
        specimenTimelineRef.current?.kill();

        const startStage = SILICON_STORY_STAGES[0];
        rig?.animateCameraTo(startStage.cameraStartPos, startStage.cameraStartTarget, {
          duration: 0.34,
          ease: 'power2.inOut',
          clearanceBoost: 0,
        });

        const tl = gsap.timeline({
          onComplete: () => {
            specimenTimelineRef.current = null;
            setActiveViewId('silicon');
          },
        });
        specimenTimelineRef.current = tl;

        if (identityCopyRef.current) {
          tl.to(identityCopyRef.current, { opacity: 0, y: -8, duration: 0.34, ease: 'power2.in' }, 0);
        }
        const outgoingPins = stageRootRef.current?.querySelectorAll('[data-ch04-pin]');
        if (outgoingPins && outgoingPins.length > 0) {
          tl.to(outgoingPins, { opacity: 0, duration: 0.22, ease: 'power2.in' }, 0);
        }
        return;
      }

      // Leaving PCB -> SILICON dive OR EXTERIOR <-> PCB specimen switch
      const outgoingSpecimen = SPECIMENS[activeViewId];
      const enteringSilicon = nextId === 'silicon';
      const isPcbToSilicon = activeViewId === 'pcb' && enteringSilicon;

      setIsTransitioningSpecimen(true);
      waitingForIncomingReadyRef.current = false;
      transitionTargetIdRef.current = nextId;
      specimenTimelineRef.current?.kill();

      if (isPcbToSilicon) {
        // PCB -> Silicon conceptual GPU-package dive transition
        rig?.animateCameraTo(PCB_DIE_DIVE_CAMERA, PCB_DIE_ANCHOR, {
          duration: 0.68,
          ease: 'power2.inOut',
          clearanceBoost: 0,
        });
      } else {
        rig?.animateCameraTo(
          outgoingSpecimen.transitionApproachPos,
          outgoingSpecimen.heroCameraTarget,
          {
            duration: 0.46,
            ease: 'power2.inOut',
            clearanceBoost: 0,
          },
        );
      }

      const outProxy = {
        scale: 1,
        yOffset: 0,
        env: outgoingSpecimen.lighting.env,
        key: outgoingSpecimen.lighting.key,
        rim: outgoingSpecimen.lighting.rim,
        counterRim: outgoingSpecimen.lighting.counterRim,
        shadow: outgoingSpecimen.lighting.shadowOpacity,
      };

      const dur = isPcbToSilicon ? 0.66 : 0.44;
      const tl = gsap.timeline({
        onComplete: () => {
          specimenTimelineRef.current = null;
          controllerRef.current?.setSpecimenTransform(1, 0);
          if (enteringSilicon) {
            setModelReady(false);
            setActiveViewId('silicon');
          } else {
            waitingForIncomingReadyRef.current = true;
            setModelReady(false);
            setActiveViewId(nextId);
          }
        },
      });
      specimenTimelineRef.current = tl;

      tl.to(
        outProxy,
        {
          scale: isPcbToSilicon ? 1.06 : 0.91,
          yOffset: isPcbToSilicon ? 0 : -0.14,
          duration: dur,
          ease: isPcbToSilicon ? 'power2.inOut' : 'power2.in',
          onUpdate: () => {
            controllerRef.current?.setSpecimenTransform(outProxy.scale, outProxy.yOffset);
          },
        },
        0,
      );

      tl.to(
        outProxy,
        {
          env: 0.1,
          key: isPcbToSilicon ? 0.18 : 0.08,
          rim: 0.14,
          counterRim: 0.06,
          shadow: 0.04,
          duration: dur - 0.04,
          ease: 'power2.inOut',
          onUpdate: () => {
            controllerRef.current?.setLightingScale(
              outProxy.env,
              outProxy.key,
              outProxy.rim,
              outProxy.counterRim,
              outProxy.shadow,
            );
          },
        },
        0,
      );

      if (enteringSilicon && canvasLayerRef.current) {
        tl.to(
          canvasLayerRef.current,
          { opacity: 0, duration: 0.24, ease: 'power2.in' },
          dur - 0.24,
        );
      }

      if (identityCopyRef.current) {
        tl.to(
          identityCopyRef.current,
          { opacity: 0, y: -8, duration: 0.3, ease: 'power2.in' },
          0,
        );
      }

      const outgoingPins = stageRootRef.current?.querySelectorAll('[data-ch04-pin]');
      if (outgoingPins && outgoingPins.length > 0) {
        tl.to(outgoingPins, { opacity: 0, duration: 0.2, ease: 'power2.in' }, 0);
      }
    },
    [
      activeViewId,
      entrancePhase,
      isResetting,
      isTransitioningSpecimen,
      reducedMotion,
      schedulePostDisposalTelemetry,
      showFallback,
    ],
  );

  const handleTogglePin = useCallback((id: string) => {
    setPinnedId((prev) => (prev === id ? null : id));
  }, []);

  const isFreeExplorationReady =
    entrancePhase === 'done' && modelReady && !isTransitioningSpecimen && !showFallback && !isSiliconView;

  return (
    <main
      ref={stageRootRef}
      className={styles.stage}
      data-ch04-prototype="04ab-cinematic"
      data-ch04-embedded={embedded ? 'true' : 'false'}
      data-ch04-entry-mode={entryMode}
      data-ch04-specimen={activeViewId}
      data-ch04-view={activeViewId}
      data-ch04-ready={modelReady || showFallback ? 'true' : 'false'}
      data-ch04-load-state={loadState}
      data-ch04-entrance={entrancePhase}
      data-ch04-entrance-runs={entranceRunsRef.current}
      data-ch04-resetting={isResetting ? 'true' : 'false'}
      data-ch04-transitioning={isTransitioningSpecimen ? 'true' : 'false'}
      data-ch04-fallback={showFallback ? 'true' : 'false'}
      data-ch04-hovered-id={hoveredId ?? ''}
      data-ch04-pinned-id={pinnedId ?? ''}
      data-ch04-fan-anim-active={fanAnimationActive ? 'true' : 'false'}
      data-ch04-canvas-mounts={getCanvasMountCount()}
      data-ch04-env-builds={getEnvironmentBuildCount()}
      onClick={() => {
        if (pinnedId) {
          setPinnedId(null);
        }
      }}
    >
      {/* Subtle monochrome engineering environment backdrop (ambient halo + grid + micro-dots) */}
      <EngineeringShowcaseBackdrop
        active={activeInFlow && !showFallback && !effectiveSuspend}
        reducedMotion={reducedMotion}
      />

      {/* Full-viewport dark cinematic 3D stage or WebGL fallback */}
      <div
        ref={canvasLayerRef}
        className={`${styles.canvasLayer} ${isSiliconView ? styles.canvasLayerGuided : ''}`}
        aria-label={canvasSpecimen.stageAriaLabel}
      >
        {showFallback ? (
          <figure className={styles.fallbackStage} data-ch04-fallback-figure>
            <img
              src={canvasSpecimen.fallbackImageUrl}
              alt={canvasSpecimen.fallbackAlt}
              className={styles.fallbackImage}
              width={1600}
              height={900}
            />
            <figcaption className={styles.fallbackCaption}>
              {hasRecoverableError
                ? `3D hardware asset failed to initialize — displaying static ${canvasSpecimen.selectorLabel.toLowerCase()} reference plate (${canvasSpecimen.attributionText} · ${canvasSpecimen.licenseLabel}).`
                : `WebGL 3D inspection unavailable — displaying static ${canvasSpecimen.selectorLabel.toLowerCase()} reference plate (${canvasSpecimen.attributionText} · ${canvasSpecimen.licenseLabel}).`}
            </figcaption>
            {hasRecoverableError && (
              <button
                type="button"
                className={styles.fallbackRetryBtn}
                onClick={(e) => {
                  e.stopPropagation();
                  handleRetryThreeD();
                }}
                data-ch04-retry-3d
              >
                RETRY 3D VIEW
              </button>
            )}
          </figure>
        ) : effectiveSuspend ? (
          <div
            className={styles.loadingOverlay}
            data-ch04-webgl-suspended="true"
            aria-hidden="true"
          />
        ) : (
          <ViewerErrorBoundary
            resetKey={viewerResetKey}
            onErrorFallback={() => setCanvasFailed(true)}
          >
            <Rtx4090SceneCanvas
              specimen={canvasSpecimen}
              modelReady={modelReady}
              hasActiveAnnotation={Boolean(pinnedId ?? hoveredId)}
              controlsEnabled={isFreeExplorationReady && !isResetting}
              siliconMode={isSiliconView}
              siliconStoryRef={siliconStoryRef}
              fanAnimationActive={canvasFanAnimationActive}
              reducedMotion={reducedMotion}
              controllerRef={controllerRef}
              onDiagnostics={handleDiagnostics}
              onProjectAnnotations={handleProjectAnnotations}
              onCameraChange={handleCameraChange}
              onContextLost={() => {
                if (suspendWebGLRef.current) {
                  return;
                }
                setCanvasFailed(true);
              }}
            />
          </ViewerErrorBoundary>
        )}

        {!showFallback && !effectiveSuspend && !modelReady && (
          <div className={styles.loadingOverlay} aria-live="polite" data-ch04-loading>
            <span>{canvasSpecimen.loadingLabel}</span>
          </div>
        )}
      </div>

      {/* Real-Time Guided 12s RTX 4090 Visualization Controls (Inside the Silicon view) */}
      {isSiliconView && (
        <div ref={siliconHostRef} className={styles.siliconHost}>
          <SiliconArchitectureExplorer
            controllerRef={controllerRef}
            storyRuntimeRef={siliconStoryRef}
            modelReady={modelReady}
            isTransitioning={isTransitioningSpecimen}
            reducedMotion={reducedMotion}
            showFallback={showFallback}
            onPlayingChange={setIsSiliconPlaying}
          />
        </div>
      )}

      {/* Floating Hairline Hardware Annotations Overlay (3D specimen views only) */}
      {!showFallback && !isSiliconView && modelReady && specimen && (
        <HardwareAnnotationOverlay
          key={specimen.specimenId}
          specimenId={specimen.specimenId}
          annotations={specimen.annotations}
          hoveredId={hoveredId}
          pinnedId={pinnedId}
          visibleAfterIntro={isFreeExplorationReady}
          reducedMotion={reducedMotion}
          projectionHandleRef={projectionHandleRef}
          onHover={setHoveredId}
          onTogglePin={handleTogglePin}
          onDismiss={() => setPinnedId(null)}
          onActiveVisibilityChange={setActiveAnnotationVisible}
        />
      )}

      {/* Upper-Left Prominent Editorial Identity & Minimal View Switcher */}
      <header className={styles.identityHeader} data-ch04-header>
        <div ref={identityCopyRef} className={styles.identityCopy}>
          <h1 className={styles.productTitle}>{headerTitle}</h1>
          <p className={styles.productSubtitle}>{headerSubtitle}</p>
        </div>

        <div
          className={`${styles.specimenSwitcher} ${entrancePhase === 'done' || showFallback || isSiliconView
            ? styles.specimenSwitcherVisible
            : ''
            }`}
          role="tablist"
          aria-label="Hardware Architecture View"
          onClick={(e) => e.stopPropagation()}
        >
          {VIEW_ORDER.map((id) => {
            const isSelected = activeViewId === id;
            const switchDisabled =
              !showFallback &&
              (entrancePhase !== 'done' || isTransitioningSpecimen || isResetting);
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`${styles.specimenBtn} ${isSelected ? styles.specimenBtnActive : ''}`}
                disabled={switchDisabled}
                onClick={() => handleSelectView(id)}
                data-ch04-specimen-switch={id}
              >
                {VIEW_LABELS[id]}
              </button>
            );
          })}
        </div>
      </header>

      {/* Upper-Right Restrained Coordinates & Reset Control */}
      <div className={styles.utilityBar} aria-label="Viewport Controls" data-ch04-utility-bar>
        {!showFallback && !isSiliconView && (
          <>
            <div className={styles.coordReadout} data-ch04-coords aria-label="Camera Rotation">
              <span ref={coordXRef}>X +24.5°</span>
              <span className={styles.coordDivider} aria-hidden="true">
                ·
              </span>
              <span ref={coordYRef}>Y +22.5°</span>
            </div>
            <button
              type="button"
              className={styles.utilityBtn}
              onClick={(e) => {
                e.stopPropagation();
                setPinnedId(null);
                setHoveredId(null);
                controllerRef.current?.animateResetToHero({
                  immediate: reducedMotion,
                  onStart: () => setIsResetting(true),
                  onComplete: () => setIsResetting(false),
                });
              }}
              disabled={!isFreeExplorationReady}
              data-ch04-reset-view
            >
              RESET
            </button>
          </>
        )}
      </div>

      {/* Bottom-Right Chapter Transition Navigation */}
      <nav
        className={styles.chapterNavBar}
        aria-label="Chapter Navigation"
        data-ch04-chapter-nav
      >
        {embedded && onNavigatePreviousChapter ? (
          <button
            type="button"
            className={styles.chapterNavBtn}
            onClick={(e) => {
              e.stopPropagation();
              specimenTimelineRef.current?.kill();
              specimenTimelineRef.current = null;
              controllerRef.current?.cancelResetAnimation();
              setIsTransitioningSpecimen(false);
              setIsResetting(false);
              onNavigatePreviousChapter();
            }}
            data-ch04-prev-chapter
          >
            ← CHAPTER 03
          </button>
        ) : (
          <a href={resolveAppUrl()} className={styles.chapterNavLink}>
            ← SILICON
          </a>
        )}
        {embedded && onNavigateNextChapter && (
          <button
            type="button"
            className={`${styles.chapterNavBtn} ${styles.chapterNavBtnPrimary}`}
            onClick={(e) => {
              e.stopPropagation();
              specimenTimelineRef.current?.kill();
              specimenTimelineRef.current = null;
              controllerRef.current?.cancelResetAnimation();
              setIsTransitioningSpecimen(false);
              setIsResetting(false);
              onNavigateNextChapter();
            }}
            data-ch04-next-chapter
          >
            CHAPTER 05 · THE NEXT FRONTIER →
          </button>
        )}
      </nav>

      {/* Mobile Compact Floating Caption (3D view zero cards) */}
      {activeMobileAnnotation && activeAnnotationVisible && (
        <div className={styles.mobileCaption} aria-live="polite">
          <span className={styles.mobileCaptionLabel}>{activeMobileAnnotation.title}</span>
          <p className={styles.mobileCaptionText}>{activeMobileAnnotation.description}</p>
        </div>
      )}
    </main>
  );
}
