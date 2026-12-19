import type { RefObject } from 'react';
import type { LineageId } from '../../types/chapterTwo';
import styles from './ChronologyProgressRail.module.css';

export interface RailStop {
  readonly id: string;
  readonly label: string;
  readonly shortTitle: string;
}

interface ChronologyProgressRailProps {
  readonly stops: readonly RailStop[];
  readonly activeIndex: number;
  readonly progressFillRef: RefObject<HTMLDivElement | null>;
  readonly activeLineage: LineageId;
  readonly onSelectStop: (index: number) => void;
}

export function ChronologyProgressRail({
  stops,
  activeIndex,
  progressFillRef,
  activeLineage,
  onSelectStop,
}: ChronologyProgressRailProps) {
  return (
    <nav
      className={styles.rail}
      data-lineage={activeLineage}
      data-ch02-progress-rail
      aria-label="Chapter 02 milestone timeline"
    >
      <div className={styles.trackContainer} aria-hidden="true">
        <div className={styles.baseTrack} />
        <div
          ref={progressFillRef}
          className={
            activeLineage === 'nvidia' ? styles.fillNvidia : styles.fillRadeon
          }
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      <ol className={styles.stopsList}>
        {stops.map((stop, idx) => {
          const isCurrent = idx === activeIndex;
          const isPassed = idx < activeIndex;
          return (
            <li key={stop.id} className={styles.stopItem}>
              <button
                type="button"
                className={styles.stopButton}
                data-current={isCurrent ? 'true' : 'false'}
                data-passed={isPassed ? 'true' : 'false'}
                aria-current={isCurrent ? 'step' : undefined}
                onClick={() => onSelectStop(idx)}
                data-ch02-rail-stop={idx}
              >
                <span className={styles.stopTick} aria-hidden="true" />
                <span className={styles.stopYear}>{stop.label}</span>
                <span className={styles.stopName}>{stop.shortTitle}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
