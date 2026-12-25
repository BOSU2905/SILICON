import type {
  AiLocalityMode,
  ChapterFiveThemeSection,
  SimResolutionMode,
} from './chapterFiveContent';
import { ChapterFiveInteractionControls } from './ChapterFiveInteractionControls';
import { ChapterFiveStaticVisual } from './ChapterFiveStaticVisual';
import styles from './ChapterFiveNextFrontier.module.css';

interface ChapterFiveThemeContentProps {
  readonly theme: ChapterFiveThemeSection;
  readonly showInlineVisual: boolean;
  readonly aiMode: AiLocalityMode;
  readonly neuralSplit: number;
  readonly genStep: number;
  readonly simMode: SimResolutionMode;
  readonly onChangeAiMode: (mode: AiLocalityMode) => void;
  readonly onChangeNeuralSplit: (value: number) => void;
  readonly onChangeGenStep: (value: number) => void;
  readonly onChangeSimMode: (mode: SimResolutionMode) => void;
}

export function ChapterFiveThemeContent({
  theme,
  showInlineVisual,
  aiMode,
  neuralSplit,
  genStep,
  simMode,
  onChangeAiMode,
  onChangeNeuralSplit,
  onChangeGenStep,
  onChangeSimMode,
}: ChapterFiveThemeContentProps) {
  return (
    <div className={styles.themeInnerGrid}>
      <article className={styles.editorialPanel}>
        <p className={styles.sectionEyebrow}>{theme.eyebrow}</p>
        <h2 className={styles.themeHeading}>{theme.title}</h2>
        <p className={styles.themeLead}>{theme.message}</p>

        <div className={styles.proseGroup}>
          {theme.body.map((paragraph, idx) => (
            <p key={`${theme.id}-p-${idx}`} className={styles.proseParagraph}>
              {paragraph}
            </p>
          ))}
        </div>

        <dl className={styles.epistemicList} aria-label={`${theme.title} research maturity`}>
          {theme.epistemicPoints.map((pt) => (
            <div key={`${theme.id}-${pt.tag}`} className={styles.epistemicRow}>
              <dt className={styles.epistemicTag}>{pt.tag}</dt>
              <dd className={styles.epistemicDesc}>{pt.summary}</dd>
            </div>
          ))}
        </dl>

        <p className={styles.srVisualSummary} id={`${theme.id}-sr-desc`}>
          {theme.screenReaderSummary}
        </p>

        <ChapterFiveInteractionControls
          themeId={theme.id}
          hintText={theme.interactionHint}
          aiMode={aiMode}
          neuralSplit={neuralSplit}
          genStep={genStep}
          simMode={simMode}
          onChangeAiMode={onChangeAiMode}
          onChangeNeuralSplit={onChangeNeuralSplit}
          onChangeGenStep={onChangeGenStep}
          onChangeSimMode={onChangeSimMode}
        />
      </article>

      {showInlineVisual && (
        <figure className={styles.compactFigure} aria-describedby={`${theme.id}-sr-desc`}>
          <ChapterFiveStaticVisual
            stageId={theme.id}
            aiMode={aiMode}
            neuralSplit={neuralSplit}
            genStep={genStep}
            simMode={simMode}
            className={styles.compactSvg}
          />
          <figcaption className={styles.compactCaption}>
            {theme.visualInterpretationLabel}
          </figcaption>
        </figure>
      )}
    </div>
  );
}
