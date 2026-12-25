import type { WorldId } from '../worldTypes';

export interface WorldAnnotationItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly anchor: readonly [number, number, number];
  readonly align: 'left' | 'right';
  readonly offset: readonly [number, number];
}

export interface ProjectedWorldAnnotation {
  readonly id: string;
  readonly x: number;
  readonly y: number;
  readonly visible: boolean;
}

export interface WorldAnnotationFrame {
  readonly worldId: WorldId;
  readonly viewportWidth: number;
  readonly viewportHeight: number;
  readonly points: readonly ProjectedWorldAnnotation[];
}

export const WORLD_ANNOTATIONS: Record<WorldId, readonly WorldAnnotationItem[]> = {
  'ai-acceleration': [
    {
      id: 'w01-matrix-cells',
      title: 'Matrix Processing Cells',
      description: 'Small grid cells multiplying numbers in parallel.',
      anchor: [-1.28, 0.76, 1.02],
      align: 'left',
      offset: [-0.14, -0.13],
    },
    {
      id: 'w01-hbm-towers',
      title: 'HBM Memory Towers',
      description: 'Stacked outer memory feeding large AI models into the chip.',
      anchor: [-3.58, 0.08, 0.18],
      align: 'left',
      offset: [-0.12, -0.01],
    },
    {
      id: 'w01-data-paths',
      title: 'Data Transport Paths',
      description: 'Routes carrying data between outer memory and core units.',
      anchor: [-2.48, -0.71, 0.44],
      align: 'left',
      offset: [-0.13, 0.13],
    },
    {
      id: 'w01-tensor-modules',
      title: 'Tensor Processing Modules',
      description: 'Grouped units running many AI calculations together.',
      anchor: [1.32, 0.72, 1.05],
      align: 'right',
      offset: [0.15, -0.13],
    },
    {
      id: 'w01-sram-core',
      title: 'SRAM Core',
      description: 'Fast inner memory keeping active data beside compute units.',
      anchor: [0.0, 0.14, 0.34],
      align: 'right',
      offset: [0.23, 0.0],
    },
    {
      id: 'w01-sram-rings',
      title: 'Data Distribution Rings',
      description: 'Inner loops sharing reused data across modules.',
      anchor: [1.06, -0.52, 0.38],
      align: 'right',
      offset: [0.16, 0.14],
    },
  ],
  'neural-rendering': [
    {
      id: 'w02-ray-emitters',
      title: 'Ray Emitters',
      description: 'Virtual lens sending out a sparse set of light probes.',
      anchor: [-3.25, 1.25, 1.65],
      align: 'left',
      offset: [-0.11, -0.08],
    },
    {
      id: 'w02-light-rays',
      title: 'Light Rays',
      description: 'Light paths sampling where surfaces sit in space.',
      anchor: [-1.35, 0.62, 0.85],
      align: 'left',
      offset: [-0.17, 0.05],
    },
    {
      id: 'w02-sample-points',
      title: 'Sample Points',
      description: 'Exact spots where rays collect brightness and depth clues.',
      anchor: [-0.35, -0.82, 0.42],
      align: 'left',
      offset: [-0.14, 0.13],
    },
    {
      id: 'w02-surface-recon',
      title: 'Surface Reconstruction',
      description: 'Neural model filling gaps between sparse samples.',
      anchor: [1.62, 0.64, -0.05],
      align: 'right',
      offset: [0.14, -0.11],
    },
    {
      id: 'w02-reconstructed-geo',
      title: 'Reconstructed Geometry',
      description: 'Smooth continuous surface built from incomplete light data.',
      anchor: [1.92, -0.66, -0.25],
      align: 'right',
      offset: [0.13, 0.11],
    },
  ],
  'generative-ai': [
    {
      id: 'w03-noise-field',
      title: 'Noise Field',
      description: 'Random starting state before generation begins.',
      anchor: [-2.18, 0.95, 0.82],
      align: 'left',
      offset: [-0.14, -0.11],
    },
    {
      id: 'w03-denoising-steps',
      title: 'Denoising Steps',
      description: 'Repeated cleanup passes turning chaos into clear shape.',
      anchor: [-1.65, -0.88, 0.45],
      align: 'left',
      offset: [-0.15, 0.11],
    },
    {
      id: 'w03-recon-layers',
      title: 'Reconstruction Layers',
      description: 'Depth slices keeping shape consistent across space.',
      anchor: [1.82, 1.06, -0.45],
      align: 'right',
      offset: [0.13, -0.12],
    },
    {
      id: 'w03-latent-structure',
      title: 'Latent Structure',
      description: 'Hidden inner guide aligning parts into real form.',
      anchor: [0.06, 0.08, 0.25],
      align: 'right',
      offset: [0.22, 0.01],
    },
    {
      id: 'w03-emerging-pattern',
      title: 'Emerging Pattern',
      description: 'Organized structure locking together as noise disappears.',
      anchor: [1.38, -0.68, 0.56],
      align: 'right',
      offset: [0.15, 0.13],
    },
  ],
  'real-time-simulation': [
    {
      id: 'w04-global-field',
      title: 'Global Simulation Field',
      description: 'Wide grid tracking large-scale motion across the space.',
      anchor: [-2.68, 1.15, 0.0],
      align: 'left',
      offset: [-0.13, -0.12],
    },
    {
      id: 'w04-boundary',
      title: 'Boundary Interaction',
      description: 'Solid obstacle deflecting currents into swirling wakes.',
      anchor: [-0.84, 0.42, 0.36],
      align: 'left',
      offset: [-0.19, 0.01],
    },
    {
      id: 'w04-flow-lines',
      title: 'Flow Lines',
      description: 'Paths showing how air or fluids bend over time.',
      anchor: [-2.15, -0.78, 0.58],
      align: 'left',
      offset: [-0.13, 0.12],
    },
    {
      id: 'w04-velocity-indicators',
      title: 'Velocity Indicators',
      description: 'Markers brightening where moving streams speed up.',
      anchor: [1.82, 0.95, 0.32],
      align: 'right',
      offset: [0.14, -0.12],
    },
    {
      id: 'w04-local-region',
      title: 'Local Simulation Region',
      description: 'Fine inner zone capturing tight swirling eddies.',
      anchor: [1.62, -0.54, 0.46],
      align: 'right',
      offset: [0.15, 0.12],
    },
  ],
  finale: [],
};
