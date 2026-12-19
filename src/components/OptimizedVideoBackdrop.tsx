import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import type { VideoAssetSpec } from '../types/opening';
import styles from './OptimizedVideoBackdrop.module.css';

interface OptimizedVideoBackdropProps {
  readonly asset: VideoAssetSpec;
  readonly reducedMotion: boolean;
  readonly shouldLoad: boolean;
  readonly externalPause?: boolean;
  readonly className?: string;
  readonly fallbackVisual: ReactNode;
}

type MediaMode = 'deferred' | 'video' | 'poster' | 'fallback';

const PAUSE_DEBOUNCE_MS = 85;
const PLAY_RETRY_DELAY_MS = 220;
const MAX_PLAY_RETRIES = 2;
const STALL_CHECK_INTERVAL_MS = 750;
const MAX_CONCURRENT_PLAYING = 2;

interface CoordinatorEntry {
  wantPlay: boolean;
  ratio: number;
  centerDistPx: number;
  setGranted: (granted: boolean) => void;
}

const playbackRegistry = new Map<string, CoordinatorEntry>();

function reconcileActivePlayback() {
  const candidates: Array<{ id: string; entry: CoordinatorEntry }> = [];
  for (const [id, entry] of playbackRegistry) {
    if (entry.wantPlay) {
      candidates.push({ id, entry });
    } else {
      entry.setGranted(false);
    }
  }

  candidates.sort((a, b) => {
    const ratioDiff = b.entry.ratio - a.entry.ratio;
    if (Math.abs(ratioDiff) > 0.14) {
      return ratioDiff;
    }
    return a.entry.centerDistPx - b.entry.centerDistPx;
  });

  candidates.forEach(({ entry }, rank) => {
    entry.setGranted(rank < MAX_CONCURRENT_PLAYING);
  });
}

export function OptimizedVideoBackdrop({
  asset,
  reducedMotion,
  shouldLoad,
  externalPause = false,
  className,
  fallbackVisual,
}: OptimizedVideoBackdropProps) {
  const instanceId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const desiredPlayingRef = useRef(false);
  const playPromiseRef = useRef<Promise<void> | null>(null);
  const pauseTimerRef = useRef<number | null>(null);
  const retryTimerRef = useRef<number | null>(null);
  const retryCountRef = useRef(0);

  const [inProximity, setInProximity] = useState(false);
  const [inViewport, setInViewport] = useState(false);
  const [coordinatorGranted, setCoordinatorGranted] = useState(false);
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
    if (!video || !desiredPlayingRef.current || reducedMotion || externalPause) {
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
  }, [clearRetryTimer, externalPause, reducedMotion]);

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

  // Horizontal lookahead without triggering below-the-fold fetches while Hero is at scrollY=0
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
      { rootMargin: '80px 560px 80px 560px', threshold: 0.01 },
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

  // Register with concurrency coordinator so at most MAX_CONCURRENT_PLAYING streams decode together
  useEffect(() => {
    if (mode !== 'video') {
      playbackRegistry.delete(instanceId);
      setCoordinatorGranted(false);
      return;
    }

    playbackRegistry.set(instanceId, {
      wantPlay: inViewport && !reducedMotion && !externalPause,
      ratio: 0,
      centerDistPx: Number.POSITIVE_INFINITY,
      setGranted: setCoordinatorGranted,
    });
    reconcileActivePlayback();

    return () => {
      playbackRegistry.delete(instanceId);
      reconcileActivePlayback();
    };
  }, [externalPause, inViewport, instanceId, mode, reducedMotion]);

  // Tight viewport visibility observer with multi-threshold coverage scoring
  useEffect(() => {
    const el = containerRef.current;
    if (!el || mode !== 'video') {
      return;
    }

    const viewObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) {
          return;
        }
        const rect = entry.boundingClientRect;
        const vw = window.innerWidth || 1920;
        const centerDistPx = Math.abs(rect.left + rect.width * 0.5 - vw * 0.5);
        const visible = entry.isIntersecting;

        const reg = playbackRegistry.get(instanceId);
        if (reg) {
          reg.ratio = entry.intersectionRatio;
          reg.centerDistPx = centerDistPx;
          reg.wantPlay = visible && !reducedMotion && !externalPause;
        }

        if (visible) {
          clearPauseTimer();
          setInViewport(true);
          reconcileActivePlayback();
        } else {
          clearPauseTimer();
          pauseTimerRef.current = window.setTimeout(() => {
            const stale = playbackRegistry.get(instanceId);
            if (stale) {
              stale.wantPlay = false;
              stale.ratio = 0;
            }
            setInViewport(false);
            reconcileActivePlayback();
          }, PAUSE_DEBOUNCE_MS);
        }
      },
      { rootMargin: '0px 16px 0px 16px', threshold: [0, 0.15, 0.4, 0.7, 1] },
    );

    viewObserver.observe(el);
    return () => {
      clearPauseTimer();
      viewObserver.disconnect();
    };
  }, [clearPauseTimer, externalPause, instanceId, mode, reducedMotion]);

  // Synchronized play/pause without forced non-keyframe VP9 seeks
  useEffect(() => {
    const video = videoRef.current;
    if (!video || mode !== 'video') {
      desiredPlayingRef.current = false;
      setIsPlaying(false);
      return;
    }

    if (reducedMotion || !inViewport || !coordinatorGranted || externalPause) {
      desiredPlayingRef.current = false;
      requestPause();
      return;
    }

    desiredPlayingRef.current = true;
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
      if (video.paused && video.readyState >= 2) {
        requestPlay();
        return;
      }
      const dur = video.duration;
      if (Number.isFinite(dur) && dur > 0.2 && video.currentTime >= dur - 0.08 && !video.paused) {
        video.currentTime = 0;
      }
    }, STALL_CHECK_INTERVAL_MS);

    return () => {
      window.clearInterval(watchdogId);
      clearRetryTimer();
      video.removeEventListener('canplay', handleResumeIfNeeded);
      video.removeEventListener('canplaythrough', handleResumeIfNeeded);
      video.removeEventListener('ended', handleEnded);
    };
  }, [
    clearRetryTimer,
    coordinatorGranted,
    externalPause,
    inViewport,
    mode,
    reducedMotion,
    requestPause,
    requestPlay,
  ]);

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
      data-video-active={isPlaying ? 'true' : 'false'}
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
          preload={reducedMotion ? 'none' : inViewport ? 'auto' : 'metadata'}
          muted
          loop
          playsInline
          data-chapter-video
          onPlaying={() => {
            retryCountRef.current = 0;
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
