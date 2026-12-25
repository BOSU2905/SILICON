export type ChapterFiveStageId =
  | 'opening'
  | 'ai-acceleration'
  | 'neural-rendering'
  | 'generative-ai'
  | 'real-time-simulation'
  | 'finale';

export type ChapterFiveThemeStageId = Exclude<ChapterFiveStageId, 'opening'>;

export type EpistemicTag =
  | 'Established Capability'
  | 'Active Research'
  | 'Emerging Possibility';

export type AiLocalityMode = 'global' | 'sram';
export type SimResolutionMode = 'global' | 'downscale';

export interface ChapterFiveSourceEntry {
  readonly id: string;
  readonly title: string;
  readonly authorsOrOrg: string;
  readonly date: string;
  readonly url: string;
  readonly theme: string;
  readonly epistemicScope: EpistemicTag;
}

export interface ChapterFiveEpistemicPoint {
  readonly tag: EpistemicTag;
  readonly summary: string;
}

export interface ChapterFiveThemeSection {
  readonly id: Exclude<ChapterFiveStageId, 'opening' | 'finale'>;
  readonly indexLabel: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly message: string;
  readonly body: readonly string[];
  readonly visualInterpretationLabel: string;
  readonly interactionHint: string;
  readonly screenReaderSummary: string;
  readonly epistemicPoints: readonly ChapterFiveEpistemicPoint[];
  readonly sourceIds: readonly string[];
}

export interface ChapterFiveRailItem {
  readonly id: ChapterFiveThemeStageId;
  readonly sectionDomId: string;
  readonly indexCode: string;
  readonly desktopLabel: string;
  readonly compactLabel: string;
}

export const CHAPTER_FIVE_OPENING = {
  eyebrow: '05 · THE NEXT FRONTIER',
  headline: 'A machine built to draw light learned to compute the world.',
  lead: 'Once you see how a GPU moves data across memory hierarchies and executes thousands of operations together, a larger question opens. The same parallel architecture engineered to shade surfaces in real time now drives learning, reconstruction, synthesis, and physical simulation.',
  bridgeToFirstTheme:
    'Matrix multiplication drives both 3D geometry and neural networks, yet compute throughput stalls unless memory feeds every core in sync.',
  scrollCue: 'SCROLL TO EXPLORE FOUR FRONTIERS',
  interpretationLabel: 'TECHNICAL INTERPRETATION · PARALLEL LATTICE',
} as const;

export const CHAPTER_FIVE_THEMES: readonly ChapterFiveThemeSection[] = [
  {
    id: 'ai-acceleration',
    indexLabel: '01',
    eyebrow: '05 · 01 // AI ACCELERATION',
    title: 'MASSIVELY PARALLEL LEARNING',
    message:
      'Neural networks rely on dense matrix math and memory bandwidth as much as raw arithmetic throughput.',
    body: [
      'A GPU treats shading vertices and multiplying neural weights as the same parallel geometry problem. Dedicated matrix engines across NVIDIA, AMD, and Intel architectures pair sub-byte precision with high-bandwidth stacked memory to accelerate training and inference.',
      'As models scaled into billions of parameters, performance hit the memory wall between off-chip DRAM and execution cores. IO-aware algorithms such as FlashAttention tile work directly inside fast on-chip SRAM so cores spend cycles computing rather than waiting on HBM round-trips.',
    ],
    visualInterpretationLabel: 'TECHNICAL INTERPRETATION · MATRIX & MEMORY LOCALITY',
    interactionHint:
      'Compare outer HBM memory streaming against on-chip SRAM tiling across matrix cores.',
    screenReaderSummary:
      'Conceptual visualization contrasting global HBM data traffic against fast localized on-chip SRAM matrix tiles.',
    epistemicPoints: [
      {
        tag: 'Established Capability',
        summary:
          'GPU-parallel CNN/Transformer training, FP16/BF16/FP8 matrix cores, HBM3 bandwidth, and SRAM-tiled attention.',
      },
      {
        tag: 'Active Research',
        summary:
          'Sub-4-bit micro-scaled training stability and KV-cache compression across long contexts.',
      },
      {
        tag: 'Emerging Possibility',
        summary:
          'Closer 3D compute-on-memory stacking and optical multi-node interconnects.',
      },
    ],
    sourceIds: ['S5-01', 'S5-02', 'S5-03', 'S5-04', 'S5-05', 'S5-06', 'S5-07'],
  },
  {
    id: 'neural-rendering',
    indexLabel: '02',
    eyebrow: '05 · 02 // NEURAL RENDERING',
    title: 'FROM SPARSE RAYS TO RECONSTRUCTED LIGHT',
    message:
      'Real-time graphics increasingly traces only sparse physical samples and trains neural models to reconstruct sharp scenes.',
    body: [
      'Matrix engines returned directly to computer graphics. Cross-vendor reconstruction systems—NVIDIA DLSS Ray Reconstruction, AMD FSR 4, and Intel XeSS—replace manual spatial filters with neural inference trained to recover sharp edges and lighting from sparse inputs.',
      'Rather than storing scenes purely as static triangle meshes, techniques such as 3D Gaussian Splatting project compact anisotropic primitives through GPU tile rasterizers to synthesize real-time camera viewpoints.',
    ],
    visualInterpretationLabel: 'TECHNICAL INTERPRETATION · SPARSE RECONSTRUCTION',
    interactionHint:
      'Sweep between sparse stochastic ray hits and learned surface reconstruction.',
    screenReaderSummary:
      'Split comparison showing sparse noisy physical ray samples on the left and dense reconstructed geometry on the right.',
    epistemicPoints: [
      {
        tag: 'Established Capability',
        summary:
          'Neural upscaling (DLSS, FSR 4, XeSS), AI ray-tracing denoising, and static real-time 3D Gaussian Splatting.',
      },
      {
        tag: 'Active Research',
        summary:
          'Deformable and relightable 4D scenes plus compact neural shaders embedded in programmable pipelines.',
      },
      {
        tag: 'Emerging Possibility',
        summary:
          'Hybrid frame synthesis replacing substantial portions of classical rasterization.',
      },
    ],
    sourceIds: ['S5-07', 'S5-08', 'S5-09', 'S5-10', 'S5-11', 'S5-12', 'S5-13'],
  },
  {
    id: 'generative-ai',
    indexLabel: '03',
    eyebrow: '05 · 03 // GENERATIVE AI',
    title: 'CARVING STRUCTURE OUT OF LATENT NOISE',
    message:
      'Diffusion transformers synthesize images and video iteratively inside compressed latent spaces, scaling cost steeply across space and time.',
    body: [
      'Rather than retrieving stored pictures, latent diffusion models reverse noise inside a compressed spatial code—cutting arithmetic cost per step compared to raw pixels. Replacing convolutional U-Nets with Diffusion Transformers linked generation quality directly to forward-pass compute.',
      'Extending generation to video decomposes compressed clips into spacetime patches. Computing attention simultaneously across pixels and frames multiplies VRAM and compute demand, while maintaining long-horizon physical causality remains an unresolved challenge.',
    ],
    visualInterpretationLabel: 'TECHNICAL INTERPRETATION · LATENT DENOISING & SPACETIME',
    interactionHint:
      'Scrub iterative denoising steps while observing explanatory spacetime patch slices behind the field.',
    screenReaderSummary:
      'Conceptual visualization of isotropic latent scatter condensing stepwise into ordered geometry across faint temporal slice planes.',
    epistemicPoints: [
      {
        tag: 'Established Capability',
        summary:
          'Latent image diffusion, Diffusion Transformer scaling laws, and single-GPU quantized image inference.',
      },
      {
        tag: 'Active Research',
        summary:
          'Consistent spacetime video transformers, few-step flow distillation, and camera control.',
      },
      {
        tag: 'Emerging Possibility',
        summary:
          'Real-time local world synthesis obeying reliable conservation and physical collision laws.',
      },
    ],
    sourceIds: ['S5-14', 'S5-15', 'S5-16', 'S5-17', 'S5-18'],
  },
  {
    id: 'real-time-simulation',
    indexLabel: '04',
    eyebrow: '05 · 04 // REAL-TIME & AI-AUGMENTED SIMULATION',
    title: 'PARALLEL ENGINES MEET PHYSICAL LAW',
    message:
      'Scientific GPU computing predated generative AI; today classical solvers unite with neural surrogates to model molecules and climates interactively.',
    body: [
      'Scientific simulation entered the GPU era well before modern neural networks. Exascale systems such as ORNL Frontier and LLNL El Capitan run large-scale physical ensembles across AMD GPU and unified APU architectures alongside molecular dynamics suites like OpenMM 8.',
      'By pairing numerical solvers with neural emulators such as FourCastNet and generative atmospheric downscaling like CorrDiff, GPUs bridge coarse global grids toward kilometer-scale environmental forecasting and OpenUSD industrial twins.',
    ],
    visualInterpretationLabel: 'TECHNICAL INTERPRETATION · COUPLED CONTINUUM FLOW',
    interactionHint:
      'Compare coarse global grid cells against localized downscale flow dynamics.',
    screenReaderSummary:
      'Conceptual flow-field streamlines representing continuous physical advection, with toggleable coarse global grid vs localized fine eddies.',
    epistemicPoints: [
      {
        tag: 'Established Capability',
        summary:
          'Exascale GPU scientific ensembles, GPU molecular dynamics with ML potentials, global neural forecasting, and OpenUSD 1.0.',
      },
      {
        tag: 'Active Research',
        summary:
          'Generative kilometer-scale weather downscaling and differentiable hybrid physics engines.',
      },
      {
        tag: 'Emerging Possibility',
        summary:
          'Closed-loop planetary climate and engineering digital twins updated live from physical sensors.',
      },
    ],
    sourceIds: ['S5-06', 'S5-19', 'S5-20', 'S5-21', 'S5-22', 'S5-23'],
  },
];

export const CHAPTER_FIVE_FINALE = {
  eyebrow: 'FINALE · CONVERGENT HORIZON',
  lead: 'We began with phosphor vectors tracing the first wireframes across dark glass, asking machines to make calculation visible.',
  body: 'Across decades of competing architectures, memory limits, and physical puzzles, engineers built silicon capable of millions of quiet calculations in unison. Those solutions outgrew screens. Today the same parallel principles help software learn, reconstruct light, synthesize structure, and test physical reality in real time.',
  thesis: 'Products are milestones. Technology is the story.',
  interpretationLabel: 'TECHNICAL INTERPRETATION · CONVERGENT HORIZON',
} as const;

export const CHAPTER_FIVE_RAIL_ITEMS: readonly ChapterFiveRailItem[] = [
  {
    id: 'ai-acceleration',
    sectionDomId: 'ch05-theme-ai-acceleration',
    indexCode: '01',
    desktopLabel: 'AI ACCELERATION',
    compactLabel: '01 AI',
  },
  {
    id: 'neural-rendering',
    sectionDomId: 'ch05-theme-neural-rendering',
    indexCode: '02',
    desktopLabel: 'NEURAL RENDERING',
    compactLabel: '02 NEURAL',
  },
  {
    id: 'generative-ai',
    sectionDomId: 'ch05-theme-generative-ai',
    indexCode: '03',
    desktopLabel: 'GENERATIVE AI',
    compactLabel: '03 GEN AI',
  },
  {
    id: 'real-time-simulation',
    sectionDomId: 'ch05-theme-real-time-simulation',
    indexCode: '04',
    desktopLabel: 'SIMULATION',
    compactLabel: '04 SIM',
  },
  {
    id: 'finale',
    sectionDomId: 'ch05-theme-finale',
    indexCode: '05',
    desktopLabel: 'FINALE',
    compactLabel: 'FINALE',
  },
];

export const CHAPTER_FIVE_SOURCES: readonly ChapterFiveSourceEntry[] = [
  {
    id: 'S5-01',
    title: 'ImageNet Classification with Deep Convolutional Neural Networks (+ GPU parallel follow-up arXiv:1404.5997)',
    authorsOrOrg: 'A. Krizhevsky, I. Sutskever, G. E. Hinton (NeurIPS 2012)',
    date: 'Dec 2012 / Apr 2014',
    url: 'https://papers.nips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html',
    theme: 'AI Acceleration',
    epistemicScope: 'Established Capability',
  },
  {
    id: 'S5-02',
    title: 'Attention Is All You Need (arXiv:1706.03762)',
    authorsOrOrg: 'A. Vaswani et al. (Google Research)',
    date: 'Jun 12, 2017',
    url: 'https://arxiv.org/abs/1706.03762',
    theme: 'AI Acceleration',
    epistemicScope: 'Established Capability',
  },
  {
    id: 'S5-03',
    title: 'FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness (arXiv:2205.14135)',
    authorsOrOrg: 'T. Dao et al. (Stanford)',
    date: 'May 27, 2022',
    url: 'https://arxiv.org/abs/2205.14135',
    theme: 'AI Acceleration',
    epistemicScope: 'Established Capability',
  },
  {
    id: 'S5-04',
    title: 'NVIDIA H100 Tensor Core GPU Architecture Overview',
    authorsOrOrg: 'NVIDIA Corporation',
    date: 'Mar 2022',
    url: 'https://resources.nvidia.com/_pfcdn/assets/10412/contents/956500/nvidia-h100-tensor-core-hopper-whitepaper.pdf',
    theme: 'AI Acceleration',
    epistemicScope: 'Established Capability',
  },
  {
    id: 'S5-05',
    title: 'NVIDIA Blackwell Architecture Technical Brief',
    authorsOrOrg: 'NVIDIA Corporation',
    date: 'Mar 2024',
    url: 'https://resources.nvidia.com/_pfcdn/assets/10412/contents/601206/nvidia-blackwell-architecture-technical-brief.pdf',
    theme: 'AI Acceleration',
    epistemicScope: 'Established Capability',
  },
  {
    id: 'S5-06',
    title: 'Introducing AMD CDNA 3 Architecture',
    authorsOrOrg: 'AMD',
    date: 'Dec 2023',
    url: 'https://www.amd.com',
    theme: 'AI Acceleration / Simulation',
    epistemicScope: 'Established Capability',
  },
  {
    id: 'S5-07',
    title: 'Intel Xe-HPG / XeSS Architecture Documentation',
    authorsOrOrg: 'Intel Corporation',
    date: 'Aug 2021 (updated 2025)',
    url: 'https://www.intel.com',
    theme: 'AI Acceleration / Neural Rendering',
    epistemicScope: 'Established Capability',
  },
  {
    id: 'S5-08',
    title: 'State of the Art on Neural Rendering (arXiv:2004.03805) & Advances in Neural Rendering (arXiv:2111.05849)',
    authorsOrOrg: 'A. Tewari et al. (Eurographics / SIGGRAPH)',
    date: 'Apr 8, 2020 / Nov 10, 2021',
    url: 'https://arxiv.org/abs/2004.03805',
    theme: 'Neural Rendering',
    epistemicScope: 'Established Capability',
  },
  {
    id: 'S5-09',
    title: 'NeRF: Representing Scenes as Neural Radiance Fields for View Synthesis (arXiv:2003.08934)',
    authorsOrOrg: 'B. Mildenhall et al. (ECCV 2020)',
    date: 'Mar 19, 2020',
    url: 'https://arxiv.org/abs/2003.08934',
    theme: 'Neural Rendering',
    epistemicScope: 'Established Capability',
  },
  {
    id: 'S5-10',
    title: '3D Gaussian Splatting for Real-Time Radiance Field Rendering (arXiv:2308.04079)',
    authorsOrOrg: 'B. Kerbl et al. (Inria / SIGGRAPH 2023)',
    date: 'Aug 8, 2023',
    url: 'https://arxiv.org/abs/2308.04079',
    theme: 'Neural Rendering',
    epistemicScope: 'Established Capability',
  },
  {
    id: 'S5-11',
    title: 'NVIDIA DLSS 3.5 Ray Reconstruction Technical Overview',
    authorsOrOrg: 'NVIDIA Corporation',
    date: 'Aug 22, 2023',
    url: 'https://www.nvidia.com/en-us/geforce/news/dlss-3-5-ray-reconstruction/',
    theme: 'Neural Rendering',
    epistemicScope: 'Established Capability',
  },
  {
    id: 'S5-12',
    title: 'RTX Neural Shading SDK / Introduction to Neural Shading',
    authorsOrOrg: 'NVIDIA Research / SIGGRAPH',
    date: 'Aug 2025 / Jul 2026',
    url: 'https://github.com/NVIDIA-RTX/RTXNS',
    theme: 'Neural Rendering',
    epistemicScope: 'Active Research',
  },
  {
    id: 'S5-13',
    title: 'AMD FidelityFX Super Resolution 4 (FSR 4) Developer Hub',
    authorsOrOrg: 'AMD GPUOpen',
    date: '2025–2026',
    url: 'https://gpuopen.com/',
    theme: 'Neural Rendering',
    epistemicScope: 'Established Capability',
  },
  {
    id: 'S5-14',
    title: 'Denoising Diffusion Probabilistic Models (arXiv:2006.11239)',
    authorsOrOrg: 'J. Ho, A. Jain, P. Abbeel (UC Berkeley)',
    date: 'Jun 19, 2020',
    url: 'https://arxiv.org/abs/2006.11239',
    theme: 'Generative AI',
    epistemicScope: 'Established Capability',
  },
  {
    id: 'S5-15',
    title: 'High-Resolution Image Synthesis with Latent Diffusion Models (arXiv:2112.10752)',
    authorsOrOrg: 'R. Rombach et al. (LMU Munich / CVPR 2022)',
    date: 'Dec 2021 / CVPR 2022',
    url: 'https://arxiv.org/abs/2112.10752',
    theme: 'Generative AI',
    epistemicScope: 'Established Capability',
  },
  {
    id: 'S5-16',
    title: 'Training Compute-Optimal Large Language Models (arXiv:2203.15556)',
    authorsOrOrg: 'J. Hoffmann et al. (DeepMind)',
    date: 'Mar 29, 2022',
    url: 'https://arxiv.org/abs/2203.15556',
    theme: 'Generative AI / AI Acceleration',
    epistemicScope: 'Established Capability',
  },
  {
    id: 'S5-17',
    title: 'Scalable Diffusion Models with Transformers (DiT, arXiv:2212.09748)',
    authorsOrOrg: 'W. Peebles, S. Xie (UC Berkeley / NYU / ICCV 2023)',
    date: 'Dec 2022 / ICCV 2023',
    url: 'https://arxiv.org/abs/2212.09748',
    theme: 'Generative AI',
    epistemicScope: 'Established Capability',
  },
  {
    id: 'S5-18',
    title: 'Video generation models as world simulators',
    authorsOrOrg: 'OpenAI',
    date: 'Feb 15, 2024',
    url: 'https://openai.com/index/video-generation-models-as-world-simulators/',
    theme: 'Generative AI',
    epistemicScope: 'Active Research',
  },
  {
    id: 'S5-19',
    title: 'FourCastNet: A Global Data-driven High-resolution Weather Model (arXiv:2202.11214)',
    authorsOrOrg: 'J. Pathak et al. (NVIDIA / LBNL / Caltech)',
    date: 'Feb 22, 2022',
    url: 'https://arxiv.org/abs/2202.11214',
    theme: 'Real-Time Simulation',
    epistemicScope: 'Established Capability',
  },
  {
    id: 'S5-20',
    title: 'Residual Corrective Diffusion Modeling for Km-scale Atmospheric Downscaling (CorrDiff, arXiv:2309.15214)',
    authorsOrOrg: 'M. Mardani et al. (NVIDIA / Earth-2)',
    date: 'Sep 24, 2023',
    url: 'https://arxiv.org/abs/2309.15214',
    theme: 'Real-Time Simulation',
    epistemicScope: 'Active Research',
  },
  {
    id: 'S5-21',
    title: 'OpenMM 8: Molecular Dynamics Simulation with Machine Learning Potentials',
    authorsOrOrg: 'P. Eastman et al. (J. Phys. Chem. B 128(1):109–116)',
    date: 'Dec 28, 2023 (2024 print)',
    url: 'https://doi.org/10.1021/acs.jpcb.3c06662',
    theme: 'Real-Time Simulation',
    epistemicScope: 'Established Capability',
  },
  {
    id: 'S5-22',
    title: 'Frontier & El Capitan Exascale Systems Overview',
    authorsOrOrg: 'Oak Ridge & Lawrence Livermore National Labs',
    date: '2022 / Nov 2024',
    url: 'https://www.llnl.gov',
    theme: 'Real-Time Simulation',
    epistemicScope: 'Established Capability',
  },
  {
    id: 'S5-23',
    title: 'Alliance for OpenUSD Core Specification 1.0',
    authorsOrOrg: 'AOUSD (Pixar, Adobe, Apple, Autodesk, NVIDIA)',
    date: 'Aug 2023 / Dec 17, 2025',
    url: 'https://aousd.org/',
    theme: 'Real-Time Simulation',
    epistemicScope: 'Established Capability',
  },
];
