export const SILICON_STORY_DURATION_SEC = 12;

export const SILICON_HEADER_TITLE = 'INSIDE THE SILICON';
export const SILICON_HEADER_SUBTITLE = 'HOW THE RTX 4090 WORKS · LOGICAL FLOW';

export type SiliconStoryStageId =
  | 'graphics-input'
  | 'gpu-processing'
  | 'memory'
  | 'rendering'
  | 'display-output';

export interface SiliconStoryRuntimeState {
  time: number;
  progress: number;
  stageIndex: number;
  isPlaying: boolean;
}

export interface SiliconStoryStage {
  readonly id: SiliconStoryStageId;
  readonly indexLabel: string;
  readonly title: string;
  readonly shortLabel: string;
  readonly explanation: string;
  readonly startSec: number;
  readonly endSec: number;
  readonly durationSec: number;
  readonly reducedMotionTimeSec: number;
  readonly cameraStartPos: readonly [number, number, number];
  readonly cameraEndPos: readonly [number, number, number];
  readonly cameraStartTarget: readonly [number, number, number];
  readonly cameraEndTarget: readonly [number, number, number];
  readonly highlightNodes: readonly string[];
}

/**
 * Five-stage, 12-second guided explanation of how the GeForce RTX 4090 works.
 * Camera paths share exact endpoints across stage boundaries so the flythrough
 * stays continuous in front-top hemisphere space without jarring cuts.
 */
export const SILICON_STORY_STAGES: readonly SiliconStoryStage[] = [
  {
    id: 'graphics-input',
    indexLabel: '01',
    title: 'GRAPHICS INPUT',
    shortLabel: 'INPUT',
    explanation: 'A game or application sends graphics instructions to the GPU.',
    startSec: 0,
    endSec: 2,
    durationSec: 2,
    reducedMotionTimeSec: 1.1,
    cameraStartPos: [1.22, 1.62, 2.68],
    cameraEndPos: [0.36, 2.34, 1.62],
    cameraStartTarget: [-0.12, 0.16, -0.18],
    cameraEndTarget: [-0.14, 0.22, -0.26],
    highlightNodes: ['PCB_main_material_0'],
  },
  {
    id: 'gpu-processing',
    indexLabel: '02',
    title: 'GPU PROCESSING',
    shortLabel: 'PROCESSING',
    explanation: 'The GPU processes graphics instructions through parallel computation.',
    startSec: 2,
    endSec: 5,
    durationSec: 3,
    reducedMotionTimeSec: 3.5,
    cameraStartPos: [0.36, 2.34, 1.62],
    cameraEndPos: [-0.12, 2.08, 1.92],
    cameraStartTarget: [-0.14, 0.22, -0.26],
    cameraEndTarget: [0.0, 0.08, 0.02],
    highlightNodes: ['Metal_Case_main_material_0', 'PCB_main_material_0'],
  },
  {
    id: 'memory',
    indexLabel: '03',
    title: 'MEMORY',
    shortLabel: 'MEMORY',
    explanation: 'The GPU accesses graphics data and textures needed for processing.',
    startSec: 5,
    endSec: 7,
    durationSec: 2,
    reducedMotionTimeSec: 6.0,
    cameraStartPos: [-0.12, 2.08, 1.92],
    cameraEndPos: [1.02, 1.72, 1.78],
    cameraStartTarget: [0.0, 0.08, 0.02],
    cameraEndTarget: [0.04, 0.06, 0.04],
    highlightNodes: [
      'PCB_main_material_0',
      'Radiator_radiator_1_0',
      'Radiator_radiator_2_0',
      'Radiator_radiator_3_0',
    ],
  },
  {
    id: 'rendering',
    indexLabel: '04',
    title: 'RENDERING',
    shortLabel: 'RENDERING',
    explanation: 'The GPU calculates the final image.',
    startSec: 7,
    endSec: 10,
    durationSec: 3,
    reducedMotionTimeSec: 8.6,
    cameraStartPos: [1.02, 1.72, 1.78],
    cameraEndPos: [-0.88, 1.48, 2.32],
    cameraStartTarget: [0.04, 0.06, 0.04],
    cameraEndTarget: [-0.24, 0.06, 0.02],
    highlightNodes: [
      'Metal_Case_main_material_0',
      'Radiator_radiator_1_0',
      'Radiator_radiator_2_0',
      'Radiator_radiator_3_0',
      'Fan_Front_main_material_0',
      'Fan_Back_main_material_0',
    ],
  },
  {
    id: 'display-output',
    indexLabel: '05',
    title: 'DISPLAY OUTPUT',
    shortLabel: 'OUTPUT',
    explanation: 'The completed frame is sent to the display.',
    startSec: 10,
    endSec: 12,
    durationSec: 2,
    reducedMotionTimeSec: 11.2,
    cameraStartPos: [-0.88, 1.48, 2.32],
    cameraEndPos: [-2.12, 1.08, 1.82],
    cameraStartTarget: [-0.24, 0.06, 0.02],
    cameraEndTarget: [-0.92, 0.04, 0.02],
    highlightNodes: ['Ports_main_material_0', 'IO_Plate_main_material_0'],
  },
];

export function clampSiliconTime(timeSec: number): number {
  if (!Number.isFinite(timeSec)) {
    return 0;
  }
  return Math.max(0, Math.min(SILICON_STORY_DURATION_SEC, timeSec));
}

export function getSiliconStageIndexAtTime(timeSec: number): number {
  const t = clampSiliconTime(timeSec);
  for (let i = 0; i < SILICON_STORY_STAGES.length; i += 1) {
    const stage = SILICON_STORY_STAGES[i];
    if (t < stage.endSec || i === SILICON_STORY_STAGES.length - 1) {
      return i;
    }
  }
  return SILICON_STORY_STAGES.length - 1;
}

function smoothstep01(u: number): number {
  const x = Math.max(0, Math.min(1, u));
  return x * x * (3 - 2 * x);
}

export function sampleSiliconCameraAtTime(
  timeSec: number,
  outPos: [number, number, number],
  outTarget: [number, number, number],
): void {
  const t = clampSiliconTime(timeSec);
  const idx = getSiliconStageIndexAtTime(t);
  const stage = SILICON_STORY_STAGES[idx];
  const localU =
    stage.durationSec > 0 ? (t - stage.startSec) / stage.durationSec : 1;
  const k = smoothstep01(localU);

  outPos[0] = stage.cameraStartPos[0] + (stage.cameraEndPos[0] - stage.cameraStartPos[0]) * k;
  outPos[1] = stage.cameraStartPos[1] + (stage.cameraEndPos[1] - stage.cameraStartPos[1]) * k;
  outPos[2] = stage.cameraStartPos[2] + (stage.cameraEndPos[2] - stage.cameraStartPos[2]) * k;

  outTarget[0] =
    stage.cameraStartTarget[0] + (stage.cameraEndTarget[0] - stage.cameraStartTarget[0]) * k;
  outTarget[1] =
    stage.cameraStartTarget[1] + (stage.cameraEndTarget[1] - stage.cameraStartTarget[1]) * k;
  outTarget[2] =
    stage.cameraStartTarget[2] + (stage.cameraEndTarget[2] - stage.cameraStartTarget[2]) * k;
}
