# SILICON — Chapter 05 Creative Direction and Experience Design: *Four Independent Computational Worlds*

- **Status:** `PROPOSED` *(Option B Creative Direction Rework; Technical & New 3D Blueprint Proposals Awaiting Creative Director Review)*
- **Version:** `0.3`
- **Date:** `2026-12-25`
- **Layer / Scope:** Creative Direction and Experience Specification (`documentation/research/`) for **Chapter 05 — *The Next Frontier***.
- **Rework Notice & Baseline Traceability:** Supersedes `v0.1`/`v0.2` (2D editorial particle column, implemented as the existing **Prototype 05A** baseline in `src/features/chapterFive/`) with the Creative Director's approved **Option B — Four Independent Computational Worlds** spatial 3D direction. Prototype 05A remains preserved untouched as SILICON's functional baseline and reduced-motion/fallback reference.
- **Companion Technical Blueprint:** [CHAPTER_05_3D_EXPERIENCE_AND_TECHNICAL_BLUEPRINT.md](./CHAPTER_05_3D_EXPERIENCE_AND_TECHNICAL_BLUEPRINT.md) (`PROPOSED v0.1`).
- **Primary Research & Reference Anchors:** [CHAPTER_05_RESEARCH_AND_NARRATIVE_SPECIFICATION.md](./CHAPTER_05_RESEARCH_AND_NARRATIVE_SPECIFICATION.md) (`PROPOSED v0.1`, sources `S5-01`–`S5-23` preserved intact) and [CHAPTER_02_REFERENCE_STUDY_AND_EXPERIENCE_CONCEPTS.md](./CHAPTER_02_REFERENCE_STUDY_AND_EXPERIENCE_CONCEPTS.md) (`andreysol.in` empirical spatial audit).
- **Governance Anchors:** [MASTER_PROJECT_INSTRUCTION.md](../00-governance/MASTER_PROJECT_INSTRUCTION.md) v1.2, [ANTI_SLOP_RULES.md](../00-governance/ANTI_SLOP_RULES.md) v1.0, [PRD.md](../01-product/PRD.md) v1.0 (`PRD-CH05-001`, `PRD-CORE-001..004`, `PRD-CONTENT-001..005`, `PRD-FUNC-001..005`, `PRD-PERF-001..005`, `PRD-TECH-001..005`, `AC-009`, `AC-010`, `OD-001`, `OD-009`, `OD-010`, `OD-011`), [DESIGN_SYSTEM.md](../02-design/DESIGN_SYSTEM.md) v1.0, [EXPERIENCE_SPECIFICATION.md](../02-design/EXPERIENCE_SPECIFICATION.md) v1.0, [EDITORIAL_FRAMEWORK.md](../03-editorial/EDITORIAL_FRAMEWORK.md) v1.0, [CHAPTER_CONTENT_FRAMEWORK.md](../03-editorial/CHAPTER_CONTENT_FRAMEWORK.md) v1.0, [HISTORICAL_SOURCE_POLICY.md](../03-editorial/HISTORICAL_SOURCE_POLICY.md) (`PROPOSED v0.2`), [TECHNICAL_ARCHITECTURE.md](../04-architecture/TECHNICAL_ARCHITECTURE.md) v1.0, and [ENVIRONMENT_STRATEGY.md](../04-architecture/ENVIRONMENT_STRATEGY.md) v1.2.

> **Decision Classification Legend:**
> - **`[APPROVED CREATIVE DIRECTION]`** — Explicitly selected by the Creative Director (`Option B: Four Independent Computational Worlds`, `Cinematic` atmosphere, `Scientific Visualization` visual language, four simplified primary world interactions, Chapter 04 minimal exit control, Finale thesis *"Products are milestones. Technology is the story."*, and `SOURCES & ARCHIVE` dialog).
> - **`[PROPOSED DESIGN]`** — Spatial staging, peripheral typography placement, per-world 3D installations, custom transitions, and Spatial Compass navigation proposed for Creative Director validation.
> - **`[TECH RECOMMENDATION]`** — Three.js / React Three Fiber architecture comparison, WebGL mutual exclusion with Chapter 04, disposal strategy, and fallback logic.
> - **`[OPEN CD DECISION]`** — Specific creative/UX details recorded in Section 17 (`CD-05B-01`–`CD-05B-08`) awaiting explicit approval prior to coding Prototype 05B.
> - **Epistemic Labels (Task 60 Preserved):** `Established Capability`, `Active Research`, `Emerging Possibility`, plus explicit `Technical Interpretation` labeling on all 3D visual abstractions.

---

## 1. Executive Summary

Under **Option B (`[APPROVED CREATIVE DIRECTION]`)**, Chapter 05 (*The Next Frontier*) evolves from a 2D editorial showcase into an **immersive collection of four independent 3D computational worlds** culminating in a quiet spatial Finale. Rather than scrolling down a long editorial corridor next to a static background visual, visitors enter four distinct volumetric environments — **World 01: AI Acceleration**, **World 02: Neural Rendering**, **World 03: Generative AI**, and **World 04: Real-Time Simulation** — each centered on a bespoke 3D hardware-inspired installation operating in a controlled continuous loop.

Spatial storytelling principles adapted from `andreysol.in` ([CHAPTER_02_REFERENCE_STUDY_AND_EXPERIENCE_CONCEPTS.md](./CHAPTER_02_REFERENCE_STUDY_AND_EXPERIENCE_CONCEPTS.md)) guide spatial proportion, peripheral editorial economy, progressive disclosure, and direct spatial compass orientation, while preserving SILICON's Dark Cinematic obsidian identity and rejecting off-white room flashes, orange accents, or aggressive magnetic wheel hijacking. All verified Task 60 scientific facts, multi-vendor attribution (`NVIDIA`, `AMD`, `Intel`, academic papers, national exascale labs, `OpenUSD`), and four simplified single-probe interactions remain anchored without technical embellishment or unsupported future claims.

---

## 2. Approved Creative Direction

### 2.1 Locked Option B Core Decisions (`[APPROVED CREATIVE DIRECTION]`)

| Dimension | Creative Director Selection | Design Mandate |
| --- | --- | --- |
| **Structure** | **Option B — Four Independent Computational Worlds** | Four distinct self-contained 3D environments (plus spatial Finale), each with its own spatial environment, central 3D installation, camera choreography, particle behavior, and bespoke transitions. |
| **Atmosphere & Identity** | **Dark Cinematic + Minimal Editorial** | Obsidian/charcoal voids (`#050507`–`#16161B`), monochrome silver/white illumination, `Space Grotesk` / `Manrope` / `Oswald`, generous negative space; NVIDIA green and Radeon red excluded from global Chapter 05 chrome. |
| **Visual Language** | **Scientific Visualization** | Continuous GPU/particle and structural geometry systems communicating computational behavior directly (`Technical Interpretation`), never meaningless glowing particle decoration. |
| **Editorial Integration** | **Spatialized Framing (Anti-Column)** | Concise headlines, thesis statement, and epistemic summary integrated spatially near viewport corners rather than presented as a wide conventional editorial sidebar or SaaS cards. |
| **World Activity & Loops** | **Controlled Continuous Loops** | Computational activity loops continuously while a world is active (and `reduced-motion` is off), pairing effortless observation with one optional direct interaction per world. |

### 2.2 Strict Anti AI-Slop & Scientific Integrity Rules

- **No Generic Landing Patterns:** Reject generic futuristic HUD gauges, ungrounded hologram spin widgets, four equal feature cards, repeating fade transitions, and decorative particle "rain."
- **Honesty Boundaries Across Worlds:** Never suggest on-chip SRAM tiling eliminates external memory traffic (`World 01`); never imply one universal neural rendering pipeline (`World 02`); keep World 03's spacetime layer strictly explanatory (`World 03`); never pass conceptual particle advection off as physically accurate PDE solving (`World 04`).
- **No AI Imagery as Evidence:** Zero AI-generated images or portraits used as archival proof.

---

## 3. Experience Architecture

### 3.1 From Linear Corridor to Four Independent Chambers (`[PROPOSED DESIGN]`)

Chapter 05 mounts inside a full-viewport (`100dvh`) spatial stage (`#chapter-05-next-frontier`) entered cleanly from Chapter 04. Instead of stacking tall vertical text essays, each active world occupies the full viewport frame with asymmetric peripheral text:

```text
+----------------------------------------------------------------------------------------------------+
| [Global ScrollProgressLine · 2px · top: 0]                              [← CHAPTER 04 · EXIT CH05] |
|                                                                                                    |
|  WORLD 01 // AI ACCELERATION                                                                       |
|  MASSIVELY PARALLEL LEARNING                                                                       |
|  (Short spatialized thesis · <= 28% width · crisp readability scrim)                              |
|                                                                                                    |
|                                  +--------------------------------------+                          |
|                                  |                                      |                          |
|                                  |      CENTRAL 3D INSTALLATION         |                          |
|                                  |     (Primary Visual Protagonist)     |                          |
|                                  |    Continuous Controlled Loop +      |                          |
|                                  |    Contextual Depth Environment      |                          |
|                                  |                                      |                          |
|                                  +--------------------------------------+                          |
|                                                                                                    |
|  [ GLOBAL STREAM ]  [ SRAM TILED ]                                          [← PREV]    [NEXT →]   |
|  Established / Active / Emerging · Compact Epistemic Note              TECHNICAL INTERPRETATION    |
+----------------------------------------------------------------------------------------------------+
|         ( ) 01 AI ACCEL     (•) 02 NEURAL     ( ) 03 GENERATIVE     ( ) 04 SIM     FINALE         |
+----------------------------------------------------------------------------------------------------+
```

### 3.2 Hybrid Exploration Pathways

```mermaid
flowchart LR
  CH4["Chapter 04: The Architecture"] -->|"CHAPTER 05 -> (Suspend Ch04 WebGL)"| TR0["ChapterTransition (ch05) + Aperture Push-In"]
  TR0 --> W1["World 01: AI Acceleration (Tensor Vault)"]
  W1 <-->|"Matrix Dissolve <-> Ray Scatter"| W2["World 02: Neural Rendering (Reconstruction Chamber)"]
  W2 <-->|"Geo Disintegration <-> Latent Scatter"| W3["World 03: Generative AI (Latent Volume)"]
  W3 <-->|"Spacetime Slice Pass <-> Boundary Lock"| W4["World 04: Real-Time Simulation (Continuum Cube)"]
  W4 <-->|"Flow Deceleration <-> Horizon Convergence"| FIN["Spatial Finale: Quiet Horizon + Sources Dialog"]
  COMP["Bottom Spatial World Compass (01 - 02 - 03 - 04 - FINALE)"] -.->|"Direct Non-Linear World Switch"| W1
  COMP -.-> W2
  COMP -.-> W3
  COMP -.-> W4
  COMP -.-> FIN
```

---

## 4. Opening Experience Design

### 4.1 Transition From Chapter 04 — *The Architecture* (`[APPROVED CREATIVE DIRECTION]` / `[PROPOSED DESIGN]`)

- **Trigger:** Uses the approved minimal explicit exit button (`CHAPTER 05 · THE NEXT FRONTIER →`) inside Chapter 04's upper-right utility bar (verified cleanly in Prototype 05A). Automatic advance without user action remains disabled so visitors never leave Chapter 04 prematurely.
- **Staging & WebGL Hand-Off:** Activating entry triggers SILICON's shared [ChapterTransition.tsx](../../src/components/ChapterTransition.tsx) (`dataAttr="ch05"`, `chapterLabel="CHAPTER 05"`, `title="THE NEXT FRONTIER"`). Behind that transition overlay, Chapter 04 cleanly suspends and unmounts its WebGL renderer (`suspendWebGL=true`), passing exclusive single-WebGL ownership to Chapter 05 before the curtain dissolves.
- **Opening Into World 01 (*Spatial Aperture Push-In*):** Rather than inserting a static empty preamble room before World 01, the Chapter 05 transition resolves directly through an opening wireframe aperture into **World 01 — AI Acceleration** while displaying a brief opening thesis line bridging Chapter 04 (*"Hardware built to draw light learned to compute the world"*), pulling the camera smoothly into frame over the Systolic Tensor Vault.

---

## 5. AI Acceleration Experience (`WORLD 01 — THE SYSTOLIC TENSOR VAULT`)

| Aspect | Specification |
| --- | --- |
| **Narrative Purpose & Main Message** | Demonstrate how GPU parallel arithmetic (`S5-01`, `S5-02`) and dedicated matrix engines across NVIDIA, AMD, and Intel (`S5-04`–`S5-07`) depend on overcoming the memory wall between external HBM and fast on-chip SRAM (`FlashAttention`, `S5-03`). |
| **3D Environment & Central Installation** | A three-dimensional dark wireframe computational vault enclosing suspended `2×2×2` volumetric tensor tile clusters surrounded by outer parallel HBM feed conduits above and below. |
| **Particle & Loop Behavior** | Continuous synchronized matrix-wave pulses circulate through dense instanced processing nodes inside each 3D tile while data-packet particles stream along outer HBM conduits and internal cache bridges. |
| **Primary Interaction (`[APPROVED CREATIVE DIRECTION]`)** | **`GLOBAL STREAM ↔ SRAM TILED`** toggle. Switching to `SRAM TILED` pulls computation packets into high-cadence closed circulation inside local matrix tiles and shifts camera framing slightly closer (`+10%`), visibly **reducing—never eliminating**—long outer HBM conduit round-trips. |
| **Epistemic Tagging & Guardrails** | `Established Capability` (parallel training, FP16/BF16/FP8 matrix cores, HBM3, SRAM tiling); `Active Research` (sub-4-bit stability, KV-cache compression); `Emerging Possibility` (3D compute-on-memory). Never claim SRAM tiling removes external memory bandwidth limits. |
| **Transition to World 02** | **Matrix Dissolve → Radial Ray Scatter:** Matrix blocks unbind along depth axes into sparse ray paths shooting outward as the camera performs an orbital lateral sweep into the Reconstruction Chamber. |

---

## 6. Neural Rendering Experience (`WORLD 02 — THE RECONSTRUCTION CHAMBER`)

| Aspect | Specification |
| --- | --- |
| **Narrative Purpose & Main Message** | Show how learned matrix engines entered graphics pipelines—turning sparse physical rays and point primitives into coherent lighting and 3D views (`S5-07`–`S5-13`). |
| **3D Environment & Central Installation** | Minimal obsidian darkroom chamber with faint optical reference grid on the ground plane; incoming directional ray trajectories graze an abstract asymmetric architectural monolith floating at center stage. |
| **Particle & Loop Behavior** | Sparse stochastic ray particles shimmer gently along grazing angles across empty monolith zones while dense, softly oriented Gaussian-like point clusters lock onto illuminated facets with calm rotational breathing. |
| **Primary Interaction (`[APPROVED CREATIVE DIRECTION]`)** | **`RAW RAYS ↔ RECONSTRUCTED`** split scrubber (`0%..100%`). Sweeps a luminous spatial division plane in 3D across the monolith: raw sparse sample points on one side versus continuous learned surface reconstruction and sharper facets on the opposite side. |
| **Epistemic Tagging & Guardrails** | `Established Capability` (DLSS Ray Reconstruction, AMD FSR 4, Intel XeSS, 3D Gaussian Splatting); `Active Research` (4D dynamic relightable capture, neural shaders); `Emerging Possibility` (hybrid neural frame generation). Copy clarifies explicitly that upscaling, ray denoising, and Gaussian primitives represent distinct techniques rather than one shared pipeline. |
| **Transition to World 03** | **Geometric Disintegration → Volumetric Latent Dispersion:** As reconstruction dissolves past monolith surfaces, points expand outward in 3D depth toward the camera frustum, seeding uniform volumetric entropy across World 03. |

---

## 7. Generative AI Experience (`WORLD 03 — THE LATENT DIFFUSION VOLUME`)

| Aspect | Specification |
| --- | --- |
| **Narrative Purpose & Main Message** | Illustrate iterative latent denoising and transformer scaling (`S5-14`–`S5-18`), clarifying why synthesizing video spacetime patches multiplies compute and VRAM demands over still images while preserving current physical causality caveats. |
| **3D Environment & Central Installation** | Open boundless dark volume containing a suspended 3D particle swarm framed behind subtle receding wireframe depth frames illustrating temporal patch slices (`T0..T2`). |
| **Particle & Loop Behavior (`Default Continuous Loop`)** | Runs continuously by default across a slow breathing denoising cycle (`t = 1.0` random Gaussian dispersion → `t = 0.0` sharp crystalline spatial structure → gentle re-diffusion), clearly visible without user input. |
| **Primary Interaction (`[APPROVED CREATIVE DIRECTION]`)** | **Denoising Step Scrubber (`t = 1.0 NOISE` → `t = 0.0 STRUCTURED`)**. Scrubbing pauses automatic cycling cleanly and lets visitors inspect exact noise-to-structure states across 3D depth (paired with an optional `RESUME LOOP` cue). Receding temporal wireframe frames remain strictly explanatory context, never a second primary control. |
| **Epistemic Tagging & Guardrails** | `Established Capability` (DDPM, Latent Diffusion, DiT/Chinchilla scaling); `Active Research` (spacetime video transformers, few-step flow distillation); `Emerging Possibility` (locally interactive physically consistent world models). Explicitly states current video models exhibit physical conservation limits. |
| **Transition to World 04** | **Camera Traversal Through Spacetime Planes → Boundary Cube Lock:** The camera glides physically forward through the receding Z-depth frames as static clustered points unlock into advected trajectories enclosed by World 04's boundary domain. |

---

## 8. Real-Time Simulation Experience (`WORLD 04 — THE CONTINUUM FIELD CHAMBER`)

| Aspect | Specification |
| --- | --- |
| **Narrative Purpose & Main Message** | Trace GPU scientific simulation from early classical compute (`Frontier` / `El Capitan`, `OpenMM 8`, `S5-21`, `S5-22`) through modern neural weather surrogates (`FourCastNet`, `CorrDiff`, `S5-19`, `S5-20`) and OpenUSD interoperability (`S5-23`), maintaining Task 60's calibrated chronology. |
| **3D Environment & Central Installation** | Structured 3D simulation boundary volume divided by faint global grid markers, housing thousands of flowing directional particles with subtle velocity ribbons interacting smoothly with virtual walls and curl attractors. |
| **Particle & Loop Behavior** | Continuous divergence-free curl advection loops indefinitely inside the bounded chamber, conveying ongoing numerical time-stepping and dynamic physical equilibrium. |
| **Primary Interaction (`[APPROVED CREATIVE DIRECTION]`)** | **`GLOBAL GRID ↔ LOCAL DOWNSCALE`** toggle. `LOCAL DOWNSCALE` isolates an illuminated nested sub-cube inside the chamber displaying higher-frequency localized vorticity and denser trajectory lines beside surrounding coarse global cells. Subtle 3D pointer hover gently nudges local stream directions as an ambient enhancement, never required for comprehension. |
| **Epistemic Tagging & Guardrails** | `Established Capability` (exascale GPU physics ensembles, GPU MD + ML potentials, FourCastNet global forecasting, OpenUSD 1.0); `Active Research` (CorrDiff km-scale generative downscaling, differentiable physics); `Emerging Possibility` (closed-loop live telemetry digital twins). Explicitly states the 3D particle system is an artistic conceptualization rather than a real numerical solver. |
| **Transition to Finale** | **Continuum Deceleration → Horizon Convergence:** Advected streamlines smoothly lose vertical velocity, stretching horizontally toward a quiet distant horizon matching SILICON's Opening point motif. |

---

## 9. Computational Field Visual System (`Four-World Unity`)

Even as four independent chambers, all worlds obey one strict monochrome darkroom visual system so SILICON reads as one authored documentary rather than four disconnected tech demos:

- **Shared Surface & Material Palette (`DESIGN_SYSTEM.md` §2):** Background voids stay within `#050507`–`#121316`; active structural wireframes use `rgba(229, 231, 235, 0.14–0.32)`; primary computed nodes range between `--accent-silver` (`#D4D7DD`) and `--ink-primary` (`#F2F2F0`) modulated cleanly by computational intensity rather than neon cyan/magenta saturation.
- **Spatialized Peripheral Text Discipline:** Every world confines its text lockup cleanly to the upper-left corner (`max-width: min(28vw, 24rem)` desktop) plus a single lower-left interactive probe strip (`max-width: 24rem`), guaranteeing `~55%–65%` central visual dominance for the 3D installation on `1920 × 1080`.
- **Mandatory Conceptual Integrity Caption:** Lower-right subtle `Oswald` label (`TECHNICAL INTERPRETATION · CONCEPTUAL VISUALIZATION`) remains anchored cleanly above the Spatial Compass across Worlds `01`–`04`.

---

## 10. Theme Index Rail and Navigation (`Spatial Navigation Architecture`)

Adapted cleanly from `andreysol.in`'s bottom-track spatial orientation (`Task 29`) while obeying Task 63 §4 rules (`BOTTOM EDGE` preferred `[PROPOSED DESIGN]` to clear SILICON's `top: 0` global `ScrollProgressLine`):

1. **Spatial World Compass (`Bottom Edge`):** Compact, subordinate obsidian strip (`bottom: clamp(1rem, 2vh, 1.5rem)`, centered, `>= 44px` hit height, safe-area inset aware on mobile) containing five spatial nodes (`01 AI · 02 NEURAL · 03 GENERATIVE · 04 SIMULATION · FINALE`) bridged by a thin hairline indicator tracking active world position.
2. **Directional World Triggers (`← PREV WORLD` / `NEXT WORLD →`):** Discrete hairline directional controls placed subtly on the lower-right perimeter allow intentional linear stepping forward or backward without mouse-wheel fights.
3. **Scroll-Threshold Progression Without Wheel Hijacking:** Optional gentle wheel/trackpad progression at deliberate intent thresholds may advance smoothly between discrete worlds if approved (`CD-05B-03`), strictly preserving zero sudden magnetic snap-backs or scroll traps (`PRD-FUNC-002`) — **default prototype recommendation** prioritizes explicit button/rail triggers + gentle scroll-threshold step without locking native browser scroll on non-pinned views.
4. **Backward Exit to Chapter 04:** Leaving backward from World 01 (via `← CHAPTER 04` in Opening/Utility bar) triggers cleanly timed dismissal of Chapter 05 WebGL and restores Chapter 04's RTX 4090 / PCB scene and all annotations intact.

---

## 11. Interaction Design (`Four Simplified Probes`)

Preserves `CD-05-05` (`[APPROVED CREATIVE DIRECTION]`): **one primary interaction per world**, optional, keyboard-accessible (`Tab`, `Enter`/`Space`, `Arrow` scrubbers), and `>= 44×44px` touch targets:

1. **World 01 (`AI Acceleration`):** Segmented toggle **`GLOBAL STREAM ↔ SRAM TILED`** modulating external bus vs internal tile circulation cadence and spatial framing.
2. **World 02 (`Neural Rendering`):** Continuous slider **`RAW RAYS ↔ RECONSTRUCTED`** moving a 3D split plane across the central relief.
3. **World 03 (`Generative AI`):** Continuous **Denoising Step Scrubber (`t = 1.0 ↔ 0.0`)** overriding the default continuous denoising loop smoothly (with clean optional `RESUME LOOP` button). Spacetime depth planes remain non-interactive explanatory context.
4. **World 04 (`Real-Time Simulation`):** Segmented toggle **`GLOBAL GRID ↔ LOCAL DOWNSCALE`** activating the nested fine-scale vorticity volume; subtle pointer movement perturbs flow streams optionally without blocking touch devices.

---

## 12. Finale and Documentary Closure

- **Spatial Closing Composition (`[APPROVED CREATIVE DIRECTION]`):** After decelerating out of World 04, the 3D scene resolves into a peaceful, low-density monochrome horizon of resting points in gentle perspective depth — echoing Opening Scene 04's *Computational Matter* motif — and switches `<Canvas>` cleanly to static `frameloop="demand"` stillness.
- **Closing Sequence & Verbatim Thesis:** Three restrained editorial lines appear cleanly centered-left in `Space Grotesk` + `Manrope`, ending verbatim on **"Products are milestones. Technology is the story."** without sci-fi tropes or speculative predictions.
- **End-of-Documentary Controls (`[APPROVED CREATIVE DIRECTION]`):**
  - **`RETURN TO OPENING ↑`** — resets journey cleanly to Hero / Chapter 01.
  - **`← CHAPTER 04`** — returns to inspect physical hardware architecture (suspending Chapter 05 WebGL).
  - **`SOURCES & ARCHIVE`** — opens SILICON's native accessible `<dialog>` listing `S5-01`–`S5-23` verified sources verbatim from Task 60.

---

## 13. Motion and Transition Direction

Each boundary uses a distinct choreographed transition (zero repeated generic fades), governed by GSAP (`useGSAP`) via a **Single-Controller Camera Proxy (`PRD-TECH-002`)** writing camera coordinates and uniform transition factors smoothly into mutable Three.js refs without React state churn:
- **`Ch 04 → W1`:** Shared `ChapterTransition` (`ch05`) + Spatial Aperture Push-In.
- **`W1 ↔ W2`:** Matrix Dissolve → Radial Ray Scatter + orbital sweep.
- **`W2 ↔ W3`:** Monolith Disintegration → Volumetric Dispersion into latent scatter.
- **`W3 ↔ W4`:** Camera Traversal through Z-depth Spacetime Frames → Boundary Cube Lock.
- **`W4 ↔ Finale`:** Curl Deceleration → Resting Opening-Echo Horizon.

---

## 14. Responsive and Accessibility Direction

- **Five-Viewport Fidelity (`ENVIRONMENT_STRATEGY.md` v1.2):** Designed at **`1920 × 1080`**, cleanly scaled across `1440 × 900` and `1366 × 768` (tightening peripheral copy margin so zero controls overlap 3D focal silhouettes), adapting on `768 × 1024` Tablet and `375 × 812` Mobile cleanly (either via lightweight DPR/particle-scaled 3D framing above peripheral prose OR clean interactive Prototype 05A SVG plates below `768px` pending `CD-05B-05`). Zero horizontal overflow (`scrollWidth <= clientWidth`), `>= 44×44px` rail hit targets.
- **`prefers-reduced-motion: reduce` Parity (`AC-010`):** Immediately bypasses continuous 3D simulation loops, automated World 03 denoising cycles, and dynamic camera sweeps; renders crisp, interactive static scientific SVG plates (`ChapterFiveStaticVisual` baseline) OR static posed `frameloop="demand"` states where all four primary probes remain 100% functional via click and keyboard.
- **Screen Readers & Fallback:** Native landmark structure, descriptive `aria-live="polite"` announcements on world change, keyboard-only traversal of World Compass + probes + `SOURCES & ARCHIVE` `<dialog>`, plus automatic fallback to static SVG representations if `detectWebGLSupport()` fails or `webglcontextlost` occurs.

---

## 15. Technical Architecture Summary (`See Companion 3D Blueprint §9`)

A complete comparative engineering evaluation between **Option A (One Shared Chapter 05 WebGLRenderer / `<Canvas>` with Independently Mounted & Disposed 3D World Scenes — RECOMMENDED)** and **Option B (Multiple Independently Managed `<Canvas>` Renderers)** is detailed in Section 9 of [CHAPTER_05_3D_EXPERIENCE_AND_TECHNICAL_BLUEPRINT.md](./CHAPTER_05_3D_EXPERIENCE_AND_TECHNICAL_BLUEPRINT.md). Option A uses **zero new dependencies** (reusing installed `three@^0.188.0`, `@react-three/fiber@^9.8.2`, `@react-three/drei@^10.7.9`, `gsap@^3.15.1`), enforces strict single-WebGL mutual exclusion with Chapter 04's `suspendWebGL` mechanism, and limits simultaneous world life strictly to active worlds plus brief transition dissolution (`<= ~1s`), followed by deterministic GPU geometry/material/shader disposal.

---

## 16. Risks and Design Trade-offs

| Area | Trade-off | Mitigation |
| --- | --- | --- |
| **Shared Renderer vs Multi-Renderer** | Shared `<Canvas>` avoids repeated GPU context stalls/browser context-limit crashes, requiring disciplined per-world disposal hooks on unmount. | Enforce strict per-world disposal helper (`disposeObject3DTree`) verified over repeated forward/backward jumps. |
| **Continuous Loop vs `frameloop="demand"`** | Active worlds loop continuously to depict dynamic GPU work while raising continuous GPU draw versus Ch04's demand rendering. | Cap DPR cleanly, cull off-screen/tab-hidden frames via `IntersectionObserver` + `visibilitychange`, and drop back to `frameloop="demand"` on Finale & `reduced-motion`. |
| **Spatialized Copy Brevity vs Scientific Nuance** | Peripheral lockups require short prose so central 3D artwork breathes (`~60%` open stage). | Pair crisp 2-line theses + compact 3-line epistemic bullets onscreen with deep primary citations safely tucked inside Finale's `<dialog>`. |
| **Unmeasured Runtime Targets** | No 3D scene timings exist yet for Option B worlds. | Treat provisional node/instance estimates purely as initial tuning bounds; defer performance claims until Prototype 05B measurements (`OD-010`). |

---

## 17. Creative Director Approval Checklist (`Option B Rework Decisions`)

**Already Approved Creative Direction (`Locked via Task 63`):** `Option B` Four Independent Computational Worlds, `Dark Cinematic` + `Scientific Visualization` language, four simplified primary probes, Chapter 04 exit trigger, Finale *"Products are milestones. Technology is the story."*, and `SOURCES & ARCHIVE` dialog.

**Open Decisions Awaiting Creative Director Sign-Off (`[OPEN CD DECISION]` Before Prototype 05B Coding):**

| Decision ID | Open Question | Recommended Choice | Alternatives | Status |
| --- | --- | --- | --- | --- |
| `CD-05B-01` | Rendering architecture (`3D Blueprint §9`) | **Option A:** One shared Ch05 R3F `<Canvas>` mounting one active world + clean disposal | **Option B:** Separate unmounted `<Canvas>` per world | `PENDING CD APPROVAL` |
| `CD-05B-02` | Bespoke world-to-world transitions | **Approve 5 distinct choreographies** (`Aperture Push-In`, `Ray Scatter`, `Latent Dispersion`, `Slice Traversal`, `Horizon Converge`) | Simplify transition variants if needed | `PENDING CD APPROVAL` |
| `CD-05B-03` | Primary navigation mechanism between worlds | **Directional `← PREV / NEXT →` + Bottom Spatial Compass + gentle scroll-threshold step** (no wheel lock) | Discrete click/rail-only stepping without scroll-trigger progression | `PENDING CD APPROVAL` |
| `CD-05B-04` | Spatialized peripheral editorial framing | **Upper-left compact thesis + lower-left probe + lower-right interpretation** leaving >=55% canvas open | Retain slightly richer left column | `PENDING CD APPROVAL` |
| `CD-05B-05` | Mobile / Tablet (`< 768px`) visual mode | **Clean interactive SVG plates (`05A` fallback)** on narrow mobile for reliability OR lightweight DPR-capped 3D (`>= 768px`) | Attempt full 3D canvas across all mobile tiers | `PENDING CD APPROVAL` |
| `CD-05B-06` | World 03 denoising loop after scrubbing | **Stay paused at scrubbed step with quiet `RESUME LOOP` button** until restarted | Auto-resume continuous cycle after idle delay | `PENDING CD APPROVAL` |
| `CD-05B-07` | Prototype 05A preservation during 05B work | **Keep Prototype 05A intact at `?prototype=05a`**, build Option B at `?prototype=05b` (integrated `/` switchable once approved) | Replace `?prototype=05a` immediately | `PENDING CD APPROVAL` |
| `CD-05B-08` | Task 64 implementation rollout scope | **Phased:** Foundation (`Stage + Rig + Compass + World 01 + Finale`) first, then `Worlds 02–04` & transitions | Build all 4 worlds simultaneously in one pass | `PENDING CD APPROVAL` |

---

## 18. Recommendations for Task 64 (`Phased Implementation Proposal`)

Once the Creative Director signs off on `CD-05B-01`–`CD-05B-08` (see full roadmap in [CHAPTER_05_3D_EXPERIENCE_AND_TECHNICAL_BLUEPRINT.md](./CHAPTER_05_3D_EXPERIENCE_AND_TECHNICAL_BLUEPRINT.md) §12):

1. **Preserve Existing Work:** Keep Prototype 05A (`src/features/chapterFive/`) and all Chapters 01–04 work intact while establishing Prototype 05B cleanly under a modular structure (`src/features/chapterFive3D/` or phased isolate).
2. **Task 64 — Phase 1 (3D Worlds Foundation):** Build the single shared R3F `<Canvas>` (`Option A`), GSAP Single-Controller `WorldCameraRig`, Chapter 04 ↔ Chapter 05 mutual WebGL suspension handshake, bottom Spatial World Compass + directional triggers, **World 01 (`AI Acceleration`)** full 3D installation + `GLOBAL STREAM ↔ SRAM TILED`, and **Spatial Finale** + `SOURCES & ARCHIVE` dialog cleanly accessible via `?prototype=05b` and wired when authorized.
3. **Subsequent Tasks:** Deliver **Worlds 02–04** 3D installations (`Phase 2`), bespoke bidirectional world-to-world transitions + accessibility/reduced-motion audit (`Phase 3`), and Creative Director visual review & profiling (`Phase 4`).
