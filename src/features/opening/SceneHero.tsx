import { HERO_CONTENT } from '../../data/openingData';
import { ComputationalMatter } from './ComputationalMatter';
import { HeroMediaBackdrop } from './HeroMediaBackdrop';
import styles from './SceneHero.module.css';

interface SceneHeroProps {
  readonly reducedMotion: boolean;
}

export function SceneHero({ reducedMotion }: SceneHeroProps) {
  return (
    <section
      className={styles.hero}
      data-scene="04"
      aria-labelledby="silicon-hero-title"
    >
      <HeroMediaBackdrop
        videoWebmSrc={HERO_CONTENT.videoWebmSrc}
        videoSrc={HERO_CONTENT.videoSrc}
        posterWebpSrc={HERO_CONTENT.posterWebpSrc}
        posterSrc={HERO_CONTENT.posterSrc}
        reducedMotion={reducedMotion}
      />

      <ComputationalMatter reducedMotion={reducedMotion} />

      <header className={styles.topBar} data-hero-topbar>
        <span className={styles.brandMark}>{HERO_CONTENT.brandMark}</span>
      </header>

      <div className={styles.lowerStage}>
        <div className={styles.descriptionRow}>
          <div className={styles.descriptionBox} data-hero-desc>
            <p className={styles.descriptionText}>
              {HERO_CONTENT.leadSentence}{' '}
              <span className={styles.descriptionSecondary}>
                {HERO_CONTENT.philosophySentence}
              </span>
            </p>
          </div>
        </div>

        <div className={styles.wordmarkBand}>
          <h1
            id="silicon-hero-title"
            className={styles.title}
            data-hero-title
          >
            {HERO_CONTENT.title}
          </h1>
        </div>
      </div>
    </section>
  );
}
