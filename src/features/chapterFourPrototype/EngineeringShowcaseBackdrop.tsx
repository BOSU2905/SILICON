import { useEffect, useRef } from 'react';

interface DotParticle {
  readonly xNorm: number;
  readonly yNorm: number;
  readonly radius: number;
  readonly alpha: number;
  readonly depth: number;
  readonly driftX: number;
  readonly driftY: number;
  readonly phase: number;
  readonly tone: 'light' | 'muted';
}

interface EngineeringShowcaseBackdropProps {
  readonly active?: boolean;
  readonly reducedMotion: boolean;
}

const DOT_COUNT = 104;
const GRID_STEP = 64;

function fract(val: number): number {
  return val - Math.floor(val);
}

function buildDotField(): readonly DotParticle[] {
  const dots: DotParticle[] = [];
  for (let i = 0; i < DOT_COUNT; i += 1) {
    const s1 = fract(Math.sin(i * 12.9898 + 4.1414) * 43758.5453);
    const s2 = fract(Math.sin(i * 78.233 + 1.7321) * 28411.1931);
    const s3 = fract(Math.sin(i * 39.425 + 9.2817) * 19423.8173);
    const s4 = fract(Math.sin(i * 63.719 + 3.5193) * 51293.4129);

    dots.push({
      xNorm: 0.04 + s1 * 0.92,
      yNorm: 0.05 + s2 * 0.9,
      radius: 0.85 + s3 * 0.7,
      alpha: 0.12 + s4 * 0.2,
      depth: 0.35 + s3 * 0.65,
      driftX: (s2 - 0.5) * 14,
      driftY: (s1 - 0.5) * 12,
      phase: s4 * Math.PI * 2,
      tone: i % 3 === 0 ? 'light' : 'muted',
    });
  }
  return dots;
}

const DETERMINISTIC_DOTS = buildDotField();

/**
 * Restrained darkroom engineering atmosphere placed behind the transparent 3D Canvas:
 * subtle ambient halo, radial-faded hairline Cartesian grid with faint intersection ticks,
 * and deterministic monochrome micro-dot field with damped pointer parallax.
 */
export function EngineeringShowcaseBackdrop({
  active = true,
  reducedMotion,
}: EngineeringShowcaseBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let startTime = performance.now();

    let targetPointerX = 0;
    let targetPointerY = 0;
    let smoothPointerX = 0;
    let smoothPointerY = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      const nextW = parent ? parent.clientWidth : window.innerWidth;
      const nextH = parent ? parent.clientHeight : window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, nextW);
      height = Math.max(1, nextH);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (now: number) => {
      const t = reducedMotion ? 0 : (now - startTime) * 0.001;

      if (!reducedMotion) {
        smoothPointerX += (targetPointerX - smoothPointerX) * 0.06;
        smoothPointerY += (targetPointerY - smoothPointerY) * 0.06;
      } else {
        smoothPointerX = 0;
        smoothPointerY = 0;
      }

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.52;
      const cy = height * 0.5;
      const outerRadius = Math.max(width, height) * 0.54;

      // 1. Subtle radial ambient light pool behind the product
      const ambient = ctx.createRadialGradient(cx, cy, 0, cx, cy, outerRadius);
      ambient.addColorStop(0, 'rgba(215, 222, 234, 0.055)');
      ambient.addColorStop(0.26, 'rgba(140, 148, 162, 0.02)');
      ambient.addColorStop(0.56, 'rgba(20, 22, 26, 0.004)');
      ambient.addColorStop(1, 'rgba(5, 5, 7, 0)');
      ctx.fillStyle = ambient;
      ctx.fillRect(0, 0, width, height);

      // 2. Hairline engineering grid centered cleanly around product stage
      const offsetX = smoothPointerX * 2.5;
      const offsetY = smoothPointerY * 2.5;
      const colsHalf = Math.ceil(width / (GRID_STEP * 2)) + 1;
      const rowsHalf = Math.ceil(height / (GRID_STEP * 2)) + 1;
      const maskMaxDist = Math.hypot(width * 0.44, height * 0.44);

      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(226, 230, 238, 0.028)';
      ctx.beginPath();
      for (let ix = -colsHalf; ix <= colsHalf; ix += 1) {
        const x = Math.round(cx + ix * GRID_STEP + offsetX) + 0.5;
        if (x < 0 || x > width) continue;
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let iy = -rowsHalf; iy <= rowsHalf; iy += 1) {
        const y = Math.round(cy + iy * GRID_STEP + offsetY) + 0.5;
        if (y < 0 || y > height) continue;
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Faint '+' crosshairs on every second intersection, masked smoothly by radial falloff
      for (let ix = -colsHalf; ix <= colsHalf; ix += 2) {
        const x = Math.round(cx + ix * GRID_STEP + offsetX) + 0.5;
        if (x < 16 || x > width - 16) continue;
        for (let iy = -rowsHalf; iy <= rowsHalf; iy += 2) {
          const y = Math.round(cy + iy * GRID_STEP + offsetY) + 0.5;
          if (y < 16 || y > height - 16) continue;
          const dist = Math.hypot(x - cx, y - cy);
          const radialFade = Math.max(0, 1 - dist / maskMaxDist);
          if (radialFade <= 0.05) continue;

          ctx.strokeStyle = `rgba(234, 236, 240, ${(0.068 * radialFade).toFixed(4)})`;
          ctx.beginPath();
          ctx.moveTo(x - 3, y);
          ctx.lineTo(x + 3, y);
          ctx.moveTo(x, y - 3);
          ctx.lineTo(x, y + 3);
          ctx.stroke();
        }
      }

      // Soft dark edge vignette masking grid lines toward periphery
      const edgeMask = ctx.createRadialGradient(
        cx,
        cy,
        Math.min(width, height) * 0.22,
        cx,
        cy,
        Math.max(width, height) * 0.68,
      );
      edgeMask.addColorStop(0, 'rgba(5, 5, 7, 0)');
      edgeMask.addColorStop(1, 'rgba(5, 5, 7, 0.92)');
      ctx.fillStyle = edgeMask;
      ctx.fillRect(0, 0, width, height);

      // 3. Deterministic monochrome micro-dot field
      for (let i = 0; i < DETERMINISTIC_DOTS.length; i += 1) {
        const dot = DETERMINISTIC_DOTS[i];
        const driftScale = reducedMotion ? 0 : Math.sin(t * 0.24 + dot.phase);
        const dx = dot.xNorm * width + driftScale * dot.driftX + smoothPointerX * 9 * dot.depth;
        const dy = dot.yNorm * height + Math.cos(t * 0.2 + dot.phase) * dot.driftY + smoothPointerY * 9 * dot.depth;

        const radialFade = Math.max(0.28, 1 - Math.hypot(dx - cx, dy - cy) / (Math.max(width, height) * 0.72));
        const finalAlpha = dot.alpha * radialFade;

        ctx.fillStyle =
          dot.tone === 'light'
            ? `rgba(228, 231, 237, ${finalAlpha.toFixed(3)})`
            : `rgba(169, 176, 188, ${finalAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(dx, dy, dot.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const scheduleNext = () => {
      if (reducedMotion || !active || document.hidden) {
        return;
      }
      rafId = window.requestAnimationFrame((now) => {
        drawFrame(now);
        scheduleNext();
      });
    };

    const handleResize = () => {
      resize();
      drawFrame(performance.now());
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (reducedMotion || !active || width <= 0 || height <= 0) {
        return;
      }
      targetPointerX = (event.clientX / width) * 2 - 1;
      targetPointerY = (event.clientY / height) * 2 - 1;
    };

    const handlePointerLeave = () => {
      targetPointerX = 0;
      targetPointerY = 0;
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!reducedMotion && active && rafId === 0) {
        startTime = performance.now();
        scheduleNext();
      }
    };

    resize();
    drawFrame(performance.now());

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    if (!reducedMotion && active && !document.hidden) {
      scheduleNext();
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [active, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-ch04-backdrop
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
        display: 'block',
      }}
    />
  );
}
