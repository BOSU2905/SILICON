import { useCallback, useEffect, useRef, useState } from 'react';
import { LINEAGE_DATASETS } from '../../data/chapterTwoData';
import { ScrollTrigger, gsap, useGSAP } from '../../motion/gsapSetup';
import type { DossierContextTarget, LineageId } from '../../types/chapterTwo';
import { ArchivalDossierSheet } from './ArchivalDossierSheet';
import { ChronologyProgressRail } from './ChronologyProgressRail';
import { DualArchivalOpening } from './DualArchivalOpening';
import { ContextualLineageBar } from './LineageSelector';
import { MilestoneSpread } from './MilestoneSpread';
import styles from './ChapterTwoMindsBehind.module.css';

interface ChapterTwoMindsBehindProps {
  readonly reducedMotion: boolean;
  readonly onChapterEnter?: () => void;
  readonly onChapterComplete?: () => void;
}

type SwitchPhase = 'idle' | 'departing' | 'intersection' | 'entering';

export function ChapterTwoMindsBehind({
  reducedMotion,
  onChapterEnter,
  onChapterComplete,
}: ChapterTwoMindsBehindProps) {
  const scopeRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const stageContentRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const convergenceCurtainRef = useRef<HTMLDivElement>(null);
  const convergenceAxisRef = useRef<HTMLDivElement>(null);
  const intersectionOverlayRef = useRef<HTMLDivElement>(null);
  const convergenceTlRef = useRef<gsap.core.Timeline | null>(null);
  const ch02PinTriggerRef = useRef<ScrollTrigger | null>(null);
  const lastInvokerRef = useRef<HTMLButtonElement | null>(null);
  const pathInvokerRef = useRef<HTMLElement | null>(null);
  const pendingScrollToStartRef = useRef<ScrollBehavior | null>(null);
  const pendingRevealAfterSwitchRef = useRef<boolean>(false);
  const completedCh02Ref = useRef<boolean>(false);
  const onChapterEnterRef = useRef(onChapterEnter);
  const onChapterCompleteRef = useRef(onChapterComplete);
  onChapterEnterRef.current = onChapterEnter;
  onChapterCompleteRef.current = onChapterComplete;

  const [selectedLineage, setSelectedLineage] = useState<LineageId | null>(null);
  const [activeStationIndex, setActiveStationIndex] = useState(0);
  const [chronologyProgress, setChronologyProgress] = useState(0);
  const [isPinnedDesktop, setIsPinnedDesktop] = useState(false);
  const [dossierTarget, setDossierTarget] = useState<DossierContextTarget | null>(null);
  const [switchPhase, setSwitchPhase] = useState<SwitchPhase>('idle');

  const hasSelectedPath = selectedLineage !== null;
  const activeLineage: LineageId = selectedLineage ?? 'nvidia';
  const activeDataset = LINEAGE_DATASETS[activeLineage];

  const railStops = activeDataset.stations.map((s) => ({
    id: s.id,
    label: s.year,
    shortTitle: s.headline,
  }));

  // Hook 1: 50/50 company selection backdrop parallax (CHAPTER 02 reveal lives in Ch01 pin)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        () => {
          const scope = scopeRef.current;
          if (!scope) {
            return;
          }

          // Subtle vertical parallax on the 50/50 company selection planes
          const selectionSection = scope.querySelector<HTMLElement>('[data-ch02-opening]');
          const leftMedia = scope.querySelector<HTMLElement>('[data-opening-parallax="left"]');
          const rightMedia = scope.querySelector<HTMLElement>('[data-opening-parallax="right"]');

          if (selectionSection && leftMedia && rightMedia) {
            gsap.fromTo(
              leftMedia,
              { yPercent: -2.2 },
              {
                yPercent: 2.2,
                ease: 'none',
                scrollTrigger: {
                  id: 'ch02-opening-parallax-left',
                  trigger: selectionSection,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: true,
                  refreshPriority: 0,
                },
              },
            );

            gsap.fromTo(
              rightMedia,
              { yPercent: 2.2 },
              {
                yPercent: -2.2,
                ease: 'none',
                scrollTrigger: {
                  id: 'ch02-opening-parallax-right',
                  trigger: selectionSection,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: true,
                  refreshPriority: 0,
                },
              },
            );
          }

          ScrollTrigger.refresh();
        },
      );

      return () => {
        mm.revert();
      };
    },
    { scope: scopeRef },
  );

  // Hook 2: Mount Chapter 02 pinned horizontal chronology once path selection unlocks
  useGSAP(
    () => {
      if (!hasSelectedPath) {
        ch02PinTriggerRef.current = null;
        setIsPinnedDesktop(false);
        ScrollTrigger.refresh();
        return;
      }

      const mm = gsap.matchMedia();

      mm.add(
        '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        () => {
          const stage = stageRef.current;
          const track = trackRef.current;
          if (!stage || !track) {
            return;
          }

          setIsPinnedDesktop(true);

          const getHorizontalDistance = () =>
            Math.max(0, track.scrollWidth - stage.clientWidth);

          const pinTl = gsap.timeline({
            scrollTrigger: {
              id: 'ch02-chronology-pin',
              trigger: stage,
              start: 'top top',
              end: () =>
                `+=${Math.max(getHorizontalDistance(), stage.clientHeight) + 24}`,
              pin: true,
              scrub: 0.65,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              refreshPriority: 0,
              onEnter: () => {
                onChapterEnterRef.current?.();
              },
              onEnterBack: () => {
                onChapterEnterRef.current?.();
              },
              onUpdate: (self) => {
                const p = self.progress;
                const trackProgress = Math.min(1, p / 0.96);
                setChronologyProgress(trackProgress);
                setActiveStationIndex(Math.min(2, Math.round(trackProgress * 2)));
                if (trackProgress >= 0.88 && !completedCh02Ref.current) {
                  completedCh02Ref.current = true;
                  onChapterCompleteRef.current?.();
                }
              },
            },
          });

          ch02PinTriggerRef.current = pinTl.scrollTrigger ?? null;

          pinTl
            .to(
              track,
              { x: () => -getHorizontalDistance(), ease: 'none', duration: 0.96 },
              0,
            )
            .to({}, { duration: 0.04 }, 0.96);

          const stationDepths = Array.from(
            stage.querySelectorAll<HTMLElement>('[data-station-depth]'),
          );

          stationDepths.forEach((el, idx) => {
            if (idx > 0) {
              gsap.fromTo(
                el,
                { autoAlpha: 0.5, x: 20 },
                {
                  autoAlpha: 1,
                  x: 0,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: el,
                    containerAnimation: pinTl,
                    start: 'left 94%',
                    end: 'left 35%',
                    scrub: true,
                  },
                },
              );
            } else {
              gsap.set(el, { autoAlpha: 1, x: 0 });
            }

            // Subtle environmental grid and directional sheen depth separated from foreground
            const envGrid = el.querySelector<HTMLElement>('[data-env-grid]');
            const envRay = el.querySelector<HTMLElement>('[data-env-ray]');

            if (envGrid) {
              gsap.fromTo(
                envGrid,
                { x: 24 },
                {
                  x: -24,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: el,
                    containerAnimation: pinTl,
                    start: 'left right',
                    end: 'right left',
                    scrub: true,
                  },
                },
              );
            }

            if (envRay) {
              gsap.fromTo(
                envRay,
                { xPercent: -14, opacity: 0.45 },
                {
                  xPercent: 14,
                  opacity: 0.88,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: el,
                    containerAnimation: pinTl,
                    start: 'left right',
                    end: 'right left',
                    scrub: true,
                  },
                },
              );
            }
          });

          ScrollTrigger.refresh();

          return () => {
            ch02PinTriggerRef.current = null;
            setIsPinnedDesktop(false);
          };
        },
      );

      mm.add(
        '(max-width: 1023px), (prefers-reduced-motion: reduce)',
        () => {
          ch02PinTriggerRef.current = null;
          setIsPinnedDesktop(false);
          ScrollTrigger.refresh();
        },
      );

      return () => {
        mm.revert();
      };
    },
    { scope: scopeRef, dependencies: [hasSelectedPath] },
  );

  const scrollToStationIndex = useCallback(
    (index: number, behaviorOverride?: ScrollBehavior) => {
      const clampIdx = Math.max(0, Math.min(2, index));
      const behavior: ScrollBehavior =
        behaviorOverride ?? (reducedMotion ? 'auto' : 'smooth');
      const pin =
        ScrollTrigger.getById('ch02-chronology-pin') ??
        ch02PinTriggerRef.current;

      const desktopPinned =
        window.matchMedia('(min-width: 1024px)').matches &&
        !reducedMotion &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (pin && (isPinnedDesktop || desktopPinned)) {
        const span = pin.end - pin.start;
        let targetY: number;
        if (clampIdx === 0) {
          targetY = Math.min(pin.end - 12, Math.round(pin.start) + 4);
        } else if (clampIdx === 1) {
          targetY = Math.round(pin.start + 0.48 * span);
        } else {
          targetY = Math.min(
            Math.floor(pin.end) - 10,
            Math.round(pin.start + 0.965 * span),
          );
        }
        window.scrollTo({ top: targetY, behavior });
        return;
      }

      const stage = stageRef.current;
      if (!stage) {
        return;
      }

      const stationSlots = stage.querySelectorAll<HTMLElement>('[data-station-slot]');
      stationSlots[clampIdx]?.scrollIntoView({ behavior, block: 'start' });
    },
    [isPinnedDesktop, reducedMotion],
  );

  const runEntranceReveal = useCallback(() => {
    convergenceTlRef.current?.kill();

    const content = stageContentRef.current;
    const curtain = convergenceCurtainRef.current;
    const axis = convergenceAxisRef.current;
    const overlay = intersectionOverlayRef.current;

    if (
      reducedMotion ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      if (content) gsap.set(content, { clearProps: 'transform,opacity' });
      if (curtain) gsap.set(curtain, { autoAlpha: 0 });
      if (axis) gsap.set(axis, { autoAlpha: 0, clearProps: 'transform' });
      if (overlay) gsap.set(overlay, { autoAlpha: 0, clearProps: 'transform' });
      setSwitchPhase('idle');
      return;
    }

    const revealTl = gsap.timeline({
      onComplete: () => {
        if (content) gsap.set(content, { clearProps: 'transform,opacity' });
        if (curtain) gsap.set(curtain, { autoAlpha: 0 });
        if (axis) gsap.set(axis, { autoAlpha: 0, clearProps: 'transform' });
        setSwitchPhase('idle');

        window.requestAnimationFrame(() => {
          const changePathBtn = scopeRef.current?.querySelector<HTMLElement>(
            '[data-ch02-change-path]',
          );
          changePathBtn?.focus({ preventScroll: true });
        });
      },
    });
    convergenceTlRef.current = revealTl;

    if (content) {
      revealTl.fromTo(
        content,
        { scale: 0.976, autoAlpha: 0.14 },
        {
          scale: 1,
          autoAlpha: 1,
          duration: 0.56,
          ease: 'power3.out',
        },
        0,
      );
    }

    if (overlay) {
      revealTl.to(
        overlay,
        {
          autoAlpha: 0,
          scale: 1.016,
          duration: 0.44,
          ease: 'power2.out',
        },
        0,
      );
    }

    if (curtain) {
      revealTl.to(
        curtain,
        { autoAlpha: 0, duration: 0.44, ease: 'power2.out' },
        0,
      );
    }

    if (axis) {
      revealTl.to(
        axis,
        { autoAlpha: 0, scaleY: 1.08, duration: 0.34, ease: 'power2.out' },
        0,
      );
    }
  }, [reducedMotion]);

  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const entryObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            onChapterEnterRef.current?.();
          }
        }
      },
      { threshold: 0.15 },
    );
    entryObserver.observe(scope);

    const stationSlots = scope.querySelectorAll<HTMLElement>('[data-station-slot]');
    const lastStation = stationSlots[stationSlots.length - 1];
    let completeObserver: IntersectionObserver | null = null;
    if (lastStation && hasSelectedPath) {
      completeObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting && !completedCh02Ref.current) {
              completedCh02Ref.current = true;
              onChapterCompleteRef.current?.();
            }
          }
        },
        { threshold: 0.25 },
      );
      completeObserver.observe(lastStation);
    }

    return () => {
      entryObserver.disconnect();
      completeObserver?.disconnect();
    };
  }, [hasSelectedPath]);

  useEffect(() => {
    return () => {
      convergenceTlRef.current?.kill();
    };
  }, []);

  useEffect(() => {
    if (switchPhase === 'idle') {
      return;
    }

    const blockBackgroundScroll = (event: WheelEvent | TouchEvent) => {
      const overlay = intersectionOverlayRef.current;
      if (
        switchPhase === 'intersection' &&
        overlay &&
        event.target instanceof Node &&
        overlay.contains(event.target) &&
        overlay.scrollHeight > overlay.clientHeight + 2
      ) {
        return;
      }
      event.preventDefault();
    };

    window.addEventListener('wheel', blockBackgroundScroll, { passive: false });
    window.addEventListener('touchmove', blockBackgroundScroll, { passive: false });
    return () => {
      window.removeEventListener('wheel', blockBackgroundScroll);
      window.removeEventListener('touchmove', blockBackgroundScroll);
    };
  }, [switchPhase]);

  useEffect(() => {
    if (switchPhase !== 'intersection') {
      return;
    }

    const overlay = intersectionOverlayRef.current;
    const axis = convergenceAxisRef.current;
    const curtain = convergenceCurtainRef.current;

    if (
      reducedMotion ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      if (overlay) gsap.set(overlay, { autoAlpha: 1, clearProps: 'transform' });
      if (axis) gsap.set(axis, { autoAlpha: 0 });
      if (curtain) gsap.set(curtain, { autoAlpha: 1 });
      return;
    }

    if (overlay) {
      gsap.fromTo(
        overlay,
        { autoAlpha: 0, scale: 1.016 },
        {
          autoAlpha: 1,
          scale: 1,
          duration: 0.42,
          ease: 'power2.out',
          clearProps: 'transform',
        },
      );
    }

    if (axis) {
      gsap.to(axis, { autoAlpha: 0, duration: 0.28, ease: 'power2.out' });
    }
  }, [reducedMotion, switchPhase]);

  useEffect(() => {
    const requestedBehavior = pendingScrollToStartRef.current;
    const shouldReveal = pendingRevealAfterSwitchRef.current;
    if (!requestedBehavior || selectedLineage === null) {
      return;
    }
    pendingScrollToStartRef.current = null;
    pendingRevealAfterSwitchRef.current = false;

    ScrollTrigger.refresh();
    window.requestAnimationFrame(() => {
      scrollToStationIndex(0, requestedBehavior);
      if (shouldReveal) {
        window.requestAnimationFrame(() => {
          runEntranceReveal();
        });
      }
    });
  }, [runEntranceReveal, scrollToStationIndex, selectedLineage]);

  const handleSelectCompany = useCallback(
    (lineage: LineageId) => {
      setActiveStationIndex(0);
      setChronologyProgress(0);

      if (selectedLineage === lineage) {
        window.requestAnimationFrame(() => {
          scrollToStationIndex(0);
        });
        return;
      }

      pendingScrollToStartRef.current = reducedMotion ? 'auto' : 'smooth';
      setSelectedLineage(lineage);
    },
    [reducedMotion, scrollToStationIndex, selectedLineage],
  );

  const handleReturnToSelection = useCallback(() => {
    if (switchPhase !== 'idle') {
      return;
    }

    pathInvokerRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    if (
      reducedMotion ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setSwitchPhase('intersection');
      return;
    }

    convergenceTlRef.current?.kill();
    setSwitchPhase('departing');

    const content = stageContentRef.current;
    const curtain = convergenceCurtainRef.current;
    const axis = convergenceAxisRef.current;

    const tl = gsap.timeline({
      onComplete: () => {
        setSwitchPhase('intersection');
      },
    });
    convergenceTlRef.current = tl;

    if (content) {
      tl.to(
        content,
        {
          scale: 0.945,
          autoAlpha: 0,
          duration: 0.44,
          ease: 'power3.inOut',
        },
        0,
      );
    }

    if (curtain) {
      tl.fromTo(
        curtain,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.36, ease: 'power2.inOut' },
        0.06,
      );
    }

    if (axis) {
      tl.fromTo(
        axis,
        { scaleY: 0, autoAlpha: 0 },
        { scaleY: 1, autoAlpha: 0.9, duration: 0.38, ease: 'power3.inOut' },
        0.06,
      );
    }
  }, [reducedMotion, switchPhase]);

  const handleResumeFromIntersection = useCallback(() => {
    if (switchPhase !== 'intersection') {
      return;
    }

    const restoreInvokerFocus = () => {
      window.requestAnimationFrame(() => {
        pathInvokerRef.current?.focus({ preventScroll: true });
      });
    };

    const content = stageContentRef.current;
    const curtain = convergenceCurtainRef.current;
    const axis = convergenceAxisRef.current;
    const overlay = intersectionOverlayRef.current;

    if (
      reducedMotion ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      if (content) gsap.set(content, { clearProps: 'transform,opacity' });
      if (curtain) gsap.set(curtain, { autoAlpha: 0 });
      if (axis) gsap.set(axis, { autoAlpha: 0, clearProps: 'transform' });
      setSwitchPhase('idle');
      restoreInvokerFocus();
      return;
    }

    convergenceTlRef.current?.kill();
    const resumeTl = gsap.timeline({
      onComplete: () => {
        if (content) gsap.set(content, { clearProps: 'transform,opacity' });
        if (curtain) gsap.set(curtain, { autoAlpha: 0 });
        if (axis) gsap.set(axis, { autoAlpha: 0, clearProps: 'transform' });
        setSwitchPhase('idle');
        restoreInvokerFocus();
      },
    });
    convergenceTlRef.current = resumeTl;

    if (overlay) {
      resumeTl.to(
        overlay,
        { autoAlpha: 0, duration: 0.3, ease: 'power2.in' },
        0,
      );
    }
    if (curtain) {
      resumeTl.to(
        curtain,
        { autoAlpha: 0, duration: 0.34, ease: 'power2.out' },
        0.08,
      );
    }
    if (axis) {
      resumeTl.to(axis, { autoAlpha: 0, duration: 0.2 }, 0);
    }
    if (content) {
      resumeTl.to(
        content,
        {
          scale: 1,
          autoAlpha: 1,
          duration: 0.42,
          ease: 'power3.out',
        },
        0.08,
      );
    }
  }, [reducedMotion, switchPhase]);

  const handleIntersectionSelectionComplete = useCallback(
    (lineage: LineageId) => {
      const content = stageContentRef.current;
      const curtain = convergenceCurtainRef.current;

      if (curtain) {
        gsap.set(curtain, { autoAlpha: 1 });
      }
      if (content) {
        gsap.set(content, { autoAlpha: 0, scale: 0.976 });
      }

      setSwitchPhase('entering');
      setActiveStationIndex(0);
      setChronologyProgress(0);

      if (selectedLineage === lineage) {
        ScrollTrigger.refresh();
        window.requestAnimationFrame(() => {
          scrollToStationIndex(0, 'auto');
          window.requestAnimationFrame(() => {
            runEntranceReveal();
          });
        });
        return;
      }

      pendingScrollToStartRef.current = 'auto';
      pendingRevealAfterSwitchRef.current = true;
      setSelectedLineage(lineage);
    },
    [runEntranceReveal, scrollToStationIndex, selectedLineage],
  );

  const handleExploreAlternate = useCallback(() => {
    if (switchPhase !== 'idle') {
      return;
    }

    const nextLineage: LineageId = activeLineage === 'nvidia' ? 'ati' : 'nvidia';
    pathInvokerRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    if (
      reducedMotion ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setActiveStationIndex(0);
      setChronologyProgress(0);
      pendingScrollToStartRef.current = 'auto';
      setSelectedLineage(nextLineage);
      return;
    }

    convergenceTlRef.current?.kill();
    setSwitchPhase('departing');

    const content = stageContentRef.current;
    const curtain = convergenceCurtainRef.current;
    const axis = convergenceAxisRef.current;

    const tl = gsap.timeline({
      onComplete: () => {
        setSwitchPhase('entering');
        setActiveStationIndex(0);
        setChronologyProgress(0);
        pendingScrollToStartRef.current = 'auto';
        pendingRevealAfterSwitchRef.current = true;
        setSelectedLineage(nextLineage);
      },
    });
    convergenceTlRef.current = tl;

    if (content) {
      tl.to(
        content,
        {
          scale: 0.945,
          autoAlpha: 0,
          duration: 0.42,
          ease: 'power3.inOut',
        },
        0,
      );
    }

    if (curtain) {
      tl.fromTo(
        curtain,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.34, ease: 'power2.inOut' },
        0.06,
      );
    }

    if (axis) {
      tl.fromTo(
        axis,
        { scaleY: 0, autoAlpha: 0 },
        { scaleY: 1, autoAlpha: 0.9, duration: 0.38, ease: 'power3.inOut' },
        0.06,
      );
    }

    tl.to({}, { duration: 0.14 }, 0.44);
  }, [activeLineage, reducedMotion, switchPhase]);

  const openDossierForEnd = useCallback(
    (stationId: string, trigger?: HTMLButtonElement | null) => {
      if (trigger) {
        lastInvokerRef.current = trigger;
      }
      setDossierTarget({
        lineageId: activeLineage,
        stationId,
      });
    },
    [activeLineage],
  );

  const closeDossier = useCallback(() => {
    setDossierTarget(null);
    window.requestAnimationFrame(() => {
      lastInvokerRef.current?.focus({ preventScroll: true });
    });
  }, []);

  return (
    <div
      ref={scopeRef}
      id="chapter-02-minds-behind"
      className={styles.chapterRoot}
      data-chapter="02"
      data-path-locked={hasSelectedPath ? 'false' : 'true'}
      data-active-lineage={selectedLineage ?? 'none'}
    >
      <div className={styles.srLiveAnnouncer} aria-live="polite" aria-atomic="true">
        {selectedLineage
          ? `Active path: ${activeDataset.displayName} (${activeDataset.spanLabel})`
          : 'Path selection required — choose NVIDIA or ATI Technologies to explore the timeline.'}
      </div>

      <DualArchivalOpening
        mode="entry"
        activeLineage={selectedLineage}
        reducedMotion={reducedMotion}
        onSelectCompany={handleSelectCompany}
      />

      {hasSelectedPath ? (
        <>
          <section
            ref={stageRef}
            id="ch02-chronology-stage"
            className={styles.chronologySection}
            data-ch02-chronology-stage
            data-lineage={activeLineage}
            data-switch-phase={switchPhase}
            aria-label={`Chapter 02 Chronology — ${activeDataset.displayName}`}
          >
            <div
              ref={stageContentRef}
              className={styles.stageContent}
              inert={switchPhase !== 'idle'}
            >
              <ContextualLineageBar
                activeLineage={activeLineage}
                isPinnedDesktop={isPinnedDesktop}
                onChangePath={handleReturnToSelection}
              />

              <div ref={trackRef} className={styles.horizontalTrack} data-ch02-track>
                {activeDataset.stations.map((station) => (
                  <div
                    key={station.stationIndex}
                    className={styles.stationSlot}
                    data-station-slot
                  >
                    <div className={styles.stationDepth} data-station-depth>
                      <MilestoneSpread
                        station={station}
                        lineage={activeLineage}
                        onOpenEndDossier={openDossierForEnd}
                        onExploreAlternate={handleExploreAlternate}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <ChronologyProgressRail
                stops={railStops}
                activeIndex={activeStationIndex}
                progressRatio={chronologyProgress}
                activeLineage={activeLineage}
                onSelectStop={scrollToStationIndex}
              />
            </div>

            <div
              ref={convergenceCurtainRef}
              className={styles.convergenceCurtain}
              data-ch02-convergence-curtain
              aria-hidden="true"
            />

            <div
              ref={convergenceAxisRef}
              className={styles.convergenceAxis}
              data-ch02-convergence-axis
              aria-hidden="true"
            />

            {switchPhase === 'intersection' || switchPhase === 'entering' ? (
              <div
                ref={intersectionOverlayRef}
                className={styles.intersectionOverlay}
                data-ch02-intersection-overlay
                role="dialog"
                aria-modal="true"
                aria-label="Chapter 02 Path Intersection"
              >
                <DualArchivalOpening
                  mode="intersection"
                  activeLineage={activeLineage}
                  reducedMotion={reducedMotion}
                  onSelectCompany={handleIntersectionSelectionComplete}
                  onResumeCurrent={handleResumeFromIntersection}
                />
              </div>
            ) : null}
          </section>
        </>
      ) : null}

      <ArchivalDossierSheet target={dossierTarget} onClose={closeDossier} />
    </div>
  );
}
