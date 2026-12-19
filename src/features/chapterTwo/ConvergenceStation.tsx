import {
  CONVERGENCE_DEVELOPMENTS,
  CONVERGENCE_HEADER,
} from '../../data/chapterTwoData';
import type { LineageId } from '../../types/chapterTwo';
import { ArchivalPlate } from './ArchivalPlate';
import { ArchitecturalSchematic } from './ArchitecturalSchematic';
import styles from './ConvergenceStation.module.css';

interface ConvergenceStationProps {
  readonly activeLineage: LineageId;
  readonly onExploreAlternate: () => void;
  readonly onOpenDossier: (
    convergenceId: 'amd-ati' | 'nvidia-g80-cuda',
    trigger?: HTMLButtonElement | null,
  ) => void;
}

export function ConvergenceStation({
  activeLineage,
  onExploreAlternate,
  onOpenDossier,
}: ConvergenceStationProps) {
  const alternateLabel =
    activeLineage === 'nvidia' ? 'ATI TECHNOLOGIES · 1985' : 'NVIDIA · 1993';

  return (
    <article
      className={styles.convergenceStage}
      data-ch02-station="convergence-2006"
      aria-label="Station 05 — 2006 Convergence: AMD Acquisition of ATI and NVIDIA G80/CUDA"
    >
      <div className={styles.headerBand}>
        <div className={styles.tracesRow} aria-hidden="true">
          <svg
            className={styles.parallelTracesSvg}
            viewBox="0 0 600 44"
            fill="none"
          >
            {/* NVIDIA path arrives from left, continues cleanly parallel into the shared compute era */}
            <path
              d="M 0 12 L 210 12 L 250 18 L 288 18"
              stroke="#76b900"
              strokeWidth="1.5"
            />
            {/* ATI path arrives from right symmetrically without merging into one company brand */}
            <path
              d="M 600 32 L 390 32 L 350 26 L 312 26"
              stroke="#ed1c24"
              strokeWidth="1.5"
            />
            <circle cx="294" cy="18" r="2.5" fill="#76b900" />
            <circle cx="306" cy="26" r="2.5" fill="#ed1c24" />
          </svg>
        </div>

        <div className={styles.headerText}>
          <span className={styles.eyebrow}>{CONVERGENCE_HEADER.eyebrow}</span>
          <div className={styles.yearAndTitleRow}>
            <h3 className={styles.yearHero}>{CONVERGENCE_HEADER.year}</h3>
            <div className={styles.titleBlock}>
              <h4 className={styles.title}>{CONVERGENCE_HEADER.title}</h4>
              <p className={styles.lead}>{CONVERGENCE_HEADER.lead}</p>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.branchesGrid}>
        {CONVERGENCE_DEVELOPMENTS.map((dev) => {
          const isHighlightedPath = dev.lineageAccent === activeLineage;
          return (
            <section
              key={dev.id}
              className={styles.branchPanel}
              data-branch={dev.id}
              data-accent={dev.lineageAccent}
              data-emphasized={isHighlightedPath ? 'true' : 'false'}
              aria-label={dev.headline}
            >
              <span
                className={
                  dev.lineageAccent === 'nvidia'
                    ? styles.branchRuleNvidia
                    : styles.branchRuleRadeon
                }
                aria-hidden="true"
              />

              <div className={styles.branchBody}>
                <div className={styles.branchCopy}>
                  <span className={styles.dateStamp}>{dev.dateStamp}</span>
                  <h5 className={styles.branchHeadline}>{dev.headline}</h5>
                  <p className={styles.branchSummary}>{dev.whatChanged}</p>
                  <p className={styles.branchOutcome}>{dev.whyItMattered}</p>
                  <p className={styles.branchDistinction}>{dev.continuityNote}</p>

                  <button
                    type="button"
                    className={styles.branchDossierBtn}
                    onClick={(event) => onOpenDossier(dev.id, event.currentTarget)}
                    data-ch02-convergence-dossier={dev.id}
                  >
                    ARCHIVAL RECORD ·{' '}
                    {dev.id === 'amd-ati' ? 'SEC FORM 8-K/A' : 'G80 ARCHITECTURE'}
                  </button>
                </div>

                <div className={styles.branchMedia}>
                  {dev.plate ? (
                    <ArchivalPlate
                      plate={dev.plate}
                      frameClassName={styles.branchMediaFrame}
                      hideCaption
                    />
                  ) : null}
                  {dev.schematic ? (
                    <ArchitecturalSchematic
                      kind={dev.schematic}
                      lineage="nvidia"
                      title={dev.schematicTitle ?? dev.headline}
                      caption={dev.schematicCaption ?? ''}
                    />
                  ) : null}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <div className={styles.bottomBridgePrompt}>
        <button
          type="button"
          className={styles.alternateBtn}
          onClick={onExploreAlternate}
          data-ch02-explore-alternate
        >
          EXPLORE {alternateLabel} PATH →
        </button>
        <span className={styles.continueCue}>SCROLL PAST FOR CHAPTER 03 ↓</span>
      </div>
    </article>
  );
}
