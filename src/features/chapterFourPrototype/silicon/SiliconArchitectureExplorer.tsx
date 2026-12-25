import { useCallback, useEffect, useRef, useState, type MutableRefObject } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../../motion/gsapSetup';
import type { SceneRigController } from '../Rtx4090SceneCanvas';
import {
  clampSiliconTime,
  getSiliconStageIndexAtTime,
  sampleSiliconCameraAtTime,
  SILICON_STORY_DURATION_SEC,
  SILICON_STORY_STAGES,
  type SiliconStoryRuntimeState,
} from './siliconGuidedStory';
import styles from './SiliconExplorer.module.css';

interface SiliconArchitectureExplorerProps {
  readonly controllerRef: MutableRefObject<SceneRigController | null>;
  readonly storyRuntimeRef: MutableRefObject<SiliconStoryRuntimeState>;
  readonly modelReady: boolean;
  readonly isTransitioning: boolean;
  readonly reducedMotion: boolean;
  readonly showFallback: boolean;
  readonly onPlayingChange?: (playing: boolean) => void;
}

export function SiliconArchitectureExplorer({
  controllerRef,
  storyRuntimeRef,
  modelReady,
  isTransitioning,
  reducedMotion,
  showFallback,
  onPlayingChange,
}: SiliconArchitectureExplorerProps) {
  const [stageIndex, setStageIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(!reducedMotion);
  const [isCompleted, setIsCompleted] = useState(false);
  const [replayNonce, setReplayNonce] = useState(0);

  const overlayRef = useRef<HTMLElement>(null);
  const masterTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const playProxyRef = useRef({ t: 0 });

  const activeStageIdxRef = useRef(0);
  const isPlayingRef = useRef(isPlaying);
  isPlayingRef.current = isPlaying;

  const camPosScratchRef = useRef<[number, number, number]>([1.22, 1.62, 2.68]);
  const camTargetScratchRef = useRef<[number, number, number]>([-0.12, 0.16, -0.18]);

  const currentStage = SILICON_STORY_STAGES[stageIndex] ?? SILICON_STORY_STAGES[0];

  useEffect(() => {
    onPlayingChange?.(isPlaying);
  }, [isPlaying, onPlayingChange]);

  useEffect(() => {
    return () => {
      onPlayingChange?.(false);
    };
  }, [onPlayingChange]);

  /**
   * Synchronizes 3D camera pose, selective component highlight, and shared 3D story time
   * without allocating objects or triggering per-frame React renders.
   */
  const syncAtTime = useCallback(
    (rawTime: number, immediateHighlight: boolean, playingFlag: boolean) => {
      const t = clampSiliconTime(rawTime);
      const nextIdx = getSiliconStageIndexAtTime(t);
      const progress = t / SILICON_STORY_DURATION_SEC;

      storyRuntimeRef.current.time = t;
      storyRuntimeRef.current.progress = progress;
      storyRuntimeRef.current.stageIndex = nextIdx;
      storyRuntimeRef.current.isPlaying = playingFlag;

      if (!showFallback) {
        sampleSiliconCameraAtTime(t, camPosScratchRef.current, camTargetScratchRef.current);
        controllerRef.current?.setIntroCameraPose(
          camPosScratchRef.current,
          camTargetScratchRef.current,
        );
      }

      if (nextIdx !== activeStageIdxRef.current || immediateHighlight) {
        activeStageIdxRef.current = nextIdx;
        setStageIndex(nextIdx);
        if (!showFallback) {
          const nextStage = SILICON_STORY_STAGES[nextIdx];
          controllerRef.current?.setHighlightedNodes(
            nextStage.highlightNodes,
            immediateHighlight,
          );
        }
      }
    },
    [controllerRef, showFallback, storyRuntimeRef],
  );

  // Single master 12-second GSAP timeline with StrictMode-safe teardown
  useGSAP(
    () => {
      masterTimelineRef.current?.kill();
      masterTimelineRef.current = null;

      if (!showFallback && !modelReady) {
        return;
      }

      if (isTransitioning) {
        const initTime = reducedMotion ? SILICON_STORY_STAGES[0].reducedMotionTimeSec : 0;
        playProxyRef.current.t = initTime;
        activeStageIdxRef.current = 0;
        setStageIndex(0);
        setIsCompleted(false);
        setIsPlaying(false);
        isPlayingRef.current = false;
        syncAtTime(initTime, true, false);
        return;
      }

      if (reducedMotion) {
        setIsPlaying(false);
        isPlayingRef.current = false;
        setIsCompleted(false);
        syncAtTime(SILICON_STORY_STAGES[0].reducedMotionTimeSec, true, false);

        const tl = gsap.timeline({
          onComplete: () => {
            setIsCompleted(true);
          },
        });
        masterTimelineRef.current = tl;

        tl.to({}, { duration: SILICON_STORY_DURATION_SEC }, 0);
        for (let i = 1; i < SILICON_STORY_STAGES.length; i += 1) {
          const stage = SILICON_STORY_STAGES[i];
          tl.call(() => syncAtTime(stage.reducedMotionTimeSec, true, false), [], stage.startSec);
        }

        return () => {
          tl.kill();
          if (masterTimelineRef.current === tl) {
            masterTimelineRef.current = null;
          }
        };
      }

      playProxyRef.current.t = 0;
      activeStageIdxRef.current = 0;
      setStageIndex(0);
      setIsCompleted(false);
      setIsPlaying(true);
      isPlayingRef.current = true;
      syncAtTime(0, true, true);

      const tl = gsap.timeline({
        paused: false,
        onComplete: () => {
          syncAtTime(SILICON_STORY_DURATION_SEC, false, false);
          setIsPlaying(false);
          isPlayingRef.current = false;
          setIsCompleted(true);
        },
      });
      masterTimelineRef.current = tl;

      tl.to(playProxyRef.current, {
        t: SILICON_STORY_DURATION_SEC,
        duration: SILICON_STORY_DURATION_SEC,
        ease: 'none',
        onUpdate: () => {
          syncAtTime(playProxyRef.current.t, false, isPlayingRef.current);
        },
      });

      return () => {
        tl.kill();
        if (masterTimelineRef.current === tl) {
          masterTimelineRef.current = null;
        }
      };
    },
    {
      dependencies: [modelReady, isTransitioning, reducedMotion, showFallback, replayNonce, syncAtTime],
      scope: overlayRef,
    },
  );

  // Ensure highlight materials clear cleanly on unmount
  useEffect(() => {
    const ctrlRef = controllerRef;
    return () => {
      ctrlRef.current?.clearHighlightedNodes(true);
    };
  }, [controllerRef]);

  const handleReplay = useCallback(() => {
    if (isTransitioning) {
      return;
    }
    setReplayNonce((n) => n + 1);
  }, [isTransitioning]);

  // Keyboard shortcut: R replays visualization cleanly from Stage 01
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.key === 'r' || event.key === 'R') && !event.ctrlKey && !event.metaKey) {
        handleReplay();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleReplay]);

  return (
    <section
      ref={overlayRef}
      className={styles.overlayRoot}
      aria-label="Inside the Silicon — How the RTX 4090 Works"
      data-ch04-silicon-explorer
      data-silicon-stage={currentStage.id}
      data-silicon-playing={isPlaying ? 'true' : 'false'}
      data-silicon-completed={isCompleted ? 'true' : 'false'}
    >
      <div className={styles.bottomScrim} aria-hidden="true" />

      {/* Upper-Right Dedicated REPLAY Slot (clears bottom-right chapter navigation) */}
      <div className={styles.replaySlot} onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className={`${styles.replayBtn} ${isCompleted ? styles.replayBtnReady : ''}`}
          onClick={handleReplay}
          data-silicon-replay
        >
          REPLAY
        </button>
      </div>

      <footer className={styles.bottomFooter} onClick={(e) => e.stopPropagation()}>
        <div className={styles.editorialBlock} aria-live="polite">
          <h2 className={styles.stageTitle} data-silicon-stage-title>
            {currentStage.title}
          </h2>
          <p className={styles.stageExplanation} data-silicon-stage-explanation>
            {currentStage.explanation}
          </p>
        </div>
      </footer>
    </section>
  );
}
