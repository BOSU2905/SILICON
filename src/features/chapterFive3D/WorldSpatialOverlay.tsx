import type { ReactNode } from 'react';
import { CHAPTER_FIVE_FINALE } from '../chapterFive/chapterFiveContent';
import type { WorldAnnotationItem } from './annotations/worldAnnotations';
import { WorldNavigationCompass } from './WorldNavigationCompass';
import {
  getWorldDefinition,
  type AiLocalityMode,
  type NeuralViewMode,
  type SimResolutionMode,
  type WorldId,
} from './worldTypes';
import styles from './WorldSpatialOverlay.module.css';

export interface WorldSpatialOverlayProps {
  readonly activeWorld: WorldId;
  readonly annotations: readonly WorldAnnotationItem[];
  readonly isCompactFallback: boolean;
  readonly aiMode: AiLocalityMode;
  readonly neuralMode: NeuralViewMode;
  readonly genStep: number;
  readonly genPaused: boolean;
  readonly genSliderRef: React.RefObject<HTMLInputElement | null>;
  readonly genReadoutRef: React.RefObject<HTMLSpanElement | null>;
  readonly simMode: SimResolutionMode;
  readonly isTransitioning: boolean;
  readonly hasRecoverableWebGLError?: boolean;
  readonly onRetryWebGL?: () => void;
  readonly fallbackVisual?: ReactNode;
  readonly onChangeAiMode: (mode: AiLocalityMode) => void;
  readonly onChangeNeuralMode: (mode: NeuralViewMode) => void;
  readonly onScrubGenStep: (stepT: number) => void;
  readonly onResumeGenLoop: () => void;
  readonly onChangeSimMode: (mode: SimResolutionMode) => void;
  readonly onSelectWorld: (next: WorldId) => void;
  readonly onOpenSources: () => void;
  readonly onNavigatePreviousChapter?: () => void;
  readonly onReturnToOpening?: () => void;
}

export function WorldSpatialOverlay({
  activeWorld,
  annotations,
  isCompactFallback,
  aiMode,
  neuralMode,
  genStep,
  genPaused,
  genSliderRef,
  genReadoutRef,
  simMode,
  isTransitioning,
  hasRecoverableWebGLError = false,
  onRetryWebGL,
  fallbackVisual,
  onChangeAiMode,
  onChangeNeuralMode,
  onScrubGenStep,
  onResumeGenLoop,
  onChangeSimMode,
  onSelectWorld,
  onOpenSources,
  onNavigatePreviousChapter,
  onReturnToOpening,
}: WorldSpatialOverlayProps) {
  const def = getWorldDefinition(activeWorld);
  const isFinale = activeWorld === 'finale';
  const initialPct = Math.round((1 - genStep) * 100);

  return (
    <div
      className={styles.overlayLayer}
      data-ch05b-overlay
      data-world={activeWorld}
    >
      {/* Top Row: Prominent Accessible World Copy (left) + Single Clear Route Back (right) */}
      <header className={styles.topRow}>
        {!isFinale ? (
          <div className={styles.worldIdentityBlock} data-ch05b-world-copy>
            <h1 className={styles.worldHeading}>{def.spatialTitle}</h1>
            <p className={styles.worldThesis}>{def.thesis}</p>
          </div>
        ) : (
          <div />
        )}

        <div className={styles.topUtilityGroup} data-ch05b-top-utility>
          {hasRecoverableWebGLError && onRetryWebGL ? (
            <button
              type="button"
              className={styles.retryBtn}
              onClick={onRetryWebGL}
              data-ch05b-retry-3d
            >
              RETRY 3D SCENE
            </button>
          ) : null}
          {onNavigatePreviousChapter ? (
            <button
              type="button"
              className={styles.utilityBtn}
              onClick={onNavigatePreviousChapter}
              data-ch05b-back-ch04
            >
              ← CHAPTER 04
            </button>
          ) : (
            <span className={styles.prototypeTag}>PROTOTYPE 05B</span>
          )}
        </div>
      </header>

      {/* Interactive SVG fallback layer for <768px & prefers-reduced-motion */}
      {fallbackVisual ? (
        <div className={styles.fallbackVisualWrap} data-ch05b-svg-fallback>
          {fallbackVisual}
        </div>
      ) : null}

      {/* Compact component glossary on mobile/reduced-motion fallbacks (hidden on WebGL desktop) */}
      {isCompactFallback && annotations.length > 0 ? (
        <ul
          className={styles.compactGlossary}
          aria-label="Key components shown"
          data-ch05b-fallback-glossary
        >
          {annotations.map((item) => (
            <li key={item.id} className={styles.compactGlossaryItem}>
              <h2 className={styles.compactGlossaryTitle}>{item.title}</h2>
              <p className={styles.compactGlossaryDesc}>{item.description}</p>
            </li>
          ))}
        </ul>
      ) : null}

      {/* Spatial Finale Center-Lower Thesis & Minimal Actions (No Redundant Ch04 Button) */}
      {isFinale ? (
        <section
          className={styles.finaleBand}
          aria-label="Chapter 05 Convergent Horizon Finale"
          data-ch05b-finale
        >
          <h1 className={styles.finaleThesis}>{CHAPTER_FIVE_FINALE.thesis}</h1>

          <div className={styles.finaleActions}>
            {onReturnToOpening ? (
              <button
                type="button"
                className={styles.finaleActionBtn}
                onClick={onReturnToOpening}
                data-ch05b-return-opening
              >
                RETURN TO OPENING
              </button>
            ) : null}

            <button
              type="button"
              className={styles.finaleActionBtn}
              onClick={onOpenSources}
              data-ch05b-open-sources
            >
              SOURCES &amp; ARCHIVE
            </button>
          </div>
        </section>
      ) : null}

      {/* Slim Contextual Control Bar + Simplified Bottom Spatial Compass */}
      <footer className={styles.bottomZone} data-ch05b-bottom-zone>
        {activeWorld === 'ai-acceleration' ? (
          <div
            className={styles.contextualControlBar}
            role="group"
            aria-label="Memory locality comparison"
            data-ch05b-ai-controls
          >
            <button
              type="button"
              className={styles.modeBtn}
              aria-pressed={aiMode === 'global'}
              onClick={() => onChangeAiMode('global')}
              data-ch05b-mode-global
            >
              GLOBAL STREAM
            </button>
            <button
              type="button"
              className={styles.modeBtn}
              aria-pressed={aiMode === 'sram'}
              onClick={() => onChangeAiMode('sram')}
              data-ch05b-mode-sram
            >
              SRAM TILED
            </button>
          </div>
        ) : null}

        {activeWorld === 'neural-rendering' ? (
          <div
            className={styles.contextualControlBar}
            role="group"
            aria-label="Sparse rays versus reconstructed surface"
            data-ch05b-neural-controls
          >
            <button
              type="button"
              className={styles.modeBtn}
              aria-pressed={neuralMode === 'raw'}
              onClick={() => onChangeNeuralMode('raw')}
              data-ch05b-neural-raw
            >
              RAW RAYS
            </button>
            <button
              type="button"
              className={styles.modeBtn}
              aria-pressed={neuralMode === 'reconstructed'}
              onClick={() => onChangeNeuralMode('reconstructed')}
              data-ch05b-neural-reconstructed
            >
              RECONSTRUCTED
            </button>
          </div>
        ) : null}

        {activeWorld === 'generative-ai' ? (
          <div className={styles.scrubberDock} data-ch05b-gen-controls>
            <span className={styles.scrubberEndTag} aria-hidden="true">
              t = 1.0
            </span>
            <input
              ref={genSliderRef}
              type="range"
              min={0}
              max={100}
              step={1}
              defaultValue={initialPct}
              aria-label="Denoising step t from 1.0 to 0.0"
              className={styles.scrubberRange}
              onInput={(e) => {
                const rawVal = Number(e.currentTarget.value);
                onScrubGenStep(1 - rawVal / 100);
              }}
              onChange={(e) => {
                const rawVal = Number(e.currentTarget.value);
                onScrubGenStep(1 - rawVal / 100);
              }}
              data-ch05b-gen-slider
            />
            <span className={styles.scrubberEndTag} aria-hidden="true">
              0.0
            </span>
            <span
              ref={genReadoutRef}
              className={styles.scrubberReadout}
              data-ch05b-gen-value
            >
              t = {genStep.toFixed(2)}
            </span>
            {genPaused ? (
              <button
                type="button"
                className={styles.resumeBtn}
                onClick={onResumeGenLoop}
                data-ch05b-gen-resume
              >
                RESUME LOOP
              </button>
            ) : null}
          </div>
        ) : null}

        {activeWorld === 'real-time-simulation' ? (
          <div
            className={styles.contextualControlBar}
            role="group"
            aria-label="Simulation resolution scale"
            data-ch05b-sim-controls
          >
            <button
              type="button"
              className={styles.modeBtn}
              aria-pressed={simMode === 'global'}
              onClick={() => onChangeSimMode('global')}
              data-ch05b-sim-global
            >
              GLOBAL GRID
            </button>
            <button
              type="button"
              className={styles.modeBtn}
              aria-pressed={simMode === 'downscale'}
              onClick={() => onChangeSimMode('downscale')}
              data-ch05b-sim-downscale
            >
              LOCAL DOWNSCALE
            </button>
          </div>
        ) : null}

        <WorldNavigationCompass
          activeWorld={activeWorld}
          isTransitioning={isTransitioning}
          onSelectWorld={onSelectWorld}
        />
      </footer>
    </div>
  );
}
