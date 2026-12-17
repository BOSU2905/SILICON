import styles from './SceneLoading.module.css';

interface SceneLoadingProps {
  readonly progress: number;
  readonly failedCount: number;
  readonly isComplete: boolean;
}

export function SceneLoading({
  progress,
  failedCount,
  isComplete,
}: SceneLoadingProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(progress)));

  return (
    <section
      className={styles.scene}
      data-scene="01"
      data-loading-progress={clamped}
      data-loading-complete={isComplete ? 'true' : 'false'}
      data-loading-failed={failedCount}
      aria-label="Scene 01 — Loading SILICON"
    >
      <div className={styles.centerCluster} data-loading-cluster>
        <p className={styles.wordmark} data-loading-wordmark>
          SILICON
        </p>

        <div
          className={styles.progressRow}
          role="progressbar"
          aria-label="Opening experience loading progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={clamped}
          data-loading-meter
        >
          <div className={styles.progressTrack} aria-hidden="true">
            <div
              className={styles.progressFill}
              style={{ transform: `scaleX(${clamped / 100})` }}
              data-loading-progress-bar
            />
          </div>
          <span className={styles.progressValue} data-loading-percent>
            {clamped}%
          </span>
        </div>
      </div>
    </section>
  );
}
