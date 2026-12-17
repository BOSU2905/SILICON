import { useEffect, useRef, useState } from 'react';
import { HERO_CONTENT } from '../data/openingData';

export type AssetLoadStatus = 'pending' | 'loaded' | 'failed';

export interface AssetLoadEntry {
  readonly id: 'opening-shell' | 'opening-fonts' | 'hero-poster' | 'hero-video';
  readonly weight: number;
  readonly status: AssetLoadStatus;
}

export interface OpeningLoaderState {
  readonly progress: number;
  readonly isComplete: boolean;
  readonly items: readonly AssetLoadEntry[];
  readonly loadedCount: number;
  readonly failedCount: number;
  readonly pendingCount: number;
}

interface UseOpeningAssetLoaderOptions {
  readonly reducedMotion: boolean;
  readonly bypass?: boolean;
}

const INITIAL_MANIFEST: readonly AssetLoadEntry[] = [
  { id: 'opening-shell', weight: 10, status: 'pending' },
  { id: 'opening-fonts', weight: 20, status: 'pending' },
  { id: 'hero-poster', weight: 25, status: 'pending' },
  { id: 'hero-video', weight: 45, status: 'pending' },
];

function computeTargetPercent(entries: readonly AssetLoadEntry[]): {
  target: number;
  allSettled: boolean;
  loadedCount: number;
  failedCount: number;
  pendingCount: number;
} {
  let settledWeight = 0;
  let totalWeight = 0;
  let loadedCount = 0;
  let failedCount = 0;
  let pendingCount = 0;

  for (const item of entries) {
    totalWeight += item.weight;
    if (item.status === 'pending') {
      pendingCount += 1;
    } else {
      settledWeight += item.weight;
      if (item.status === 'loaded') {
        loadedCount += 1;
      } else {
        failedCount += 1;
      }
    }
  }

  const raw = totalWeight > 0 ? Math.round((settledWeight / totalWeight) * 100) : 100;
  const allSettled = pendingCount === 0;
  const target = allSettled ? 100 : Math.min(99, raw);
  return { target, allSettled, loadedCount, failedCount, pendingCount };
}

export function useOpeningAssetLoader({
  reducedMotion,
  bypass = false,
}: UseOpeningAssetLoaderOptions): OpeningLoaderState {
  const [items, setItems] = useState<readonly AssetLoadEntry[]>(() =>
    bypass
      ? INITIAL_MANIFEST.map((entry) => ({ ...entry, status: 'loaded' }))
      : INITIAL_MANIFEST,
  );
  const [displayProgress, setDisplayProgress] = useState<number>(() =>
    bypass ? 100 : 0,
  );
  const targetProgressRef = useRef<number>(bypass ? 100 : 0);
  const allSettledRef = useRef<boolean>(bypass);

  useEffect(() => {
    if (bypass) {
      setItems(INITIAL_MANIFEST.map((entry) => ({ ...entry, status: 'loaded' })));
      targetProgressRef.current = 100;
      allSettledRef.current = true;
      setDisplayProgress(100);
      return;
    }

    let cancelled = false;
    const cleanups: Array<() => void> = [];

    const markStatus = (
      id: AssetLoadEntry['id'],
      nextStatus: Exclude<AssetLoadStatus, 'pending'>,
    ) => {
      if (cancelled) {
        return;
      }
      setItems((prev) => {
        let changed = false;
        const next = prev.map((entry) => {
          if (entry.id !== id || entry.status !== 'pending') {
            return entry;
          }
          changed = true;
          return { ...entry, status: nextStatus };
        });
        if (!changed) {
          return prev;
        }
        const computed = computeTargetPercent(next);
        // Never allow target progress to regress
        targetProgressRef.current = Math.max(targetProgressRef.current, computed.target);
        allSettledRef.current = computed.allSettled;
        return next;
      });
    };

    // 1. Shell hydration frame readiness (weight 10)
    const rafId = window.requestAnimationFrame(() => {
      markStatus('opening-shell', 'loaded');
    });
    cleanups.push(() => window.cancelAnimationFrame(rafId));

    // 2. Webfont readiness with bounded safety timeout (weight 20)
    const fontTimer = window.setTimeout(() => {
      markStatus('opening-fonts', 'failed');
    }, 2500);
    cleanups.push(() => window.clearTimeout(fontTimer));

    if (document.fonts && typeof document.fonts.ready?.then === 'function') {
      document.fonts.ready
        .then(() => {
          window.clearTimeout(fontTimer);
          markStatus('opening-fonts', 'loaded');
        })
        .catch(() => {
          window.clearTimeout(fontTimer);
          markStatus('opening-fonts', 'failed');
        });
    } else {
      window.clearTimeout(fontTimer);
      markStatus('opening-fonts', 'loaded');
    }

    // 3. Critical Hero poster image preload (weight 25)
    const posterImg = new Image();
    const posterTimer = window.setTimeout(() => {
      markStatus('hero-poster', 'failed');
    }, 4000);

    const resolvePoster = (ok: boolean) => {
      window.clearTimeout(posterTimer);
      posterImg.onload = null;
      posterImg.onerror = null;
      markStatus('hero-poster', ok ? 'loaded' : 'failed');
    };

    posterImg.onload = () => resolvePoster(true);
    posterImg.onerror = () => {
      if (posterImg.src.endsWith('.webp') && HERO_CONTENT.posterSrc !== HERO_CONTENT.posterWebpSrc) {
        posterImg.onerror = () => resolvePoster(false);
        posterImg.src = HERO_CONTENT.posterSrc;
      } else {
        resolvePoster(false);
      }
    };
    posterImg.src = HERO_CONTENT.posterWebpSrc;

    cleanups.push(() => {
      window.clearTimeout(posterTimer);
      posterImg.onload = null;
      posterImg.onerror = null;
    });

    // 4. Critical Hero video preload — only opening Hero asset, never Chapter 01 assets (weight 45)
    if (reducedMotion) {
      markStatus('hero-video', 'loaded');
    } else {
      const videoProbe = document.createElement('video');
      videoProbe.muted = true;
      videoProbe.playsInline = true;
      videoProbe.preload = 'auto';

      const supportsVp9 = videoProbe.canPlayType('video/webm; codecs="vp9"') !== '';
      let activeVideoUrl = supportsVp9 ? HERO_CONTENT.videoWebmSrc : HERO_CONTENT.videoSrc;

      const videoTimer = window.setTimeout(() => {
        markStatus('hero-video', 'failed');
      }, 5000);

      const resolveVideo = (ok: boolean) => {
        window.clearTimeout(videoTimer);
        videoProbe.onloadeddata = null;
        videoProbe.oncanplay = null;
        videoProbe.onerror = null;
        videoProbe.removeAttribute('src');
        videoProbe.load();
        markStatus('hero-video', ok ? 'loaded' : 'failed');
      };

      videoProbe.onloadeddata = () => resolveVideo(true);
      videoProbe.oncanplay = () => resolveVideo(true);
      videoProbe.onerror = () => {
        if (activeVideoUrl === HERO_CONTENT.videoWebmSrc) {
          activeVideoUrl = HERO_CONTENT.videoSrc;
          videoProbe.src = activeVideoUrl;
          videoProbe.load();
        } else {
          resolveVideo(false);
        }
      };

      videoProbe.src = activeVideoUrl;
      videoProbe.load();

      cleanups.push(() => {
        window.clearTimeout(videoTimer);
        videoProbe.onloadeddata = null;
        videoProbe.oncanplay = null;
        videoProbe.onerror = null;
        videoProbe.removeAttribute('src');
        videoProbe.load();
      });
    }

    // Smooth monotonic display counter toward settled target (capped <100 until allSettled)
    const tickId = window.setInterval(() => {
      if (cancelled) {
        return;
      }
      setDisplayProgress((prev) => {
        const cap = allSettledRef.current ? 100 : Math.min(99, targetProgressRef.current);
        if (prev >= cap) {
          return prev;
        }
        const diff = cap - prev;
        const step = diff > 18 ? Math.ceil(diff * 0.35) : Math.max(2, Math.ceil(diff * 0.45));
        return Math.min(cap, prev + step);
      });
    }, 32);

    cleanups.push(() => window.clearInterval(tickId));

    return () => {
      cancelled = true;
      for (const cleanup of cleanups) {
        cleanup();
      }
    };
  }, [bypass, reducedMotion]);

  const { allSettled, loadedCount, failedCount, pendingCount } = computeTargetPercent(items);
  const effectiveProgress = allSettled ? displayProgress : Math.min(99, displayProgress);
  const isComplete = allSettled && effectiveProgress >= 100;

  return {
    progress: effectiveProgress,
    isComplete,
    items,
    loadedCount,
    failedCount,
    pendingCount,
  };
}
