import { useId, type CSSProperties } from 'react';
import type {
  AiLocalityMode,
  ChapterFiveThemeSection,
  SimResolutionMode,
} from './chapterFiveContent';
import styles from './ChapterFiveInteractionControls.module.css';

interface ChapterFiveInteractionControlsProps {
  readonly themeId: ChapterFiveThemeSection['id'];
  readonly hintText: string;
  readonly aiMode: AiLocalityMode;
  readonly neuralSplit: number;
  readonly genStep: number;
  readonly simMode: SimResolutionMode;
  readonly onChangeAiMode: (mode: AiLocalityMode) => void;
  readonly onChangeNeuralSplit: (value: number) => void;
  readonly onChangeGenStep: (value: number) => void;
  readonly onChangeSimMode: (mode: SimResolutionMode) => void;
}

export function ChapterFiveInteractionControls({
  themeId,
  hintText,
  aiMode,
  neuralSplit,
  genStep,
  simMode,
  onChangeAiMode,
  onChangeNeuralSplit,
  onChangeGenStep,
  onChangeSimMode,
}: ChapterFiveInteractionControlsProps) {
  const inputId = useId();

  if (themeId === 'ai-acceleration') {
    return (
      <div className={styles.probeWrap} data-ch05-probe="ai-acceleration">
        <div className={styles.probeLabelRow}>
          <span className={styles.probeTag}>MEMORY LOCALITY PROBE</span>
          <span className={styles.probeValue} data-ch05-probe-status="ai">
            {aiMode === 'sram' ? 'SRAM TILED' : 'GLOBAL STREAM'}
          </span>
        </div>
        <div className={styles.toggleGroup} role="group" aria-label="AI Memory Locality Mode">
          <button
            type="button"
            className={styles.toggleBtn}
            aria-pressed={aiMode === 'global'}
            onClick={() => onChangeAiMode('global')}
            data-ch05-ai-toggle="global"
          >
            GLOBAL STREAM
          </button>
          <button
            type="button"
            className={styles.toggleBtn}
            aria-pressed={aiMode === 'sram'}
            onClick={() => onChangeAiMode('sram')}
            data-ch05-ai-toggle="sram"
          >
            SRAM TILED
          </button>
        </div>
        <p className={styles.probeHint}>{hintText}</p>
      </div>
    );
  }

  if (themeId === 'neural-rendering') {
    const pct = Math.round(neuralSplit * 100);
    return (
      <div className={styles.probeWrap} data-ch05-probe="neural-rendering">
        <div className={styles.probeLabelRow}>
          <label className={styles.probeTag} htmlFor={inputId}>
            RECONSTRUCTION SPLIT
          </label>
          <span className={styles.probeValue} data-ch05-probe-status="neural">
            {pct}% RECONSTRUCTION CURTAIN
          </span>
        </div>
        <div className={styles.sliderRow}>
          <input
            id={inputId}
            type="range"
            min={0}
            max={100}
            step={1}
            value={pct}
            aria-valuetext={`${pct}% split between raw sparse rays and neural reconstruction`}
            className={styles.rangeInput}
            style={{ '--slider-progress': `${pct}%` } as CSSProperties}
            onChange={(e) => onChangeNeuralSplit(Number(e.target.value) / 100)}
            data-ch05-neural-slider
          />
          <div className={styles.scaleLabels} aria-hidden="true">
            <span>RAW RAYS</span>
            <span>RECONSTRUCTED</span>
          </div>
        </div>
        <p className={styles.probeHint}>{hintText}</p>
      </div>
    );
  }

  if (themeId === 'generative-ai') {
    const progressPct = Math.round((1 - genStep) * 100);
    return (
      <div className={styles.probeWrap} data-ch05-probe="generative-ai">
        <div className={styles.probeLabelRow}>
          <label className={styles.probeTag} htmlFor={inputId}>
            DENOISING STEP
          </label>
          <span className={styles.probeValue} data-ch05-probe-status="generative">
            t = {genStep.toFixed(2)} ({progressPct}% RESOLVED)
          </span>
        </div>
        <div className={styles.sliderRow}>
          <input
            id={inputId}
            type="range"
            min={0}
            max={100}
            step={1}
            value={progressPct}
            aria-valuetext={`Denoising step t equals ${genStep.toFixed(2)}, ${progressPct} percent resolved`}
            className={styles.rangeInput}
            style={{ '--slider-progress': `${progressPct}%` } as CSSProperties}
            onChange={(e) => onChangeGenStep(1 - Number(e.target.value) / 100)}
            data-ch05-gen-slider
          />
          <div className={styles.scaleLabels} aria-hidden="true">
            <span>t = 1.0 LATENT NOISE</span>
            <span>t = 0.0 STRUCTURED</span>
          </div>
        </div>
        <p className={styles.probeHint}>{hintText}</p>
      </div>
    );
  }

  return (
    <div className={styles.probeWrap} data-ch05-probe="real-time-simulation">
      <div className={styles.probeLabelRow}>
        <span className={styles.probeTag}>RESOLUTION MODE</span>
        <span className={styles.probeValue} data-ch05-probe-status="simulation">
          {simMode === 'downscale' ? 'LOCAL DOWNSCALE' : 'GLOBAL GRID'}
        </span>
      </div>
      <div className={styles.toggleGroup} role="group" aria-label="Simulation Resolution Mode">
        <button
          type="button"
          className={styles.toggleBtn}
          aria-pressed={simMode === 'global'}
          onClick={() => onChangeSimMode('global')}
          data-ch05-sim-toggle="global"
        >
          GLOBAL GRID
        </button>
        <button
          type="button"
          className={styles.toggleBtn}
          aria-pressed={simMode === 'downscale'}
          onClick={() => onChangeSimMode('downscale')}
          data-ch05-sim-toggle="downscale"
        >
          LOCAL DOWNSCALE
        </button>
      </div>
      <p className={styles.probeHint}>{hintText}</p>
    </div>
  );
}
