# SILICON

**An Interactive Digital Documentary on GPU Evolution**

> *"Products are milestones. Technology is the story."*

SILICON is a non-commercial interactive web documentary that traces how graphics hardware evolved from early monochrome vector displays into massively parallel engines powering real-time rendering, artificial intelligence, generative models, and scientific simulation. Designed with a darkroom-inspired editorial aesthetic rather than a marketing catalog or benchmark index, every chapter pairs narrative typography with scroll-driven chronology, hardware inspection, or real-time 3D visualization.

---

## Project Overview

Rather than organizing GPU history as a chronological spec sheet, SILICON frames hardware milestones around the architectural shifts that reshaped visual computing. Two parallel lineages—NVIDIA (founded in 1993) and ATI Technologies / AMD Radeon (founded in 1985)—anchor the historical narrative before expanding into physical hardware anatomy and four contemporary computational workloads.

The project is strictly **non-commercial**, built for educational storytelling and portfolio presentation using cleared historical media, open-license community photography, and attributed third-party 3D CAD assets.

---

## Completed Chapters

1. **Opening & Hero (`SceneLoading` · `SceneHero`)**  
   Minimal darkroom loader and interactive dot-particle semiconductor surface (`Computational Matter — microfield`) introducing SILICON's thesis before transitioning smoothly into Chapter 01.
2. **Chapter 01 — The Beginning**  
   A four-act horizontal evolution montage (`Early Computing`, `Rise of 3D`, `Modern Graphics`, and `Today`) linking 1950s SAGE CRT vector scopes to contemporary gaming, cinema VFX, aerodynamic CFD, supercomputing, and astrophysics via an expandable media viewer.
3. **Chapter 02 — The Minds Behind**  
   A dual-lineage chronology (`"Two Paths. One Industry."`) comparing NVIDIA and ATI Technologies side by side across founding milestones, silicon dies, campus history, and the 2006 AMD acquisition convergence, supported by an inspectable archival dossier.
4. **Chapter 03 — The Evolution**  
   An interactive dual circular timeline comparing iconic NVIDIA GeForce (1999–2025) and ATI / AMD Radeon (1999–2025) generations along pointer-owned rotating rings, with responsive card layouts below desktop breakpoints.
5. **Chapter 04 — The Architecture**  
   Real-time interactive WebGL hardware exploration across three modes:
   - **Exterior:** NVIDIA GeForce RTX 4090 Founders Edition with dual animated axial fans, BVH-occluded hardware callouts, orthogonal annotation routing, and smooth camera framing.
   - **Architecture:** A representative educational GPU PCB specimen illustrating the GPU package, VRAM modules, VRM power stages, inductors, capacitors, power header, PCIe interface, and display outputs.
   - **Inside the Silicon:** A synchronized ~12-second real-time five-stage GPU pipeline visualization overlaid directly onto the RTX 4090 model.
6. **Chapter 05 — The Next Frontier**  
   Four independent spatial 3D computational environments inside a unified WebGL stage, culminating in an interactive horizon finale and primary source registry (`S5-01` through `S5-23`):
   - **World 01 — The Systolic Tensor Vault:** Parallel matrix compute vs. outer memory stalls (`GLOBAL STREAM` / `SRAM TILED`).
   - **World 02 — The Sparse Radiance Reconstruction:** Sparse light rays vs. dense reconstructed surface (`RAW RAYS` / `RECONSTRUCTED`).
   - **World 03 — The Latent Denoising Field:** Continuous diffusion step trajectories (`t = 1.0 → 0.0` interactive scrubber + auto-loop).
   - **World 04 — The Coupled Continuum Engine:** Macro-scale simulation grid coupled with localized compute refinement (`GLOBAL GRID` / `LOCAL DOWNSCALE`).
   - **Finale — Convergent Horizon:** Calm spatial horizon framing SILICON's closing thesis alongside primary technical sources.

---

## Key Features

- **Unified Chapter Flow & Deep-Link Restoration:** Sequential chapter unlocking paired with hash (`#chapter-01-evolution` through `#chapter-05-next-frontier`) and Chapter 05 world URL sync (`?world=ai-acceleration` through `?world=finale`), preserving active state cleanly on browser reload, direct new-tab navigation, and Back/Forward history navigation without full page reloads.
- **BVH-Accelerated 3D Hardware Callouts (Chapter 04):** Real-time Three.js mesh raycast occlusion and negative-space orthogonal label routing that dynamically keeps hardware annotations legible during orbit interaction.
- **Single-WebGL-Context Mutual Exclusion:** Chapter 04 and Chapter 05 suspend and dispose GPU buffers via a coordinated multi-frame handoff (`suspendWebGL`), ensuring at most one WebGL `<Canvas>` exists at any moment.
- **Always-Visible Spatial World Annotations (Chapter 05):** Camera-projected callouts anchored to 3D structures across Worlds 01–04, paired with directional compass navigation, scroll/wheel transitions, and keyboard navigation (`ArrowLeft` / `ArrowRight`).
- **Editorial Interaction Polish:** Custom minimalist dot cursor (`CustomDotCursor`), shared-element `<dialog>` media expansion in Chapter 01, interactive denoising scrubber in World 03, and a rotational fan-portal transition from Chapter 03 into Chapter 04.
- **Accessible Fallbacks & Error Recovery:** Dedicated SVG visual and glossary fallbacks for mobile viewports (`< 768px`), `prefers-reduced-motion: reduce`, or forced static mode (`?fallback=1`), plus recoverable `RETRY 3D VIEW` / `RETRY 3D SCENE` controls if a 3D asset fails to fetch or loses WebGL context.

---

## Technology Stack

Verified directly against [`package.json`](./package.json) and project source modules:

- **UI Framework:** React 19 (`react@^19.3.1`, `react-dom@^19.3.1`)
- **Language:** TypeScript (`typescript@^7.0.2`, strict compiler mode with `noUnusedLocals` & `verbatimModuleSyntax`)
- **Bundler & Dev Server:** Vite 8 (`vite@^8.4.4`, `@vitejs/plugin-react@^6.3.1`)
- **3D Rendering:** Three.js (`three@^0.188.0`), React Three Fiber (`@react-three/fiber@^9.8.2`), Drei (`@react-three/drei@^10.7.9`, bundled Meshopt decoder)
- **Motion & Scroll Choreography:** GSAP (`gsap@^3.15.1` + `ScrollTrigger`) and `@gsap/react@^2.1.2`
- **Styling:** Vanilla CSS (`src/styles/global.css`) + CSS Modules (`*.module.css`)
- **Asset Optimization Tooling (Dev):** `@gltf-transform/cli@^4.5.1` (`EXT_meshopt_compression`, `KHR_mesh_quantization`, `EXT_texture_webp`)
- **Typography:** Google Fonts (`Space Grotesk`, `Manrope`, `Oswald`)

---

## Architecture Overview

```text
SILICON/
├── index.html                      # Document shell and font stylesheets
├── package.json                    # Scripts, React 19 / Three / GSAP / Vite dependencies
├── tsconfig.json                   # Strict TypeScript compiler configuration
├── vite.config.ts                  # Strict port binding (5173 dev, 4173 preview)
├── public/media/                   # Web-optimized video, photography, fallback plates, and GLB assets
│   ├── hero-silicon-temp.*         # Procedural opening hero backdrop placeholder
│   ├── ch01/                       # Chapter 01 archival and modern video clips + WebP posters
│   ├── ch02/                       # Chapter 02 hardware/campus/silicon-die WebP plates
│   ├── ch03/                       # Chapter 03 NVIDIA & ATI/AMD Radeon generation plates
│   └── ch04/                       # Optimized RTX 4090 & PCB GLB assets + static fallback plates
├── media-sources/                  # Untouched master GLB archives (Git-ignored, local archival)
├── documentation/                  # Governance (00), Product (01), Design (02), Editorial (03), Architecture (04), Research
└── src/
    ├── app/App.tsx                 # Route switch between main documentary and isolated prototypes
    ├── components/                 # Shared transitions, custom dot cursor, video backdrop wrapper
    ├── data/                       # Typed chapter datasets & temporary asset register
    ├── hooks/                      # Opening asset readiness hook
    ├── motion/                     # Shared GSAP & ScrollTrigger setup
    ├── styles/                     # Design tokens and global darkroom base rules
    ├── types/                      # Shared TypeScript interfaces
    └── features/
        ├── opening/                # SceneLoading, SceneHero, Chapter 01 horizontal montage & media dialog
        ├── chapterTwo/             # Dual archival opening, lineage switch, chronological spreads & dossier
        ├── chapterThreeDualCircular/ # Dual independent rotating GPU timeline & mobile adaptive cards
        ├── chapterFourPrototype/   # RTX 4090 / PCB WebGL stage, BVH occlusion, & SiliconPipeline3D
        ├── chapterFive/            # Preserved Prototype 05A components, SVG fallbacks & S5 sources dialog
        ├── chapterFive3D/          # Production Chapter 05B stage, Worlds 01–04, Finale, annotations & compass
        └── navigation/             # Hash/query/sessionStorage chapter & world progression controller
```

### Key Architectural Patterns

- **Lazy Route-Level Chunking for Heavy 3D:** Chapter 04 and Chapter 05 are dynamically imported (`React.lazy`) so Opening and Chapters 01–03 incur zero Three.js/R3F startup payload until reached or idle-prewarmed.
- **Explicit GPU Lifecycle Ownership:** Three.js geometries, materials, textures, and procedural environments (`StudioDarkroomEnvironment`, `ChapterFiveDarkroomEnvironment`) are explicitly tracked and disposed on unmount via `disposeObject3D` and `disposeResourceLists`.
- **Single-Controller Timeline Ownership:** Chapter scroll choreography binds ScrollTrigger pins sequentially cleanly inside `useGSAP` contexts, suppressing programmatic scroll feedback loops via `isProgrammaticScrollRef`.

---

## Performance Engineering

- **Mesh & Texture Optimization (Offline Pipeline):**
  - **GeForce RTX 4090 GLB:** Reduced from **83.12 MiB → 3.85 MiB** (`-95.37%`) and decoded texture memory estimate from **1,109.33 MiB → 105.33 MiB** (`-90.50%`) using `EXT_texture_webp` and `EXT_meshopt_compression` while preserving all 195,309 triangles and animated fans.
  - **Representative GPU PCB GLB:** Reduced from **184.95 MiB → 2.23 MiB** (`-98.80%`), triangle count from **5,860,546 → 242,846** (`-95.86%`), and draw calls from **2,979 → 23** via material-grouped geometry merging and micro-SMD instanced-equivalent bounding prisms.
- **World 01 Draw-Call Consolidation:** Static architectural surfaces in Chapter 05 World 01 (`World01AiVault`) were consolidated into batched `InstancedMesh` groups, reducing draw calls from **145 → 23** (`-84.1%`, preserving `11,272` triangles) *as measured at `1920 × 1080` under headless Chromium (`SwiftShader`); exact frame times remain hardware- and driver-dependent and are not guaranteed across all low-end GPUs*.
- **Adaptive Three-Tier Quality Profile (`qualityTier.ts`):** Deterministically assigns `high`, `balanced`, or `low` profiles across DPR caps, particle densities, annotation projection cadence, and optional runtime downgrade hysteresis without visual thrashing.
- **Power-Aware Frameloop Management:** Chapter 05 drops to `frameloop="demand"` once World 05 (Finale) settles cleanly and switches to `frameloop="never"` when offscreen (`IntersectionObserver`), suspended, or background-tabbed.
- **Zero-WebGL Fallback Tiers:** Mobile viewports (`< 768px`) and `prefers-reduced-motion: reduce` render crisp interactive SVG visualizations and accessible glossaries instead of initializing WebGL contexts.

---

## Getting Started

### Prerequisites

- **Node.js:** `24.x` (`>= 24.0.0 < 25.0.0`)
- **npm:** `11.x` (`>= 11.0.0`)

### Installation & Local Execution

```bash
git clone https://github.com/BOSU2905/SILICON.git
cd SILICON
npm install
```

Start the local development server on `http://localhost:5173/SILICON/` (strict port, configured with `base: '/SILICON/'` for GitHub Pages parity):

```bash
npm run dev
```

Verify strict TypeScript compilation and build the production bundle:

```bash
npm run typecheck
npm run build
```

Serve the built production bundle locally on `http://localhost:4173/SILICON/` (strict port):

```bash
npm run preview
```

---

## Development & Prototype Routes

Because Vite configures `base: '/SILICON/'`, every route resolves under `/SILICON/`:

| URL | Purpose |
| --- | --- |
| `/SILICON/` | Complete five-chapter SILICON interactive documentary |
| `/SILICON/#chapter-04-threshold` | Direct entry to Chapter 04 hardware exploration |
| `/SILICON/?world=ai-acceleration#chapter-05-next-frontier` | Direct entry to Chapter 05 World 01 (`ai-acceleration`, `neural-rendering`, `generative-ai`, `real-time-simulation`, `finale`) |
| `/SILICON/?prototype=04ab` (or `#prototype-04ab`) | Isolated Chapter 04 Prototype 04AB hardware showcase stage |
| `/SILICON/?prototype=05a` (or `#prototype-05a`) | Preserved Prototype 05A hybrid layout (`chapterFive/`) |
| `/SILICON/?prototype=05b` (or `#prototype-05b`) | Isolated Chapter 05B Spatial Computational Worlds stage (supports `&world=...`) |
| `/SILICON/?fallback=1` | Forces static reference / SVG fallback mode across 3D chapters |
| `/SILICON/?scene=01` .. `04` | Inspects opening loader/hero reveal stages directly |

---

## Asset Attribution & Licensing

SILICON is a **non-commercial digital documentary**. Attribution records, source URLs, modification summaries, and redistribution conditions are maintained in [`documentation/research/ASSET_ATTRIBUTION_REGISTRY.md`](./documentation/research/ASSET_ATTRIBUTION_REGISTRY.md).

### Chapter 04 — Third-Party 3D Models

- **NVIDIA GeForce RTX 4090 Founders Edition:** Model *"GeForce RTX 4090 Founders Edition"* by **exéla** (Alexander Ershov) — Sketchfab, licensed under **CC BY-NC 4.0** (modified derivative: role-sized WebP textures + Meshopt compression). Non-commercial use only; third-party NVIDIA / GeForce trademarks remain property of their respective owners.
- **Representative GPU PCB Specimen:** Derived from *"PCB NVIDIA RTX 4090 Graphic Card"* by **damongraphics** — Sketchfab, licensed under **CC BY 4.0** (modified derivative: geometry consolidation, micro-SMD simplification, WebP textures, and Meshopt compression). Presented strictly as an educational representative graphics card PCB architecture specimen.

### Chapter 01–03 Media Credits Summary

- **Video Excerpts (Chapter 01):**
  - *On Guard! The Story of SAGE* (`ca. 1956`) — IBM Corp. / Prelinger Archives (**Public Domain**).
  - *Elephants Dream* (`2006`) — © copyright 2006, Blender Foundation / Netherlands Media Art Institute (`www.elephantsdream.org`) (**CC BY 2.5**).
  - *Tears of Steel* (`2012`) — (CC) Blender Foundation / `mango.blender.org` (**CC BY 3.0**).
  - *ELDEN RING — Free Colosseum Update Trailer* (`2022`) — Bandai Namco Entertainment America (**CC BY 3.0**).
  - NASA Atmospheric Aerosol Simulation (`2017`), NASA Ames Artemis CFD Visualization (`2021`), NASA Ames Modular Supercomputing (`2019`), and NASA Goddard Fermi Pulsar (`2018`) — Courtesy of NASA (**US Government Public Domain**).
- **Historical & Modern Photography (Chapters 02 & 03):** Wikimedia Commons & Openverse contributors including Hyins (**Public Domain**), Fritzchens Fritz (**CC0 1.0**), Raysonho (**CC0 1.0**), Coolcaesar (**CC BY-SA 4.0**), Xsecret (**CC BY-SA 4.0**), Gona.eu (**CC BY-SA 2.5**), RobChafer (**CC BY-SA 3.0**), Kaptainvet (**CC BY-SA 4.0**), ITEagle Europe / Sebastiaan Broekhoven (**CC BY-SA 4.0**), Sgroey (**CC BY-SA 4.0**), TorQue Astur (**CC BY-SA 4.0**), Aunva6 (**CC BY-SA 3.0**), Verte95 (**CC BY-SA 4.0**), Vitaly Zdanevich (**CC BY-SA 4.0**), Chaddy (**CC BY-SA 4.0**), ZMASLO (**CC BY 3.0**), Solomon203 (**CC BY-SA 4.0** — temporary ASUS ROG Strix RTX 3080 fallback), and *The Master Shake Signal* (**CC BY-NC-SA 2.0** — GeForce GTX 680, Non-Commercial).
- **Opening Hero Loop & Typography:** Opening wafer lithography backdrop (`public/media/hero-silicon-temp.*`) is a local procedural temporary placeholder pending cleared archival footage; web typography uses `Space Grotesk`, `Manrope`, and `Oswald` under the SIL Open Font License via Google Fonts.
- **Chapter 05 Primary Technical Archive (`S5-01`–`S5-23`):** Cited in-app inside the Chapter 05 Finale **Sources & Archive** dialog (`ChapterFiveSourcesDialog`).

---

## Project Status

- **Current Milestone:** Core five-chapter interactive digital documentary complete in local Vite build (`Opening`, `Chapters 01–05`, isolated `04ab` / `05a` / `05b` routes, SVG fallbacks, and refresh/URL state restoration).
- **Scope Notice:** Built as an educational, non-commercial portfolio experience; commercial redistribution of `-NC` licensed 3D/photo assets is prohibited without separate rights clearance.

---

## Author / Credits

- **Creative Direction, Product Concept & Repository Ownership:** SILICON Project (`BOSU2905/SILICON`).
- **3D Hardware & Historical Media Creators:** Credited above and itemized in [`documentation/research/ASSET_ATTRIBUTION_REGISTRY.md`](./documentation/research/ASSET_ATTRIBUTION_REGISTRY.md).

---

## Deployment (GitHub Pages)

- **Target Public URL:** `https://BOSU2905.github.io/SILICON/`
- **Vite Base Path:** `base: '/SILICON/'` configured in [`vite.config.ts`](./vite.config.ts) with runtime asset and app links resolved cleanly through `import.meta.env.BASE_URL`.
- **Workflow Configuration:** [`deploy.yml`](./.github/workflows/deploy.yml) deploys automatically on pushes to `main` (and manually via `workflow_dispatch`) on Ubuntu using Node.js 24, `npm ci`, `npm run typecheck`, `npm run build`, `actions/configure-pages@v5`, `actions/upload-pages-artifact@v3`, and `actions/deploy-pages@v4`.
- **Current Release Status:**
  - **Deployment Prepared:** Completed in local repository (`vite.config.ts`, `BASE_URL` routing/media resolution, and `.github/workflows/deploy.yml`).
  - **Deployment Workflow Executed:** Pending (requires repository owner commit/push to `main` and GitHub Pages `GitHub Actions` source activation).
  - **Website Successfully Published:** Not yet live (public URL not active until the first GitHub Actions Pages run succeeds).
- **One-Time GitHub Repository Setup (Owner Action Required):**
  1. Open `BOSU2905/SILICON` → **Settings → Pages**.
  2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
  3. After authorizing commit and push to `main` (or clicking **Run workflow** in the **Actions** tab under **Deploy SILICON to GitHub Pages**), monitor the run until `https://BOSU2905.github.io/SILICON/` publishes.
