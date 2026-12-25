import type { HardwareSpecimenConfig } from './annotationTypes';
import { GPU_PCB_MODEL_URL } from './GpuPcbModel';
import { resolvePublicUrl } from '../../utils/publicUrl';

/**
 * Educational GPU PCB specimen derived from normalized `public/media/ch04/gpu-architecture-pcb-opt.glb`
 * at width 2.28 and showcase tilt (+16° X, -3.5° Z).
 * Strictly labeled and framed as a representative graphics card PCB architecture specimen
 * — never presented as an authentic NVIDIA RTX 4090 or AD102 PCB.
 */
export const GPU_PCB_SPECIMEN_CONFIG: HardwareSpecimenConfig = {
  id: 'pcb',
  specimenId: 'gpu-architecture-pcb',
  selectorLabel: 'GPU ARCHITECTURE',
  chapterLabel: 'CHAPTER 04 · THE ARCHITECTURE',
  title: 'GPU ARCHITECTURE',
  subtitle: 'REPRESENTATIVE GRAPHICS CARD PCB',
  modelUrl: GPU_PCB_MODEL_URL,
  fallbackImageUrl: resolvePublicUrl('media/ch04/gpu-architecture-pcb-fallback.webp'),
  fallbackAlt: 'Representative graphics card PCB architecture educational specimen',
  stageAriaLabel: 'GPU Architecture Interactive 3D Specimen Stage',
  loadingLabel: 'INITIALIZING PCB ARCHITECTURE SPECIMEN…',
  attributionText: 'Representative GPU PCB Specimen · damongraphics',
  licenseLabel: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  heroCameraPos: [0.68, 2.58, 3.04],
  heroCameraTarget: [-0.07, 0.08, -0.02],
  introStartCameraPos: [0.95, 3.12, 3.65],
  transitionApproachPos: [0.54, 2.18, 2.52],
  minZoomDistance: 1.15,
  maxZoomDistance: 7.2,
  hasFanAnimation: false,
  lighting: {
    env: 0.96,
    key: 1.28,
    rim: 1.05,
    counterRim: 0.58,
    shadowOpacity: 0.84,
  },
  shadowPosition: [0.02, -0.58, 0.04],
  shadowScale: [5.2, 3.1, 1],
  shadowRollDeg: -3.5,
  annotations: [
    {
      id: 'gpu-package',
      indexLabel: '',
      shortLabel: 'GPU PACKAGE',
      title: 'GPU PACKAGE',
      description:
        'Central graphics processor silicon die and package substrate executing massively parallel shading, geometry, and compute workloads.',
      componentNodeName: 'Plane_1_2_Mat_1_1_0',
      anchor: [-0.105, -0.033, -0.042],
      calloutOffset: [-20, -295],
      align: 'right',
    },
    {
      id: 'memory-modules',
      indexLabel: '',
      shortLabel: 'MEMORY MODULES',
      title: 'MEMORY MODULES',
      description:
        'Surface mounted video memory packages arranged closely around the processor substrate to shorten trace lengths for high bandwidth data transfers.',
      componentNodeName: 'Cube_38_2_OctGlossy2_1_0',
      anchor: [0.208, -0.043, -0.081],
      calloutOffset: [165, 225],
      align: 'right',
    },
    {
      id: 'vrm-power-delivery',
      indexLabel: '',
      shortLabel: 'VRM / POWER DELIVERY',
      title: 'VRM / POWER DELIVERY',
      description:
        'Multi stage voltage regulation circuitry stepping board input power down into tightly stabilized low voltage operating rails.',
      componentNodeName: 'Cube_67_OctGlossy2_2_0',
      anchor: [0.518, -0.045, -0.127],
      calloutOffset: [155, -195],
      align: 'right',
    },
    {
      id: 'inductors',
      indexLabel: '',
      shortLabel: 'INDUCTORS',
      title: 'INDUCTORS',
      description:
        'Shielded choke coils paired with switching stages to smooth electrical current delivery across the board power phases.',
      componentNodeName: 'Cube_999_107_OctGlossy4_0',
      anchor: [-0.65, -0.01, 0.051],
      calloutOffset: [-205, 165],
      align: 'left',
    },
    {
      id: 'capacitors',
      indexLabel: '',
      shortLabel: 'CAPACITORS',
      title: 'CAPACITORS',
      description:
        'Solid state filtering capacitors buffering rapid transient load changes and maintaining voltage stability near power stages.',
      componentNodeName: 'Cylinder_20_OctUniversal5_1_0',
      anchor: [0.626, -0.065, 0.043],
      calloutOffset: [185, 165],
      align: 'right',
    },
    {
      id: 'power-connector',
      indexLabel: '',
      shortLabel: 'POWER CONNECTOR',
      title: 'POWER CONNECTOR',
      description:
        'Auxiliary board edge power headers routing external high current supply rails into the graphics card voltage regulation network.',
      componentNodeName: 'Boole_1_OctGlossy1_0',
      anchor: [1.09, 0.01, -0.24],
      calloutOffset: [95, -190],
      align: 'right',
    },
    {
      id: 'pcie-interface',
      indexLabel: '',
      shortLabel: 'PCIE INTERFACE',
      title: 'PCIE INTERFACE',
      description:
        'Keyed bottom edge host interface fingers carrying high speed motherboard data lanes and auxiliary slot power.',
      componentNodeName: 'Plane_1_Mat_1_0',
      anchor: [-0.221, -0.162, 0.392],
      calloutOffset: [-155, 145],
      align: 'left',
    },
    {
      id: 'display-outputs',
      indexLabel: '',
      shortLabel: 'DISPLAY OUTPUTS',
      title: 'DISPLAY OUTPUTS',
      description:
        'Board edge video output connectors, including DisplayPort and HDMI receptacles mounted along the rear I/O bracket to carry finished display signals to external monitors.',
      componentNodeName: 'Cube_27_OctUniversal3_0',
      anchor: [-0.955, 0.042, 0.01],
      calloutOffset: [-185, -140],
      align: 'left',
    },
  ],
};
