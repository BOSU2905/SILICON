import { useCallback, useEffect, useRef, useState } from 'react';
import { ChapterTransition } from '../../components/ChapterTransition';
import { OptimizedVideoBackdrop } from '../../components/OptimizedVideoBackdrop';
import { EVOLUTION_ACTS, GPU_APPLICATION_BEATS } from '../../data/openingData';
import { ScrollTrigger, gsap, useGSAP } from '../../motion/gsapSetup';
import type {
  EvolutionActId,
  GpuApplicationBeat,
  GpuApplicationDomainId,
} from '../../types/opening';
import {
  ApplicationMediaModal,
  type ModalOriginCapture,
} from './ApplicationMediaModal';
import { ComputationalPulse } from './ComputationalPulse';
import styles from './ChapterOneEvolutionMontage.module.css';

interface ChapterOneEvolutionMontageProps {
  readonly reducedMotion: boolean;
  readonly onChapterEnter?: () => void;
  readonly onChapterComplete?: () => void;
}

function renderEraBackdropSvg(actId: 'act-01' | 'act-02' | 'act-03') {
  if (actId === 'act-01') {
    return (
      <svg
        className={styles.svgArt}
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="1920" height="1080" fill="#07080A" />
        <g stroke="rgba(212, 215, 221, 0.14)" strokeWidth="1" fill="none">
          <rect x="260" y="130" width="1400" height="720" rx="28" />
          <line x1="260" y1="490" x2="1660" y2="490" />
          <line x1="960" y1="130" x2="960" y2="850" />
          <circle cx="960" cy="490" r="240" opacity="0.45" />
          <circle cx="960" cy="490" r="140" opacity="0.35" />
        </g>
        <g stroke="#C6CCD4" strokeWidth="1.8" fill="none" opacity="0.72">
          <polyline points="290,520 510,520 570,340 650,610 730,275 830,490 1040,490 1120,315 1230,540 1350,410 1630,410" />
          <polygon points="1180,220 1440,340 1390,620 1130,500" opacity="0.45" />
          <line x1="1180" y1="220" x2="1390" y2="620" opacity="0.35" />
        </g>
      </svg>
    );
  }

  if (actId === 'act-02') {
    return (
      <svg
        className={styles.svgArt}
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="early3dSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0E1318" />
            <stop offset="52%" stopColor="#1D2B36" />
            <stop offset="100%" stopColor="#0B0D11" />
          </linearGradient>
        </defs>
        <rect width="1920" height="1080" fill="url(#early3dSky)" />
        <g stroke="#5F7280" strokeWidth="1.2" fill="none">
          <line x1="0" y1="530" x2="1920" y2="530" stroke="#8596A3" />
          {Array.from({ length: 16 }, (_, idx) => {
            const xTop = 480 + idx * 64;
            const xBot = -120 + idx * 144;
            return <line key={idx} x1={xTop} y1="530" x2={xBot} y2="1060" opacity="0.52" />;
          })}
          {[565, 620, 700, 810, 950].map((y) => (
            <line key={y} x1="0" y1={y} x2="1920" y2={y} opacity="0.48" />
          ))}
        </g>
        <g stroke="#A8B3BC" strokeWidth="1.2">
          <polygon points="960,160 1240,470 960,530" fill="#2A3E4C" />
          <polygon points="960,160 680,470 960,530" fill="#465864" />
          <polygon points="1340,260 1560,480 1320,530" fill="#5D5142" opacity="0.82" />
          <polygon points="1340,260 1190,480 1320,530" fill="#3B3630" opacity="0.82" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      className={styles.svgArt}
      viewBox="0 0 1920 1080"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="modernStage" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#090B0F" />
          <stop offset="55%" stopColor="#121923" />
          <stop offset="100%" stopColor="#0A0B0E" />
        </linearGradient>
        <linearGradient id="rayLight" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(220, 198, 168, 0.34)" />
          <stop offset="60%" stopColor="rgba(128, 168, 206, 0.14)" />
          <stop offset="100%" stopColor="rgba(12, 16, 24, 0)" />
        </linearGradient>
        <linearGradient id="glassPillar" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#263445" />
          <stop offset="48%" stopColor="#4F667E" />
          <stop offset="100%" stopColor="#161D26" />
        </linearGradient>
      </defs>
      <rect width="1920" height="1080" fill="url(#modernStage)" />
      <polygon points="560,0 1340,0 1780,760 880,760" fill="url(#rayLight)" />
      <rect x="0" y="690" width="1920" height="390" fill="#080A0D" />
      <line x1="0" y1="690" x2="1920" y2="690" stroke="rgba(229, 231, 235, 0.25)" strokeWidth="1" />
      <rect x="860" y="180" width="210" height="510" fill="url(#glassPillar)" stroke="rgba(236, 239, 244, 0.55)" strokeWidth="1.2" />
      <rect x="1120" y="270" width="170" height="420" fill="#1C2632" stroke="rgba(218, 189, 152, 0.5)" strokeWidth="1" />
      <rect x="860" y="692" width="210" height="280" fill="url(#glassPillar)" opacity="0.22" />
      <rect x="1120" y="692" width="170" height="230" fill="#1C2632" opacity="0.2" />
    </svg>
  );
}

function renderDomainBeatSvg(domainId: GpuApplicationDomainId) {
  switch (domainId) {
    case 'gaming':
      return (
        <svg className={styles.svgArt} viewBox="0 0 800 1080" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <radialGradient id="domGaming" cx="50%" cy="38%" r="58%">
              <stop offset="0%" stopColor="rgba(216, 178, 134, 0.28)" />
              <stop offset="100%" stopColor="#090B0F" />
            </radialGradient>
          </defs>
          <rect width="800" height="1080" fill="url(#domGaming)" />
          <g stroke="rgba(229, 231, 235, 0.48)" strokeWidth="1.2" fill="none">
            <polygon points="400,200 600,420 400,640 200,420" />
            <polygon points="400,275 525,420 400,565 275,420" opacity="0.65" />
            <line x1="200" y1="420" x2="600" y2="420" opacity="0.35" />
          </g>
        </svg>
      );

    case 'film-vfx':
      return (
        <svg className={styles.svgArt} viewBox="0 0 800 1080" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="domVfx" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1B2330" />
              <stop offset="100%" stopColor="#090A0D" />
            </linearGradient>
          </defs>
          <rect width="800" height="1080" fill="url(#domVfx)" />
          <g stroke="rgba(229, 231, 235, 0.46)" strokeWidth="1.2" fill="none">
            <rect x="110" y="290" width="580" height="270" />
            <line x1="110" y1="336" x2="690" y2="336" opacity="0.4" />
            <line x1="110" y1="514" x2="690" y2="514" opacity="0.4" />
            <circle cx="400" cy="425" r="78" stroke="rgba(218, 198, 172, 0.55)" />
          </g>
        </svg>
      );

    case 'engineering-sim':
      return (
        <svg className={styles.svgArt} viewBox="0 0 800 1080" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="800" height="1080" fill="#0B0E13" />
          <g stroke="rgba(162, 190, 214, 0.45)" strokeWidth="1.3" fill="none">
            {Array.from({ length: 9 }, (_, i) => {
              const y = 240 + i * 38;
              return (
                <path
                  key={y}
                  d={`M 40 ${y} C 240 ${y - 75}, 520 ${y + 75}, 760 ${y - 12}`}
                  opacity={0.28 + (i % 3) * 0.22}
                />
              );
            })}
          </g>
        </svg>
      );

    case 'artificial-intelligence':
      return (
        <svg className={styles.svgArt} viewBox="0 0 800 1080" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="800" height="1080" fill="#0A0C10" />
          <g stroke="rgba(229, 231, 235, 0.34)" fill="rgba(212, 215, 221, 0.08)">
            {Array.from({ length: 6 }, (_, r) =>
              Array.from({ length: 6 }, (__, c) => {
                const highlight = (r + c) % 4 === 0;
                return (
                  <rect
                    key={`${r}-${c}`}
                    x={168 + c * 82}
                    y={220 + r * 72}
                    width="60"
                    height="50"
                    fill={highlight ? 'rgba(182, 206, 232, 0.2)' : 'rgba(255,255,255,0.03)'}
                  />
                );
              }),
            )}
          </g>
        </svg>
      );

    case 'scientific-computing':
      return (
        <svg className={styles.svgArt} viewBox="0 0 800 1080" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="800" height="1080" fill="#090C11" />
          <g stroke="rgba(220, 226, 234, 0.4)" strokeWidth="1.15" fill="none">
            {[70, 120, 175, 235].map((r, i) => (
              <ellipse
                key={r}
                cx="400"
                cy="420"
                rx={r * 1.15}
                ry={r * 0.62}
                transform={`rotate(${-18 + i * 14} 400 420)`}
              />
            ))}
          </g>
        </svg>
      );
  }
}

export function ChapterOneEvolutionMontage({
  reducedMotion,
  onChapterEnter,
  onChapterComplete,
}: ChapterOneEvolutionMontageProps) {
  const scopeRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const entryRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const scanlinesRef = useRef<HTMLDivElement>(null);
  const grainRef = useRef<HTMLDivElement>(null);
  const exposureRef = useRef<HTMLDivElement>(null);
  const ch02RevealRef = useRef<HTMLElement>(null);
  const ch02RevealInnerRef = useRef<HTMLDivElement>(null);
  const todayPulseProgressRef = useRef<number>(0);
  const lastActRef = useRef<EvolutionActId>('act-01');
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const completedCh01Ref = useRef<boolean>(false);
  const onChapterEnterRef = useRef(onChapterEnter);
  const onChapterCompleteRef = useRef(onChapterComplete);
  onChapterEnterRef.current = onChapterEnter;
  onChapterCompleteRef.current = onChapterComplete;

  const [activeAct, setActiveAct] = useState<EvolutionActId>('act-01');
  const [shouldLoadVideos, setShouldLoadVideos] = useState(false);
  const [isCh02TransitionActive, setIsCh02TransitionActive] = useState(false);
  const isCh02TransitionActiveRef = useRef(false);
  const [activeViewerBeat, setActiveViewerBeat] =
    useState<GpuApplicationBeat | null>(null);
  const [modalOrigin, setModalOrigin] = useState<ModalOriginCapture | null>(null);

  const updateCh02TransitionBlocking = useCallback((blocking: boolean) => {
    if (isCh02TransitionActiveRef.current === blocking) {
      return;
    }
    isCh02TransitionActiveRef.current = blocking;
    setIsCh02TransitionActive(blocking);
    if (blocking) {
      setActiveViewerBeat(null);
      setModalOrigin(null);
      const activeEl = document.activeElement;
      if (activeEl instanceof HTMLElement && entryRef.current?.contains(activeEl)) {
        activeEl.blur();
      }
    }
  }, []);

  const handleOpenViewer = useCallback(
    (beat: GpuApplicationBeat, trigger: HTMLButtonElement) => {
      if (isCh02TransitionActiveRef.current) {
        return;
      }
      lastTriggerRef.current = trigger;
      const panelEl = trigger.closest<HTMLElement>('[data-gpu-domain]');
      const initialRect = panelEl?.getBoundingClientRect() ?? trigger.getBoundingClientRect();
      const sourceVideo = panelEl?.querySelector<HTMLVideoElement>('[data-chapter-video]');
      const initialTime =
        sourceVideo && sourceVideo.readyState >= 2 && Number.isFinite(sourceVideo.currentTime)
          ? sourceVideo.currentTime
          : 0;

      setModalOrigin({
        panelEl,
        initialRect,
        initialTime,
      });
      setActiveViewerBeat(beat);
    },
    [],
  );

  const handleCloseViewer = useCallback(() => {
    setActiveViewerBeat(null);
    setModalOrigin(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus({ preventScroll: true });
    });
  }, []);

  // Strict zero-preload boundary: defer Chapter 01 media while Hero is at scrollY=0 (before pin spacers mount)
  useEffect(() => {
    const checkProximity = () => {
      if (shouldLoadVideos) {
        return;
      }
      const section = sectionRef.current;
      if (!section) {
        return;
      }
      const rect = section.getBoundingClientRect();
      const scrolledDown = window.scrollY > 40;
      if (
        (scrolledDown && rect.top < window.innerHeight + 220) ||
        rect.top < window.innerHeight * 0.85
      ) {
        setShouldLoadVideos(true);
      }
    };

    const rafCheck = window.requestAnimationFrame(checkProximity);
    window.addEventListener('scroll', checkProximity, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafCheck);
      window.removeEventListener('scroll', checkProximity);
    };
  }, [shouldLoadVideos]);

  // Mobile / reduced-motion progression observer for unpinned Chapter 01
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const act04El = section.querySelector<HTMLElement>('[data-evolution-act="act-04"]');

    const entryObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const r = entry.boundingClientRect;
          if (
            entry.isIntersecting &&
            r.top < window.innerHeight * 0.65 &&
            r.bottom > 120
          ) {
            onChapterEnterRef.current?.();
          }
        }
      },
      { threshold: 0.15 },
    );
    entryObserver.observe(section);

    let completeObserver: IntersectionObserver | null = null;
    if (act04El) {
      completeObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting && !completedCh01Ref.current) {
              completedCh01Ref.current = true;
              onChapterCompleteRef.current?.();
            }
          }
        },
        { threshold: 0.15 },
      );
      completeObserver.observe(act04El);
    }

    return () => {
      entryObserver.disconnect();
      completeObserver?.disconnect();
    };
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
        () => {
          const section = sectionRef.current;
          const entry = entryRef.current;
          const track = trackRef.current;
          const scanlines = scanlinesRef.current;
          const grain = grainRef.current;
          const exposure = exposureRef.current;
          if (!section || !entry || !track || !scanlines || !grain || !exposure) {
            return;
          }

          const getHorizontalDistance = () =>
            Math.max(0, track.scrollWidth - window.innerWidth);
          const getChapterTwoRevealDistance = () =>
            Math.round(window.innerHeight * 1.45);
          const getTotalPinDistance = () =>
            Math.max(getHorizontalDistance(), window.innerHeight * 0.85) +
            getChapterTwoRevealDistance();

          const ch02Reveal = ch02RevealRef.current;
          const ch02RevealInner = ch02RevealInnerRef.current;
          const horDist = Math.max(getHorizontalDistance(), window.innerHeight * 0.85);
          const revDist = getChapterTwoRevealDistance();
          const totalDist = Math.max(1, horDist + revDist);
          const horFrac = horDist / totalDist;
          const revDur = 1 - horFrac;

          // Single-controller owner 1 (Approach A preserved): soft right-entry glide
          gsap.fromTo(
            entry,
            { x: () => Math.round(window.innerWidth * 0.08) },
            {
              x: 0,
              ease: 'none',
              scrollTrigger: {
                id: 'ch01-horizontal-entry',
                trigger: section,
                start: 'top bottom',
                end: 'top top',
                scrub: 0.85,
                invalidateOnRefresh: true,
              },
            },
          );

          // Deterministic fidelity start values (autoAlpha disables layers past Act 02 cleanly)
          gsap.set(exposure, { autoAlpha: 0.48 });
          gsap.set(scanlines, { autoAlpha: 0.36 });
          gsap.set(grain, { autoAlpha: 0.14 });

          if (ch02Reveal && ch02RevealInner) {
            gsap.set(ch02Reveal, { xPercent: 100 });
            gsap.set(ch02RevealInner, { autoAlpha: 0, y: 18, scale: 0.985 });
          }

          // Single-controller owner 2: horizontal montage scrub + unified Chapter 02 wipe curtain
          const pinTl = gsap.timeline({
            scrollTrigger: {
              id: 'ch01-horizontal-pin',
              trigger: section,
              start: 'top top',
              end: () => `+=${getTotalPinDistance()}`,
              pin: true,
              scrub: 0.85,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              refreshPriority: 1,
              onEnter: () => {
                onChapterEnterRef.current?.();
              },
              onEnterBack: () => {
                onChapterEnterRef.current?.();
              },
              onLeave: () => {
                updateCh02TransitionBlocking(false);
              },
              onLeaveBack: () => {
                updateCh02TransitionBlocking(false);
              },
              onUpdate: (self) => {
                const pTrack = Math.min(1, self.progress / Math.max(0.01, horFrac));
                updateCh02TransitionBlocking(
                  self.isActive && self.progress >= Math.max(0, horFrac - 0.015),
                );
                let nextAct: EvolutionActId = 'act-01';
                if (pTrack < 0.21) {
                  nextAct = 'act-01';
                } else if (pTrack < 0.45) {
                  nextAct = 'act-02';
                } else if (pTrack < 0.7) {
                  nextAct = 'act-03';
                } else {
                  nextAct = 'act-04';
                }
                if (nextAct !== lastActRef.current) {
                  lastActRef.current = nextAct;
                  setActiveAct(nextAct);
                }
                if (pTrack >= 0.85 && !completedCh01Ref.current) {
                  completedCh01Ref.current = true;
                  onChapterCompleteRef.current?.();
                }
              },
            },
          });

          pinTl.to(
            track,
            { x: () => -getHorizontalDistance(), ease: 'none', duration: horFrac },
            0,
          );

          pinTl
            .to(exposure, { autoAlpha: 0.2, ease: 'none', duration: horFrac * 0.24 }, horFrac * 0.14)
            .to(exposure, { autoAlpha: 0, ease: 'none', duration: horFrac * 0.18 }, horFrac * 0.38)
            .to(scanlines, { autoAlpha: 0.08, ease: 'none', duration: horFrac * 0.22 }, horFrac * 0.18)
            .to(scanlines, { autoAlpha: 0, ease: 'none', duration: horFrac * 0.14 }, horFrac * 0.4)
            .to(grain, { autoAlpha: 0.045, ease: 'none', duration: horFrac * 0.22 }, horFrac * 0.18)
            .to(grain, { autoAlpha: 0, ease: 'none', duration: horFrac * 0.14 }, horFrac * 0.4);

          if (ch02Reveal && ch02RevealInner) {
            pinTl
              .to(
                ch02Reveal,
                { xPercent: 0, ease: 'power2.inOut', duration: revDur * 0.56 },
                horFrac,
              )
              .to(
                ch02RevealInner,
                { autoAlpha: 1, y: 0, scale: 1, ease: 'power2.out', duration: revDur * 0.34 },
                horFrac + revDur * 0.32,
              )
              .to(
                ch02RevealInner,
                { scale: 1.015, ease: 'none', duration: revDur * 0.34 },
                horFrac + revDur * 0.66,
              );
          }

          // Restrained panel depth: parallax, subtle scale, monochrome sheen, foreground separation
          const panels = Array.from(
            section.querySelectorAll<HTMLElement>('[data-chapter-panel]'),
          );

          panels.forEach((panel, idx) => {
            const mediaInner = panel.querySelector<HTMLElement>('[data-panel-media]');
            const lightSweep = panel.querySelector<HTMLElement>('[data-panel-light]');
            const editorial = panel.querySelector<HTMLElement>('[data-panel-editorial]');

            if (mediaInner) {
              gsap.fromTo(
                mediaInner,
                { xPercent: -2.2, scale: 1.09 },
                {
                  xPercent: 2.2,
                  scale: 1.05,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: panel,
                    containerAnimation: pinTl,
                    start: 'left right',
                    end: 'right left',
                    scrub: true,
                  },
                },
              );
            }

            if (lightSweep) {
              gsap.fromTo(
                lightSweep,
                { xPercent: -18, opacity: 0.22 },
                {
                  xPercent: 18,
                  opacity: 0.58,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: panel,
                    containerAnimation: pinTl,
                    start: 'left right',
                    end: 'right left',
                    scrub: true,
                  },
                },
              );
            }

            if (panel.dataset.chapterPanel === 'act-04-intro') {
              const todayItems = Array.from(
                panel.querySelectorAll<HTMLElement>('[data-today-editorial-item]'),
              );
              const todayRule = panel.querySelector<HTMLElement>('[data-today-rule]');

              ScrollTrigger.create({
                trigger: panel,
                containerAnimation: pinTl,
                start: 'left right',
                end: 'right left',
                scrub: true,
                onUpdate: (self) => {
                  todayPulseProgressRef.current = self.progress;
                },
              });

              if (todayItems.length > 0) {
                gsap.fromTo(
                  todayItems,
                  { y: 18, autoAlpha: 0.18 },
                  {
                    y: 0,
                    autoAlpha: 1,
                    stagger: 0.08,
                    ease: 'power2.out',
                    scrollTrigger: {
                      trigger: panel,
                      containerAnimation: pinTl,
                      start: 'left 90%',
                      end: 'left 42%',
                      scrub: true,
                    },
                  },
                );
              }

              if (todayRule) {
                gsap.fromTo(
                  todayRule,
                  { scaleX: 0, autoAlpha: 0.25 },
                  {
                    scaleX: 1,
                    autoAlpha: 1,
                    ease: 'power2.out',
                    scrollTrigger: {
                      trigger: panel,
                      containerAnimation: pinTl,
                      start: 'left 82%',
                      end: 'left 38%',
                      scrub: true,
                    },
                  },
                );
              }
            }

            if (editorial) {
              gsap.fromTo(
                editorial,
                { x: 22 },
                {
                  x: -10,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: panel,
                    containerAnimation: pinTl,
                    start: 'left right',
                    end: 'right left',
                    scrub: true,
                  },
                },
              );

              if (idx > 0 && panel.dataset.chapterPanel !== 'act-04-intro') {
                gsap.fromTo(
                  editorial,
                  { autoAlpha: 0.42 },
                  {
                    autoAlpha: 1,
                    ease: 'none',
                    scrollTrigger: {
                      trigger: panel,
                      containerAnimation: pinTl,
                      start: 'left 92%',
                      end: 'left 48%',
                      scrub: true,
                    },
                  },
                );
              }
            }
          });

          ScrollTrigger.refresh();
        },
      );

      return () => {
        mm.revert();
      };
    },
    { scope: scopeRef },
  );

  const act01 = EVOLUTION_ACTS[0];
  const act02 = EVOLUTION_ACTS[1];
  const act03 = EVOLUTION_ACTS[2];
  const act04 = EVOLUTION_ACTS[3];

  return (
    <div ref={scopeRef}>
      <section
        ref={sectionRef}
        id="chapter-01-horizontal"
        className={styles.section}
        data-horizontal-section
        data-active-act={activeAct}
        aria-label="Chapter 01 — Evolution Montage"
      >
        {/* ScrollTrigger-controlled Progressive Visual Fidelity layers */}
        <div
          ref={exposureRef}
          className={styles.fidelityExposure}
          data-fidelity-exposure
          aria-hidden="true"
        />
        <div
          ref={scanlinesRef}
          className={styles.fidelityScanlines}
          data-fidelity-scanlines
          aria-hidden="true"
        />
        <div
          ref={grainRef}
          className={styles.fidelityGrain}
          data-fidelity-grain
          aria-hidden="true"
        />

        <div
          ref={entryRef}
          className={styles.entryLayer}
          data-horizontal-entry
          inert={isCh02TransitionActive}
          aria-hidden={isCh02TransitionActive ? true : undefined}
        >
          <div ref={trackRef} className={styles.track} data-horizontal-track>
            {/* ACT 01 — EARLY COMPUTING */}
            <article
              className={`${styles.actStage} ${styles.actEarly}`}
              data-evolution-act="act-01"
              data-chapter-panel="act-01"
              aria-label={act01.title}
            >
              <div className={styles.visualLayer}>
                <div className={`${styles.mediaParallaxInner} ${styles.visualEarly}`} data-panel-media>
                  {act01.video ? (
                    <OptimizedVideoBackdrop
                      asset={act01.video}
                      reducedMotion={reducedMotion}
                      shouldLoad={shouldLoadVideos}
                      externalPause={activeViewerBeat !== null || isCh02TransitionActive}
                      fallbackVisual={renderEraBackdropSvg('act-01')}
                    />
                  ) : (
                    renderEraBackdropSvg('act-01')
                  )}
                </div>
                <div className={styles.directionalLight} data-panel-light aria-hidden="true" />
                <div className={styles.eraScrim} aria-hidden="true" />
              </div>
              <div className={styles.editorialOverlay} data-panel-editorial>
                <p className={styles.actCode}>{act01.actCode}</p>
                <h2 className={styles.actTitle}>{act01.title}</h2>
                <p className={styles.actCaption}>{act01.caption}</p>
              </div>
            </article>

            {/* ACT 02 — RISE OF 3D */}
            <article
              className={`${styles.actStage} ${styles.actRise3d}`}
              data-evolution-act="act-02"
              data-chapter-panel="act-02"
              aria-label={act02.title}
            >
              <div className={styles.visualLayer}>
                <div className={`${styles.mediaParallaxInner} ${styles.visualRise3d}`} data-panel-media>
                  {act02.video ? (
                    <OptimizedVideoBackdrop
                      asset={act02.video}
                      reducedMotion={reducedMotion}
                      shouldLoad={shouldLoadVideos}
                      externalPause={activeViewerBeat !== null || isCh02TransitionActive}
                      fallbackVisual={renderEraBackdropSvg('act-02')}
                    />
                  ) : (
                    renderEraBackdropSvg('act-02')
                  )}
                </div>
                <div className={styles.directionalLight} data-panel-light aria-hidden="true" />
                <div className={styles.eraScrim} aria-hidden="true" />
              </div>
              <div className={styles.editorialOverlay} data-panel-editorial>
                <p className={styles.actCode}>{act02.actCode}</p>
                <h2 className={styles.actTitle}>{act02.title}</h2>
                <p className={styles.actCaption}>{act02.caption}</p>
              </div>
            </article>

            {/* ACT 03 — MODERN GRAPHICS */}
            <article
              className={`${styles.actStage} ${styles.actModern}`}
              data-evolution-act="act-03"
              data-chapter-panel="act-03"
              aria-label={act03.title}
            >
              <div className={styles.visualLayer}>
                <div className={`${styles.mediaParallaxInner} ${styles.visualModern}`} data-panel-media>
                  {act03.video ? (
                    <OptimizedVideoBackdrop
                      asset={act03.video}
                      reducedMotion={reducedMotion}
                      shouldLoad={shouldLoadVideos}
                      externalPause={activeViewerBeat !== null || isCh02TransitionActive}
                      fallbackVisual={renderEraBackdropSvg('act-03')}
                    />
                  ) : (
                    renderEraBackdropSvg('act-03')
                  )}
                </div>
                <div className={styles.directionalLight} data-panel-light aria-hidden="true" />
                <div className={styles.eraScrim} aria-hidden="true" />
              </div>
              <div className={styles.editorialOverlay} data-panel-editorial>
                <p className={styles.actCode}>{act03.actCode}</p>
                <h2 className={styles.actTitle}>{act03.title}</h2>
                <p className={styles.actCaption}>{act03.caption}</p>
              </div>
            </article>

            {/* ACT 04 — TODAY & FIVE DISCIPLINES */}
            <div
              className={styles.actTodayGroup}
              data-evolution-act="act-04"
              role="region"
              aria-label={act04.title}
            >
              <div className={styles.todayIntroColumn} data-chapter-panel="act-04-intro">
                <ComputationalPulse
                  reducedMotion={reducedMotion}
                  scrollProgressRef={todayPulseProgressRef}
                />
                <div className={styles.todayEditorial} data-panel-editorial>
                  <p className={styles.actCode} data-today-editorial-item>
                    {act04.actCode}
                  </p>
                  <h2 className={styles.actTitle} data-today-editorial-item>
                    {act04.title}
                  </h2>
                  <div className={styles.todayRule} data-today-rule aria-hidden="true" />
                  <p className={styles.actCaption} data-today-editorial-item>
                    {act04.caption}
                  </p>
                </div>
              </div>

              {GPU_APPLICATION_BEATS.map((beat) => {
                const isOriginDimmed = activeViewerBeat?.id === beat.id;

                return (
                  <article
                    key={beat.id}
                    className={styles.domainBeat}
                    data-gpu-domain={beat.id}
                    data-chapter-panel={`domain-${beat.id}`}
                    data-modal-origin={isOriginDimmed ? 'expanded' : 'idle'}
                  >
                    <div className={styles.visualLayer}>
                      <div className={`${styles.mediaParallaxInner} ${styles.visualDomain}`} data-panel-media>
                        {beat.video ? (
                          <OptimizedVideoBackdrop
                            asset={beat.video}
                            reducedMotion={reducedMotion}
                            shouldLoad={shouldLoadVideos}
                            externalPause={activeViewerBeat !== null || isCh02TransitionActive}
                            fallbackVisual={renderDomainBeatSvg(beat.id)}
                          />
                        ) : (
                          renderDomainBeatSvg(beat.id)
                        )}
                      </div>
                      <div className={styles.directionalLight} data-panel-light aria-hidden="true" />
                      <div className={styles.eraScrim} aria-hidden="true" />
                    </div>
                    <div className={styles.editorialOverlay} data-panel-editorial>
                      <h3 className={styles.domainTitle}>{beat.title}</h3>
                      <p className={styles.actCaption}>{beat.caption}</p>
                    </div>
                    <button
                      type="button"
                      className={styles.domainTrigger}
                      data-domain-trigger={beat.id}
                      aria-haspopup="dialog"
                      aria-label={`Inspect ${beat.title} GPU application — ${beat.caption}`}
                      onClick={(event) => handleOpenViewer(beat, event.currentTarget)}
                    >
                      <span className={styles.inspectCue} aria-hidden="true">
                        <span className={styles.inspectPulseRing} />
                        <svg
                          className={styles.inspectArrowIcon}
                          width="14"
                          height="14"
                          viewBox="0 0 14 14"
                          fill="none"
                        >
                          <path
                            d="M4 10L10 4M10 4H5M10 4V9"
                            stroke="currentColor"
                            strokeWidth="1.25"
                            strokeLinecap="square"
                          />
                        </svg>
                      </span>
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        <ChapterTransition
          ref={ch02RevealRef}
          innerRef={ch02RevealInnerRef}
          id="ch02-transition"
          chapterLabel="CHAPTER 02"
          title="THE MINDS BEHIND"
          dataAttr="ch02"
          isBlocking={isCh02TransitionActive}
        />
      </section>

      <ApplicationMediaModal
        beat={activeViewerBeat}
        origin={modalOrigin}
        reducedMotion={reducedMotion}
        onClose={handleCloseViewer}
      />
    </div>
  );
}
