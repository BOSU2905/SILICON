import { useEffect, useRef, type MutableRefObject } from 'react';
import type {
  AiLocalityMode,
  ChapterFiveStageId,
  SimResolutionMode,
} from './chapterFiveContent';
import styles from './ComputationalFieldCanvas.module.css';

export interface ComputationalFieldState {
  progress: number;
  aiMode: AiLocalityMode;
  neuralSplit: number;
  genStep: number;
  simMode: SimResolutionMode;
  settled: boolean;
}

interface ComputationalFieldCanvasProps {
  readonly fieldStateRef: MutableRefObject<ComputationalFieldState>;
  readonly activeStage: ChapterFiveStageId;
  readonly aiMode: AiLocalityMode;
  readonly neuralSplit: number;
  readonly genStep: number;
  readonly simMode: SimResolutionMode;
  readonly interpretationLabel: string;
  readonly reducedMotion: boolean;
  readonly activeInViewport: boolean;
  readonly wakeSignal: number;
}

const NODE_COUNT = 1680;
const TAU = Math.PI * 2;
const SETTLE_EPSILON = 0.00045;

interface PreallocatedFieldBuffers {
  readonly curX: Float32Array;
  readonly curY: Float32Array;
  readonly velX: Float32Array;
  readonly velY: Float32Array;
  readonly seed: Float32Array;
  readonly role: Uint8Array;
  readonly latticeX: Float32Array;
  readonly latticeY: Float32Array;
  readonly matrixGlobalX: Float32Array;
  readonly matrixGlobalY: Float32Array;
  readonly matrixSramX: Float32Array;
  readonly matrixSramY: Float32Array;
  readonly neuralX: Float32Array;
  readonly neuralY: Float32Array;
  readonly genNoiseX: Float32Array;
  readonly genNoiseY: Float32Array;
  readonly genStructX: Float32Array;
  readonly genStructY: Float32Array;
  readonly flowX: Float32Array;
  readonly flowY: Float32Array;
  readonly horizonX: Float32Array;
  readonly horizonY: Float32Array;
}

function hash01(i: number, salt: number): number {
  const x = Math.sin((i + 1) * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function buildFieldBuffers(): PreallocatedFieldBuffers {
  const curX = new Float32Array(NODE_COUNT);
  const curY = new Float32Array(NODE_COUNT);
  const velX = new Float32Array(NODE_COUNT);
  const velY = new Float32Array(NODE_COUNT);
  const seed = new Float32Array(NODE_COUNT);
  const role = new Uint8Array(NODE_COUNT);

  const latticeX = new Float32Array(NODE_COUNT);
  const latticeY = new Float32Array(NODE_COUNT);
  const matrixGlobalX = new Float32Array(NODE_COUNT);
  const matrixGlobalY = new Float32Array(NODE_COUNT);
  const matrixSramX = new Float32Array(NODE_COUNT);
  const matrixSramY = new Float32Array(NODE_COUNT);
  const neuralX = new Float32Array(NODE_COUNT);
  const neuralY = new Float32Array(NODE_COUNT);
  const genNoiseX = new Float32Array(NODE_COUNT);
  const genNoiseY = new Float32Array(NODE_COUNT);
  const genStructX = new Float32Array(NODE_COUNT);
  const genStructY = new Float32Array(NODE_COUNT);
  const flowX = new Float32Array(NODE_COUNT);
  const flowY = new Float32Array(NODE_COUNT);
  const horizonX = new Float32Array(NODE_COUNT);
  const horizonY = new Float32Array(NODE_COUNT);

  const cols = 42;
  const rows = Math.ceil(NODE_COUNT / cols);

  for (let i = 0; i < NODE_COUNT; i += 1) {
    const s1 = hash01(i, 1);
    const s2 = hash01(i, 2);
    const s3 = hash01(i, 3);
    seed[i] = s1;
    role[i] = i % 4;

    const c = i % cols;
    const r = Math.floor(i / cols);

    // Stage 0: Balanced parallel lattice framed cleanly in right/center focal field
    const lx = 0.43 + (c / (cols - 1)) * 0.51;
    const ly = 0.14 + (r / (rows - 1)) * 0.68;
    latticeX[i] = lx;
    latticeY[i] = ly;
    curX[i] = lx;
    curY[i] = ly;

    // Stage 1: AI Acceleration (Outer HBM streams + 2x2 internal SRAM matrix tiles)
    const isBus = i < 420;
    if (isBus) {
      const topLane = i % 2 === 0;
      matrixGlobalX[i] = 0.42 + s1 * 0.53;
      matrixGlobalY[i] = topLane ? 0.17 + s2 * 0.065 : 0.725 + s2 * 0.065;
      // Under SRAM TILED: outer bus drains closer to matrix cache border
      const quadCol = i % 2;
      const quadRow = Math.floor((i % 4) / 2);
      matrixSramX[i] = 0.54 + quadCol * 0.16 + (s1 - 0.5) * 0.11;
      matrixSramY[i] = 0.32 + quadRow * 0.24 + (s2 - 0.5) * 0.14;
    } else {
      const blockIdx = i % 4;
      const bx = blockIdx % 2;
      const by = Math.floor(blockIdx / 2);
      const localCol = Math.floor(i / 4) % 14;
      const localRow = Math.floor(i / 56) % 12;
      const gx = 0.49 + bx * 0.21 + (localCol / 13) * 0.17;
      const gy = 0.28 + by * 0.23 + (localRow / 11) * 0.16;
      matrixGlobalX[i] = gx;
      matrixGlobalY[i] = gy;
      // SRAM TILED pulls 4 blocks tightly inside on-chip cache footprint
      matrixSramX[i] = 0.535 + bx * 0.16 + (localCol / 13) * 0.13;
      matrixSramY[i] = 0.315 + by * 0.195 + (localRow / 11) * 0.145;
    }

    // Stage 2: Neural Rendering — architectural prism / faceted silicon relief silhouette
    const facet = i % 3;
    const u = s1;
    const v = s2;
    if (facet === 0) {
      // Swept primary plane
      neuralX[i] = 0.46 + u * 0.42;
      neuralY[i] = 0.54 - u * 0.22 + (v - 0.5) * 0.26 * (1 - u * 0.35);
    } else if (facet === 1) {
      // Central prism core
      const angle = u * TAU;
      const rad = 0.04 + Math.sqrt(v) * 0.17;
      neuralX[i] = 0.67 + Math.cos(angle) * rad * 1.15;
      neuralY[i] = 0.48 + Math.sin(angle) * rad * 0.88;
    } else {
      // Architectural contour strata lines
      const rib = (i % 7) / 6;
      neuralX[i] = 0.48 + u * 0.39;
      neuralY[i] = 0.24 + rib * 0.48 + Math.sin(u * Math.PI * 2) * 0.025;
    }

    // Stage 3: Generative AI — isotropic latent scatter vs condensed architectural planes
    genNoiseX[i] = 0.44 + s1 * 0.5;
    genNoiseY[i] = 0.16 + s2 * 0.66;
    const slice = i % 3;
    const ring = i % 18;
    const px = 0.49 + ((i % 24) / 23) * 0.36;
    const py = 0.26 + ((Math.floor(i / 24) % 14) / 13) * 0.42;
    const sliceShiftX = (slice - 1) * 0.032;
    const sliceShiftY = (slice - 1) * -0.024;
    genStructX[i] = px + sliceShiftX + (ring % 2 === 0 ? 0.004 : -0.004);
    genStructY[i] = py + sliceShiftY + (s3 - 0.5) * 0.012;

    // Stage 4: Flow starting coords
    flowX[i] = 0.42 + s1 * 0.53;
    flowY[i] = 0.15 + s2 * 0.68;

    // Stage 5: Finale calm horizon (bookend echo of Opening dots across lower-mid band)
    const hx = 0.08 + ((i % 120) / 119) * 0.84 + (s1 - 0.5) * 0.008;
    const hy = 0.72 + Math.sin(hx * Math.PI * 3) * 0.025 + (s2 - 0.5) * 0.065;
    horizonX[i] = hx;
    horizonY[i] = hy;
  }

  return {
    curX,
    curY,
    velX,
    velY,
    seed,
    role,
    latticeX,
    latticeY,
    matrixGlobalX,
    matrixGlobalY,
    matrixSramX,
    matrixSramY,
    neuralX,
    neuralY,
    genNoiseX,
    genNoiseY,
    genStructX,
    genStructY,
    flowX,
    flowY,
    horizonX,
    horizonY,
  };
}

export function ComputationalFieldCanvas({
  fieldStateRef,
  activeStage,
  aiMode,
  neuralSplit,
  genStep,
  simMode,
  interpretationLabel,
  reducedMotion,
  activeInViewport,
  wakeSignal,
}: ComputationalFieldCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const buffersRef = useRef<PreallocatedFieldBuffers | null>(null);
  const pointerNormRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -10,
    y: -10,
    active: false,
  });

  if (!buffersRef.current) {
    buffersRef.current = buildFieldBuffers();
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = hostRef.current;
    const buffers = buffersRef.current;
    if (!canvas || !host || !buffers) {
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    let width = host.clientWidth || window.innerWidth;
    let height = host.clientHeight || window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resizeCanvas = () => {
      width = host.clientWidth || window.innerWidth;
      height = host.clientHeight || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
    };

    resizeCanvas();
    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(resizeCanvas)
        : null;
    resizeObserver?.observe(host);

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') {
        return;
      }
      const rect = host.getBoundingClientRect();
      if (
        rect.width <= 0 ||
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      ) {
        pointerNormRef.current.active = false;
        return;
      }
      pointerNormRef.current.x = (e.clientX - rect.left) / rect.width;
      pointerNormRef.current.y = (e.clientY - rect.top) / rect.height;
      pointerNormRef.current.active = true;
    };

    const handlePointerLeave = () => {
      pointerNormRef.current.active = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('blur', handlePointerLeave);
    document.addEventListener('pointerleave', handlePointerLeave);

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const renderFrame = (now: number) => {
      rafId = 0;
      if (!activeInViewport || document.hidden) {
        return;
      }

      const dt = Math.min(Math.max((now - lastTime) / 1000, 0.001), 0.05);
      lastTime = now;
      if (!reducedMotion) {
        elapsed += dt;
      }

      const st = fieldStateRef.current;
      const p = Math.max(0, Math.min(5, st.progress));

      // Compute smooth continuous stage weights w0..w5 summing cleanly to 1.0
      const baseStage = Math.min(4, Math.floor(p));
      const frac = smoothstep(0, 1, p - baseStage);
      const w0 = baseStage === 0 ? 1 - frac : 0;
      const w1 = baseStage === 0 ? frac : baseStage === 1 ? 1 - frac : 0;
      const w2 = baseStage === 1 ? frac : baseStage === 2 ? 1 - frac : 0;
      const w3 = baseStage === 2 ? frac : baseStage === 3 ? 1 - frac : 0;
      const w4 = baseStage === 3 ? frac : baseStage === 4 ? 1 - frac : 0;
      const w5 = baseStage === 4 ? frac : p >= 5 ? 1 : 0;

      const sramMix = st.aiMode === 'sram' ? 1 : 0;
      const splitThresholdX = 0.43 + st.neuralSplit * 0.51;
      const genNoiseMix = Math.max(0, Math.min(1, st.genStep));
      const isDownscale = st.simMode === 'downscale';

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const springRate = reducedMotion ? 1 : 1 - Math.exp(-9.5 * dt);
      let maxSpeedSq = 0;

      // Subtle global matrix & simulation backdrop lines when in AI / Sim stages
      if (w1 > 0.05) {
        ctx.save();
        ctx.strokeStyle = `rgba(212, 215, 221, ${(w1 * (sramMix > 0.5 ? 0.24 : 0.14)).toFixed(3)})`;
        ctx.lineWidth = 1;
        const padX = lerp(0.47, 0.515, sramMix) * width;
        const padY = lerp(0.255, 0.295, sramMix) * height;
        const boxW = lerp(0.42, 0.34, sramMix) * width;
        const boxH = lerp(0.45, 0.39, sramMix) * height;
        ctx.strokeRect(padX, padY, boxW, boxH);
        ctx.restore();
      }

      if (w2 > 0.08) {
        // Vertical neural split curtain hairline
        const sx = splitThresholdX * width;
        ctx.save();
        ctx.strokeStyle = `rgba(242, 242, 240, ${(w2 * 0.62).toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(sx, height * 0.15);
        ctx.lineTo(sx, height * 0.83);
        ctx.stroke();
        ctx.restore();
      }

      if (w3 > 0.08) {
        // Explanatory spacetime slice boxes behind Generative AI latent stage
        ctx.save();
        ctx.lineWidth = 1;
        for (let slice = 0; slice < 3; slice += 1) {
          const shiftX = (slice - 1) * 0.032 * width;
          const shiftY = (slice - 1) * -0.024 * height;
          ctx.strokeStyle =
            slice === 2
              ? `rgba(242, 242, 240, ${(w3 * 0.28).toFixed(3)})`
              : `rgba(184, 187, 194, ${(w3 * 0.14).toFixed(3)})`;
          ctx.strokeRect(
            0.475 * width + shiftX,
            0.23 * height + shiftY,
            0.39 * width,
            0.48 * height,
          );
        }
        ctx.restore();
      }

      if (w4 > 0.08) {
        // Coarse global atmospheric grid vs localized downscale box
        ctx.save();
        ctx.strokeStyle = `rgba(184, 187, 194, ${(w4 * 0.11).toFixed(3)})`;
        ctx.lineWidth = 1;
        for (let c = 0; c <= 5; c += 1) {
          const gx = (0.43 + (c / 5) * 0.51) * width;
          ctx.beginPath();
          ctx.moveTo(gx, 0.14 * height);
          ctx.lineTo(gx, 0.83 * height);
          ctx.stroke();
        }
        for (let r = 0; r <= 4; r += 1) {
          const gy = (0.14 + (r / 4) * 0.69) * height;
          ctx.beginPath();
          ctx.moveTo(0.43 * width, gy);
          ctx.lineTo(0.94 * width, gy);
          ctx.stroke();
        }
        if (isDownscale) {
          ctx.strokeStyle = `rgba(242, 242, 240, ${(w4 * 0.44).toFixed(3)})`;
          ctx.strokeRect(0.58 * width, 0.30 * height, 0.22 * width, 0.34 * height);
        }
        ctx.restore();
      }

      const ptr = pointerNormRef.current;

      for (let i = 0; i < NODE_COUNT; i += 1) {
        const s = buffers.seed[i];
        let tx = 0;
        let ty = 0;

        if (w0 > 0) {
          const driftY = reducedMotion ? 0 : Math.sin(elapsed * 0.9 + s * TAU) * 0.004;
          tx += buffers.latticeX[i] * w0;
          ty += (buffers.latticeY[i] + driftY) * w0;
        }

        if (w1 > 0) {
          const mixX = lerp(buffers.matrixGlobalX[i], buffers.matrixSramX[i], sramMix);
          const mixY = lerp(buffers.matrixGlobalY[i], buffers.matrixSramY[i], sramMix);
          const waveSpeed = sramMix > 0.5 ? 2.4 : 1.05;
          const busShift =
            i < 420 && !reducedMotion
              ? ((elapsed * 0.14 * waveSpeed + s) % 1) * (1 - sramMix) * 0.035
              : 0;
          tx += (mixX + busShift) * w1;
          ty += mixY * w1;
        }

        if (w2 > 0) {
          const nx = buffers.neuralX[i];
          const ny = buffers.neuralY[i];
          const isRawSide = nx < splitThresholdX;
          if (isRawSide && i % 4 !== 0 && w2 > 0.45 && w1 < 0.35 && w3 < 0.35) {
            // Keep sparse raw density authentic on left of split curtain
            tx += nx * w2;
            ty += ny * w2;
          } else {
            const jx =
              isRawSide && !reducedMotion
                ? Math.sin(elapsed * 5.2 + s * 40) * 0.0045
                : 0;
            const jy =
              isRawSide && !reducedMotion
                ? Math.cos(elapsed * 4.8 + s * 40) * 0.0045
                : 0;
            tx += (nx + jx) * w2;
            ty += (ny + jy) * w2;
          }
        }

        if (w3 > 0) {
          const gx = lerp(buffers.genStructX[i], buffers.genNoiseX[i], genNoiseMix);
          const gy = lerp(buffers.genStructY[i], buffers.genNoiseY[i], genNoiseMix);
          const thermalX =
            !reducedMotion && genNoiseMix > 0.05
              ? Math.sin(elapsed * 3.1 + s * 25) * 0.007 * genNoiseMix
              : 0;
          const thermalY =
            !reducedMotion && genNoiseMix > 0.05
              ? Math.cos(elapsed * 2.7 + s * 31) * 0.007 * genNoiseMix
              : 0;
          tx += (gx + thermalX) * w3;
          ty += (gy + thermalY) * w3;
        }

        if (w4 > 0) {
          // Advect persistent simulation nodes inside curl-like vector field
          let fx = buffers.flowX[i];
          let fy = buffers.flowY[i];
          if (!reducedMotion && w4 > 0.15) {
            const localZone =
              isDownscale &&
              fx >= 0.58 &&
              fx <= 0.80 &&
              fy >= 0.30 &&
              fy <= 0.64;
            const freq = localZone ? 14.5 : 6.2;
            const speed = localZone ? 0.095 : 0.055;
            const angle =
              Math.sin(fx * freq + elapsed * 0.55) * 1.45 +
              Math.cos(fy * freq - elapsed * 0.4) * 1.45;
            let vx = Math.cos(angle) * speed;
            let vy = Math.sin(angle) * speed;

            if (ptr.active) {
              const dxp = fx - ptr.x;
              const dyp = fy - ptr.y;
              const distSq = dxp * dxp + dyp * dyp;
              if (distSq < 0.016 && distSq > 1e-6) {
                const dist = Math.sqrt(distSq);
                const push = (1 - dist / 0.126) * 0.085;
                vx += (dyp / dist) * push;
                vy += (-dxp / dist) * push;
              }
            }

            fx += vx * dt;
            fy += vy * dt;

            if (fx < 0.42 || fx > 0.95 || fy < 0.14 || fy > 0.83) {
              fx = 0.43 + hash01(i, Math.floor(elapsed) + 7) * 0.51;
              fy = 0.15 + hash01(i, Math.floor(elapsed) + 19) * 0.67;
            }
            buffers.flowX[i] = fx;
            buffers.flowY[i] = fy;
          }
          tx += fx * w4;
          ty += fy * w4;
        }

        if (w5 > 0) {
          tx += buffers.horizonX[i] * w5;
          ty += buffers.horizonY[i] * w5;
        }

        const prevX = buffers.curX[i];
        const prevY = buffers.curY[i];
        const nextX = lerp(prevX, tx, springRate);
        const nextY = lerp(prevY, ty, springRate);
        const stepVx = nextX - prevX;
        const stepVy = nextY - prevY;
        buffers.velX[i] = stepVx;
        buffers.velY[i] = stepVy;
        buffers.curX[i] = nextX;
        buffers.curY[i] = nextY;

        const sq = stepVx * stepVx + stepVy * stepVy;
        if (sq > maxSpeedSq) {
          maxSpeedSq = sq;
        }

        // Cull sparse raw samples on Neural stage left of split hairline cleanly
        if (w2 > 0.55 && buffers.neuralX[i] < splitThresholdX && i % 4 !== 0) {
          continue;
        }
        // Cull sparse horizon on Finale so final canvas stays quiet & airy
        if (w5 > 0.72 && i % 3 !== 0) {
          continue;
        }

        const px = nextX * width;
        const py = nextY * height;

        // Luminance & point size vary meaningfully by active morphology
        let alpha = 0.42;
        let radius = 1.4;

        if (w1 > 0.35) {
          const busFade = i < 420 && sramMix > 0.5 ? 0.24 : 0.78;
          const tilePulse =
            i >= 420 && !reducedMotion
              ? 0.45 + 0.42 * (0.5 + 0.5 * Math.sin(elapsed * (sramMix > 0.5 ? 5 : 2) + (i % 4)))
              : 0.55;
          alpha = i < 420 ? busFade * 0.65 : tilePulse;
          radius = i >= 420 && sramMix > 0.5 ? 1.85 : 1.35;
        } else if (w2 > 0.35) {
          const reconstructed = buffers.neuralX[i] >= splitThresholdX;
          alpha = reconstructed ? 0.78 : 0.42;
          radius = reconstructed ? 1.85 : 1.25;
        } else if (w3 > 0.35) {
          alpha = 0.28 + (1 - genNoiseMix) * 0.56;
          radius = 1.2 + (1 - genNoiseMix) * 0.75;
        } else if (w4 > 0.35) {
          const inLocal =
            isDownscale &&
            nextX >= 0.58 &&
            nextX <= 0.80 &&
            nextY >= 0.30 &&
            nextY <= 0.64;
          alpha = inLocal ? 0.86 : 0.44;
          radius = inLocal ? 1.6 : 1.3;
        } else if (w5 > 0.45) {
          alpha = 0.24 + (i % 4 === 0 ? 0.26 : 0.08);
          radius = i % 4 === 0 ? 1.9 : 1.2;
        } else {
          alpha = 0.26 + (i % 5 === 0 ? 0.36 : 0.1);
          radius = i % 5 === 0 ? 1.8 : 1.25;
        }

        if (w4 > 0.3 && !reducedMotion) {
          // Subtle trajectory streak for physical streamlines
          const trailX = px - stepVx * width * 3.8;
          const trailY = py - stepVy * height * 3.8;
          ctx.strokeStyle = `rgba(212, 215, 221, ${(alpha * 0.58).toFixed(3)})`;
          ctx.lineWidth = radius * 0.9;
          ctx.beginPath();
          ctx.moveTo(trailX, trailY);
          ctx.lineTo(px, py);
          ctx.stroke();
        } else {
          ctx.fillStyle = `rgba(242, 242, 240, ${alpha.toFixed(3)})`;
          ctx.fillRect(px - radius * 0.5, py - radius * 0.5, radius * 1.4, radius * 1.4);
        }
      }

      // Auto-stop rAF once settled in quiet Finale or reducedMotion static paint
      const inQuietFinale = p >= 4.92;
      const shouldStop = reducedMotion || (inQuietFinale && maxSpeedSq < SETTLE_EPSILON * SETTLE_EPSILON);
      st.settled = shouldStop;

      if (!shouldStop) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const startLoop = () => {
      if (rafId !== 0 || !activeInViewport || document.hidden) {
        return;
      }
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(renderFrame);
    };

    const stopLoop = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    startLoop();

    return () => {
      stopLoop();
      resizeObserver?.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('blur', handlePointerLeave);
      document.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [activeInViewport, fieldStateRef, reducedMotion, wakeSignal]);

  const splitSvgX = Math.round(430 + neuralSplit * 510);

  return (
    <div ref={hostRef} className={styles.fieldHost} data-ch05-field>
      <canvas
        ref={canvasRef}
        className={styles.canvas}
        aria-hidden="true"
        data-ch05-canvas
      />

      {/* Declarative inline SVG stage annotations (zero React per-frame updates) */}
      <svg
        className={styles.svgOverlay}
        viewBox="0 0 1000 620"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {activeStage === 'ai-acceleration' && (
          <g fill="rgba(184, 187, 194, 0.72)" fontFamily="var(--font-tech)" fontSize="9.5" letterSpacing="1.8">
            <text x="435" y="100">HBM EXTERNAL STREAM</text>
            <text x={aiMode === 'sram' ? '520' : '475'} y={aiMode === 'sram' ? '174' : '152'}>
              {aiMode === 'sram' ? 'ON-CHIP SRAM TILE · ACTIVE' : 'MATRIX ARRAY · WAITING ON HBM'}
            </text>
          </g>
        )}

        {activeStage === 'neural-rendering' && (
          <g fill="rgba(212, 215, 221, 0.78)" fontFamily="var(--font-tech)" fontSize="9.5" letterSpacing="1.8">
            <text x="435" y="88">RAW SPARSE RAYS</text>
            <text x="790" y="88">NEURAL RECONSTRUCTED</text>
            <line
              x1={splitSvgX}
              y1="94"
              x2={splitSvgX}
              y2="512"
              stroke="rgba(242, 242, 240, 0.28)"
              strokeDasharray="3 5"
            />
          </g>
        )}

        {activeStage === 'generative-ai' && (
          <g fill="rgba(184, 187, 194, 0.74)" fontFamily="var(--font-tech)" fontSize="9.5" letterSpacing="1.8">
            <text x="445" y="114">LATENT STEP t = {genStep.toFixed(2)}</text>
            <text x="688" y="114">SPACETIME SLICE CONTEXT (EXPLANATORY)</text>
          </g>
        )}

        {activeStage === 'real-time-simulation' && (
          <g fill="rgba(184, 187, 194, 0.76)" fontFamily="var(--font-tech)" fontSize="9.5" letterSpacing="1.8">
            <text x="435" y="76">
              {simMode === 'downscale'
                ? '0.25 DEG GLOBAL + LOCALIZED DOWNSCALE REGION'
                : '0.25 DEG GLOBAL CONTINUUM FIELD'}
            </text>
          </g>
        )}
      </svg>

      <p className={styles.interpretationCaption} data-ch05-interpretation>
        {interpretationLabel}
      </p>
    </div>
  );
}
