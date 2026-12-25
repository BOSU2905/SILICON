import { isValidWorldId } from '../chapterFive3D/worldTypes';

export type ChapterId = 'hero' | 'ch01' | 'ch02' | 'ch03' | 'ch04' | 'ch05';

export const CHAPTER_ORDER: readonly ChapterId[] = [
  'hero',
  'ch01',
  'ch02',
  'ch03',
  'ch04',
  'ch05',
];

export const CHAPTER_HASH: Record<ChapterId, string> = {
  hero: '',
  ch01: '#chapter-01-evolution',
  ch02: '#chapter-02-minds-behind',
  ch03: '#chapter-03-evolution',
  ch04: '#chapter-04-threshold',
  ch05: '#chapter-05-next-frontier',
};

export const PROGRESSION_STORAGE_KEY = 'silicon.progression.v1';

export interface PersistedProgressionState {
  readonly currentChapter: ChapterId;
  readonly highestUnlockedChapter: ChapterId;
  readonly completedChapters: readonly ChapterId[];
}

export interface InitialNavigationResolution {
  readonly targetChapter: ChapterId;
  readonly wasRedirected: boolean;
  readonly normalizedUrl: string;
  readonly resolvedState: PersistedProgressionState;
}

const VALID_CHAPTER_SET = new Set<ChapterId>(CHAPTER_ORDER);

export function isValidChapterId(value: unknown): value is ChapterId {
  return typeof value === 'string' && VALID_CHAPTER_SET.has(value as ChapterId);
}

export function chapterRank(id: ChapterId): number {
  return CHAPTER_ORDER.indexOf(id);
}

export function isChapterUnlocked(
  target: ChapterId,
  highestUnlocked: ChapterId,
): boolean {
  return chapterRank(target) <= chapterRank(highestUnlocked);
}

export function getNextChapterId(id: ChapterId): ChapterId | null {
  const rank = chapterRank(id);
  if (rank < 0 || rank >= CHAPTER_ORDER.length - 1) {
    return null;
  }
  return CHAPTER_ORDER[rank + 1];
}

export function normalizeChapterToken(raw: string | null | undefined): ChapterId | null {
  if (!raw) {
    return null;
  }
  const normalized = raw.trim().toLowerCase().replace(/^#/, '');
  if (!normalized) {
    return null;
  }

  if (normalized === 'hero' || normalized === '00' || normalized === 'ch00') {
    return 'hero';
  }
  if (
    normalized === 'ch01' ||
    normalized === '01' ||
    normalized === '1' ||
    normalized === 'chapter-01' ||
    normalized === 'chapter-01-horizontal' ||
    normalized === 'chapter-01-evolution' ||
    normalized === 'ch01-transition'
  ) {
    return 'ch01';
  }
  if (
    normalized === 'ch02' ||
    normalized === '02' ||
    normalized === '2' ||
    normalized === 'chapter-02' ||
    normalized === 'chapter-02-minds-behind' ||
    normalized === 'ch02-transition' ||
    normalized === 'ch02-chronology-stage'
  ) {
    return 'ch02';
  }
  if (
    normalized === 'ch03' ||
    normalized === '03' ||
    normalized === '3' ||
    normalized === 'chapter-03' ||
    normalized === 'chapter-03-evolution' ||
    normalized === 'ch03-transition' ||
    normalized === '03a' ||
    normalized === '03b' ||
    normalized === '03c'
  ) {
    return 'ch03';
  }
  if (
    normalized === 'ch04' ||
    normalized === '04' ||
    normalized === '4' ||
    normalized === 'chapter-04' ||
    normalized === 'chapter-04-threshold'
  ) {
    return 'ch04';
  }
  if (
    normalized === 'ch05' ||
    normalized === '05' ||
    normalized === '5' ||
    normalized === 'chapter-05' ||
    normalized === 'chapter-05-next-frontier' ||
    normalized === 'next-frontier' ||
    normalized === '05a'
  ) {
    return 'ch05';
  }
  return null;
}

export function parseRequestedChapterFromLocation(loc: {
  readonly search: string;
  readonly hash: string;
}): ChapterId | null {
  const params = new URLSearchParams(loc.search);
  const fromQuery = normalizeChapterToken(params.get('chapter'));
  if (fromQuery) {
    return fromQuery;
  }

  if (params.has('ch05')) {
    return 'ch05';
  }

  if (params.has('ch03')) {
    return 'ch03';
  }

  const fromHash = normalizeChapterToken(loc.hash);
  if (fromHash) {
    return fromHash;
  }

  const worldParam = params.get('world');
  if (isValidWorldId(worldParam)) {
    return 'ch05';
  }

  return null;
}

export function unlockProgressionThroughChapter(
  state: PersistedProgressionState,
  target: ChapterId,
): PersistedProgressionState {
  const targetRank = chapterRank(target);
  const completedSet = new Set<ChapterId>(state.completedChapters);
  for (let i = 0; i < targetRank; i += 1) {
    completedSet.add(CHAPTER_ORDER[i]);
  }
  const orderedCompleted = CHAPTER_ORDER.filter((ch) => completedSet.has(ch));
  const highestRank = Math.max(chapterRank(state.highestUnlockedChapter), targetRank);
  const highestUnlockedChapter = CHAPTER_ORDER[highestRank] ?? target;

  return sanitizeProgressionState({
    currentChapter: target,
    highestUnlockedChapter,
    completedChapters: orderedCompleted,
  });
}

export function sanitizeProgressionState(
  candidate: Partial<PersistedProgressionState> | null | undefined,
): PersistedProgressionState {
  const fallback: PersistedProgressionState = {
    currentChapter: 'hero',
    highestUnlockedChapter: 'hero',
    completedChapters: [],
  };

  if (!candidate || typeof candidate !== 'object') {
    return fallback;
  }

  const rawCompleted = Array.isArray(candidate.completedChapters)
    ? candidate.completedChapters.filter(isValidChapterId)
    : [];
  const completedSet = new Set<ChapterId>(rawCompleted);

  // Enforce strict sequential completion chain: chapter N+1 requires chapter 0..N completed
  let contiguousHighest: ChapterId = 'hero';
  const verifiedCompleted: ChapterId[] = [];
  for (let i = 0; i < CHAPTER_ORDER.length - 1; i += 1) {
    const ch = CHAPTER_ORDER[i];
    if (completedSet.has(ch)) {
      verifiedCompleted.push(ch);
      contiguousHighest = CHAPTER_ORDER[i + 1];
    } else {
      break;
    }
  }

  const requestedCurrent = isValidChapterId(candidate.currentChapter)
    ? candidate.currentChapter
    : 'hero';
  const clampedCurrent =
    chapterRank(requestedCurrent) <= chapterRank(contiguousHighest)
      ? requestedCurrent
      : contiguousHighest;

  return {
    currentChapter: clampedCurrent,
    highestUnlockedChapter: contiguousHighest,
    completedChapters: verifiedCompleted,
  };
}

export function loadPersistedProgression(): PersistedProgressionState {
  if (typeof window === 'undefined') {
    return {
      currentChapter: 'hero',
      highestUnlockedChapter: 'hero',
      completedChapters: [],
    };
  }

  try {
    const raw = window.sessionStorage.getItem(PROGRESSION_STORAGE_KEY);
    if (!raw) {
      return {
        currentChapter: 'hero',
        highestUnlockedChapter: 'hero',
        completedChapters: [],
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedProgressionState>;
    return sanitizeProgressionState(parsed);
  } catch {
    return {
      currentChapter: 'hero',
      highestUnlockedChapter: 'hero',
      completedChapters: [],
    };
  }
}

export function savePersistedProgression(state: PersistedProgressionState): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.sessionStorage.setItem(
      PROGRESSION_STORAGE_KEY,
      JSON.stringify(sanitizeProgressionState(state)),
    );
  } catch {
    // Ignore storage quota/privacy mode failures safely
  }
}

export function buildNormalizedUrl(
  loc: { readonly pathname: string; readonly search: string },
  targetChapter: ChapterId,
  stripLockedParams = false,
): string {
  const params = new URLSearchParams(loc.search);
  if (stripLockedParams) {
    params.delete('chapter');
    if (targetChapter !== 'ch03') {
      params.delete('ch03');
    }
    if (targetChapter !== 'ch05') {
      params.delete('world');
      params.delete('ch05');
    }
  } else if (targetChapter !== 'ch05') {
    params.delete('world');
    params.delete('ch05');
  }
  const worldParam = params.get('world');
  if (targetChapter === 'ch05' && worldParam && !isValidWorldId(worldParam)) {
    params.delete('world');
  }
  const query = params.toString();
  const hash = CHAPTER_HASH[targetChapter];
  return `${loc.pathname}${query ? `?${query}` : ''}${hash}`;
}

export function resolveInitialNavigation(
  loc: { readonly pathname: string; readonly search: string; readonly hash: string },
  persisted: PersistedProgressionState,
): InitialNavigationResolution {
  const requested = parseRequestedChapterFromLocation(loc);

  if (requested) {
    const resolvedState = isChapterUnlocked(requested, persisted.highestUnlockedChapter)
      ? sanitizeProgressionState({
          ...persisted,
          currentChapter: requested,
        })
      : unlockProgressionThroughChapter(persisted, requested);

    return {
      targetChapter: requested,
      wasRedirected: false,
      normalizedUrl: buildNormalizedUrl(loc, requested, false),
      resolvedState,
    };
  }

  const fallbackState = sanitizeProgressionState(persisted);
  return {
    targetChapter: fallbackState.currentChapter,
    wasRedirected: false,
    normalizedUrl: buildNormalizedUrl(loc, fallbackState.currentChapter, false),
    resolvedState: fallbackState,
  };
}
