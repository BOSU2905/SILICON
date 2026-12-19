import type { MediaAuthenticityClass } from './opening';

export type LineageId = 'nvidia' | 'ati';

export type MilestoneLayout =
  | 'editorial-left-visual-right'
  | 'visual-left-editorial-right'
  | 'schematic-hero';

export type SchematicKind =
  | 'nv20-programmable-shaders'
  | 'ati-mach-2d-coprocessor'
  | 'nv-g80-unified-cuda';

export type EpistemicTag =
  | 'verified-fact'
  | 'secondary-corroborated'
  | 'technical-interpretation'
  | 'editorial-interpretation';

export interface ChapterTwoPlateAsset {
  readonly id: string;
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  readonly aspectRatio: string;
  readonly objectPosition?: string;
  readonly caption: string;
  readonly authenticityClass: MediaAuthenticityClass;
  readonly authenticityLabel: string;
  readonly creditLine: string;
  readonly licenseLabel: string;
  readonly sourceUrl: string;
}

export interface CompanySelectionPanelData {
  readonly id: LineageId;
  readonly companyName: string;
  readonly foundedLabel: string;
  readonly location: string;
  readonly foundersSummary: string;
  readonly visual: ChapterTwoPlateAsset;
}

export interface FounderRecord {
  readonly name: string;
  readonly legalOrEditorialNote?: string;
  readonly role: string;
  readonly lineageSummary: string;
  readonly epistemicTag: EpistemicTag;
}

export interface CorporateFilingNote {
  readonly identifier: string;
  readonly issuer: string;
  readonly accessionOrDate: string;
  readonly summary: string;
  readonly url: string;
}

export interface ArchivalGapRecord {
  readonly id: string;
  readonly subject: string;
  readonly resolutionNote: string;
}

export interface ChronologyStation {
  readonly id: string;
  readonly stationIndex: number;
  readonly year: string;
  readonly headline: string;
  readonly whatHappened: string;
  readonly whyItMattered: string;
  readonly foundersLine?: string;
  readonly distinctionNote?: string;
  readonly layout: MilestoneLayout;
  readonly plate?: ChapterTwoPlateAsset;
  readonly schematic?: SchematicKind;
  readonly schematicTitle?: string;
  readonly schematicCaption?: string;
  readonly isFinalStation?: boolean;
  readonly dossierFocusNote: string;
  readonly epistemicTag: EpistemicTag;
}

export interface LineageDataset {
  readonly id: LineageId;
  readonly displayName: string;
  readonly shortName: string;
  readonly startYear: string;
  readonly spanLabel: string;
  readonly location: string;
  readonly selectionSummary: string;
  readonly selectionVisual: ChapterTwoPlateAsset;
  readonly incorporationSummary: string;
  readonly founders: readonly FounderRecord[];
  readonly filings: readonly CorporateFilingNote[];
  readonly discrepancyNotes: readonly string[];
  readonly portraitGapNote: string;
  readonly gapIds: readonly ArchivalGapRecord[];
  readonly stations: readonly [
    ChronologyStation,
    ChronologyStation,
    ChronologyStation,
  ];
}

export interface ConvergenceDevelopment {
  readonly id: 'amd-ati' | 'nvidia-g80-cuda';
  readonly lineageAccent: LineageId;
  readonly dateStamp: string;
  readonly categoryTag: string;
  readonly headline: string;
  readonly whatChanged: string;
  readonly whyItMattered: string;
  readonly continuityNote: string;
  readonly filingNote: string;
  readonly plate?: ChapterTwoPlateAsset;
  readonly schematic?: SchematicKind;
  readonly schematicTitle?: string;
  readonly schematicCaption?: string;
  readonly dossierDeepNote: string;
}

export interface DossierContextTarget {
  readonly lineageId: LineageId;
  readonly stationId: string;
  readonly convergenceId?: 'amd-ati' | 'nvidia-g80-cuda';
}
