import type { LineageId } from '../../types/chapterTwo';
import styles from './LineageSelector.module.css';

interface ContextualLineageBarProps {
  readonly activeLineage: LineageId;
  readonly isPinnedDesktop: boolean;
  readonly onChangePath: () => void;
}

export function ContextualLineageBar({
  activeLineage,
  isPinnedDesktop,
  onChangePath,
}: ContextualLineageBarProps) {
  return (
    <div
      className={styles.contextualBar}
      data-ch02-contextual-bar
      data-pinned-mode={isPinnedDesktop ? 'desktop' : 'flow'}
    >
      <div className={styles.activeIndicator} data-active-lineage={activeLineage}>
        <span
          className={
            activeLineage === 'nvidia' ? styles.indicatorDotNvidia : styles.indicatorDotRadeon
          }
          aria-hidden="true"
        />
        <span className={styles.indicatorLabel}>
          {activeLineage === 'nvidia' ? 'NVIDIA' : 'ATI → AMD RADEON'}
        </span>
      </div>

      <button
        type="button"
        className={styles.changePathBtn}
        onClick={onChangePath}
        data-ch02-change-path
      >
        CHANGE PATH
      </button>
    </div>
  );
}
