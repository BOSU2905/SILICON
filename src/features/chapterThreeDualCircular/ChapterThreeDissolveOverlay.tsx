import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from '../../motion/gsapSetup';
import styles from './ChapterThreeDissolveOverlay.module.css';

interface ChapterThreeDissolveOverlayProps {
  readonly active: boolean;
  readonly reducedMotion: boolean;
  readonly onBackdropCovered: () => void;
  readonly onComplete: () => void;
}

type DissolvePhase = 'idle' | 'entering' | 'holding' | 'dissolving';

interface DustParticle {
  readonly x0: number;
  readonly y0: number;
  readonly xNorm: number;
  readonly vx: number;
  readonly vy: number;
  readonly size: number;
  readonly curlAmp: number;
  readonly curlFreq: number;
  readonly tint: string;
}

const CH03_ATMOSPHERE_LINES = [
  { top: '14%', width: '42%', height: '1px', duration: '12s', delay: '-3s' },
  { top: '24%', width: '54%', height: '1.5px', duration: '15s', delay: '-8s' },
  { top: '35%', width: '60%', height: '1px', duration: '11s', delay: '-2s' },
  { top: '46%', width: '66%', height: '1.5px', duration: '16s', delay: '-10s' },
  { top: '57%', width: '52%', height: '1px', duration: '13s', delay: '-5s' },
  { top: '67%', width: '58%', height: '1.5px', duration: '14s', delay: '-12s' },
  { top: '77%', width: '44%', height: '1px', duration: '12.5s', delay: '-6s' },
  { top: '87%', width: '40%', height: '1px', duration: '15.5s', delay: '-1s' },
] as const;

const DUST_TINTS = [
  'rgba(234, 234, 234, 0.92)',
  'rgba(212, 215, 221, 0.85)',
  'rgba(180, 185, 194, 0.78)',
  'rgba(148, 154, 164, 0.68)',
] as const;

function sampleTypographyDustParticles(
  vw: number,
  vh: number,
  labelEl: HTMLElement | null,
  titleEl: HTMLElement | null,
): DustParticle[] {
  const scale = 0.36;
  const offW = Math.max(120, Math.round(vw * scale));
  const offH = Math.max(80, Math.round(vh * scale));
  const offCanvas = document.createElement('canvas');
  offCanvas.width = offW;
  offCanvas.height = offH;
  const ctx = offCanvas.getContext('2d');
  if (!ctx) {
    return [];
  }

  ctx.clearRect(0, 0, offW, offH);
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  let minX = vw;
  let maxX = 0;

  const drawElementText = (el: HTMLElement | null, fallbackText: string) => {
    if (!el) {
      return;
    }
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) {
      return;
    }
    minX = Math.min(minX, rect.left);
    maxX = Math.max(maxX, rect.right);

    const cs = getComputedStyle(el);
    const fontSize = Math.max(8, parseFloat(cs.fontSize) * scale);
    ctx.font = `${cs.fontWeight} ${fontSize}px ${cs.fontFamily}`;
    try {
      ctx.letterSpacing = cs.letterSpacing !== 'normal'
        ? `${parseFloat(cs.letterSpacing) * scale}px`
        : '0px';
    } catch {
      // Ignore if letterSpacing setter unavailable
    }

    const cx = (rect.left + rect.width * 0.5) * scale;
    const cy = (rect.top + rect.height * 0.5) * scale;
    ctx.fillText((el.textContent ?? fallbackText).toUpperCase(), cx, cy);
  };

  drawElementText(labelEl, 'CHAPTER 03');
  drawElementText(titleEl, 'THE EVOLUTION');

  const spanX = Math.max(120, maxX - minX);
  const rawPoints: Array<{ x: number; y: number }> = [];
  const data = ctx.getImageData(0, 0, offW, offH).data;

  for (let py = 0; py < offH; py += 2) {
    for (let px = 0; px < offW; px += 2) {
      const alpha = data[(py * offW + px) * 4 + 3];
      if (alpha > 96) {
        rawPoints.push({ x: px / scale, y: py / scale });
      }
    }
  }

  // Fallback rectangular seed if webfont hasn't finished rasterizing into offscreen canvas
  if (rawPoints.length < 24 && titleEl) {
    const tRect = titleEl.getBoundingClientRect();
    const lRect = labelEl?.getBoundingClientRect();
    const boxes = lRect ? [lRect, tRect] : [tRect];
    minX = tRect.left;
    for (const box of boxes) {
      for (let i = 0; i < 140; i += 1) {
        rawPoints.push({
          x: box.left + (i / 140) * box.width,
          y: box.top + ((i * 37) % 100) * 0.01 * box.height,
        });
      }
    }
  }

  const maxParticles = 300;
  const stride = Math.max(1, Math.floor(rawPoints.length / maxParticles));
  const particles: DustParticle[] = [];

  for (let i = 0; i < rawPoints.length; i += stride) {
    const pt = rawPoints[i];
    const seed = ((i * 9301 + 49297) % 233280) / 233280;
    const seed2 = ((i * 4391 + 19843) % 233280) / 233280;
    const xNorm = Math.max(0, Math.min(1, (pt.x - minX) / spanX));

    particles.push({
      x0: pt.x + (seed - 0.5) * 3,
      y0: pt.y + (seed2 - 0.5) * 3,
      xNorm,
      vx: 26 + (xNorm - 0.35) * 38 + seed * 56,
      vy: -14 - seed2 * 34 + (seed - 0.5) * 24,
      size: 1.05 + seed * 1.45,
      curlAmp: 4 + seed2 * 10,
      curlFreq: 1.6 + seed * 2.4,
      tint: DUST_TINTS[i % DUST_TINTS.length],
    });
  }

  return particles;
}

export function ChapterThreeDissolveOverlay({
  active,
  reducedMotion,
  onBackdropCovered,
  onComplete,
}: ChapterThreeDissolveOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const typographyRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const onBackdropCoveredRef = useRef(onBackdropCovered);
  const onCompleteRef = useRef(onComplete);
  onBackdropCoveredRef.current = onBackdropCovered;
  onCompleteRef.current = onComplete;

  const [phase, setPhase] = useState<DissolvePhase>('idle');

  useLayoutEffect(() => {
    if (!active) {
      tlRef.current?.kill();
      tlRef.current = null;
      setPhase('idle');
      return;
    }

    const overlay = overlayRef.current;
    const backdrop = backdropRef.current;
    const typo = typographyRef.current;
    const canvas = canvasRef.current;
    if (!overlay || !backdrop || !typo || !canvas) {
      return;
    }

    tlRef.current?.kill();

    const prefersReduced =
      reducedMotion ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setPhase('holding');
      gsap.set(overlay, { xPercent: 0, autoAlpha: 1 });
      gsap.set(backdrop, { autoAlpha: 1 });
      gsap.set(typo, { autoAlpha: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' });
      onBackdropCoveredRef.current();

      const rt = gsap.timeline({
        onComplete: () => {
          setPhase('idle');
          onCompleteRef.current();
        },
      });
      tlRef.current = rt;
      rt.to({}, { duration: 0.28 }).to(overlay, {
        autoAlpha: 0,
        duration: 0.26,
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
    canvas.width = Math.round(vw * dpr);
    canvas.height = Math.round(vh * dpr);
    const ctx = canvas.getContext('2d');
    ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx?.clearRect(0, 0, vw, vh);

    let particles: DustParticle[] = [];
    const proxy = { p: 0 };

    setPhase('entering');
    gsap.set(overlay, { xPercent: 100, autoAlpha: 1 });
    gsap.set(backdrop, { autoAlpha: 1 });
    gsap.set(typo, {
      autoAlpha: 0,
      y: 14,
      scale: 0.99,
      clipPath: 'inset(0% 0% 0% 0%)',
    });

    const tl = gsap.timeline({
      onComplete: () => {
        ctx?.clearRect(0, 0, vw, vh);
        setPhase('idle');
        onCompleteRef.current();
      },
    });
    tlRef.current = tl;

    // 1. Entering curtain wipe from right to left (0.00s -> 0.42s)
    tl.to(overlay, { xPercent: 0, duration: 0.42, ease: 'power2.out' }, 0)
      .to(
        typo,
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.34, ease: 'power2.out' },
        0.08,
      )
      // 2. Covered & Holding beat (0.42s -> 1.02s): swap scroll position safely behind opaque overlay
      .call(
        () => {
          setPhase('holding');
          onBackdropCoveredRef.current();
        },
        undefined,
        0.42,
      )
      .to({}, { duration: 0.6 }, 0.42)
      // 3. Progressive dust dissolve (1.02s -> 2.18s)
      .call(
        () => {
          setPhase('dissolving');
          particles = sampleTypographyDustParticles(
            vw,
            vh,
            labelRef.current,
            titleRef.current,
          );
        },
        undefined,
        1.02,
      )
      .to(
        proxy,
        {
          p: 1,
          duration: 1.16,
          ease: 'power1.inOut',
          onUpdate: () => {
            const p = proxy.p;
            const wipePct = Math.min(100, p * 175);
            const textAlpha = Math.max(0, 1 - p * 1.85);
            typo.style.clipPath = `inset(0% 0% 0% ${wipePct.toFixed(1)}%)`;
            typo.style.opacity = textAlpha.toFixed(3);

            // Fade backdrop after particle field emerges cleanly
            const backdropFade = p < 0.28 ? 1 : Math.max(0, 1 - (p - 0.28) / 0.72);
            backdrop.style.opacity = backdropFade.toFixed(3);

            if (!ctx) {
              return;
            }
            ctx.clearRect(0, 0, vw, vh);

            for (let i = 0; i < particles.length; i += 1) {
              const pt = particles[i];
              const startP = pt.xNorm * 0.44;
              if (p < startP) {
                continue;
              }
              const life = Math.min(1, (p - startP) / 0.56);
              const easeOut = 1 - Math.pow(1 - life, 2.15);
              const fadeAlpha =
                life < 0.16
                  ? life / 0.16
                  : Math.max(0, Math.pow(1 - (life - 0.16) / 0.84, 1.3));
              if (fadeAlpha <= 0.01) {
                continue;
              }

              const px = pt.x0 + pt.vx * easeOut;
              const py =
                pt.y0 +
                pt.vy * easeOut +
                Math.sin(life * Math.PI * pt.curlFreq) * pt.curlAmp * life;
              const r = pt.size * (1 - life * 0.35);

              ctx.globalAlpha = fadeAlpha;
              ctx.fillStyle = pt.tint;
              ctx.fillRect(px, py, r, r);
            }
            ctx.globalAlpha = 1;
          },
        },
        1.02,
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
      data-ch03-dissolve-overlay
      data-ch03-dissolve-phase={phase}
      role="status"
      aria-live="polite"
      aria-label="Transitioning to Chapter 03 — The Evolution"
    >
      <div ref={backdropRef} className={styles.backdrop}>
        <div className={styles.atmosphereField} aria-hidden="true">
          {CH03_ATMOSPHERE_LINES.map((line, idx) => (
            <span
              key={`ch03-dissolve-line-${idx}`}
              className={styles.sweepLine}
              style={{
                top: line.top,
                width: line.width,
                height: line.height,
                animationDuration: line.duration,
                animationDelay: line.delay,
              }}
            />
          ))}
        </div>

        <div ref={typographyRef} className={styles.typographyStage}>
          <p ref={labelRef} className={styles.chapterLabel}>
            CHAPTER 03
          </p>
          <h2 ref={titleRef} className={styles.chapterTitle}>
            THE EVOLUTION
          </h2>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        className={styles.dustCanvas}
        data-ch03-dissolve-canvas
        aria-hidden="true"
      />
    </div>
  );
}
