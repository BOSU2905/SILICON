# SILICON — Chapter 05 3D Experience and Technical Blueprint: *Four Independent Computational Worlds*

- **Status:** `PROPOSED`
- **Version:** `0.1`
- **Date:** `2026-12-25`
- **Layer / Scope:** Pre-implementation 3D Experience & Technical Architecture Blueprint (`documentation/research/`) for **Chapter 05 — *The Next Frontier*** (**Option B — Four Independent Computational Worlds**, **Prototype 05B**).
- **Authorization Notice:** Documentation and architectural planning only. Prototype 05A (`src/features/chapterFive/`) remains preserved untouched as the functional baseline; zero application code or `package.json` modifications are authorized in Task 63.
- **Companion Specification:** [CHAPTER_05_CREATIVE_DIRECTION_AND_EXPERIENCE_DESIGN.md](./CHAPTER_05_CREATIVE_DIRECTION_AND_EXPERIENCE_DESIGN.md) (`v0.3`).
- **Primary Research & Spatial Reference:** [CHAPTER_05_RESEARCH_AND_NARRATIVE_SPECIFICATION.md](./CHAPTER_05_RESEARCH_AND_NARRATIVE_SPECIFICATION.md) (`S5-01`–`S5-23` preserved intact) and [CHAPTER_02_REFERENCE_STUDY_AND_EXPERIENCE_CONCEPTS.md](./CHAPTER_02_REFERENCE_STUDY_AND_EXPERIENCE_CONCEPTS.md) (`andreysol.in` spatial analysis).
- **Architecture & Policy Anchors:** [TECHNICAL_ARCHITECTURE.md](../04-architecture/TECHNICAL_ARCHITECTURE.md) v1.0, [ENVIRONMENT_STRATEGY.md](../04-architecture/ENVIRONMENT_STRATEGY.md) v1.2, [CHAPTER_04_3D_TECHNICAL_FEASIBILITY.md](./CHAPTER_04_3D_TECHNICAL_FEASIBILITY.md), [PRD.md](../01-product/PRD.md), [DESIGN_SYSTEM.md](../02-design/DESIGN_SYSTEM.md) v1.0, [EXPERIENCE_SPECIFICATION.md](../02-design/EXPERIENCE_SPECIFICATION.md) v1.0, [ANTI_SLOP_RULES.md](../00-governance/ANTI_SLOP_RULES.md) v1.0, and [HISTORICAL_SOURCE_POLICY.md](../03-editorial/HISTORICAL_SOURCE_POLICY.md) (`PROPOSED v0.2`).

> **Strict Classification Discipline:**
> - **`[APPROVED CREATIVE DIRECTION]`** — Selected directly by the Creative Director (*Option B Four Independent Computational Worlds*, four world topics, four simplified probes, Chapter 04 minimal exit trigger, *"Products are milestones. Technology is the story."*, `SOURCES & ARCHIVE` dialog, Dark Cinematic + Scientific Visualization identity).
> - **`[PROPOSED DESIGN]`** — Spatial layouts, camera poses, 3D geometries, particle behaviors, transition choreographies, and navigation details proposed for review.
> - **`[TECH RECOMMENDATION]`** — Three.js / React Three Fiber engineering architecture, memory/lifecycle control, and progressive fallbacks within installed packages.
> - **`[OPEN CD DECISION]`** — Explicit creative and UX trade-offs listed in Section 14 (`CD-05B-01`–`CD-05B-08`) awaiting Creative Director approval.

---

## 1. Overall Experience Concept

### 1.1 From Editorial Scroll Stage to Four Spatial Chambers (`[APPROVED CREATIVE DIRECTION]`)

Chapter 05 (*The Next Frontier*) concludes SILICON by stepping visitors sequentially or directly into **four self-contained 3D computational worlds** followed by a spatial **Finale**, rather than presenting a conventional scrolling page paired with a 2D particle strip:

1. **World 01 — AI Acceleration:** *The Systolic Tensor Vault*
2. **World 02 — Neural Rendering:** *The Reconstruction Chamber*
3. **World 03 — Generative AI:** *The Latent Diffusion Volume*
4. **World 04 — Real-Time Simulation:** *The Continuum Field Chamber*
5. **Finale — Convergent Horizon:** *Return to the Opening Computational Motif*

### 1.2 Spatial Storytelling Translation From `andreysol.in` (`[PROPOSED DESIGN]`)

Grounded in our Task 29 empirical browser audit ([CHAPTER_02_REFERENCE_STUDY_AND_EXPERIENCE_CONCEPTS.md](./CHAPTER_02_REFERENCE_STUDY_AND_EXPERIENCE_CONCEPTS.md)), Prototype 05B adapts five verified spatial principles from `andreysol.in` while stripping away Solin's personal aesthetic and aggressive scroll mechanics:

| Observed `andreysol.in` Principle (Task 29) | Adopted / Adapted in SILICON Chapter 05 | Explicitly Rejected |
| --- | --- | --- |
| Full-viewport (`100dvh`) WebGL stage where central 3D diorama holds primary visual dominance | **Adopt:** Central 3D computational installation fills ~55%–65% focal stage inside quiet matte darkspace | Copying personal point-cloud portrait or extruded agency billboards |
| Three-zone peripheral restraint (`<= 360px` outer copy, large negative center gap) | **Adopt:** Peripheral upper-left world thesis + lower-left single probe + subtle lower-right caption | Multi-paragraph walls or conventional scrolling sidebars |
| Persistent bottom spatial stop bar with animated position dot + `Next ->` cue | **Adopt & Adapt:** Minimal bottom **Spatial World Compass** + directional `← PREV / NEXT →` cues | Unrequested magnetic auto-scroll snap hijacking trackpad inertia (`PRD-FUNC-002`) |
| Progressive disclosure sheet keeping dense text off main 3D canvas | **Adopt:** Deep primary references (`S5-01`–`S5-23`) placed inside Finale's accessible `<dialog>` | Inline card grids or floating SaaS drawers during 3D viewing |
| Contrast polarity swaps per room + orange highlight strokes | **Reject Luminance Flashes:** Preserve SILICON's Dark Cinematic obsidian base across all four worlds | Blinding off-white room flashes or off-palette orange glow |

```mermaid
flowchart LR
  CH4["Chapter 04: The Architecture (3D RTX 4090 / PCB)"] -->|"Click CHAPTER 05 -> (Suspend Ch04 WebGL)"| TR0["ChapterTransition (ch05) + Aperture Push-In"]
  TR0 --> W1["World 01: AI Acceleration (Tensor Vault)"]
  W1 <-->|"Matrix Dissolve <-> Ray Scatter"| W2["World 02: Neural Rendering (Reconstruction Chamber)"]
  W2 <-->|"Geo Disintegration <-> Latent Dispersion"| W3["World 03: Generative AI (Latent Volume)"]
  W3 <-->|"Spacetime Slice Traversal <-> Boundary Cube Lock"| W4["World 04: Real-Time Simulation (Continuum Chamber)"]
  W4 <-->|"Flow Deceleration <-> Horizon Convergence"| FIN["Finale: Opening Dot Echo + Thesis + Sources"]
  COMPASS["Bottom Spatial World Compass (01 - 02 - 03 - 04 - FINALE)"] -.->|"Direct Non-Linear World Switch"| W1
  COMPASS -.-> W2
  COMPASS -.-> W3
  COMPASS -.-> W4
  COMPASS -.-> FIN
```

---

## 2. Four World Design Specifications

All four worlds preserve Task 60's verified multi-vendor grounding (`S5-01`–`S5-23`), historical Theme 04 calibration, and epistemic distinctions (`Established Capability`, `Active Research`, `Emerging Possibility`).

### 2.1 World 01 — AI Acceleration (*The Systolic Tensor Vault*)

- **Core Concept (`[APPROVED CREATIVE DIRECTION]`):** Massive parallel processing across matrix tiles and the memory-locality trade-off between external HBM bandwidth and fast on-chip SRAM (`S5-01`–`S5-07`, including FlashAttention IO-awareness).
- **Environment:** Deep obsidian space (`#060609`) bounded subtly by ultra-faint Cartesian vault ticks (`rgba(229,231,235,0.12)`). Two broad outer horizontal HBM transport planes frame the upper and lower envelope.
- **Central 3D Installation:** A `2×2×2` suspended spatial array of **eight isometric matrix tensor modules**, each populated with crisp grid sub-units interconnected internally by fine cache links and externally tethered to the upper/lower HBM feed planes.
- **Continuous Loop:** Synchronized wavefront luminance sweeps systematically across inner tensor units while carrier particles stream upward/downward along HBM risers and through on-chip array pathways.
- **Scientific Accuracy Constraint:** Toggling `SRAM TILED` clearly intensifies internal block circulation and reduces outer-conduit traffic frequency, while keeping reduced outer HBM feeder pulses visibly active so visitors **never falsely infer SRAM eliminates external memory traffic**.

### 2.2 World 02 — Neural Rendering (*The Reconstruction Chamber*)

- **Core Concept (`[APPROVED CREATIVE DIRECTION]`):** Sparse physical sample acquisition reconstructed in real time through trained representations (`DLSS 3.5 Ray Reconstruction`, `AMD FSR 4`, `Intel XeSS`, `NeRF`, `3D Gaussian Splatting`, `S5-07`–`S5-13`).
- **Environment:** Matte darkroom optical floor etched with a faint concentric radial reference grid, pierced softly from upper-right angles by thin incoming sparse ray segments.
- **Central 3D Installation:** A floating **asymmetric multi-faceted architectural monolith** split dynamically by a vertical mobile laser-thin clipping/evaluation plane (`x = splitCoord`).
- **Continuous Loop:** Grazing incoming ray lines strike sparse scattered sample points on the `RAW` half of the monolith with restrained stochastic jitter, while the `RECONSTRUCTED` half stabilizes crisp faceted surfaces accompanied by softly glowing-free anisotropic elliptical splat sprites clinging closely to surface normals.
- **Scientific Accuracy Constraint:** Editorial framing explicitly pairs ML denoising/upscaling (`DLSS` / `FSR 4` / `XeSS`) and radiance-field splatting (`3DGS`) as distinct neural rendering strategies rather than implying one monolithic graphics pipeline.

### 2.3 World 03 — Generative AI (*The Latent Diffusion Volume*)

- **Core Concept (`[APPROVED CREATIVE DIRECTION]`):** Iterative latent denoising and transformer compute scaling (`DDPM`, `Latent Diffusion`, `Chinchilla`, `DiT`, `S5-14`–`S5-18`), contrasted with spatial-temporal compute expansion in video models (`spacetime patches`).
- **Environment:** Boundless obsidian volume free of enclosing walls, accented delicately along the background depth axis by **three translucent hairline Z-depth slice frames (`T0`, `T1`, `T2`)** arranged in stepped perspective behind the main cloud.
- **Central 3D Installation:** A suspended **3D latent swarm** coalescing between isotropic spherical Gaussian scatter (`t = 1.0`) and crystalline layered polyhedral structure (`t = 0.0`) inside the front latent plane.
- **Continuous Loop (`Default State`):** By default, a slow automated sinusoidal/piecewise denoising cycle (`t: 1.0 → 0.0 → hold → 1.0` over ~`11s`) plays smoothly in 3D depth with subtle rotational drift so visitors observe order emerging directly from entropy even before touching controls. Receding temporal wireframe planes remain stationary explanatory markers of spacetime patch dimensionality.
- **Scientific Accuracy Constraint:** Copy notes candidly that current spacetime video transformers still break conservation and collision physics (`S5-18`). Spacetime frames remain strictly non-interactive explanatory context.

### 2.4 World 04 — Real-Time Simulation (*The Continuum Field Chamber*)

- **Core Concept (`[APPROVED CREATIVE DIRECTION]`):** GPU-accelerated scientific physics (which entered CUDA/OpenCL/HIP ecosystems early before modern generative AI) uniting numerical simulation (`ORNL Frontier`, `LLNL El Capitan`, `OpenMM 8`, `S5-21`, `S5-22`) with neural weather emulators (`FourCastNet`, `CorrDiff`, `S5-19`, `S5-20`) and OpenUSD scene standards (`S5-23`).
- **Environment:** A calibrated **3D rectilinear bounding domain cube** etched with subtle `0.25°` coarse macro lattice planes intersecting empty space.
- **Central 3D Installation:** Thousands of advected directional particles and faint trailing ribbons sweeping across coupled 3D curl-noise attractors, visibly deflecting cleanly along the bounding planes and orbiting coherent atmospheric/molecular vortices. A centered nested sub-cube activates under `LOCAL DOWNSCALE`.
- **Continuous Loop:** Smooth curl vector fields advance indefinitely over `dt` (clamped cleanly), preserving continuous differential motion and clear spatial turbulence cues.
- **Scientific Accuracy Constraint:** Lower-right caption and crisp copy explicitly identify the visualization as an artistic **`Technical Interpretation`** illustrating multi-scale acceleration rather than a genuine Navier-Stokes or molecular force solver.

---

## 3. Spatial Composition and Camera Direction (`[PROPOSED DESIGN]`)

### 3.1 `1920 × 1080` Peripheral Composition Envelope

All four worlds adhere to an invariant framing geometry preventing text from competing with central 3D installations (`>= 30%` negative space preserved cleanly around active objects):

- **Upper-Left Editorial Lockup (`top: clamp(3.5rem, 6.5vh, 5rem)`, `left: clamp(2rem, 4.2vw, 4.5rem)`, `max-width: min(28vw, 24rem)`):** `Oswald` world tag (`05 · WORLD 01`), `Space Grotesk` headline (`clamp(1.6rem, 2.5vw, 2.75rem)`), 2–3 line `Manrope` thesis, and compressed 3-item `Established / Active / Emerging` epistemic strip over an edge-free subtle dark radial readability vignette.
- **Central Focal Canvas (`100vw × 100dvh` WebGL stage):** Central installation projected subtly right-of-center (`world center shifted +0.35..+0.55 units X` on widescreen desktops so upper-left text clears the silhouette cleanly without dead balance).
- **Lower-Left Probe Dock (`bottom: clamp(5.5rem, 11vh, 7.2rem)`, `left: clamp(2rem, 4.2vw, 4.5rem)`, `max-width: min(28vw, 24rem)`):** Single simplified primary interaction widget (`GLOBAL STREAM ↔ SRAM TILED`, scrubber, etc.).
- **Lower-Right Telemetry & Step Controls (`bottom: clamp(5.5rem, 11vh, 7.2rem)`, `right: clamp(2rem, 4.2vw, 4.5rem)`):** Concise `← PREV` / `NEXT →` directional triggers stacked cleanly above the `TECHNICAL INTERPRETATION` caption.
- **Bottom Center Edge:** Compact **Spatial World Compass** (`bottom: clamp(1rem, 2.2vh, 1.5rem)`, clearing `top: 0` global `ScrollProgressLine`).

### 3.2 Per-World Camera Choreography & Rig Table (`Single-Controller Proxy`)

| World | Initial Pose `[x, y, z]` | Target `[tx, ty, tz]` | `fov` | Idle Ambient Drift | Interaction Camera Response |
| --- | --- | --- | --- | --- | --- |
| **World 01 — AI Vault** | `[2.8, 1.9, 5.2]` | `[-0.35, 0.0, 0.0]` *(centers vault slightly right)* | `38°` | Gentle slow arc (`±3°` azimuth wave, `±0.12` vertical breath) | `SRAM TILED` pulls smoothly `~10%` closer (`z: 5.2 -> 4.65`) onto central cache tile |
| **World 02 — Neural Chamber** | `[2.1, 1.25, 4.8]` | `[-0.30, 0.15, 0.0]` | `36°` | Calm grazing orbit (`±4°` around monolith) | Split plane scrub moves independently in object space; subtle optional camera pitch tilt (`±1.5°`) |
| **World 03 — Generative Volume** | `[0.4, 0.35, 5.6]` | `[-0.35, 0.05, -0.4]` *(looks diagonally across T0–T2 slices)* | `40°` | Ultra-slow drift (`±2.5°`) highlighting 3D depth of slices | No forced jump on scrub; smooth stillness focus on active layer |
| **World 04 — Continuum Chamber** | `[3.1, 2.2, 5.1]` | `[-0.30, -0.05, 0.0]` | `38°` | Steady orbital poise (`±3.5°`) | `LOCAL DOWNSCALE` gently pushes camera `~14%` inward toward nested vortex sub-cube |
| **Finale — Horizon** | `[0.0, 0.65, 6.2]` | `[0.0, -0.25, 0.0]` | `35°` | Settles quickly -> **Zero continuous drift (`frameloop="demand"`)** | Static contemplative frame |

*Optional Pointer Parallax Boundary:* Mouse movement applies **at most `±0.18` unit offset** scaled smoothly via exponential damp inside `useFrame`, automatically zeroed during world transitions and disabled under `prefers-reduced-motion` (`PRD-TECH-002`).

---

## 4. Particle and Geometry Behavior (`[PROPOSED DESIGN]` + `[TECH RECOMMENDATION]`)

All 3D visuals rely on procedural Three.js geometry and custom monochrome GLSL shaders (zero external `.glb` downloads required for Chapter 05), keeping initial asset payloads minimal and texture allocations near zero.

> **Budget Calibration Notice:** Particle/instance counts below are **unmeasured provisional prototype starting budgets** designed conservatively for WebGL 2 laptops — **not** guaranteed performance promises (`UNTESTED` pending Prototype 05B profiling).

| World | Primary Geometry & Shaders | Particle / Instance Pattern | Provisional Scale *(Desktop / Mobile Cap)* | Compute Ownership (`CPU vs GPU Shader`) |
| --- | --- | --- | --- | --- |
| **World 01 — AI** | `InstancedMesh` cubes/tiles (`8` tile blocks × sub-nodes) + `LineSegments` container/HBM rails + `Points` packet stream | Instanced matrix pulsing + linear packet trajectories along axis rails | `~512` instanced compute sub-blocks + `~900` stream points / `~256 + 450` compact | **Vertex Shader** drives matrix wave luminance; **zero per-frame React state** |
| **World 02 — Neural** | Faceted procedural monolith `BufferGeometry` + `Points` (custom GLSL soft-disk Gaussian shader with `x > splitX` branch) + `LineSegments` floor grid & ray vectors | Left of split X: sparse flickering raw ray points (`~25%` mask); right: dense aligned surface splats + wireframe-to-shaded transition | `~1,800` monolith points + `~48` ray lines / `~800 + 24` compact | **Fragment/Vertex Shader uniform `uSplitX`** switches left/right states directly on GPU |
| **World 03 — Generative** | Custom GLSL morphing `Points` blending random `aNoisePos` ↔ coherent `aStructPos` (`uDenoiseT`), plus `3` nested `LineSegments` temporal frame rects | Spherical Gaussian dispersion collapsing along radial attractors into sharp stratified forms | `~2,400` latent particles / `~1,000` compact | **Vertex Shader mix(`aNoisePos`, `aStructPos`, `uDenoiseT`)** executes 100% on GPU per vertex |
| **World 04 — Simulation** | `LineSegments` boundary cube + macro grid (`GLOBAL`) / inner sub-cube (`LOCAL`) + `Points` / short ribbon `BufferGeometry` trajectories | Continuous 3D curl-advection trajectories confined within `[-2..+2]` domain bounds, accelerated in nested downscale zone | `~1,400` advection particles + trajectory tails / `~600` compact | **Compact TypedArray `Float32Array` loop** inside `useFrame` updating `BufferAttribute.needsUpdate = true` cleanly (`clamped dt <= 0.033`) |
| **Finale — Horizon** | Single sparse monochrome `Points` surface (`HorizonBand`) | Soft exponential settling onto Opening-echo calm planar ripple, then halts | `~600` points / `~300` compact | GPU settle uniform → switches to static `frameloop="demand"` |

---

## 5. Primary Interaction per World (`[APPROVED CREATIVE DIRECTION]` Probes)

| World | Control Spec (`UI Primitive`) | Shader / Scene Effect | Essential vs Optional | Keyboard & Touch Mechanics |
| --- | --- | --- | --- | --- |
| **01. AI Acceleration** | Segmented Toggle (`GLOBAL STREAM` / `SRAM TILED`) | Interpolates shader `uLocality` (`0 -> 1`): accelerates internal block compute wave speed, dims outer HBM conduit density *(without removing external traffic)*, eases camera `+10%` closer | **Optional** | `<button aria-pressed>`; `Tab`, `Enter`/`Space`; `>= 44×44px` hit box |
| **02. Neural Rendering** | Range Slider (`RAW RAYS` ↔ `RECONSTRUCTED`) | Updates `uSplitX` (`-1.8..+1.8`) across the 3D monolith and hairline divider curtain in real time | **Optional** | Native `<input type="range">` (`ArrowLeft`/`ArrowRight`, `aria-valuetext`); smooth touch slide without capturing outer scroll |
| **03. Generative AI** | Range Slider (`t = 1.0 NOISE` ↔ `t = 0.0 STRUCTURED`) + subtle conditional `RESUME LOOP` button when paused | Pauses automatic denoising loop cleanly and writes `uDenoiseT` directly on drag/scrub | **Optional** (continuous loop plays automatically until touched) | Native `<input type="range">` (`ArrowLeft`/`ArrowRight`, `aria-valuetext`); `Tab` to `RESUME LOOP` |
| **04. Real-Time Simulation** | Segmented Toggle (`GLOBAL GRID` / `LOCAL DOWNSCALE`) + ambient pointer raycast/plane hover | Activates nested illuminated sub-cube with finer localized vortex frequency and pushes camera inward `~14%`; optional pointer hover gently nudges local particles without adding a required control | **Optional** | `<button aria-pressed>`; `Tab`, `Enter`/`Space`; on touch tap inside stage injects gentle momentary pulse |

---

## 6. Entry and Exit Transitions (`[PROPOSED DESIGN]`)

Every world transition pairs a distinct camera path with matching 3D geometry transformation across both **forward** (`01 → 02 → 03 → 04 → Finale`) and **backward** (`Finale → 04 → 03 → 02 → 01`) navigation, as well as **direct jumps** via the bottom Spatial Compass:

| Boundary Pair | Forward Transition (`Next`) | Backward Transition (`Prev`) | Target Lifecycle |
| --- | --- | --- | --- |
| **Ch 04 ↔ World 01** | `ChapterTransition` (`ch05`) covers screen while Ch 04 suspends WebGL → curtain parts into **Aperture Push-In** gliding into Tensor Vault (`~1.2s`) | Camera pulls backward out of Vault into `ChapterTransition` (`ch05`) → suspends Ch 05 WebGL and restores Ch 04 scene (`~1.1s`) | Strictly 1 WebGL context active across Chapters 04 and 05 |
| **World 01 ↔ World 02** | **Matrix Dissolve → Radial Ray Scatter:** Vault conduits dim, tensor cubes break into outward ray vectors as camera orbits `45°` laterally into Neural Chamber (`~0.95s`) | Optical grid retracts into radial vectors pulling inward cleanly to lock back onto systolic tensor tiles (`~0.95s`) | Outgoing World 01 disposes immediately on `onComplete` |
| **World 02 ↔ World 03** | **Geometric Disintegration → Volumetric Dispersion:** Monolith facets shatter into suspended latent points rushing toward the Z-camera as optical floor fades (`~0.95s`) | Latent Gaussian scatter sweeps back along camera Z axis snapping crisply onto monolith normals (`~0.95s`) | Outgoing World 02 disposes immediately on `onComplete` |
| **World 03 ↔ World 04** | **Spacetime Slice Traversal → Boundary Cube Lock:** Camera glides physically forward through T0–T2 wireframe frames as particles accelerate into bounded continuum cube (`~1.05s`) | Camera backs steadily out of bounding cube through spacetime frames while advection velocities freeze into latent clusters (`~1.05s`) | Outgoing World 03 disposes immediately on `onComplete` |
| **World 04 ↔ Finale** | **Continuum Deceleration → Horizon Convergence:** Advected streams damp smoothly downward, stretching onto SILICON Opening's tranquil horizontal horizon line (`~1.1s`) | Horizon points lift smoothly upward, igniting curl vectors back into Simulation bounding cube (`~1.0s`) | Finale switches renderer to static `frameloop="demand"` once settled |
| **Direct Jump (`World i → World j`)** | Runs current active world's **fast exit dissolve (`0.4s`)** into subtle obsidian breath (`0.1s`) → mounts target world `j` running its **clean entry materialize (`0.5s`)** without sliding through unvisited worlds in between | Identical deterministic dissolve → mount path | Zero intermediate multi-world concurrent simulation overhead |

```mermaid
stateDiagram-v2
  [*] --> Dormant: Chapter 05 Unmounted
  Dormant --> TransitionEntering: Ch04 Exit / Spatial Jump
  TransitionEntering --> ActiveLoop: Incoming Entrance Complete (Single World Mounted)
  ActiveLoop --> TransitionExiting: Prev / Next / Compass / Ch04 Return
  TransitionExiting --> Disposed: Recursive geometry/material/shader cleanup
  Disposed --> TransitionEntering: Target World Mounts
  ActiveLoop --> FinaleRest: Enter Finale -> Velocity < Epsilon -> frameloop="demand"
  Disposed --> Dormant: Chapter 05 Exit -> Unmount Ch05 WebGL
```

---

## 7. Navigation Behavior (`[PROPOSED DESIGN]`)

Adapted cleanly from `andreysol.in`'s discrete spatial orientation without its aggressive wheel magnetism (`PRD-FUNC-002`):

1. **Bottom Edge Spatial World Compass:** Single centered obsidian strip (`min-height: 44px`, `bottom: clamp(1rem, 2.2vh, 1.5rem)`) listing `01 AI`, `02 NEURAL`, `03 GENERATIVE`, `04 SIM`, `FINALE` connected by a continuous hairline progression track indicating exact world index. Always clickable and keyboard focusable (`Tab` + `Enter`/`Space`).
2. **Directional Edge Stepper (`← PREV` / `NEXT →`):** Unobtrusive lower-right step buttons stepping deterministically to adjacent worlds (`Opening/W1` shows `← CHAPTER 04` + `NEXT WORLD →`; `Finale` hides `NEXT` and centers `REVISIT WORLDS` / `RETURN TO OPENING ↑`).
3. **Scroll-Threshold Synchronization (`CD-05B-03` Open Evaluation):** Because Chapter 05 hosts four *independent* 3D chambers inside one fixed `100dvh` WebGL stage (rather than a long scrollable article), scrolling deliberately downward past an intentional momentum threshold (with cooldown debouncing so fast wheel ticks never skip 3 worlds at once) may optionally trigger `NEXT WORLD →`, while scrolling upward past threshold triggers `← PREV WORLD`. Crucial guardrails:
   - Never hijack horizontal wheel movement or prevent native scrolling if the visitor opens `SOURCES & ARCHIVE` dialog or uses `reduced-motion` static vertical layout (`Prototype 05A` vertical scroll behavior stays preserved under `reduced-motion`).
   - Users must never experience involuntary "snap-back fight" mid-transition.
4. **Top-Right Persistent Utility Return:** Compact `← CHAPTER 04` hairline anchor sits cleanly at top-right (respecting `top: 0` `ScrollProgressLine` clearance), giving immediate safe return to Chapter 04's physical hardware at any time.

---

## 8. Finale Design (`[APPROVED CREATIVE DIRECTION]` Closure)

- **Visual Motif Return:** Echoes SILICON's Opening Scene 04 (`ComputationalMatter`) horizontally in subtle perspective depth — calm sparse monochrome dots floating peacefully in obsidian silence (`HorizonBand`) before transitioning `<Canvas>` cleanly to `frameloop="demand"`.
- **Closing Typography & Thesis:** Centered-left clean hierarchy (`Space Grotesk` + `Manrope`) delivering three measured closing beats and ending verbatim on **"Products are milestones. Technology is the story."** — zero sci-fi predictions or generic slogans.
- **Restrained Finale Controls (`[APPROVED CREATIVE DIRECTION]`):**
  - `RETURN TO OPENING ↑` (returns cleanly to SILICON Hero / Ch 01)
  - `← CHAPTER 04` (returns to RTX 4090 / PCB showcase)
  - `SOURCES & ARCHIVE` (opens native accessible `<dialog>` containing Task 60's verified `S5-01`–`S5-23` bibliography)
  - Zero newsletter CTAs, zero external banners, zero automated redirect timers.

---

## 9. Technical Architecture Recommendation (`[TECH RECOMMENDATION]`)

### 9.1 Comparison of WebGL Lifecycle Options (`Zero New Dependencies`)

Currently installed packages verified in [package.json](../../package.json): `three@^0.188.0`, `@react-three/fiber@^9.8.2`, `@react-three/drei@^10.7.9`, `gsap@^3.15.1`, `@gsap/react@^2.1.2`, `react@^19.3.1`, `typescript@^7.0.2`.

| Architecture Criterion | **Option A: One Shared Ch 05 `<Canvas>` + Independently Mounted/Disposed World Components (`RECOMMENDED`)** | **Option B: Independent `<Canvas>` Renderers per World (`4 Separate WebGL Contexts`)** |
| --- | --- | --- |
| **GPU Memory Usage** | Single WebGL context allocation (~1 framebuffer + shared program cache); outgoing worlds free vertex/instance buffers immediately on exit. | Creating/destroying full `WebGLRenderer` framebuffers, extensions, and shaders on every world switch causes memory churn and GC stalls. |
| **WebGL Context Lifecycle** | **1 active context maximum** in Ch 05 (and **0 concurrent** with Ch 04 via existing `suspendWebGL`). Zero browser context-limit exhaustion. | Rapid switching (`01 → 02 → 03 → 04`) risks hitting Chrome's WebGL context limits or triggering transient black-flash creation frames. |
| **Scene Switching Speed** | Instantaneous shared framebuffer; swaps only lightweight procedural geometry (`< ~1s` smooth transition). | Re-initializes WebGL state machine, shadow/tone mapping, and shader compilation cold per navigation click. |
| **Particle Simulation Perf** | Runs strictly active world `useFrame` loop (`max 1 active`, brief `~0.9s` transition fade max); `frameloop="always"` while interactive worlds run, auto-dropped to `frameloop="demand"` in Finale / paused tabs. | Risk of leaked parallel `useFrame` loops if unmounted asynchronously during rapid transitions. |
| **Asset Lifecycle** | Pure procedural Three.js geometry + GLSL shaders (`0` `.glb` texture downloads needed); deterministic recursive `.dispose()` on world component unmount. | Repeated GL context teardown does not reliably release GPU driver memory instantly under rapid switching. |
| **React Lifecycle & Renders** | `<Canvas>` remains stable across world switches; `WorldSceneDirector` swaps `<WorldXX />` keyed cleanly inside `<Suspense>`; `useFrame` mutates Three refs directly (`0` React re-renders per frame). | Mounting/unmounting `<Canvas>` forces heavy React reconciliation across entire R3F reconciler roots on each transition. |
| **GSAP Camera Choreography** | One persistent **`WorldCameraRig`** owns `camera.position` & look-at target through GSAP timelines (`useGSAP` + `contextSafe`) cleanly (`PRD-TECH-002`) — uninterrupted smooth camera arcs *across* world boundaries! | Cross-world continuous camera sweeps (e.g., diving through World 03 spacetime frames into World 04 cube) become disconnected black cuts between separate renderers. |
| **Navigation & Scroll Sync** | Active world index (`0..4`) syncs identically across directional buttons, Spatial Compass, and optional threshold scroll without disturbing WebGL state. | Every navigation step triggers full canvas teardown/remount latency. |
| **Reduced-Motion Fallback** | Bypass `<Canvas>` cleanly when `prefers-reduced-motion: reduce` matches, rendering Prototype 05A's interactive SVG plates (`ChapterFiveStaticVisual`) directly. | Same fallback switch, but standard mode carries higher fragility. |
| **Mobile & Low-End GPU** | Clean DPR cap (`[1, 1.5]`), responsive geometry scale factor, and easy CSS/viewport fallback to interactive static SVG below `768px` (`CD-05B-05`). | High risk of WebGL context creation failure on constrained mobile browsers. |

**Recommendation (`[TECH RECOMMENDATION]`):** Adopt **Option A — One Shared Chapter 05 React Three Fiber `<Canvas>`** with independently mounted, self-disposing world components (`World01`–`World04` + `WorldFinale`), reusing SILICON's existing Three.js + R3F + GSAP dependencies.

### 9.2 Proposed Blueprint Directory Structure *(Planning Only — Not Created in Task 63)*

```text
src/features/chapterFive3D/ *(Future Prototype 05B isolation; Prototype 05A src/features/chapterFive/ kept untouched)*
├── ChapterFiveWorldsStage.tsx          # Top-level lazy orchestrator (fallback gating, rail, HUD, SourcesDialog)
├── ChapterFiveWorldsStage.module.css   # Peripheral spatial framing & WCAG AA readability vignettes
├── WorldCanvasHost.tsx                 # Single shared R3F <Canvas> + WebGL context loss + visibility pause
├── WorldCameraRig.tsx                  # Single-Controller GSAP camera proxy + optional bounded pointer parallax
├── WorldSceneDirector.tsx              # Manages active vs exiting world transitions + single-world exclusivity
├── WorldNavigationCompass.tsx          # Bottom Spatial World Compass + directional Prev/Next triggers
├── WorldSpatialOverlay.tsx             # Peripheral world copy, epistemic tags, and active single probe loader
├── worldDisposal.ts                    # Recursive geometry / material / shader / attribute cleanup helper
├── worldContentBridge.ts               # Re-exports verified copy, S5-01..S5-23 sources & epistemic metadata
└── worlds/
    ├── World01AiVault.tsx              # Instanced systolic tensor tiles + HBM/SRAM wave shaders
    ├── World02NeuralChamber.tsx        # Faceted monolith + split-curtain ray/splat custom shader
    ├── World03LatentVolume.tsx         # Dual-buffer morphing latent particle cloud + T0-T2 slice frames
    ├── World04SimulationCube.tsx       # Bounded 3D curl advection system + nested local downscale cube
    └── World05FinaleHorizon.tsx        # Calm monochrome Opening-echo dot horizon + auto-settle
```

*(Reuses existing [ChapterFiveInteractionControls.tsx](../../src/features/chapterFive/ChapterFiveInteractionControls.tsx), [ChapterFiveSourcesDialog.tsx](../../src/features/chapterFive/ChapterFiveSourcesDialog.tsx), and [ChapterFiveStaticVisual.tsx](../../src/features/chapterFive/ChapterFiveStaticVisual.tsx) without code duplication.)*

---

## 10. Performance and Resource Management (`[TECH RECOMMENDATION]`)

1. **App-Wide Single-WebGL Mutual Exclusion (`Ch 04 ↔ Ch 05`):**
   - Preserve Chapter 04's existing `suspendWebGL` mechanism in [OpeningExperience.tsx](../../src/features/opening/OpeningExperience.tsx) and [ChapterFourPrototypeFoundation.tsx](../../src/features/chapterFourPrototype/ChapterFourPrototypeFoundation.tsx).
   - Ensure Chapter 05 unmounts its `<Canvas>` (`suspendCh05WebGL = currentChapter !== 'ch05'`) whenever visitors return upstream to Chapter 04 or Opening, so **at most one `<Canvas>` WebGL context exists anywhere in SILICON**.
2. **Single-World Activity Cap & Strict Cleanup:** Never allow four active `useFrame` loops concurrently. Only the current world animates (`exiting` world briefly dissolves across `<= ~1.0s` while incoming transitions cleanly in, then immediately unmounts and executes recursive `worldDisposal.ts` calls freeing `BufferGeometry`, `ShaderMaterial`, and `InstancedMesh` matrices).
3. **Frameloop & Visibility Suspension:** Use `IntersectionObserver` around `#chapter-05-next-frontier` and `document.visibilitychange` to freeze rendering (`frameloop="never"` or early return / suspended R3F invalidate) whenever off-screen or tab-hidden; switch Finale automatically to `frameloop="demand"` once horizon damping finishes.
4. **Zero-Allocation Hot Paths & DPR Discipline:** Allocate all `Float32Array` particle state arrays and Three.js scratch `Vector3`/`Matrix4`/`Color` instances once on world mount; cap `dpr={[1, 1.5]}` to protect high-DPI laptops and mobile GPUs from excessive fragment shading overhead.
5. **Honest Baseline Statement (`OD-010`):** No FPS frame rates or GPU memory consumption figures are assumed or reported here; actual telemetry must be measured cleanly on Vite production `preview` during Prototype 05B verification.

---

## 11. Accessibility and Reduced-Motion Behavior (`[TECH RECOMMENDATION]` + `PRD-PERF-002`)

- **Reduced-Motion Full Parity (`prefers-reduced-motion: reduce` / `AC-010`):**
  - Bypasses WebGL continuous loops, animated camera fly-throughs, and automated denoising cycling completely (or presents clean static `frameloop="demand"` snapshots — **recommended default** reuses Prototype 05A's verified interactive inline SVG scientific plates `ChapterFiveStaticVisual` cleanly per selected world!).
  - Bottom Spatial World Compass switches immediately cleanly (`0ms` motion cut), keeping all 4 primary interactions (`GLOBAL STREAM/SRAM TILED`, `RAW RAYS/RECONSTRUCTED`, Denoise scrubber, `GLOBAL GRID/LOCAL DOWNSCALE`) 100% responsive.
- **Keyboard & Screen Reader Ergonomics:**
  - Strict semantic DOM landmarks: Spatial Compass (`nav`), `← PREV / NEXT →` buttons, active probe (`<button aria-pressed>` or `<input type="range">`), and Finale `SOURCES & ARCHIVE` native `<dialog>` (`showModal()`, `Escape` dismiss).
  - Active 3D `<canvas>` marked `aria-hidden="true"` paired cleanly with polite status announcements (`aria-live="polite"`) naming the entered world and concise accessible descriptions so vision-impaired visitors miss zero conceptual meaning.
- **WCAG 2.2 AA Contrast Over 3D Spaces:** Every peripheral editorial block rests over a soft obsidian gradient backplate (`rgba(9, 9, 11, 0.82)` dissolving smoothly outward with zero card borders) ensuring `>= 4.5:1` body contrast regardless of behind-scene particle density.
- **Graceful WebGL Failure Fallback (`PRD-PERF-005`):** Synchronous `detectWebGLSupport()` probe + `ErrorBoundary` + `webglcontextlost` guard automatically swaps seamlessly into Prototype 05A's clean static inline SVG exploration mode with zero blank screens.

---

## 12. Implementation Phases and Dependencies

### 12.1 Dependency Audit (`Zero New Packages Required`)

Verified against [package.json](../../package.json):
- `react@^19.3.1`, `react-dom@^19.3.1`, `typescript@^7.0.2`, `vite@^8.4.4`
- `gsap@^3.15.1`, `@gsap/react@^2.1.2`
- `three@^0.188.0`, `@react-three/fiber@^9.8.2`, `@react-three/drei@^10.7.9`
- **No additional npm dependencies** (no `d3`, no `postprocessing`, no custom physics engines, no external `.glb` model packs) are required for Phases 1–4.

### 12.2 Proposed Phased Rollout Roadmap

| Phase | Milestone Goal | Deliverable Scope | Gate / Verification |
| --- | --- | --- | --- |
| **Phase 1 (Task 64 Proposal)** | **Prototype 05B Core Stage + World 01 + Finale** | Build `WorldCanvasHost` (Option A shared renderer), `WorldCameraRig` (GSAP proxy), bottom `WorldNavigationCompass`, peripheral `WorldSpatialOverlay`, `worldDisposal.ts`, **World 01 (`AI Acceleration`)** full 3D installation + `SRAM TILED` probe, **Spatial Finale**, shared static fallback parity, `?prototype=05b` preview route, and mutual WebGL suspension verification with Ch 04 | Typecheck, build, WebGL disposal trace, Ch04 ↔ Ch05 isolation check, keyboard/a11y check |
| **Phase 2** | **Worlds 02–04 3D Installations** | Build `World02NeuralChamber` (`RAW/RECONSTRUCTED` shader split), `World03LatentVolume` (GPU morph + default denoising loop + scrubber + Z-slices), and `World04SimulationCube` (`GLOBAL/LOCAL` vortex downscale + ambient pointer response) | Probe responsiveness, zero multi-world loop leak, honest conceptual copy |
| **Phase 3** | **Bespoke Bidirectional Transitions & Navigation Polish** | Implement the 5 custom transitions (`Aperture Push-In`, `Matrix Dissolve ↔ Ray Scatter`, `Geo Disintegration ↔ Latent Dispersion`, `Spacetime Slice Traversal ↔ Cube Lock`, `Flow Decelerate ↔ Horizon`) in both forward, backward, and non-linear jump paths + full 5-viewport mobile polish | Bidirectional transition tests across all world pairs, zero scroll trapping, 5-viewport overflow check |
| **Phase 4** | **Creative Director Visual Review & Production Integration** | Visual/artistic tuning from CD feedback, measured WebGL profiling (`OD-010`), decision whether Option B replaces 05A on primary `/` flow, and final consolidation commit | Creative Director visual sign-off |

---

## 13. Open Technical Risks

1. **Shader Compilation First-Frame Hiccups:** Compiling custom GLSL particle/surface shaders on first world mount can introduce micro-stutters on lower-end GPUs. *Mitigation:* Keep shaders lean (2–3 concise vertex/fragment programs) and execute `gl.compile(scene, camera)` cleanly behind entrance curtains during transitions.
2. **Transition Overlap Memory Overhead:** Cross-dissolving between two complex worlds during the ~`1.0s` transition briefly doubles active geometry before the outgoing world unmounts cleanly. *Mitigation:* Cap combined particle budgets conservatively, run `worldDisposal.ts` synchronously inside `useEffect` unmount cleanup, and test memory count deltas (`gl.info.memory.geometries` / `.programs`).
3. **Scroll-vs-Step Navigation Ambiguity (`andreysol.in` Caution):** Using raw wheel scrolling to switch full 3D worlds risks accidental double-skips on inertial Apple/Windows trackpads unless properly debounced with generous lockouts (`PRD-FUNC-002`). *Mitigation:* Keep directional `← PREV / NEXT →` buttons and Bottom Spatial Compass authoritative and responsive even if scroll-threshold navigation stays disabled or conservative (`CD-05B-03`).
4. **Mobile Fragment Overdraw:** Additive/alpha transparent `THREE.Points` stacking across high-DPR phones can saturate mobile GPU fill-rate. *Mitigation:* Cap DPR (`[1, 1.5]`), reduce compact mobile particle budgets, or serve interactive SVG diagrams natively on `< 768px` (`CD-05B-05`).
5. **Ch 04 ↔ Ch 05 WebGL Handshake Under Rapid Clicks:** Rapidly toggling back and forth between Chapter 04 and Chapter 05 could overlap context teardown/creation if not serialized. *Mitigation:* Gate exit buttons during active `ChapterTransition` curtains (`inert` lock already proven in `OpeningExperience.tsx`).

---

## 14. Decisions Requiring Creative Director Approval (`CD-05B-01`–`CD-05B-08`)

**Already Approved Creative Direction (`Locked via Task 63`):** Option B (*Four Independent Computational Worlds*), Dark Cinematic + Scientific Visualization identity, spatialized editorial integration, continuous controlled active loops, simplified 4 single-probe interactions (`CD-05-05`), explicit Chapter 04 exit trigger (`CD-05-06`), and Finale with *"Products are milestones. Technology is the story."*, `RETURN TO OPENING`, `← CHAPTER 04`, and `SOURCES & ARCHIVE` (`CD-05-07`).

**Open Decisions Requiring Creative Director Sign-Off Prior to Task 64 Coding (`[OPEN CD DECISION]`):**

| Decision ID | Decision Topic | Recommended Proposal | Alternative Options | Status |
| --- | --- | --- | --- | --- |
| `CD-05B-01` | **3D WebGL Architecture (§9)** | **Option A:** One shared Chapter 05 `<Canvas>` mounting one active world at a time + strict recursive disposal | **Option B:** Independently managed `<Canvas>` renderers per world | `PENDING CD APPROVAL` |
| `CD-05B-02` | **5 Custom World Transitions (§6)** | Approve bespoke bidirectional transitions (`Aperture Push-In`, `Matrix ↔ Ray Scatter`, `Disintegration ↔ Latent`, `Slice Traversal ↔ Cube Lock`, `Flow Decel ↔ Horizon`) | Request adjusted choreography per world | `PENDING CD APPROVAL` |
| `CD-05B-03` | **Primary World Switching Input (§7)** | **Directional `← PREV / NEXT →` + Bottom Spatial Compass + gentle debounced scroll-threshold advance** (no wheel magnet hijack) | Pure click/keyboard compass & directional stepping without wheel-based world switching | `PENDING CD APPROVAL` |
| `CD-05B-04` | **Spatialized Editorial Framing Budget (§3)** | Compact upper-left corner lockup (`<= 28vw`), compact epistemic summary, lower-left single probe, preserving ~55%–65% open 3D installation stage | Slightly larger left reading panel or click-to-expand world note | `PENDING CD APPROVAL` |
| `CD-05B-05` | **Mobile `< 768px` Visualization Mode (§14)** | Serve interactive Prototype 05A inline SVG plates natively below `768px` (zero mobile WebGL fill-rate pressure; instant load) | Mount scaled lightweight 3D `<Canvas>` across mobile viewports as well | `PENDING CD APPROVAL` |
| `CD-05B-06` | **World 03 Post-Scrub Loop Behavior (§2.3 & §5)** | Keep `Generative AI` paused cleanly at visitor's scrubbed `t` value with an optional `RESUME LOOP` button until re-triggered | Automatically resume continuous denoising oscillation after ~4s inactivity | `PENDING CD APPROVAL` |
| `CD-05B-07` | **Prototype 05A Preservation Route (§9 & §12)** | Retain existing `?prototype=05a` untouched alongside new `?prototype=05b` for side-by-side Creative Director comparison | Route `/` or `?prototype=05b` switchover criteria defined immediately | `PENDING CD APPROVAL` |
| `CD-05B-08` | **Task 64 Implementation Phasing (§12)** | Execute **Phase 1 first** (`Stage + Camera Rig + Compass + World 01 + Finale + Ch04 WebGL suspension`) for early visual validation before `Worlds 02–04` | Implement all 4 worlds simultaneously in one single large pass | `PENDING CD APPROVAL` |
