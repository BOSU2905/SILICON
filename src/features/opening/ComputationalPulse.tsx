import { useEffect, useRef, type RefObject } from 'react';
import styles from './ComputationalPulse.module.css';

interface ComputationalPulseProps {
  readonly reducedMotion: boolean;
  readonly scrollProgressRef: RefObject<number>;
}

interface PulseCell {
  readonly xNorm: number;
  readonly yNorm: number;
  readonly baseSize: number;
  readonly depth: number;
  readonly seed: number;
}

function getTodayTextZoneAttenuation(xNorm: number, yNorm: number): number {
  // Keep luminance restrained behind left-aligned ACT 04 / TODAY / caption block for WCAG AA legibility
  if (xNorm > 0.06 && xNorm < 0.62 && yNorm > 0.32 && yNorm < 0.7) {
    const dx = Math.abs(xNorm - 0.32) / 0.3;
    const dy = Math.abs(yNorm - 0.51) / 0.19;
    const radial = Math.min(1, Math.hypot(dx, dy));
    return 0.2 + radial * 0.45;
  }
  // Gently emphasize right half transitioning into contemporary domains
  return xNorm > 0.62 ? 1.18 : 0.92;
}

function buildPulseMatrix(): readonly PulseCell[] {
  const cells: PulseCell[] = [];
  const cols = 32;
  const rows = 26;

  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const seed = (r * 29 + c * 19 + 3) * 0.6180339;
      const xNorm = 0.03 + (c / (cols - 1)) * 0.94;
      const yNorm = 0.04 + (r / (rows - 1)) * 0.92;

      // Deterministic sparsity near outermost left/top/bottom margins preserves editorial negative space
      const edgeFade =
        Math.sin((c / (cols - 1)) * Math.PI) *
        Math.sin((r / (rows - 1)) * Math.PI);
      const structureGate = Math.sin(seed * 7.1) * Math.cos(seed * 3.7);
      if (edgeFade < 0.14 && structureGate < 0.1) {
        continue;
      }

      cells.push({
        xNorm,
        yNorm,
        baseSize: (c + r * 3) % 6 === 0 ? 2.25 : 1.5,
        depth: 0.45 + ((c * 3 + r) % 4) * 0.18,
        seed,
      });
    }
  }

  return cells;
}

const PULSE_MATRIX = buildPulseMatrix();

export function ComputationalPulse({
  reducedMotion,
  scrollProgressRef,
}: ComputationalPulseProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sweepRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) {
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    let width = root.clientWidth || 720;
    let height = root.clientHeight || 900;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let inView = false;
    let rafId = 0;
    let time = reducedMotion ? 1.6 : 0;
    let smoothedScroll = scrollProgressRef.current ?? 0;

    const renderFrame = () => {
      const targetScroll = scrollProgressRef.current ?? 0;
      smoothedScroll += (targetScroll - smoothedScroll) * (reducedMotion ? 1 : 0.12);

      const phaseShift = time * 1.15 + smoothedScroll * 4.2;
      // Pulse focal origin glides slightly rightward into the discipline strip as visitor scrolls
      const originX = 0.72 + smoothedScroll * 0.1;
      const originY = 0.49;

      if (sweepRef.current && !reducedMotion) {
        const sweepShift = -18 + smoothedScroll * 36 + Math.sin(time * 0.55) * 4;
        const sweepAlpha = 0.34 + 0.24 * Math.sin(phaseShift * 0.65);
        sweepRef.current.style.transform = `translate3d(${sweepShift.toFixed(2)}%, 0, 0)`;
        sweepRef.current.style.opacity = sweepAlpha.toFixed(3);
      }

      ctx.clearRect(0, 0, width, height);

      // Subtle architectural vertical hairline register ticks on right edge of field
      const aspect = height > 0 ? width / height : 1;

      for (const cell of PULSE_MATRIX) {
        const attenuation = getTodayTextZoneAttenuation(cell.xNorm, cell.yNorm);
        const dx = (cell.xNorm - originX) * aspect;
        const dy = cell.yNorm - originY;
        const dist = Math.hypot(dx, dy);

        // Primary radial computational wavefront + subtle secondary echo + directional horizontal carrier
        const wavePrimary = Math.sin(dist * 17.5 - phaseShift * 1.8);
        const waveSecondary = Math.sin(dist * 29.0 - phaseShift * 2.4 + 1.1);
        const directionalSweep = Math.exp(
          -Math.pow((cell.xNorm - (0.35 + smoothedScroll * 0.52)) * 3.8, 2),
        );

        const ridge = Math.max(0, wavePrimary * 0.68 + waveSecondary * 0.32);
        const crestFactor = Math.pow(ridge, 2.2);

        const pushPx = reducedMotion ? 0 : crestFactor * 2.1 * cell.depth;
        const dirX = dist > 0.001 ? dx / dist : 0;
        const dirY = dist > 0.001 ? dy / dist : 0;

        const px = Math.round(cell.xNorm * width + dirX * pushPx);
        const py = Math.round(cell.yNorm * height + dirY * pushPx);

        const baseFloor = 0.055 + cell.depth * 0.055;
        const waveBoost = crestFactor * 0.44 + directionalSweep * 0.14;
        const alpha = Math.min(0.64, (baseFloor + waveBoost) * attenuation);

        if (alpha < 0.025) {
          continue;
        }

        const dotSize = crestFactor > 0.56 ? cell.baseSize + 0.75 : cell.baseSize;
        ctx.fillStyle = `rgba(212, 215, 221, ${alpha.toFixed(3)})`;
        ctx.fillRect(px, py, dotSize, dotSize);
      }

      // Delicate top/bottom computational register ticks (non-HUD structural depth cues)
      const tickBaseX = Math.round(width * 0.72);
      const tickAlpha = 0.075 + 0.06 * Math.sin(phaseShift);
      ctx.fillStyle = `rgba(229, 231, 235, ${tickAlpha.toFixed(3)})`;
      for (let i = -3; i <= 3; i += 1) {
        const tx = tickBaseX + i * 26;
        if (tx > width * 0.25 && tx < width * 0.94) {
          ctx.fillRect(tx, Math.round(height * 0.14), 1, 8);
          ctx.fillRect(tx, Math.round(height * 0.85), 1, 8);
        }
      }
    };

    const handleResize = () => {
      width = root.clientWidth || 720;
      height = root.clientHeight || 900;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      renderFrame();
    };

    handleResize();

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(root);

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
      renderFrame();
      rafId = window.requestAnimationFrame(tick);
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
      { threshold: 0.02 },
    );

    intersectionObserver.observe(root);

    if (!reducedMotion && inView) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, [reducedMotion, scrollProgressRef]);

  return (
    <div
      ref={rootRef}
      className={styles.root}
      data-computational-pulse
      data-pulse-state={reducedMotion ? 'static' : 'active'}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className={styles.canvas} />
      <div ref={sweepRef} className={styles.lightSweep} />
      <div className={styles.contrastGuard} />
    </div>
  );
}
