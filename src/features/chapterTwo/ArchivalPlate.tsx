import { useState } from 'react';
import type { ChapterTwoImageAsset } from '../../types/chapterTwo';
import styles from './ArchivalPlate.module.css';

interface ArchivalPlateProps {
  readonly asset: ChapterTwoImageAsset;
  readonly variant?: 'primary' | 'secondary';
  readonly parallax?: boolean;
  readonly accent?: 'nvidia' | 'ati' | 'neutral';
  readonly className?: string;
}

export function ArchivalPlate({
  asset,
  variant = 'primary',
  parallax = false,
  accent = 'neutral',
  className,
}: ArchivalPlateProps) {
  const [hasError, setHasError] = useState(false);

  const rootClassName = [
    styles.figure,
    variant === 'secondary' ? styles.secondary : styles.primary,
    accent === 'nvidia'
      ? styles.accentNvidia
      : accent === 'ati'
        ? styles.accentAti
        : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <figure className={rootClassName} data-ch2-plate={asset.id}>
      <div
        className={styles.mediaFrame}
        style={{ aspectRatio: asset.aspectRatio }}
      >
        {!hasError ? (
          <div
            className={styles.mediaInner}
            {...(parallax ? { 'data-ch2-parallax': 'true' } : {})}
          >
            <img
              className={styles.image}
              src={asset.src}
              alt={asset.alt}
              width={asset.width}
              height={asset.height}
              loading="lazy"
              decoding="async"
              onError={() => setHasError(true)}
            />
          </div>
        ) : (
          <div className={styles.fallbackBox} role="img" aria-label={asset.alt}>
            <span className={styles.fallbackCode}>ARCHIVAL PLATE PENDING</span>
            <p className={styles.fallbackTitle}>{asset.alt}</p>
          </div>
        )}
        <div className={styles.darkroomScrim} aria-hidden="true" />
      </div>

      <figcaption className={styles.captionBlock}>
        <div className={styles.metaRow}>
          <span className={styles.roleTag}>{asset.authenticityLabel}</span>
          <span className={styles.licenseTag}>{asset.licenseLabel}</span>
        </div>
        <p className={styles.captionText}>{asset.caption}</p>
        <p className={styles.creditLine}>{asset.creditLine}</p>
      </figcaption>
    </figure>
  );
}
