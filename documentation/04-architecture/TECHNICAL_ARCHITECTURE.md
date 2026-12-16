# SILICON — Technical Architecture

- **Status:** APPROVED
- **Version:** 1.0
- **Layer:** Layer 5 — Technical Architecture (`04-architecture/`)
- **Source:** [MASTER_PROJECT_INSTRUCTION.md](../00-governance/MASTER_PROJECT_INSTRUCTION.md) v1.2, [AGENT_GOVERNANCE_AND_WORKFLOW.md](../00-governance/AGENT_GOVERNANCE_AND_WORKFLOW.md) v1.2, [MASTER_PROJECT_CONTEXT.md](../01-product/MASTER_PROJECT_CONTEXT.md) v1.0, [PRODUCT_PHILOSOPHY.md](../01-product/PRODUCT_PHILOSOPHY.md) v1.0, [PRD.md](../01-product/PRD.md) v1.0, [DESIGN_SYSTEM.md](../02-design/DESIGN_SYSTEM.md) v1.0, [EXPERIENCE_SPECIFICATION.md](../02-design/EXPERIENCE_SPECIFICATION.md) v1.0, [EDITORIAL_FRAMEWORK.md](../03-editorial/EDITORIAL_FRAMEWORK.md) v1.0, [CHAPTER_CONTENT_FRAMEWORK.md](../03-editorial/CHAPTER_CONTENT_FRAMEWORK.md) v1.0, [ENVIRONMENT_STRATEGY.md](./ENVIRONMENT_STRATEGY.md) v1.0 (`APPROVED`), and official Context7 library documentation (`GSAP`, `@gsap/react`, `D3`, `React Three Fiber`, `Vite`); formalized in Task 11.2
- **Authority:** Approved under delegated technical governance of Design & Technical Advisor (`ChatGPT`) in Task 11.2. **Important Authority Boundary:** Formal approval of this architecture does **not** authorize package installation, scaffolding, or implementation; GSAP packages still require explicit Creative Director authorization before installation, Lenis remains `OPEN`, D3.js and Three.js / React Three Fiber remain `DEFERRED`, optional Motion must never overlap with GSAP (`PRD-TECH-002`), and no package may be installed merely because it appears in an approved architecture document. The Creative Director retains final authority over product identity, creative direction, narrative, UX/interactions, experience-affecting dependencies, and final product acceptance.

## Revision History

- **v0.1:** Initial proposed technical architecture (Task 11) and cross-document ID/classification consistency audit (Task 11.1).
- **v1.0:** Formalized Layer 5 Technical Architecture upon Design & Technical Advisor acceptance (Task 11.2); preserved all `PROPOSED`, `DEFERRED`, and `OPEN` classifications, Single-Controller Rule, fallback requirements, and explicit non-authorization of package installation or implementation.

---

## Scope & Document Boundaries

This specification establishes practical frontend architecture sufficient to begin controlled exploratory prototypes (`Prototype 00` and `Prototype 01`) cleanly inside isolated Experiment workspaces ([ENVIRONMENT_STRATEGY.md](./ENVIRONMENT_STRATEGY.md) §3).

- **Does NOT authorize:** Installing dependencies, creating `package.json` or `src/` files, scaffolding prototypes, authoring `03-editorial/HISTORICAL_SOURCE_POLICY.md` (`PLANNED — NOT YET CREATED`), downloading archival media, introducing backend/CMS services, or running `git commit`/`push`.
- **Subordinate Authority:** Must never silently override Layer 1 ([MASTER_PROJECT_INSTRUCTION.md](../00-governance/MASTER_PROJECT_INSTRUCTION.md)), Layer 2 ([PRD.md](../01-product/PRD.md)), or Layer 4 ([DESIGN_SYSTEM.md](../02-design/DESIGN_SYSTEM.md), [EXPERIENCE_SPECIFICATION.md](../02-design/EXPERIENCE_SPECIFICATION.md), [EDITORIAL_FRAMEWORK.md](../03-editorial/EDITORIAL_FRAMEWORK.md), [CHAPTER_CONTENT_FRAMEWORK.md](../03-editorial/CHAPTER_CONTENT_FRAMEWORK.md)). Unresolved product/UX questions (`OD-001`–`OD-011`) retain their open classifications.

---

## 1. Architectural Principles

1. **Maintainability First:** Favor explicit TypeScript interfaces, shallow directory trees, and readable composition so any module can be edited or replaced independently during prototype iteration.
2. **Component Reuse Without Over-Abstraction:** Extract shared editorial/media primitives only when genuine structural repetition exists (for example, `MediaFigure`, `NarrativeBeat`, `ChapterThreshold`); avoid generic multi-layer wrapper factories or premature plugin registries (`PRD-TECH-005`).
3. **Strict Separation of Concerns:** Isolate typed documentary content (`src/data/`), motion choreography (`src/motion/`), styling (`CSS Modules`), accessibility/device probes (`src/utils/`), and chapter presentation (`src/chapters/`) cleanly.
4. **Data-Driven Editorial Content:** Represent chapters, provisional eras, unified NVIDIA + ATI/AMD timeline milestones, Ch 04 technical explanations, and provenance manifests as typed data modules rather than hardcoding historical copy inside JSX layouts.
5. **Performance-Aware Rendering:** Keep initial JavaScript payloads lean, avoid global continuous WebGL canvases, stream compressed video cleanly, pause off-screen work, and defer heavy visualization/3D chunks until triggered.
6. **Progressive Enhancement:** Ensure core historical reading, navigation, and imagery remain fully coherent with standard HTML/CSS/React even before enhanced GSAP scroll triggers or optional 3D views activate.
7. **Accessibility Built In:** Embed semantic headings, keyboard focus management, `prefers-reduced-motion` parity (`AC-010`), text alternatives for visual/3D artifacts, and WCAG 2.2 AA contrast validation ([DESIGN_SYSTEM.md](../02-design/DESIGN_SYSTEM.md) §5) directly into architectural contracts.
8. **Graceful Fallback:** Every video backdrop, horizontal scroll section, or Tier 3 3D showcase must have an explicit, zero-jank static fallback preserving documentary comprehension (`PRD-FUNC-004`, `PRD-PERF-005`).
9. **Minimal Dependencies (`PRD-TECH-004`, `PRD-TECH-005`):** Start prototypes with the smallest viable dependency footprint; stage optional libraries only when an authorized prototype demonstrates clear necessity.
10. **Single-Controller Animation & Rendering Ownership (`PRD-TECH-002`):** Never let two motion engines (e.g., GSAP and CSS transitions or Motion) or independent scroll loops mutate the same DOM/WebGL element or transform property concurrently.

---

## 2. Core Technology Stack Evaluation

All packages — including `CORE` candidates — remain **uninstalled and unauthorized for installation** by this document until explicitly approved under SILICON's two-role Dependency Authorization Gate (`PRD-TECH-004`, [AGENT_GOVERNANCE_AND_WORKFLOW.md](../00-governance/AGENT_GOVERNANCE_AND_WORKFLOW.md) v1.1 §3): **purely technical** tooling requires Design & Technical Advisor sign-off; **experience/motion/visual/3D** libraries require Creative Director approval.

**Technology Classification Legend:**
- `CORE`: Necessary architectural foundation for SILICON's proposed frontend implementation.
- `OPTIONAL`: May be used only when justified by a specific isolated need (not installed by default).
- `DEFERRED`: Intentionally excluded from the initial prototype implementation (`Prototype 00`/`01`).
- `OPEN`: Requires further evaluation, prototype validation, or explicit approval before any adoption decision.

### 2.1 Evaluation Summary

| Category | Candidate | Classification | Install Timing / Gate | Summary Role |
| --- | --- | --- | --- | --- |
| **Core Runtime** | **React** (`19.x` target) | `CORE` | Authorized Prototype 00 scaffold | Declarative UI & chapter/shell composition |
| **Core Language** | **TypeScript** (`strict`) | `CORE` | Authorized Prototype 00 scaffold | Typed content schemas, provenance & component contracts |
| **Core Build Tool** | **Vite** | `CORE` | Authorized Prototype 00 scaffold | Fast ESM HMR (`5173`/`5174`) & production bundle (`dist/`) |
| **Core Styling** | **Vanilla CSS + CSS Modules** | `CORE` | Authorized Prototype 00 scaffold | Scoped chapter/component styles, tokens & simple hover/focus states |
| **Motion** | **GSAP Core** (`gsap`) | `CORE` *(proposed primary)* | Prototype 00 *(CD approval)* | Primary timeline/easing choreography engine |
| **Motion** | **GSAP Timeline** | `CORE` *(bundled in `gsap`)* | Prototype 00 *(CD approval)* | Sequenced 4-stage Opening & multi-beat chapter reveals |
| **Motion** | **GSAP ScrollTrigger** | `CORE` *(bundled in `gsap`)* | Prototype 00/01 *(CD approval)* | Scroll-driven Ch 03 horizontal chronology & `matchMedia` rules |
| **Motion** | **GSAP React** (`@gsap/react`) | `CORE` *(with GSAP)* | Prototype 00 *(CD approval)* | `useGSAP()` lifecycle-safe Context cleanup & `contextSafe()` handlers |
| **Motion (UI)** | **Motion** (`motion`) | `OPTIONAL` | Do NOT install initially *(CD approval if justified)* | Isolated React UI transitions only if CSS proves insufficient; must never overlap GSAP (`PRD-TECH-002`) |
| **Scroll Feel** | **Lenis** | `OPEN` | Do NOT install *(prototype validation + CD approval)* | Native browser scroll evaluated first; smooth-scroll feel gated on `OD-009` / `ARCH-014` |
| **Data Viz** | **D3.js** (modular ES sub-pkgs) | `DEFERRED` | Defer past Prototype 00/01 (`OD-009` / `ARCH-012`) | Pure math/scale/path generation (`Ch 04`) only when native SVG or simpler alternatives are insufficient |
| **3D Engine** | **Three.js** (`three`) | `DEFERRED` | Defer past Prototype 00 (`OD-009` / `ARCH-013` + CD approval) | Selective WebGL rendering exclusively for verified Tier 3 Iconic GPUs with narrative/educational value |
| **3D React** | **React Three Fiber** (`@react-three/fiber`) | `DEFERRED` | Paired with `Three.js` (`OD-009` / `ARCH-013` + CD approval) | Declarative Tier 3 scene wrapper with `<Canvas frameloop="demand">` |

### 2.2 Detailed Technology Rationale & Context7-Verified Integration Notes

- **React (`CORE`):**
  - *Purpose & Responsibility:* Renders application shell, chapter routes/sections, narrative typography, interactive timeline controls, and overlays.
  - *Integration & Version Alignment:* Targeting **React 19** avoids mid-project upgrades later because Context7-verified `@react-three/fiber@9` requires `react >=19 <19.4` (whereas `@react-three/fiber@8` pairs with `react@18`). Use React `StrictMode` during development so cleanup bugs surface immediately.
- **TypeScript (`CORE`):**
  - *Purpose & Responsibility:* Enforces schema integrity across historical milestones (`Ch 03`), epistemic evidence tags (`EDITORIAL_FRAMEWORK.md` §5), asset provenance metadata, and component APIs; verified reproducibly via dedicated `npm run typecheck` ([ENVIRONMENT_STRATEGY.md](./ENVIRONMENT_STRATEGY.md) §2.4).
  - *Integration:* Include Vite client types (`vite/client`) so ES asset imports resolve cleanly with zero `any` escape hatches.
- **Vite (`CORE`):**
  - *Purpose & Responsibility:* Development server (`strictPort: true` on `5173`/`5174`), production Rollup/Rolldown bundling (`dist/`), static `preview` (`strictPort: true` on `4173`/`4174`), native CSS Modules support, asset hashing, and lazy dynamic `import()` chunk splitting.
  - *Integration (Context7-verified):* Imported media under `src/assets/` receives content-hashed URLs; unhashed large binaries referenced by manifest can reside cleanly in `public/`. Future 3D files (`.glb`/`.gltf`) must use `assetsInclude` if imported via JS modules.
- **Vanilla CSS / CSS Modules (`CORE`):**
  - *Purpose & Responsibility:* Implements SILICON's monochrome visual tokens (`DESIGN_SYSTEM.md` §2), fluid responsive typography (for example, CSS `clamp()` scaling; exact scale steps and ratios remain `Open Decision` per `DESIGN_SYSTEM.md` §3) for `Space Grotesk`, `Manrope`, and `Oswald` (Prototype 01 direction), asymmetric grid/editorial rules, scrim gradients, and simple CSS transitions (`hover`/`focus` states never touched by GSAP).
  - *Why Not Utility Frameworks / CSS-in-JS:* Eliminates runtime style overhead, unnecessary build complexity, and generic template utility drift (`ANTI_SLOP_RULES.md`).
- **GSAP Core, Timeline, ScrollTrigger & `@gsap/react` (`CORE` motion stack — requires Creative Director dependency sign-off before install):**
  - *Purpose & Responsibility:* Drives coordinated Opening Sequence choreography (Stages 1–4), chapter transitions, scroll-driven *Start from the Present* exploration, and vertical-to-horizontal `ScrollTrigger` pinning in Chapter 03.
  - *Integration (Context7-verified):* Wrap every component animation inside `useGSAP((context, contextSafe) => ..., { scope })` from `@gsap/react` so all tweens, timelines, and `ScrollTrigger` instances revert cleanly on unmount and React 19 `StrictMode` double-invocation. Event handlers triggered after mount (hover/click modals) **must** wrap tweens with `contextSafe()` and remove manual DOM listeners in the cleanup return. Use `gsap.matchMedia()` for viewport breakpoints and `(prefers-reduced-motion: reduce)`, paired with `gsap.matchMediaRefresh()` if a UI reduced-motion toggle is added.
  - *Performance & Scope:* Avoid bloated `Motion` installation for Prototype 00/01; CSS handles subtle UI hovers/focus while GSAP handles cinematic/storytelling motion cleanly without dual-controller conflicts (`PRD-TECH-002`).
- **Lenis (`OPEN` — `OD-009`):**
  - *Status:* Remains **unapproved and uninstalled**. Prototype 00/01 evaluates native browser scrolling + GSAP `ScrollTrigger` first. Adopting Lenis requires prototype proof that native scrolling undermines storytelling feel plus Creative Director approval of interaction feel.
- **D3.js (`DEFERRED`):**
  - *Purpose & Why Deferred:* Helpful later in Chapter 04 only where algorithmic scales/paths (`d3-scale`, `d3-shape`) clarify complex data transformations. Hand-authored static SVG schematics handle most architectural diagrams cleanly without importing all of D3.
  - *Integration Rule (Context7-verified):* When needed, import only non-DOM pure math modules (`d3-scale`, `d3-array`, `d3-shape`) directly inside React JSX `<svg>` renders; avoid DOM-mutating `d3-selection`/`d3-transition` competing with React's virtual DOM.
- **Three.js & React Three Fiber (`DEFERRED` — `ARCH-013`, `OD-009`):**
  - *Purpose & Why Deferred:* Tooling depth and adoption remain evaluated separately under `ARCH-013` (`OD-009` / `PRD-TECH-001`) and require Creative Director approval. Reserved exclusively for **selective Tier 3 Iconic GPUs** (`Ch 03`, `PRD-CH03-004`, `PRD-FUNC-003`) where 3D structure provides genuine narrative/educational clarity beyond flat photography — and separately dependent on verified real hardware 3D asset sourcing under `OD-011` (`ARCH-020`) and future `03-editorial/HISTORICAL_SOURCE_POLICY.md`. Prematurely installing Three.js during Prototype 00 adds heavy WebGL weight before hero pacing, editorial layouts, and historical assets are settled.
  - *Integration & Disposal (Context7-verified):* Lazy-load the entire 3D bundle (`Three.js` + `@react-three/fiber`) behind explicit Tier 3 user inspection triggers. Configure `<Canvas frameloop="demand">` with `invalidate()` on Orbit/pointer changes so rAF stops when the 3D scene is idle (remembering browser compositing still uses resources). **Critical Lifecycle Rule:** While R3F auto-disposes declarative JSX meshes at idle priority (unless `dispose={null}`), **R3F never auto-disposes `<primitive object={...} />` or `THREE.Scene`** — therefore any GLB/GLTF scene mounted via `<primitive>` must run explicit recursive `geometry.dispose()`, `material.dispose()`, and texture disposal in `useEffect` unmount cleanup.

---

## 3. Application Architecture

To preserve structural clarity without fracturing SILICON into dozens of tiny over-abstracted micro-packages, responsibilities separate into **ten cohesive modules**:

1. **Application Shell (`src/app/`):** Owns top-level layout frame, top-level React `ErrorBoundary`, `ExperiencePreferences` context (`prefers-reduced-motion` OS sync + UI override toggle, paused ambient video flag, WebGL availability flag), font/stylesheet bootstrapping, and sequential chapter mount ordering.
2. **Global Navigation & Progress Indicators (`src/components/Navigation/`):** Implements SILICON's unobtrusive **Minimal Line-Based Navigation** (`PRD-UX-002`) — minimal `SILICON` mark, scroll/chapter progress rail, contextual chapter switcher, and accessible `Skip Intro` / reduced-motion controls, keeping fixed chrome clearance (`DESIGN_SYSTEM.md` §4).
3. **Chapter Composition (`src/chapters/`):** Thin declarative orchestrators (`OpeningSequence`, `Chapter01Beginning`, `Chapter02Minds`, `Chapter03Evolution`, `Chapter04Architecture`, `Chapter05Frontier`) composing verified chapter data from `src/data/` with reusable editorial primitives and scoped motion hooks.
4. **Editorial Content Primitives (`src/components/Editorial/`):** Reusable typography and visual spread blocks (`NarrativeBeat`, `EditorialSpread`, `MediaFigure`, `ProtagonistSplit`, `TechnicalExplainer`) enforcing caption attribution, authenticity badges (`Authentic` vs `Illustrative`), and generous asymmetric negative space.
5. **Timeline Experience (`src/timeline/`):** Houses Chapter 03's shared chronological axis merging NVIDIA and ATI/AMD entries cleanly — including *Start from the Present* intro choreography (`OD-003`), Tier 1 Era Markers, Tier 2 Important GPU beats, horizontal-via-vertical `ScrollTrigger` track (`desktop`) with vertical chronological stack (`tablet/mobile`), and the proposed *Iconic GPU Collection* grid (`PRD-CH03-005`).
6. **Interactive GPU Objects (`src/viewer3d/`):** Dynamically lazy-loaded Tier 3 inspection overlay isolating WebGL pointer/drag rotation, verified engineering callout hotspots, reset/close buttons, `Escape` exit, and automatic fallback to high-res archival stills & 2D annotated schematics (`PRD-FUNC-006`).
7. **Reusable Visual Components (`src/components/Media/`):** Encapsulates `VideoBackdrop` (self-hosted MP4/WebM + immediate poster + adaptive contrast scrim + off-screen pause), `SchematicDiagram` (crisp SVG architecture views), and `ChapterThreshold` (chapter transitions).
8. **Data & Content Definitions (`src/data/`):** Strongly typed historical records, unified timeline entries, technical explanations, asset manifest, and source provenance links (`VERIFIED` vs `RESEARCH REQUIRED` gating).
9. **Motion Orchestration (`src/motion/`):** Centralized helpers for `useGSAP` timelines, `gsap.matchMedia()` breakpoint/reduced-motion registration, and ScrollTrigger boundary factories — preserving single-point ownership of GSAP instances (`PRD-TECH-002`).
10. **Utility & Accessibility Logic (`src/utils/`):** Lightweight pure helpers: `detectWebGL()`, focus-trap / return-focus for modals, `prefers-reduced-motion` listener, keyboard shortcuts (`Escape`), and dev-only asset manifest integrity checks.

---

## 4. Content and Data Architecture

### 4.1 Typed Local Data Modules (`PROPOSED`) vs. External Backend

- **Decision (`ARCH-006` — `PROPOSED`):** Use **typed local TypeScript data modules (`src/data/*.ts`)** compiled cleanly by Vite with static asset imports/manifest validation. Do **not** introduce a CMS, database, backend server, or external API (`PRD` §17; `EDITORIAL_FRAMEWORK.md` §5).
- **Rationale:** SILICON is a curated historical documentary whose facts, images, and epistemic classifications require strict editorial curation and version-controlled review (`OD-011`) rather than user-generated writes or live retailer pricing feeds. Local TS modules give compile-time validation of broken asset IDs, missing captions, or accidentally published unverified drafts at zero network/infrastructure cost.

### 4.2 Conceptual Data Contracts *(Illustrative Blueprints — Do Not Create `.ts` Files Yet)*

These TypeScript concepts illustrate clean schema boundaries linking Chapter 01–05 data cleanly to `EDITORIAL_FRAMEWORK.md` §5 and `CHAPTER_CONTENT_FRAMEWORK.md`:

- **`EpistemicClassification`:** `'verified_fact' | 'technical_interpretation' | 'editorial_interpretation' | 'unverified_research_required' | 'hypothesis_prediction'` — prevents publishing entries marked `unverified_research_required` (`PRD-CONTENT-001`).
- **`ChapterRecord`:** `id` (`'ch01'..'ch05'`), `order`, `title`, `thesis`, `atmosphereMode` (`OD-007` provisional mood token key), `sectionIds[]`, `epistemicStatus`, `sourceIds[]`.
- **`EraRecord` *(Six Provisional Eras — `PRD-CH03-002`)*:** `id`, `order` (`1..6`), `title` (`Before the GPU` .. `Beyond Graphics`), `yearRange`, `epochSummary`, `coreShift`, `provisionalStatus` (`'provisional_research_required' | 'approved'`).
- **`TimelineEntry` *(Unified Ch 03 Chronology — `PRD-CH03-001`, `PRD-CH03-004`)*:**
  - `id`, `eraId`, `sortDate`, `displayYear`, `lineage` (`'nvidia' | 'ati-amd' | 'shared'`), `entryType` (`'era_overview' | 'gpu_milestone' | 'historical_event'`), `tier` (`1 | 2 | 3`)
  - `title`, `headline`, `contextualAccent` (`'none' | 'nvidia-green' | 'radeon-red'`, strictly contextual)
  - Flexible editorial narrative fields (guided by Ch 03's 5 editorial reasoning prompts — *what changed, bottleneck solved, breakthrough importance, what it enabled, forward influence* — scaled proportionally per milestone rather than rigid 5-paragraph templates)
  - `assetIds[]`, `tier3ModelAssetId?`, `engineeringHotspots?[]`, `epistemicStatus`, `sourceIds[]`.
- **`TechnicalModuleRecord` *(Ch 04 Explanations)*:** `id`, `topic` (`Physical Foundation` .. `Ray Tracing`), `problemStatement`, `mechanismSteps[]`, `diagramComponentKey`, `schematicDisclaimer` (`'Technical Interpretation'`), `epistemicStatus`, `sourceIds[]`.
- **`AssetRecord` *(Media & Provenance Manifest)*:** `id`, `kind` (`'photo' | 'gpu_cutout' | 'video' | 'poster' | 'svg' | 'model_3d'`), `path`, `altText`, `caption`, `authenticity` (`'authentic' | 'illustrative'`), `licenseStatus` (`'cleared' | 'pending_od011' | 'placeholder_experiment_only'`), `attribution`, `fallbackAssetId?`, `sourceId`.
- **`SourceRecord`:** `id`, `title`, `originType` (`'primary_whitepaper' | 'archival_press' | 'technical_reference' | 'curated_museum'`), `citation`, `verifiedDate`. *(Formal source verification thresholds remain deferred to `03-editorial/HISTORICAL_SOURCE_POLICY.md`, `PLANNED — NOT YET CREATED`.)*

---

## 5. Motion and Scroll Architecture

### 5.1 Motion & Scroll Ownership Matrix (`PRD-TECH-002`)

| Actor | Exclusive Ownership Responsibility | Prohibited From |
| --- | --- | --- |
| **Native Browser Scroll** | Page vertical scroll physics, anchor/deep scroll state, scrollbar & wheel/touch inertia (unless `Lenis` is later proven necessary under `OD-009`) | Hijacked global scroll locking or blocked reverse wheel gestures |
| **GSAP `Timeline`** | Multi-stage time choreography (4-stage Opening Sequence transitions, directional title reveal, chapter threshold entrances) | Driving continuous native hover underlines better served by CSS |
| **GSAP `ScrollTrigger`** | Scroll-scrubbed progress tracking, Ch 03 desktop horizontal timeline translation pinned dynamically to vertical scroll input, and chapter waypoint triggers | Leaving orphaned pins active on `< 768px`/touch or when `prefers-reduced-motion` matches |
| **React + `@gsap/react`** | State gating (`isIntroSkipped`, `activeChapter`, `inspectedGpuId`), lazy mounting of 3D modal, and automatic `useGSAP()` context revert / `contextSafe()` binding | Direct unmanaged `gsap.to()` calls outside `useGSAP` or raw `requestAnimationFrame` loops mutating GSAP-owned nodes |
| **CSS Transitions / Native CSS** | Minimal line-nav hairline hover/focus outlines, button hover states, opacity modal fade-ins on UI controls not controlled by GSAP | Concurrent animation of any DOM element or CSS transform/opacity controlled by an active GSAP timeline |
| **Optional `Lenis` (`OPEN` — `OD-009`)** | Deferred; if ever evaluated in an isolated prototype, handles smooth scroll delta feeding into `ScrollTrigger.update` strictly via single ticker ownership | Silent installation without prototype evidence and Creative Director UX approval |
| **3D Object Controls** | Pointer drag/orbit + explicit hotspot focus inside opened **Tier 3 3D Modal** (`pointer-events` scoped cleanly inside backdrop container) | Hijacking vertical page scroll while closed or capturing wheel outside modal bounds |

### 5.2 Key Behavioral Flows

- **Opening Sequence (`Prototype Direction` — `PRD-UX-001`, `PRD-UX-006`, `OD-005`):** Mounted cleanly above Chapter 01 with shared timeline control (`Loading -> Expanding Frame / 3D Tunnel -> Cinematic Montage -> Video Hero` with dark scrim + directional `SILICON` reveal; exact geometry, timing, and skip/replay UX remain `OD-005`). Exposes an accessible `Skip Intro` control and settles immediately at Hero Stage 4 when `prefers-reduced-motion: reduce` is enabled (`AC-005`, `AC-010`).
- **Chapter Transitions & Navigation (`PRD-UX-002`, `PRD-UX-003`, `PRD-FUNC-001`, `OD-006`):** Scrolling down or selecting a chapter in Minimal Line-Based Navigation smoothly reveals the target chapter without artificial multi-second input blackouts (exact line-nav geometry and jump UI remain `OD-006`).
- **Chapter 03 Horizontal Timeline + *Start from the Present* (`PRD-CH03-003`, `PRD-FUNC-001`, `PRD-FUNC-002`, `OD-003`):**
  - On Desktop (using a provisional breakpoint such as `>= 1024px` validated via `gsap.matchMedia()`, per `DESIGN_SYSTEM.md` §4): vertical scrolling enters the pinned Ch 03 container cleanly (`start: 'top top'`), translates the unified horizontal track smoothly through eras and Tier 1–2 beats, releases cleanly back into normal vertical flow past the end (`Iconic GPU Collection` -> `Ch 04`), and **reverses cleanly upward** past the start trigger (`AC-003`) without trapping users.
  - Prototype validation (`OD-003`) specifically tests how the *Start from the Present* entry beat visually anchors the current era, rewinds smoothly to origins, and hands progression over to chronological forward scroll without jarring jump cuts.
  - On narrower Tablet/Mobile viewports (provisional example `< 768px` or coarse pointer where horizontal pinning degrades UX): `gsap.matchMedia()` automatically tears down horizontal `ScrollTrigger` pinning and renders clean vertical chronological cards with clear era headers (`PRD-FUNC-005`).
- **Reduced Motion & Cleanup (`AC-010`):** `gsap.matchMedia()` wraps `(prefers-reduced-motion: reduce)` alongside user UI reduced-motion state (`gsap.matchMediaRefresh()`), skipping spatial parallax, tunnel scaling, ambient drifts, and scroll-pin scrubbing while keeping static editorial layout, timeline navigation, and Tier 3 static/stepped inspection 100% functional.

---

## 6. Visualization and 3D Architecture

### 6.1 Simplest-Tool-First Selection Hierarchy

Select the simplest visual layer capable of delivering approved educational clarity:

1. **CSS (`CORE`):** Layout splits, hairline timeline axes, notched metadata frames, scrims, hover hairlines.
2. **Inline Semantic SVG (`CORE`):** Vector hardware block diagrams, pipeline stages, memory bus schematics, vendor lineage connectors (`Ch 01`, `Ch 04`). Handled directly inside React with crisp vector scaling and `aria-labelledby` text accessibility.
3. **Canvas 2D (`OPEN` — `OD-007`):** Only considered inside an isolated **Experiment** prototype for *Silicon Particle Field* (`PRD-UX-005`), throttled via DPR cap, paused cleanly via `IntersectionObserver` when off-screen, disabled under `prefers-reduced-motion`, and cut completely if rejected in review.
4. **D3.js Modular Sub-Packages (`DEFERRED`):** Only imported later (`d3-scale`, `d3-shape`) if quantitative Ch 04 visualizations (e.g., proportional bandwidth curves or node layouts) outgrow hand-authored SVG coordinates.
5. **Three.js / React Three Fiber (`DEFERRED`):** Exclusively for verified **Tier 3 Iconic GPU** 3D hardware studies (`PRD-CH03-004`).

### 6.2 Selective 3D Lifecycle Rules (`AC-004`, `PRD-PERF-003`)

- **No Persistent Ambient WebGL (`Reject` *Lusion* overhead):** Zero full-page background WebGL `<canvas>` elements mount at initial load.
- **Lazy Dynamic Splitting:** Wrap Tier 3 `Viewer3DStage` in `React.lazy(() => import(...))` so Three.js/R3F code only downloads when a visitor triggers explicit 3D inspection (for example, clicking an `Inspect Hardware` control on an eligible Tier 3 milestone).
- **Demand Rendering (`<Canvas frameloop="demand">`):** Render WebGL frames only on initial mount, pointer/orbit interaction, camera preset hotspot click (`invalidate()`), or window resize — stopping continuous 3D loop execution during idle state (acknowledging browser compositing still uses GPU memory/threads).
- **Explicit Memory Disposal:** R3F auto-disposes standard JSX mesh props on unmount, **but does not dispose `<primitive object={...} />` trees** (Context7-verified). Therefore, closing the Tier 3 viewer modal **must** run recursive traversal on loaded GLTF/GLB scenes calling `geometry.dispose()`, `material.dispose()`, and texture `.dispose()`, plus `gl.dispose()` cleanup on canvas teardown.
- **Zero Scroll Interference (`AC-004`):** Mount 3D inspection inside a dedicated bounded stage/modal capturing pointer/drag/zoom strictly while open, paired with visible `Reset View`, hotspot selector buttons (keyboard-focusable), and `Close` / `Escape` restoring normal page scroll seamlessly.
- **Mandatory 2D Fallback (`PRD-FUNC-006`, `PRD-PERF-005`):** When WebGL is unavailable, context creation fails, or verified 3D geometry is missing (`OD-011`), show high-resolution archival card photography + labeled architectural cutaway diagrams cleanly.

---

## 7. Asset and Media Architecture

| Asset Type | Technical Delivery Format (`PROPOSED`) | Loading & Optimization Behavior | Provenance & Exclusion Guard (`AC-007`) |
| --- | --- | --- | --- |
| **Historical Photos & Founder Portraits** | Responsive AVIF / WebP with crisp JPEG fallback (`<picture>` / `srcset`) | Eager + `fetchPriority="high"` for Opening/above-the-fold stills; `loading="lazy"` + explicit `width`/`height` (`aspect-ratio`) below fold to prevent CLS | Tagged `Authentic` with archived `sourceId` + `licenseStatus` in `src/data/assetsManifest.ts` (`PRD-CONTENT-002`, `PRD-CONTENT-003`, `OD-011`, future `HISTORICAL_SOURCE_POLICY.md`) |
| **GPU Product Imagery (Tier 2 / Collection)** | Clean darkroom cutouts / neutral-toned stills (`WebP` + `PNG`/`JPEG`) | `loading="lazy"` along horizontal timeline pre-buffer window; crisp decoded placeholders | Never substituted with mislabeled hardware cards or retail stock badges (`PRD-CONTENT-002`, `PRD-FUNC-006`) |
| **Hero & Chapter Threshold Video** | Self-hosted / CDN-controlled compressed `MP4 (H.264)` (+ optional `WebM` VP9/AV1) under `public/media/video/` | Immediate `poster` still frame rendered synchronously; `muted loop playsInline` with graceful fallback when autoplay is constrained (`EXPERIENCE_SPECIFICATION.md` §7); paused cleanly when off-screen via `IntersectionObserver` or reduced motion/pause toggle | Zero brittle external iframe/oEmbed scripts; dark scrim validated WCAG 2.2 AA on brightest frames (`OD-011` licensing) |
| **Video Posters & Static Fallbacks** | Matched WebP/JPEG poster still (`16:9` / viewport framing) | Eager preloaded alongside hero container so slow connections never display black video rectangles | Mandatory for every video entry in asset manifest (`PRD-FUNC-004`) |
| **SVG Diagrams & Schematics (`Ch 04`)** | Clean SVGO-optimized vector paths inline in React SVG (`Oswald` labels) | Zero network delay (inlined/bundled chunks); accessible `<title>`/`<desc>` descriptions | Marked `Technical Interpretation` / `Illustrative Schematic` (`PRD-CONTENT-002`) |
| **3D Models & Textures (`Tier 3`)** | Single binary `GLB` with Draco/meshopt geometry + compressed WebP/KTX2 PBR textures (`public/media/models/`) | Lazy-fetched only on Tier 3 inspect activation (`AbortController` support on cancel) | Verified reference hardware geometry only under `OD-011` & future `HISTORICAL_SOURCE_POLICY.md` (`PRD-FUNC-006`); never AI-invented silhouettes |
| **Typography (`Space Grotesk`, `Manrope`, `Oswald`)** | Self-hosted subsetted `.woff2` files in `public/fonts/` or `src/assets/fonts/` (Prototype 01 direction) | `@font-face` with `font-display: swap` + preloaded critical display/body weights so FOUT/FOIT stays minimal | Zero unvetted third-party CDN tracking calls; Prototype 01 font trio only (`PRD-VIS-003`) |
| **Research Screenshots (`documentation/research/`)** | Local non-normative files excluded via `.gitignore` | **Hard Build Firewall:** Vite config/TypeScript root limited to `src/` + `public/`; pre-acceptance build check asserts zero `documentation/research/` paths or binaries inside `dist/` | Mandatory compliance with `AC-007` & `PRD-CONTENT-004` |

---

## 8. Performance and Accessibility Architecture

Because no application code or production bundle exists today, **zero runtime metrics have been measured yet (`UNTESTED`)**. Unsupported numeric thresholds remain explicitly classified **`OPEN` (`OD-010`)** to prevent arbitrary numbers from posing as verified specs.

| Domain | Architecture Standard / Proposed Target | Validation Method (Production `dist/` + `preview`) | Current Measured Result |
| --- | --- | --- | --- |
| **Initial Loading & Fonts** | Lean core shell (`React` + `Vite` CSS Modules + GSAP only initially); preloaded Hero poster & subsetted `.woff2` fonts; defer 3D/D3 chunks | Chrome/Playwright MCP network waterfall & cold-cache preview load check (`4173`/`4174`) | `UNTESTED` (`OPEN` budgets `OD-010`) |
| **LCP, INP & CLS** | Explicit aspect ratios on all media/containers (`CLS` minimization); immediate hero poster before video decode (`LCP`); lightweight click handlers (`INP`) | Measure during **Prototype 00 / 01** on `vite build` output with CPU throttling (`4x–6x`) to offset host `RX 6650 XT` bias (`ENVIRONMENT_STRATEGY.md` §6) | `UNTESTED` (`OPEN` quantitative targets `OD-010`) |
| **JavaScript Bundle Size** | Code-split Tier 3 (`Three.js`/`R3F`) and deferred `D3` strictly out of main entry chunk; track gzipped initial chunk sizes cleanly across milestones | Inspect Vite rollup bundle manifest (`dist/assets/*.js`) after each build; calibrate concrete KB budget during Prototype 01 | `UNTESTED` (`OPEN` KB cap `OD-010`) |
| **Video Loading & Playback** | Stream compressed `MP4`, pause when outside viewport (`IntersectionObserver`), expose accessible pause toggle (`DESIGN_SYSTEM.md` §5) | Verify decode timing, zero stutter, and off-screen `<video>.paused === true` in Playwright MCP | `UNTESTED` (`OPEN` bitrate cap `OD-010`) |
| **Animation Performance** | Restrict GSAP tweens to GPU-composited `transform`/`opacity`; zero layout reads inside scroll ticks; 60 FPS treated as evaluation goal, not blanket promise | Chrome DevTools Performance trace during Ch 03 horizontal scrub & Opening under throttled CPU | `UNTESTED` |
| **3D Resource & Memory Cleanup** | Single on-demand `<Canvas frameloop="demand">` per open Tier 3 modal; full recursive disposal of `<primitive>` resources + canvas teardown on close | DevTools Memory heap snapshot & `renderer.info.memory` before open / after 3 open-close cycles (`geometries === 0`, `textures === 0`) | `UNTESTED` (`OPEN` poly/texture caps `OD-010`) |
| **Responsive Behavior** | Desktop (`1280px–1920px`) & Tablet (`768px–1024px`) primary validation + Mobile (`375px–430px`) vertical timeline conversion (`PRD-FUNC-005`) | Playwright MCP `browser_resize` matrix verifying zero unwanted `scrollWidth > clientWidth` horizontal traps | `UNTESTED` |
| **Keyboard Navigation** | Semantic landmarks (`main`, `nav`, `section`, `h1–h3`), high-contrast `:focus-visible`, modal focus trapping & `Escape` exit (`PRD-PERF-002`) | Keyboard-only traversal (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`) in Playwright MCP across nav, `Skip Intro`, timeline steps & 3D modal | `UNTESTED` |
| **Reduced Motion (`AC-010`)** | `gsap.matchMedia()` `(prefers-reduced-motion: reduce)` disables tunnel scaling, parallax, pin scrubbing & particle drift without hiding narrative or imagery | Playwright MCP `browser_emulate_media` (`reducedMotion: 'reduce'`) + toggle verification | `UNTESTED` |
| **WCAG 2.2 Level AA Contrast** | `4.5:1` normal text, `3:1` large text (`>= 24px` / `>= 18.67px bold`), `3:1` UI controls — **validated on brightest & most complex actual video frames**, never assuming static scrim opacity alone | Pixel contrast sampling across brightest hero/chapter video stills & hairline navigation controls | `UNTESTED` |

### How Open Quantitative Thresholds (`OD-010`) Will Be Established
1. **Prototype 00 Baseline:** Measure unthrottled & CPU-throttled (`4x`) `LCP`, `CLS`, `TBT`/`INP`, and initial JS/video transfer sizes on the production `preview` build (`4174`).
2. **Prototype 01 Refinement:** Lock concrete numeric targets (KB bundle ceiling, MP4 bitrate/duration ceiling, 3D triangle/texture cap, target Core Web Vitals) into a subsequent approved revision (for example, `TECHNICAL_ARCHITECTURE.md` v1.1) based on real observed measurements reviewed by the Design & Technical Advisor.

---

## 9. Error Handling and Fallback Strategy

SILICON's documentary narrative and historical media must remain intact under degraded conditions:

| Failure / Constraint Scenario | Expected System Behavior & Fallback UI | Recovery / User Control |
| --- | --- | --- |
| **1. Video Cannot Load (`onError` / codec unsupported)** | Hide broken `<video>` cleanly (`aria-hidden`) and keep its matched high-contrast `poster` still image + adaptive scrim visible behind hero/chapter headings (`PRD-FUNC-004`). | Zero blank black screens or broken player icons; narrative reading proceeds uninterrupted. |
| **2. WebGL Unavailable / Context Lost (`webglcontextlost`)** | `detectWebGL()` probe skips lazy `<Canvas>` mount (or swaps on context loss) and renders curated high-resolution Tier 3 archival GPU photography + labeled 2D structural schematic view (`PRD-PERF-005`, `PRD-FUNC-006`). | Inform visitor succinctly (*"3D inspection unavailable on this device — showing archival cutaway & specs"*) with clean modal close (`Escape`). |
| **3. 3D Model Fails to Load (`GLB` 404 / network error)** | Viewer `Suspense` + localized `ViewerErrorBoundary` switches gracefully to Tier 3 archival GPU gallery & annotated 2D callout view rather than crashing the chapter (`PRD-FUNC-006`). | Offer `Retry` button for transient network blips plus clear `Close` action restoring page scroll. |
| **4. Missing Browser Feature** | Guard `IntersectionObserver`, `ResizeObserver`, and WebGL checks before execution; where `IntersectionObserver` is absent, mark reveals visible immediately (`opacity: 1`) instead of hiding prose at `opacity: 0`. | Guarantees 100% readable prose and navigation across degraded user agents. |
| **5. JavaScript Component Error (`ErrorBoundary`)** | Wrap root `App` plus isolated chapter/modal boundaries (`Tier3ViewerModal`, optional particle canvas) so localized UI faults render clean monochrome recovery card without breaking other chapters. | Preserve navigation to unaffected chapters and log structured error details during dev/preview. |
| **6. Motion Disabled (`prefers-reduced-motion` / UI Toggle)** | Disable auto-playing Hero montage drift, tunnel zoom, scroll-pinned scrubbing, and ambient canvas animations immediately via `gsap.matchMedia()`; display crisp static hero frame and vertical timeline flow (`AC-010`). | Full keyboard & mouse access to every milestone, technical note, and optional stepped hardware views. |
| **7. Delayed / Slow Media Loading** | Reserve deterministic container proportions (`aspect-ratio`) matching SILICON's dark monochrome surface tokens (for example, provisional `--bg-charcoal` / `--bg-void` in [DESIGN_SYSTEM.md](../02-design/DESIGN_SYSTEM.md) §2.2) + immediate poster images; avoid blocking navigation/text render behind global preloader spinners (`Reject` full blocking gates after Stage 1). | Visitor reads headlines and navigates immediately while below-fold images stream silently. |

---

## 10. Proposed Application Directory Structure *(Blueprint Only — Not Created)*

When scaffolding is explicitly authorized in an isolated **Experiment** workspace ([ENVIRONMENT_STRATEGY.md](./ENVIRONMENT_STRATEGY.md) §3), follow this flat, readable structure (avoiding redundant abstraction folders):

```text
SILICON/ *(inside authorized Experiment / Primary workspace root)*
├── documentation/                     # Existing normative Layers 1–6 & non-normative research/
├── public/
│   ├── fonts/                         # Self-hosted WOFF2 font subset files (Space Grotesk, Manrope, Oswald)
│   └── media/
│       ├── video/                     # Self-hosted cleared MP4/WebM + immediate poster frames
│       └── models/                    # Lazy-loaded verified Tier 3 GLB + PBR textures (deferred past Prototype 00)
├── src/
│   ├── app/                           # App.tsx, ErrorBoundary.tsx, ExperiencePreferencesContext.tsx
│   ├── chapters/                      # OpeningSequence/, Chapter01..Chapter05 section orchestrators
│   ├── components/
│   │   ├── Editorial/                 # NarrativeBeat, EditorialSpread, MediaFigure, TechnicalExplainer
│   │   ├── Media/                     # VideoBackdrop, SchematicDiagram, ChapterThreshold
│   │   └── Navigation/                # MinimalLineNav, SkipIntroControl, ProgressIndicator
│   ├── timeline/                      # Ch 03 unified axis, StartFromPresentController, Tier 1/2/3 cards, IconicCollection
│   ├── viewer3d/                      # Lazy-loaded Tier3Modal, ViewerCanvas (frameloop="demand"), SchematicFallback (deferred)
│   ├── data/                          # chapters.ts, eras.ts, timelineEntries.ts, architectures.ts, assetsManifest.ts, sources.ts
│   ├── motion/                        # gsapSetup.ts (ScrollTrigger registration), matchMediaRules.ts, openingTimelines.ts
│   ├── styles/                        # reset.css, tokens.css, typography.css, global.css + component *.module.css
│   ├── utils/                         # webglSupport.ts, reducedMotion.ts, focusTrap.ts, manifestCheck.ts
│   ├── main.tsx
│   └── vite-env.d.ts
├── index.html
├── package.json                       # Includes "typecheck": "tsc --noEmit", "build": "vite build" (not yet created)
├── tsconfig.json                      # strict: true
└── vite.config.ts                     # strictPort: true, assetsInclude for future GLB/GLTF
```

**Why This Fits SILICON:**
- Every folder maps cleanly to SILICON's actual architectural boundaries (Editorial, Timeline, Selective Lazy 3D, Motion Ownership, and Provenance Data) so removing or iterating an unapproved Prototype 00/01 experiment never tangles unrelated chapters.
- **Zero premature directories or files** (such as `services/`, `store/`, `repositories/`, `cms/`, or test harnesses) exist before a demonstrated prototype requirement calls for them.

---

## 11. Decision Register (`CONFIRMED` / `PROPOSED` / `DEFERRED` / `OPEN`)

> **Formalization Boundary:** Promoting this document to `APPROVED v1.0` formalizes the architectural direction without authorizing dependency installation or implementation and without silently promoting `PROPOSED`, `DEFERRED`, or `OPEN` entries to `CONFIRMED`. Experience-affecting packages (including GSAP, optional Motion, Lenis, and future Three.js/R3F) remain gated on explicit Creative Director approval before any installation.

| ID | Topic | Architectural Decision / Direction | Classification | Owner | Gate / Validation Path |
| --- | --- | --- | --- | --- | --- |
| `ARCH-001` | Existing Approved Architecture Inputs | Layers 1–4 (`MASTER_PROJECT_INSTRUCTION.md` v1.2, `PRD.md` v1.0, `DESIGN_SYSTEM.md` v1.0, `EXPERIENCE_SPECIFICATION.md` v1.0, `EDITORIAL_FRAMEWORK.md` v1.0, `CHAPTER_CONTENT_FRAMEWORK.md` v1.0) & [ENVIRONMENT_STRATEGY.md](./ENVIRONMENT_STRATEGY.md) v1.0 (`APPROVED`, `ENV-001`–`ENV-018`) form the governing baseline | `CONFIRMED` | Creative Director + Advisor | Approved Baseline Docs |
| `ARCH-002` | Core Application Stack | Use **React (`19.x` target) + TypeScript (`strict`) + Vite + Vanilla CSS / CSS Modules** | `PROPOSED` | Design & Technical Advisor | Technical Advisor Approval |
| `ARCH-003` | Modular 10-Area Separation | Organize app into Shell, Navigation, Chapters, Editorial, Timeline, Lazy 3D Viewer, Media Components, Data, Motion & Utils without over-fragmentation | `PROPOSED` | Design & Technical Advisor | Technical Advisor Approval |
| `ARCH-004` | Primary Motion Stack (`GSAP`) | Adopt **GSAP Core, Timeline, ScrollTrigger & `@gsap/react` (`useGSAP` + `contextSafe`)** as primary orchestrated motion engine; CSS transitions handle simple hovers/focus | `PROPOSED` | Creative Director + Advisor | Creative Director Approval *(experience-affecting dep)* + Prototype Validation |
| `ARCH-005` | Single-Controller Enforcement | Prohibit multiple motion libraries/transitions from mutating the same DOM/WebGL element or CSS property simultaneously (`PRD-TECH-002`); keep `Motion` (`OPTIONAL`) unbundled | `PROPOSED` | Design & Technical Advisor | Technical Advisor Approval + `AC-009` |
| `ARCH-006` | Typed Local Data Modules | Store chapters, eras, unified NVIDIA + ATI/AMD timeline, schematics & provenance manifests in local TS modules (`src/data/`); reject CMS/DB/backend (`PRD` §17) | `PROPOSED` | Design & Technical Advisor | Technical Advisor Approval |
| `ARCH-007` | Five-Tier Epistemic Schema Gate | Type editorial/timeline records with `EDITORIAL_FRAMEWORK.md` §5 classifications, excluding `unverified_research_required` records from rendered UI | `PROPOSED` | Creative Director + Advisor | Technical Advisor Approval + Editorial Alignment |
| `ARCH-008` | Self-Hosted Media + `AC-007` Firewall | Deliver compressed self-hosted MP4/WebM + posters, responsive AVIF/WebP, subsetted `.woff2` fonts (`Space Grotesk`, `Manrope`, `Oswald`), and enforce zero `documentation/research/` leakage into `dist/` | `PROPOSED` | Design & Technical Advisor | `AC-007` Build Audit + Technical Advisor Approval |
| `ARCH-009` | 7-Scenario Error & Fallback Boundaries | Implement `VideoBackdrop` poster fallback, chapter/viewer `ErrorBoundary`, WebGL probe fallback to 2D schematics, `IntersectionObserver` guard & reduced-motion static parity | `PROPOSED` | Design & Technical Advisor | Technical Advisor Approval + Prototype Browser Test |
| `ARCH-010` | Accessibility & Contrast Architecture | Structural landmarks, modal focus traps + `Escape`, `gsap.matchMedia()` `(prefers-reduced-motion: reduce)` parity (`AC-010`), WCAG 2.2 AA validation against brightest video frames | `PROPOSED` | Creative Director + Advisor | Technical Advisor Approval + Playwright Check |
| `ARCH-011` | Production Verification Workflow | Validate static builds cleanly via dedicated `npm run typecheck`, `vite build`, strict-port `preview` (`4173`/`4174`), and bundle `dist/` verification ([ENVIRONMENT_STRATEGY.md](./ENVIRONMENT_STRATEGY.md) `ENV-008`, `ENV-009`) | `PROPOSED` | Design & Technical Advisor | Technical Advisor Approval |
| `ARCH-012` | `D3.js` Data Visualization (`OD-009`) | Do **not** install for Prototype 00/01; defer modular ES math packages (`d3-scale`/`d3-shape` inside React `<svg>`) until Chapter 04 quantitative diagrams exceed native SVG or simpler alternatives (`PRD-TECH-001`) | `DEFERRED` | Design & Technical Advisor | Technical Advisor Approval *(when Ch 04 begins)* |
| `ARCH-013` | Selective 3D Tooling Evaluation (`Three.js` + `R3F`, `OD-009`) | Defer `three` & `@react-three/fiber` past Prototype 00 (`PRD-TECH-001`, `PRD-CH03-004`, `PRD-FUNC-003`); adopt selectively only when justified by narrative/educational 3D needs using lazy loading, `<Canvas frameloop="demand">`, explicit `<primitive>` disposal, and 2D fallback (`PRD-PERF-005`) — separately contingent on verified historical 3D assets (`ARCH-020` / `OD-011`) | `DEFERRED` | Creative Director + Advisor | Creative Director Approval *(3D dependency)* + Technical Evaluation (`OD-009`) |
| `ARCH-014` | Native Scroll vs. `Lenis` (`OD-009`) | Test native browser scroll + `ScrollTrigger` first (`EXPERIENCE_SPECIFICATION.md` §2.2); keep `Lenis` `OPEN` until an isolated prototype demonstrates genuine experiential need (`PRD-TECH-001`) | `OPEN` | Design & Technical Advisor + Creative Director *(UX)* | Prototype 00/01 Validation + Creative Director Approval |
| `ARCH-015` | Opening Sequence Execution (`OD-005`) | Validate 4-stage timing, frame expansion/tunnel geometry, camera motion, montage pacing & `Skip Intro` placement (`4-stage structure already Prototype Direction`) | `OPEN` | Creative Director (+ Advisor) | Prototype 00 Validation + Creative Director Approval |
| `ARCH-016` | *Start from the Present* & Ch 03 Pacing (`OD-003`) | Validate Ch 03 *Start from the Present* rewind transition, horizontal pin speed, end-boundary release & upward reverse flow (`AC-003`) across Desktop/Tablet/Mobile | `OPEN` | Creative Director (+ Advisor) | Prototype 01 Validation + Creative Director Approval |
| `ARCH-017` | Silicon Particle Field (`OD-007`) | Decide inclusion, chapter scope, visual opacity/density tuning & off-screen `IntersectionObserver` pause behavior (`Prototype Direction` exploration only) | `OPEN` | Creative Director | Prototype Validation + Creative Director Approval |
| `ARCH-018` | Quantitative Perf & Fallback Thresholds (`OD-010`) | Measure real production `LCP`/`INP`/`CLS`, bundle KB caps, video bitrate caps & 3D polygon/texture limits during Prototype 00/01 before locking numeric targets | `OPEN` | Design & Technical Advisor | Prototype 00/01 Empirical Profiling |
| `ARCH-019` | Prototype 00 vs. 01 Boundary (`OD-008`) | Confirm exact deliverables & acceptance gates separating initial visual prototype (`Prototype 00`) from expanded multi-chapter prototype (`Prototype 01`) | `OPEN` | Creative Director + Advisor | Pre-Prototype Authorization Gate |
| `ARCH-020` | Historical Source Policy & Asset Provenance (`OD-011`) | Author `03-editorial/HISTORICAL_SOURCE_POLICY.md` (`PLANNED — NOT YET CREATED`, `ENV-018`) prior to research-dependent historical verification and permanent archival photo, footage, Tier 1–3 roster, and 3D asset sourcing (`PRD-CONTENT-001`, `PRD-CONTENT-003`, `PRD-CH03-006`) | `OPEN` | Creative Director + Advisor | Dedicated Task *(Editorial Policy + Historical Research)* |
