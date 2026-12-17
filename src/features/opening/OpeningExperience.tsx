import { useCallback, useEffect, useRef, useState } from 'react';
import { MONTAGE_PLATES } from '../../data/openingData';
import { useOpeningAssetLoader } from '../../hooks/useOpeningAssetLoader';
import {
  OPENING_TIMING,
  ScrollTrigger,
  gsap,
  parseSceneQueryParam,
  useGSAP,
} from '../../motion/gsapSetup';
import type { OpeningSceneId } from '../../types/opening';
import { ChapterOneEvolutionMontage } from './ChapterOneEvolutionMontage';
import { SceneHero } from './SceneHero';
import { SceneLoading } from './SceneLoading';
import { SceneMontage } from './SceneMontage';
import { SceneTunnel } from './SceneTunnel';
import { ScrollProgressLine } from './ScrollProgressLine';
import styles from './OpeningExperience.module.css';

export function OpeningExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroThresholdRef = useRef<HTMLDivElement>(null);
  const chapterRevealRef = useRef<HTMLElement>(null);
  const chapterRevealInnerRef = useRef<HTMLDivElement>(null);

  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const postLoadFnRef = useRef<(() => void) | null>(null);
  const skipFnRef = useRef<(() => void) | null>(null);
  const mountTimeRef = useRef<number>(0);
  const postLoadStartedRef = useRef<boolean>(false);
  const skippedRef = useRef<boolean>(false);

  const requestedSceneRef = useRef<OpeningSceneId | null>(parseSceneQueryParam());

  const [activeScene, setActiveScene] = useState<OpeningSceneId>(
    () => requestedSceneRef.current ?? '01',
  );
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  const requestedScene = requestedSceneRef.current;
  const bypassLoader =
    requestedScene === '02' ||
    requestedScene === '03' ||
    requestedScene === '04';

  const loader = useOpeningAssetLoader({
    reducedMotion: isReducedMotion,
    bypass: bypassLoader,
  });

  // Recalculate ScrollTrigger coordinates cleanly once custom webfonts settle
  useEffect(() => {
    let active = true;
    if (document.fonts && typeof document.fonts.ready?.then === 'function') {
      document.fonts.ready.then(() => {
        if (active) {
          ScrollTrigger.refresh();
        }
      });
    }
    return () => {
      active = false;
    };
  }, []);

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
            setActiveScene('04');
            ScrollTrigger.refresh();
          };

          if (prefersReduced) {
            if (requestedScene && requestedScene !== '04') {
              gsap.set('[data-intro-overlay]', {
                autoAlpha: 1,
                pointerEvents: 'auto',
              });
              gsap.set('[data-scene="01"], [data-scene="02"], [data-scene="03"]', {
                autoAlpha: 0,
              });
              gsap.set(`[data-scene="${requestedScene}"]`, { autoAlpha: 1 });
              if (requestedScene === '01') {
                gsap.set('[data-loading-cluster]', { autoAlpha: 1 });
              } else if (requestedScene === '02') {
                gsap.set('[data-tunnel-frame]', { autoAlpha: 0.45, scale: 1, z: 0 });
                gsap.set('[data-tunnel-crosshair], [data-tunnel-caption]', { autoAlpha: 1 });
              } else if (requestedScene === '03') {
                gsap.set('[data-montage-plate]', { autoAlpha: 0 });
                gsap.set('[data-montage-plate="0"]', { autoAlpha: 1 });
                gsap.set('[data-montage-visual="0"]', { scale: 1 });
                gsap.set('[data-montage-caption="0"]', { autoAlpha: 1, x: 0 });
              }
              setActiveScene(requestedScene);
            } else {
              heroRevealImmediate();
            }
            return;
          }

          mountTimeRef.current = performance.now();
          postLoadStartedRef.current = false;
          skippedRef.current = false;

          gsap.set('[data-intro-overlay]', {
            autoAlpha: 1,
            pointerEvents: 'auto',
          });
          gsap.set('[data-scene="01"]', { autoAlpha: 1 });
          gsap.set('[data-scene="02"], [data-scene="03"]', { autoAlpha: 0 });
          gsap.set('[data-loading-cluster]', { autoAlpha: 0 });

          const frameCount = 7;
          for (let i = 0; i < frameCount; i += 1) {
            gsap.set(`[data-tunnel-frame="${i}"]`, {
              z: -160 - i * 185,
              scale: 0.78 - i * 0.08,
              autoAlpha: Math.max(0.2, 0.88 - i * 0.09),
            });
          }
          gsap.set('[data-tunnel-crosshair], [data-tunnel-caption]', { autoAlpha: 0 });

          MONTAGE_PLATES.forEach((_, index) => {
            gsap.set(`[data-montage-plate="${index}"]`, { autoAlpha: 0 });
            gsap.set(`[data-montage-visual="${index}"]`, { scale: 1.05 });
            gsap.set(`[data-montage-caption="${index}"]`, { autoAlpha: 0, x: -16 });
          });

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

          const buildOpeningSequence = (includeScene01Dwell: boolean) => {
            const tl = gsap.timeline({
              defaults: { ease: 'power2.out' },
              onComplete: () => {
                setActiveScene('04');
                ScrollTrigger.refresh();
              },
            });

            if (includeScene01Dwell) {
              tl.addLabel('scene-01', OPENING_TIMING.scene01Start)
                .call(() => setActiveScene('01'), undefined, 'scene-01')
                .to(
                  '[data-loading-cluster]',
                  { autoAlpha: 1, duration: 0.3, ease: 'power2.out' },
                  'scene-01+=0.04',
                )
                .to(
                  '[data-scene="01"]',
                  { autoAlpha: 0, duration: 0.28, ease: 'power2.inOut' },
                  'scene-01+=0.98',
                );
            } else {
              tl.to(
                '[data-scene="01"]',
                { autoAlpha: 0, duration: 0.28, ease: 'power2.inOut' },
                0,
              );
            }

            const base02 = includeScene01Dwell ? OPENING_TIMING.scene02Start : 0.26;
            const base03 = includeScene01Dwell ? OPENING_TIMING.scene03Start : base02 + 2.25;
            const base04 = includeScene01Dwell ? OPENING_TIMING.scene04Start : base03 + 3.25;

            // Scene 02 — Expanding Architectural Frame / 3D Tunnel
            tl.addLabel('scene-02', base02)
              .call(() => setActiveScene('02'), undefined, 'scene-02')
              .to('[data-scene="02"]', { autoAlpha: 1, duration: 0.22 }, 'scene-02')
              .to(
                '[data-tunnel-crosshair], [data-tunnel-caption]',
                { autoAlpha: 1, duration: 0.3 },
                'scene-02+=0.1',
              );

            for (let i = 0; i < frameCount; i += 1) {
              const delay = 0.08 + i * 0.1;
              tl.to(
                `[data-tunnel-frame="${i}"]`,
                {
                  z: 480 + i * 95,
                  scale: 1.55 + i * 0.18,
                  duration: 1.55,
                  ease: 'power2.in',
                },
                `scene-02+=${delay}`,
              ).to(
                `[data-tunnel-frame="${i}"]`,
                { autoAlpha: 0, duration: 0.35, ease: 'power1.in' },
                `scene-02+=${delay + 1.15}`,
              );
            }

            tl.to('[data-scene="02"]', { autoAlpha: 0, duration: 0.26 }, 'scene-02+=2.0');

            // Scene 03 — Cinematic Montage
            tl.addLabel('scene-03', base03)
              .call(() => setActiveScene('03'), undefined, 'scene-03')
              .to('[data-scene="03"]', { autoAlpha: 1, duration: 0.2 }, 'scene-03');

            const plateWindow = 0.72;
            MONTAGE_PLATES.forEach((_, index) => {
              const start = base03 + 0.08 + index * plateWindow;
              tl.to(`[data-montage-plate="${index}"]`, { autoAlpha: 1, duration: 0.2 }, start)
                .to(
                  `[data-montage-visual="${index}"]`,
                  { scale: 1, duration: 0.68, ease: 'power1.out' },
                  start,
                )
                .to(
                  `[data-montage-caption="${index}"]`,
                  { autoAlpha: 1, x: 0, duration: 0.24, ease: 'power2.out' },
                  start + 0.06,
                );

              if (index < MONTAGE_PLATES.length - 1) {
                tl.to(
                  `[data-montage-plate="${index}"]`,
                  { autoAlpha: 0, duration: 0.18 },
                  start + plateWindow - 0.08,
                );
              }
            });

            tl.to(
              '[data-intro-overlay]',
              { autoAlpha: 0, pointerEvents: 'none', duration: 0.36, ease: 'power2.inOut' },
              base04 - 0.36,
            );

            // Scene 04 — Hero
            tl.addLabel('scene-04', base04)
              .call(() => setActiveScene('04'), undefined, 'scene-04')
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
            const showcaseTl = buildOpeningSequence(true);
            timelineRef.current = showcaseTl;
            showcaseTl.seek(OPENING_TIMING.showcaseSeek[requestedScene]).pause();
            setActiveScene(requestedScene);
          } else {
            // Live asset-aware gating: reveal Scene 01 progress cluster and wait for loader completion
            gsap.to('[data-loading-cluster]', {
              autoAlpha: 1,
              duration: 0.28,
              ease: 'power2.out',
            });

            const startPostLoad = () => {
              if (skippedRef.current) {
                return;
              }
              const seqTl = buildOpeningSequence(false);
              timelineRef.current = seqTl;
            };
            postLoadFnRef.current = contextSafe ? contextSafe(startPostLoad) : startPostLoad;
          }

          const handleSkipSafe = () => {
            skippedRef.current = true;
            timelineRef.current?.kill();
            heroRevealImmediate();
          };
          skipFnRef.current = contextSafe ? contextSafe(handleSkipSafe) : handleSkipSafe;

          return () => {
            timelineRef.current = null;
            postLoadFnRef.current = null;
            skipFnRef.current = null;
          };
        },
      );

      // Desktop Cinematic Chapter Reveal (Hero -> Chapter 01 dark wipe from right to left)
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const stage = heroThresholdRef.current;
        const revealOverlay = chapterRevealRef.current;
        const revealInner = chapterRevealInnerRef.current;
        if (!stage || !revealOverlay || !revealInner) {
          return;
        }

        gsap.set(revealOverlay, { xPercent: 100 });
        gsap.set(revealInner, { autoAlpha: 0, y: 18, scale: 0.985 });

        const revealTl = gsap.timeline({
          scrollTrigger: {
            id: 'hero-to-ch01-reveal',
            trigger: stage,
            start: 'top top',
            end: () => `+=${Math.round(window.innerHeight * 1.45)}`,
            pin: true,
            scrub: 1.15,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            refreshPriority: 2,
          },
        });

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

        ScrollTrigger.refresh();
      });

      return () => {
        mm.revert();
      };
    },
    { scope: containerRef },
  );

  // Trigger Scene 01 exit -> Scene 02 once critical opening assets reach 100%
  useEffect(() => {
    if (
      requestedScene ||
      isReducedMotion ||
      !loader.isComplete ||
      postLoadStartedRef.current ||
      skippedRef.current
    ) {
      return;
    }

    const elapsed = performance.now() - mountTimeRef.current;
    const waitMs = Math.max(100, 440 - elapsed);

    const timer = window.setTimeout(() => {
      if (!postLoadStartedRef.current && !skippedRef.current) {
        postLoadStartedRef.current = true;
        postLoadFnRef.current?.();
      }
    }, waitMs);

    return () => {
      window.clearTimeout(timer);
    };
  }, [isReducedMotion, loader.isComplete, requestedScene]);

  const handleSkipIntro = useCallback(() => {
    skippedRef.current = true;
    if (skipFnRef.current) {
      skipFnRef.current();
    } else {
      setActiveScene('04');
    }
  }, []);

  useEffect(() => {
    if (activeScene === '04') {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleSkipIntro();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeScene, handleSkipIntro]);

  return (
    <div
      ref={containerRef}
      className={styles.root}
      data-active-scene={activeScene}
      data-reduced-motion={isReducedMotion ? 'true' : 'false'}
    >
      <ScrollProgressLine isVisible={activeScene === '04'} />

      <div className={styles.introOverlay} data-intro-overlay>
        <SceneLoading
          progress={loader.progress}
          failedCount={loader.failedCount}
          isComplete={loader.isComplete}
        />
        <SceneTunnel />
        <SceneMontage />

        {activeScene !== '04' ? (
          <button
            type="button"
            className={styles.skipButton}
            onClick={handleSkipIntro}
            aria-label="Skip opening sequence"
          >
            Skip Intro
          </button>
        ) : null}
      </div>

      <main className={styles.documentFlow}>
        <div
          ref={heroThresholdRef}
          className={styles.heroThresholdStage}
          data-hero-chapter-stage
        >
          <SceneHero reducedMotion={isReducedMotion} />

          <aside
            ref={chapterRevealRef}
            className={styles.chapterReveal}
            data-chapter-reveal
            aria-label="Chapter 01 — The Beginning"
          >
            <div
              ref={chapterRevealInnerRef}
              className={styles.chapterRevealInner}
              data-chapter-reveal-inner
            >
              <p className={styles.chapterRevealLabel} data-chapter-reveal-label>
                CHAPTER 01
              </p>
              <h2 className={styles.chapterRevealTitle} data-chapter-reveal-title>
                THE BEGINNING
              </h2>
            </div>
          </aside>
        </div>

        <ChapterOneEvolutionMontage reducedMotion={isReducedMotion} />
      </main>
    </div>
  );
}
