import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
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

const PAUSE_DEBOUNCE_MS = 180;
const PLAY_RETRY_DELAY_MS = 220;
const MAX_PLAY_RETRIES = 3;
const STALL_CHECK_INTERVAL_MS = 500;

export function OptimizedVideoBackdrop({
  asset,
  reducedMotion,
  shouldLoad,
  className,
  fallbackVisual,
}: OptimizedVideoBackdropProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const desiredPlayingRef = useRef(false);
  const playPromiseRef = useRef<Promise<void> | null>(null);
  const pauseTimerRef = useRef<number | null>(null);
  const retryTimerRef = useRef<number | null>(null);
  const retryCountRef = useRef(0);
  const lastSampleTimeRef = useRef<number | null>(null);
  const stagnantTicksRef = useRef(0);

  const [inProximity, setInProximity] = useState(false);
  const [inViewport, setInViewport] = useState(false);
  const [mode, setMode] = useState<MediaMode>('deferred');
  const [isPlaying, setIsPlaying] = useState(false);

  const clearPauseTimer = useCallback(() => {
    if (pauseTimerRef.current !== null) {
      window.clearTimeout(pauseTimerRef.current);
      pauseTimerRef.current = null;
    }
  }, []);

  const clearRetryTimer = useCallback(() => {
    if (retryTimerRef.current !== null) {
      window.clearTimeout(retryTimerRef.current);
      retryTimerRef.current = null;
    }
  }, []);

  const requestPlay = useCallback(() => {
    const video = videoRef.current;
    if (!video || !desiredPlayingRef.current || reducedMotion) {
      return;
    }
    clearRetryTimer();
    if (!video.paused) {
      retryCountRef.current = 0;
      setIsPlaying(true);
      return;
    }

    const attempt = video.play();
    if (attempt && typeof attempt.then === 'function') {
      const tracked = attempt
        .then(() => {
          if (desiredPlayingRef.current) {
            retryCountRef.current = 0;
            setIsPlaying(true);
          } else {
            video.pause();
            setIsPlaying(false);
          }
        })
        .catch((err: unknown) => {
          const isAbort =
            typeof err === 'object' &&
            err !== null &&
            'name' in err &&
            (err as { name?: string }).name === 'AbortError';

          if (!desiredPlayingRef.current) {
            setIsPlaying(false);
            return;
          }

          setIsPlaying(false);
          if (retryCountRef.current < MAX_PLAY_RETRIES && (isAbort || video.paused)) {
            retryCountRef.current += 1;
            retryTimerRef.current = window.setTimeout(() => {
              if (desiredPlayingRef.current && videoRef.current === video) {
                requestPlay();
              }
            }, PLAY_RETRY_DELAY_MS * retryCountRef.current);
          }
        })
        .finally(() => {
          if (playPromiseRef.current === tracked) {
            playPromiseRef.current = null;
          }
        });
      playPromiseRef.current = tracked;
    } else {
      setIsPlaying(!video.paused);
    }
  }, [clearRetryTimer, reducedMotion]);

  const requestPause = useCallback(() => {
    clearRetryTimer();
    retryCountRef.current = 0;
    const video = videoRef.current;
    if (!video) {
      setIsPlaying(false);
      return;
    }

    const pending = playPromiseRef.current;
    if (pending) {
      void pending.finally(() => {
        if (!desiredPlayingRef.current && videoRef.current === video) {
          video.pause();
          setIsPlaying(false);
        }
      });
      return;
    }

    video.pause();
    setIsPlaying(false);
  }, [clearRetryTimer]);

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

  // Active viewport visibility observer with horizontal cushion & asymmetric debounced pause
  useEffect(() => {
    const el = containerRef.current;
    if (!el || mode !== 'video') {
      return;
    }

    const viewObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const visible = Boolean(entry?.isIntersecting);
        if (visible) {
          clearPauseTimer();
          setInViewport(true);
        } else {
          clearPauseTimer();
          pauseTimerRef.current = window.setTimeout(() => {
            setInViewport(false);
          }, PAUSE_DEBOUNCE_MS);
        }
      },
      { rootMargin: '0px 120px 0px 120px', threshold: 0.01 },
    );

    viewObserver.observe(el);
    return () => {
      clearPauseTimer();
      viewObserver.disconnect();
    };
  }, [clearPauseTimer, mode]);

  // Serialized play/pause synchronization & decoder stall recovery during visibility
  useEffect(() => {
    const video = videoRef.current;
    if (!video || mode !== 'video') {
      desiredPlayingRef.current = false;
      setIsPlaying(false);
      return;
    }

    if (reducedMotion || !inViewport) {
      desiredPlayingRef.current = false;
      stagnantTicksRef.current = 0;
      lastSampleTimeRef.current = null;
      requestPause();
      return;
    }

    desiredPlayingRef.current = true;
    stagnantTicksRef.current = 0;
    lastSampleTimeRef.current = video.currentTime;
    requestPlay();

    const handleResumeIfNeeded = () => {
      if (desiredPlayingRef.current && video.paused) {
        requestPlay();
      }
    };

    const handleEnded = () => {
      if (!desiredPlayingRef.current) {
        return;
      }
      video.currentTime = 0;
      requestPlay();
    };

    video.addEventListener('canplay', handleResumeIfNeeded);
    video.addEventListener('canplaythrough', handleResumeIfNeeded);
    video.addEventListener('ended', handleEnded);

    const watchdogId = window.setInterval(() => {
      if (!desiredPlayingRef.current) {
        return;
      }
      const prevTime = lastSampleTimeRef.current;
      const nowTime = video.currentTime;
      lastSampleTimeRef.current = nowTime;

      if (video.paused && video.readyState >= 2) {
        requestPlay();
        return;
      }

      if (prevTime !== null && Math.abs(nowTime - prevTime) < 0.01) {
        stagnantTicksRef.current += 1;
        if (stagnantTicksRef.current >= 2 && video.readyState >= 2) {
          stagnantTicksRef.current = 0;
          const dur = Number.isFinite(video.duration) && video.duration > 0.1 ? video.duration : 0;
          const nextTime = dur > 0 && nowTime + 0.08 >= dur ? 0 : nowTime + 0.04;
          video.currentTime = nextTime;
          requestPlay();
        }
      } else {
        stagnantTicksRef.current = 0;
      }
    }, STALL_CHECK_INTERVAL_MS);

    return () => {
      window.clearInterval(watchdogId);
      clearRetryTimer();
      video.removeEventListener('canplay', handleResumeIfNeeded);
      video.removeEventListener('canplaythrough', handleResumeIfNeeded);
      video.removeEventListener('ended', handleEnded);
    };
  }, [clearRetryTimer, inViewport, mode, reducedMotion, requestPause, requestPlay]);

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
          preload={reducedMotion ? 'none' : 'auto'}
          muted
          loop
          playsInline
          data-chapter-video
          onPlaying={() => {
            retryCountRef.current = 0;
            stagnantTicksRef.current = 0;
            setIsPlaying(true);
          }}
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
