import type {
  AiLocalityMode,
  SimResolutionMode,
} from '../chapterFive/chapterFiveContent';
import type { QualityTier } from './qualityTier';

export type { AiLocalityMode, SimResolutionMode };

export type WorldId =
  | 'ai-acceleration'
  | 'neural-rendering'
  | 'generative-ai'
  | 'real-time-simulation'
  | 'finale';

export type ImplementedWorldId = WorldId;

export type NeuralViewMode = 'raw' | 'reconstructed';

export type WorldTransitionKind =
  | 'aperture-push-in'
  | 'matrix-to-rays'
  | 'geo-to-volumetric'
  | 'slice-to-boundary'
  | 'flow-to-horizon'
  | 'spatial-reframe';

export type WorldTransitionRole = 'entering' | 'steady' | 'exiting';

export type FrameloopMode = 'always' | 'demand' | 'never';

export interface WorldDefinition {
  readonly id: WorldId;
  readonly indexCode: string;
  readonly shortLabel: string;
  readonly compactLabel: string;
  readonly spatialTitle: string;
  readonly thesis: string;
  readonly implemented: boolean;
}

export interface ChapterFiveDiagnostics {
  readonly activeWorld: WorldId;
  readonly qualityTier: QualityTier;
  readonly dpr: number;
  readonly renderWidth: number;
  readonly renderHeight: number;
  readonly drawCalls: number;
  readonly triangles: number;
  readonly transitionKind: WorldTransitionKind;
  readonly isTransitioning: boolean;
  readonly frameloopMode: FrameloopMode;
  readonly finaleSettled: boolean;
  readonly aiMode: AiLocalityMode;
  readonly neuralMode: NeuralViewMode;
  readonly genStep: number;
  readonly genPaused: boolean;
  readonly simMode: SimResolutionMode;
  readonly annotationCount: number;
  readonly geometries: number;
  readonly textures: number;
  readonly programs: number;
  readonly transitionCount: number;
}

declare global {
  interface Window {
    __SILICON_CH05B_DIAG__?: ChapterFiveDiagnostics;
  }
}

export const WORLD_ORDER: readonly WorldId[] = [
  'ai-acceleration',
  'neural-rendering',
  'generative-ai',
  'real-time-simulation',
  'finale',
];

export const IMPLEMENTED_WORLD_ORDER: readonly WorldId[] = WORLD_ORDER;

export const WORLD_DEFINITIONS: readonly WorldDefinition[] = [
  {
    id: 'ai-acceleration',
    indexCode: '01',
    shortLabel: 'AI ACCELERATION',
    compactLabel: '01 AI',
    spatialTitle: 'THE SYSTOLIC TENSOR VAULT',
    thesis:
      'AI calculations run fastest when compute units work in parallel and keep active data right inside the chip instead of waiting on outer memory.',
    implemented: true,
  },
  {
    id: 'neural-rendering',
    indexCode: '02',
    shortLabel: 'NEURAL RENDERING',
    compactLabel: '02 NEURAL',
    spatialTitle: 'THE SPARSE RADIANCE RECONSTRUCTION',
    thesis:
      'Instead of tracing every ray of light from scratch, modern GPUs sample a sparse frame and train models to reconstruct the full smooth surface.',
    implemented: true,
  },
  {
    id: 'generative-ai',
    indexCode: '03',
    shortLabel: 'GENERATIVE AI',
    compactLabel: '03 GEN AI',
    spatialTitle: 'THE LATENT DENOISING FIELD',
    thesis:
      'Generative models build images and motion step by step, carving clear structure out of pure randomness inside a compressed mathematical space.',
    implemented: true,
  },
  {
    id: 'real-time-simulation',
    indexCode: '04',
    shortLabel: 'SIMULATION',
    compactLabel: '04 SIM',
    spatialTitle: 'THE COUPLED CONTINUUM ENGINE',
    thesis:
      'Physical simulations pair a wide global grid with detailed local zones so thousands of cores can model complex weather and fluids in real time.',
    implemented: true,
  },
  {
    id: 'finale',
    indexCode: '05',
    shortLabel: 'FINALE',
    compactLabel: 'FINALE',
    spatialTitle: 'CONVERGENT HORIZON',
    thesis: 'Products are milestones. Technology is the story.',
    implemented: true,
  },
];

export function isImplementedWorld(id: WorldId): id is WorldId {
  return WORLD_ORDER.includes(id);
}

const VALID_WORLD_SET = new Set<string>(WORLD_ORDER);

export function isValidWorldId(
  value: string | null | undefined,
): value is WorldId {
  if (!value) {
    return false;
  }
  return VALID_WORLD_SET.has(value.trim().toLowerCase());
}

export function normalizeWorldId(
  value: string | null | undefined,
): WorldId | null {
  if (!value) {
    return null;
  }
  const normalized = value.trim().toLowerCase();
  return VALID_WORLD_SET.has(normalized) ? (normalized as WorldId) : null;
}

export function parseWorldFromSearch(search: string): WorldId | null {
  if (!search) {
    return null;
  }
  const params = new URLSearchParams(search);
  return normalizeWorldId(params.get('world'));
}

export function getWorldDefinition(id: WorldId): WorldDefinition {
  return WORLD_DEFINITIONS.find((item) => item.id === id) ?? WORLD_DEFINITIONS[0];
}

export function getNextWorld(current: WorldId): WorldId | null {
  const index = WORLD_ORDER.indexOf(current);
  if (index < 0 || index >= WORLD_ORDER.length - 1) {
    return null;
  }
  return WORLD_ORDER[index + 1];
}

export function getPrevWorld(current: WorldId): WorldId | null {
  const index = WORLD_ORDER.indexOf(current);
  if (index <= 0) {
    return null;
  }
  return WORLD_ORDER[index - 1];
}

export function getNextImplementedWorld(current: WorldId): WorldId | null {
  return getNextWorld(current);
}

export function getPrevImplementedWorld(current: WorldId): WorldId | null {
  return getPrevWorld(current);
}

export function resolveTransitionKind(from: WorldId, to: WorldId): WorldTransitionKind {
  if (from === to) {
    return 'aperture-push-in';
  }
  if (
    (from === 'ai-acceleration' && to === 'neural-rendering') ||
    (from === 'neural-rendering' && to === 'ai-acceleration')
  ) {
    return 'matrix-to-rays';
  }
  if (
    (from === 'neural-rendering' && to === 'generative-ai') ||
    (from === 'generative-ai' && to === 'neural-rendering')
  ) {
    return 'geo-to-volumetric';
  }
  if (
    (from === 'generative-ai' && to === 'real-time-simulation') ||
    (from === 'real-time-simulation' && to === 'generative-ai')
  ) {
    return 'slice-to-boundary';
  }
  if (
    (from === 'real-time-simulation' && to === 'finale') ||
    (from === 'finale' && to === 'real-time-simulation')
  ) {
    return 'flow-to-horizon';
  }
  return 'spatial-reframe';
}
