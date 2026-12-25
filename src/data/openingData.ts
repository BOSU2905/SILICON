import type {
  EvolutionActData,
  GpuApplicationBeat,
  OpeningHeroContent,
  TemporaryAssetRecord,
} from '../types/opening';
import { resolvePublicUrl } from '../utils/publicUrl';

export const HERO_CONTENT: OpeningHeroContent = {
  brandMark: 'SILICON',
  title: 'SILICON',
  leadSentence:
    'An immersive digital documentary exploring the evolution of GPU technology.',
  philosophySentence: 'Products are milestones. Technology is the story.',
  videoWebmSrc: resolvePublicUrl('media/hero-silicon-temp.webm'),
  videoSrc: resolvePublicUrl('media/hero-silicon-temp.mp4'),
  posterWebpSrc: resolvePublicUrl('media/hero-silicon-poster.webp'),
  posterSrc: resolvePublicUrl('media/hero-silicon-poster.jpg'),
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
      webmSrc: resolvePublicUrl('media/ch01/act01-sage-crt.webm'),
      mp4Src: resolvePublicUrl('media/ch01/act01-sage-crt.mp4'),
      posterSrc: resolvePublicUrl('media/ch01/act01-sage-crt-poster.webp'),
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
      '© 2006 BLENDER FOUNDATION / NIMK · ELEPHANTS DREAM · CC-BY 2.5',
    authenticityClass: 'authentic-historical',
    video: {
      webmSrc: resolvePublicUrl('media/ch01/act02-elephants-dream.webm'),
      mp4Src: resolvePublicUrl('media/ch01/act02-elephants-dream.mp4'),
      posterSrc: resolvePublicUrl('media/ch01/act02-elephants-dream-poster.webp'),
      width: 1920,
      height: 1080,
      authenticityClass: 'authentic-historical',
      creditLine:
        '© copyright 2006, Blender Foundation / Netherlands Media Art Institute / www.elephantsdream.org',
      licenseLabel: 'CC-BY 2.5',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Elephants_Dream_(2006).webm',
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
      webmSrc: resolvePublicUrl('media/ch01/act03-nasa-aerosols.webm'),
      mp4Src: resolvePublicUrl('media/ch01/act03-nasa-aerosols.mp4'),
      posterSrc: resolvePublicUrl('media/ch01/act03-nasa-aerosols-poster.webp'),
      width: 1920,
      height: 1080,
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
    viewerExplanation:
      'GPUs calculate real-time lighting, shadow maps, surface shaders, and dense geometry fast enough to redraw responsive interactive worlds many times each second.',
    placeholderTag: 'ELDEN RING · BANDAI NAMCO AMERICA · 2022 · CC-BY 3.0',
    authenticityClass: 'modern-illustrative',
    video: {
      webmSrc: resolvePublicUrl('media/ch01/act04-gaming-elden-ring.webm'),
      mp4Src: resolvePublicUrl('media/ch01/act04-gaming-elden-ring.mp4'),
      posterSrc: resolvePublicUrl('media/ch01/act04-gaming-elden-ring-poster.webp'),
      width: 1920,
      height: 1080,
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
    viewerExplanation:
      'Visual effects studios distribute complex scene lighting, smoke simulations, reflections, and compositing across parallel GPU hardware to shape photorealistic feature frames.',
    placeholderTag: '(CC) BLENDER FOUNDATION · MANGO.BLENDER.ORG · CC-BY 3.0',
    authenticityClass: 'modern-illustrative',
    video: {
      webmSrc: resolvePublicUrl('media/ch01/act04-vfx-tears-of-steel.webm'),
      mp4Src: resolvePublicUrl('media/ch01/act04-vfx-tears-of-steel.mp4'),
      posterSrc: resolvePublicUrl('media/ch01/act04-vfx-tears-of-steel-poster.webp'),
      width: 1920,
      height: 800,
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
    viewerExplanation:
      'Aerodynamic flow, fluid dynamics, and structural stress models run simultaneously across thousands of cores, allowing engineers to test complex hardware designs before building prototypes.',
    placeholderTag: 'NASA AMES RESEARCH CENTER · 2021 · PUBLIC DOMAIN',
    authenticityClass: 'modern-illustrative',
    video: {
      webmSrc: resolvePublicUrl('media/ch01/act04-eng-artemis-cfd.webm'),
      mp4Src: resolvePublicUrl('media/ch01/act04-eng-artemis-cfd.mp4'),
      posterSrc: resolvePublicUrl('media/ch01/act04-eng-artemis-cfd-poster.webp'),
      width: 1920,
      height: 1080,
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
    viewerExplanation:
      'Parallel matrix hardware originally built for graphics pixels scaled into accelerated computing clusters capable of training neural models and running fast inference.',
    placeholderTag: 'NASA AMES MODULAR SUPERCOMPUTING · 2019 · PUBLIC DOMAIN',
    authenticityClass: 'modern-illustrative',
    video: {
      webmSrc: resolvePublicUrl('media/ch01/act04-ai-supercomputer-racks.webm'),
      mp4Src: resolvePublicUrl('media/ch01/act04-ai-supercomputer-racks.mp4'),
      posterSrc: resolvePublicUrl('media/ch01/act04-ai-supercomputer-racks-poster.webp'),
      width: 1280,
      height: 720,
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
    viewerExplanation:
      'Research teams turn high-throughput GPU compute toward modeling stellar physics, molecular behavior, and climate systems that demand continuous large-scale calculation.',
    placeholderTag: 'NASA GODDARD SPACE FLIGHT CENTER · 2018 · PUBLIC DOMAIN',
    authenticityClass: 'modern-illustrative',
    video: {
      webmSrc: resolvePublicUrl('media/ch01/act04-sci-fermi-pulsar.webm'),
      mp4Src: resolvePublicUrl('media/ch01/act04-sci-fermi-pulsar.mp4'),
      posterSrc: resolvePublicUrl('media/ch01/act04-sci-fermi-pulsar-poster.webp'),
      width: 1920,
      height: 1080,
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
    kind: 'Cleared Archival CRT Video (640 × 480 native, 29.97 fps, 7.61s)',
    authenticityClass: 'authentic-historical',
    source:
      'On Guard! The Story of SAGE (ca. 1956, IBM Corp. / Prelinger Archives) — excerpt 336s–343.58s (native 480p max; no artificial upscale)',
    license: 'Public Domain (creativecommons.org/licenses/publicdomain/)',
    fileSize:
      'Raw 76,358,972 B -> WebM VP9: 596,266 B | MP4: 982,220 B | Poster WebP: 8,436 B',
    replacementRequirement:
      'Creative Director audit under PROPOSED HISTORICAL_SOURCE_POLICY.md; retains native 640×480 until/unless a verified museum HD 16mm telecine scan becomes available.',
  },
  {
    id: 'ASSET-CH01-02',
    scene: 'Chapter 01 Act 02 — Rise of 3D',
    kind: 'Cleared Historical 3D Open-Movie Excerpt (1920 × 1080, 24 fps, 7.50s)',
    authenticityClass: 'authentic-historical',
    source:
      'Elephants Dream (2006, Blender Foundation / NIMK) via Wikimedia Commons 1080p master — excerpt ~90.5s–98.0s',
    license: 'Creative Commons Attribution 2.5 (CC-BY 2.5)',
    fileSize:
      '1080p window 65,993,284 B -> WebM VP9: 2,445,586 B | MP4: 4,025,390 B | Poster WebP: 231,028 B',
    replacementRequirement:
      'Maintain verbatim attribution credit; Creative Director review vs 1997 NASA SVS backup (a000003.mp4).',
  },
  {
    id: 'ASSET-CH01-03',
    scene: 'Chapter 01 Act 03 — Modern Graphics',
    kind: 'Cleared Full HD Volumetric Simulation Excerpt (1920 × 1080, 29.97 fps, 8.01s)',
    authenticityClass: 'modern-illustrative',
    source:
      'NASA GSFC 2017 Hurricanes & Aerosols Simulation (~orig 1080p master) — excerpt 12s–20s',
    license: 'US Government Public Domain',
    fileSize:
      'Orig 1080p master 248,756,053 B -> WebM VP9: 3,008,623 B | MP4: 4,950,233 B | Poster WebP: 215,476 B',
    replacementRequirement:
      'Supplement or swap with official GPU hardware/rendering b-roll only after written NVIDIA/AMD press clearance.',
  },
  {
    id: 'ASSET-CH01-04',
    scene: 'Chapter 01 Today Disciplines (5 Verified Real HD/Full HD Video Clips)',
    kind: '5 Web-Optimized HD/FHD Clips (Gaming 1080p, Cinema 1920×800, Engineering 1080p ~orig, Intelligence 720p native max, Science 1080p)',
    authenticityClass: 'modern-illustrative',
    source:
      'ELDEN RING Free Colosseum Update Trailer / Bandai Namco Entertainment America (4K master, CC-BY 3.0), Tears of Steel (1920×800 master, CC-BY 3.0), NASA Ames Artemis CFD (~orig 1080p24 18.7 Mbps master, PD), NASA Ames Modular Supercomputing Hardware (~large 720p native max, PD), NASA GSFC Fermi Pulsar (~large 1080p master, PD)',
    license: 'CC-BY 3.0 (Gaming, Cinema) / US Government Public Domain (Engineering, Intelligence, Science)',
    fileSize:
      'Gaming WebM 2,627,151 B (MP4 4,514,600 B, WebP 176,058 B) | Cinema WebM 1,752,826 B (MP4 3,032,038 B, WebP 68,848 B) | Engineering WebM 3,945,433 B (MP4 6,722,969 B, WebP 206,242 B) | Intelligence WebM 1,146,116 B (MP4 2,036,492 B, WebP 57,394 B) | Science WebM 2,107,131 B (MP4 3,651,968 B, WebP 136,354 B)',
    replacementRequirement:
      'Optional upgrade to Cyberpunk 2077 Path Tracing capture remains gated on written CD PROJEKT RED clearance under HISTORICAL_SOURCE_POLICY.md (OD-011).',
  },
];
