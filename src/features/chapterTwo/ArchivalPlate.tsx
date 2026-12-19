import type { ChapterTwoPlateAsset } from '../../types/chapterTwo';
import styles from './ArchivalPlate.module.css';

interface ArchivalPlateProps {
  readonly plate: ChapterTwoPlateAsset;
  readonly className?: string;
  readonly frameClassName?: string;
  readonly hideCaption?: boolean;
}

export function ArchivalPlate({
  plate,
  className,
  frameClassName,
  hideCaption = false,
}: ArchivalPlateProps) {
  return (
    <figure
      className={className ? `${styles.plate} ${className}` : styles.plate}
      data-archival-plate={plate.id}
    >
      <div
        className={
          frameClassName ? `${styles.frame} ${frameClassName}` : styles.frame
        }
        style={{ aspectRatio: plate.aspectRatio }}
      >
        <img
          className={styles.image}
          src={plate.src}
          alt={plate.alt}
          width={plate.width}
          height={plate.height}
          style={{ objectPosition: plate.objectPosition ?? '50% 50%' }}
          loading="lazy"
          decoding="async"
        />
        <div className={styles.vignette} aria-hidden="true" />
      </div>
      <figcaption className={styles.metaFooter}>
        <span className={styles.authenticityLine}>
          {plate.authenticityLabel} · {plate.creditLine} · {plate.licenseLabel}
        </span>
        {!hideCaption ? <span className={styles.caption}>{plate.caption}</span> : null}
      </figcaption>
    </figure>
  );
}
