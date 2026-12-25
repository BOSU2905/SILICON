import type { RefObject } from 'react';
import {
  CHAPTER_FIVE_RAIL_ITEMS,
  type ChapterFiveStageId,
  type ChapterFiveThemeStageId,
} from './chapterFiveContent';
import styles from './ChapterFiveThemeRail.module.css';

interface ChapterFiveThemeRailProps {
  readonly visible: boolean;
  readonly activeStage: ChapterFiveStageId;
  readonly progressFillRef: RefObject<HTMLDivElement | null>;
  readonly onSelectTheme: (targetId: ChapterFiveThemeStageId, sectionDomId: string) => void;
}

export function ChapterFiveThemeRail({
  visible,
  activeStage,
  progressFillRef,
  onSelectTheme,
}: ChapterFiveThemeRailProps) {
  return (
    <nav
      className={styles.railWrap}
      aria-label="Chapter 05 Themes"
      aria-hidden={!visible}
      data-visible={visible ? 'true' : 'false'}
      data-ch05-theme-rail
    >
      <div className={styles.progressTrack} aria-hidden="true">
        <div ref={progressFillRef} className={styles.progressFill} />
      </div>
      <div className={styles.stationRow}>
        {CHAPTER_FIVE_RAIL_ITEMS.map((item) => {
          const isActive = activeStage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={styles.stationBtn}
              tabIndex={visible ? 0 : -1}
              aria-current={isActive ? 'step' : undefined}
              onClick={() => onSelectTheme(item.id, item.sectionDomId)}
              data-ch05-rail-item={item.id}
            >
              <span className={styles.stationIndex} aria-hidden="true">
                {item.indexCode}
              </span>
              <span className={styles.desktopLabel}>{item.desktopLabel}</span>
              <span className={styles.compactLabel}>{item.compactLabel}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
