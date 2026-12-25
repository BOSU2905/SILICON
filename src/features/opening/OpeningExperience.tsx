import { Suspense, lazy, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useOpeningAssetLoader } from '../../hooks/useOpeningAssetLoader';
import {
  OPENING_TIMING,
  ScrollTrigger,
  gsap,
  parseSceneQueryParam,
  useGSAP,
} from '../../motion/gsapSetup';
import type { OpeningSceneId } from '../../types/opening';
import { ChapterTransition } from '../../components/ChapterTransition';
import { ChapterTwoMindsBehind } from '../chapterTwo/ChapterTwoMindsBehind';
import { ChapterThreeDissolveOverlay } from '../chapterThreeDualCircular/ChapterThreeDissolveOverlay';
import { ChapterThreeDualCircular } from '../chapterThreeDualCircular/ChapterThreeDualCircular';
import { ChapterFourTransitionOverlay } from '../chapterFourPrototype/ChapterFourTransitionOverlay';
import { isChapterUnlocked } from '../navigation/chapterProgression';
import {
  resolveChapterAnchorY,
  useChapterProgression,
} from '../navigation/useChapterProgression';
import { ChapterOneEvolutionMontage } from './ChapterOneEvolutionMontage';
import { SceneHero } from './SceneHero';
import { SceneLoading } from './SceneLoading';
import { ScrollProgressLine } from './ScrollProgressLine';
import styles from './OpeningExperience.module.css';

const ChapterFourPrototypeFoundation = lazy(
  () => import('../chapterFourPrototype/ChapterFourPrototypeFoundation'),
);
const ChapterFiveWorldsStage = lazy(
  () => import('../chapterFive3D/ChapterFiveWorldsStage'),
);

export function OpeningExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroThresholdRef = useRef<HTMLDivElement>(null);
  const heroWrapRef = useRef<HTMLDivElement>(null);
  const chapterRevealRef = useRef<HTMLElement>(null);
  const chapterRevealInnerRef = useRef<HTMLDivElement>(null);

  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const postLoadFnRef = useRef<(() => void) | null>(null);
  const mountTimeRef = useRef<number>(0);
  const postLoadStartedRef = useRef<boolean>(false);
  const didRestoreChapterRef = useRef<boolean>(false);

  const progression = useChapterProgression();
  const {
    currentChapter,
    highestUnlockedChapter,
    completedChapters,
    initialTargetChapter,
    currentChapterRef,
    highestUnlockedRef,
    isProgrammaticScrollRef,
    completeChapter,
    setActiveChapter,
    navigateToChapter,
  } = progression;

  const requestedSceneRef = useRef<OpeningSceneId | null>(parseSceneQueryParam());
  const requestedScene = requestedSceneRef.current;

  const isRestoringLaterChapter =
    initialTargetChapter !== 'hero' && requestedScene !== '01';
  const bypassLoader = requestedScene === '04' || isRestoringLaterChapter;

  const [activeScene, setActiveScene] = useState<OpeningSceneId>(() =>
    bypassLoader ? '04' : (requestedSceneRef.current ?? '01'),
  );
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [isCh01TransitionActive, setIsCh01TransitionActive] = useState(false);
  const [isCh03TransitionActive, setIsCh03TransitionActive] = useState(false);
  const [isCh03DissolveActive, setIsCh03DissolveActive] = useState(false);
  const [isCh04TransitionActive, setIsCh04TransitionActive] = useState(false);
  const [isCh04ReadyToReveal, setIsCh04ReadyToReveal] = useState(
    () => initialTargetChapter === 'ch04',
  );
  const [isCh05TransitionActive, setIsCh05TransitionActive] = useState(false);
  const [isCh05Exiting, setIsCh05Exiting] = useState(false);
  const [ch05EntryNonce, setCh05EntryNonce] = useState(0);
  const [ch04EntryMode, setCh04EntryMode] = useState<'standard' | 'fan-portal'>('standard');
  const [ch04PortalNonce, setCh04PortalNonce] = useState(0);
  const ch04SectionRef = useRef<HTMLElement>(null);
  const ch04PrewarmedRef = useRef(false);
  const ch05SectionRef = useRef<HTMLElement>(null);
  const ch05TransitionWrapRef = useRef<HTMLDivElement>(null);
  const ch05PrewarmedRef = useRef(false);

  const isCh01TransitionActiveRef = useRef<boolean>(false);
  const activeSceneRef = useRef<OpeningSceneId>(activeScene);
  activeSceneRef.current = activeScene;

  const updateCh01TransitionBlocking = useCallback((blocking: boolean) => {
    if (isCh01TransitionActiveRef.current === blocking) {
      return;
    }
    isCh01TransitionActiveRef.current = blocking;
    setIsCh01TransitionActive(blocking);
    if (blocking) {
      const activeEl = document.activeElement;
      if (activeEl instanceof HTMLElement && heroWrapRef.current?.contains(activeEl)) {
        activeEl.blur();
      }
    }
  }, []);

  const completeChapterRef = useRef(completeChapter);
  const setActiveChapterRef = useRef(setActiveChapter);
  completeChapterRef.current = completeChapter;
  setActiveChapterRef.current = setActiveChapter;

  const loader = useOpeningAssetLoader({
    reducedMotion: isReducedMotion,
    bypass: bypassLoader,
  });

  // Deterministic pre-paint initial scroll posture for Hero refresh
  useLayoutEffect(() => {
    if (initialTargetChapter === 'hero') {
      window.scrollTo(0, 0);
    }
  }, [initialTargetChapter]);

  // Refresh ScrollTrigger coordinates whenever a newly unlocked downstream chapter mounts
  // (deferred while Chapter 04 portal curtain is animating to prevent mid-curtain layout stalls)
  useEffect(() => {
    if (isCh04TransitionActive) {
      return;
    }
    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [highestUnlockedChapter, isCh04TransitionActive]);

  // Restore scroll deterministically to the saved valid chapter on reload
  useEffect(() => {
    if (initialTargetChapter === 'hero' || didRestoreChapterRef.current) {
      return;
    }

    didRestoreChapterRef.current = true;
    isProgrammaticScrollRef.current = true;

    const performRestore = () => {
      if (currentChapterRef.current !== initialTargetChapter) {
        return;
      }
      ScrollTrigger.refresh();
      const targetY = resolveChapterAnchorY(initialTargetChapter);
      window.scrollTo({ top: targetY, behavior: 'auto' });
    };

    const raf1 = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(performRestore);
    });

    const settleTimer = window.setTimeout(() => {
      if (currentChapterRef.current !== initialTargetChapter) {
        return;
      }
      performRestore();
      window.setTimeout(() => {
        if (currentChapterRef.current === initialTargetChapter) {
          isProgrammaticScrollRef.current = false;
        }
      }, 280);
    }, 520);

    return () => {
      window.cancelAnimationFrame(raf1);
      window.clearTimeout(settleTimer);
    };
  }, [currentChapterRef, initialTargetChapter, isProgrammaticScrollRef]);

  // Recalculate ScrollTrigger coordinates cleanly once custom webfonts settle
  useEffect(() => {
    let active = true;
    if (document.fonts && typeof document.fonts.ready?.then === 'function') {
      document.fonts.ready.then(() => {
        if (!active) {
          return;
        }
        if (
          initialTargetChapter === 'hero' &&
          currentChapterRef.current === 'hero' &&
          window.scrollY < 4
        ) {
          window.scrollTo(0, 0);
        }
        const wasLocked = isProgrammaticScrollRef.current;
        isProgrammaticScrollRef.current = true;
        ScrollTrigger.refresh();
        if (
          initialTargetChapter !== 'hero' &&
          currentChapterRef.current === initialTargetChapter
        ) {
          const targetY = resolveChapterAnchorY(initialTargetChapter);
          const offsetY =
            initialTargetChapter === 'ch03' &&
            ScrollTrigger.getById('ch03c-dual-pin')
              ? targetY + 8
              : targetY;
          window.scrollTo({ top: offsetY, behavior: 'auto' });
        }
        window.requestAnimationFrame(() => {
          isProgrammaticScrollRef.current = wasLocked;
        });
      });
    }
    return () => {
      active = false;
    };
  }, [currentChapterRef, initialTargetChapter, isProgrammaticScrollRef]);

  useGSAP(
    (_context, contextSafe) => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          reduceMotion: '(prefers-reduced-motion: reduce)',
          fullMotion: '(prefers-reduced-motion: no-preference)',
        },
        (conditions) => {
          const prefersReduced = Boolean(conditions.conditions?.reduceMotion);
          setIsReducedMotion(prefersReduced);

          const heroRevealImmediate = () => {
            gsap.set('[data-intro-overlay]', {
              autoAlpha: 0,
              pointerEvents: 'none',
            });
            gsap.set('[data-scene="01"]', { autoAlpha: 0 });
            gsap.set('[data-hero-topbar]', { autoAlpha: 1 });
            gsap.set('[data-hero-title]', {
              clipPath: 'inset(0% 0% 0% 0%)',
              x: 0,
              autoAlpha: 1,
            });
            gsap.set('[data-hero-desc]', {
              clipPath: 'inset(0% 0% 0% 0%)',
              y: 0,
              autoAlpha: 1,
            });
            activeSceneRef.current = '04';
            setActiveScene('04');
            ScrollTrigger.refresh();
          };

          if (prefersReduced || bypassLoader) {
            if (requestedScene === '01' && !isRestoringLaterChapter) {
              gsap.set('[data-intro-overlay]', {
                autoAlpha: 1,
                pointerEvents: 'auto',
              });
              gsap.set('[data-scene="01"]', { autoAlpha: 1 });
              gsap.set('[data-loading-cluster]', { autoAlpha: 1 });
              activeSceneRef.current = '01';
              setActiveScene('01');
            } else {
              heroRevealImmediate();
            }
            return;
          }

          mountTimeRef.current = performance.now();
          postLoadStartedRef.current = false;

          gsap.set('[data-intro-overlay]', {
            autoAlpha: 1,
            pointerEvents: 'auto',
          });
          gsap.set('[data-scene="01"]', { autoAlpha: 1 });
          gsap.set('[data-loading-cluster]', { autoAlpha: 0 });

          gsap.set('[data-hero-topbar]', { autoAlpha: 0 });
          gsap.set('[data-hero-title]', {
            clipPath: 'inset(0% 100% 0% 0%)',
            x: -36,
            autoAlpha: 1,
          });
          gsap.set('[data-hero-desc]', {
            clipPath: 'inset(0% 0% 100% 0%)',
            y: -14,
            autoAlpha: 1,
          });

          const buildLoadingToHero = (includeScene01Dwell: boolean) => {
            const tl = gsap.timeline({
              defaults: { ease: 'power2.out' },
              onComplete: () => {
                activeSceneRef.current = '04';
                setActiveScene('04');
                if (
                  initialTargetChapter === 'hero' &&
                  currentChapterRef.current === 'hero' &&
                  window.scrollY < 4
                ) {
                  window.scrollTo(0, 0);
                }
                ScrollTrigger.refresh();
                const revealSt = ScrollTrigger.getById('hero-to-ch01-reveal');
                if (
                  initialTargetChapter === 'hero' &&
                  window.scrollY < 4 &&
                  revealSt &&
                  revealSt.progress < 0.02
                ) {
                  revealSt.animation?.progress(0);
                  gsap.set('[data-chapter-reveal="ch01"]', { xPercent: 100 });
                }
              },
            });

            if (includeScene01Dwell) {
              tl.addLabel('scene-01', OPENING_TIMING.scene01Start)
                .call(() => {
                  activeSceneRef.current = '01';
                  setActiveScene('01');
                }, undefined, 'scene-01')
                .to(
                  '[data-loading-cluster]',
                  { autoAlpha: 1, duration: 0.28, ease: 'power2.out' },
                  'scene-01+=0.02',
                )
                .to(
                  '[data-scene="01"]',
                  { autoAlpha: 0, duration: 0.28, ease: 'power2.inOut' },
                  'scene-01+=0.42',
                );
            } else {
              tl.to(
                '[data-scene="01"]',
                { autoAlpha: 0, duration: 0.28, ease: 'power2.inOut' },
                0,
              );
            }

            const heroStart = includeScene01Dwell ? OPENING_TIMING.scene04Start : 0.12;

            tl.to(
              '[data-intro-overlay]',
              { autoAlpha: 0, pointerEvents: 'none', duration: 0.42, ease: 'power2.inOut' },
              heroStart,
            )
              .addLabel('scene-04', heroStart)
              .call(() => {
                activeSceneRef.current = '04';
                setActiveScene('04');
              }, undefined, 'scene-04')
              .to(
                '[data-hero-topbar]',
                { autoAlpha: 1, duration: 0.4, ease: 'power2.out' },
                'scene-04+=0.04',
              )
              .fromTo(
                '[data-hero-title]',
                { clipPath: 'inset(0% 100% 0% 0%)', x: -36, autoAlpha: 1 },
                {
                  clipPath: 'inset(0% 0% 0% 0%)',
                  x: 0,
                  autoAlpha: 1,
                  duration: 1.05,
                  ease: 'power3.out',
                },
                'scene-04+=0.08',
              )
              .fromTo(
                '[data-hero-desc]',
                { clipPath: 'inset(0% 0% 100% 0%)', y: -14, autoAlpha: 1 },
                {
                  clipPath: 'inset(0% 0% 0% 0%)',
                  y: 0,
                  autoAlpha: 1,
                  duration: 0.85,
                  ease: 'power2.out',
                },
                'scene-04+=0.42',
              );

            return tl;
          };

          if (requestedScene) {
            const showcaseTl = buildLoadingToHero(true);
            timelineRef.current = showcaseTl;
            showcaseTl.seek(OPENING_TIMING.showcaseSeek[requestedScene]).pause();
            activeSceneRef.current = requestedScene;
            setActiveScene(requestedScene);
          } else {
            gsap.to('[data-loading-cluster]', {
              autoAlpha: 1,
              duration: 0.28,
              ease: 'power2.out',
            });

            const startPostLoad = () => {
              const seqTl = buildLoadingToHero(false);
              timelineRef.current = seqTl;
            };
            postLoadFnRef.current = contextSafe ? contextSafe(startPostLoad) : startPostLoad;
          }

          return () => {
            timelineRef.current = null;
            postLoadFnRef.current = null;
          };
        },
      );

      // Desktop Cinematic Chapter Reveal + Synchronized Hero Living Depth
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const stage = heroThresholdRef.current;
        const revealOverlay = chapterRevealRef.current;
        const revealInner = chapterRevealInnerRef.current;
        if (!stage || !revealOverlay || !revealInner) {
          return;
        }

        const heroTitleDepth = stage.querySelector<HTMLElement>('[data-hero-title-depth]');
        const heroDescDepth = stage.querySelector<HTMLElement>('[data-hero-desc-depth]');
        const heroBackdropDepth = stage.querySelector<HTMLElement>('[data-hero-backdrop-depth]');
        const heroChars = Array.from(stage.querySelectorAll<HTMLElement>('[data-hero-char]'));

        gsap.set(revealOverlay, { xPercent: 100 });
        gsap.set(revealInner, { autoAlpha: 0, y: 18, scale: 0.985 });

        const revealTl = gsap.timeline({
          scrollTrigger: {
            id: 'hero-to-ch01-reveal',
            trigger: stage,
            start: 'top top',
            end: () => `+=${Math.round(window.innerHeight * 1.45)}`,
            pin: true,
            scrub: 0.85,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            refreshPriority: 2,
            onLeave: () => {
              updateCh01TransitionBlocking(false);
            },
            onLeaveBack: () => {
              updateCh01TransitionBlocking(false);
            },
            onUpdate: (self) => {
              // Prevent Hero-to-Ch01 reveal during SceneLoading or initial Hero lock
              if (activeSceneRef.current !== '04' && initialTargetChapter === 'hero') {
                if (window.scrollY > 0) {
                  window.scrollTo(0, 0);
                }
                self.animation?.progress(0);
                gsap.set(revealOverlay, { xPercent: 100 });
                updateCh01TransitionBlocking(false);
                return;
              }

              updateCh01TransitionBlocking(
                self.isActive && self.progress >= 0.04 && self.progress <= 0.98,
              );

              if (isProgrammaticScrollRef.current) {
                return;
              }

              // Unlock Chapter 01 once user intentionally progresses into transition wipe
              if (self.progress >= 0.25 && highestUnlockedRef.current === 'hero') {
                completeChapterRef.current('hero');
              }

              // Wait until Hero trigger is actively intersecting; ignore when scrolled far below
              if (self.isActive && self.progress >= 0.94) {
                setActiveChapterRef.current('ch01');
              } else if (self.isActive && self.progress < 0.5 && currentChapterRef.current === 'ch01') {
                setActiveChapterRef.current('hero', { pushHistory: false });
              }
            },
          },
        });

        if (heroBackdropDepth) {
          revealTl.to(
            heroBackdropDepth,
            { scale: 1.045, y: -18, ease: 'none', duration: 0.58 },
            0,
          );
        }

        if (heroDescDepth) {
          revealTl.to(
            heroDescDepth,
            { y: -38, x: 14, autoAlpha: 0.16, ease: 'none', duration: 0.48 },
            0,
          );
        }

        if (heroTitleDepth) {
          revealTl.to(
            heroTitleDepth,
            {
              y: -22,
              x: -28,
              scale: 0.968,
              rotateX: 4,
              autoAlpha: 0.28,
              transformOrigin: 'left bottom',
              ease: 'none',
              duration: 0.56,
            },
            0,
          );
        }

        if (heroChars.length > 0) {
          revealTl.to(
            heroChars,
            {
              y: (i: number) => -3 - (i % 3) * 4,
              x: (i: number) => (i - 3) * 3.5,
              ease: 'none',
              duration: 0.54,
            },
            0,
          );
        }

        revealTl
          .to(revealOverlay, { xPercent: 0, ease: 'power2.inOut', duration: 0.56 }, 0)
          .to(
            revealInner,
            { autoAlpha: 1, y: 0, scale: 1, ease: 'power2.out', duration: 0.34 },
            0.32,
          )
          .to(
            revealInner,
            { scale: 1.015, ease: 'none', duration: 0.34 },
            0.66,
          );

        if (initialTargetChapter === 'hero' && window.scrollY < 4) {
          revealTl.progress(0);
          gsap.set(revealOverlay, { xPercent: 100 });
        }

        ScrollTrigger.refresh();

        return () => {
          revealTl.scrollTrigger?.kill();
          revealTl.kill();
        };
      });

      // Mobile / reduced-motion subtle depth & unpinned Hero -> Chapter 01 unlock
      mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
        const stage = heroThresholdRef.current;
        if (!stage) {
          return;
        }
        const heroTitleDepth = stage.querySelector<HTMLElement>('[data-hero-title-depth]');
        const heroBackdropDepth = stage.querySelector<HTMLElement>('[data-hero-backdrop-depth]');

        const mobileHeroTl = gsap.timeline({
          scrollTrigger: {
            id: 'hero-mobile-depth',
            trigger: stage,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
            onUpdate: (self) => {
              if (activeSceneRef.current !== '04' || isProgrammaticScrollRef.current) {
                return;
              }
              if (self.progress >= 0.25 && highestUnlockedRef.current === 'hero') {
                completeChapterRef.current('hero');
              }
              if (self.isActive && self.progress >= 0.85) {
                setActiveChapterRef.current('ch01');
              } else if (self.isActive && self.progress < 0.25 && currentChapterRef.current === 'ch01') {
                setActiveChapterRef.current('hero', { pushHistory: false });
              }
            },
          },
        });

        if (heroTitleDepth) {
          mobileHeroTl.to(heroTitleDepth, { y: -14, scale: 0.985, ease: 'none' }, 0);
        }
        if (heroBackdropDepth) {
          mobileHeroTl.to(heroBackdropDepth, { scale: 1.03, y: -10, ease: 'none' }, 0);
        }

        return () => {
          mobileHeroTl.scrollTrigger?.kill();
          mobileHeroTl.kill();
        };
      });

      return () => {
        mm.revert();
      };
    },
    { scope: containerRef },
  );

  // Reduced-motion mobile/desktop unpinned Hero -> Chapter 01 unlock via scroll observer
  useEffect(() => {
    if (!isReducedMotion) {
      return;
    }

    const onScroll = () => {
      if (isProgrammaticScrollRef.current || activeSceneRef.current !== '04') {
        return;
      }
      const thresholdY = Math.min(220, Math.round(window.innerHeight * 0.25));
      if (window.scrollY >= thresholdY && highestUnlockedRef.current === 'hero') {
        completeChapterRef.current('hero');
      }
      if (
        window.scrollY >= window.innerHeight * 0.85 &&
        currentChapterRef.current === 'hero'
      ) {
        setActiveChapterRef.current('ch01');
      } else if (window.scrollY < 40 && currentChapterRef.current === 'ch01') {
        setActiveChapterRef.current('hero', { pushHistory: false });
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, [currentChapterRef, highestUnlockedRef, isProgrammaticScrollRef, isReducedMotion]);

  // Transition directly from Loading -> Hero once critical opening assets settle
  useEffect(() => {
    if (
      bypassLoader ||
      requestedScene ||
      isReducedMotion ||
      !loader.isComplete ||
      postLoadStartedRef.current
    ) {
      return;
    }

    const elapsed = performance.now() - mountTimeRef.current;
    const waitMs = Math.max(100, 440 - elapsed);

    const timer = window.setTimeout(() => {
      if (!postLoadStartedRef.current) {
        postLoadStartedRef.current = true;
        postLoadFnRef.current?.();
      }
    }, waitMs);

    return () => {
      window.clearTimeout(timer);
    };
  }, [bypassLoader, isReducedMotion, loader.isComplete, requestedScene]);

  const ch01Unlocked = isChapterUnlocked('ch01', highestUnlockedChapter);
  const ch02Unlocked = isChapterUnlocked('ch02', highestUnlockedChapter);
  const ch03Unlocked = isChapterUnlocked('ch03', highestUnlockedChapter);
  const ch04Unlocked = isChapterUnlocked('ch04', highestUnlockedChapter);
  const ch05Unlocked = isChapterUnlocked('ch05', highestUnlockedChapter);

  const handleNavigateToChapterFive = useCallback(() => {
    completeChapterRef.current('ch04');
    setCh05EntryNonce((n) => n + 1);
    setIsCh05TransitionActive(true);
  }, []);

  const handleExitChapterFive = useCallback(
    (target: 'ch04' | 'hero') => {
      // Unmount Chapter 05B WebGL cleanly before waking Chapter 04 WebGL
      setIsCh05Exiting(true);
      const behavior: ScrollBehavior = isReducedMotion ? 'auto' : 'smooth';
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          navigateToChapter(target, behavior);
          setIsCh05Exiting(false);
        });
      });
    },
    [isReducedMotion, navigateToChapter],
  );

  const handleLazyChapterMounted = useCallback(
    (chapter: 'ch04' | 'ch05') => {
      if (
        initialTargetChapter !== chapter ||
        currentChapterRef.current !== chapter
      ) {
        return;
      }
      isProgrammaticScrollRef.current = true;
      window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        const targetY = resolveChapterAnchorY(chapter);
        window.scrollTo({ top: targetY, behavior: 'auto' });
        window.setTimeout(() => {
          isProgrammaticScrollRef.current = false;
        }, 220);
      });
    },
    [currentChapterRef, initialTargetChapter, isProgrammaticScrollRef],
  );

  // Idle-prewarm Chapter 04 JS chunk & RTX 4090 GLB strictly after entering Chapter 03
  // so Hero / Chapters 01–02 stay zero-overhead and Portal entry avoids cold decode stalls.
  useEffect(() => {
    if (!ch03Unlocked || currentChapter !== 'ch03' || ch04PrewarmedRef.current) {
      return;
    }
    let cancelled = false;
    const prewarm = () => {
      if (cancelled || ch04PrewarmedRef.current) {
        return;
      }
      ch04PrewarmedRef.current = true;
      void import('../chapterFourPrototype/ChapterFourPrototypeFoundation');
      void import('../chapterFourPrototype/Rtx4090Model').then((m) => m.preloadRtx4090Model());
    };

    if (typeof window !== 'undefined' && typeof window.requestIdleCallback === 'function') {
      const idleId = window.requestIdleCallback(prewarm, { timeout: 650 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(idleId);
      };
    }

    const timerId = window.setTimeout(prewarm, 300);
    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };
  }, [ch03Unlocked, currentChapter]);

  // Idle-prewarm Chapter 05 chunk once visitor reaches Chapter 04
  useEffect(() => {
    if (!ch04Unlocked || currentChapter !== 'ch04' || ch05PrewarmedRef.current) {
      return;
    }
    let cancelled = false;
    const prewarmCh05 = () => {
      if (cancelled || ch05PrewarmedRef.current) {
        return;
      }
      ch05PrewarmedRef.current = true;
      void import('../chapterFive3D/ChapterFiveWorldsStage');
    };
    const timerId = window.setTimeout(prewarmCh05, 450);
    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };
  }, [ch04Unlocked, currentChapter]);

  // Bidirectional Chapter 04 observer: wakes Ch04 when restored or scrolled back from Ch05
  useEffect(() => {
    if (!ch04Unlocked || isCh04TransitionActive || isCh05TransitionActive) {
      return;
    }
    const target = ch04SectionRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
            if (!isCh04ReadyToReveal) {
              setIsCh04ReadyToReveal(true);
            }
            if (currentChapterRef.current !== 'ch04' && !isProgrammaticScrollRef.current) {
              setActiveChapterRef.current('ch04');
            }
          }
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(target);
    return () => {
      observer.disconnect();
    };
  }, [
    ch04Unlocked,
    currentChapterRef,
    isCh04ReadyToReveal,
    isCh04TransitionActive,
    isCh05TransitionActive,
    isProgrammaticScrollRef,
  ]);

  // Chapter 04 -> Chapter 05 shared ChapterTransition wipe orchestration
  useGSAP(
    () => {
      if (!isCh05TransitionActive) {
        return;
      }
      const wrap = ch05TransitionWrapRef.current;
      if (!wrap) {
        navigateToChapter('ch05', 'auto');
        setIsCh05TransitionActive(false);
        return;
      }

      const fadeInDur = isReducedMotion ? 0.14 : 0.42;
      const holdDur = isReducedMotion ? 0.14 : 0.48;
      const fadeOutDur = isReducedMotion ? 0.14 : 0.45;

      const tl = gsap.timeline({
        onComplete: () => {
          setIsCh05TransitionActive(false);
          window.requestAnimationFrame(() => {
            document
              .getElementById('chapter-05-next-frontier')
              ?.focus({ preventScroll: true });
          });
        },
      });

      tl.fromTo(
        wrap,
        { opacity: 0 },
        { opacity: 1, duration: fadeInDur, ease: 'power2.out' },
      )
        .call(() => {
          navigateToChapter('ch05', 'auto');
          window.requestAnimationFrame(() => {
            ScrollTrigger.refresh();
          });
        })
        .to(wrap, { opacity: 1, duration: holdDur })
        .to(wrap, { opacity: 0, duration: fadeOutDur, ease: 'power2.inOut' });

      return () => {
        tl.kill();
      };
    },
    { dependencies: [isCh05TransitionActive, isReducedMotion] },
  );

  return (
    <div
      ref={containerRef}
      className={styles.root}
      data-active-scene={activeScene}
      data-reduced-motion={isReducedMotion ? 'true' : 'false'}
      data-current-chapter={currentChapter}
      data-highest-unlocked={highestUnlockedChapter}
      data-completed-chapters={completedChapters.join(',')}
    >
      <ScrollProgressLine isVisible={activeScene === '04'} />

      <div className={styles.introOverlay} data-intro-overlay>
        <SceneLoading
          progress={loader.progress}
          failedCount={loader.failedCount}
          isComplete={loader.isComplete}
        />
      </div>

      <main className={styles.documentFlow}>
        <div
          ref={heroThresholdRef}
          className={styles.heroThresholdStage}
          data-hero-chapter-stage
        >
          <div
            ref={heroWrapRef}
            style={{ width: '100%', height: '100%' }}
            inert={isCh01TransitionActive}
            aria-hidden={isCh01TransitionActive ? true : undefined}
          >
            <SceneHero reducedMotion={isReducedMotion} />
          </div>

          <ChapterTransition
            ref={chapterRevealRef}
            innerRef={chapterRevealInnerRef}
            chapterLabel="CHAPTER 01"
            title="THE BEGINNING"
            dataAttr="ch01"
            isBlocking={isCh01TransitionActive}
          />
        </div>

        {ch01Unlocked ? (
          <ChapterOneEvolutionMontage
            reducedMotion={isReducedMotion}
            onChapterEnter={() => setActiveChapter('ch01')}
            onChapterComplete={() => completeChapter('ch01')}
          />
        ) : null}

        {ch02Unlocked ? (
          <ChapterTwoMindsBehind
            reducedMotion={isReducedMotion}
            initialCh03Unlocked={ch03Unlocked}
            isTransitioningOut={isCh03TransitionActive || isCh03DissolveActive}
            onChapterEnter={() => setActiveChapter('ch02')}
            onChapterComplete={() => completeChapter('ch02')}
            onNavigateNextChapter={() => {
              completeChapter('ch02');
              setIsCh03TransitionActive(true);
              setIsCh03DissolveActive(true);
            }}
          />
        ) : null}

        {ch03Unlocked ? (
          <ChapterThreeDualCircular
            reducedMotion={isReducedMotion}
            initialNextChapterUnlocked={ch04Unlocked}
            isExternalTransitionBlocking={isCh03DissolveActive || isCh04TransitionActive}
            onNextChapterUnlock={() => completeChapter('ch03')}
            onNavigatePreviousChapter={() =>
              navigateToChapter('ch02', isReducedMotion ? 'auto' : 'smooth')
            }
            onNavigateNextChapter={() => {
              completeChapter('ch03');
              setCh04EntryMode('fan-portal');
              setIsCh04ReadyToReveal(false);
              setCh04PortalNonce((n) => n + 1);
              setIsCh04TransitionActive(true);
            }}
            onChapterEnter={() => setActiveChapter('ch03')}
          />
        ) : null}

        {ch04Unlocked ? (
          <section
            ref={ch04SectionRef}
            id="chapter-04-threshold"
            tabIndex={-1}
            data-chapter="04"
            aria-label="Chapter 04 — The Architecture"
            inert={isCh04TransitionActive || isCh05TransitionActive}
            aria-hidden={isCh04TransitionActive || isCh05TransitionActive ? true : undefined}
            style={{ position: 'relative', width: '100%', minHeight: '100dvh', outline: 'none' }}
          >
            <Suspense
              fallback={
                <div
                  style={{
                    width: '100%',
                    height: '100dvh',
                    display: 'grid',
                    placeItems: 'center',
                    backgroundColor: '#050507',
                    color: '#9ca3af',
                    fontFamily: 'var(--font-tech)',
                    fontSize: '0.76rem',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                  }}
                >
                  INITIALIZING HARDWARE STAGE…
                </div>
              }
            >
              <ChapterFourPrototypeFoundation
                embedded
                entryMode={ch04EntryMode}
                portalEntryNonce={ch04PortalNonce}
                suspendWebGL={currentChapter === 'ch05' && !isCh04TransitionActive}
                activeInFlow={
                  currentChapter !== 'ch05' &&
                  (isCh04ReadyToReveal ||
                    (!isCh04TransitionActive &&
                      (currentChapter === 'ch04' || initialTargetChapter === 'ch04')))
                }
                reducedMotionOverride={isReducedMotion}
                onReadyMount={() => handleLazyChapterMounted('ch04')}
                onNavigatePreviousChapter={() =>
                  navigateToChapter('ch03', isReducedMotion ? 'auto' : 'smooth')
                }
                onNavigateNextChapter={handleNavigateToChapterFive}
              />
            </Suspense>
          </section>
        ) : null}

        {ch05Unlocked ? (
          <section
            ref={ch05SectionRef}
            id="chapter-05-next-frontier"
            tabIndex={-1}
            data-chapter="05"
            aria-label="Chapter 05 — The Next Frontier"
            inert={isCh05TransitionActive}
            aria-hidden={isCh05TransitionActive ? true : undefined}
            style={{ position: 'relative', width: '100%', minHeight: '100dvh', outline: 'none' }}
          >
            <Suspense
              fallback={
                <div
                  style={{
                    width: '100%',
                    height: '100dvh',
                    display: 'grid',
                    placeItems: 'center',
                    backgroundColor: '#050507',
                    color: '#9ca3af',
                    fontFamily: 'var(--font-tech)',
                    fontSize: '0.76rem',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                  }}
                >
                  INITIALIZING COMPUTATIONAL WORLDS…
                </div>
              }
            >
              <ChapterFiveWorldsStage
                embedded
                entryNonce={ch05EntryNonce}
                suspendWebGL={
                  currentChapter !== 'ch05' ||
                  isCh05TransitionActive ||
                  isCh05Exiting
                }
                reducedMotionOverride={isReducedMotion}
                onReadyMount={() => handleLazyChapterMounted('ch05')}
                onChapterEnter={() => setActiveChapter('ch05')}
                onNavigatePreviousChapter={() => handleExitChapterFive('ch04')}
                onReturnToOpening={() => handleExitChapterFive('hero')}
              />
            </Suspense>
          </section>
        ) : null}
      </main>

      {isCh05TransitionActive ? (
        <div
          ref={ch05TransitionWrapRef}
          className={styles.ch05TransitionOverlay}
          role="status"
          aria-live="polite"
          aria-label="Entering Chapter 05 — The Next Frontier"
          data-ch05-transition-overlay
        >
          <ChapterTransition
            chapterLabel="CHAPTER 05"
            title="THE NEXT FRONTIER"
            dataAttr="ch05"
            isBlocking
          />
        </div>
      ) : null}

      <ChapterThreeDissolveOverlay
        active={isCh03DissolveActive}
        reducedMotion={isReducedMotion}
        onBackdropCovered={() => {
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              ScrollTrigger.refresh();
              navigateToChapter('ch03', 'auto');
            });
          });
        }}
        onComplete={() => {
          setIsCh03DissolveActive(false);
          setIsCh03TransitionActive(false);
          setActiveChapter('ch03');
          requestAnimationFrame(() => {
            document
              .getElementById('chapter-03-evolution')
              ?.focus({ preventScroll: true });
          });
        }}
      />

      <ChapterFourTransitionOverlay
        active={isCh04TransitionActive}
        reducedMotion={isReducedMotion}
        onBackdropCovered={() => {
          requestAnimationFrame(() => {
            navigateToChapter('ch04', 'auto');
          });
        }}
        onPortalRevealStart={() => {
          setIsCh04ReadyToReveal(true);
        }}
        onComplete={() => {
          setIsCh04TransitionActive(false);
          setIsCh04ReadyToReveal(true);
          setActiveChapter('ch04');
          requestAnimationFrame(() => {
            document
              .getElementById('chapter-04-threshold')
              ?.focus({ preventScroll: true });
          });
        }}
      />
    </div>
  );
}
