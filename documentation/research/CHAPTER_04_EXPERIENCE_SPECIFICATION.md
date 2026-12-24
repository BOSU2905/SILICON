# SILICON — Chapter 04 Experience Specification: *The Architecture*

- **Status:** `PROPOSED`
- **Version:** `0.1`
- **Date:** `2026-12-24`
- **Layer / Scope:** Pre-implementation Experience Specification (`documentation/research/`) for **Chapter 04 — *The Architecture*** and **Prototype 04AB** (`Awaiting Creative Director Review`).
- **Governance Anchors:** [MASTER_PROJECT_INSTRUCTION.md](../00-governance/MASTER_PROJECT_INSTRUCTION.md), [ANTI_SLOP_RULES.md](../00-governance/ANTI_SLOP_RULES.md), [PRD.md](../01-product/PRD.md) (`PRD-CH04-001`, `PRD-FUNC-003/005/006`, `PRD-PERF-001..005`, `PRD-TECH-001..005`, `AC-002`, `AC-004`, `AC-009`, `AC-010`, `OD-001`, `OD-009`, `OD-010`, `OD-011`), [DESIGN_SYSTEM.md](../02-design/DESIGN_SYSTEM.md), [EXPERIENCE_SPECIFICATION.md](../02-design/EXPERIENCE_SPECIFICATION.md), [EDITORIAL_FRAMEWORK.md](../03-editorial/EDITORIAL_FRAMEWORK.md), [CHAPTER_CONTENT_FRAMEWORK.md](../03-editorial/CHAPTER_CONTENT_FRAMEWORK.md), [HISTORICAL_SOURCE_POLICY.md](../03-editorial/HISTORICAL_SOURCE_POLICY.md), [TECHNICAL_ARCHITECTURE.md](../04-architecture/TECHNICAL_ARCHITECTURE.md), and [ENVIRONMENT_STRATEGY.md](../04-architecture/ENVIRONMENT_STRATEGY.md).
- **Companion Chapter 04 Research:** [CHAPTER_04_3D_ASSET_RESEARCH.md](./CHAPTER_04_3D_ASSET_RESEARCH.md) and [CHAPTER_04_3D_TECHNICAL_FEASIBILITY.md](./CHAPTER_04_3D_TECHNICAL_FEASIBILITY.md).

> **Decision Classification Legend:**
> - **`[APPROVED EXISTING]`** — Locked by approved SILICON governance or Creative Director decisions for Chapter 04 (`Hybrid Exploration`, `Hybrid Composition`, `Prototype 04AB`, `Primary 3D Object: NVIDIA GeForce RTX 4090`, `Prototype 04A`, `Prototype 04B`).
> - **`[PROPOSED DESIGN]`** — Spatial staging, choreography sequencing, hotspot affordances, and progressive disclosure rules proposed for Prototype 04AB validation.
> - **`[OPEN CD DECISION]`** — Creative, editorial-depth, or licensing trade-offs requiring Creative Director resolution (`OD-001`, `OD-011`).
> - **`[TECH RECOMMENDATION]`** — Engineering contracts grounded in `TECHNICAL_ARCHITECTURE.md` and `CHAPTER_04_3D_TECHNICAL_FEASIBILITY.md`.

---

## 1. Creative Intent & Approved Direction

- **`[APPROVED EXISTING]` Documentary Objective (`PRD-CH04-001`):** Chapter 04 — *The Architecture* pauses historical chronology after Chapter 03 (*The Evolution*) to open the engineering question: **how does a modern GPU actually convert physical silicon, cooling, power, and memory into massively parallel visual and mathematical computation?** In alignment with SILICON's core principle (*"Products are milestones. Technology is the story."*), Chapter 04 uses one modern flagship artifact not as an e-commerce showcase or benchmark comparison, but as a tangible gateway into hardware architecture.
- **`[APPROVED EXISTING]` Creative Director Decisions for Chapter 04:**
  - **Experience Model:** **Hybrid Exploration** (combining structured scroll-driven documentary pacing with deliberate user-triggered free inspection).
  - **Composition:** **Hybrid** (combining a persistent interactive 3D hardware stage for physical anatomy with restrained darkroom 2D editorial & SVG architectural schematics for internal computational behavior).
  - **Primary Prototype:** **Prototype `04AB`** unifying:
    - **Prototype `04A`:** **Interactive 3D Object** (orbit rotation, bounded zoom, close-up inspection, and hardware callout hotspots).
    - **Prototype `04B`:** **Scroll-Driven Camera Choreography** (narrative beat-synchronized camera viewpoints moving smoothly forward and backward with vertical scroll).
  - **Primary 3D Subject:** **NVIDIA GeForce RTX 4090** (specifically prioritizing Founders Edition geometry as a clean, iconic modern reference object; see [CHAPTER_04_3D_ASSET_RESEARCH.md](./CHAPTER_04_3D_ASSET_RESEARCH.md) for current `CC BY-NC 4.0` licensing condition).
- **`[APPROVED EXISTING]` Anti AI-Slop & Visual Identity Constraint ([ANTI_SLOP_RULES.md](../00-governance/ANTI_SLOP_RULES.md)):** Preserve SILICON's Dark Cinematic & Minimal Editorial monochrome grammar (`#050507`–`#16161B` obsidian/charcoal surfaces, `Space Grotesk` display, `Manrope` body, `Oswald` condensed micro-metadata, `>= 30%` negative space). Zero neon cyan/magenta wireframe HUDs, zero glowing particle rings around the GPU, zero fake FPS telemetry counters, zero spinning ambient idle turntables, and zero RGB "gamer PC" lighting.

---

## 2. Narrative Sequence (*Physical Foundation -> Computational Architecture*)

In keeping with [CHAPTER_CONTENT_FRAMEWORK.md](../03-editorial/CHAPTER_CONTENT_FRAMEWORK.md) §4, Chapter 04 unfolds across a disciplined physical-to-conceptual progression:

```mermaid
flowchart LR
  CH3["Chapter 03: THE EVOLUTION"] -->|"Existing ChapterTransition"| INTRO["CHAPTER 04: THE ARCHITECTURE"]
  INTRO --> ACT1["Act 1 — Physical Foundation (3D Hybrid Stage: 04B Guided / 04A Free Inspect)"]
  ACT1 -->|"Camera Hand-Off + Scroll Release"| ACT2["Act 2 — Computational Architecture (Hybrid 2D SVG Schematics & Editorial Spreads)"]
  ACT2 --> CH5["Future Bridge -> Chapter 05: THE NEXT FRONTIER"]
```

1. **`[PROPOSED DESIGN]` Chapter Entry Threshold:** Entered manually from Chapter 03 via the existing shared chapter transition system (`CHAPTER 04` / `THE ARCHITECTURE` on dark monochrome canvas — zero unsolicited intermediate wizard screens).
2. **`[PROPOSED DESIGN]` Act 1 — Physical Foundation (RTX 4090 Interactive Stage):**
   - **Station 01 — Overall Architectural Form (`Establishing 3/4`):** Why modern compute density forced massive triple-slot industrial cooling volumes compared to early single-chip accelerators.
   - **Station 02 — Thermal Dissipation & Axial Flow-Through (`Fan / Fin Close-Up`):** How multi-hundred-watt sustained compute workloads require dual-axial pass-through airflow across dense aluminum fin arrays rather than closed plastic shrouds.
   - **Station 03 — Host Interface & Display Output (`PCIe & I/O Bracket`):** How PCIe high-speed serial lanes feed geometry/compute buffers from CPU memory and scan out high-bandwidth frames.
   - **Station 04 — Power Envelope & Structural Rigidity (`Backplate & Power Delivery`):** Why board stiffness, copper/aluminum heat spreaders, and consolidated high-wattage power rails stabilize modern Ada-era clock densities.
   - **`[APPROVED EXISTING]` External Geometry Honesty Rule (`PRD-CONTENT-002`, `PRD-FUNC-006`):** Candidate downloadable 3D RTX 4090 assets are **external assembled enclosures**. They must explain *external physical subsystems* honestly (`shroud, axial fans, fin stack, I/O bracket, PCIe connector, backplate`) and **must NEVER pretend or falsely imply that orbiting an external shroud reveals authentic internal `AD102` silicon die circuitry**.
3. **`[PROPOSED DESIGN]` Act 2 — Internal Computational Architecture (`Technical Interpretation` via 2D Schematics):**
   - Once Act 1 completes its scroll choreography and smoothly unpins/releases the viewport, Act 2 transitions cleanly into SILICON's asymmetric darkroom editorial format covering the remaining [CHAPTER_CONTENT_FRAMEWORK.md](../03-editorial/CHAPTER_CONTENT_FRAMEWORK.md) progression:
     1. **Parallel Processing Paradigm** *(throughput-oriented parallel array trade-offs vs latency-oriented CPU execution; explicitly noting execution-unit counts and scheduling differ across vendors/generations)*.
     2. **Shader Architecture** *(fixed-function rigidity -> programmable vertex/fragment/compute stages)*.
     3. **Memory Architecture & VRAM** *(wide buses, L1/L2 cache hierarchy, high-bandwidth VRAM feeding compute starvation avoidance)*.
     4. **The Rendering Pipeline** *(Geometry -> Vertex -> Rasterization -> Fragment/Compute Shading -> Framebuffer)*.
     5. **Ray Tracing Acceleration** *(BVH traversal/intersection hardware co-processing paired with hybrid rasterization)*.
   - Every schematic uses restrained inline vector SVG diagrams paired with `Oswald` micro-labels and carries explicit `Technical Interpretation` classification per [EDITORIAL_FRAMEWORK.md](../03-editorial/EDITORIAL_FRAMEWORK.md) §5 (`Research Required` for final technical prose verification under `OD-011`).

---

## 3. Hybrid Composition & Responsive Spatial Grammar

- **`[APPROVED EXISTING]` Viewport Reference (`ENVIRONMENT_STRATEGY.md` v1.1):** Primary composition designed for **`1920 × 1080`** (16:9 Full HD), scaling cleanly without fixed-pixel breakage across **`1440 × 900`**, **`1366 × 768`**, Tablet **`768 × 1024`**, and Mobile **`375 × 812`**.
- **`[PROPOSED DESIGN]` Desktop Composition (`>= 1024px`) — Asymmetric Split Hybrid Stage:**
  - **Left Editorial Column (`~38%–42%` width, safe padding clearing top/left SILICON chrome):** Hosts the active architectural chapter marker, current Act 1 engineering narrative beat (`Space Grotesk` headline + `Manrope` concise explanation), hotspot selector index, and mode switch cue (`FREE INSPECT` vs `GUIDED TOUR`).
  - **Right 3D Viewport Stage (`~58%–62%` width, sticky/pinned `100dvh` height during Act 1):** Clean matte obsidian darkroom backdrop blending seamlessly with `--bg-void` / `--bg-obsidian` so the canvas has zero boxy "embed card" borders or bevels.
  - **Act 2 Vertical Editorial Flow:** Following Act 1 scroll release, Act 2 alternates full-bleed monochrome editorial text and clean `SVG` schematic plates across generous vertical spacing (`>= 30%` negative space).
- **`[PROPOSED DESIGN]` Tablet & Mobile Composition (`< 1024px`):**
  - Upper bounded 3D inspection frame (`~46dvh–52dvh` sticky header or static interactive frame) paired below with vertically scrolling editorial beats and large tap-friendly camera preset pills (`PRD-FUNC-005`) — eliminating horizontal overflow (`scrollWidth <= clientWidth`) and thumb scroll trapping.

---

## 4. Guided Exploration (`Prototype 04B`)

- **`[APPROVED EXISTING]` Core Behavior (`04B`):** By default, Chapter 04 Act 1 operates in **`Guided Exploration`** mode coupled to vertical document scrolling.
- **`[PROPOSED DESIGN]` Behavioral Contract:**
  1. Entering Act 1 cleanly activates the pinned desktop hybrid stage (`start: 'top top'`); there is **zero blank scroll buffer gap** before the GPU object appears.
  2. Scrolling down progresses monotonically through Stations `01 -> 04`, smoothly interpolating the 3D camera position, look-at target, and active hotspot indicator while advancing the adjacent editorial beat.
  3. Scrolling upward smoothly reverses camera choreography and restores prior editorial beats; scrolling above the top boundary returns seamlessly to the Chapter 03 / Chapter 04 threshold without trapping scroll (`AC-003`).
  4. Scrolling past Station `04` cleanly unpins/releases the stage into Act 2 architectural schematics and vertical page flow (`PRD-FUNC-002`).
  5. While `Guided` mode owns the camera, direct canvas orbit dragging stays disabled (or prompts explicit entry into `FREE INSPECT` if clicked) so GSAP ScrollTrigger retains exclusive single-controller authority (`PRD-TECH-002`).

---

## 5. Free Exploration (`Prototype 04A`)

- **`[APPROVED EXISTING]` Core Behavior (`04A` + `PRD-FUNC-003`, `AC-004`):** Visitors may break out of the linear scroll narrative at any Act 1 station to freely rotate, zoom, and inspect the GPU hardware object.
- **`[PROPOSED DESIGN]` Behavioral Contract:**
  1. **Explicit Activation Triggers:** Clicking `FREE INSPECT`, clicking directly on a 3D hardware hotspot pin, or pressing `Enter` on an inspect control switches mode to **`Free Exploration`**.
  2. **Camera Ownership Transfer:** The moment `Free Exploration` engages, ScrollTrigger pauses camera property updates (`Single-Controller` handoff), enabling damped `OrbitControls` around the normalized GPU bounding center.
  3. **Bounded Ergonomic Controls (`AC-004`, `PRD-FUNC-002`):**
     - Pointer drag rotates freely around the object with subtle physical damping.
     - Scroll wheel **must NOT silently hijack normal page scrolling** across the page: when inside `FREE INSPECT` on desktop, zoom operates via explicit `+` / `-` zoom controls, pinch gesture, or bounded pointer-over-canvas wheel zoom only while `FREE INSPECT` is explicitly active (with visible `EXIT INSPECT (ESC)` always accessible). Exact wheel vs button zoom tuning remains testable in Prototype `04AB`.
  4. **Explicit Recovery Controls (`AC-004`):** Persistent minimal action bar exposes:
     - `RESET VIEW` (returns camera cleanly to default framing of current station),
     - Discrete hotspot pills (`01`..`04`), and
     - `RETURN TO GUIDED TOUR` / `Escape` key (tweens camera smoothly back to the current scroll station and restores ScrollTrigger ownership).

---

## 6. 3D Object Interaction & Darkroom Staging

- **`[PROPOSED DESIGN]` Orbit & Close-Up Envelope:**
  - **Normalization:** Center the loaded model via bounding-box centering around `(0, 0, 0)` scaled proportionally to fit viewport reference at `Establishing 3/4`.
  - **Zoom Clamp:** Set `minDistance` safely outside the cooling shroud bounding radius (preventing camera clipping inside triangles during close-up fan/fin/PCIe inspection) and `maxDistance` so the card never shrinks into a tiny speck.
  - **Rotation Limits:** Permit full `360°` azimuth (`2π`) inspection of front, backplate, PCIe edge, and power connector sides; clamp polar angle mildly if underside/bracket angles risk disorientation or enable full tumble tested in Prototype `04AB`.
  - **Pan Restriction:** `enablePan={false}` by default so dragging never loses the GPU off-screen.
- **`[PROPOSED DESIGN]` Neutral Monochrome Darkroom Lighting:**
  - Crisp overhead/side softbox-style directional key light, subtle cool-neutral rim highlight catching brushed aluminum fin stacks and metallic X-frame bevels, plus clean generated environment reflection map (`PMREM`) — **strictly zero colorful RGB studio tinting or bloom glow**.

---

## 7. Camera Choreography Architecture (`Prototype 04B`)

Five ordered camera keyframes span Act 1 vertical scroll progress (`0.00 -> 1.00`):

| Keyframe Window (`Scroll Progress`) | Station Title | Target Spatial Framing | Exposed Engineering Story *(No Marketing Spec Copy)* |
| --- | --- | --- | --- |
| `0.00 – 0.20` | `01 · ARCHITECTURAL ENVELOPE` | Wide oblique 3/4 view showing full card volume and frame proportions | How thermal budgets and interconnect density reshaped the expansion card |
| `0.20 – 0.45` | `02 · FLOW-THROUGH COOLING` | Tight angled close-up across axial fan blades and exposed heatsink fin channels | Solving hundreds of watts of localized die heat via pass-through airflow |
| `0.45 – 0.70` | `03 · HOST BUS & DISPLAY I/O` | Low grazing close-up emphasizing gold-plated PCIe interface fingers and multi-port I/O bracket | High-throughput serialized host data transfer and raster/frame scan-out |
| `0.70 – 0.90` | `04 · POWER RAIL & STRUCTURAL FRAME` | Top/rear-edge perspective highlighting structural backplate and centralized 16-pin power input zone | Structural rigidity and consolidated power delivery under transient load spikes |
| `0.90 – 1.00` | `05 · TRANSITION TO COMPUTE` | Gentle pull-back settling card toward silhouette edge prior to unpinning into Act 2 schematics | Stepping from external physical mechanics into parallel execution inside silicon |

*(Exact 3D vectors `position` and `target` depend on final GLB dimensions and must be calibrated during Prototype `04AB` after GLB bounding-box normalization.)*

---

## 8. Hotspot Behavior

- **`[PROPOSED DESIGN]` Spatial Precision & Aesthetic Restraint:**
  - Display `4` restrained hardware pins (`01`..`04`) anchored in **normalized model-space coordinates** (not fragile named sub-meshes that may not exist on combined exports).
  - Visual marker: thin `1px` monochrome circular ring + condensed `Oswald` two-digit index (`01`..`04`); expands cleanly only on hover, focus, or active selection (`<= 32px` footprint when idle so pins never obscure the shroud).
  - Occlusion awareness: fade markers smoothly (`opacity: 0.2` or hidden via occlusion check) when rotating around to the opposite side of the card so pins never appear floating nonsensically through solid metal.
- **`[PROPOSED DESIGN]` Interaction & Keyboard Synchronization:**
  - Clicking a pin (or activating its matching DOM button in the left editorial index) triggers a smooth GSAP camera glide (`~0.8s–1.1s`, bypassed instantaneously under `prefers-reduced-motion: reduce`) to the optimal close-up framing, enters `Free Exploration` pause so the visitor can inspect surrounding geometry, and reveals a concise architectural callout card explaining *the hardware problem this physical feature solves*.

---

## 9. Prototype `04AB` Scope Boundary

| Strictly In Scope for Prototype `04AB` | Strictly Out of Scope for Prototype `04AB` |
| --- | --- |
| Lazy-loaded RTX 4090 interactive 3D stage (`Prototype 04A`: damped orbit, bounded zoom, reset, `Escape` exit) | Authoring final historical copy across all 6 Chapter 04 subsections |
| Scroll-driven 5-station camera choreography (`Prototype 04B`: forward/reverse scrub + clean unpin) | Runtime multi-GPU brand switcher UI (NVIDIA vs AMD gallery inside Chapter 04) |
| Seamless Single-Controller handoff (`Guided ↔ Free` + `4` synchronized 3D/DOM hotspots) | Fabricated exploded internal `AD102` die/PCB cutaways |
| Mandatory `prefers-reduced-motion` static preset parity & 2D high-res fallback on no-WebGL | Persistent background WebGL running outside Chapter 04 |
| Production build & memory disposal verification (`3` open/close cycles = zero leaks) | Installing unapproved extra animation/post-processing frameworks or Chapter 05 implementation |

---

## 10. Technical Architecture Alignment

Aligned strictly with [TECHNICAL_ARCHITECTURE.md](../04-architecture/TECHNICAL_ARCHITECTURE.md) §2, §5, §6 and [CHAPTER_04_3D_TECHNICAL_FEASIBILITY.md](./CHAPTER_04_3D_TECHNICAL_FEASIBILITY.md):
- **Isolated Lazy Chunk:** Dynamic `React.lazy()` split keeps `three`, `@react-three/fiber@9` (required for workspace React `19.3.1`), and `@react-three/drei` completely out of Opening and Chapters 01–03 initial bundles.
- **Demand Rendering (`<Canvas frameloop="demand">`):** Halts idle 3D render loops when static, calling `invalidate()` strictly on scroll scrub, orbit input, hotspot glide, or resize.
- **Single-Controller Rule (`PRD-TECH-002`):** Only one engine mutates camera transforms per active mode (`GSAP` during `Guided` / transitions; `OrbitControls` during `Free`).
- **Explicit Memory Disposal:** Manual recursive disposal of GLTF `<primitive>` geometries, materials, and textures on unmount, plus `useGLTF.clear()` and renderer `dispose()`.
- **Pre-Install Gate (`PRD-TECH-004`):** Three.js / R3F / Drei installation remains unauthorized until Creative Director approves Prototype `04AB` start and resolves the RTX 4090 asset license choice.

---

## 11. Performance Requirements (`OD-010` Honest Boundary)

Because Prototype `04AB` is not yet built, **zero runtime metrics exist today (`UNTESTED`)**. Following SILICON's governance rule against inventing verified specs ahead of measurement:
- **`[APPROVED EXISTING]` Architectural Mandates (`TECHNICAL_ARCHITECTURE.md` §6 & §8):**
  - Zero global continuous WebGL canvases outside Chapter 04.
  - Mandatory GLB compression (`Draco` or `Meshopt`) and VRAM-bounded texture downscaling/compression (`WebP` / `KTX2`), targeting **`<= 2K` maps** instead of raw `4K` source PNG sets.
  - On-demand canvas execution (`frameloop="demand"`) and verified `geometries === 0, textures === 0` disposal on chapter unmount/fallback.
- **`[ESTIMATE — UNTESTED TARGET FOR PROTOTYPE 04AB]`:** Initial optimized WebGL asset payload target `<= 8–12 MB` (GLB + compressed textures), frame pacing stable near `60 FPS` on desktop reference hardware and responsive under Chrome DevTools `4x` CPU throttling (`ENVIRONMENT_STRATEGY.md` §6) during `vite preview` validation. Actual `LCP`, `INP`, `CLS`, heap usage, and chunk sizes will be measured only on Prototype `04AB`'s production build before locking `OD-010`.

---

## 12. Accessibility & Fallback Behavior (`PRD-PERF-001/002/005`, `AC-010`)

1. **`prefers-reduced-motion: reduce` Parity (`AC-010`):**
   - Disables continuous scroll-driven camera scrubbing and smooth animated camera glides.
   - Replaces scrubbing with clean **discrete camera preset controls** (`01`..`04` station buttons) jumping cleanly (`duration: 0` / instant frame update + `invalidate()`) to high-clarity static 3D or 2D viewpoints; free manual drag/keyboard inspection remains usable without sudden inertia.
2. **Full Keyboard Operation (`PRD-PERF-002`):**
   - Semantic chapter `<section>`, landmark headings (`h2`–`h3`), visible `:focus-visible` outlines (`DESIGN_SYSTEM.md`), keyboard-accessible hotspot/station list (`Tab` + `Enter`/`Space`), camera preset buttons, `+`/`-` zoom controls, `Reset View`, and `Escape` exit from `Free Exploration` restoring focus logically (`AC-004`).
3. **Mandatory 2D Hardware & Schematic Fallback (`PRD-PERF-005`, `PRD-FUNC-006`):**
   - Wrapped cleanly inside a WebGL availability check (`detectWebGL()`), `webglcontextlost` recovery handler, and isolated React `ErrorBoundary`.
   - When WebGL is unsupported or GLB loading fails, Chapter 04 Act 1 renders curated high-resolution darkroom photography + synchronized numbered SVG hardware callout overlays without crashing Act 2 schematics or trapping vertical scroll.

---

## 13. Acceptance Criteria for Prototype `04AB`

| ID | Criterion | Verification Method |
| --- | --- | --- |
| `C4-AC-01` | Chapter 04 Act 1 loads RTX 4090 (or CD-approved fallback) cleanly in lazy chunk without impacting Opening/Ch01–03 initial JS load | Vite build chunk check + Playwright cold load trace on `preview` |
| `C4-AC-02` | Scrolling down in `Guided` mode drives 5 camera stations smoothly and unpins cleanly into Act 2; reverse scroll reverses cleanly (`AC-003`) | Playwright scroll + WebGL camera coordinate audit |
| `C4-AC-03` | `Free Exploration` enables bounded rotation/zoom/hotspots without hijacking general page scroll; `Reset` and `Escape`/`Return` restore guided ownership cleanly (`AC-004`, `AC-009`) | Interactive Playwright pointer + keyboard test |
| `C4-AC-04` | Enabling `prefers-reduced-motion: reduce` disables scrubbing/inertia glides while keeping all 4 hardware stations and Act 2 schematics keyboard-accessible (`AC-010`) | Playwright `emulateMedia({ reducedMotion: 'reduce' })` |
| `C4-AC-05` | Disabling WebGL or failing GLB load activates clean darkroom 2D image + callout fallback without uncaught console/page errors (`PRD-PERF-005`) | Simulated WebGL unavailability & error boundary check |
| `C4-AC-06` | `Anti AI-Slop` check confirms monochrome darkroom lighting, `>= 30%` negative space, zero neon HUD overlays, and explicit attribution notice (`AC-002`, `AC-007`) | Visual screenshot inspection (`1920×1080`, `1440×900`, `768×1024`) |
| `C4-AC-07` | Unmounting Chapter 04 disposes `<primitive>` geometries, materials, and textures back to baseline | `renderer.info.memory` inspection across 3 mount/unmount cycles |

---

## 14. Known Risks & Open Decisions

| ID / Topic | Status | Risk / Unresolved Question | Resolution Path |
| --- | --- | --- | --- |
| **RTX 4090 License Blocker (`OD-011`)** | `OPEN CD DECISION` | Best Founders Edition candidate (`exéla`, `d417c0b4c3bd475eb9669afcd14a2601`) is **`CC BY-NC 4.0` (NonCommercial Only)**. Commercial distribution requires written creator permission or selecting a commercial-permitted fallback (`fluidvoxel` RTX 3090 `CC BY 4.0` or lower-detail `CC BY 4.0` AIB/untextured 4090). | Creative Director decision before Prototype `04AB` asset download ([CHAPTER_04_3D_ASSET_RESEARCH.md](./CHAPTER_04_3D_ASSET_RESEARCH.md) §6). |
| **Trademark Clearance (`NVIDIA` / `GeForce RTX`)** | `OPEN CD DECISION` | Even under `CC BY 4.0`, creator CC licenses do not license third-party corporate trademarks on physical card decals. | Editorial legal/trademark posture check alongside `HISTORICAL_SOURCE_POLICY.md`. |
| **Single-Mesh vs Multi-Part GLB Structure** | `UNVERIFIED` | Exact sub-mesh hierarchy inside Sketchfab downloads is unknown before authenticated download; combined meshes prohibit exploded animations. | Run `gltf-transform inspect` immediately after asset approval before finalizing hotspot UX. |
| **Target Audience Technical Depth (`OD-001`)** | `OPEN CD DECISION` | Calibration of Act 2 shader/VRAM/BVH wording depth across general curious readers vs technical practitioners. | Creative Director editorial sign-off during Chapter 04 copy phase (post-`04AB`). |
| **Dependency Approval (`OD-009` / `PRD-TECH-004`)** | `OPEN GATE` | `three`, `@types/three`, `@react-three/fiber@^9`, `@react-three/drei` are uninstalled; installation requires explicit authorization. | Authorized only when Prototype `04AB` begins. |
