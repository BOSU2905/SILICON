export type DualTimelineVendor = 'nvidia' | 'radeon';

export type TimelineOwnershipSource =
  | 'pointer'
  | 'keyboard'
  | 'explicit'
  | 'touch';

export type LaneVisualState =
  | 'idle'
  | 'active'
  | 'inactive'
  | 'focused'
  | 'touch-selected';

export interface DualYearGpuStation {
  readonly id: string;
  readonly year: number;
  readonly yearLabel: string;
  readonly index: number;
  readonly vendorDisplayName: string;
  readonly productName: string;
  readonly imageSrc?: string;
  readonly imageAlt?: string;
  readonly imageCredit?: string;
  readonly imageWidth?: number;
  readonly imageHeight?: number;
  readonly placeholderTag?: string;
}

export interface DualLaneConfig {
  readonly vendor: DualTimelineVendor;
  readonly side: 'left' | 'right';
  readonly brandTitle: string;
  readonly stations: readonly DualYearGpuStation[];
}
