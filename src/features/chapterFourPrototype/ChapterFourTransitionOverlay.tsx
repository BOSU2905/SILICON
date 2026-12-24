import { useEffect, useLayoutEffect, useRef } from 'react';
import { ChapterTransition } from '../../components/ChapterTransition';
import { gsap } from '../../motion/gsapSetup';
import styles from './ChapterFourTransitionOverlay.module.css';

interface ChapterFourTransitionOverlayProps {
  readonly active: boolean;
  readonly reducedMotion: boolean;
  readonly onBackdropCovered: () => void;
  readonly onPortalRevealStart: () => void;
  readonly onComplete: () => void;
}

interface VortexParticle {
  readonly angle0: number;
  readonly radiusNorm0: number;
  readonly angularSpeed: number;
  readonly size: number;
  readonly alpha: number;
  readonly lightTone: boolean;
}

// Empirically matched to Fan_Back spin direction as viewed from dorsal/initial perspective (-1 = CCW).
const VORTEX_SPIN_SIGN = -1;
const VORTEX_PARTICLE_COUNT = 112;

function fract(val: number): number {
  return val - Math.floor(val);
}

function buildVortexParticles(): readonly VortexParticle[] {
  const list: VortexParticle[] = [];
  for (let i = 0; i < VORTEX_PARTICLE_COUNT; i += 1) {
    const s1 = fract(Math.sin(i * 19.31 + 2.71) * 43758.5453);
    const s2 = fract(Math.sin(i * 73.17 + 8.43) * 28411.1931);
    const s3 = fract(Math.sin(i * 41.89 + 5.19) * 19423.8173);
    list.push({
      angle0: s1 * Math.PI * 2,
      radiusNorm0: 0.16 + s2 * 0.72,
      angularSpeed: 2.2 + s3 * 2.8,
      size: 1.0 + s3 * 1.35,
      alpha: 0.26 + s1 * 0.42,
      lightTone: i % 3 === 0,
    });
  }
  return list;
}

const VORTEX_PARTICLES = buildVortexParticles();

export function ChapterFourTransitionOverlay({
  active,
  reducedMotion,
  onBackdropCovered,
  onPortalRevealStart,
  onComplete,
}: ChapterFourTransitionOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const apertureBackdropRef = useRef<HTMLDivElement>(null);
  const vortexStageRef = useRef<HTMLDivElement>(null);
  const portalRingRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const onBackdropCoveredRef = useRef(onBackdropCovered);
  const onPortalRevealStartRef = useRef(onPortalRevealStart);
  const onCompleteRef = useRef(onComplete);
  onBackdropCoveredRef.current = onBackdropCovered;
  onPortalRevealStartRef.current = onPortalRevealStart;
  onCompleteRef.current = onComplete;

  useLayoutEffect(() => {
    const overlay = overlayRef.current;
    const apertureBackdrop = apertureBackdropRef.current;
    const vortexStage = vortexStageRef.current;
    const portalRing = portalRingRef.current;
    const inner = innerRef.current;
    const canvas = canvasRef.current;

    if (!active) {
      tlRef.current?.kill();
      tlRef.current = null;
      if (overlay) {
        overlay.dataset.ch04PortalPhase = 'idle';
      }
      return;
    }

    if (!overlay || !apertureBackdrop || !vortexStage) {
      return;
    }

    tlRef.current?.kill();

    const prefersReduced =
      reducedMotion ||
      (typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    if (prefersReduced) {
      overlay.dataset.ch04PortalPhase = 'reduced';
      gsap.set(overlay, { xPercent: 0, autoAlpha: 1 });
      vortexStage.style.transform = 'rotate(0deg) scale(1)';
      vortexStage.style.clipPath = 'circle(150% at 50% 50%)';
      vortexStage.style.opacity = '1';
      if (inner) {
        gsap.set(inner, { autoAlpha: 1, y: 0 });
      }
      onBackdropCoveredRef.current();
      onPortalRevealStartRef.current();

      const rt = gsap.timeline({
        onComplete: () => {
          tlRef.current = null;
          overlay.dataset.ch04PortalPhase = 'idle';
          onCompleteRef.current();
        },
      });
      tlRef.current = rt;
      rt.to({}, { duration: 0.25 }).to(overlay, {
        autoAlpha: 0,
        duration: 0.3,
        ease: 'power2.out',
      });

      return () => {
        rt.kill();
        tlRef.current = null;
      };
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const ctx = canvas ? canvas.getContext('2d') : null;
    if (canvas && ctx) {
      canvas.width = Math.round(vw * dpr);
      canvas.height = Math.round(vh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, vw, vh);
    }

    const cx = vw * 0.5;
    const cy = vh * 0.5;
    const maxRad = Math.hypot(cx, cy);

    const drawVortexFrame = (u: number, p: number, revProgress: number) => {
      if (!ctx) {
        return;
      }
      ctx.clearRect(0, 0, vw, vh);
      if (u <= 0.002) {
        return;
      }

      const globalFade = revProgress > 0.35 ? Math.max(0, 1 - (revProgress - 0.35) / 0.65) : 1;
      if (globalFade <= 0.01) {
        return;
      }

      const fadeIn = Math.min(1, u * 3.4);
      const radialPull = Math.pow(u, 2.2) * 0.93 + u * 0.05;
      const swirlBase = VORTEX_SPIN_SIGN * (u * 0.42 + p * Math.PI * 1.45);
      const trailArc = VORTEX_SPIN_SIGN * (0.04 + p * 0.14);
      const trailRMult = 1 + 0.018 + p * 0.075;

      for (let i = 0; i < VORTEX_PARTICLES.length; i += 1) {
        const pt = VORTEX_PARTICLES[i];
        const rNorm = pt.radiusNorm0 * (1 - radialPull);
        if (rNorm <= 0.015) {
          continue;
        }

        const angle = pt.angle0 + swirlBase * pt.angularSpeed * 0.46;
        const r = Math.max(6, rNorm * maxRad);
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r;

        const prevAngle = angle - trailArc;
        const prevR = r * trailRMult;
        const px = cx + Math.cos(prevAngle) * prevR;
        const py = cy + Math.sin(prevAngle) * prevR;

        const centerFade = Math.min(1, rNorm / 0.09);
        const alpha = pt.alpha * fadeIn * centerFade * globalFade;
        if (alpha <= 0.015) {
          continue;
        }

        ctx.globalAlpha = alpha;
        ctx.strokeStyle = pt.lightTone ? '#f0f2f5' : '#aeb5c2';
        ctx.lineWidth = pt.size;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const vortexProxy = { u: 0 };
    const revealProxy = { rev: 0 };
    let coveredTriggered = false;
    let currentPhase = 'entering';

    overlay.dataset.ch04PortalPhase = currentPhase;
    gsap.set(overlay, { xPercent: 100, autoAlpha: 1 });
    apertureBackdrop.style.opacity = '1';
    apertureBackdrop.style.setProperty('--portal-inner', '-10%');
    apertureBackdrop.style.setProperty('--portal-outer', '4%');

    vortexStage.style.transform = 'rotate(0deg) scale(1)';
    vortexStage.style.clipPath = 'circle(110% at 50% 50%)';
    vortexStage.style.opacity = '1';

    if (portalRing) {
      portalRing.style.opacity = '0';
      portalRing.style.transform = 'translate(-50%, -50%) scale(0.85)';
    }
    if (inner) {
      gsap.set(inner, { autoAlpha: 0, y: 18, scale: 0.985 });
    }

    const tl = gsap.timeline({
      onComplete: () => {
        ctx?.clearRect(0, 0, vw, vh);
        tlRef.current = null;
        overlay.dataset.ch04PortalPhase = 'idle';
        onCompleteRef.current();
      },
    });
    tlRef.current = tl;

    // Stage A (0.00s -> 1.15s): Curtain wipe in & crisp Chapter 04 Title Reveal
    tl.to(overlay, { xPercent: 0, duration: 0.72, ease: 'power3.inOut' }, 0);
    if (inner) {
      tl.to(
        inner,
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.48, ease: 'power2.out' },
        0.22,
      );
    }
    tl.call(
      () => {
        if (!coveredTriggered) {
          coveredTriggered = true;
          currentPhase = 'title';
          overlay.dataset.ch04PortalPhase = 'title';
          onBackdropCoveredRef.current();
        }
      },
      undefined,
      0.72,
    );

    // Stage B+C Unified Monotonic Vortex (1.15s -> 2.48s): continuous accelerating spin & collapse (0 velocity drop)
    tl.to(
      vortexProxy,
      {
        u: 1,
        duration: 1.33,
        ease: 'none',
        onUpdate: () => {
          const u = vortexProxy.u;
          const p = Math.pow(u, 2.65);

          if (currentPhase !== 'reveal') {
            const nextPhase = u < 0.376 ? 'activation' : 'suction';
            if (currentPhase !== nextPhase) {
              currentPhase = nextPhase;
              overlay.dataset.ch04PortalPhase = nextPhase;
            }
          }

          const rotDeg = VORTEX_SPIN_SIGN * (p * 153);
          const sc = 1 - p * 0.92;
          const clipPct = Math.max(0, 110 * (1 - Math.pow(u, 1.35)));
          const stageOpacity = p < 0.62 ? 1 : Math.max(0, 1 - (p - 0.62) / 0.38);

          vortexStage.style.transform = `rotate(${rotDeg.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
          vortexStage.style.clipPath = `circle(${clipPct.toFixed(2)}% at 50% 50%)`;
          vortexStage.style.opacity = stageOpacity.toFixed(3);

          if (portalRing && revealProxy.rev <= 0) {
            const ringScale = u < 0.376 ? 0.85 + (u / 0.376) * 0.15 : 1 - ((u - 0.376) / 0.624) * 0.58;
            const ringOpacity =
              u < 0.376 ? (u / 0.376) * 0.62 : 0.62 - ((u - 0.376) / 0.624) * 0.44;
            portalRing.style.opacity = ringOpacity.toFixed(3);
            portalRing.style.transform = `translate(-50%, -50%) scale(${ringScale.toFixed(3)})`;
          }

          drawVortexFrame(u, p, revealProxy.rev);
        },
      },
      1.15,
    );

    // Stage D (2.08s -> 2.96s): Radial aperture opens smoothly onto close-up spinning RTX 4090 Fan
    tl.call(
      () => {
        currentPhase = 'reveal';
        overlay.dataset.ch04PortalPhase = 'reveal';
        onPortalRevealStartRef.current();
      },
      undefined,
      2.08,
    ).to(
      revealProxy,
      {
        rev: 1,
        duration: 0.88,
        ease: 'power2.inOut',
        onUpdate: () => {
          const a = revealProxy.rev;
          const innerPct = -10 + a * 130;
          const outerPct = 4 + a * 138;
          const backdropOpacity = a < 0.78 ? 1 : Math.max(0, 1 - (a - 0.78) / 0.22);

          apertureBackdrop.style.setProperty('--portal-inner', `${innerPct.toFixed(2)}%`);
          apertureBackdrop.style.setProperty('--portal-outer', `${outerPct.toFixed(2)}%`);
          apertureBackdrop.style.opacity = backdropOpacity.toFixed(3);

          if (portalRing) {
            portalRing.style.opacity = (0.18 * (1 - a)).toFixed(3);
            portalRing.style.transform = `translate(-50%, -50%) scale(${(0.42 + a * 1.15).toFixed(3)})`;
          }
          drawVortexFrame(vortexProxy.u, Math.pow(vortexProxy.u, 2.65), a);
        },
      },
      2.08,
    );

    return () => {
      tl.kill();
      tlRef.current = null;
    };
  }, [active, reducedMotion]);

  useEffect(() => {
    return () => {
      tlRef.current?.kill();
      tlRef.current = null;
    };
  }, []);

  if (!active) {
    return null;
  }

  return (
    <div
      ref={overlayRef}
      className={styles.overlayRoot}
      data-ch04-transition-overlay
      data-ch04-portal-phase="idle"
      role="status"
      aria-live="polite"
      aria-label="Transitioning to Chapter 04 — The Architecture"
    >
      <div ref={apertureBackdropRef} className={styles.apertureBackdrop} aria-hidden="true" />

      <div ref={vortexStageRef} className={styles.vortexStage}>
        <ChapterTransition
          innerRef={innerRef}
          chapterLabel="CHAPTER 04"
          title="THE ARCHITECTURE"
          dataAttr="ch04"
          isBlocking
        />
      </div>

      <div ref={portalRingRef} className={styles.portalFocusRing} aria-hidden="true" />

      <canvas ref={canvasRef} className={styles.vortexCanvas} aria-hidden="true" />
    </div>
  );
}
