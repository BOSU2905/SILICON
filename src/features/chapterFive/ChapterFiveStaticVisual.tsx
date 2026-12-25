import { useId } from 'react';
import type {
  AiLocalityMode,
  ChapterFiveStageId,
  SimResolutionMode,
} from './chapterFiveContent';

export interface ChapterFiveStaticVisualProps {
  readonly stageId: ChapterFiveStageId;
  readonly aiMode: AiLocalityMode;
  readonly neuralSplit: number;
  readonly genStep: number;
  readonly simMode: SimResolutionMode;
  readonly className?: string;
}

const STREAMLINES_GLOBAL = [
  'M 48 92 C 150 68, 240 120, 340 90 C 420 68, 495 96, 592 84',
  'M 48 164 C 155 138, 248 192, 348 162 C 430 138, 500 166, 592 152',
  'M 48 236 C 160 210, 250 264, 355 232 C 438 208, 505 238, 592 224',
  'M 48 308 C 165 280, 255 330, 360 300 C 445 278, 510 306, 592 292',
] as const;

const STREAMLINES_LOCAL = [
  'M 225 136 C 268 118, 305 154, 352 134 C 392 118, 415 144, 438 136',
  'M 225 170 C 262 194, 310 156, 354 180 C 390 198, 416 172, 438 176',
  'M 225 206 C 270 184, 308 228, 356 204 C 394 186, 414 214, 438 208',
  'M 225 242 C 265 262, 312 226, 358 248 C 392 264, 416 242, 438 244',
] as const;

export function ChapterFiveStaticVisual({
  stageId,
  aiMode,
  neuralSplit,
  genStep,
  simMode,
  className,
}: ChapterFiveStaticVisualProps) {
  const titleId = useId();
  const descId = useId();

  const splitX = Math.round(70 + neuralSplit * 500);
  const clipLeftId = `${titleId}-left`;
  const clipRightId = `${titleId}-right`;

  const renderStageBody = () => {
    if (stageId === 'opening') {
      const dots: { x: number; y: number; a: number }[] = [];
      for (let r = 0; r < 8; r += 1) {
        for (let c = 0; c < 14; c += 1) {
          dots.push({
            x: 84 + c * 36,
            y: 78 + r * 34,
            a: ((r + c) % 4 === 0 ? 0.8 : 0.34),
          });
        }
      }
      return (
        <>
          <title id={titleId}>Opening Parallel Lattice</title>
          <desc id={descId}>
            Equidistant monochrome dot lattice representing GPU parallel compute capacity entering Chapter 05.
          </desc>
          <g fill="none" stroke="rgba(229,231,235,0.12)" strokeWidth="1">
            <rect x="44" y="44" width="552" height="312" />
            <line x1="44" y1="200" x2="596" y2="200" strokeDasharray="3 6" />
          </g>
          {dots.map((d, i) => (
            <circle
              key={`op-${i}`}
              cx={d.x}
              cy={d.y}
              r={1.9}
              fill={`rgba(242,242,240,${d.a})`}
            />
          ))}
        </>
      );
    }

    if (stageId === 'ai-acceleration') {
      const isTiled = aiMode === 'sram';
      const tileOffsets = [
        { x: 146, y: 112 },
        { x: 256, y: 112 },
        { x: 146, y: 214 },
        { x: 256, y: 214 },
      ];
      return (
        <>
          <title id={titleId}>AI Acceleration Matrix and Memory Flow</title>
          <desc id={descId}>
            Conceptual diagram comparing {isTiled ? 'SRAM tiled on-chip matrix compute' : 'global HBM streaming traffic'} across parallel arrays.
          </desc>
          <g stroke="rgba(229,231,235,0.18)" fill="none" strokeWidth="1">
            <rect x="42" y="42" width="556" height="316" />
            <rect
              x="126"
              y="88"
              width="244"
              height="224"
              stroke={isTiled ? 'rgba(212,215,221,0.72)' : 'rgba(229,231,235,0.22)'}
              strokeDasharray={isTiled ? undefined : '4 4'}
            />
          </g>
          {/* HBM outer lanes */}
          <g
            stroke={isTiled ? 'rgba(184,187,194,0.2)' : 'rgba(242,242,240,0.68)'}
            strokeWidth={isTiled ? 1.2 : 2.2}
          >
            <line x1="42" y1="68" x2="598" y2="68" strokeDasharray="8 6" />
            <line x1="42" y1="332" x2="598" y2="332" strokeDasharray="8 6" />
            <line x1="398" y1="145" x2="560" y2="145" />
            <line x1="398" y1="255" x2="560" y2="255" />
          </g>
          {tileOffsets.map((t, idx) => (
            <g key={`tile-${idx}`}>
              <rect
                x={t.x}
                y={t.y}
                width="90"
                height="74"
                fill={isTiled ? 'rgba(242,242,240,0.09)' : 'rgba(242,242,240,0.03)'}
                stroke={isTiled ? 'rgba(242,242,240,0.72)' : 'rgba(229,231,235,0.28)'}
                strokeWidth="1"
              />
              {[0, 1, 2, 3].map((row) =>
                [0, 1, 2, 3].map((col) => (
                  <rect
                    key={`cell-${idx}-${row}-${col}`}
                    x={t.x + 12 + col * 19}
                    y={t.y + 11 + row * 15}
                    width="9"
                    height="9"
                    fill={
                      isTiled
                        ? 'rgba(242,242,240,0.88)'
                        : (row + col) % 2 === 0
                          ? 'rgba(184,187,194,0.42)'
                          : 'rgba(184,187,194,0.16)'
                    }
                  />
                )),
              )}
            </g>
          ))}
          <g fill="rgba(184,187,194,0.82)" fontFamily="var(--font-tech)" fontSize="11" letterSpacing="1.6">
            <text x="54" y="61">HBM EXTERNAL STREAM</text>
            <text x="134" y="103">ON-CHIP SRAM TILE</text>
            <text x="412" y="136">{isTiled ? 'MODE: SRAM TILED (LOW I/O WAIT)' : 'MODE: GLOBAL HBM STREAM'}</text>
          </g>
        </>
      );
    }

    if (stageId === 'neural-rendering') {
      const sparseDots: { x: number; y: number; r: number }[] = [];
      for (let i = 0; i < 68; i += 1) {
        const seed = (i + 1) * 19.37;
        const px = 110 + ((Math.sin(seed * 2.1) * 0.5 + 0.5) * 420);
        const py = 86 + ((Math.cos(seed * 3.4) * 0.5 + 0.5) * 228);
        sparseDots.push({ x: px, y: py, r: i % 3 === 0 ? 2.2 : 1.5 });
      }
      return (
        <>
          <title id={titleId}>Neural Rendering Sparse to Reconstructed Split</title>
          <desc id={descId}>
            Split scientific diagram contrasting raw sparse physical ray hits on the left with dense learned surface reconstruction on the right at {Math.round(neuralSplit * 100)} percent split.
          </desc>
          <defs>
            <clipPath id={clipLeftId}>
              <rect x="42" y="42" width={Math.max(0, splitX - 42)} height="316" />
            </clipPath>
            <clipPath id={clipRightId}>
              <rect x={splitX} y="42" width={Math.max(0, 598 - splitX)} height="316" />
            </clipPath>
          </defs>
          <rect x="42" y="42" width="556" height="316" fill="none" stroke="rgba(229,231,235,0.18)" />

          {/* Left side: Raw sparse ray samples */}
          <g clipPath={`url(#${clipLeftId})`}>
            <polygon
              points="160,296 285,112 415,152 480,296"
              fill="none"
              stroke="rgba(184,187,194,0.22)"
              strokeDasharray="3 5"
            />
            {sparseDots.map((d, idx) => (
              <circle
                key={`nr-s-${idx}`}
                cx={d.x}
                cy={d.y}
                r={d.r}
                fill="rgba(212,215,221,0.52)"
              />
            ))}
          </g>

          {/* Right side: Reconstructed surfaces */}
          <g clipPath={`url(#${clipRightId})`}>
            <polygon
              points="160,296 285,112 415,152 480,296"
              fill="rgba(242,242,240,0.14)"
              stroke="rgba(242,242,240,0.88)"
              strokeWidth="1.5"
            />
            <polygon
              points="285,112 340,296 480,296 415,152"
              fill="rgba(212,215,221,0.24)"
              stroke="rgba(242,242,240,0.6)"
            />
            <line x1="210" y1="240" x2="430" y2="240" stroke="rgba(242,242,240,0.38)" />
            <line x1="245" y1="185" x2="410" y2="185" stroke="rgba(242,242,240,0.32)" />
          </g>

          <line
            x1={splitX}
            y1="42"
            x2={splitX}
            y2="358"
            stroke="rgba(242,242,240,0.88)"
            strokeWidth="1.5"
          />
          <g fill="rgba(184,187,194,0.85)" fontFamily="var(--font-tech)" fontSize="11" letterSpacing="1.6">
            <text x="58" y="64">RAW SPARSE RAYS</text>
            <text x="454" y="64">NEURAL RECONSTRUCTED</text>
          </g>
        </>
      );
    }

    if (stageId === 'generative-ai') {
      const coherence = Math.max(0, Math.min(1, 1 - genStep));
      const nodes: { x: number; y: number; a: number }[] = [];
      for (let i = 0; i < 84; i += 1) {
        const s = (i + 1) * 13.73;
        const noiseX = 110 + ((Math.sin(s * 1.9) * 0.5 + 0.5) * 420);
        const noiseY = 82 + ((Math.cos(s * 2.7) * 0.5 + 0.5) * 236);
        const col = i % 12;
        const row = Math.floor(i / 12);
        const targetX = 165 + col * 28;
        const targetY = 122 + row * 24;
        nodes.push({
          x: noiseX + (targetX - noiseX) * coherence,
          y: noiseY + (targetY - noiseY) * coherence,
          a: 0.34 + coherence * 0.56,
        });
      }
      return (
        <>
          <title id={titleId}>Generative AI Latent Denoising and Spacetime Slices</title>
          <desc id={descId}>
            Conceptual diagram of latent denoising at step t={genStep.toFixed(2)} accompanied by explanatory spacetime patch planes behind the active slice.
          </desc>
          <rect x="42" y="42" width="556" height="316" fill="none" stroke="rgba(229,231,235,0.18)" />
          {/* Explanatory temporal slices */}
          <g fill="none" stroke="rgba(184,187,194,0.22)" strokeWidth="1" strokeDasharray="3 4">
            <rect x="190" y="78" width="290" height="196" />
            <rect x="170" y="94" width="290" height="196" />
            <rect x="150" y="110" width="290" height="196" stroke="rgba(242,242,240,0.52)" strokeDasharray="none" />
          </g>
          {nodes.map((n, i) => (
            <circle
              key={`gen-${i}`}
              cx={n.x}
              cy={n.y}
              r={1.7 + coherence * 0.9}
              fill={`rgba(242,242,240,${n.a})`}
            />
          ))}
          <g fill="rgba(184,187,194,0.85)" fontFamily="var(--font-tech)" fontSize="11" letterSpacing="1.6">
            <text x="58" y="64">DENOISE STEP t = {genStep.toFixed(2)}</text>
            <text x="366" y="64">SPACETIME PATCH CONTEXT (T0..T2)</text>
          </g>
        </>
      );
    }

    if (stageId === 'real-time-simulation') {
      const downscaled = simMode === 'downscale';
      return (
        <>
          <title id={titleId}>Real-Time and AI-Augmented Physical Simulation</title>
          <desc id={descId}>
            Continuum vector streamlines illustrating {downscaled ? 'localized fine-resolution neural downscaling over a coarse physical grid' : 'global coarse grid simulation streamlines'}.
          </desc>
          <rect x="42" y="42" width="556" height="316" fill="none" stroke="rgba(229,231,235,0.18)" />
          {/* Coarse global grid */}
          <g stroke="rgba(184,187,194,0.14)" strokeWidth="1">
            {[1, 2, 3, 4].map((c) => (
              <line key={`gx-${c}`} x1={42 + c * 111} y1="42" x2={42 + c * 111} y2="358" />
            ))}
            {[1, 2, 3].map((r) => (
              <line key={`gy-${r}`} x1="42" y1={42 + r * 79} x2="598" y2={42 + r * 79} />
            ))}
          </g>
          {STREAMLINES_GLOBAL.map((d, idx) => (
            <path
              key={`sg-${idx}`}
              d={d}
              fill="none"
              stroke="rgba(212,215,221,0.5)"
              strokeWidth="1.4"
            />
          ))}
          {downscaled && (
            <g>
              <rect
                x="212"
                y="112"
                width="238"
                height="156"
                fill="rgba(242,242,240,0.04)"
                stroke="rgba(242,242,240,0.72)"
                strokeWidth="1.1"
              />
              {STREAMLINES_LOCAL.map((d, idx) => (
                <path
                  key={`sl-${idx}`}
                  d={d}
                  fill="none"
                  stroke="rgba(242,242,240,0.9)"
                  strokeWidth="1.7"
                />
              ))}
            </g>
          )}
          <g fill="rgba(184,187,194,0.85)" fontFamily="var(--font-tech)" fontSize="11" letterSpacing="1.6">
            <text x="58" y="64">
              {downscaled ? '0.25 DEG GLOBAL + KM LOCAL DOWNSCALE' : '0.25 DEG GLOBAL GRID CONTINUUM'}
            </text>
          </g>
        </>
      );
    }

    // finale
    const horizonPoints = Array.from({ length: 24 }, (_, idx) => ({
      x: 78 + idx * 21,
      y: 204 + Math.sin(idx * 0.45) * 6,
      r: idx % 4 === 0 ? 2.4 : 1.5,
      a: 0.28 + ((idx % 3) * 0.16),
    }));
    return (
      <>
        <title id={titleId}>Convergent Horizon Finale</title>
        <desc id={descId}>
          Minimal horizontal field of monochrome points at rest, echoing SILICON Opening.
        </desc>
        <rect x="42" y="42" width="556" height="316" fill="none" stroke="rgba(229,231,235,0.12)" />
        <line x1="60" y1="204" x2="580" y2="204" stroke="rgba(229,231,235,0.18)" strokeWidth="1" />
        {horizonPoints.map((p, i) => (
          <circle
            key={`fin-${i}`}
            cx={p.x}
            cy={p.y}
            r={p.r}
            fill={`rgba(242,242,240,${p.a})`}
          />
        ))}
      </>
    );
  };

  return (
    <svg
      viewBox="0 0 640 400"
      role="img"
      aria-labelledby={`${titleId} ${descId}`}
      className={className}
      width={640}
      height={400}
    >
      {renderStageBody()}
    </svg>
  );
}
