import { useEffect, useRef } from 'react';
import {
  CHAPTER_TWO_CONVERGENCE_FILINGS,
  CONVERGENCE_DEVELOPMENTS,
  LINEAGE_DATASETS,
} from '../../data/chapterTwoData';
import type { DossierContextTarget } from '../../types/chapterTwo';
import styles from './ArchivalDossierSheet.module.css';

interface ArchivalDossierSheetProps {
  readonly target: DossierContextTarget | null;
  readonly onClose: () => void;
}

export function ArchivalDossierSheet({
  target,
  onClose,
}: ArchivalDossierSheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (target) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [target]);

  // Progressive fallback light-dismiss when native `closedby` is unsupported (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) {
      return;
    }

    let pressedOutside = false;

    const isOutside = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    const onPointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event);
    };

    const onPointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutside(event)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const handleCloseEvent = () => {
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.returnValue = '';
    }
    if (target) {
      onClose();
    }
  };

  const dataset = target ? LINEAGE_DATASETS[target.lineageId] : null;
  const activeStation =
    dataset && target
      ? dataset.stations.find((s) => s.id === target.stationId)
      : undefined;
  const activeConvergence = target?.convergenceId
    ? CONVERGENCE_DEVELOPMENTS.find((d) => d.id === target.convergenceId)
    : undefined;

  return (
    <dialog
      ref={dialogRef}
      id="ch02-archival-dossier"
      className={styles.dossierDialog}
      aria-labelledby="ch02-dossier-title"
      onClose={handleCloseEvent}
      data-ch02-dossier
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {target && dataset ? (
        <div className={styles.sheetContainer}>
          <header className={styles.sheetHeader}>
            <div className={styles.headerTextGroup}>
              <span className={styles.headerStamp}>
                ARCHIVAL DOSSIER · {dataset.displayName.toUpperCase()} ({dataset.spanLabel})
              </span>
              <h2 id="ch02-dossier-title" className={styles.sheetTitle}>
                {activeConvergence
                  ? activeConvergence.headline
                  : activeStation
                    ? `${activeStation.year} — ${activeStation.headline}`
                    : `${dataset.displayName} Historical Record`}
              </h2>
            </div>

            <form method="dialog" className={styles.closeForm}>
              <button
                type="submit"
                value="close"
                className={styles.closeBtn}
                autoFocus
                aria-label="Close archival dossier"
                data-ch02-dossier-close
              >
                CLOSE ✕
              </button>
            </form>
          </header>

          <div className={styles.sheetBody} data-ch02-dossier-scroll>
            {activeStation ? (
              <section className={styles.dossierSection} aria-label="Selected station provenance">
                <h3 className={styles.sectionHeading}>STATION CONTEXT</h3>
                <p className={styles.bodyCopy}>{activeStation.dossierFocusNote}</p>
                {activeStation.plate ? (
                  <p className={styles.provenanceLine}>
                    Source: {activeStation.plate.creditLine} · {activeStation.plate.licenseLabel} ·{' '}
                    <a
                      href={activeStation.plate.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.externalLink}
                    >
                      Wikimedia Catalog ↗
                    </a>
                  </p>
                ) : null}
              </section>
            ) : null}

            {activeConvergence ? (
              <section className={styles.dossierSection} aria-label="Convergence station record">
                <h3 className={styles.sectionHeading}>2006 HISTORICAL RECORD</h3>
                <p className={styles.bodyCopy}>{activeConvergence.dossierDeepNote}</p>
                <p className={styles.provenanceLine}>{activeConvergence.filingNote}</p>
              </section>
            ) : null}

            <section className={styles.dossierSection} aria-label="Founding engineering team">
              <h3 className={styles.sectionHeading}>FOUNDING ENGINEERING MINDS</h3>
              <ul className={styles.founderList}>
                {dataset.founders.map((founder) => (
                  <li key={founder.name} className={styles.founderItem}>
                    <div className={styles.founderTopRow}>
                      <span className={styles.founderName}>{founder.name}</span>
                      <span className={styles.founderRole}>{founder.role}</span>
                    </div>
                    {founder.legalOrEditorialNote ? (
                      <p className={styles.legalAlias}>{founder.legalOrEditorialNote}</p>
                    ) : null}
                    <p className={styles.bodyCopy}>{founder.lineageSummary}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section className={styles.dossierSection} aria-label="Statutory and SEC filings">
              <h3 className={styles.sectionHeading}>CORPORATE &amp; SEC FILINGS</h3>
              <p className={styles.bodyCopy}>{dataset.incorporationSummary}</p>
              <ul className={styles.filingList}>
                {[...dataset.filings, ...CHAPTER_TWO_CONVERGENCE_FILINGS].map((filing) => (
                  <li key={filing.identifier} className={styles.filingItem}>
                    <div className={styles.filingMeta}>
                      <span className={styles.filingCode}>{filing.identifier}</span>
                      <span className={styles.filingDate}>{filing.accessionOrDate}</span>
                    </div>
                    <p className={styles.filingTitle}>{filing.issuer}</p>
                    <p className={styles.bodyCopy}>{filing.summary}</p>
                    <a
                      href={filing.url}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.externalLink}
                    >
                      SEC EDGAR Record ↗
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            <section className={styles.dossierSection} aria-label="Discrepancies and media gaps">
              <h3 className={styles.sectionHeading}>HISTORICAL NUANCES &amp; ASSET GAPS (OD-011)</h3>
              <ul className={styles.notesList}>
                {dataset.discrepancyNotes.map((note) => (
                  <li key={note} className={styles.bodyCopy}>
                    {note}
                  </li>
                ))}
              </ul>
              <div className={styles.gapNoticeBox}>
                <p className={styles.gapTitle}>PROVENANCE &amp; PORTRAIT CLEARANCE NOTE</p>
                <p className={styles.bodyCopy}>{dataset.portraitGapNote}</p>
                <ul className={styles.gapList}>
                  {dataset.gapIds.map((gap) => (
                    <li key={gap.id} className={styles.gapRow}>
                      <span className={styles.gapCode}>{gap.id}</span>
                      <span className={styles.bodyCopy}>
                        <strong>{gap.subject}:</strong> {gap.resolutionNote}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
