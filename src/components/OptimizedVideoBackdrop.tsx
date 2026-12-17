import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { VideoAssetSpec } from '../types/opening';
import styles from './OptimizedVideoBackdrop.module.css';

interface OptimizedVideoBackdropProps {
  readonly asset: VideoAssetSpec;
  readonly reducedMotion: boolean;
  readonly shouldLoad: boolean;
  readonly className?: string;
  readonly fallbackVisual: ReactNode;
}

type MediaMode = 'deferred' | 'video' | 'poster' | 'fallback';

export function OptimizedVideoBackdrop({
  asset,
  reducedMotion,
  shouldLoad,
  className,
  fallbackVisual,
}: OptimizedVideoBackdropProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [inProximity, setInProximity] = useState(false);
  const [inViewport, setInViewport] = useState(false);
  const [mode, setMode] = useState<MediaMode>('deferred');
  const [isPlaying, setIsPlaying] = useState(false);

  // Horizontal lookahead without triggering below-the-fold fetches while hero is at scrollY=0
  useEffect(() => {
    const el = containerRef.current;
    if (!el || !shouldLoad) {
      return;
    }

    const proximityObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setInProximity(true);
          proximityObserver.disconnect();
        }
      },
      { rootMargin: '80px 760px 80px 760px', threshold: 0.01 },
    );

    proximityObserver.observe(el);
    return () => {
      proximityObserver.disconnect();
    };
  }, [shouldLoad]);

  // Promote from deferred -> video once proximity AND parent section clearance are satisfied
  useEffect(() => {
    if (shouldLoad && inProximity && mode === 'deferred') {
      setMode('video');
    }
  }, [shouldLoad, inProximity, mode]);

  // Active viewport visibility observer for playback gating & battery/CPU conservation
  useEffect(() => {
    const el = containerRef.current;
    if (!el || mode !== 'video') {
      return;
    }

    const viewObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setInViewport(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.02 },
    );

    viewObserver.observe(el);
    return () => {
      viewObserver.disconnect();
    };
  }, [mode]);

  // Play/pause coordination respecting reduced-motion & viewport visibility
  useEffect(() => {
    const video = videoRef.current;
    if (!video || mode !== 'video') {
      setIsPlaying(false);
      return;
    }

    if (reducedMotion || !inViewport) {
      video.pause();
      setIsPlaying(false);
      return;
    }

    const playPromise = video.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => {
          setIsPlaying(false);
        });
    } else {
      setIsPlaying(!video.paused);
    }
  }, [inViewport, mode, reducedMotion]);

  const dataState =
    mode === 'video'
      ? reducedMotion
        ? 'paused-reduced-motion'
        : isPlaying
          ? 'playing'
          : 'loaded'
      : mode;

  return (
    <div
      ref={containerRef}
      className={`${styles.root} ${className ?? ''}`.trim()}
      data-video-state={dataState}
      data-asset-class={asset.authenticityClass}
      aria-hidden="true"
    >
      {mode === 'deferred' || mode === 'fallback' ? fallbackVisual : null}

      {mode === 'video' ? (
        <video
          ref={videoRef}
          className={styles.mediaLayer}
          width={asset.width}
          height={asset.height}
          poster={asset.posterSrc}
          preload={reducedMotion ? 'none' : 'metadata'}
          muted
          loop
          playsInline
          autoPlay={!reducedMotion}
          {...({ loading: 'lazy' } as Record<string, string>)}
          data-chapter-video
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onError={() => setMode('poster')}
        >
          <source src={asset.webmSrc} type="video/webm" />
          <source
            src={asset.mp4Src}
            type="video/mp4"
            onError={() => setMode('poster')}
          />
        </video>
      ) : null}

      {mode === 'poster' ? (
        <img
          className={styles.mediaLayer}
          width={asset.width}
          height={asset.height}
          src={asset.posterSrc}
          alt=""
          loading="lazy"
          data-chapter-fallback="poster"
          onError={() => setMode('fallback')}
        />
      ) : null}
    </div>
  );
}
