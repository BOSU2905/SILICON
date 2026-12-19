import {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  useState,
  type Ref,
} from 'react';
import styles from './ChapterTransition.module.css';

export type ChapterTransitionKey = 'ch01' | 'ch02' | 'ch03' | 'ch04' | 'ch05';

interface ChapterTransitionProps {
  readonly id?: string;
  readonly chapterLabel: string;
  readonly title: string;
  readonly innerRef?: Ref<HTMLDivElement>;
  readonly dataAttr?: ChapterTransitionKey;
  readonly isBlocking?: boolean;
}

const CH01_PARTICLES = [
  { x: 110, y: 150, r: 1.8, slow: true },
  { x: 240, y: 740, r: 2.2, slow: false },
  { x: 350, y: 310, r: 1.5, slow: true },
  { x: 470, y: 610, r: 2.1, slow: false },
  { x: 610, y: 180, r: 1.7, slow: true },
  { x: 740, y: 770, r: 2.4, slow: false },
  { x: 890, y: 140, r: 1.6, slow: true },
  { x: 1020, y: 690, r: 2.0, slow: false },
  { x: 1160, y: 250, r: 2.5, slow: true },
  { x: 1310, y: 580, r: 1.6, slow: false },
  { x: 1460, y: 190, r: 2.2, slow: true },
  { x: 180, y: 450, r: 1.9, slow: false },
  { x: 540, y: 430, r: 1.5, slow: true },
  { x: 830, y: 410, r: 1.7, slow: false },
  { x: 1210, y: 460, r: 2.0, slow: true },
  { x: 1420, y: 410, r: 1.6, slow: false },
  { x: 390, y: 810, r: 2.1, slow: true },
  { x: 1090, y: 120, r: 1.8, slow: false },
  { x: 1370, y: 760, r: 2.3, slow: true },
  { x: 660, y: 280, r: 1.9, slow: false },
  { x: 940, y: 560, r: 1.6, slow: true },
  { x: 290, y: 590, r: 2.2, slow: false },
  { x: 1260, y: 150, r: 1.7, slow: true },
  { x: 700, y: 640, r: 1.8, slow: false },
] as const;

const CH02_PARTICLES = [
  { x: 190, y: 150, r: 2.2, group: 'a' },
  { x: 1410, y: 170, r: 2.2, group: 'b' },
  { x: 240, y: 740, r: 2.1, group: 'b' },
  { x: 1360, y: 720, r: 2.1, group: 'a' },
  { x: 380, y: 240, r: 1.8, group: 'a' },
  { x: 1220, y: 240, r: 1.8, group: 'b' },
  { x: 390, y: 650, r: 1.9, group: 'b' },
  { x: 1210, y: 650, r: 1.9, group: 'a' },
  { x: 580, y: 340, r: 2.4, group: 'a' },
  { x: 1020, y: 340, r: 2.4, group: 'b' },
  { x: 590, y: 560, r: 2.1, group: 'b' },
  { x: 1010, y: 560, r: 2.1, group: 'a' },
  { x: 800, y: 185, r: 1.7, group: 'a' },
  { x: 800, y: 715, r: 1.7, group: 'b' },
  { x: 460, y: 450, r: 2.0, group: 'a' },
  { x: 1140, y: 450, r: 2.0, group: 'b' },
  { x: 675, y: 245, r: 1.6, group: 'b' },
  { x: 925, y: 245, r: 1.6, group: 'a' },
  { x: 675, y: 655, r: 1.6, group: 'a' },
  { x: 925, y: 655, r: 1.6, group: 'b' },
  { x: 295, y: 450, r: 2.3, group: 'b' },
  { x: 1305, y: 450, r: 2.3, group: 'a' },
] as const;

const CH03_SWEEP_LINES = [
  { top: '14%', width: '42%', height: '1px', duration: '12s', delay: '-3s' },
  { top: '24%', width: '54%', height: '1.5px', duration: '15s', delay: '-8s' },
  { top: '35%', width: '60%', height: '1px', duration: '11s', delay: '-2s' },
  { top: '46%', width: '66%', height: '1.5px', duration: '16s', delay: '-10s' },
  { top: '57%', width: '52%', height: '1px', duration: '13s', delay: '-5s' },
  { top: '67%', width: '58%', height: '1.5px', duration: '14s', delay: '-12s' },
  { top: '77%', width: '44%', height: '1px', duration: '12.5s', delay: '-6s' },
  { top: '87%', width: '40%', height: '1px', duration: '15.5s', delay: '-1s' },
] as const;

const CH04_CIRCUIT_PATHS = [
  'M 90 220 H 410 L 460 270 H 710',
  'M 1510 260 H 1180 L 1130 310 H 890',
  'M 160 680 H 470 L 520 630 H 760',
  'M 1440 650 H 1130 L 1080 600 H 840',
  'M 290 120 V 350 H 540',
  'M 1310 780 V 550 H 1060',
] as const;

const CH04_CIRCUIT_PADS = [
  { x: 710, y: 270 },
  { x: 890, y: 310 },
  { x: 760, y: 630 },
  { x: 840, y: 600 },
  { x: 540, y: 350 },
  { x: 1060, y: 550 },
] as const;

const CH05_NEURAL_NODES = [
  { x: 320, y: 240, r: 2.8 },
  { x: 540, y: 370, r: 3.2 },
  { x: 420, y: 620, r: 2.6 },
  { x: 760, y: 250, r: 3.0 },
  { x: 800, y: 460, r: 3.6 },
  { x: 840, y: 670, r: 2.8 },
  { x: 1080, y: 320, r: 3.2 },
  { x: 1260, y: 540, r: 3.0 },
  { x: 1120, y: 710, r: 2.5 },
] as const;

const CH05_NEURAL_EDGES = [
  [0, 1],
  [0, 3],
  [1, 2],
  [1, 4],
  [2, 5],
  [3, 4],
  [3, 6],
  [4, 5],
  [4, 6],
  [4, 7],
  [5, 8],
  [6, 7],
  [7, 8],
] as const;

function renderAtmosphere(chapter: ChapterTransitionKey) {
  if (chapter === 'ch01') {
    return (
      <svg
        className={styles.atmosphereSvg}
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
      >
        {CH01_PARTICLES.map((p, idx) => (
          <circle
            key={`ch01-p-${idx}`}
            cx={p.x}
            cy={p.y}
            r={p.r}
            className={p.slow ? styles.ch01DotSlow : styles.ch01DotDrift}
          />
        ))}
      </svg>
    );
  }

  if (chapter === 'ch02') {
    return (
      <svg
        className={styles.atmosphereSvg}
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <circle cx="800" cy="450" r="210" className={styles.ch02FieldRing} />
        <circle cx="800" cy="450" r="340" className={styles.ch02FieldRingOuter} />
        {CH02_PARTICLES.map((p, idx) => (
          <circle
            key={`ch02-p-${idx}`}
            cx={p.x}
            cy={p.y}
            r={p.r}
            className={p.group === 'a' ? styles.ch02GatherA : styles.ch02GatherB}
          />
        ))}
      </svg>
    );
  }

  if (chapter === 'ch03') {
    return (
      <div className={styles.ch03LineField}>
        {CH03_SWEEP_LINES.map((line, idx) => (
          <span
            key={`ch03-line-${idx}`}
            className={styles.ch03SweepLine}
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
    );
  }

  if (chapter === 'ch04') {
    return (
      <svg
        className={styles.atmosphereSvg}
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
      >
        {CH04_CIRCUIT_PATHS.map((d, idx) => (
          <g key={`ch04-trace-${idx}`}>
            <path d={d} className={styles.ch04TraceBase} />
            <path d={d} className={styles.ch04TracePulse} />
          </g>
        ))}
        {CH04_CIRCUIT_PADS.map((pad, idx) => (
          <circle
            key={`ch04-pad-${idx}`}
            cx={pad.x}
            cy={pad.y}
            r="2.4"
            className={styles.ch04TerminalPad}
          />
        ))}
      </svg>
    );
  }

  return (
    <svg
      className={styles.atmosphereSvg}
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
    >
      {CH05_NEURAL_EDGES.map(([a, b], idx) => (
        <g key={`ch05-edge-${idx}`}>
          <line
            x1={CH05_NEURAL_NODES[a].x}
            y1={CH05_NEURAL_NODES[a].y}
            x2={CH05_NEURAL_NODES[b].x}
            y2={CH05_NEURAL_NODES[b].y}
            className={styles.ch05NeuralEdge}
          />
          <line
            x1={CH05_NEURAL_NODES[a].x}
            y1={CH05_NEURAL_NODES[a].y}
            x2={CH05_NEURAL_NODES[b].x}
            y2={CH05_NEURAL_NODES[b].y}
            className={styles.ch05NeuralFlow}
          />
        </g>
      ))}
      {CH05_NEURAL_NODES.map((n, idx) => (
        <circle
          key={`ch05-node-${idx}`}
          cx={n.x}
          cy={n.y}
          r={n.r}
          className={styles.ch05NeuralNode}
        />
      ))}
    </svg>
  );
}

export const ChapterTransition = forwardRef<HTMLElement, ChapterTransitionProps>(
  function ChapterTransition(
    { id, chapterLabel, title, innerRef, dataAttr = 'ch01', isBlocking = false },
    ref,
  ) {
    const localRef = useRef<HTMLElement | null>(null);
    const [isAtmosphereActive, setIsAtmosphereActive] = useState(false);

    const setMergedRef = useCallback(
      (node: HTMLElement | null) => {
        localRef.current = node;
        if (typeof ref === 'function') {
          ref(node);
        } else if (ref) {
          ref.current = node;
        }
      },
      [ref],
    );

    useEffect(() => {
      const target = localRef.current;
      if (!target || typeof IntersectionObserver === 'undefined') {
        setIsAtmosphereActive(true);
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            setIsAtmosphereActive(entry.isIntersecting);
          }
        },
        { threshold: 0.02 },
      );

      observer.observe(target);
      return () => {
        observer.disconnect();
      };
    }, []);

    return (
      <aside
        ref={setMergedRef}
        id={id}
        className={styles.chapterReveal}
        data-chapter-reveal={dataAttr}
        data-atmosphere-active={isAtmosphereActive ? 'true' : 'false'}
        data-transition-blocking={isBlocking ? 'true' : 'false'}
        aria-label={`${chapterLabel} — ${title}`}
      >
        <div
          className={styles.atmosphere}
          data-chapter-atmosphere={dataAttr}
          aria-hidden="true"
        >
          {renderAtmosphere(dataAttr)}
        </div>

        <div
          ref={innerRef}
          className={styles.chapterRevealInner}
          data-chapter-reveal-inner={dataAttr}
        >
          <p className={styles.chapterRevealLabel} data-chapter-reveal-label={dataAttr}>
            {chapterLabel}
          </p>
          <h2 className={styles.chapterRevealTitle} data-chapter-reveal-title={dataAttr}>
            {title}
          </h2>
        </div>
      </aside>
    );
  },
);
