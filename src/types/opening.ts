export type OpeningSceneId = '01' | '02' | '03' | '04';

export type MontagePlateId = 'raster' | 'wireframe' | 'parallel' | 'lithography';

export type EvolutionActId = 'act-01' | 'act-02' | 'act-03' | 'act-04';

export type GpuApplicationDomainId =
  | 'gaming'
  | 'film-vfx'
  | 'engineering-sim'
  | 'artificial-intelligence'
  | 'scientific-computing';

export type MediaAuthenticityClass =
  | 'authentic-historical'
  | 'modern-illustrative'
  | 'promotional'
  | 'procedural-placeholder';

export interface VideoAssetSpec {
  readonly webmSrc: string;
  readonly mp4Src: string;
  readonly posterSrc: string;
  readonly width: number;
  readonly height: number;
  readonly authenticityClass: MediaAuthenticityClass;
  readonly creditLine: string;
  readonly licenseLabel: string;
  readonly sourceUrl: string;
}

export interface MontagePlate {
  readonly id: MontagePlateId;
  readonly indexLabel: string;
  readonly title: string;
  readonly subtitle: string;
  readonly thematicNote: string;
  readonly provenanceTag: string;
}

export interface OpeningHeroContent {
  readonly brandMark: string;
  readonly title: string;
  readonly leadSentence: string;
  readonly philosophySentence: string;
  readonly videoWebmSrc: string;
  readonly videoSrc: string;
  readonly posterWebpSrc: string;
  readonly posterSrc: string;
}

export interface EvolutionActData {
  readonly id: EvolutionActId;
  readonly actCode: string;
  readonly shortLabel: string;
  readonly title: string;
  readonly caption: string;
  readonly placeholderTag: string;
  readonly authenticityClass: MediaAuthenticityClass;
  readonly video?: VideoAssetSpec;
}

export interface GpuApplicationBeat {
  readonly id: GpuApplicationDomainId;
  readonly indexLabel: string;
  readonly title: string;
  readonly caption: string;
  readonly placeholderTag: string;
  readonly authenticityClass: MediaAuthenticityClass;
  readonly video?: VideoAssetSpec;
}

export interface TemporaryAssetRecord {
  readonly id: string;
  readonly scene: string;
  readonly kind: string;
  readonly authenticityClass: MediaAuthenticityClass;
  readonly source: string;
  readonly license: string;
  readonly fileSize: string;
  readonly replacementRequirement: string;
}
