import type { MediaAuthenticityClass } from './opening';

export type ChapterTwoLineage = 'nvidia' | 'ati' | 'convergence';

export type EpistemicTag =
  | 'verified-fact'
  | 'secondary-corroborated'
  | 'technical-interpretation'
  | 'editorial-interpretation';

export interface ChapterTwoImageAsset {
  readonly id: string;
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  readonly aspectRatio: string;
  readonly caption: string;
  readonly authenticityClass: MediaAuthenticityClass;
  readonly authenticityLabel: string;
  readonly creditLine: string;
  readonly licenseLabel: string;
  readonly sourceUrl: string;
}

export interface FounderEntry {
  readonly name: string;
  readonly legalOrEditorialNote?: string;
  readonly role: string;
  readonly lineageSummary: string;
  readonly epistemicTag: EpistemicTag;
}

export interface ChronologyMilestone {
  readonly year: string;
  readonly title: string;
  readonly detail: string;
  readonly epistemicTag: EpistemicTag;
}

export interface LineageSectionData {
  readonly id: 'nvidia' | 'ati';
  readonly sectionCode: string;
  readonly lineage: ChapterTwoLineage;
  readonly yearAnchor: string;
  readonly locationLine: string;
  readonly incorporationNote: string;
  readonly title: string;
  readonly thesis: string;
  readonly narrativeParagraphs: readonly string[];
  readonly founders: readonly FounderEntry[];
  readonly portraitGapNote: string;
  readonly milestones: readonly ChronologyMilestone[];
  readonly primaryPlate: ChapterTwoImageAsset;
  readonly secondaryPlates: readonly ChapterTwoImageAsset[];
}

export interface TurningPointBranch {
  readonly id: 'amd-ati' | 'nvidia-compute';
  readonly label: string;
  readonly dateCode: string;
  readonly headline: string;
  readonly summary: string;
  readonly heritageOutcome: string;
  readonly primaryFilingNote: string;
  readonly plate: ChapterTwoImageAsset;
}
