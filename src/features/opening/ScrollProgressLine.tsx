import { useRef } from 'react';
import { ScrollTrigger, gsap, useGSAP } from '../../motion/gsapSetup';
import styles from './ScrollProgressLine.module.css';

interface ScrollProgressLineProps {
  readonly isVisible: boolean;
}

export function ScrollProgressLine({ isVisible }: ScrollProgressLineProps) {
  const fillRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const fill = fillRef.current;
    if (!fill) {
      return;
    }

    const tween = gsap.to(fill, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        id: 'silicon-scroll-progress',
        trigger: document.documentElement,
        start: 'top top',
        end: () => Math.max(1, document.documentElement.scrollHeight - window.innerHeight),
        scrub: true,
        invalidateOnRefresh: true,
        refreshPriority: -1,
      },
    });

    ScrollTrigger.refresh();

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <div
      className={styles.track}
      data-visible={isVisible ? 'true' : 'false'}
      data-scroll-progress-track
      aria-hidden="true"
    >
      <div
        ref={fillRef}
        className={styles.fill}
        data-scroll-progress-bar
      />
    </div>
  );
}
