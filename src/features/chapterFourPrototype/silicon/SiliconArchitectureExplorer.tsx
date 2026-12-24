import { Fragment, useCallback, useEffect, useRef, useState, type MutableRefObject } from 'react';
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

const SEGMENT_DIVIDERS_PCT = SILICON_STORY_STAGES.slice(0, -1).map((stage) =>
  +((stage.endSec / SILICON_STORY_DURATION_SEC) * 100).toFixed(4),
);

function formatElapsedSec(timeSec: number): string {
  const clamped = Math.max(0, Math.min(SILICON_STORY_DURATION_SEC, Math.floor(timeSec + 0.05)));
  return `${String(clamped).padStart(2, '0')}s / ${SILICON_STORY_DURATION_SEC}s`;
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

  const overlayRef = useRef<HTMLElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const timeReadoutRef = useRef<HTMLSpanElement>(null);
  const masterTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const playProxyRef = useRef({ t: 0 });

  const activeStageIdxRef = useRef(0);
  const isPlayingRef = useRef(isPlaying);
  isPlayingRef.current = isPlaying;

  const camPosScratchRef = useRef<[number, number, number]>([1.22, 1.62, 2.68]);
  const camTargetScratchRef = useRef<[number, number, number]>([-0.12, 0.16, -0.18]);

  const stageCount = SILICON_STORY_STAGES.length;
  const currentStage = SILICON_STORY_STAGES[stageIndex] ?? SILICON_STORY_STAGES[0];
  const counterLabel = `${currentStage.indexLabel} / ${String(stageCount).padStart(2, '0')}`;

  useEffect(() => {
    onPlayingChange?.(isPlaying);
  }, [isPlaying, onPlayingChange]);

  useEffect(() => {
    return () => {
      onPlayingChange?.(false);
    };
  }, [onPlayingChange]);

  /**
   * Synchronizes imperative DOM progress, 3D camera pose, selective component highlight,
   * and shared 3D story time without allocating objects or triggering per-frame React renders.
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

      if (progressFillRef.current) {
        progressFillRef.current.style.transform = `scaleX(${progress.toFixed(5)})`;
      }
      if (timeReadoutRef.current) {
        timeReadoutRef.current.textContent = formatElapsedSec(t);
      }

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

      if (reducedMotion) {
        const staticStage =
          SILICON_STORY_STAGES[activeStageIdxRef.current] ?? SILICON_STORY_STAGES[0];
        playProxyRef.current.t = staticStage.reducedMotionTimeSec;
        setIsPlaying(false);
        setIsCompleted(false);
        syncAtTime(staticStage.reducedMotionTimeSec, true, false);
        return;
      }

      // Frame initial pose immediately so the handoff after transition settles cleanly at t = 0
      if (isTransitioning) {
        playProxyRef.current.t = 0;
        activeStageIdxRef.current = 0;
        setStageIndex(0);
        setIsCompleted(false);
        syncAtTime(0, true, false);
        return;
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
      dependencies: [modelReady, isTransitioning, reducedMotion, showFallback, syncAtTime],
      scope: overlayRef,
    },
  );

  // Ensure highlight materials clear cleanly if explorer unmounts unexpectedly
  useEffect(() => {
    const ctrlRef = controllerRef;
    return () => {
      ctrlRef.current?.clearHighlightedNodes(true);
    };
  }, [controllerRef]);

  const jumpToStage = useCallback(
    (targetIdx: number, forcePlay = false) => {
      const clamped = Math.max(0, Math.min(stageCount - 1, targetIdx));
      const stage = SILICON_STORY_STAGES[clamped];

      if (reducedMotion) {
        activeStageIdxRef.current = clamped;
        playProxyRef.current.t = stage.reducedMotionTimeSec;
        setIsPlaying(false);
        setIsCompleted(false);
        syncAtTime(stage.reducedMotionTimeSec, true, false);
        return;
      }

      const seekTime = clamped === 0 ? 0 : stage.startSec + 0.001;
      const shouldPlay = forcePlay || isPlayingRef.current || isCompleted;
      const tl = masterTimelineRef.current;

      setIsCompleted(false);
      setIsPlaying(shouldPlay);
      isPlayingRef.current = shouldPlay;
      playProxyRef.current.t = seekTime;

      if (tl) {
        tl.time(seekTime, true);
        if (shouldPlay) {
          tl.play(seekTime);
        } else {
          tl.pause(seekTime);
        }
      }
      syncAtTime(seekTime, true, shouldPlay);
    },
    [isCompleted, reducedMotion, stageCount, syncAtTime],
  );

  const handleTogglePlay = useCallback(() => {
    if (reducedMotion) {
      return;
    }
    const tl = masterTimelineRef.current;
    if (!tl) {
      return;
    }

    if (isPlaying) {
      tl.pause();
      setIsPlaying(false);
      isPlayingRef.current = false;
      storyRuntimeRef.current.isPlaying = false;
      return;
    }

    if (isCompleted || tl.time() >= SILICON_STORY_DURATION_SEC - 0.02) {
      jumpToStage(0, true);
      return;
    }

    setIsCompleted(false);
    setIsPlaying(true);
    isPlayingRef.current = true;
    storyRuntimeRef.current.isPlaying = true;
    tl.resume();
  }, [isCompleted, isPlaying, jumpToStage, reducedMotion, storyRuntimeRef]);

  const handlePrev = useCallback(() => {
    if (stageIndex > 0) {
      jumpToStage(stageIndex - 1);
    }
  }, [jumpToStage, stageIndex]);

  const handleNext = useCallback(() => {
    if (stageIndex < stageCount - 1) {
      jumpToStage(stageIndex + 1);
    }
  }, [jumpToStage, stageCount, stageIndex]);

  const handleReplay = useCallback(() => {
    jumpToStage(0, !reducedMotion);
  }, [jumpToStage, reducedMotion]);

  // Keyboard shortcuts: Space (Play/Pause), Left/Right arrows (Prev/Next), R (Replay)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const onInteractive =
        target?.tagName === 'BUTTON' ||
        target?.tagName === 'A' ||
        target?.getAttribute('role') === 'button';

      if (event.key === ' ' && !onInteractive) {
        event.preventDefault();
        handleTogglePlay();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handlePrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleNext();
      } else if ((event.key === 'r' || event.key === 'R') && !event.ctrlKey && !event.metaKey) {
        handleReplay();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, handleReplay, handleTogglePlay]);

  return (
    <section
      ref={overlayRef}
      className={styles.overlayRoot}
      aria-label="Inside the Silicon — How the RTX 4090 Works"
      data-ch04-silicon-explorer
      data-silicon-stage={currentStage.id}
      data-silicon-stage-index={stageIndex}
      data-silicon-playing={isPlaying ? 'true' : 'false'}
      data-silicon-completed={isCompleted ? 'true' : 'false'}
    >
      <div className={styles.bottomScrim} aria-hidden="true" />

      <div className={styles.bottomDock} onClick={(e) => e.stopPropagation()}>
        <div className={styles.storyBlock} aria-live="polite">
          <div className={styles.storyHeaderRow}>
            <span className={styles.storyEyebrow} data-silicon-stage-eyebrow>
              {counterLabel} · {currentStage.title}
            </span>
            <span className={styles.logicalNote}>
              SIMPLIFIED LOGICAL REPRESENTATION · GEFORCE RTX 4090
            </span>
          </div>
          <p className={styles.storyExplanation} data-silicon-stage-explanation>
            {currentStage.explanation}
          </p>
        </div>

        <div className={styles.playbackRoot} data-ch04-playback-bar>
          <div className={styles.progressTrack} aria-hidden="true">
            <div ref={progressFillRef} className={styles.progressFill} />
            {SEGMENT_DIVIDERS_PCT.map((pct) => (
              <span
                key={pct}
                className={styles.segmentTick}
                style={{ left: `${pct}%` }}
              />
            ))}
          </div>

          <div className={styles.controlsRow}>
            <nav className={styles.stageList} aria-label="Visualization Stages">
              {SILICON_STORY_STAGES.map((stage, idx) => {
                const isSelected = idx === stageIndex;
                return (
                  <Fragment key={stage.id}>
                    {idx > 0 ? (
                      <span className={styles.divider} aria-hidden="true">
                        /
                      </span>
                    ) : null}
                    <button
                      type="button"
                      aria-current={isSelected ? 'step' : undefined}
                      className={`${styles.stageBtn} ${isSelected ? styles.stageBtnActive : ''}`}
                      onClick={() => jumpToStage(idx)}
                      data-silicon-step={stage.id}
                    >
                      {stage.indexLabel} {stage.shortLabel}
                    </button>
                  </Fragment>
                );
              })}
              <span className={styles.compactStageLabel}>
                {counterLabel} · {currentStage.title}
              </span>
            </nav>

            <div className={styles.transportGroup} role="group" aria-label="Playback Controls">
              <span ref={timeReadoutRef} className={styles.timeReadout} aria-hidden="true">
                00s / {SILICON_STORY_DURATION_SEC}s
              </span>

              <button
                type="button"
                className={styles.transportBtn}
                onClick={handlePrev}
                disabled={stageIndex <= 0}
                data-silicon-prev
              >
                PREV
              </button>

              <button
                type="button"
                className={`${styles.transportBtn} ${styles.transportBtnPrimary}`}
                onClick={handleTogglePlay}
                disabled={reducedMotion}
                data-silicon-toggle
              >
                {isPlaying ? 'PAUSE' : isCompleted ? 'PLAY AGAIN' : 'PLAY'}
              </button>

              <button
                type="button"
                className={styles.transportBtn}
                onClick={handleNext}
                disabled={stageIndex >= stageCount - 1}
                data-silicon-next
              >
                NEXT
              </button>

              <button
                type="button"
                className={styles.transportBtn}
                onClick={handleReplay}
                data-silicon-replay
              >
                REPLAY
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
