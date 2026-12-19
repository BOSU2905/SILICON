import { useEffect, useRef, useState } from 'react';
import {
  CHAPTER_TWO_SELECTION_PROMPT,
  COMPANY_SELECTION_PANELS,
} from '../../data/chapterTwoData';
import type { LineageId } from '../../types/chapterTwo';
import styles from './DualArchivalOpening.module.css';

interface DualArchivalOpeningProps {
  readonly activeLineage: LineageId | null;
  readonly reducedMotion: boolean;
  readonly onSelectCompany: (lineage: LineageId) => void;
  readonly mode?: 'entry' | 'intersection';
  readonly onSelectionStart?: (lineage: LineageId) => void;
  readonly onResumeCurrent?: () => void;
}

export function DualArchivalOpening({
  activeLineage,
  reducedMotion,
  onSelectCompany,
  mode = 'entry',
  onSelectionStart,
  onResumeCurrent,
}: DualArchivalOpeningProps) {
  const [expandingId, setExpandingId] = useState<LineageId | null>(null);
  const timerRef = useRef<number | null>(null);
  const buttonRefs = useRef<Record<LineageId, HTMLButtonElement | null>>({
    nvidia: null,
    ati: null,
  });

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (mode !== 'intersection') {
      return;
    }

    const focusTarget: LineageId =
      activeLineage === 'nvidia' ? 'ati' : 'nvidia';
    const targetBtn = buttonRefs.current[focusTarget];
    if (targetBtn) {
      targetBtn.focus({ preventScroll: true });
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !expandingId && onResumeCurrent) {
        event.preventDefault();
        onResumeCurrent();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeLineage, expandingId, mode, onResumeCurrent]);

  const handleSelect = (lineage: LineageId) => {
    if (expandingId) {
      return;
    }

    if (reducedMotion) {
      onSelectionStart?.(lineage);
      onSelectCompany(lineage);
      return;
    }

    setExpandingId(lineage);
    onSelectionStart?.(lineage);
    timerRef.current = window.setTimeout(() => {
      onSelectCompany(lineage);
      window.setTimeout(() => {
        setExpandingId(null);
      }, 360);
    }, 520);
  };

  const isIntersection = mode === 'intersection';

  return (
    <section
      id={isIntersection ? 'ch02-intersection-select' : 'ch02-company-select'}
      className={styles.selectionStage}
      data-mode={mode}
      {...(!isIntersection ? { 'data-ch02-opening': '' } : {})}
      data-ch02-company-select
      data-expanding={expandingId ?? 'none'}
      data-path-locked={activeLineage === null ? 'true' : 'false'}
      aria-label="Chapter 02 — Choose a company lineage"
    >
      <div
        className={styles.promptBanner}
        data-hidden={expandingId ? 'true' : 'false'}
      >
        <span className={styles.promptLabel}>{CHAPTER_TWO_SELECTION_PROMPT}</span>
        <span className={styles.promptHairline} aria-hidden="true" />
      </div>

      {isIntersection && onResumeCurrent ? (
        <button
          type="button"
          className={styles.resumeCurrentBtn}
          data-hidden={expandingId ? 'true' : 'false'}
          data-ch02-intersection-resume
          onClick={onResumeCurrent}
        >
          RETURN TO TIMELINE · ESC
        </button>
      ) : null}

      <div className={styles.splitRow}>
        {COMPANY_SELECTION_PANELS.map((panel, index) => {
          const isExpanding = expandingId === panel.id;
          const isDimmed = expandingId !== null && expandingId !== panel.id;
          const isCurrent = activeLineage === panel.id && expandingId === null;
          const parallaxAttr = index === 0 ? 'left' : 'right';

          return (
            <button
              key={panel.id}
              ref={(node) => {
                buttonRefs.current[panel.id] = node;
              }}
              type="button"
              className={styles.companyPanel}
              data-opening-side={panel.id}
              data-ch02-portal={panel.id}
              data-selected={isCurrent ? 'true' : 'false'}
              data-expanding-panel={isExpanding ? 'true' : 'false'}
              data-dimmed-panel={isDimmed ? 'true' : 'false'}
              aria-pressed={activeLineage === panel.id}
              onClick={() => handleSelect(panel.id)}
            >
              <div
                className={styles.parallaxBackdrop}
                {...(!isIntersection ? { 'data-opening-parallax': parallaxAttr } : {})}
                aria-hidden="true"
              >
                <img
                  className={styles.backdropImage}
                  src={panel.visual.src}
                  alt=""
                  width={panel.visual.width}
                  height={panel.visual.height}
                  style={{ objectPosition: panel.visual.objectPosition ?? '50% 50%' }}
                  loading="lazy"
                  decoding="async"
                />
                <div className={styles.panelScrim} />
              </div>

              <span
                className={
                  panel.id === 'nvidia'
                    ? styles.accentBarNvidia
                    : styles.accentBarRadeon
                }
                aria-hidden="true"
              />

              <div className={styles.panelContent}>
                <header className={styles.panelHeader}>
                  <span className={styles.locationStamp}>{panel.location}</span>
                </header>

                <div className={styles.panelFooter}>
                  <span className={styles.foundedYear}>{panel.foundedLabel}</span>
                  <h3 className={styles.companyTitle}>{panel.companyName}</h3>
                  <p className={styles.foundersLine}>{panel.foundersSummary}</p>

                  <div className={styles.panelActionRow}>
                    <span className={styles.exploreCue}>
                      <span>EXPLORE {panel.companyName}</span>
                      <span className={styles.exploreArrow} aria-hidden="true">
                        →
                      </span>
                    </span>
                    <span className={styles.creditStamp}>
                      {panel.visual.creditLine} · {panel.visual.licenseLabel}
                    </span>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
