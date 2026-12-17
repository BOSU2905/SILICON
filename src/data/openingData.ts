import type {
  EvolutionActData,
  GpuApplicationBeat,
  MontagePlate,
  OpeningHeroContent,
  TemporaryAssetRecord,
} from '../types/opening';

export const MONTAGE_PLATES: readonly MontagePlate[] = [
  {
    id: 'raster',
    indexLabel: '03.1 // SIGNAL TO FRAME',
    title: 'FROM SEQUENTIAL SIGNALS TO VISUAL SPACE',
    subtitle: 'Raster Scanline Matrix',
    thematicNote:
      'Sequential computation begins addressing two-dimensional spatial light across discrete timing intervals.',
    provenanceTag: 'TEMPORARY PROCEDURAL PLATE 01/04 — NON-ARCHIVAL PLACEHOLDER',
  },
  {
    id: 'wireframe',
    indexLabel: '03.2 // DEPTH PROJECTION',
    title: 'GEOMETRY IN REAL TIME',
    subtitle: 'Wireframe Perspective Projection',
    thematicNote:
      'Coordinates fold into three-dimensional perspective volumes, turning abstract math into navigable synthetic space.',
    provenanceTag: 'TEMPORARY PROCEDURAL PLATE 02/04 — NON-ARCHIVAL PLACEHOLDER',
  },
  {
    id: 'parallel',
    indexLabel: '03.3 // MASSIVE CONCURRENCY',
    title: 'PARALLEL SHIFT',
    subtitle: 'Synchronized Compute Core Array',
    thematicNote:
      'Dedicated silicon trades single-thread latency for thousands of coordinated arithmetic pipelines firing together.',
    provenanceTag: 'TEMPORARY PROCEDURAL PLATE 03/04 — NON-ARCHIVAL PLACEHOLDER',
  },
  {
    id: 'lithography',
    indexLabel: '03.4 // DENSE SILICON',
    title: 'ARCHITECTURE IN SILICON',
    subtitle: 'Lithographic Die Topology',
    thematicNote:
      'Every rendering breakthrough rests inside billions of tightly routed transistors etched onto dark crystalline wafers.',
    provenanceTag: 'TEMPORARY PROCEDURAL PLATE 04/04 — NON-ARCHIVAL PLACEHOLDER',
  },
];

export const HERO_CONTENT: OpeningHeroContent = {
  brandMark: 'SILICON',
  title: 'SILICON',
  leadSentence:
    'An immersive digital documentary exploring the evolution of GPU technology.',
  philosophySentence: 'Products are milestones. Technology is the story.',
  videoWebmSrc: '/media/hero-silicon-temp.webm',
  videoSrc: '/media/hero-silicon-temp.mp4',
  posterWebpSrc: '/media/hero-silicon-poster.webp',
  posterSrc: '/media/hero-silicon-poster.jpg',
};

export const EVOLUTION_ACTS: readonly EvolutionActData[] = [
  {
    id: 'act-01',
    actCode: 'ACT 01',
    shortLabel: 'EARLY COMPUTING',
    title: 'EARLY COMPUTING',
    caption:
      'Monochrome CRT vector scopes, phosphor light, and early console displays.',
    placeholderTag: 'IBM SAGE CRT · CA. 1956 · PUBLIC DOMAIN',
    authenticityClass: 'authentic-historical',
    video: {
      webmSrc: '/media/ch01/act01-sage-crt.webm',
      mp4Src: '/media/ch01/act01-sage-crt.mp4',
      posterSrc: '/media/ch01/act01-sage-crt-poster.webp',
      width: 640,
      height: 480,
      authenticityClass: 'authentic-historical',
      creditLine: 'IBM Corporation / Prelinger Archives (ca. 1956)',
      licenseLabel: 'Public Domain',
      sourceUrl: 'https://archive.org/details/OnGuard1956',
    },
  },
  {
    id: 'act-02',
    actCode: 'ACT 02',
    shortLabel: 'RISE OF 3D',
    title: 'RISE OF 3D',
    caption:
      'Polygonal geometry, surface textures, and early spatial rendering.',
    placeholderTag:
      '© 2006 BLENDER FOUNDATION / NIMK · ELEPHANTS DREAM · CC-BY 3.0 US',
    authenticityClass: 'authentic-historical',
    video: {
      webmSrc: '/media/ch01/act02-elephants-dream.webm',
      mp4Src: '/media/ch01/act02-elephants-dream.mp4',
      posterSrc: '/media/ch01/act02-elephants-dream-poster.webp',
      width: 640,
      height: 360,
      authenticityClass: 'authentic-historical',
      creditLine:
        '© copyright 2006, Blender Foundation / Netherlands Media Art Institute / www.elephantsdream.org',
      licenseLabel: 'CC-BY 3.0 US',
      sourceUrl: 'https://archive.org/details/ElephantsDream',
    },
  },
  {
    id: 'act-03',
    actCode: 'ACT 03',
    shortLabel: 'MODERN GRAPHICS',
    title: 'MODERN GRAPHICS',
    caption:
      'High density simulation, volumetric lighting, and massively parallel compute.',
    placeholderTag: 'NASA GSFC SIMULATION · 2017 · PUBLIC DOMAIN',
    authenticityClass: 'modern-illustrative',
    video: {
      webmSrc: '/media/ch01/act03-nasa-aerosols.webm',
      mp4Src: '/media/ch01/act03-nasa-aerosols.mp4',
      posterSrc: '/media/ch01/act03-nasa-aerosols-poster.webp',
      width: 1280,
      height: 720,
      authenticityClass: 'modern-illustrative',
      creditLine: 'Courtesy of NASA / Goddard Space Flight Center (2017)',
      licenseLabel: 'Public Domain',
      sourceUrl:
        'https://images.nasa.gov/details/GSFC_20171113_Hurricanes_m12772_Aerosols',
    },
  },
  {
    id: 'act-04',
    actCode: 'ACT 04',
    shortLabel: 'TODAY',
    title: 'TODAY',
    caption:
      'Parallel graphics hardware powers visual computing across five disciplines.',
    placeholderTag: 'FIVE CONTEMPORARY DISCIPLINES',
    authenticityClass: 'modern-illustrative',
  },
];

export const GPU_APPLICATION_BEATS: readonly GpuApplicationBeat[] = [
  {
    id: 'gaming',
    indexLabel: '01',
    title: 'GAMING',
    caption: 'Interactive worlds lit, shaded, and rendered frame by frame.',
    placeholderTag: 'ELDEN RING · BANDAI NAMCO AMERICA · 2022 · CC-BY 3.0',
    authenticityClass: 'modern-illustrative',
    video: {
      webmSrc: '/media/ch01/act04-gaming-elden-ring.webm',
      mp4Src: '/media/ch01/act04-gaming-elden-ring.mp4',
      posterSrc: '/media/ch01/act04-gaming-elden-ring-poster.webp',
      width: 960,
      height: 540,
      authenticityClass: 'modern-illustrative',
      creditLine: 'Bandai Namco Entertainment America — ELDEN RING (2022)',
      licenseLabel: 'CC-BY 3.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:ELDEN_RING_%E2%80%94_Free_Colosseum_Update_Trailer.webm',
    },
  },
  {
    id: 'film-vfx',
    indexLabel: '02',
    title: 'CINEMA',
    caption: 'Feature scale visual effects and digital cinematography.',
    placeholderTag: '(CC) BLENDER FOUNDATION · MANGO.BLENDER.ORG · CC-BY 3.0',
    authenticityClass: 'modern-illustrative',
    video: {
      webmSrc: '/media/ch01/act04-vfx-tears-of-steel.webm',
      mp4Src: '/media/ch01/act04-vfx-tears-of-steel.mp4',
      posterSrc: '/media/ch01/act04-vfx-tears-of-steel-poster.webp',
      width: 864,
      height: 360,
      authenticityClass: 'modern-illustrative',
      creditLine: '(CC) Blender Foundation | mango.blender.org (2012)',
      licenseLabel: 'CC-BY 3.0',
      sourceUrl: 'https://archive.org/details/Tears-of-Steel',
    },
  },
  {
    id: 'engineering-sim',
    indexLabel: '03',
    title: 'ENGINEERING',
    caption: 'Aerodynamic flow and structural systems validated visually.',
    placeholderTag: 'NASA AMES RESEARCH CENTER · 2021 · PUBLIC DOMAIN',
    authenticityClass: 'modern-illustrative',
    video: {
      webmSrc: '/media/ch01/act04-eng-artemis-cfd.webm',
      mp4Src: '/media/ch01/act04-eng-artemis-cfd.mp4',
      posterSrc: '/media/ch01/act04-eng-artemis-cfd-poster.webp',
      width: 854,
      height: 480,
      authenticityClass: 'modern-illustrative',
      creditLine: 'Courtesy of NASA Ames Research Center (2021)',
      licenseLabel: 'Public Domain',
      sourceUrl:
        'https://images.nasa.gov/details/ARC-20211118-AAV3384-SC21-LaunchAbortVisualization-NASAWeb-1080p24',
    },
  },
  {
    id: 'artificial-intelligence',
    indexLabel: '04',
    title: 'INTELLIGENCE',
    caption: 'Dense compute clusters training and running neural systems.',
    placeholderTag: 'NASA AMES MODULAR SUPERCOMPUTING · 2019 · PUBLIC DOMAIN',
    authenticityClass: 'modern-illustrative',
    video: {
      webmSrc: '/media/ch01/act04-ai-supercomputer-racks.webm',
      mp4Src: '/media/ch01/act04-ai-supercomputer-racks.mp4',
      posterSrc: '/media/ch01/act04-ai-supercomputer-racks-poster.webp',
      width: 960,
      height: 540,
      authenticityClass: 'modern-illustrative',
      creditLine: 'Courtesy of NASA Ames Research Center (2019)',
      licenseLabel: 'Public Domain',
      sourceUrl:
        'https://images.nasa.gov/details/ARC-20190821-AAV3214-ModularSupercomputer-BRollResource-NASAWeb',
    },
  },
  {
    id: 'scientific-computing',
    indexLabel: '05',
    title: 'SCIENCE',
    caption: 'Astrophysical, molecular, and climate discovery at scale.',
    placeholderTag: 'NASA GODDARD SPACE FLIGHT CENTER · 2018 · PUBLIC DOMAIN',
    authenticityClass: 'modern-illustrative',
    video: {
      webmSrc: '/media/ch01/act04-sci-fermi-pulsar.webm',
      mp4Src: '/media/ch01/act04-sci-fermi-pulsar.mp4',
      posterSrc: '/media/ch01/act04-sci-fermi-pulsar-poster.webp',
      width: 960,
      height: 540,
      authenticityClass: 'modern-illustrative',
      creditLine: 'Courtesy of NASA / Goddard Space Flight Center (2018)',
      licenseLabel: 'Public Domain',
      sourceUrl:
        'https://images.nasa.gov/details/GSFC_20181010_FERMI_m13058_Pulsar4K',
    },
  },
];

export const TEMPORARY_ASSET_REGISTER: readonly TemporaryAssetRecord[] = [
  {
    id: 'ASSET-TMP-01',
    scene: 'Opening Scene 03 — Cinematic Montage',
    kind: '4 Monochrome SVG Procedural Plates',
    authenticityClass: 'procedural-placeholder',
    source: 'Internal inline vector schematics authored in SceneMontage.tsx',
    license: 'Project-owned temporary placeholder',
    fileSize: 'Inline SVG (< 8 KB combined)',
    replacementRequirement:
      'Replace with licensing-cleared archival computer graphics footage verified under HISTORICAL_SOURCE_POLICY.md (OD-011).',
  },
  {
    id: 'ASSET-TMP-02',
    scene: 'Opening Scene 04 — Fullscreen Video Hero',
    kind: 'Local VP9 WebM + Faststart H.264 MP4 + WebP/JPG Poster (1280 × 720, 24 fps, 6.0s)',
    authenticityClass: 'procedural-placeholder',
    source:
      'Synthesized procedural macro semiconductor wafer lithography loop generated via local Python + FFmpeg (non-archival placeholder)',
    license:
      'Original project-generated dummy media (public/media/hero-silicon-temp.webm/.mp4 & poster.webp/.jpg)',
    fileSize:
      'WebM VP9: 275,530 B | MP4: 355,177 B | Poster WebP: 29,756 B (down from 127,192 B JPG)',
    replacementRequirement:
      'Replace with cleared real archival semiconductor / GPU visual documentary hero footage + poster frame under HISTORICAL_SOURCE_POLICY.md (OD-011).',
  },
  {
    id: 'ASSET-TMP-03',
    scene: 'Global Typography (Prototype 01)',
    kind: 'Google Fonts Stylesheet (Space Grotesk, Manrope, Oswald)',
    authenticityClass: 'procedural-placeholder',
    source: 'fonts.googleapis.com CDN in index.html',
    license: 'Open Font License (OFL) via Google Fonts',
    fileSize: '3 remote WOFF2 subset payloads',
    replacementRequirement:
      'Self-host subsetted WOFF2 files locally before production release for offline build determinism.',
  },
  {
    id: 'ASSET-CH01-01',
    scene: 'Chapter 01 Act 01 — Early Computing',
    kind: 'Cleared Archival CRT Video (640 × 480, 24 fps, 7.58s)',
    authenticityClass: 'authentic-historical',
    source:
      'On Guard! The Story of SAGE (ca. 1956, IBM Corp. / Prelinger Archives) — excerpt 336s–343.5s',
    license: 'Public Domain (creativecommons.org/licenses/publicdomain/)',
    fileSize:
      'Raw 76,358,972 B -> WebM VP9: 307,351 B | MP4: 408,933 B | Poster WebP: 6,652 B',
    replacementRequirement:
      'Creative Director audit under PROPOSED HISTORICAL_SOURCE_POLICY.md before permanent promotion.',
  },
  {
    id: 'ASSET-CH01-02',
    scene: 'Chapter 01 Act 02 — Rise of 3D',
    kind: 'Cleared Historical 3D Open-Movie Excerpt (640 × 360, 24 fps, 7.50s)',
    authenticityClass: 'authentic-historical',
    source:
      'Elephants Dream (2006, Blender Foundation / NIMK) — excerpt 92s–99.5s',
    license: 'Creative Commons Attribution 3.0 US (CC-BY 3.0 US)',
    fileSize:
      'Raw 67,835,590 B -> WebM VP9: 729,160 B | MP4: 666,289 B | Poster WebP: 33,226 B',
    replacementRequirement:
      'Maintain verbatim attribution credit; Creative Director review vs 1997 NASA SVS backup (a000003.mp4).',
  },
  {
    id: 'ASSET-CH01-03',
    scene: 'Chapter 01 Act 03 — Modern Graphics',
    kind: 'Cleared HD Volumetric Simulation Excerpt (1280 × 720, 24 fps, 8.08s)',
    authenticityClass: 'modern-illustrative',
    source:
      'NASA GSFC 2017 Hurricanes & Aerosols Simulation — excerpt 12s–20s',
    license: 'US Government Public Domain',
    fileSize:
      'Raw 37,234,727 B -> WebM VP9: 1,295,685 B | MP4: 1,609,373 B | Poster WebP: 73,382 B',
    replacementRequirement:
      'Supplement or swap with official GPU hardware/rendering b-roll only after written NVIDIA/AMD press clearance.',
  },
  {
    id: 'ASSET-CH01-04',
    scene: 'Chapter 01 Today Disciplines (5 Verified Real Video Clips)',
    kind: '5 Web-Optimized Clips (Gaming, Cinema, Engineering, Intelligence HW, Science)',
    authenticityClass: 'modern-illustrative',
    source:
      'ELDEN RING Free Colosseum Update Trailer / Bandai Namco Entertainment America (CC-BY 3.0), Tears of Steel (CC-BY 3.0), NASA Ames Artemis CFD (PD), NASA Ames Modular Supercomputing Hardware (PD), NASA GSFC Fermi Pulsar (PD)',
    license: 'CC-BY 3.0 (Gaming, Cinema) / US Government Public Domain (Engineering, Intelligence, Science)',
    fileSize:
      'Gaming WebM 1,015,240 B (MP4 1,339,128 B) | Cinema WebM 560,560 B (MP4 600,168 B) | Engineering WebM 1,029,391 B (MP4 1,286,149 B) | Intelligence WebM 385,571 B (MP4 376,827 B) | Science WebM 945,498 B (MP4 1,208,232 B)',
    replacementRequirement:
      'Optional upgrade to Cyberpunk 2077 Path Tracing capture remains gated on written CD PROJEKT RED clearance under HISTORICAL_SOURCE_POLICY.md (OD-011).',
  },
];
