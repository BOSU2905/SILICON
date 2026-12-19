import { useEffect, useRef } from 'react';
import styles from './ComputationalMatter.module.css';

interface ComputationalMatterProps {
  readonly reducedMotion: boolean;
}

interface MicroCell {
  readonly xNorm: number;
  readonly yNorm: number;
  readonly size: number;
  readonly depth: number;
  readonly phase: number;
  readonly threshold: number;
}

function isProtectedHeroTextZone(xNorm: number, yNorm: number): number {
  // Preserve legible contrast behind bottom-left SILICON wordmark and lower-right description
  if (yNorm > 0.72 && xNorm < 0.68) {
    return 0.42;
  }
  if (yNorm > 0.52 && yNorm < 0.75 && xNorm > 0.62) {
    return 0.5;
  }
  if (xNorm < 0.2 && yNorm < 0.14) {
    return 0.48;
  }
  return 1;
}

function buildMicrofield(): readonly MicroCell[] {
  const cells: MicroCell[] = [];
  const cols = 34;
  const rows = 20;

  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const seed = (r * 31 + c * 17 + 5) * 0.754877;
      // Sparse deterministic gating forms semiconductor die clusters while keeping generous open space
      const gate = Math.sin(seed * 9.3) * Math.cos(seed * 4.7);
      if (gate < -0.26) {
        continue;
      }

      const xNorm = 0.03 + (c / (cols - 1)) * 0.94 + Math.sin(seed * 3.1) * 0.01;
      const yNorm = 0.05 + (r / (rows - 1)) * 0.88 + Math.cos(seed * 5.2) * 0.012;
      const zoneScale = isProtectedHeroTextZone(xNorm, yNorm);
      if (zoneScale < 0.46 && (c + r) % 2 !== 0) {
        continue;
      }

      const mod = (c * 3 + r * 5) % 11;
      cells.push({
        xNorm,
        yNorm,
        size: mod === 0 ? 3.0 : mod < 5 ? 2.2 : 1.6,
        depth: 0.38 + ((c + r * 2) % 5) * 0.2,
        phase: seed * 3.4,
        threshold: (c * 7 + r * 11) % 5 === 0 ? 1 : 0.72,
      });
    }
  }

  return cells;
}

const MICROFIELD_DATA = buildMicrofield();

export function ComputationalMatter({ reducedMotion }: ComputationalMatterProps) {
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

    let width = canvas.clientWidth || window.innerWidth;
    let height = canvas.clientHeight || window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    let pointerPxX = -9999;
    let pointerPxY = -9999;
    let targetOffsetX = 0;
    let targetOffsetY = 0;
    let smoothOffsetX = 0;
    let smoothOffsetY = 0;
    let inView = true;
    let rafId = 0;
    let time = 0;

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (const cell of MICROFIELD_DATA) {
        const attenuation = isProtectedHeroTextZone(cell.xNorm, cell.yNorm);
        const pulse = reducedMotion
          ? 0
          : Math.sin(time * 0.9 + cell.phase) * 0.065;
        const driftX = reducedMotion
          ? 0
          : Math.sin(time * 0.42 + cell.phase) * 3.5 * cell.depth;
        const driftY = reducedMotion
          ? 0
          : Math.cos(time * 0.34 + cell.phase * 1.25) * 2.5 * cell.depth;

        let x =
          cell.xNorm * width +
          driftX +
          (reducedMotion ? 0 : smoothOffsetX * 18 * cell.depth);
        let y =
          cell.yNorm * height +
          driftY +
          (reducedMotion ? 0 : smoothOffsetY * 12 * cell.depth);

        let alpha = (0.15 + (cell.depth * 0.16 + pulse) * cell.threshold) * attenuation;

        if (!reducedMotion && pointerPxX > -1000) {
          const dx = x - pointerPxX;
          const dy = y - pointerPxY;
          const dist = Math.hypot(dx, dy);
          const radius = 240;
          if (dist > 1 && dist < radius) {
            const influence = 1 - dist / radius;
            const push = influence * influence * 20 * cell.depth;
            x += (dx / dist) * push;
            y += (dy / dist) * push;
            alpha = Math.min(0.62, alpha + influence * 0.34 * attenuation);
          }
        }

        ctx.fillStyle = `rgba(218, 222, 230, ${alpha.toFixed(3)})`;
        ctx.fillRect(Math.round(x), Math.round(y), cell.size, cell.size);
      }
    };

    const handleResize = () => {
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      renderFrame();
    };

    handleResize();

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(canvas);

    const stopLoop = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = () => {
      if (reducedMotion || !inView) {
        stopLoop();
        return;
      }
      time += 0.016;
      smoothOffsetX += (targetOffsetX - smoothOffsetX) * 0.075;
      smoothOffsetY += (targetOffsetY - smoothOffsetY) * 0.075;
      renderFrame();
      rafId = window.requestAnimationFrame(tick);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (reducedMotion) {
        return;
      }
      const rect = canvas.getBoundingClientRect();
      pointerPxX = event.clientX - rect.left;
      pointerPxY = event.clientY - rect.top;
      targetOffsetX = width > 0 ? (pointerPxX / width - 0.5) * 2 : 0;
      targetOffsetY = height > 0 ? (pointerPxY / height - 0.5) * 2 : 0;
    };

    const handlePointerLeave = () => {
      pointerPxX = -9999;
      pointerPxY = -9999;
      targetOffsetX = 0;
      targetOffsetY = 0;
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        inView = entry ? entry.isIntersecting : true;
        if (inView && !reducedMotion && rafId === 0) {
          rafId = window.requestAnimationFrame(tick);
        } else if (!inView) {
          stopLoop();
        }
      },
      { threshold: 0.05 },
    );

    intersectionObserver.observe(canvas);

    if (!reducedMotion) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('pointerleave', handlePointerLeave);
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className={styles.canvas}
      data-computational-matter
      data-matter-variant="microfield"
      data-matter-state={reducedMotion ? 'static' : 'active'}
      aria-hidden="true"
    />
  );
}
