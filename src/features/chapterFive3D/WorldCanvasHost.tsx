import {
  Component,
  type ErrorInfo,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
} from 'react';
import { Canvas } from '@react-three/fiber';
import type { WorldAnnotationProjectionHandle } from './annotations/WorldAnnotationOverlay';
import type { QualityProfile } from './qualityTier';
import { WorldSceneDirector } from './WorldSceneDirector';
import type {
  AiLocalityMode,
  FrameloopMode,
  NeuralViewMode,
  SimResolutionMode,
  WorldId,
  WorldTransitionKind,
} from './worldTypes';

export interface WorldCanvasHostProps {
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
  readonly resetKey?: number;
  readonly frameloopMode: FrameloopMode;
  readonly finaleSettled: boolean;
  readonly suspendWebGL: boolean;
  readonly onFinaleSettledChange: (settled: boolean) => void;
  readonly onTransitionStateChange: (
    transitioning: boolean,
    kind: WorldTransitionKind,
  ) => void;
  readonly onReady?: () => void;
  readonly onWebGLFailure: () => void;
  readonly pointerNdcRef: React.RefObject<{ x: number; y: number }>;
  readonly pointerActiveRef: React.RefObject<boolean>;
  readonly annotationHandleRef: React.RefObject<WorldAnnotationProjectionHandle | null>;
}

interface BoundaryProps {
  readonly children: ReactNode;
  readonly resetKey?: number;
  readonly onError: () => void;
}

interface BoundaryState {
  readonly hasError: boolean;
}

class WebGLCanvasErrorBoundary extends Component<BoundaryProps, BoundaryState> {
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
    this.props.onError();
  }

  public render(): ReactNode {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

export function WorldCanvasHost({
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
  resetKey = 0,
  frameloopMode,
  finaleSettled,
  suspendWebGL,
  onFinaleSettledChange,
  onTransitionStateChange,
  onReady,
  onWebGLFailure,
  pointerNdcRef,
  pointerActiveRef,
  annotationHandleRef,
}: WorldCanvasHostProps) {
  const suspendWebGLRef = useRef(suspendWebGL);
  suspendWebGLRef.current = suspendWebGL;
  const cleanupContextLossRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      cleanupContextLossRef.current?.();
      cleanupContextLossRef.current = null;
    };
  }, []);

  const handleCreated = useCallback(
    ({ gl }: { gl: { domElement: HTMLCanvasElement } }) => {
      cleanupContextLossRef.current?.();
      const canvasEl = gl.domElement;
      const handleLost = (event: Event) => {
        event.preventDefault();
        if (suspendWebGLRef.current) {
          return;
        }
        onWebGLFailure();
      };
      canvasEl.addEventListener('webglcontextlost', handleLost, false);
      cleanupContextLossRef.current = () => {
        canvasEl.removeEventListener('webglcontextlost', handleLost, false);
      };
    },
    [onWebGLFailure],
  );

  if (suspendWebGL) {
    return null;
  }

  return (
    <WebGLCanvasErrorBoundary resetKey={resetKey} onError={onWebGLFailure}>
      <Canvas
        dpr={[qualityProfile.dpr[0], qualityProfile.dpr[1]]}
        frameloop={frameloopMode}
        camera={{ position: [0.35, 2.85, 14.1], fov: 40, near: 0.1, far: 90 }}
        gl={{
          antialias: qualityProfile.antialias,
          powerPreference: 'high-performance',
          alpha: false,
          stencil: false,
        }}
        onCreated={handleCreated}
        aria-hidden="true"
      >
        <WorldSceneDirector
          activeWorld={activeWorld}
          qualityProfile={qualityProfile}
          onRequestQualityDowngrade={onRequestQualityDowngrade}
          aiMode={aiMode}
          neuralMode={neuralMode}
          genStepRef={genStepRef}
          genPaused={genPaused}
          onAutoStepSample={onAutoStepSample}
          simMode={simMode}
          entryNonce={entryNonce}
          frameloopMode={frameloopMode}
          finaleSettled={finaleSettled}
          onFinaleSettledChange={onFinaleSettledChange}
          onTransitionStateChange={onTransitionStateChange}
          onReady={onReady}
          pointerNdcRef={pointerNdcRef}
          pointerActiveRef={pointerActiveRef}
          annotationHandleRef={annotationHandleRef}
        />
      </Canvas>
    </WebGLCanvasErrorBoundary>
  );
}
