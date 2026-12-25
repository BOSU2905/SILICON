import { WORLD_DEFINITIONS, type WorldId } from './worldTypes';
import styles from './WorldNavigationCompass.module.css';

export interface WorldNavigationCompassProps {
  readonly activeWorld: WorldId;
  readonly isTransitioning: boolean;
  readonly onSelectWorld: (next: WorldId) => void;
}

export function WorldNavigationCompass({
  activeWorld,
  isTransitioning,
  onSelectWorld,
}: WorldNavigationCompassProps) {
  const showScrollCue = activeWorld !== 'finale';

  return (
    <nav
      className={styles.compassDock}
      aria-label="Chapter 05 Spatial World Navigation"
      data-ch05b-compass
    >
      <div className={styles.compassBar}>
        <ul className={styles.stationList}>
          {WORLD_DEFINITIONS.map((world) => {
            const isActive = world.id === activeWorld;
            return (
              <li key={world.id} className={styles.stationItem}>
                <button
                  type="button"
                  className={styles.stationBtn}
                  disabled={isTransitioning}
                  aria-current={isActive ? 'step' : undefined}
                  data-active={isActive ? 'true' : 'false'}
                  data-world-station={world.id}
                  title={world.spatialTitle}
                  onClick={() => onSelectWorld(world.id)}
                >
                  <span className={styles.stationDot} aria-hidden="true" />
                  <span className={styles.stationLabel}>{world.compactLabel}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {showScrollCue ? (
        <span className={styles.scrollCue} data-ch05b-scroll-cue>
          SCROLL TO EXPLORE
        </span>
      ) : null}
    </nav>
  );
}
