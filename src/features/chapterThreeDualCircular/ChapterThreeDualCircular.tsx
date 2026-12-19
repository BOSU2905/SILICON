import { useCallback, useEffect, useRef, useState } from 'react';
import { ChapterTransition } from '../../components/ChapterTransition';
import {
  DUAL_STATION_HYSTERESIS_DEG,
  DUAL_TOTAL_ARC_DEG,
  DUAL_YEAR_STEP_DEG,
  NEXT_CHAPTER_UNLOCK_THRESHOLD,
  NVIDIA_TIMELINE_LANE,
  RADEON_TIMELINE_LANE,
} from '../../data/chapterThreeDualCircularData';
import { ScrollTrigger, gsap, useGSAP } from '../../motion/gsapSetup';
import type {
  DualTimelineVendor,
  LaneVisualState,
  TimelineOwnershipSource,
} from '../../types/chapterThreeDualCircular';
import { AdaptiveLaneCard } from './AdaptiveLaneCard';
import { CircularLaneTimeline } from './CircularLaneTimeline';
import styles from './ChapterThreeDualCircular.module.css';

interface ChapterThreeDualCircularProps {
  readonly reducedMotion: boolean;
  readonly initialNextChapterUnlocked?: boolean;
  readonly onNextChapterUnlock?: () => void;
  readonly onNavigateNextChapter?: () => void;
  readonly onChapterEnter?: () => void;
}

// Full-duration scroll journey (~0.75 * innerHeight per year across all 9 stations / 176 deg)
const DEGREES_PER_FULL_PIN = 200;
const PIN_HEIGHT_MULTIPLIER = 6.8;

function clampArc(deg: number): number {
  return Math.max(0, Math.min(DUAL_TOTAL_ARC_DEG, deg));
}

function resolveNearestYearIndex(
  laneArcDeg: number,
  currentIdx: number,
  stationCount: number,
): number {
  let bestIdx = 0;
  let bestDist = Infinity;

  for (let i = 0; i < stationCount; i += 1) {
    const stationDeg = i * DUAL_YEAR_STEP_DEG;
    const dist = Math.abs(stationDeg - laneArcDeg);
    if (dist < bestDist) {
      bestDist = dist;
      bestIdx = i;
    }
  }

  if (bestIdx === currentIdx || Math.abs(bestIdx - currentIdx) > 1) {
    return bestIdx;
  }

  const currentDist = Math.abs(currentIdx * DUAL_YEAR_STEP_DEG - laneArcDeg);
  return currentDist - bestDist >= DUAL_STATION_HYSTERESIS_DEG
    ? bestIdx
    : currentIdx;
}

function resolveLaneVisualState(
  lane: DualTimelineVendor,
  activeOwner: DualTimelineVendor | null,
  ownerSource: TimelineOwnershipSource | null,
): LaneVisualState {
  if (activeOwner === null) {
    return 'idle';
  }
  if (activeOwner !== lane) {
    return 'inactive';
  }
  if (ownerSource === 'keyboard' || ownerSource === 'explicit') {
    return 'focused';
  }
  if (ownerSource === 'touch') {
    return 'touch-selected';
  }
  return 'active';
}

export function ChapterThreeDualCircular({
  reducedMotion,
  initialNextChapterUnlocked = false,
  onNextChapterUnlock,
  onNavigateNextChapter,
  onChapterEnter,
}: ChapterThreeDualCircularProps) {
  const scopeRef = useRef<HTMLDivElement>(null);
  const thresholdRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLElement>(null);
  const curtainInnerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const adaptiveRef = useRef<HTMLElement>(null);

  const nvidiaRingRef = useRef<HTMLDivElement>(null);
  const radeonRingRef = useRef<HTMLDivElement>(null);

  const nvidiaArcProxyRef = useRef<{ deg: number }>({ deg: 0 });
  const radeonArcProxyRef = useRef<{ deg: number }>({ deg: 0 });
  const lastScrollProgressRef = useRef<number>(0);
  const wasPinActiveRef = useRef<boolean>(false);
  const pinTriggerRef = useRef<ScrollTrigger | null>(null);

  const activeOwnerRef = useRef<DualTimelineVendor | null>(null);
  const ownerSourceRef = useRef<TimelineOwnershipSource | null>(null);
  const keyboardModalityRef = useRef<boolean>(false);

  const nvidiaIdxRef = useRef<number>(0);
  const radeonIdxRef = useRef<number>(0);
  const nextChapterUnlockedRef = useRef<boolean>(initialNextChapterUnlocked);
  const onNextChapterUnlockRef = useRef(onNextChapterUnlock);
  const onChapterEnterRef = useRef(onChapterEnter);
  onNextChapterUnlockRef.current = onNextChapterUnlock;
  onChapterEnterRef.current = onChapterEnter;

  const [activeOwner, setActiveOwner] = useState<DualTimelineVendor | null>(
    null,
  );
  const [ownerSource, setOwnerSource] =
    useState<TimelineOwnershipSource | null>(null);
  const [nvidiaActiveIdx, setNvidiaActiveIdx] = useState<number>(0);
  const [radeonActiveIdx, setRadeonActiveIdx] = useState<number>(0);
  const [nextChapterUnlocked, setNextChapterUnlocked] = useState<boolean>(
    initialNextChapterUnlocked,
  );
  const [isAdaptiveMode, setIsAdaptiveMode] = useState<boolean>(false);

  useEffect(() => {
    if (initialNextChapterUnlocked && !nextChapterUnlockedRef.current) {
      nextChapterUnlockedRef.current = true;
      setNextChapterUnlocked(true);
    }
  }, [initialNextChapterUnlocked]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === 'Tab' ||
        event.key === 'ArrowUp' ||
        event.key === 'ArrowDown' ||
        event.key === 'ArrowLeft' ||
        event.key === 'ArrowRight'
      ) {
        keyboardModalityRef.current = true;
      }
    };
    const onPointerDown = () => {
      keyboardModalityRef.current = false;
    };
    window.addEventListener('keydown', onKeyDown, true);
    window.addEventListener('pointerdown', onPointerDown, true);
    return () => {
      window.removeEventListener('keydown', onKeyDown, true);
      window.removeEventListener('pointerdown', onPointerDown, true);
    };
  }, []);

  const evaluateNextChapterUnlock = useCallback((useIndexFallback = false) => {
    if (nextChapterUnlockedRef.current) {
      return;
    }

    const nvArcRatio = nvidiaArcProxyRef.current.deg / DUAL_TOTAL_ARC_DEG;
    const rdArcRatio = radeonArcProxyRef.current.deg / DUAL_TOTAL_ARC_DEG;
    let maxRatio = Math.max(nvArcRatio, rdArcRatio);

    if (useIndexFallback) {
      const nvIdxRatio =
        nvidiaIdxRef.current /
        Math.max(1, NVIDIA_TIMELINE_LANE.stations.length - 1);
      const rdIdxRatio =
        radeonIdxRef.current /
        Math.max(1, RADEON_TIMELINE_LANE.stations.length - 1);
      maxRatio = Math.max(maxRatio, nvIdxRatio, rdIdxRatio);
    }

    if (maxRatio >= NEXT_CHAPTER_UNLOCK_THRESHOLD) {
      nextChapterUnlockedRef.current = true;
      setNextChapterUnlocked(true);
      onNextChapterUnlockRef.current?.();
    }
  }, []);

  const syncNvidiaLaneDom = useCallback(() => {
    const el = nvidiaRingRef.current;
    if (!el) {
      return;
    }
    const clampedDeg = clampArc(nvidiaArcProxyRef.current.deg);
    nvidiaArcProxyRef.current.deg = clampedDeg;
    el.style.setProperty('--lane-rot', (-clampedDeg).toFixed(3));

    const nextIdx = resolveNearestYearIndex(
      clampedDeg,
      nvidiaIdxRef.current,
      NVIDIA_TIMELINE_LANE.stations.length,
    );
    if (nextIdx !== nvidiaIdxRef.current) {
      nvidiaIdxRef.current = nextIdx;
      setNvidiaActiveIdx(nextIdx);
    }
    evaluateNextChapterUnlock(false);
  }, [evaluateNextChapterUnlock]);

  const syncRadeonLaneDom = useCallback(() => {
    const el = radeonRingRef.current;
    if (!el) {
      return;
    }
    const clampedDeg = clampArc(radeonArcProxyRef.current.deg);
    radeonArcProxyRef.current.deg = clampedDeg;
    el.style.setProperty('--lane-rot', clampedDeg.toFixed(3));

    const nextIdx = resolveNearestYearIndex(
      clampedDeg,
      radeonIdxRef.current,
      RADEON_TIMELINE_LANE.stations.length,
    );
    if (nextIdx !== radeonIdxRef.current) {
      radeonIdxRef.current = nextIdx;
      setRadeonActiveIdx(nextIdx);
    }
    evaluateNextChapterUnlock(false);
  }, [evaluateNextChapterUnlock]);

  const claimOwnership = useCallback(
    (vendor: DualTimelineVendor, source: TimelineOwnershipSource) => {
      if (pinTriggerRef.current) {
        lastScrollProgressRef.current = pinTriggerRef.current.progress;
      }
      activeOwnerRef.current = vendor;
      ownerSourceRef.current = source;
      setActiveOwner(vendor);
      setOwnerSource(source);
    },
    [],
  );

  const releasePointerOwnership = useCallback(() => {
    if (ownerSourceRef.current !== 'pointer') {
      return;
    }
    if (pinTriggerRef.current) {
      lastScrollProgressRef.current = pinTriggerRef.current.progress;
    }
    activeOwnerRef.current = null;
    ownerSourceRef.current = null;
    setActiveOwner(null);
    setOwnerSource(null);
  }, []);

  const releaseAllOwnership = useCallback(() => {
    if (pinTriggerRef.current) {
      lastScrollProgressRef.current = pinTriggerRef.current.progress;
    }
    activeOwnerRef.current = null;
    ownerSourceRef.current = null;
    setActiveOwner(null);
    setOwnerSource(null);
  }, []);

  // Track Chapter 03 visibility on adaptive / unpinned layouts
  useEffect(() => {
    const target = adaptiveRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && isAdaptiveMode) {
            onChapterEnterRef.current?.();
          }
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(target);
    return () => {
      observer.disconnect();
    };
  }, [isAdaptiveMode]);

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        () => {
          setIsAdaptiveMode(false);
          const threshold = thresholdRef.current;
          const curtain = curtainRef.current;
          const curtainInner = curtainInnerRef.current;
          const stage = stageRef.current;
          if (!stage) {
            return;
          }

          let curtainTl: gsap.core.Timeline | null = null;
          if (threshold && curtain && curtainInner) {
            gsap.set(curtain, { xPercent: 100 });
            gsap.set(curtainInner, { autoAlpha: 0, y: 18, scale: 0.985 });
            curtainTl = gsap.timeline({
              scrollTrigger: {
                id: 'ch03c-threshold-reveal',
                trigger: threshold,
                start: 'top top',
                end: () => `+=${Math.round(window.innerHeight * 1.45)}`,
                pin: true,
                scrub: 0.85,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                refreshPriority: -1,
              },
            });
            curtainTl
              .to(curtain, { xPercent: 0, ease: 'power2.inOut', duration: 0.56 }, 0)
              .to(
                curtainInner,
                { autoAlpha: 1, y: 0, scale: 1, ease: 'power2.out', duration: 0.34 },
                0.32,
              )
              .to(
                curtainInner,
                { scale: 1.015, ease: 'none', duration: 0.34 },
                0.66,
              );
          }

          syncNvidiaLaneDom();
          syncRadeonLaneDom();

          const pinSt = ScrollTrigger.create({
            id: 'ch03c-dual-pin',
            trigger: stage,
            start: 'top top',
            end: () =>
              `+=${Math.round(window.innerHeight * PIN_HEIGHT_MULTIPLIER)}`,
            pin: true,
            scrub: 0.75,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            refreshPriority: -2,
            onEnter: (self) => {
              wasPinActiveRef.current = true;
              lastScrollProgressRef.current = self.progress;
              onChapterEnterRef.current?.();
            },
            onEnterBack: (self) => {
              wasPinActiveRef.current = true;
              lastScrollProgressRef.current = self.progress;
              onChapterEnterRef.current?.();
            },
            onLeave: (self) => {
              wasPinActiveRef.current = false;
              lastScrollProgressRef.current = self.progress;
            },
            onLeaveBack: (self) => {
              wasPinActiveRef.current = false;
              lastScrollProgressRef.current = self.progress;
            },
            onUpdate: (self) => {
              if (!self.isActive) {
                wasPinActiveRef.current = false;
                lastScrollProgressRef.current = self.progress;
                return;
              }

              if (!wasPinActiveRef.current) {
                wasPinActiveRef.current = true;
              }

              const deltaP = self.progress - lastScrollProgressRef.current;
              lastScrollProgressRef.current = self.progress;

              const currentOwner = activeOwnerRef.current;
              if (!currentOwner || deltaP === 0) {
                return;
              }

              const deltaDeg = deltaP * DEGREES_PER_FULL_PIN;
              if (currentOwner === 'nvidia') {
                gsap.killTweensOf(nvidiaArcProxyRef.current);
                nvidiaArcProxyRef.current.deg = clampArc(
                  nvidiaArcProxyRef.current.deg + deltaDeg,
                );
                syncNvidiaLaneDom();
              } else {
                gsap.killTweensOf(radeonArcProxyRef.current);
                radeonArcProxyRef.current.deg = clampArc(
                  radeonArcProxyRef.current.deg + deltaDeg,
                );
                syncRadeonLaneDom();
              }
            },
          });

          pinTriggerRef.current = pinSt;
          lastScrollProgressRef.current = pinSt.progress;
          wasPinActiveRef.current = pinSt.isActive;
          ScrollTrigger.refresh();

          return () => {
            pinTriggerRef.current = null;
            pinSt.kill();
            curtainTl?.scrollTrigger?.kill();
            curtainTl?.kill();
          };
        },
      );

      mm.add('(max-width: 1023px), (prefers-reduced-motion: reduce)', () => {
        setIsAdaptiveMode(true);
        pinTriggerRef.current = null;
        ScrollTrigger.refresh();
      });

      return () => {
        mm.revert();
      };
    },
    { scope: scopeRef },
  );

  const selectLaneYear = useCallback(
    (
      vendor: DualTimelineVendor,
      stationIndex: number,
      source: TimelineOwnershipSource,
    ) => {
      const stations =
        vendor === 'nvidia'
          ? NVIDIA_TIMELINE_LANE.stations
          : RADEON_TIMELINE_LANE.stations;
      const clampedIdx = Math.max(0, Math.min(stations.length - 1, stationIndex));

      claimOwnership(vendor, source);

      const isDesktopPinned =
        window.matchMedia('(min-width: 1024px)').matches &&
        !reducedMotion &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (!isDesktopPinned) {
        if (vendor === 'nvidia') {
          nvidiaIdxRef.current = clampedIdx;
          nvidiaArcProxyRef.current.deg = clampedIdx * DUAL_YEAR_STEP_DEG;
          setNvidiaActiveIdx(clampedIdx);
        } else {
          radeonIdxRef.current = clampedIdx;
          radeonArcProxyRef.current.deg = clampedIdx * DUAL_YEAR_STEP_DEG;
          setRadeonActiveIdx(clampedIdx);
        }
        evaluateNextChapterUnlock(true);
        return;
      }

      const targetDeg = clampedIdx * DUAL_YEAR_STEP_DEG;
      const stepTween = contextSafe((which: DualTimelineVendor, dest: number) => {
        const proxy =
          which === 'nvidia' ? nvidiaArcProxyRef.current : radeonArcProxyRef.current;
        const syncFn = which === 'nvidia' ? syncNvidiaLaneDom : syncRadeonLaneDom;

        gsap.killTweensOf(proxy);
        gsap.to(proxy, {
          deg: dest,
          duration: 0.42,
          ease: 'power2.out',
          onUpdate: syncFn,
        });
      });

      stepTween(vendor, targetDeg);
    },
    [
      claimOwnership,
      contextSafe,
      evaluateNextChapterUnlock,
      reducedMotion,
      syncNvidiaLaneDom,
      syncRadeonLaneDom,
    ],
  );

  const handleStageKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape') {
      releaseAllOwnership();
    }
  };

  const handleNextChapterClick = useCallback(() => {
    if (onNavigateNextChapter) {
      onNavigateNextChapter();
      return;
    }

    const ch04El = document.getElementById('chapter-04-threshold');
    if (ch04El) {
      ch04El.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  }, [onNavigateNextChapter, reducedMotion]);

  const nvidiaVisualState = resolveLaneVisualState(
    'nvidia',
    activeOwner,
    ownerSource,
  );
  const radeonVisualState = resolveLaneVisualState(
    'radeon',
    activeOwner,
    ownerSource,
  );

  const nvStation = NVIDIA_TIMELINE_LANE.stations[nvidiaActiveIdx];
  const rdStation = RADEON_TIMELINE_LANE.stations[radeonActiveIdx];

  const liveAnnouncement =
    activeOwner === 'nvidia'
      ? `NVIDIA timeline active: ${nvStation.yearLabel} ${nvStation.productName}`
      : activeOwner === 'radeon'
        ? `ATI / AMD Radeon timeline active: ${rdStation.yearLabel} ${rdStation.productName}`
        : `Dual GPU chronology: NVIDIA ${nvStation.yearLabel}, Radeon ${rdStation.yearLabel}`;

  const renderNextChapterControl = () => {
    if (!nextChapterUnlocked) {
      return null;
    }

    return (
      <div
        className={
          isAdaptiveMode
            ? styles.nextChapterAdaptiveSlot
            : styles.nextChapterDesktopSlot
        }
        data-ch03-next-wrap
      >
        <button
          type="button"
          className={styles.nextChapterButton}
          data-ch03-next-chapter
          aria-label="Chapter 04 available — proceed to Next Chapter"
          onClick={handleNextChapterClick}
        >
          <span className={styles.nextChapterAvailability}>
            CHAPTER 04 · AVAILABLE
          </span>
          <span className={styles.nextChapterAction}>
            <span>NEXT CHAPTER</span>
            <span className={styles.nextChapterArrow} aria-hidden="true">
              →
            </span>
          </span>
        </button>
      </div>
    );
  };

  return (
    <div ref={scopeRef} className={styles.chapterRoot} data-chapter="03c">
      <div className={styles.srOnly} aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </div>

      <div
        ref={thresholdRef}
        className={styles.thresholdStage}
        data-ch03c-threshold
      >
        <ChapterTransition
          ref={curtainRef}
          innerRef={curtainInnerRef}
          id="ch03-transition"
          chapterLabel="CHAPTER 03"
          title="THE EVOLUTION"
          dataAttr="ch03"
        />
      </div>

      {/* Desktop Pinned Opposing Dual Circular Stage (>= 1024px & motion enabled) */}
      <section
        ref={stageRef}
        id="chapter-03-evolution"
        className={styles.desktopStage}
        data-ch03c-stage
        data-active-owner={activeOwner ?? 'none'}
        data-owner-source={ownerSource ?? 'none'}
        data-next-chapter-unlocked={nextChapterUnlocked ? 'true' : 'false'}
        aria-label="Chapter 03 — NVIDIA and ATI/AMD Radeon Dual Circular GPU Timelines"
        onPointerLeave={releasePointerOwnership}
        onKeyDown={handleStageKeyDown}
      >
        <div className={styles.centerDivider} aria-hidden="true" />

        <CircularLaneTimeline
          lane={NVIDIA_TIMELINE_LANE}
          activeIndex={nvidiaActiveIdx}
          visualState={nvidiaVisualState}
          reducedMotion={reducedMotion}
          ringRef={nvidiaRingRef}
          onPointerActivate={(pointerType) =>
            claimOwnership(
              'nvidia',
              pointerType === 'touch' ? 'touch' : 'pointer',
            )
          }
          onKeyboardFocusActivate={() => {
            if (keyboardModalityRef.current) {
              claimOwnership('nvidia', 'keyboard');
            }
          }}
          onSelectYearIndex={(idx, src) => selectLaneYear('nvidia', idx, src)}
        />

        <CircularLaneTimeline
          lane={RADEON_TIMELINE_LANE}
          activeIndex={radeonActiveIdx}
          visualState={radeonVisualState}
          reducedMotion={reducedMotion}
          ringRef={radeonRingRef}
          onPointerActivate={(pointerType) =>
            claimOwnership(
              'radeon',
              pointerType === 'touch' ? 'touch' : 'pointer',
            )
          }
          onKeyboardFocusActivate={() => {
            if (keyboardModalityRef.current) {
              claimOwnership('radeon', 'keyboard');
            }
          }}
          onSelectYearIndex={(idx, src) => selectLaneYear('radeon', idx, src)}
        />

        {!isAdaptiveMode ? renderNextChapterControl() : null}
      </section>

      {/* Tablet / Mobile & Reduced-Motion Unpinned Adaptive Experience */}
      <section
        ref={adaptiveRef}
        className={styles.adaptiveStage}
        data-ch03c-adaptive
        data-active-owner={activeOwner ?? 'none'}
        data-next-chapter-unlocked={nextChapterUnlocked ? 'true' : 'false'}
        aria-label="Chapter 03 — NVIDIA and ATI/AMD Radeon GPU Chronology"
      >
        <div className={styles.adaptiveGrid}>
          <AdaptiveLaneCard
            lane={NVIDIA_TIMELINE_LANE}
            activeIndex={nvidiaActiveIdx}
            visualState={nvidiaVisualState}
            onActivate={(src) => claimOwnership('nvidia', src)}
            onKeyboardFocusActivate={() => {
              if (keyboardModalityRef.current) {
                claimOwnership('nvidia', 'keyboard');
              }
            }}
            onSelectYearIndex={(idx, src) => selectLaneYear('nvidia', idx, src)}
          />
          <AdaptiveLaneCard
            lane={RADEON_TIMELINE_LANE}
            activeIndex={radeonActiveIdx}
            visualState={radeonVisualState}
            onActivate={(src) => claimOwnership('radeon', src)}
            onKeyboardFocusActivate={() => {
              if (keyboardModalityRef.current) {
                claimOwnership('radeon', 'keyboard');
              }
            }}
            onSelectYearIndex={(idx, src) => selectLaneYear('radeon', idx, src)}
          />
        </div>

        {isAdaptiveMode ? renderNextChapterControl() : null}
      </section>

      {nextChapterUnlocked ? (
        <section
          id="chapter-04-threshold"
          className={styles.chapterFourThreshold}
          data-chapter="04"
          aria-label="Chapter 04 — Available"
        >
          <p className={styles.chapterFourKicker}>CHAPTER 04 · AVAILABLE</p>
          <h2 className={styles.chapterFourTitle}>TO BE CONTINUED</h2>
        </section>
      ) : null}
    </div>
  );
}
