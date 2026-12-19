import type {
  DualLaneConfig,
  LaneVisualState,
  TimelineOwnershipSource,
} from '../../types/chapterThreeDualCircular';
import styles from './AdaptiveLaneCard.module.css';

interface AdaptiveLaneCardProps {
  readonly lane: DualLaneConfig;
  readonly activeIndex: number;
  readonly visualState: LaneVisualState;
  readonly onActivate: (source: TimelineOwnershipSource) => void;
  readonly onKeyboardFocusActivate: () => void;
  readonly onSelectYearIndex: (
    index: number,
    source: TimelineOwnershipSource,
  ) => void;
}

export function AdaptiveLaneCard({
  lane,
  activeIndex,
  visualState,
  onActivate,
  onKeyboardFocusActivate,
  onSelectYearIndex,
}: AdaptiveLaneCardProps) {
  const active = lane.stations[activeIndex];
  const prev = activeIndex > 0 ? lane.stations[activeIndex - 1] : null;
  const next =
    activeIndex < lane.stations.length - 1
      ? lane.stations[activeIndex + 1]
      : null;

  return (
    <article
      className={styles.adaptiveCard}
      data-vendor={lane.vendor}
      data-lane-state={visualState}
      data-ch03c-adaptive-lane={lane.vendor}
      data-active-year={active.yearLabel}
      aria-label={`${lane.brandTitle} timeline, year ${active.yearLabel}: ${active.productName}`}
      onClick={() => onActivate('touch')}
      onFocus={onKeyboardFocusActivate}
    >
      <div className={styles.ambientField} aria-hidden="true" />

      <header className={styles.cardHeader}>
        <span className={styles.brandBadge}>
          <span className={styles.brandDot} aria-hidden="true" />
          {lane.brandTitle}
        </span>
        <span className={styles.srOnly}>
          {visualState === 'inactive' ? 'Inactive timeline' : 'Active timeline'}
        </span>
      </header>

      <div
        className={styles.yearNavigator}
        role="group"
        aria-label={`${lane.brandTitle} year navigation`}
      >
        <button
          type="button"
          className={styles.navStepBtn}
          data-ch03c-adaptive-prev={lane.vendor}
          disabled={!prev}
          aria-label={prev ? `${lane.brandTitle} previous year ${prev.yearLabel}` : `${lane.brandTitle} earliest year`}
          onClick={(event) => {
            event.stopPropagation();
            if (prev) {
              onSelectYearIndex(prev.index, 'touch');
            }
          }}
        >
          {prev ? `‹ ${prev.yearLabel}` : '—'}
        </button>

        <span
          className={styles.activeYearPill}
          data-ch03c-adaptive-year={lane.vendor}
          aria-current="step"
        >
          {active.yearLabel}
        </span>

        <button
          type="button"
          className={styles.navStepBtn}
          data-ch03c-adaptive-next={lane.vendor}
          disabled={!next}
          aria-label={next ? `${lane.brandTitle} next year ${next.yearLabel}` : `${lane.brandTitle} latest year`}
          onClick={(event) => {
            event.stopPropagation();
            if (next) {
              onSelectYearIndex(next.index, 'touch');
            }
          }}
        >
          {next ? `${next.yearLabel} ›` : '—'}
        </button>
      </div>

      <figure className={styles.visualFigure}>
        {active.imageSrc ? (
          <div className={styles.photoWrap}>
            <img
              src={active.imageSrc}
              alt={active.imageAlt ?? active.productName}
              width={active.imageWidth}
              height={active.imageHeight}
              loading="lazy"
              decoding="async"
              className={styles.photo}
            />
          </div>
        ) : (
          <div
            className={styles.placeholderWrap}
            aria-label={`Prototype visual slot for ${active.productName}`}
          >
            <span className={styles.placeholderLabel}>
              {active.vendorDisplayName} · {active.yearLabel}
            </span>
            <span className={styles.placeholderName}>{active.productName}</span>
            <span className={styles.placeholderLabel}>
              {active.placeholderTag ?? 'PROTOTYPE PLACEHOLDER · ASSET PENDING'}
            </span>
          </div>
        )}
        {active.imageCredit && (
          <figcaption className={styles.creditCaption}>
            {active.imageCredit}
          </figcaption>
        )}
      </figure>

      <h3 className={styles.productTitle}>{active.productName}</h3>
    </article>
  );
}
