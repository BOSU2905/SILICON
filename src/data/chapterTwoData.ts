import type { TemporaryAssetRecord } from '../types/opening';
import type {
  LineageSectionData,
  TurningPointBranch,
} from '../types/chapterTwo';

export const CHAPTER_TWO_INTRO = {
  chapterCode: 'CHAPTER 02',
  spanMeta: '1985 — 2006 · ORIGINS TO CONVERGENCE',
  sectionCode: '01 · TWO BEGINNINGS',
  title: 'THE MINDS BEHIND',
  lead: 'Before programmable graphics reshaped computing, two independent engineering teams — eight years and a continent apart — bet on different pieces of the display problem.',
  body: 'In Markham, Ontario, three hardware engineers built pragmatic boards that healed the fragmented PC monitor standards of 1985. Eight years later in Silicon Valley, three semiconductor architects set out to compress Unix workstation 3D graphics onto a single personal computer chip.',
  originCoords: [
    {
      lineage: 'ati' as const,
      year: '1985',
      label: 'ATI TECHNOLOGIES · MARKHAM, ONTARIO',
      summary:
        'Asian-Canadian manufacturing discipline and multi-standard PC display boards.',
    },
    {
      lineage: 'nvidia' as const,
      year: '1993',
      label: 'NVIDIA CORPORATION · SANTA CLARA, CALIFORNIA',
      summary:
        'Workstation GX graphics architecture reimagined for consumer PCs.',
    },
  ],
} as const;

export const NVIDIA_LINEAGE: LineageSectionData = {
  id: 'nvidia',
  sectionCode: '02 · NVIDIA',
  lineage: 'nvidia',
  yearAnchor: '1993',
  locationLine: 'SANTA CLARA, CALIFORNIA · APRIL 1993',
  incorporationNote:
    'Incorporated in California (April 1993) · NASDAQ IPO Jan 22, 1999 · Verified SEC Form S-1/A & S-1MEF',
  title: 'Workstation ambition on consumer silicon',
  thesis:
    'Three chip architects from Sun Microsystems, LSI Logic, and AMD bet that personal computers were ready to become real-time interactive 3D machines.',
  narrativeParagraphs: [
    'Unlike OEM board makers born in 1980s PC compatibility wars, Jensen Huang, Chris Malachowsky, and Curtis Priem brought deep workstation graphics and SoC pedigree straight into the emerging consumer 3D wave.',
    'Their first chip, NV1 (1995), gambled on quadratic texture mapping just as PC software standardized around Microsoft Direct3D and OpenGL triangles — forcing a ruthless 1997 survival pivot onto standard triangle pipelines with RIVA 128.',
  ],
  founders: [
    {
      name: 'Jensen Huang',
      legalOrEditorialNote: 'Registered Jen-Hsun Huang',
      role: 'Co-Founder, President & CEO',
      lineageSummary:
        'Led LSI Logic Coreware SoC strategy (1985–1993) after early microprocessor design work at AMD (1983–1985).',
      epistemicTag: 'verified-fact',
    },
    {
      name: 'Chris Malachowsky',
      role: 'Co-Founder & VP Engineering',
      lineageSummary:
        'Senior Staff Engineer at Sun Microsystems (1987–1993) and co-inventor of the GX graphics architecture following HP design engineering.',
      epistemicTag: 'verified-fact',
    },
    {
      name: 'Curtis Priem',
      role: 'Co-Founder & Chief Technical Officer',
      lineageSummary:
        'Architected Sun Microsystems GX single-chip GUI accelerators (1986–1993) and IBM’s Professional Graphics Adapter at Vermont Microsystems.',
      epistemicTag: 'verified-fact',
    },
  ],
  portraitGapNote:
    'Documentary parity note: Verified 1990s open-licensed portraits for all founding engineers are not yet cleared (GAP-02-01); authentic silicon dies and hardware represent both teams on equal footing.',
  milestones: [
    {
      year: '1995',
      title: 'NV1 (STG-2000)',
      detail:
        'Integrated 3D, audio, and quadratic texture mapping before Direct3D triangle standards locked in.',
      epistemicTag: 'verified-fact',
    },
    {
      year: '1997',
      title: 'RIVA 128 (NV3)',
      detail:
        'Decisive 128-bit Direct3D triangle pivot that rescued the company and funded its 1999 public debut.',
      epistemicTag: 'verified-fact',
    },
    {
      year: '1999',
      title: 'GeForce 256 (NV10)',
      detail:
        'Integrated hardware Transform & Lighting onto one chip, framed by NVIDIA as the world’s first GPU.',
      epistemicTag: 'technical-interpretation',
    },
    {
      year: '2001',
      title: 'GeForce3 (NV20)',
      detail:
        'Introduced programmable vertex and pixel shaders, shifting graphics from fixed silicon stages to developer code.',
      epistemicTag: 'technical-interpretation',
    },
  ],
  primaryPlate: {
    id: 'nv-nv1-die',
    src: '/media/ch02/nv-nv1-die.webp',
    alt: 'Optical polysilicon die micrograph of the 1995 NVIDIA NV1 (STG2000X) 500nm processor',
    width: 1200,
    height: 1200,
    aspectRatio: '1 / 1',
    caption:
      'NV1 (STG2000X, 500nm) silicon die: the ambitious 1995 unified multimedia chip whose quadratic geometry forced NVIDIA’s existential pivot.',
    authenticityClass: 'modern-illustrative',
    authenticityLabel: 'MODERN DIE MICROGRAPH · GENUINE 1995 SILICON',
    creditLine: 'Fritzchens Fritz (2019)',
    licenseLabel: 'CC0 1.0 Public Domain',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:NVIDIA@500nm@Fixed-pipeline@NV1@STG2000X_B_A22CI9601_MALTA_DSCx14_polysilicon@makrolens.jpg',
  },
  secondaryPlates: [
    {
      id: 'nv-riva128-die',
      src: '/media/ch02/nv-riva128-die.webp',
      alt: 'Optical polysilicon micrograph of NVIDIA RIVA 128ZX (NV3ZX, 350nm) graphics silicon',
      width: 1200,
      height: 1268,
      aspectRatio: '1200 / 1268',
      caption:
        'RIVA 128ZX (NV3, 350nm): following the August 1997 triangle pivot that anchored NVIDIA inside Direct3D.',
      authenticityClass: 'modern-illustrative',
      authenticityLabel: 'MODERN DIE MICROGRAPH · 1997–98 SILICON',
      creditLine: 'Fritzchens Fritz (2019)',
      licenseLabel: 'CC0 1.0 Public Domain',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:NVIDIA@350nm@Fixed-pipeline@NV3_ZX@Riva_128ZX@A22AL9828_MALTA_J822XFJ-A_DSCx6_polysilicon@5x.jpg',
    },
    {
      id: 'nv-geforce256-card',
      src: '/media/ch02/nv-geforce256-card.webp',
      alt: 'Canopus GeForce 256 DDR AGP graphics adapter representing NVIDIA’s 1999 hardware Transform & Lighting milestone',
      width: 1440,
      height: 1080,
      aspectRatio: '4 / 3',
      caption:
        'GeForce 256 DDR adapter (1999): single-chip hardware Transform & Lighting opens the dedicated GPU era.',
      authenticityClass: 'modern-illustrative',
      authenticityLabel: 'VINTAGE HARDWARE PHOTO · 1999 ADAPTER',
      creditLine: 'Hyins (2010)',
      licenseLabel: 'Public Domain',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Canopus_GeForce_256_DDR.png',
    },
  ],
};

export const ATI_LINEAGE: LineageSectionData = {
  id: 'ati',
  sectionCode: '03 · ATI TECHNOLOGIES',
  lineage: 'ati',
  yearAnchor: '1985',
  locationLine: 'MARKHAM, ONTARIO · AUGUST 20, 1985',
  incorporationNote:
    'Incorporated under Ontario Business Corporations Act as Array Technology Inc. (Aug 20, 1985); renamed ATI Technologies Inc. Dec 18, 1985 (SEC Form 40-F)',
  title: 'Pragmatic compatibility into flagship 3D silicon',
  thesis:
    'While Silicon Valley dreamed of 3D workstations, a Hong Kong and Ontario engineering partnership solved an immediate bottleneck: making incompatible IBM PC display standards work on a single board.',
  narrativeParagraphs: [
    'Founded in Markham by Kwok Yuen Ho, Lee Ka Lau, and Benny Lau (with initial startup capital alongside Francis Lau), ATI earned manufacturing scale as an OEM supplier before breaking out at retail with the multi-mode EGA Wonder and VGA Wonder.',
    'Publicly listed on the Toronto Stock Exchange in November 1993, ATI progressed systematically from 2D Windows accelerators (Mach8 to Mach64) to 3D Rage, then reclaimed the performance summit with Radeon R100 and the programmable DirectX 9 Radeon 9700 Pro.',
  ],
  founders: [
    {
      name: 'Lee Ka Lau',
      role: 'Co-Founder & President',
      lineageSummary:
        'University of Toronto electrical engineer (M.Eng.) who previously ran Ontario expansion-board venture Comway alongside Hong Kong electronics partners.',
      epistemicTag: 'secondary-corroborated',
    },
    {
      name: 'Benny Lau',
      role: 'Co-Founder & Circuit Engineer',
      lineageSummary:
        'Fellow University of Toronto electrical engineering graduate forming the core hardware architecture nucleus inside early Markham designs.',
      epistemicTag: 'secondary-corroborated',
    },
    {
      name: 'Kwok Yuen Ho',
      legalOrEditorialNote: 'Editorial: K.Y. Ho',
      role: 'Co-Founder, Chairman & CEO',
      lineageSummary:
        'Seasoned electronics manufacturing executive (Wong’s Electronics, National Semiconductor, Philips) steering ATI from Array Technology to TSX/NASDAQ scale.',
      epistemicTag: 'verified-fact',
    },
  ],
  portraitGapNote:
    'Historical fairness note: Verified 1985–2006 portraits of ATI’s founders remain locked in proprietary archives (GAP-02-02); genuine period cards and dies carry the visual record.',
  milestones: [
    {
      year: '1985–86',
      title: 'Graphics Solution (CW16800)',
      detail:
        'Single 8-bit ISA board unifying MDA, CGA, and Hercules display compatibility for early OEM PCs.',
      epistemicTag: 'secondary-corroborated',
    },
    {
      year: '1986–87',
      title: 'EGA & VGA Wonder',
      detail:
        'Multi-standard retail breakout adapters bridging conflicting monitor formats and launching ATI’s consumer identity.',
      epistemicTag: 'secondary-corroborated',
    },
    {
      year: '1991–94',
      title: 'Mach8 → Mach64 & TSX IPO',
      detail:
        'Dedicated 2D GUI acceleration paired with November 1993 TSX equity capital to fund full 3D pipelines.',
      epistemicTag: 'verified-fact',
    },
    {
      year: '2000–02',
      title: 'Radeon R100 & 9700 Pro (R300)',
      detail:
        'Transitioned beyond 3D Rage into the Radeon lineage, culminating in 2002’s flagship 256-bit DirectX 9.0 R300.',
      epistemicTag: 'technical-interpretation',
    },
  ],
  primaryPlate: {
    id: 'ati-r100-die',
    src: '/media/ch02/ati-r100-die.webp',
    alt: 'Optical silicon die micrograph of the 2000 ATI Radeon R100 (Radeon 7200, 180nm) processor',
    width: 1200,
    height: 1200,
    aspectRatio: '1 / 1',
    caption:
      'Radeon R100 (180nm, 2000): the architectural turning generation that retired the Rage moniker and launched the Radeon era.',
    authenticityClass: 'modern-illustrative',
    authenticityLabel: 'MODERN DIE MICROGRAPH · 2000 SILICON',
    creditLine: 'Fritzchens Fritz',
    licenseLabel: 'CC0 1.0 Public Domain',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:ATI@180nm@Fixed-pipeline@R100@Radeon_7200@215R6WBGA13_G03124.1_0048AA_Taiwan_Stack-DSC06206-DSC06241_-_ZS-DMap-1_(32113734476).jpg',
  },
  secondaryPlates: [
    {
      id: 'ati-graphics-solution',
      src: '/media/ch02/ati-graphics-solution.webp',
      alt: 'Genuine vintage ATI Small Wonder Graphics Solution 8-bit ISA video adapter card',
      width: 1440,
      height: 1074,
      aspectRatio: '1440 / 1074',
      caption:
        'ATI Small Wonder Graphics Solution: multi-mode 1980s ISA adapter proving compatibility could win OEM scale.',
      authenticityClass: 'modern-illustrative',
      authenticityLabel: 'VINTAGE HARDWARE PHOTO · 1980S ISA BOARD',
      creditLine: 'Xsecret',
      licenseLabel: 'CC BY-SA 4.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:ATI_Small_Wonder_Graphics_Solution.jpg',
    },
    {
      id: 'ati-ega-wonder',
      src: '/media/ch02/ati-ega-wonder.webp',
      alt: 'Genuine ATI EGA Wonder 480 ISA graphics board from ATI’s late-1980s retail transition',
      width: 1440,
      height: 1080,
      aspectRatio: '4 / 3',
      caption:
        'ATI EGA Wonder 480: multi-standard display engineering carrying ATI from OEM contractor to household hardware name.',
      authenticityClass: 'modern-illustrative',
      authenticityLabel: 'VINTAGE HARDWARE PHOTO · 1987 ADAPTER',
      creditLine: 'Tomasz Sopyło',
      licenseLabel: 'CC BY-SA 4.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:ATI_EGA_Wonder_480.jpg',
    },
  ],
};

export const TURNING_POINT_INTRO = {
  sectionCode: '04 · THE TURNING POINT',
  year: '2006',
  title: 'From rival PC graphics boards to general parallel architectures',
  lead: 'Within thirty days in late 2006, both lineages crossed an irreversible threshold — reshaping how CPUs, GPUs, and software relate.',
} as const;

export const TURNING_POINT_BRANCHES: readonly [
  TurningPointBranch,
  TurningPointBranch,
] = [
  {
    id: 'amd-ati',
    label: 'OCT 2006 · AMD ACQUIRES ATI → RADEON',
    dateCode: 'OCTOBER 24, 2006 · CLOSING',
    headline: 'AMD Acquires ATI Technologies',
    summary:
      'Agreed in July 2006 (~$5.4B headline) and closed October 24, 2006 ($4.26B cash plus 57,946,017 AMD shares; ~$5.61B accounting consideration), AMD absorbed ATI to fuse x86 microprocessors with graphics silicon into heterogeneous computing.',
    heritageOutcome:
      'ATI’s engineering center in Markham stayed intact at the heart of the combined roadmap. After nearly four years of the ATI Radeon banner, AMD unified its GPU portfolio as AMD Radeon in August 2010 ahead of its Fusion APUs.',
    primaryFilingNote:
      'Verified SEC Form 8-K (Jul 24, 2006) & Form 8-K/A (Oct 24, 2006 closing / Oct 25 announcement)',
    plate: {
      id: 'ati-r420-die',
      src: '/media/ch02/ati-r420-die.webp',
      alt: 'Optical silicon die micrograph of ATI R420 (Radeon X800 Pro, 130nm), representing late independent ATI GPU silicon prior to AMD acquisition',
      width: 1200,
      height: 1208,
      aspectRatio: '1200 / 1208',
      caption:
        'ATI R420 (130nm): high-water engineering from ATI’s final independent era before joining AMD’s x86-plus-GPU Fusion strategy.',
      authenticityClass: 'modern-illustrative',
      authenticityLabel: 'MODERN DIE MICROGRAPH · PRE-MERGER SILICON',
      creditLine: 'Fritzchens Fritz',
      licenseLabel: 'CC0 1.0 Public Domain',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:ATI@130nm@Fixed-pipeline@R420@RadeonX800Pro@215RADCGA12F_GF5655.1_Stack-DSC09100-DSC09134_-_ZS-DMap_(25605101003).jpg',
    },
  },
  {
    id: 'nvidia-compute',
    label: 'NOV 2006 · UNIFIED SHADERS & CUDA',
    dateCode: 'NOVEMBER 2006 · INFLECTION',
    headline: 'From Rendering Chip to Compute Processor',
    summary:
      'Barely weeks after AMD–ATI closed, NVIDIA unveiled the GeForce 8800 GTX (G80) unified scalar shader architecture alongside CUDA — replacing separate vertex and pixel pipelines with programmable parallel threads.',
    heritageOutcome:
      'Together with AMD’s ATI integration, late 2006 ended the era where GPUs lived solely inside fixed display adapters, establishing two unified lineages driving Chapter 03’s modern evolution.',
    primaryFilingNote:
      'Technical & historical timeline synthesis cross-checked against 1993–2006 corporate trajectory (OD-011)',
    plate: {
      id: 'nv-riva128-convergence',
      src: '/media/ch02/nv-riva128-die.webp',
      alt: 'Optical silicon die micrograph of NVIDIA RIVA 128ZX polysilicon trace complexity',
      width: 1200,
      height: 1268,
      aspectRatio: '1200 / 1268',
      caption:
        'From fixed triangle pipelines like NV3 toward unified scalar arrays in G80: graphics silicon becomes programmable compute.',
      authenticityClass: 'modern-illustrative',
      authenticityLabel: 'MODERN DIE MICROGRAPH · PIPELINE LINEAGE',
      creditLine: 'Fritzchens Fritz (2019)',
      licenseLabel: 'CC0 1.0 Public Domain',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:NVIDIA@350nm@Fixed-pipeline@NV3_ZX@Riva_128ZX@A22AL9828_MALTA_J822XFJ-A_DSCx6_polysilicon@5x.jpg',
    },
  },
];

export const CHAPTER_TWO_ASSET_REGISTER: readonly TemporaryAssetRecord[] = [
  {
    id: 'ASSET-CH02-01',
    scene: 'Chapter 02 — NVIDIA Silicon Plates (NV1 & RIVA 128ZX Dies)',
    kind: 'Web-Optimized Die Micrographs (1200×1200 & 1200×1268 WebP)',
    authenticityClass: 'modern-illustrative',
    source: 'Wikimedia Commons / Fritzchens Fritz (2019)',
    license: 'CC0 1.0 Public Domain',
    fileSize: 'nv-nv1-die.webp: 196,028 B | nv-riva128-die.webp: 600,568 B',
    replacementRequirement:
      'Cleared permanently under CC0; pair with 1990s corporate portraits if GAP-02-01 clearances are later obtained.',
  },
  {
    id: 'ASSET-CH02-02',
    scene: 'Chapter 02 — NVIDIA GeForce 256 Adapter',
    kind: 'Web-Optimized Vintage Hardware Still (1440×1080 WebP)',
    authenticityClass: 'modern-illustrative',
    source: 'Wikimedia Commons / Hyins (2010)',
    license: 'Public Domain',
    fileSize: 'nv-geforce256-card.webp: 164,502 B',
    replacementRequirement: 'Cleared permanently under Public Domain.',
  },
  {
    id: 'ASSET-CH02-03',
    scene: 'Chapter 02 — ATI Technologies Adapters & Radeon Dies (R100 & R420)',
    kind: 'Web-Optimized Hardware & Die Micrographs (4 WebP Plates)',
    authenticityClass: 'modern-illustrative',
    source:
      'Wikimedia Commons / Fritzchens Fritz (CC0), Xsecret (CC BY-SA 4.0), Tomasz Sopyło (CC BY-SA 4.0)',
    license: 'CC0 1.0 / CC BY-SA 4.0 (attribution preserved verbatim)',
    fileSize:
      'ati-r100-die.webp: 498,634 B | ati-r420-die.webp: 395,468 B | ati-graphics-solution.webp: 241,440 B | ati-ega-wonder.webp: 221,292 B',
    replacementRequirement:
      'Cleared open-license plates; pair with archival founder portraits only if GAP-02-02 clearances are secured symmetrically.',
  },
  {
    id: 'GAP-02-01..04',
    scene: 'Chapter 02 — Founder Portraits & Oct 2006 Merger Press Photos',
    kind: 'Unverified / Proprietary Archive Gap (Typographic Parity Used)',
    authenticityClass: 'procedural-placeholder',
    source:
      'No open-licensed contemporaneous portraits verified for 5 of 6 founders or 2006 merger press footage',
    license: 'CLEARANCE REQUIRED — NVIDIA / AMD Press Archives & CHM',
    fileSize: '0 B (no unverified portraits or AI images bundled)',
    replacementRequirement:
      'Do not fabricate founder portraits; integrate symmetrically only after written clearance across all 6 founders under HISTORICAL_SOURCE_POLICY.md (OD-011).',
  },
];
