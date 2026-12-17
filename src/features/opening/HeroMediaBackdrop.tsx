import { useEffect, useRef, useState } from 'react';
import styles from './HeroMediaBackdrop.module.css';

interface HeroMediaBackdropProps {
  readonly videoWebmSrc: string;
  readonly videoSrc: string;
  readonly posterWebpSrc: string;
  readonly posterSrc: string;
  readonly reducedMotion: boolean;
}

type FallbackMode = 'video' | 'poster' | 'surface';

export function HeroMediaBackdrop({
  videoWebmSrc,
  videoSrc,
  posterWebpSrc,
  posterSrc,
  reducedMotion,
}: HeroMediaBackdropProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mode, setMode] = useState<FallbackMode>('video');
  const [inView, setInView] = useState(true);
  const [posterFallbackIndex, setPosterFallbackIndex] = useState(0);

  useEffect(() => {
    setMode('video');
    setPosterFallbackIndex(0);
  }, [videoWebmSrc, videoSrc]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setInView(entry ? entry.isIntersecting : true);
      },
      { threshold: 0.05 },
    );

    observer.observe(container);
    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || mode !== 'video') {
      return;
    }

    if (reducedMotion || !inView) {
      video.pause();
      return;
    }

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Keep static poster frame rendered cleanly if browser blocks playback
      });
    }
  }, [inView, mode, reducedMotion]);

  const activeFallbackPoster =
    posterFallbackIndex === 0 ? posterWebpSrc : posterSrc;

  return (
    <div
      ref={containerRef}
      className={styles.backdrop}
      data-hero-backdrop-mode={mode}
      aria-hidden="true"
    >
      {mode === 'video' ? (
        <video
          ref={videoRef}
          className={styles.mediaLayer}
          width={1280}
          height={720}
          poster={posterWebpSrc}
          autoPlay={!reducedMotion}
          muted
          loop
          playsInline
          preload={reducedMotion ? 'none' : 'metadata'}
          data-hero-video
          onError={() => setMode('poster')}
        >
          <source src={videoWebmSrc} type="video/webm" />
          <source
            src={videoSrc}
            type="video/mp4"
            onError={() => setMode('poster')}
          />
        </video>
      ) : null}

      {mode === 'poster' ? (
        <img
          className={styles.mediaLayer}
          width={1280}
          height={720}
          src={activeFallbackPoster}
          alt=""
          data-hero-fallback="poster"
          onError={() => {
            if (posterFallbackIndex === 0 && posterSrc !== posterWebpSrc) {
              setPosterFallbackIndex(1);
            } else {
              setMode('surface');
            }
          }}
        />
      ) : null}

      {mode === 'surface' ? (
        <div
          className={styles.fallbackSurface}
          data-hero-fallback="surface"
        />
      ) : null}

      <div className={styles.scrim} />
    </div>
  );
}
