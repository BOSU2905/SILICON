import type {
  ChapterTwoPlateAsset,
  CompanySelectionPanelData,
  ConvergenceDevelopment,
  LineageDataset,
  LineageId,
} from '../types/chapterTwo';
import { resolvePublicUrl } from '../utils/publicUrl';

const PLATES = {
  nvHq: {
    id: 'nv-hq-santaclara',
    src: resolvePublicUrl('media/ch02/nv-hq-santaclara.webp'),
    alt: 'NVIDIA headquarters building in Santa Clara, California',
    width: 1600,
    height: 979,
    aspectRatio: '1600 / 979',
    objectPosition: '50% 45%',
    caption: 'NVIDIA headquarters in Santa Clara, California.',
    authenticityClass: 'modern-illustrative',
    authenticityLabel: 'CAMPUS PHOTOGRAPH · SANTA CLARA',
    creditLine: 'Coolcaesar (2018)',
    licenseLabel: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg',
  },
  atiHq: {
    id: 'ati-hq-markham',
    src: resolvePublicUrl('media/ch02/ati-hq-markham.webp'),
    alt: 'Markham graphics campus building in Ontario, Canada, originating with ATI Technologies',
    width: 1600,
    height: 1060,
    aspectRatio: '1600 / 1060',
    objectPosition: '50% 48%',
    caption: 'Graphics engineering campus in Markham, Ontario.',
    authenticityClass: 'modern-illustrative',
    authenticityLabel: 'CAMPUS PHOTOGRAPH · MARKHAM',
    creditLine: 'Raysonho (2012)',
    licenseLabel: 'CC0 1.0 Public Domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:AMDMarkham10.jpg',
  },
  nvNv1: {
    id: 'nv-nv1-die',
    src: resolvePublicUrl('media/ch02/nv-nv1-die.webp'),
    alt: 'Optical polysilicon die micrograph of NVIDIA NV1 (STG2000X, 500nm)',
    width: 1200,
    height: 1200,
    aspectRatio: '1 / 1',
    objectPosition: '50% 48%',
    caption: 'NV1 (500nm) polysilicon silicon die from NVIDIA’s first product generation in 1995.',
    authenticityClass: 'modern-illustrative',
    authenticityLabel: 'SILICON DIE MICROGRAPH · GENUINE 1995 SILICON',
    creditLine: 'Fritzchens Fritz (2019)',
    licenseLabel: 'CC0 1.0 Public Domain',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:NVIDIA@500nm@Fixed-pipeline@NV1@STG2000X_B_A22CI9601_MALTA_DSCx14_polysilicon@makrolens.jpg',
  },
  nvGeforce256: {
    id: 'nv-geforce256-card',
    src: resolvePublicUrl('media/ch02/nv-geforce256-card.webp'),
    alt: 'Canopus GeForce 256 DDR AGP graphics card from 1999',
    width: 1440,
    height: 1080,
    aspectRatio: '4 / 3',
    objectPosition: '50% 50%',
    caption: 'Canopus GeForce 256 DDR graphics card (1999).',
    authenticityClass: 'modern-illustrative',
    authenticityLabel: 'HARDWARE PHOTOGRAPH · 1999 ADAPTER',
    creditLine: 'Hyins (2010)',
    licenseLabel: 'Public Domain',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Canopus_GeForce_256_DDR.png',
  },
  atiGraphicsSolution: {
    id: 'ati-graphics-solution',
    src: resolvePublicUrl('media/ch02/ati-graphics-solution.webp'),
    alt: 'Vintage ATI Small Wonder Graphics Solution 8-bit ISA display card',
    width: 1440,
    height: 1074,
    aspectRatio: '1440 / 1074',
    objectPosition: '50% 50%',
    caption: 'ATI Small Wonder Graphics Solution ISA display adapter.',
    authenticityClass: 'modern-illustrative',
    authenticityLabel: 'HARDWARE PHOTOGRAPH · 1980S ISA BOARD',
    creditLine: 'Xsecret',
    licenseLabel: 'CC BY-SA 4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:ATI_Small_Wonder_Graphics_Solution.jpg',
  },
  atiR300Gpu: {
    id: 'ati-r300-gpu',
    src: resolvePublicUrl('media/ch02/ati-r300-gpu.webp'),
    alt: 'ATI R300 GPU package used in the 2002 Radeon 9700 graphics processor',
    width: 1200,
    height: 1190,
    aspectRatio: '1200 / 1190',
    objectPosition: '50% 50%',
    caption: 'ATI R300 graphics processor from the 2002 Radeon 9700 generation.',
    authenticityClass: 'modern-illustrative',
    authenticityLabel: 'HARDWARE PHOTOGRAPH · ATI R300 GPU',
    creditLine: 'Gona.eu (2011)',
    licenseLabel: 'CC BY-SA 2.5',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:ATI_R300_GPU.jpg',
  },
  atiR420: {
    id: 'ati-r420-die',
    src: resolvePublicUrl('media/ch02/ati-r420-die.webp'),
    alt: 'Optical silicon die micrograph of ATI R420 (130nm) prior to the AMD acquisition',
    width: 1200,
    height: 1208,
    aspectRatio: '1200 / 1208',
    objectPosition: '50% 50%',
    caption: 'ATI R420 (130nm) silicon die from ATI’s late independent hardware lineup.',
    authenticityClass: 'modern-illustrative',
    authenticityLabel: 'SILICON DIE MICROGRAPH · PRE-2006 ATI SILICON',
    creditLine: 'Fritzchens Fritz',
    licenseLabel: 'CC0 1.0 Public Domain',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:ATI@130nm@Fixed-pipeline@R420@RadeonX800Pro@215RADCGA12F_GF5655.1_Stack-DSC09100-DSC09134_-_ZS-DMap_(25605101003).jpg',
  },
} as const satisfies Record<string, ChapterTwoPlateAsset>;

export const CHAPTER_TWO_SELECTION_PROMPT = 'CHOOSE YOUR PATH';

export const COMPANY_SELECTION_PANELS: readonly [
  CompanySelectionPanelData,
  CompanySelectionPanelData,
] = [
  {
    id: 'nvidia',
    companyName: 'NVIDIA',
    foundedLabel: '1993',
    location: 'Santa Clara, California',
    foundersSummary: 'Jensen Huang, Chris Malachowsky, Curtis Priem',
    visual: PLATES.nvHq,
  },
  {
    id: 'ati',
    companyName: 'ATI TECHNOLOGIES',
    foundedLabel: '1985',
    location: 'Markham, Canada',
    foundersSummary: 'Kwok Yuen Ho, Lee Ka Lau, Benny Lau',
    visual: PLATES.atiHq,
  },
];

export const NVIDIA_DATASET: LineageDataset = {
  id: 'nvidia',
  displayName: 'NVIDIA',
  shortName: 'NVIDIA',
  startYear: '1993',
  spanLabel: '1993 — 2006',
  location: 'Santa Clara, California',
  selectionSummary: 'Jensen Huang, Chris Malachowsky, Curtis Priem',
  selectionVisual: PLATES.nvHq,
  incorporationSummary:
    'Incorporated in California (April 1993); reincorporated in Delaware (April 1998); NASDAQ IPO effective January 22, 1999.',
  founders: [
    {
      name: 'Jensen Huang',
      legalOrEditorialNote: 'Legal Registry: Jen-Hsun Huang',
      role: 'Co-Founder, President & CEO',
      lineageSummary:
        'Directed LSI Logic Coreware strategy (1985–1993) after early microprocessor design work at AMD (1983–1985).',
      epistemicTag: 'verified-fact',
    },
    {
      name: 'Chris Malachowsky',
      role: 'Co-Founder & VP Engineering',
      lineageSummary:
        'Senior Staff Engineer at Sun Microsystems (1987–1993) and co-inventor of the GX graphics architecture after HP engineering roles.',
      epistemicTag: 'verified-fact',
    },
    {
      name: 'Curtis Priem',
      role: 'Co-Founder & Chief Technical Officer',
      lineageSummary:
        'Architected Sun Microsystems GX GUI accelerators (1986–1993) and IBM’s Professional Graphics Adapter at Vermont Microsystems.',
      epistemicTag: 'verified-fact',
    },
  ],
  filings: [
    {
      identifier: 'SRC-02-NV01',
      issuer: 'U.S. SEC EDGAR — NVIDIA Form S-1/A',
      accessionOrDate: 'Filed Jan 20, 1999 · Acc. 0000898430-99-000180',
      summary:
        'Confirms April 1993 California incorporation, founder biographies, NV1 (May 1995), RIVA 128 (Aug 1997), and RIVA TNT.',
      url: 'https://www.sec.gov/Archives/edgar/data/1045810/000089843099000180/0000898430-99-000180.txt',
    },
    {
      identifier: 'SRC-02-NV02',
      issuer: 'U.S. SEC EDGAR — NVIDIA Form S-1MEF',
      accessionOrDate: 'Filed Jan 22, 1999 · Acc. 0001012870-99-000186',
      summary: 'Establishes NVIDIA NASDAQ IPO effective date.',
      url: 'https://www.sec.gov/Archives/edgar/data/1045810/000101287099000186/0001012870-99-000186-index.htm',
    },
  ],
  discrepancyNotes: [
    'Pre-incorporation founder meetings took place in early 1993 in San Jose, while SEC Form S-1/A records statutory California incorporation in April 1993.',
    'Contemporary records use “Jensen Huang”; NVIDIA’s 1999 IPO registration lists legal name “Jen-Hsun Huang”.',
  ],
  portraitGapNote:
    'OD-011 / GAP-02-01 Note: While modern Wikimedia Commons captures exist for Jensen Huang and Chris Malachowsky, Curtis Priem and all three ATI founders currently lack open-licensed portraits. Campus photographs and verified silicon hardware maintain visual parity until institutional portrait clearances complete.',
  gapIds: [
    {
      id: 'GAP-02-01',
      subject: '1993 Founder Portraits & Curtis Priem Portrait',
      resolutionNote:
        'Curtis Priem and 1993 trio photographs lack open-licensed Wikimedia assets; RPI / NVIDIA PR clearance tracked in OD-011.',
    },
    {
      id: 'GAP-02-03',
      subject: '1993 Santa Clara Office Imagery',
      resolutionNote:
        'Modern Santa Clara campus photograph (Coolcaesar, CC BY-SA 4.0) labeled transparently as headquarters context rather than 1993 office archival proof.',
    },
  ],
  stations: [
    {
      id: 'nv-1993',
      stationIndex: 0,
      year: '1993',
      headline: 'The Beginning',
      whatHappened:
        'Jensen Huang, Chris Malachowsky, and Curtis Priem founded NVIDIA in April 1993 in Santa Clara, California.',
      whyItMattered:
        'Bringing workstation 3D expertise from Sun Microsystems and LSI Logic, they bet personal computers would evolve into dedicated graphics machines. Following their early NV1 chip (pictured, 1995), NVIDIA pivoted to Direct3D with RIVA 128 in 1997.',
      foundersLine: 'Jensen Huang · Chris Malachowsky · Curtis Priem',
      layout: 'editorial-left-visual-right',
      plate: PLATES.nvNv1,
      dossierFocusNote:
        'SEC Form S-1/A confirms NVIDIA’s April 1993 incorporation and its founders’ Sun GX and LSI Logic backgrounds.',
      epistemicTag: 'verified-fact',
    },
    {
      id: 'nv-1999',
      stationIndex: 1,
      year: '1999',
      headline: 'GeForce 256',
      whatHappened:
        'In late 1999, NVIDIA released the GeForce 256, moving hardware transform and lighting calculations directly onto graphics silicon.',
      whyItMattered:
        'Freeing the host CPU from 3D geometry math helped turn the GPU into a defining category of computing hardware, followed by programmable shaders on GeForce3 in 2001.',
      layout: 'visual-left-editorial-right',
      plate: PLATES.nvGeforce256,
      dossierFocusNote:
        'GeForce 256 DDR period hardware specimen (Public Domain, Hyins 2010).',
      epistemicTag: 'technical-interpretation',
    },
    {
      id: 'nv-2006',
      stationIndex: 2,
      year: '2006',
      headline: 'A New Computing Era',
      whatHappened:
        'In November 2006, NVIDIA introduced the GeForce 8800 GTX (G80) architecture alongside CUDA, unifying separate vertex and pixel pipelines into programmable parallel processors.',
      whyItMattered:
        'Graphics processors could now execute software and scientific workloads far beyond drawing pixels, launching the modern GPU computing era.',
      distinctionNote:
        'Historical distinction: G80 and CUDA marked an NVIDIA architectural shift in November 2006, independent of AMD’s acquisition of ATI Technologies one month earlier.',
      layout: 'schematic-hero',
      schematic: 'nv-g80-unified-cuda',
      schematicTitle: 'GEFORCE 8800 GTX (G80) & CUDA ARCHITECTURE',
      schematicCaption:
        'ILLUSTRATIVE SCHEMATIC · TECHNICAL INTERPRETATION — Fixed split pipelines replaced by unified scalar processors.',
      isFinalStation: true,
      dossierFocusNote:
        'Architectural diagram illustrates the 2006 shift to unified shaders without fabricating unverified G80 die imagery.',
      epistemicTag: 'technical-interpretation',
    },
  ],
};

export const ATI_DATASET: LineageDataset = {
  id: 'ati',
  displayName: 'ATI → AMD Radeon',
  shortName: 'ATI → AMD RADEON',
  startYear: '1985',
  spanLabel: '1985 — 2006',
  location: 'Markham, Ontario, Canada',
  selectionSummary: 'Kwok Yuen Ho, Lee Ka Lau, Benny Lau',
  selectionVisual: PLATES.atiHq,
  incorporationSummary:
    'Incorporated under the Ontario Business Corporations Act as Array Technology Inc. on August 20, 1985; renamed ATI Technologies Inc. on December 18, 1985; TSX IPO in November 1993 (SEC Form 40-F).',
  founders: [
    {
      name: 'Kwok Yuen Ho',
      legalOrEditorialNote: 'Editorial: K.Y. Ho',
      role: 'Co-Founder, Chairman & CEO',
      lineageSummary:
        'Electronics manufacturing executive from Hong Kong steering ATI from Array Technology to TSX and NASDAQ scale.',
      epistemicTag: 'verified-fact',
    },
    {
      name: 'Lee Ka Lau',
      role: 'Co-Founder & President',
      lineageSummary:
        'University of Toronto electrical engineer who ran Ontario board venture Comway before founding ATI.',
      epistemicTag: 'secondary-corroborated',
    },
    {
      name: 'Benny Lau',
      role: 'Co-Founder & Circuit Architect',
      lineageSummary:
        'University of Toronto engineering graduate shaping core logic across ATI’s early graphics adapters.',
      epistemicTag: 'secondary-corroborated',
    },
  ],
  filings: [
    {
      identifier: 'SRC-02-ATI01',
      issuer: 'U.S. SEC EDGAR — ATI Technologies Form 40-F',
      accessionOrDate: 'FY ended Aug 31, 2002 · Acc. 0001194396-03-000012',
      summary:
        'Confirms August 20, 1985 Ontario incorporation as Array Technology Inc., December 1985 ATI renaming, and November 1993 TSX listing.',
      url: 'https://www.sec.gov/Archives/edgar/data/1065331/000119439603000012/ati_form40f.htm',
    },
    {
      identifier: 'SRC-02-AMD01',
      issuer: 'U.S. SEC EDGAR — AMD Form 8-K',
      accessionOrDate: 'Filed Jul 24, 2006 · Acc. 0001193125-06-151361',
      summary: 'Records definitive agreement for AMD to acquire ATI Technologies.',
      url: 'https://www.sec.gov/Archives/edgar/data/2488/000119312506151361/d8k.htm',
    },
    {
      identifier: 'SRC-02-AMD02',
      issuer: 'U.S. SEC EDGAR — AMD Form 8-K/A',
      accessionOrDate: 'Closed Oct 24, 2006 · Acc. 0001193125-07-003669',
      summary:
        'Confirms October 24, 2006 completion ($4.26B cash plus 57,946,017 AMD shares).',
      url: 'https://www.sec.gov/Archives/edgar/data/2488/000119312507003669/d8ka.htm',
    },
  ],
  discrepancyNotes: [
    'Secondary sources sometimes quote August 1, 1985, whereas sworn SEC Form 40-F filings establish August 20, 1985 as the statutory incorporation date.',
    'Historical accounts also document initial partner Francis Lau during ATI’s 1985–1986 formation alongside Kwok Yuen Ho, Lee Ka Lau, and Benny Lau.',
  ],
  portraitGapNote:
    'OD-011 / GAP-02-02 Note: Verified open-licensed portraits for Kwok Yuen Ho, Lee Ka Lau, and Benny Lau are not yet cleared for web redistribution (Torstar 1993 archive & CHM 102792249 tracked under OD-011). Markham campus photography (Raysonho, CC0) and verified hardware represent ATI symmetrically.',
  gapIds: [
    {
      id: 'GAP-02-02',
      subject: 'Kwok Yuen Ho, Lee Ka Lau & Benny Lau Portraits',
      resolutionNote:
        '1993 Toronto Star K.Y. Ho photo (syndicate@torstar.com) and CHM 102792249 (research@computerhistory.org) await clearance; unrelated Commons namesakes excluded.',
    },
    {
      id: 'GAP-02-04',
      subject: '1985 Markham Campus Photographs',
      resolutionNote:
        'AMD Markham campus photo (CC0 1.0, 2012) clearly attributed as modern campus heritage rather than 1985 contemporary footage.',
    },
  ],
  stations: [
    {
      id: 'ati-1985',
      stationIndex: 0,
      year: '1985',
      headline: 'The Beginning',
      whatHappened:
        'Kwok Yuen Ho, Lee Ka Lau, and Benny Lau incorporated ATI Technologies in Markham, Ontario in August 1985, originally named Array Technology Inc.',
      whyItMattered:
        'Eight years before NVIDIA existed, ATI built engineering scale solving incompatible PC monitor standards with boards like Graphics Solution and EGA Wonder.',
      foundersLine: 'Kwok Yuen Ho · Lee Ka Lau · Benny Lau',
      layout: 'editorial-left-visual-right',
      plate: PLATES.atiGraphicsSolution,
      dossierFocusNote:
        'SEC Form 40-F verifies Ontario incorporation on August 20, 1985 and early Markham operations.',
      epistemicTag: 'verified-fact',
    },
    {
      id: 'ati-2002',
      stationIndex: 1,
      year: '2002',
      headline: 'Radeon 9700',
      whatHappened:
        'In 2002, ATI introduced the Radeon 9700 (R300), combining DirectX 9 programmable shaders with a 256-bit memory interface.',
      whyItMattered:
        'Following early Mach 2D accelerators and the original Radeon R100, Radeon 9700 established ATI as a premier force in high-performance 3D graphics.',
      layout: 'visual-left-editorial-right',
      plate: PLATES.atiR300Gpu,
      dossierFocusNote:
        'Genuine ATI R300 graphics package photographed by Gona.eu under CC BY-SA 2.5.',
      epistemicTag: 'secondary-corroborated',
    },
    {
      id: 'ati-2006',
      stationIndex: 2,
      year: '2006',
      headline: 'A New Chapter',
      whatHappened:
        'AMD completed its acquisition of ATI Technologies on October 24, 2006, bringing x86 microprocessors and Radeon graphics silicon under one roof.',
      whyItMattered:
        'Markham’s engineering heritage stayed at the heart of AMD’s GPU roadmap, carrying the ATI Radeon name forward until adopting AMD Radeon in August 2010.',
      distinctionNote:
        'Historical distinction: This was a corporate acquisition by AMD, separate from NVIDIA’s G80 and CUDA architecture announcement one month later.',
      layout: 'editorial-left-visual-right',
      plate: PLATES.atiR420,
      isFinalStation: true,
      dossierFocusNote:
        'Verified AMD Form 8-K/A documents the October 24, 2006 acquisition closing; R420 die illustrates pre-merger ATI silicon.',
      epistemicTag: 'verified-fact',
    },
  ],
};

export const LINEAGE_DATASETS: Record<LineageId, LineageDataset> = {
  nvidia: NVIDIA_DATASET,
  ati: ATI_DATASET,
};

export const CONVERGENCE_HEADER = {
  stationNumber: '03',
  year: '2006',
  eyebrow: 'CONVERGENCE · 2006',
  title: 'TWO PATHS IN THE SAME YEAR',
  lead: 'In autumn 2006, separate milestones transformed both companies and reshaped modern GPU computing.',
} as const;

export const CONVERGENCE_DEVELOPMENTS: readonly [
  ConvergenceDevelopment,
  ConvergenceDevelopment,
] = [
  {
    id: 'amd-ati',
    lineageAccent: 'ati',
    dateStamp: 'OCTOBER 24, 2006 · ACQUISITION',
    categoryTag: 'AMD ACQUIRES ATI TECHNOLOGIES',
    headline: 'AMD Acquires ATI Technologies',
    whatChanged:
      'AMD completed its acquisition of ATI on October 24, 2006 to combine x86 processors with Radeon graphics architecture.',
    whyItMattered:
      'Preserved Markham’s GPU engineering lineage while transitioning toward the AMD Radeon brand in August 2010.',
    continuityNote: 'Corporate transaction between AMD and ATI, separate from NVIDIA.',
    filingNote: 'SEC Form 8-K & Form 8-K/A (Oct 24, 2006)',
    plate: PLATES.atiR420,
    dossierDeepNote: 'Verified AMD Form 8-K/A closing records (Accession 0001193125-07-003669).',
  },
  {
    id: 'nvidia-g80-cuda',
    lineageAccent: 'nvidia',
    dateStamp: 'NOVEMBER 2006 · ARCHITECTURE',
    categoryTag: 'NVIDIA GEFORCE 8800 GTX & CUDA',
    headline: 'NVIDIA Unified Shaders & CUDA',
    whatChanged:
      'NVIDIA introduced GeForce 8800 GTX (G80) and CUDA, uniting vertex and pixel pipelines onto programmable parallel processors.',
    whyItMattered:
      'Expanded GPUs into general software and scientific computing beyond real-time rendering.',
    continuityNote: 'Independent NVIDIA architectural milestone, separate from AMD and ATI.',
    filingNote: 'November 2006 G80 & CUDA architectural shift',
    schematic: 'nv-g80-unified-cuda',
    schematicTitle: 'GEFORCE 8800 GTX (G80) & CUDA ARCHITECTURE',
    schematicCaption: 'ILLUSTRATIVE SCHEMATIC · TECHNICAL INTERPRETATION',
    dossierDeepNote: 'Unified scalar processor model illustrating the 2006 G80 shift.',
  },
];

export const CHAPTER_TWO_CONVERGENCE_FILINGS = [
  {
    identifier: 'SRC-02-AMD01',
    issuer: 'U.S. SEC EDGAR — AMD Form 8-K',
    accessionOrDate: 'Event Jul 23 / Filed Jul 24, 2006 · Acc. 0001193125-06-151361',
    summary: 'Documents definitive agreement for AMD to acquire ATI Technologies.',
    url: 'https://www.sec.gov/Archives/edgar/data/2488/000119312506151361/d8k.htm',
  },
  {
    identifier: 'SRC-02-AMD02',
    issuer: 'U.S. SEC EDGAR — AMD Form 8-K/A',
    accessionOrDate: 'Closed Oct 24, 2006 · Acc. 0001193125-07-003669',
    summary:
      'Audited closing breakdown: $4.26B cash + 57,946,017 AMD shares + $2.5B financing facility.',
    url: 'https://www.sec.gov/Archives/edgar/data/2488/000119312507003669/d8ka.htm',
  },
] as const;
