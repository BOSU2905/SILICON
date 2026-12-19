import type { ChronologyStation, LineageId } from '../../types/chapterTwo';
import { ArchivalPlate } from './ArchivalPlate';
import { ArchitecturalSchematic } from './ArchitecturalSchematic';
import styles from './MilestoneSpread.module.css';

interface MilestoneSpreadProps {
  readonly station: ChronologyStation;
  readonly lineage: LineageId;
  readonly onOpenEndDossier: (
    stationId: string,
    trigger?: HTMLButtonElement | null,
  ) => void;
  readonly onExploreAlternate: () => void;
  readonly onContinueChapterThree?: () => void;
}

function MilestoneEnvironment({
  lineage,
  stationIndex,
}: {
  readonly lineage: LineageId;
  readonly stationIndex: number;
}) {
  return (
    <div
      className={styles.environmentLayer}
      data-milestone-env
      data-lineage={lineage}
      data-station-idx={stationIndex}
      aria-hidden="true"
    >
      <div className={styles.envAmbientGlow} />
      <div className={styles.envGridPlane} data-env-grid />
      <div className={styles.envLightRay} data-env-ray />
    </div>
  );
}

function EditorialColumn({
  station,
  lineage,
  onOpenEndDossier,
  onExploreAlternate,
  onContinueChapterThree,
}: MilestoneSpreadProps) {
  const alternateLabel = lineage === 'nvidia' ? 'ATI → AMD RADEON' : 'NVIDIA';

  return (
    <div className={styles.editorialCol}>
      <span
        className={lineage === 'nvidia' ? styles.accentTickNvidia : styles.accentTickRadeon}
        aria-hidden="true"
      />

      <h3 className={styles.yearHeading}>{station.year}</h3>
      <h4 className={styles.titleHeading}>{station.headline}</h4>

      <p className={styles.leadParagraph}>{station.whatHappened}</p>
      <p className={styles.supportParagraph}>{station.whyItMattered}</p>

      {station.foundersLine ? (
        <p className={styles.foundersMeta}>{station.foundersLine}</p>
      ) : null}

      {station.distinctionNote ? (
        <p className={styles.distinctionCallout}>{station.distinctionNote}</p>
      ) : null}

      {station.isFinalStation ? (
        <div className={styles.endActionsRow}>
          <button
            type="button"
            className={styles.dossierEndBtn}
            onClick={(event) => onOpenEndDossier(station.id, event.currentTarget)}
            data-ch02-end-dossier
          >
            ARCHIVAL DOSSIER
          </button>
          <button
            type="button"
            className={styles.alternateEndBtn}
            onClick={onExploreAlternate}
            data-ch02-explore-alternate
          >
            <span>EXPLORE {alternateLabel}</span>
            <span className={styles.btnArrow} aria-hidden="true">
              →
            </span>
          </button>
          {onContinueChapterThree ? (
            <button
              type="button"
              className={styles.continueEndBtn}
              onClick={onContinueChapterThree}
              data-ch02-continue-ch03
            >
              <span>CONTINUE TO CHAPTER 03</span>
              <span className={styles.btnArrow} aria-hidden="true">
                →
              </span>
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export function MilestoneSpread(props: MilestoneSpreadProps) {
  const { station, lineage } = props;

  if (station.layout === 'schematic-hero' && station.schematic) {
    return (
      <article
        className={`${styles.spreadStage} ${styles.layoutSchematicHero}`}
        data-ch02-station={station.id}
        data-layout={station.layout}
        aria-label={`${station.year} — ${station.headline}`}
      >
        <MilestoneEnvironment lineage={lineage} stationIndex={station.stationIndex} />

        <div className={styles.editorialCompactCol}>
          <EditorialColumn {...props} />
        </div>

        <div className={styles.schematicHeroCol} data-station-media>
          <ArchitecturalSchematic
            kind={station.schematic}
            lineage={lineage}
            title={station.schematicTitle ?? station.headline}
            caption={station.schematicCaption ?? ''}
          />
        </div>
      </article>
    );
  }

  if (station.layout === 'visual-left-editorial-right' && station.plate) {
    return (
      <article
        className={`${styles.spreadStage} ${styles.layoutVisualLeft}`}
        data-ch02-station={station.id}
        data-layout={station.layout}
        aria-label={`${station.year} — ${station.headline}`}
      >
        <MilestoneEnvironment lineage={lineage} stationIndex={station.stationIndex} />

        <div className={styles.visualLargeCol} data-station-media>
          <ArchivalPlate plate={station.plate} frameClassName={styles.clampedFrame} />
        </div>

        <div className={styles.editorialSideWrapper}>
          <EditorialColumn {...props} />
        </div>
      </article>
    );
  }

  // Default: editorial-left-visual-right
  return (
    <article
      className={`${styles.spreadStage} ${styles.layoutVisualRight}`}
      data-ch02-station={station.id}
      data-layout={station.layout}
      aria-label={`${station.year} — ${station.headline}`}
    >
      <MilestoneEnvironment lineage={lineage} stationIndex={station.stationIndex} />

      <div className={styles.editorialSideWrapper}>
        <EditorialColumn {...props} />
      </div>

      <div className={styles.visualLargeCol} data-station-media>
        {station.plate ? (
          <ArchivalPlate plate={station.plate} frameClassName={styles.clampedFrame} />
        ) : null}
      </div>
    </article>
  );
}
