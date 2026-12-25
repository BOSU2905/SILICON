export type QualityTier = 'high' | 'balanced' | 'low';

export interface QualityProfile {
  readonly tier: QualityTier;
  readonly dpr: readonly [number, number];
  readonly antialias: boolean;
  readonly studioMoteCount: number;
  readonly studioTraceCount: number;
  readonly studioConnectionCount: number;
  readonly finaleCols: number;
  readonly finaleRows: number;
  readonly world03NoiseCount: number;
  readonly enablePointerEnvironment: boolean;
  readonly enableFinalePointer: boolean;
  readonly annotationProjectionHz: number;
}

const QUALITY_PROFILES: Record<QualityTier, QualityProfile> = {
  high: {
    tier: 'high',
    dpr: [1, 1.5],
    antialias: true,
    studioMoteCount: 220,
    studioTraceCount: 22,
    studioConnectionCount: 28,
    finaleCols: 52,
    finaleRows: 36,
    world03NoiseCount: 780,
    enablePointerEnvironment: true,
    enableFinalePointer: true,
    annotationProjectionHz: 60,
  },
  balanced: {
    tier: 'balanced',
    dpr: [1, 1.25],
    antialias: true,
    studioMoteCount: 120,
    studioTraceCount: 12,
    studioConnectionCount: 14,
    finaleCols: 40,
    finaleRows: 28,
    world03NoiseCount: 460,
    enablePointerEnvironment: true,
    enableFinalePointer: true,
    annotationProjectionHz: 30,
  },
  low: {
    tier: 'low',
    dpr: [1, 1.0],
    antialias: false,
    studioMoteCount: 48,
    studioTraceCount: 6,
    studioConnectionCount: 0,
    finaleCols: 30,
    finaleRows: 20,
    world03NoiseCount: 220,
    enablePointerEnvironment: false,
    enableFinalePointer: false,
    annotationProjectionHz: 20,
  },
};

export function getQualityProfile(tier: QualityTier): QualityProfile {
  return QUALITY_PROFILES[tier];
}

export function downgradeQualityTier(current: QualityTier): QualityTier {
  if (current === 'high') {
    return 'balanced';
  }
  if (current === 'balanced') {
    return 'low';
  }
  return 'low';
}

interface NavigatorWithMemory extends Navigator {
  readonly deviceMemory?: number;
}

/**
 * Deterministic initial quality tier selection using WebGL feature limits,
 * concurrency/memory heuristics, and optional `?quality=` override.
 */
export function detectInitialQualityTier(): QualityTier {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return 'balanced';
  }

  const queryTier = new URLSearchParams(window.location.search).get('quality');
  if (queryTier === 'high' || queryTier === 'balanced' || queryTier === 'low') {
    return queryTier;
  }

  let webglScore = 0;
  let hasWebGL2 = false;
  let isSoftwareRenderer = false;

  try {
    const canvas = document.createElement('canvas');
    const gl2 = canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false });
    const gl = gl2 || canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false });

    if (gl) {
      hasWebGL2 = Boolean(gl2);
      const maxTex = Number(gl.getParameter(gl.MAX_TEXTURE_SIZE) || 0);
      const maxVertUniforms = Number(gl.getParameter(gl.MAX_VERTEX_UNIFORM_VECTORS) || 0);

      if (hasWebGL2) webglScore += 2;
      if (maxTex >= 8192) webglScore += 1;
      else if (maxTex < 4096) webglScore -= 2;
      if (maxVertUniforms >= 256) webglScore += 1;

      const debugExt = gl.getExtension('WEBGL_debug_renderer_info');
      if (debugExt) {
        const renderer = String(
          gl.getParameter(debugExt.UNMASKED_RENDERER_WEBGL) || '',
        ).toLowerCase();
        if (
          renderer.includes('swiftshader') ||
          renderer.includes('llvmpipe') ||
          renderer.includes('software')
        ) {
          isSoftwareRenderer = true;
        }
      }

      const loseExt = gl.getExtension('WEBGL_lose_context');
      loseExt?.loseContext();
    } else {
      return 'low';
    }
  } catch {
    return 'low';
  }

  const nav = window.navigator as NavigatorWithMemory;
  const cores = typeof nav.hardwareConcurrency === 'number' ? nav.hardwareConcurrency : 4;
  const memoryGb = typeof nav.deviceMemory === 'number' ? nav.deviceMemory : 8;
  const dpr = window.devicePixelRatio || 1;

  if (isSoftwareRenderer || !hasWebGL2 || cores <= 2 || memoryGb <= 2 || webglScore <= 1) {
    return 'low';
  }

  if (cores <= 4 || memoryGb <= 4 || (dpr > 2 && cores < 8)) {
    return 'balanced';
  }

  return 'high';
}
