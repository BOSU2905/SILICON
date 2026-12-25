import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ScrollTrigger } from '../../motion/gsapSetup';
import {
  CHAPTER_HASH,
  CHAPTER_ORDER,
  buildNormalizedUrl,
  chapterRank,
  getNextChapterId,
  isChapterUnlocked,
  loadPersistedProgression,
  parseRequestedChapterFromLocation,
  resolveInitialNavigation,
  savePersistedProgression,
  unlockProgressionThroughChapter,
  type ChapterId,
  type PersistedProgressionState,
} from './chapterProgression';

export function resolveChapterAnchorY(target: ChapterId): number {
  if (typeof window === 'undefined') {
    return 0;
  }

  if (target === 'hero') {
    return 0;
  }

  if (target === 'ch01') {
    const pin = ScrollTrigger.getById('ch01-horizontal-pin');
    if (pin && Number.isFinite(pin.start) && pin.start > 0) {
      return Math.round(pin.start);
    }
    const el = document.getElementById('chapter-01-horizontal');
    return el ? Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY)) : 0;
  }

  if (target === 'ch02') {
    const ch01Pin = ScrollTrigger.getById('ch01-horizontal-pin');
    const el =
      document.querySelector<HTMLElement>('[data-ch02-opening]') ??
      document.getElementById('chapter-02-minds-behind') ??
      document.querySelector<HTMLElement>('[data-chapter="02"]');
    const elTop = el
      ? Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY))
      : 0;
    const minAfterCh01 =
      ch01Pin && Number.isFinite(ch01Pin.end) ? Math.round(ch01Pin.end) + 24 : 0;
    return Math.max(elTop + 16, minAfterCh01);
  }

  if (target === 'ch03') {
    const adaptiveEl = document.querySelector<HTMLElement>('[data-ch03c-adaptive]');
    if (adaptiveEl && adaptiveEl.getBoundingClientRect().height > 0) {
      return Math.max(0, Math.round(adaptiveEl.getBoundingClientRect().top + window.scrollY));
    }
    const desktopEl = document.getElementById('chapter-03-evolution');
    if (desktopEl && desktopEl.getBoundingClientRect().height > 0) {
      return Math.max(0, Math.round(desktopEl.getBoundingClientRect().top + window.scrollY));
    }
    const rootEl = document.querySelector<HTMLElement>('[data-chapter="03c"]');
    return rootEl
      ? Math.max(0, Math.round(rootEl.getBoundingClientRect().top + window.scrollY))
      : 0;
  }

  if (target === 'ch04') {
    const el =
      document.getElementById('chapter-04-threshold') ??
      document.querySelector<HTMLElement>('[data-chapter="04"]');
    return el ? Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY)) : 0;
  }

  const el =
    document.getElementById('chapter-05-next-frontier') ??
    document.querySelector<HTMLElement>('[data-chapter="05"]');
  return el ? Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY)) : 0;
}

export interface ChapterProgressionController {
  readonly currentChapter: ChapterId;
  readonly highestUnlockedChapter: ChapterId;
  readonly completedChapters: readonly ChapterId[];
  readonly initialTargetChapter: ChapterId;
  readonly scrollYRef: React.MutableRefObject<number>;
  readonly currentChapterRef: React.MutableRefObject<ChapterId>;
  readonly highestUnlockedRef: React.MutableRefObject<ChapterId>;
  readonly isProgrammaticScrollRef: React.MutableRefObject<boolean>;
  readonly completeChapter: (id: ChapterId) => void;
  readonly setActiveChapter: (
    id: ChapterId,
    options?: { readonly pushHistory?: boolean },
  ) => void;
  readonly navigateToChapter: (
    target: ChapterId,
    behavior?: ScrollBehavior,
  ) => void;
}

export function useChapterProgression(): ChapterProgressionController {
  const initialResolutionRef = useRef<{
    persisted: PersistedProgressionState;
    targetChapter: ChapterId;
    wasRedirected: boolean;
    normalizedUrl: string;
  } | null>(null);

  if (!initialResolutionRef.current) {
    const persisted = loadPersistedProgression();
    const resolved =
      typeof window !== 'undefined'
        ? resolveInitialNavigation(window.location, persisted)
        : {
            targetChapter: 'hero' as ChapterId,
            wasRedirected: false,
            normalizedUrl: '',
            resolvedState: persisted,
          };

    initialResolutionRef.current = {
      persisted: resolved.resolvedState,
      targetChapter: resolved.targetChapter,
      wasRedirected: resolved.wasRedirected,
      normalizedUrl: resolved.normalizedUrl,
    };
  }

  const initial = initialResolutionRef.current;

  const [state, setState] = useState<PersistedProgressionState>(
    () => initial.persisted,
  );

  const stateRef = useRef<PersistedProgressionState>(state);
  stateRef.current = state;

  const currentChapterRef = useRef<ChapterId>(state.currentChapter);
  currentChapterRef.current = state.currentChapter;

  const highestUnlockedRef = useRef<ChapterId>(state.highestUnlockedChapter);
  highestUnlockedRef.current = state.highestUnlockedChapter;

  // Ephemeral scroll position strictly separated from chapter authority & unlock state
  const scrollYRef = useRef<number>(0);
  const isProgrammaticScrollRef = useRef<boolean>(
    initial.targetChapter !== 'hero',
  );
  const programmaticTimerRef = useRef<number | null>(null);
  const redirectedInitialRef = useRef<boolean>(false);
  const handlingPopRef = useRef<boolean>(false);

  const markProgrammaticScroll = useCallback((durationMs = 700) => {
    isProgrammaticScrollRef.current = true;
    if (programmaticTimerRef.current !== null) {
      window.clearTimeout(programmaticTimerRef.current);
    }
    programmaticTimerRef.current = window.setTimeout(() => {
      isProgrammaticScrollRef.current = false;
      programmaticTimerRef.current = null;
    }, durationMs);
  }, []);

  useLayoutEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    if (initial.targetChapter === 'hero') {
      window.scrollTo(0, 0);
      scrollYRef.current = 0;
    } else if (!redirectedInitialRef.current) {
      redirectedInitialRef.current = true;
      const currentFull = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (initial.normalizedUrl && currentFull !== initial.normalizedUrl) {
        window.history.replaceState(
          { chapter: initial.targetChapter },
          '',
          initial.normalizedUrl,
        );
      }
      savePersistedProgression(stateRef.current);
    }

    if (initial.wasRedirected && !redirectedInitialRef.current) {
      redirectedInitialRef.current = true;
      window.history.replaceState(
        { chapter: initial.targetChapter },
        '',
        initial.normalizedUrl,
      );
      savePersistedProgression(stateRef.current);
    }
  }, [initial]);

  useEffect(() => {
    const onScroll = () => {
      scrollYRef.current = window.scrollY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (programmaticTimerRef.current !== null) {
        window.clearTimeout(programmaticTimerRef.current);
      }
    };
  }, []);

  const syncBrowserHistory = useCallback(
    (target: ChapterId, pushHistory: boolean) => {
      if (typeof window === 'undefined') {
        return;
      }
      const nextUrl = buildNormalizedUrl(window.location, target, true);
      const currentFull = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (currentFull === nextUrl) {
        return;
      }
      const historyState = { chapter: target };
      if (pushHistory) {
        window.history.pushState(historyState, '', nextUrl);
      } else {
        window.history.replaceState(historyState, '', nextUrl);
      }
    },
    [],
  );

  const completeChapter = useCallback((id: ChapterId) => {
    const prev = stateRef.current;
    const alreadyCompleted = prev.completedChapters.includes(id);
    const nextChapter = getNextChapterId(id);

    let nextHighest = prev.highestUnlockedChapter;
    if (
      nextChapter &&
      chapterRank(nextChapter) > chapterRank(prev.highestUnlockedChapter)
    ) {
      nextHighest = nextChapter;
    }

    if (alreadyCompleted && nextHighest === prev.highestUnlockedChapter) {
      return;
    }

    const completedSet = new Set<ChapterId>(prev.completedChapters);
    completedSet.add(id);
    const orderedCompleted = CHAPTER_ORDER.filter((ch) => completedSet.has(ch));

    const updated: PersistedProgressionState = {
      currentChapter: prev.currentChapter,
      highestUnlockedChapter: nextHighest,
      completedChapters: orderedCompleted,
    };

    stateRef.current = updated;
    highestUnlockedRef.current = updated.highestUnlockedChapter;
    setState(updated);
    savePersistedProgression(updated);
  }, []);

  const setActiveChapter = useCallback(
    (id: ChapterId, options?: { readonly pushHistory?: boolean }) => {
      if (isProgrammaticScrollRef.current) {
        return;
      }
      const prev = stateRef.current;
      if (!isChapterUnlocked(id, prev.highestUnlockedChapter)) {
        return;
      }
      if (prev.currentChapter === id) {
        const expectedHash = CHAPTER_HASH[id];
        if (window.location.hash !== expectedHash && (expectedHash || window.location.hash)) {
          syncBrowserHistory(id, false);
        }
        return;
      }

      const updated: PersistedProgressionState = {
        ...prev,
        currentChapter: id,
      };
      stateRef.current = updated;
      currentChapterRef.current = id;
      setState(updated);
      savePersistedProgression(updated);
      syncBrowserHistory(id, options?.pushHistory ?? true);
    },
    [syncBrowserHistory],
  );

  const navigateToChapter = useCallback(
    (target: ChapterId, behavior: ScrollBehavior = 'smooth') => {
      const highest = highestUnlockedRef.current;
      const resolvedTarget = isChapterUnlocked(target, highest) ? target : highest;
      const wasBlocked = resolvedTarget !== target;

      const updated: PersistedProgressionState = {
        ...stateRef.current,
        currentChapter: resolvedTarget,
      };
      stateRef.current = updated;
      currentChapterRef.current = resolvedTarget;
      setState(updated);
      savePersistedProgression(updated);

      syncBrowserHistory(resolvedTarget, !wasBlocked);
      markProgrammaticScroll(behavior === 'auto' ? 450 : 2200);

      const scrollTargetY = () => {
        if (resolvedTarget === 'hero') {
          window.scrollTo({ top: 0, behavior });
          scrollYRef.current = 0;
          return;
        }
        const y = resolveChapterAnchorY(resolvedTarget);
        window.scrollTo({ top: y, behavior });
        scrollYRef.current = y;
      };

      scrollTargetY();
    },
    [markProgrammaticScroll, syncBrowserHistory],
  );

  useEffect(() => {
    const handleLocationNavigation = () => {
      if (handlingPopRef.current) {
        return;
      }
      handlingPopRef.current = true;

      try {
        const requested = parseRequestedChapterFromLocation(window.location);
        const resolvedTarget: ChapterId = requested ?? 'hero';
        const prevChapter = currentChapterRef.current;

        const nextState = isChapterUnlocked(
          resolvedTarget,
          highestUnlockedRef.current,
        )
          ? {
              ...stateRef.current,
              currentChapter: resolvedTarget,
            }
          : unlockProgressionThroughChapter(stateRef.current, resolvedTarget);

        stateRef.current = nextState;
        currentChapterRef.current = nextState.currentChapter;
        highestUnlockedRef.current = nextState.highestUnlockedChapter;
        setState(nextState);
        savePersistedProgression(nextState);

        // Intra-chapter world query transitions on ch05 must not yank scroll
        if (resolvedTarget === 'ch05' && prevChapter === 'ch05') {
          return;
        }

        markProgrammaticScroll(550);
        window.requestAnimationFrame(() => {
          const y = resolveChapterAnchorY(resolvedTarget);
          window.scrollTo({ top: y, behavior: 'auto' });
          scrollYRef.current = y;
        });
      } finally {
        window.setTimeout(() => {
          handlingPopRef.current = false;
        }, 0);
      }
    };

    window.addEventListener('popstate', handleLocationNavigation);
    window.addEventListener('hashchange', handleLocationNavigation);
    return () => {
      window.removeEventListener('popstate', handleLocationNavigation);
      window.removeEventListener('hashchange', handleLocationNavigation);
    };
  }, [markProgrammaticScroll]);

  return {
    currentChapter: state.currentChapter,
    highestUnlockedChapter: state.highestUnlockedChapter,
    completedChapters: state.completedChapters,
    initialTargetChapter: initial.targetChapter,
    scrollYRef,
    currentChapterRef,
    highestUnlockedRef,
    isProgrammaticScrollRef,
    completeChapter,
    setActiveChapter,
    navigateToChapter,
  };
}
