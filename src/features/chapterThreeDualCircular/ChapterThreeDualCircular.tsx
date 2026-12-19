import { useCallback, useEffect, useRef, useState } from 'react';
import {
  DUAL_STATION_HYSTERESIS_DEG,
  DUAL_TOTAL_ARC_DEG,
  DUAL_YEAR_STEP_DEG,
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
  readonly isExternalTransitionBlocking?: boolean;
  readonly onNextChapterUnlock?: () => void;
  readonly onNavigatePreviousChapter?: () => void;
  readonly onNavigateNextChapter?: () => void;
  readonly onChapterEnter?: () => void;
}

const WHEEL_DEG_MULTIPLIER = 0.095;
const MAX_WHEEL_STEP_DEG = 26;

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function clampArc(deg: number): number {
  return clamp(deg, 0, DUAL_TOTAL_ARC_DEG);
}

function normalizeWheelDeltaY(event: WheelEvent): number {
  if (event.deltaMode === 1) {
    return event.deltaY * 32;
  }
  if (event.deltaMode === 2) {
    return event.deltaY * 280;
  }
  return event.deltaY;
}

function isStageDocked(rect: DOMRect): boolean {
  return (
    rect.height > 0 &&
    rect.top <= 48 &&
    rect.bottom >= window.innerHeight - 160
  );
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
  isExternalTransitionBlocking = false,
  onNextChapterUnlock,
  onNavigatePreviousChapter,
  onNavigateNextChapter,
  onChapterEnter,
}: ChapterThreeDualCircularProps) {
  const scopeRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const adaptiveRef = useRef<HTMLElement>(null);

  const nvidiaRingRef = useRef<HTMLDivElement>(null);
  const radeonRingRef = useRef<HTMLDivElement>(null);

  const nvidiaArcProxyRef = useRef<{ deg: number }>({ deg: 0 });
  const radeonArcProxyRef = useRef<{ deg: number }>({ deg: 0 });
  const nvidiaQuickToRef = useRef<gsap.QuickToFunc | null>(null);
  const radeonQuickToRef = useRef<gsap.QuickToFunc | null>(null);
  const stepTweenRef = useRef<gsap.core.Tween | null>(null);
  const nvidiaTargetDegRef = useRef<number>(0);
  const radeonTargetDegRef = useRef<number>(0);
  const touchLastYRef = useRef<number | null>(null);

  const activeOwnerRef = useRef<DualTimelineVendor | null>(null);
  const ownerSourceRef = useRef<TimelineOwnershipSource | null>(null);
  const keyboardModalityRef = useRef<boolean>(false);

  const nvidiaIdxRef = useRef<number>(0);
  const radeonIdxRef = useRef<number>(0);
  const onNextChapterUnlockRef = useRef(onNextChapterUnlock);
  const onNavigatePreviousChapterRef = useRef(onNavigatePreviousChapter);
  const onNavigateNextChapterRef = useRef(onNavigateNextChapter);
  const onChapterEnterRef = useRef(onChapterEnter);
  onNextChapterUnlockRef.current = onNextChapterUnlock;
  onNavigatePreviousChapterRef.current = onNavigatePreviousChapter;
  onNavigateNextChapterRef.current = onNavigateNextChapter;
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
    if (initialNextChapterUnlocked) {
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
  }, []);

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
  }, []);

  const claimOwnership = useCallback(
    (vendor: DualTimelineVendor, source: TimelineOwnershipSource) => {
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
    activeOwnerRef.current = null;
    ownerSourceRef.current = null;
    setActiveOwner(null);
    setOwnerSource(null);
  }, []);

  const releaseAllOwnership = useCallback(() => {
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
          const stage = stageRef.current;
          if (!stage) {
            return;
          }

          syncNvidiaLaneDom();
          syncRadeonLaneDom();

          nvidiaQuickToRef.current = gsap.quickTo(
            nvidiaArcProxyRef.current,
            'deg',
            {
              duration: 0.22,
              ease: 'power2.out',
              onUpdate: syncNvidiaLaneDom,
            },
          );
          radeonQuickToRef.current = gsap.quickTo(
            radeonArcProxyRef.current,
            'deg',
            {
              duration: 0.22,
              ease: 'power2.out',
              onUpdate: syncRadeonLaneDom,
            },
          );

          const stageObserver = ScrollTrigger.create({
            id: 'ch03c-stage-observer',
            trigger: stage,
            start: 'top 55%',
            end: 'bottom 45%',
            invalidateOnRefresh: true,
            refreshPriority: -2,
            onEnter: () => {
              onChapterEnterRef.current?.();
            },
            onEnterBack: () => {
              onChapterEnterRef.current?.();
            },
          });

          return () => {
            nvidiaQuickToRef.current = null;
            radeonQuickToRef.current = null;
            stepTweenRef.current?.kill();
            stepTweenRef.current = null;
            stageObserver.kill();
          };
        },
      );

      mm.add('(max-width: 1023px), (prefers-reduced-motion: reduce)', () => {
        nvidiaQuickToRef.current = null;
        radeonQuickToRef.current = null;
        setIsAdaptiveMode(true);
      });

      return () => {
        mm.revert();
      };
    },
    { scope: scopeRef },
  );

  const driveLaneByDelta = useCallback(
    (vendor: DualTimelineVendor, deltaDeg: number) => {
      const targetRef =
        vendor === 'nvidia' ? nvidiaTargetDegRef : radeonTargetDegRef;
      const proxy =
        vendor === 'nvidia'
          ? nvidiaArcProxyRef.current
          : radeonArcProxyRef.current;
      const syncFn = vendor === 'nvidia' ? syncNvidiaLaneDom : syncRadeonLaneDom;
      const quickFn =
        vendor === 'nvidia' ? nvidiaQuickToRef.current : radeonQuickToRef.current;

      const nextTarget = clampArc(targetRef.current + deltaDeg);
      targetRef.current = nextTarget;

      if (stepTweenRef.current) {
        stepTweenRef.current.kill();
        stepTweenRef.current = null;
        if (quickFn) {
          quickFn(nextTarget, proxy.deg);
          return;
        }
      }

      if (quickFn) {
        quickFn(nextTarget);
        return;
      }

      gsap.to(proxy, {
        deg: nextTarget,
        duration: 0.22,
        ease: 'power2.out',
        overwrite: 'auto',
        onUpdate: syncFn,
      });
    },
    [syncNvidiaLaneDom, syncRadeonLaneDom],
  );

  // Scoped independent desktop wheel + touch exploration inside #chapter-03-evolution
  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl || isAdaptiveMode || reducedMotion) {
      return;
    }

    const resolveInteractionOwner = (
      clientX: number,
      rect: DOMRect,
      fallbackSource: TimelineOwnershipSource,
    ): DualTimelineVendor => {
      if (activeOwnerRef.current) {
        return activeOwnerRef.current;
      }
      const inferred: DualTimelineVendor =
        clientX < rect.left + rect.width / 2 ? 'nvidia' : 'radeon';
      claimOwnership(inferred, fallbackSource);
      return inferred;
    };

    const alignStageToViewportTop = (rect: DOMRect) => {
      if (Math.abs(rect.top) > 2) {
        window.scrollTo({
          top: Math.round(window.scrollY + rect.top),
          behavior: 'auto',
        });
      }
    };

    const onWheel = (event: WheelEvent) => {
      const rect = stageEl.getBoundingClientRect();
      if (!isStageDocked(rect)) {
        return;
      }

      const normDeltaY = normalizeWheelDeltaY(event);
      if (Math.abs(normDeltaY) < 0.5) {
        return;
      }

      const owner = resolveInteractionOwner(event.clientX, rect, 'pointer');
      const deltaDeg = clamp(
        normDeltaY * WHEEL_DEG_MULTIPLIER,
        -MAX_WHEEL_STEP_DEG,
        MAX_WHEEL_STEP_DEG,
      );

      if (normDeltaY > 0) {
        event.preventDefault();
        alignStageToViewportTop(rect);
        onChapterEnterRef.current?.();
        driveLaneByDelta(owner, deltaDeg);
        return;
      }

      const currentTarget =
        owner === 'nvidia'
          ? nvidiaTargetDegRef.current
          : radeonTargetDegRef.current;
      const currentProxy =
        owner === 'nvidia'
          ? nvidiaArcProxyRef.current.deg
          : radeonArcProxyRef.current.deg;

      if (currentTarget > 0.5 || currentProxy > 0.5) {
        event.preventDefault();
        alignStageToViewportTop(rect);
        onChapterEnterRef.current?.();
        driveLaneByDelta(owner, deltaDeg);
      }
    };

    const onTouchStart = (event: TouchEvent) => {
      if (event.touches.length !== 1) {
        touchLastYRef.current = null;
        return;
      }
      const touch = event.touches[0];
      touchLastYRef.current = touch.clientY;
      const rect = stageEl.getBoundingClientRect();
      const side: DualTimelineVendor =
        touch.clientX < rect.left + rect.width / 2 ? 'nvidia' : 'radeon';
      claimOwnership(side, 'touch');
    };

    const onTouchMove = (event: TouchEvent) => {
      if (event.touches.length !== 1 || touchLastYRef.current === null) {
        return;
      }
      const rect = stageEl.getBoundingClientRect();
      if (!isStageDocked(rect)) {
        return;
      }

      const touch = event.touches[0];
      const deltaY = touchLastYRef.current - touch.clientY;
      touchLastYRef.current = touch.clientY;
      if (Math.abs(deltaY) < 0.5) {
        return;
      }

      const owner = resolveInteractionOwner(touch.clientX, rect, 'touch');
      const deltaDeg = clamp(
        deltaY * (WHEEL_DEG_MULTIPLIER * 1.4),
        -MAX_WHEEL_STEP_DEG,
        MAX_WHEEL_STEP_DEG,
      );

      if (deltaY > 0) {
        event.preventDefault();
        alignStageToViewportTop(rect);
        onChapterEnterRef.current?.();
        driveLaneByDelta(owner, deltaDeg);
        return;
      }

      const currentTarget =
        owner === 'nvidia'
          ? nvidiaTargetDegRef.current
          : radeonTargetDegRef.current;
      const currentProxy =
        owner === 'nvidia'
          ? nvidiaArcProxyRef.current.deg
          : radeonArcProxyRef.current.deg;

      if (currentTarget > 0.5 || currentProxy > 0.5) {
        event.preventDefault();
        alignStageToViewportTop(rect);
        onChapterEnterRef.current?.();
        driveLaneByDelta(owner, deltaDeg);
      }
    };

    const onTouchEnd = () => {
      touchLastYRef.current = null;
    };

    stageEl.addEventListener('wheel', onWheel, { passive: false });
    stageEl.addEventListener('touchstart', onTouchStart, { passive: true });
    stageEl.addEventListener('touchmove', onTouchMove, { passive: false });
    stageEl.addEventListener('touchend', onTouchEnd, { passive: true });

    return () => {
      stageEl.removeEventListener('wheel', onWheel);
      stageEl.removeEventListener('touchstart', onTouchStart);
      stageEl.removeEventListener('touchmove', onTouchMove);
      stageEl.removeEventListener('touchend', onTouchEnd);
    };
  }, [claimOwnership, driveLaneByDelta, isAdaptiveMode, reducedMotion]);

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
      const targetDeg = clampedIdx * DUAL_YEAR_STEP_DEG;

      claimOwnership(vendor, source);
      onChapterEnterRef.current?.();

      if (vendor === 'nvidia') {
        nvidiaTargetDegRef.current = targetDeg;
      } else {
        radeonTargetDegRef.current = targetDeg;
      }

      const isDesktopPinned =
        window.matchMedia('(min-width: 1024px)').matches &&
        !reducedMotion &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (!isDesktopPinned) {
        if (vendor === 'nvidia') {
          nvidiaIdxRef.current = clampedIdx;
          nvidiaArcProxyRef.current.deg = targetDeg;
          setNvidiaActiveIdx(clampedIdx);
        } else {
          radeonIdxRef.current = clampedIdx;
          radeonArcProxyRef.current.deg = targetDeg;
          setRadeonActiveIdx(clampedIdx);
        }
        return;
      }

      const stepTween = contextSafe((which: DualTimelineVendor, dest: number) => {
        const proxy =
          which === 'nvidia' ? nvidiaArcProxyRef.current : radeonArcProxyRef.current;
        const syncFn = which === 'nvidia' ? syncNvidiaLaneDom : syncRadeonLaneDom;
        const quickFn =
          which === 'nvidia' ? nvidiaQuickToRef.current : radeonQuickToRef.current;

        quickFn?.tween?.pause();
        stepTweenRef.current?.kill();
        stepTweenRef.current = gsap.to(proxy, {
          deg: dest,
          duration: 0.42,
          ease: 'power2.out',
          onUpdate: syncFn,
          onComplete: () => {
            stepTweenRef.current = null;
          },
        });
      });

      stepTween(vendor, targetDeg);
    },
    [
      claimOwnership,
      contextSafe,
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

  const handlePrevChapterClick = useCallback(() => {
    if (onNavigatePreviousChapterRef.current) {
      onNavigatePreviousChapterRef.current();
      return;
    }

    const ch02El =
      document.querySelector<HTMLElement>('[data-ch02-opening]') ??
      document.getElementById('chapter-02-minds-behind');
    ch02El?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  }, [reducedMotion]);

  const handleNextChapterClick = useCallback(() => {
    setNextChapterUnlocked(true);
    onNextChapterUnlockRef.current?.();

    if (onNavigateNextChapterRef.current) {
      onNavigateNextChapterRef.current();
      return;
    }

    requestAnimationFrame(() => {
      const ch04El = document.getElementById('chapter-04-threshold');
      ch04El?.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    });
  }, [reducedMotion]);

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

  const renderChapterNavControls = () => (
    <nav
      className={
        isAdaptiveMode
          ? styles.chapterNavAdaptiveSlot
          : styles.chapterNavDesktopSlot
      }
      data-ch03-chapter-nav
      aria-label="Chapter 03 navigation"
    >
      <button
        type="button"
        className={styles.chapterNavButton}
        data-ch03-prev-chapter
        aria-label="Previous Chapter — return to Chapter 02"
        onClick={handlePrevChapterClick}
      >
        <span className={styles.chapterNavArrow} aria-hidden="true">
          ←
        </span>
        <span>PREVIOUS CHAPTER</span>
      </button>

      <button
        type="button"
        className={styles.chapterNavButton}
        data-ch03-next-chapter
        aria-label="Next Chapter — proceed to Chapter 04"
        onClick={handleNextChapterClick}
      >
        <span>NEXT CHAPTER</span>
        <span className={styles.chapterNavArrow} aria-hidden="true">
          →
        </span>
      </button>
    </nav>
  );

  return (
    <div ref={scopeRef} className={styles.chapterRoot} data-chapter="03c">
      <div className={styles.srOnly} aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </div>

      {/* Desktop Opposing Dual Circular Stage (>= 1024px & motion enabled) */}
      <section
        ref={stageRef}
        id="chapter-03-evolution"
        tabIndex={-1}
        className={styles.desktopStage}
        data-ch03c-stage
        data-active-owner={activeOwner ?? 'none'}
        data-owner-source={ownerSource ?? 'none'}
        data-next-chapter-unlocked={nextChapterUnlocked ? 'true' : 'false'}
        inert={isExternalTransitionBlocking}
        aria-hidden={isExternalTransitionBlocking ? true : undefined}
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

        {!isAdaptiveMode ? renderChapterNavControls() : null}
      </section>

      {/* Tablet / Mobile & Reduced-Motion Unpinned Adaptive Experience */}
      <section
        ref={adaptiveRef}
        className={styles.adaptiveStage}
        data-ch03c-adaptive
        data-active-owner={activeOwner ?? 'none'}
        data-next-chapter-unlocked={nextChapterUnlocked ? 'true' : 'false'}
        inert={isExternalTransitionBlocking}
        aria-hidden={isExternalTransitionBlocking ? true : undefined}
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

        {isAdaptiveMode ? renderChapterNavControls() : null}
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
