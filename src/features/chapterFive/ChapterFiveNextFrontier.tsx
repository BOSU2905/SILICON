import { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollTrigger, useGSAP } from '../../motion/gsapSetup';
import {
  CHAPTER_FIVE_FINALE,
  CHAPTER_FIVE_OPENING,
  CHAPTER_FIVE_THEMES,
  type AiLocalityMode,
  type ChapterFiveStageId,
  type ChapterFiveThemeStageId,
  type SimResolutionMode,
} from './chapterFiveContent';
import { ChapterFiveSourcesDialog } from './ChapterFiveSourcesDialog';
import { ChapterFiveStaticVisual } from './ChapterFiveStaticVisual';
import { ChapterFiveThemeContent } from './ChapterFiveThemeContent';
import { ChapterFiveThemeRail } from './ChapterFiveThemeRail';
import {
  ComputationalFieldCanvas,
  type ComputationalFieldState,
} from './ComputationalFieldCanvas';
import { resolveAppUrl } from '../../utils/publicUrl';
import styles from './ChapterFiveNextFrontier.module.css';

export interface ChapterFiveNextFrontierProps {
  readonly embedded?: boolean;
  readonly reducedMotionOverride?: boolean;
  readonly onChapterEnter?: () => void;
  readonly onNavigatePreviousChapter?: () => void;
  readonly onReturnToOpening?: () => void;
}

const ORDERED_STAGES: readonly ChapterFiveStageId[] = [
  'opening',
  'ai-acceleration',
  'neural-rendering',
  'generative-ai',
  'real-time-simulation',
  'finale',
];

function interpretationForStage(stage: ChapterFiveStageId): string {
  if (stage === 'opening') {
    return CHAPTER_FIVE_OPENING.interpretationLabel;
  }
  if (stage === 'finale') {
    return CHAPTER_FIVE_FINALE.interpretationLabel;
  }
  const found = CHAPTER_FIVE_THEMES.find((t) => t.id === stage);
  return found?.visualInterpretationLabel ?? CHAPTER_FIVE_OPENING.interpretationLabel;
}

export default function ChapterFiveNextFrontier({
  embedded = false,
  reducedMotionOverride,
  onChapterEnter,
  onNavigatePreviousChapter,
  onReturnToOpening,
}: ChapterFiveNextFrontierProps = {}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const railProgressFillRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const onChapterEnterRef = useRef(onChapterEnter);
  onChapterEnterRef.current = onChapterEnter;

  const [systemReducedMotion, setSystemReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [isDesktopWide, setIsDesktopWide] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true,
  );
  const [inViewport, setInViewport] = useState(!embedded);
  const [activeStage, setActiveStage] = useState<ChapterFiveStageId>('opening');
  const [wakeSignal, setWakeSignal] = useState(0);
  const [sourcesOpen, setSourcesOpen] = useState(false);

  // Interactive probe state
  const [aiMode, setAiMode] = useState<AiLocalityMode>('global');
  const [neuralSplit, setNeuralSplit] = useState<number>(0.52);
  const [genStep, setGenStep] = useState<number>(0.35);
  const [simMode, setSimMode] = useState<SimResolutionMode>('global');

  const fieldStateRef = useRef<ComputationalFieldState>({
    progress: 0,
    aiMode: 'global',
    neuralSplit: 0.52,
    genStep: 0.35,
    simMode: 'global',
    settled: false,
  });

  const activeStageRef = useRef<ChapterFiveStageId>(activeStage);
  activeStageRef.current = activeStage;

  const reducedMotion = Boolean(reducedMotionOverride || systemReducedMotion);
  const useCompactLayout = reducedMotion || !isDesktopWide;

  // Keep fieldStateRef synchronized with React probe states and wake canvas if settled
  useEffect(() => {
    fieldStateRef.current.aiMode = aiMode;
    fieldStateRef.current.neuralSplit = neuralSplit;
    fieldStateRef.current.genStep = genStep;
    fieldStateRef.current.simMode = simMode;
    setWakeSignal((n) => n + 1);
  }, [aiMode, neuralSplit, genStep, simMode]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktopMq = window.matchMedia('(min-width: 1024px)');

    const syncMotion = () => setSystemReducedMotion(motionMq.matches);
    const syncWidth = () => setIsDesktopWide(desktopMq.matches);
    syncMotion();
    syncWidth();

    motionMq.addEventListener('change', syncMotion);
    desktopMq.addEventListener('change', syncWidth);
    return () => {
      motionMq.removeEventListener('change', syncMotion);
      desktopMq.removeEventListener('change', syncWidth);
    };
  }, []);

  // Viewport intersection gating (pauses Canvas rAF + hides bottom rail outside Chapter 05)
  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === 'undefined') {
      setInViewport(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const visible = entry.isIntersecting;
          setInViewport(visible);
          if (visible && entry.intersectionRatio >= 0.05) {
            onChapterEnterRef.current?.();
          }
        }
      },
      { threshold: [0.02, 0.05, 0.15] },
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  // Desktop bidirectional ScrollTrigger syncing normalized progress (0..5) + bottom rail fill
  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root || useCompactLayout) {
        return;
      }

      const updateProgressFromLayout = () => {
        const els = sectionRefs.current;
        const viewportCenter = window.innerHeight * 0.5;
        const centers: number[] = [];
        for (let i = 0; i < ORDERED_STAGES.length; i += 1) {
          const el = els[i];
          if (!el) {
            return;
          }
          const rect = el.getBoundingClientRect();
          centers.push(rect.top + rect.height * 0.5);
        }

        let p = 0;
        if (centers[0] >= viewportCenter) {
          p = 0;
        } else if (centers[centers.length - 1] <= viewportCenter) {
          p = ORDERED_STAGES.length - 1;
        } else {
          for (let i = 0; i < centers.length - 1; i += 1) {
            const c0 = centers[i];
            const c1 = centers[i + 1];
            if (c0 <= viewportCenter && viewportCenter <= c1 && c0 !== c1) {
              const frac = Math.max(0, Math.min(1, (viewportCenter - c0) / (c1 - c0)));
              p = i + frac;
              break;
            }
          }
        }

        const prevSettled = fieldStateRef.current.settled;
        fieldStateRef.current.progress = p;
        if (prevSettled && p < 4.88) {
          setWakeSignal((n) => n + 1);
        }

        if (railProgressFillRef.current) {
          const ratio = Math.max(0, Math.min(1, p / 5));
          railProgressFillRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
        }

        const nextIdx =
          p >= 4.42
            ? 5
            : Math.max(0, Math.min(4, Math.round(p)));
        const nextStage = ORDERED_STAGES[nextIdx];
        if (nextStage !== activeStageRef.current) {
          activeStageRef.current = nextStage;
          setActiveStage(nextStage);
        }
      };

      const st = ScrollTrigger.create({
        id: 'ch05-continuous-field',
        trigger: root,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: updateProgressFromLayout,
        onRefresh: updateProgressFromLayout,
      });

      updateProgressFromLayout();

      return () => {
        st.kill();
      };
    },
    { scope: rootRef, dependencies: [useCompactLayout] },
  );

  // Compact / reduced-motion section observation for bottom rail sync (zero ScrollTrigger pin/scrub)
  useEffect(() => {
    if (!useCompactLayout || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue;
          }
          const idx = sectionRefs.current.indexOf(entry.target as HTMLElement);
          if (idx >= 0) {
            const nextStage = ORDERED_STAGES[idx];
            if (nextStage !== activeStageRef.current) {
              activeStageRef.current = nextStage;
              setActiveStage(nextStage);
            }
            if (railProgressFillRef.current) {
              railProgressFillRef.current.style.transform = `scaleX(${(idx / 5).toFixed(4)})`;
            }
          }
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: 0.05 },
    );

    for (const section of sectionRefs.current) {
      if (section) {
        observer.observe(section);
      }
    }

    return () => observer.disconnect();
  }, [useCompactLayout]);

  const handleSelectTheme = useCallback(
    (_id: ChapterFiveThemeStageId, sectionDomId: string) => {
      const target = document.getElementById(sectionDomId);
      if (!target) {
        return;
      }
      target.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    },
    [reducedMotion],
  );

  const handleReturnToOpening = useCallback(() => {
    if (onReturnToOpening) {
      onReturnToOpening();
      return;
    }
    const openingEl = document.getElementById('ch05-opening');
    if (openingEl) {
      openingEl.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  }, [onReturnToOpening, reducedMotion]);

  const showStickyCanvas = !useCompactLayout;

  return (
    <div
      ref={rootRef}
      className={styles.chapterRoot}
      data-ch05-prototype="05a-hybrid"
      data-ch05-embedded={embedded ? 'true' : 'false'}
      data-ch05-stage={activeStage}
      data-ch05-layout={useCompactLayout ? 'compact' : 'sticky'}
      data-ch05-reduced-motion={reducedMotion ? 'true' : 'false'}
    >
      {showStickyCanvas && (
        <div className={styles.desktopStickyStage} aria-hidden="true">
          <ComputationalFieldCanvas
            fieldStateRef={fieldStateRef}
            activeStage={activeStage}
            aiMode={aiMode}
            neuralSplit={neuralSplit}
            genStep={genStep}
            simMode={simMode}
            interpretationLabel={interpretationForStage(activeStage)}
            reducedMotion={reducedMotion}
            activeInViewport={inViewport}
            wakeSignal={wakeSignal}
          />
        </div>
      )}

      <div
        className={
          showStickyCanvas ? styles.narrativeTrack : styles.narrativeTrackCompact
        }
      >
        {/* 00. OPENING */}
        <section
          id="ch05-opening"
          ref={(el) => {
            sectionRefs.current[0] = el;
          }}
          className={styles.stageBand}
          data-ch05-section="opening"
        >
          <div className={styles.themeInnerGrid}>
            <header className={styles.openingPanel}>
              <p className={styles.sectionEyebrow}>{CHAPTER_FIVE_OPENING.eyebrow}</p>
              <h1 className={styles.openingHeadline}>
                {CHAPTER_FIVE_OPENING.headline}
              </h1>
              <p className={styles.openingLead}>{CHAPTER_FIVE_OPENING.lead}</p>
              <p className={styles.openingBridge}>
                {CHAPTER_FIVE_OPENING.bridgeToFirstTheme}
              </p>

              <div className={styles.openingActionRow}>
                <span className={styles.scrollCueLabel}>
                  {CHAPTER_FIVE_OPENING.scrollCue}
                </span>
                {embedded && onNavigatePreviousChapter ? (
                  <button
                    type="button"
                    className={styles.actionBtn}
                    onClick={onNavigatePreviousChapter}
                    data-ch05-opening-prev
                  >
                    ← CHAPTER 04
                  </button>
                ) : (
                  <a href={resolveAppUrl()} className={styles.actionLink}>
                    ← SILICON
                  </a>
                )}
              </div>
            </header>

            {useCompactLayout && (
              <figure className={styles.compactFigure}>
                <ChapterFiveStaticVisual
                  stageId="opening"
                  aiMode={aiMode}
                  neuralSplit={neuralSplit}
                  genStep={genStep}
                  simMode={simMode}
                  className={styles.compactSvg}
                />
                <figcaption className={styles.compactCaption}>
                  {CHAPTER_FIVE_OPENING.interpretationLabel}
                </figcaption>
              </figure>
            )}
          </div>
        </section>

        {/* 01..04 INTERCONNECTED FRONTIERS */}
        {CHAPTER_FIVE_THEMES.map((theme, idx) => (
          <section
            key={theme.id}
            id={`ch05-theme-${theme.id}`}
            ref={(el) => {
              sectionRefs.current[idx + 1] = el;
            }}
            className={styles.stageBand}
            data-ch05-section={theme.id}
          >
            <ChapterFiveThemeContent
              theme={theme}
              showInlineVisual={useCompactLayout}
              aiMode={aiMode}
              neuralSplit={neuralSplit}
              genStep={genStep}
              simMode={simMode}
              onChangeAiMode={setAiMode}
              onChangeNeuralSplit={setNeuralSplit}
              onChangeGenStep={setGenStep}
              onChangeSimMode={setSimMode}
            />
          </section>
        ))}

        {/* 05. FINALE & DOCUMENTARY CLOSURE */}
        <section
          id="ch05-theme-finale"
          ref={(el) => {
            sectionRefs.current[5] = el;
          }}
          className={styles.finaleBand}
          data-ch05-section="finale"
        >
          <div className={styles.themeInnerGrid}>
            <article className={styles.finalePanel}>
              <p className={styles.sectionEyebrow}>{CHAPTER_FIVE_FINALE.eyebrow}</p>
              <p className={styles.finaleLead}>{CHAPTER_FIVE_FINALE.lead}</p>
              <p className={styles.finaleBody}>{CHAPTER_FIVE_FINALE.body}</p>
              <p className={styles.finaleThesis} data-ch05-thesis>
                {CHAPTER_FIVE_FINALE.thesis}
              </p>

              <div className={styles.actionBar}>
                <button
                  type="button"
                  className={styles.actionBtn}
                  onClick={handleReturnToOpening}
                  data-ch05-return-opening
                >
                  RETURN TO OPENING ↑
                </button>
                {embedded && onNavigatePreviousChapter ? (
                  <button
                    type="button"
                    className={styles.actionBtn}
                    onClick={onNavigatePreviousChapter}
                    data-ch05-return-ch04
                  >
                    ← CHAPTER 04
                  </button>
                ) : (
                  <a href={resolveAppUrl('?prototype=04ab')} className={styles.actionLink}>
                    ← CHAPTER 04
                  </a>
                )}
                <button
                  type="button"
                  className={styles.actionBtn}
                  onClick={() => setSourcesOpen(true)}
                  data-ch05-open-sources
                >
                  SOURCES & ARCHIVE
                </button>
              </div>
            </article>

            {useCompactLayout && (
              <figure className={styles.compactFigure}>
                <ChapterFiveStaticVisual
                  stageId="finale"
                  aiMode={aiMode}
                  neuralSplit={neuralSplit}
                  genStep={genStep}
                  simMode={simMode}
                  className={styles.compactSvg}
                />
                <figcaption className={styles.compactCaption}>
                  {CHAPTER_FIVE_FINALE.interpretationLabel}
                </figcaption>
              </figure>
            )}
          </div>
        </section>
      </div>

      <ChapterFiveThemeRail
        visible={inViewport}
        activeStage={activeStage}
        progressFillRef={railProgressFillRef}
        onSelectTheme={handleSelectTheme}
      />

      <ChapterFiveSourcesDialog
        open={sourcesOpen}
        onClose={() => setSourcesOpen(false)}
      />
    </div>
  );
}
