import type { HardwareSpecimenConfig } from './annotationTypes';
import { resolvePublicUrl } from '../../utils/publicUrl';

/**
 * Empirically verified against centered `public/media/ch04/rtx-4090-fe-opt.glb`
 * at normalized display width 2.16 and upright 3/4 showcase tilt (+22° X, -4.5° Z).
 */
export const RTX_4090_SPECIMEN_CONFIG: HardwareSpecimenConfig = {
  id: 'exterior',
  specimenId: 'rtx-4090-fe',
  selectorLabel: 'EXTERIOR',
  chapterLabel: 'CHAPTER 04 · THE ARCHITECTURE',
  title: 'GEFORCE RTX 4090',
  subtitle: 'FOUNDERS EDITION / ADA LOVELACE',
  modelUrl: resolvePublicUrl('media/ch04/rtx-4090-fe-opt.glb'),
  fallbackImageUrl: resolvePublicUrl('media/ch04/rtx-4090-fe-fallback.webp'),
  fallbackAlt: 'GeForce RTX 4090 Founders Edition exterior hardware assembly',
  stageAriaLabel: 'GeForce RTX 4090 Interactive 3D Stage',
  loadingLabel: 'INITIALIZING RTX 4090 HARDWARE…',
  attributionText: 'GeForce RTX 4090 Founders Edition · exéla',
  licenseLabel: 'CC BY-NC 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
  heroCameraPos: [1.45, 1.45, 3.18],
  heroCameraTarget: [0, 0, 0],
  introStartCameraPos: [2.15, 1.92, 4.35],
  transitionApproachPos: [1.18, 1.24, 2.66],
  minZoomDistance: 1.25,
  maxZoomDistance: 6.8,
  hasFanAnimation: true,
  lighting: {
    env: 1.0,
    key: 1.24,
    rim: 1.08,
    counterRim: 0.56,
    shadowOpacity: 0.88,
  },
  shadowPosition: [0.02, -0.62, 0.04],
  shadowScale: [5.4, 3.3, 1],
  shadowRollDeg: -4.5,
  annotations: [
    {
      id: 'fan-assembly',
      indexLabel: '01',
      shortLabel: 'FAN',
      title: 'FAN ASSEMBLY',
      description:
        'Dual opposing axial fans arranged to draw cool air across the shroud and exhaust heated air through the flow   through opening.',
      componentNodeName: 'Fan_Back_main_material_0',
      anchor: [0.668, 0.072, 0.137],
      calloutOffset: [255, -165],
      align: 'right',
    },
    {
      id: 'cooling-radiator',
      indexLabel: '02',
      shortLabel: 'RADIATOR',
      title: 'COOLING RADIATOR',
      description:
        'Layered metal fin array spanning the shroud volume to expand thermal surface area for sustained heat dissipation.',
      componentNodeName: 'Radiator_radiator_2_0',
      anchor: [-0.08, -0.22, 0.46],
      calloutOffset: [-255, 145],
      align: 'left',
    },
    {
      id: 'titanium-x-frame',
      indexLabel: '03',
      shortLabel: 'X-FRAME',
      title: 'TITANIUM X-FRAME',
      description:
        'Structural metallic exoskeleton bracing the full length cooling assembly while shaping directional airflow channels.',
      componentNodeName: 'Metal_Case_main_material_0',
      anchor: [0.06, 0.13, 0.18],
      calloutOffset: [240, -200],
      align: 'right',
    },
    {
      id: 'pcie-connector',
      indexLabel: '04',
      shortLabel: 'PCIE',
      title: 'PCIE CONNECTOR',
      description:
        'High speed host interface edge connector linking the graphics board directly to the system motherboard bus.',
      componentNodeName: 'PCB_main_material_0',
      anchor: [-0.17, 0.34, -0.382],
      calloutOffset: [-210, -100],
      align: 'left',
    },
    {
      id: 'power-connector',
      indexLabel: '05',
      shortLabel: 'POWER',
      title: 'POWER CONNECTOR',
      description:
        "Centralized top edge power input header delivering regulated electrical current to the board's voltage delivery stage.",
      componentNodeName: 'Pin_Connector_main_material_0',
      anchor: [0.208, -0.088, 0.484],
      calloutOffset: [195, 175],
      align: 'right',
    },
    {
      id: 'display-outputs',
      indexLabel: '06',
      shortLabel: 'DISPLAY OUTPUTS',
      title: 'DISPLAY OUTPUTS',
      description:
        'Rear video output ports (three DisplayPort 1.4a and one HDMI 2.1a) transmitting the rendered image signal from the RTX 4090 to external displays.',
      componentNodeName: 'IO_Plate_main_material_0',
      anchor: [-1.045, 0.235, 0.14],
      calloutOffset: [-215, -120],
      align: 'left',
    },
  ],
};
