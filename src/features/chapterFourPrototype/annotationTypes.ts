export type SpecimenId = 'exterior' | 'pcb';

export type AnnotationZoneId =
  | 'upper-left'
  | 'upper-right'
  | 'middle-left'
  | 'middle-right'
  | 'lower-left'
  | 'lower-right';

export interface ScreenRect {
  readonly left: number;
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
  readonly width: number;
  readonly height: number;
}

export interface ProjectedProductBounds extends ScreenRect {
  readonly centerX: number;
  readonly centerY: number;
  readonly meshRects: readonly ScreenRect[];
}

export interface SpecimenLightingConfig {
  readonly env: number;
  readonly key: number;
  readonly rim: number;
  readonly counterRim: number;
  readonly shadowOpacity: number;
}

export interface SpecimenDiagnostics {
  readonly ready: boolean;
  readonly presentNodes: readonly string[];
  readonly fanNodes: readonly string[];
  readonly animationNames: readonly string[];
  readonly animationDurationSec: number;
  readonly boundsSize: readonly [number, number, number];
  readonly centerDistanceFromOrigin: number;
  readonly memoryGeometries: number;
  readonly memoryTextures: number;
}

export interface HardwareAnnotation {
  readonly id: string;
  readonly indexLabel: string;
  readonly shortLabel: string;
  readonly title: string;
  readonly description: string;
  readonly componentNodeName: string;
  readonly anchor: readonly [number, number, number];
  readonly calloutOffset: readonly [number, number];
  readonly align: 'left' | 'right';
}

export interface HardwareSpecimenConfig {
  readonly id: SpecimenId;
  readonly specimenId: string;
  readonly selectorLabel: string;
  readonly chapterLabel: string;
  readonly title: string;
  readonly subtitle: string;
  readonly modelUrl: string;
  readonly fallbackImageUrl: string;
  readonly fallbackAlt: string;
  readonly stageAriaLabel: string;
  readonly loadingLabel: string;
  readonly attributionText: string;
  readonly licenseLabel: string;
  readonly licenseUrl: string;
  readonly heroCameraPos: readonly [number, number, number];
  readonly heroCameraTarget: readonly [number, number, number];
  readonly introStartCameraPos: readonly [number, number, number];
  readonly transitionApproachPos: readonly [number, number, number];
  readonly minZoomDistance: number;
  readonly maxZoomDistance: number;
  readonly hasFanAnimation: boolean;
  readonly lighting: SpecimenLightingConfig;
  readonly shadowPosition: readonly [number, number, number];
  readonly shadowScale: readonly [number, number, number];
  readonly shadowRollDeg: number;
  readonly annotations: readonly HardwareAnnotation[];
}

export interface ProjectedAnnotationPoint {
  readonly id: string;
  readonly x: number;
  readonly y: number;
  readonly visible: boolean;
  readonly inViewport: boolean;
  readonly occluded: boolean;
  readonly depth: number;
}

export interface AnnotationProjectionFrame {
  readonly specimenId: string;
  readonly viewportWidth: number;
  readonly viewportHeight: number;
  readonly points: readonly ProjectedAnnotationPoint[];
  readonly productBounds: ProjectedProductBounds | null;
}
