# SILICON — Product Requirements Document (PRD)

- **Status:** APPROVED
- **Version:** 1.0
- **Layer:** Layer 2 — Product Authority (`01-product/`)
- **Source:** Synthesized from `MASTER_PROJECT_INSTRUCTION.md` v1.1, Task 05 findings (`47/50 PASSED WITH CONDITIONS`), and Task 06–06.2 Product Direction; approved in Task 07 Phase 0
- **Authority:** Approved by Creative Director (Task 07 Phase 0)
- **Phase:** Foundation, Documentation Integration, and Product Understanding

---

## 1. Document Metadata and Status

This PRD translates SILICON's product context ([MASTER_PROJECT_CONTEXT.md](./MASTER_PROJECT_CONTEXT.md)) and philosophy ([PRODUCT_PHILOSOPHY.md](./PRODUCT_PHILOSOPHY.md)) into identifiable requirements and observable acceptance criteria.

- **Document Lifecycle Rule:** This PRD is **`APPROVED` (`1.0`)** by the Creative Director as Layer 2 Product Authority. Approval of this document does not by itself authorize frontend initialization, package installation, or prototype coding without explicit phase/task authorization.

### Requirement Classification Legend

Every numbered requirement carries one explicit maturity classification:

| Tag | Meaning |
| --- | --- |
| `ESTABLISHED` | Directly supported by previously established SILICON decisions and `MASTER_PROJECT_INSTRUCTION.md` v1.1. |
| `PROTOTYPE DIRECTION` | Direction agreed for initial prototype validation (e.g., Prototype 01), with implementation details open to refinement after visual validation. |
| `PROVISIONAL` | Intended direction designated for exploration, design detailing, or isolated prototype validation. |
| `OPEN DECISION` | Unresolved scope, threshold, or design/implementation detail requiring clarification, prototype validation, or explicit Creative Director approval. |
| `RESEARCH REQUIRED` | Historical fact, technical claim, asset provenance, or curation detail requiring credible external verification. |

---

## 2. Product Overview

SILICON is an interactive digital documentary tracing the technological evolution of GPUs, uniting **NVIDIA** and **ATI Technologies / AMD Radeon** along one historical narrative guided by *"Products are milestones. Technology is the story."* See [MASTER_PROJECT_CONTEXT.md](./MASTER_PROJECT_CONTEXT.md) for full product context and [PRODUCT_PHILOSOPHY.md](./PRODUCT_PHILOSOPHY.md) for governing rationale.

---

## 3. Product Goals

| ID | Requirement | Classification |
| --- | --- | --- |
| `PRD-CORE-001` | Deliver an interactive web documentary communicating GPU technological evolution from early computer graphics to emerging compute frontiers. | `ESTABLISHED` |
| `PRD-CORE-002` | Present NVIDIA and ATI Technologies / AMD Radeon milestones within one integrated narrative showing why breakthroughs mattered and how they influenced later generations. | `ESTABLISHED` |
| `PRD-CORE-003` | Prioritize visual communication and editorial clarity over raw text volume or tabular hardware benchmarks, while retaining necessary historical context. | `ESTABLISHED` |
| `PRD-CORE-004` | Enforce historical authenticity and asset provenance across all prose, specs, dates, and imagery. | `ESTABLISHED` |
| `PRD-CORE-005` | Support iterative validation via isolated visual prototypes in **Experiment** prior to any promotion to **Primary**. | `ESTABLISHED` |

---

## 4. Non-Goals

SILICON explicitly **excludes** the following product behaviors (`ESTABLISHED`):

- Functioning as a sortable/filterable retail GPU catalog or SKU database.
- Publishing synthetic/game hardware benchmark leaderboards or buying guides.
- Operating as a live hardware news feed or tech review blog.
- Supporting e-commerce, pricing comparisons, or affiliate links.
- Adopting generic corporate/SaaS landing page structures, promotional pricing grids, or AI-cliché HUD visuals.

---

## 5. Target Audience and User Assumptions

| ID | Requirement / Assumption | Classification |
| --- | --- | --- |
| `PRD-AUD-001` | The experience must remain intelligible and engaging to curious visitors exploring GPU history and engineering without requiring prior hardware-benchmark expertise. | `ESTABLISHED` |
| `PRD-AUD-002` | Primary vs secondary persona prioritization (e.g., general design/tech-interested readers vs computer graphics practitioners) must be defined before finalizing editorial depth. | `OPEN DECISION` |
| `PRD-AUD-003` | Target reading-level assumptions, primary documentary language (English vs bilingual/Indonesian), and technical depth calibration remain unvalidated assumptions. | `OPEN DECISION` |

---

## 6. Core User Experience

| ID | Requirement | Classification |
| --- | --- | --- |
| `PRD-EXP-001` | Visitors progress through a cohesive documentary arc consisting of a controlled Opening Sequence followed sequentially by Chapters 01 through 05. | `ESTABLISHED` |
| `PRD-EXP-002` | Experience navigation must allow orientation across chapters without persistent conventional nav bars obscuring editorial content. | `ESTABLISHED` |
| `PRD-EXP-003` | Every interactive moment (scroll progression, timeline browsing, diagrams, selective 3D hardware view) must serve narrative comprehension, spatial understanding, or usability. | `ESTABLISHED` |
| `PRD-EXP-004` | Visual storytelling takes precedence where concepts communicate faster visually, without stripping essential context or editorial explanation. | `ESTABLISHED` |
| `PRD-EXP-005` | The exact balance between linear guided tour vs free random-access chapter jumping across Chapters 01–05 requires interface detailing. | `OPEN DECISION` |

---

## 7. Documentary Chapter Requirements

| ID | Chapter | Requirement | Classification |
| --- | --- | --- | --- |
| `PRD-CH01-001` | Ch 01 — The Beginning | Establish why computer graphics became essential across computing before introducing GPU companies and hardware history. | `ESTABLISHED` |
| `PRD-CH01-002` | Ch 01 — The Beginning | Finalize curated topics among early graphics, visual computing, gaming, CGI/VFX, 3D design, and simulation with verified examples. | `PROVISIONAL` / `RESEARCH REQUIRED` |
| `PRD-CH02-001` | Ch 02 — The Minds Behind | Introduce NVIDIA founders (Jensen Huang, Chris Malachowsky, Curtis Priem) and ATI founders (Lee Ka Lau, Benny Lau, Kwok Yuen Ho / K.Y. Ho), focusing on origins, founding context, and early vision. | `ESTABLISHED` |
| `PRD-CH02-002` | Ch 02 — The Minds Behind | Present ATI's historical transition following acquisition by AMD in 2006 concisely without turning into lengthy biographies. | `ESTABLISHED` / `RESEARCH REQUIRED` |
| `PRD-CH03-001` | Ch 03 — The Evolution | Present GPU evolution chronologically within one shared timeline encompassing both NVIDIA and ATI / AMD Radeon—never as two split catalogs. | `ESTABLISHED` |
| `PRD-CH03-002` | Ch 03 — The Evolution | Structure chronological eras around the six provisional periods: (1) Before the GPU, (2) The Rise of 3D Graphics, (3) The GPU Revolution, (4) The Parallel Era, (5) The Real-Time Revolution, (6) Beyond Graphics. | `PROVISIONAL` / `RESEARCH REQUIRED` *(pending historical & editorial validation)* |
| `PRD-CH03-003` | Ch 03 — The Evolution | Open Chapter 03 from the present, move backward toward the origins, and then proceed chronologically forward; visual transition, pacing, reversal choreography, and navigation mechanics are validated via prototyping. | `ESTABLISHED` narrative direction *(visual transition, pacing, reversal choreography & navigation mechanics subject to prototype validation)* |
| `PRD-CH03-004` | Ch 03 — The Evolution | Organize GPU presentation into three tiers: **Tier 1** (year, generation, short contextual preview), **Tier 2** (important GPUs with imagery, editorial explanation, and technological significance), and **Tier 3** (selected iconic GPUs with realistic interactive 3D exploration when justified). | `ESTABLISHED` |
| `PRD-CH03-005` | Ch 03 — The Evolution | Include an editorial grid / masonry **Iconic GPU Collection** inside Chapter 03 as an interactive browsing variation from the horizontal timeline (object-focused inspiration only; no copied identity). | `PROVISIONAL` |
| `PRD-CH03-006` | Ch 03 — The Evolution | Verify exact GPU inclusion list across Tiers 1–3, release years, architectural milestones, and 3D hardware assets. | `RESEARCH REQUIRED` |
| `PRD-CH04-001` | Ch 04 — The Architecture | Explain internal GPU operation across core concepts (GPU architecture, parallel processing, shader architecture, memory/VRAM, rendering pipeline, ray tracing) using visual diagrams and meaningful interactive explanations while avoiding unnecessary jargon. | `ESTABLISHED` / `RESEARCH REQUIRED` |
| `PRD-CH05-001` | Ch 05 — The Next Frontier | Conclude the documentary by connecting historical/architectural evolution to future directions (AI acceleration, neural rendering, generative AI, real-time simulation, advanced graphics computing) without unsupported predictions. | `ESTABLISHED` / `RESEARCH REQUIRED` |

---

## 8. Core Functional Requirements

| ID | Requirement | Classification |
| --- | --- | --- |
| `PRD-FUNC-001` | Support continuous chronological navigation across chapters and timeline milestones, including **reverse navigation** back to earlier sections/eras. | `ESTABLISHED` |
| `PRD-FUNC-002` | Horizontal timeline exploration driven by vertical scroll must cleanly release scroll control back to vertical document flow at both entry and exit ends without trapping users. | `ESTABLISHED` |
| `PRD-FUNC-003` | Selective 3D hardware inspection (Tier 3) must expose explicit enter/exit or pointer/drag isolation so 3D manipulation does not hijack or conflict with page scrolling. | `ESTABLISHED` |
| `PRD-FUNC-004` | Degrade gracefully when enhanced media (fullscreen video hero, optional WebGL 3D, or particle field) is unavailable or reduced-motion is enabled, preserving full documentary readability. | `PROVISIONAL` |
| `PRD-FUNC-005` | Support responsive layout adaptation across desktop and narrower viewports without losing editorial hierarchy or horizontal-timeline reachability. | `OPEN DECISION` *(exact mobile/tablet interaction adaptation strategy)* |
| `PRD-FUNC-006` | Never display placeholder fabricated specs or unverified imagery when an archival asset is missing; keep missing Tier 3 3D assets cleanly scoped out until verified. | `ESTABLISHED` |

---

## 9. Interaction Requirements

| ID | Requirement | Classification |
| --- | --- | --- |
| `PRD-UX-001` | **Opening Sequence:** Follow four conceptual stages—(1) Minimal SILICON loading screen -> (2) Expanding Frame / 3D Tunnel transition -> (3) Cinematic montage -> (4) Fullscreen Video Hero with dark overlay and directional typewriter-inspired `SILICON` reveal. | `PROTOTYPE DIRECTION` for the 4-stage structure; `OPEN DECISION` for exact animation timing/duration, tunnel/frame geometry, camera movement, transition mechanics, skip/replay behavior, and technical implementation |
| `PRD-UX-002` | **Minimal Line-Based Navigation:** Provide an unobtrusive line-based orientation system featuring a small `SILICON` mark, thin progress line, minimal contextual chapter labels when needed, and contextual controls without a persistent conventional menu bar. | `ESTABLISHED` direction / `OPEN DECISION` exact UI spec |
| `PRD-UX-003` | **Hybrid Scroll Behavior:** Combine guided, controlled transitions during opening and chapter boundaries with natural vertical scrolling in editorial sections and scroll-linked horizontal movement in timeline segments. | `ESTABLISHED` |
| `PRD-UX-004` | **Four-Level Motion Hierarchy:** Structure animation behavior into (1) Cinematic motion, (2) Storytelling motion, (3) Object interaction, and (4) Micro-interaction—using GSAP as primary motion engine and native CSS for simple UI states. | `PROVISIONAL` |
| `PRD-UX-005` | **Silicon Particle Field Background:** Explore an understated circuit-inspired ambient backdrop (subtle geometric particles, fine traces, small nodes, monochrome palette, gentle cursor response, ambient drift), applied selectively rather than forced onto every chapter; the prototype must validate its actual visual and experiential value before any broader implementation decision. | `PROTOTYPE DIRECTION` for exploration direction; `OPEN DECISION` for whether, where, and how it should be implemented across chapters |
| `PRD-UX-006` | **Navigation Entry Safeguards:** Ensure visitors returning to the site or wanting direct chapter access are not blocked behind long unskippable sequences (exact skip control behavior requires specification). | `OPEN DECISION` |

---

## 10. Content and Historical Requirements

| ID | Requirement | Classification |
| --- | --- | --- |
| `PRD-CONTENT-001` | All historical claims, dates, company milestones, and architectural specifications across Chapters 01–05 must undergo curated external verification before inclusion. | `RESEARCH REQUIRED` |
| `PRD-CONTENT-002` | Every historical photograph or hardware render must be either authentic archival media or explicitly labeled illustrative; AI-generated imagery must never be represented as authentic archival evidence. | `ESTABLISHED` |
| `PRD-CONTENT-003` | Every visual, video, and 3D asset must maintain documented narrative purpose, source provenance, and licensing status governed by future `03-editorial/HISTORICAL_SOURCE_POLICY.md`. | `ESTABLISHED` |
| `PRD-CONTENT-004` | Third-party website captures stored under `documentation/research/` (`SYBIOSME`, `AD.BOUTIQUE`) must never appear in shipped site builds or public assets. | `ESTABLISHED` |
| `PRD-CONTENT-005` | Prose must remain concise, editorial, and free of unexplained engineering jargon or promotional marketing copy. | `ESTABLISHED` |

---

## 11. Visual and Experience Constraints

| ID | Requirement | Classification |
| --- | --- | --- |
| `PRD-VIS-001` | Enforce the `Dark Cinematic + Minimal Editorial` identity with a monochromatic core (`black`, `charcoal`, `gray`, `silver`), strong negative space, and intentional asymmetry. | `ESTABLISHED` |
| `PRD-VIS-002` | Restrict NVIDIA green and Radeon red strictly to historically relevant contexts; neither may act as SILICON's global brand accent. | `ESTABLISHED` |
| `PRD-VIS-003` | Use `Space Grotesk` (primary display), `Manrope` (body/UI), and `Oswald` (technical/condensed accents) for Prototype 01, without introducing extra font families without Creative Director approval. | `PROTOTYPE DIRECTION` *(Prototype 01 direction; not a permanent prohibition against future approved refinement)* |
| `PRD-VIS-004` | Modulate chapter atmosphere contextually while preserving site-wide editorial coherence (`Hybrid chapter atmospheres`). | `ESTABLISHED` concept / `OPEN DECISION` per-chapter spec |
| `PRD-VIS-005` | Prohibit all Anti AI-Slop patterns ([ANTI_SLOP_RULES.md](../00-governance/ANTI_SLOP_RULES.md)) and record the 5-question evaluation briefly in every visual prototype plan before implementation. | `ESTABLISHED` |

---

## 12. Technical Constraints

| ID | Requirement | Classification |
| --- | --- | --- |
| `PRD-TECH-001` | Proposed frontend direction consists of React, TypeScript, Vite, Vanilla CSS & CSS Modules, GSAP + ScrollTrigger (primary motion), optional Motion, under-evaluation Lenis, selective D3.js, and selective Three.js / R3F—none yet installed or implemented. | `PROVISIONAL` |
| `PRD-TECH-002` | Enforce single-controller animation discipline: two animation libraries (e.g., GSAP and Motion) must never animate the same DOM/WebGL element or CSS property simultaneously. | `ESTABLISHED` |
| `PRD-TECH-003` | Maintain strict isolation between **Primary** (approved baseline) and **Experiment** (unapproved prototypes), governed later in `04-architecture/ENVIRONMENT_STRATEGY.md`. | `ESTABLISHED` |
| `PRD-TECH-004` | Follow two-role dependency authorization: purely technical libraries require Design & Technical Advisor approval; UX/motion/visual/3D-affecting libraries require Creative Director approval; zero installs allowed during Foundation without explicit task authorization. | `ESTABLISHED` |
| `PRD-TECH-005` | Select the simplest reliable technical mechanism capable of delivering the approved visual result (`No Overengineering`). | `ESTABLISHED` |

---

## 13. Performance and Accessibility Considerations

| ID | Requirement | Classification |
| --- | --- | --- |
| `PRD-PERF-001` | Respect `prefers-reduced-motion` across opening transitions, montage playback, scroll choreography, particle fields, and 3D interactions. | `ESTABLISHED` |
| `PRD-PERF-002` | Ensure keyboard focus visibility, semantic document structure, accessible contrast on dark monochrome surfaces (especially thin line-based navigation), and text alternatives for visual/3D artifacts. | `ESTABLISHED` |
| `PRD-PERF-003` | Favor GPU-composited transforms/opacity and bounded media/3D resource lifecycles (proper disposal/lazy loading for Tier 3 scenes and hero footage). | `ESTABLISHED` |
| `PRD-PERF-004` | Define quantitative frame-rate targets, Core Web Vitals thresholds (LCP, INP, CLS), initial bundle limits, video bitrate budgets, and 3D polygon/texture budgets. | `OPEN DECISION` *(No arbitrary numeric thresholds invented)* |
| `PRD-PERF-005` | Define fallback behavior for low-power/no-WebGL environments when viewing Chapter 03 Tier 3 or Particle Field modules. | `OPEN DECISION` |

---

## 14. Acceptance Criteria

Each verification check below defines an observable, testable condition organized by **Verification Level** so prototype validation targets and implementation checks are evaluated without prematurely locking open creative or architectural details (quantitative performance thresholds remain `OPEN DECISION` until established in `04-architecture/TECHNICAL_ARCHITECTURE.md`):

| Criterion ID | Verification Level | Linked Requirements | Observable / Testable Verification Condition |
| --- | --- | --- | --- |
| `AC-001` | `Product-Level Acceptance` | `PRD-CORE-002`, `PRD-CH03-001`, `PRD-CH03-004` | Inspecting Chapter 03 data structure and UI shows NVIDIA and ATI/AMD entries ordered along one shared chronological axis organized into explicit Tier 1, Tier 2, and Tier 3 roles rather than brand-separated catalog tables. |
| `AC-002` | `Product-Level Acceptance` | `PRD-CORE-003`, `PRD-VIS-005` | Visual/prototype plan includes the brief written 5-question Anti AI-Slop evaluation; DOM/render inspection shows zero banned decorative glow orbs, SaaS pricing/hero cards, or fake HUD overlays. |
| `AC-003` | `Product-Level Acceptance` | `PRD-FUNC-001`, `PRD-FUNC-002` | Browser interaction check scrolling down into Chapter 03 timeline advances horizontally through milestones and releases cleanly to vertical flow past the end boundary; scrolling up reverses cleanly back out of the start boundary without scroll lock. |
| `AC-004` | `Product-Level Acceptance` | `PRD-FUNC-003`, `PRD-CH03-004` | Activating interactive 3D inspection on a Tier 3 GPU isolates pointer/drag rotation to the canvas or explicit control and provides a visible close/exit control returning clean scroll control to the page. |
| `AC-005` | `Prototype-Level Validation` | `PRD-UX-001` | Isolated Opening Sequence prototype demonstrates progression across the four agreed stages (`Loading -> Expanding Frame / 3D Tunnel -> Cinematic Montage -> Video Hero` with dark overlay and directional typewriter-inspired `SILICON` reveal), while leaving timing, geometry, camera motion, transition mechanics, and skip/replay rules open for Creative Director feedback. |
| `AC-006` | `Product-Level Acceptance` | `PRD-UX-002` | Navigation maintains unobtrusive, line-based chapter orientation (minimal `SILICON` identity, progress indication, contextual chapter labels/controls when needed) with zero persistent multi-link conventional header bar—without prematurely locking exact line dimensions or styling details. |
| `AC-007` | `Product-Level Acceptance` | `PRD-CONTENT-002`, `PRD-CONTENT-003`, `PRD-CONTENT-004` | Audit of asset manifest shows every displayed historical graphic includes source citation, license status, and `authentic` vs `illustrative` classification; zero files from `documentation/research/visual-references/` appear in build outputs. |
| `AC-008` | `Prototype-Level Validation` | `PRD-VIS-003` | Computed CSS font audit on Prototype 01 verifies only `Space Grotesk`, `Manrope`, and `Oswald` font families are loaded/applied (plus system fallback), without restricting future approved typography refinement. |
| `AC-009` | `Implementation-Specific Check` | `PRD-TECH-002` | Code inspection confirms no single element or animated CSS property is mutated concurrently by multiple motion engines (e.g., GSAP and Motion or CSS transitions on the same transform). |
| `AC-010` | `Implementation-Specific Check` | `PRD-PERF-001`, `PRD-PERF-002` | Enabling `prefers-reduced-motion: reduce` disables parallax/tunnel/ambient particle motion while leaving all chapter narrative, navigation, and static imagery readable and keyboard-operable; quantitative FPS, LCP, INP, CLS, bundle, video, and 3D thresholds remain `OPEN DECISION`. |

---

## 15. Dependencies and Risks

1. **Documentation Dependencies:** Layer 4 (`02-design/`, `03-editorial/`) and Layer 5 (`04-architecture/`) specifications must be authored before production implementation; isolated experiments require `04-architecture/ENVIRONMENT_STRATEGY.md`.
2. **External Asset & Research Risk:** Unavailability of cleared historical GPU photographs, licensed video montage footage, or accurate 3D GPU geometry could stall Chapter 01–03 prototypes unless scoped cleanly early.
3. **Reference Gap Risk:** Missing Lando Norris screenshots and undocumented references leave Iconic GPU Collection and additional visual inspirations partially underspecified.
4. **Scroll Choreography & UX Conflict Risk:** Hybrid vertical-to-horizontal scroll pinning and 3D canvas interactions risk jank, trapped mobile touch gestures, or accessibility regressions if not validated early in isolated experiments.
5. **Visual Scope Creep Risk:** Adding unapproved visual flourish (tunnel geometry, particle density, lighting effects) threatens both Anti AI-Slop compliance and frame stability.

---

## 16. Open Decisions

*(Distinguishes unresolved creative decisions from prototype-validated execution parameters without reopening already-established directions)*

| Open Decision ID | Question to Resolve | Linked Area | Resolution Path | Owner |
| --- | --- | --- | --- | --- |
| `OD-001` | Prioritize target audience segments and assumed technical literacy | Audience (`PRD-AUD-002/003`) | Creative Approval | Creative Director |
| `OD-002` | Confirm documentary primary language and localization scope | Content / Future | Creative Approval | Creative Director |
| `OD-003` | Validate Ch 03 "Start from the Present" visual transition, pacing, reversal choreography & navigation mechanics (`Prototype Validation`); confirm final 6 eras after historical research (`Research Required`) | Ch 03 (`PRD-CH03-002/003`) | Prototype Validation + Historical Research | Creative Director (+ Advisor) |
| `OD-004` | Supply Lando Norris screenshots and clarify status of any external sites not yet in `research/` | References / Iconic Collection | Creative Approval | Creative Director |
| `OD-005` | Specify Opening Sequence exact animation timing/duration, tunnel/frame geometry, camera movement, transition mechanics, skip/replay behavior, and technical implementation *(4-stage structure already `PROTOTYPE DIRECTION`)* | Opening (`PRD-UX-001/006`) | Prototype Validation + Creative Approval | Creative Director (+ Advisor) |
| `OD-006` | Define exact `Minimal line-based navigation` geometry, chapter jump rules, and mobile navigation | Navigation (`PRD-EXP-005`, `PRD-UX-002`) | Creative Approval + Prototype Validation | Creative Director |
| `OD-007` | Specify per-chapter visual atmosphere modulation & determine whether, where, and how Silicon Particle Field (`PROTOTYPE DIRECTION`) is implemented across chapters after prototype validation of visual and experiential value | Visuals (`PRD-UX-005`, `PRD-VIS-004`) | Prototype Validation + Creative Approval | Creative Director |
| `OD-008` | Define explicit scope boundary and acceptance criteria for Prototype 00 vs Prototype 01 | Workflow / Gate | Creative Approval + Technical Alignment | Creative Director + Advisor |
| `OD-009` | Evaluate native scroll vs Lenis and select visualization/3D tooling depth | Architecture (`PRD-TECH-001`) | Technical Evaluation + Prototype Validation | Design & Technical Advisor (+ Creative Director for scroll feel) |
| `OD-010` | Establish measurable performance budgets (FPS, LCP, INP, CLS, bundle size, video bitrate, 3D geometry/texture caps) & low-WebGL fallbacks | Perf (`PRD-PERF-004/005`) | Technical Evaluation | Design & Technical Advisor |
| `OD-011` | Complete research-dependent historical & asset curation: verified GPU release years and historical chronology; historical GPU generation roster including proposed Tier 1–3 classification; important architecture and technological milestones; authentic archival image and video sourcing (including licensing and attribution); and 3D asset sourcing and feasibility | Content / Chapters (`PRD-CH01-002`, `PRD-CH02-002`, `PRD-CH03-004`, `PRD-CH03-006`, `PRD-CH04-001`, `PRD-CH05-001`, `PRD-CONTENT-001`, `PRD-CONTENT-003`) | Historical Research + Technical Feasibility + Creative Approval | Creative Director + Curated Research (`03-editorial/`) + Advisor (3D feasibility) |

---

## 17. Out-of-Scope Features

During product definition and initial phases, the following are explicitly out of scope:

- User accounts, authentication, comments, or community forums.
- Live hardware price feeds, stock/availability APIs, or retailer integrations.
- Interactive user-submitted benchmark suites or overclocking calculators.
- CMS/admin dashboards unless separately justified in future architecture.
- Automated AI content generation pipelines for historical text or "archival" hardware images.

---

## 18. Future Considerations

- **Isolated Validation Sequence:** Controlled authoring of `04-architecture/ENVIRONMENT_STRATEGY.md` and explicit Creative Director authorization of Prototype 00 / Prototype 01 once Layer 4 initial direction and open decisions are clear.
- **Curated Archival & 3D Sourcing Program:** Systematic sourcing and licensing under future `03-editorial/HISTORICAL_SOURCE_POLICY.md`.
- **Accessibility & Localization Expansion:** Multi-language subtitle/editorial tracks (post-core specification, tracked as `OPEN DECISION`).
