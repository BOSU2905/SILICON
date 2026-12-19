import { forwardRef, type Ref } from 'react';
import styles from './ChapterTransition.module.css';

interface ChapterTransitionProps {
  readonly id?: string;
  readonly chapterLabel: string;
  readonly title: string;
  readonly innerRef?: Ref<HTMLDivElement>;
  readonly dataAttr?: 'ch01' | 'ch02' | 'ch03';
}

export const ChapterTransition = forwardRef<HTMLElement, ChapterTransitionProps>(
  function ChapterTransition(
    { id, chapterLabel, title, innerRef, dataAttr = 'ch01' },
    ref,
  ) {
    return (
      <aside
        ref={ref}
        id={id}
        className={styles.chapterReveal}
        data-chapter-reveal={dataAttr}
        aria-label={`${chapterLabel} — ${title}`}
      >
        <div
          ref={innerRef}
          className={styles.chapterRevealInner}
          data-chapter-reveal-inner={dataAttr}
        >
          <p className={styles.chapterRevealLabel} data-chapter-reveal-label={dataAttr}>
            {chapterLabel}
          </p>
          <h2 className={styles.chapterRevealTitle} data-chapter-reveal-title={dataAttr}>
            {title}
          </h2>
        </div>
      </aside>
    );
  },
);
