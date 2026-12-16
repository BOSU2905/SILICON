# SILICON — Master Project Context

- **Status:** APPROVED
- **Version:** 1.0
- **Layer:** Layer 2 — Product Authority (`01-product/`)
- **Source:** Synthesized from `MASTER_PROJECT_INSTRUCTION.md` v1.1, Task 05 Product Understanding Test (`PASSED WITH CONDITIONS — 47/50`), and Task 06–06.2 Product Context; approved in Task 07 Phase 0
- **Authority:** Approved by Creative Director (Task 07 Phase 0)
- **Phase:** Foundation, Documentation Integration, and Product Understanding

> **Maturity Classification Legend Used Across This Document:**
> - **Established Product Direction:** Consistently defined in approved/baseline SILICON planning.
> - **Prototype Direction:** Intended direction selected for initial prototype validation (open to visual refinement).
> - **Provisional Concept:** Discussed direction requiring exploration, design detailing, or validation.
> - **Open Decision:** Question requiring clarification, specification, or explicit Creative Director approval.
> - **Research Required:** Historical or technical claim needing verified external evidence before publication.

---

## 1. Document Metadata and Status

This document is the central onboarding and product reference for SILICON. It exists so any contributor or AI agent can understand **what SILICON is, what it contains, how it is structured, and what decisions remain open** without reconstructing prior conversation history.

- For foundational reasoning and decision principles (*why* SILICON exists), see [PRODUCT_PHILOSOPHY.md](./PRODUCT_PHILOSOPHY.md).
- For formal requirements, IDs, maturity classifications, and testable acceptance criteria (*what* SILICON must satisfy), see [PRD.md](./PRD.md).
- For authority, workflow gates, and anti-slop governance, see [MASTER_PROJECT_INSTRUCTION.md](../00-governance/MASTER_PROJECT_INSTRUCTION.md) and [AGENT_GOVERNANCE_AND_WORKFLOW.md](../00-governance/AGENT_GOVERNANCE_AND_WORKFLOW.md).

---

## 2. Executive Product Overview

SILICON is an **immersive interactive digital documentary** exploring the history, engineering, and technological evolution of graphics processing units (GPUs). Rather than treating graphics cards as consumer SKUs or benchmark entries, SILICON traces how visual computing evolved from early graphics hardware through parallel computing, real-time ray tracing, and modern AI acceleration.

At the current stage, governance documents (`00-governance/` and [documentation/README.md](../README.md)) and this Layer 2 Product Authority (`01-product/`) are `APPROVED` (`1.0`), and root [README.md](../../README.md) is updated. No frontend code, prototypes, or finalized visual design specifications exist yet.

---

## 3. Product Identity

- **Project Name:** SILICON (`Established Product Direction`)
- **Project Type:** Immersive Interactive Digital Documentary (`Established Product Direction`)
- **Core Philosophy:** `"Products are milestones. Technology is the story."` (`Established Product Direction`)
- **Historical Protagonists:** **NVIDIA** and **ATI Technologies / AMD Radeon**, examined together within one shared chronological story (`Established Product Direction`).
- **Explicit Anti-Identity — What SILICON Is NOT:**
  - Not a GPU product catalog.
  - Not a hardware benchmark website.
  - Not a technology news website.
  - Not an e-commerce platform.
  - Not a conventional corporate landing page.
  - Not a generic portfolio or generic SaaS website.

---

## 4. Product Vision

To transform GPU history into a visual-driven, cinematic, and editorial web documentary that invites visitors to explore *why* graphics breakthroughs mattered, *what engineering problems* they solved, and *how* each architectural leap reshaped subsequent generations and modern computing.

---

## 5. Product Objectives

1. Communicate technological progress across the GPU era through cohesive visual storytelling and verified historical context. (`Established Product Direction`)
2. Present NVIDIA and ATI / AMD Radeon innovations as interconnected milestones in one historical narrative rather than isolated brand catalogs. (`Established Product Direction`)
3. Explain complex internal GPU concepts cleanly through visual diagrams and purposeful interactivity without overwhelming visitors in jargon. (`Established Product Direction`)
4. Maintain strict editorial restraint, historical authenticity, and hardware-centric presentation free from generic AI aesthetic clichés. (`Established Product Direction`)
5. Validate experience feel incrementally through isolated visual prototyping before any full build is integrated into Primary. (`Established Product Direction`)

---

## 6. Target Audience

SILICON is still in Foundation before formal audience research; assumptions must be separated cleanly from established product context:

- **Established Context:**
  - Visitors with curiosity about technology, computer graphics, gaming heritage, visual computing, or hardware engineering who want to explore, understand, and appreciate the story behind GPUs without needing to parse raw benchmark tables first. (`Established Product Direction`)
- **Unvalidated Assumptions & Open Questions (`Open Decision`):**
  - Exact segmentation between general design/tech-curious visitors vs deep GPU engineers has not been formally prioritized.
  - Target reading depth, baseline assumed computer-science literacy, and localization expectations (e.g., English-only vs Indonesian/multi-language) have not been finalized by the Creative Director.
  - No user-research telemetry or persona studies exist; no fabricated audience metrics may be invented.

---

## 7. Product Philosophy

SILICON is governed by strict priority on visual storytelling, historical authenticity, meaningful interactions, strong editorial composition, technical accuracy, and performance/accessibility—choosing the simplest technical approach capable of achieving the approved visual outcome.

See [PRODUCT_PHILOSOPHY.md](./PRODUCT_PHILOSOPHY.md) for the complete philosophical framework governing trade-offs and product boundaries.

---

## 8. Documentary Structure

The documentary flows from an atmospheric opening sequence into **five sequential chapters**, forming one continuous narrative arc:

`Opening Sequence -> Chapter 01 (Why graphics matter) -> Chapter 02 (Who built the industry) -> Chapter 03 (How technology evolved across eras) -> Chapter 04 (How GPUs work internally) -> Chapter 05 (Where GPU computing is heading)`

- Individual chapter copy, milestones, dates, and technical schematics remain **`Research Required`**.
- The five-chapter structure itself is an **`Established Product Direction`**.

---

## 9. Chapter Overview

### Chapter 01 — The Beginning (`Established Product Direction`)

- **Purpose:** Establish why computer graphics and visual computing matter in human computing history before introducing industry founders.
- **Potential Subjects (`Provisional Concept` / `Research Required`):** Early computer graphics, emergence of visual computing, gaming, CGI and visual effects, 3D design, simulation, and modern visual computing.

### Chapter 02 — The Minds Behind (`Established Product Direction`)

- **Purpose:** Humanize the origins of the GPU industry through its founders and formative company visions—without turning into lengthy encyclopedic biographies.
- **Confirmed Subjects (`Research Required` for verified historical details):**
  - **NVIDIA:** Jensen Huang, Chris Malachowsky, Curtis Priem.
  - **ATI Technologies:** Lee Ka Lau, Benny Lau, Kwok Yuen Ho (K.Y. Ho), including historical transition context following ATI's acquisition by **AMD in 2006**.

### Chapter 03 — The Evolution (`Established Product Direction` core; details mixed)

- **Purpose:** Central and potentially most complex chapter, presenting GPU technological evolution chronologically across one shared narrative combining NVIDIA and ATI / AMD Radeon.
- **Six Provisional Historical Eras (`Provisional Concept` / `Research Required`):** Provisional historical grouping pending historical research and editorial validation:
  1. Before the GPU
  2. The Rise of 3D Graphics
  3. The GPU Revolution
  4. The Parallel Era
  5. The Real-Time Revolution
  6. Beyond Graphics
- **Start from the Present — Opening Direction (`Established Product Direction`):** Chapter 03 begins from the present, moves backward toward the origins, and then proceeds chronologically forward.
- **Start from the Present — Execution Mechanics (`Prototype Validation`):** The visual transition, pacing, reversal choreography, and navigation mechanics remain subject to prototype validation.
- **Three-Tier Presentation Hierarchy (`Established Product Direction`):**
  - **Tier 1 — Generation:** Year, generation framing, and concise contextual preview.
  - **Tier 2 — Important GPU:** Product imagery, editorial explanation, and technological significance.
  - **Tier 3 — Iconic GPU:** Selected milestone GPUs supporting realistic interactive 3D exploration when justified.
- **Iconic GPU Collection (`Provisional Concept`):** Proposed editorial grid / masonry-style browsing variation within Chapter 03 (inspired by object-focused browsing on the Lando Norris website without copying its identity), strictly preserving technological storytelling over catalog browsing.

### Chapter 04 — The Architecture (`Established Product Direction`)

- **Purpose:** Demystify how GPU hardware functions internally using clear visual diagrams and meaningful interactive explanations while avoiding unnecessary jargon.
- **Potential Topics (`Provisional Concept` / `Research Required`):** GPU architecture, parallel processing, shader architecture, memory architecture and VRAM, rendering pipeline, and ray tracing.

### Chapter 05 — The Next Frontier (`Established Product Direction`)

- **Purpose:** Conclude the documentary by connecting historical evolution and architecture to future computing directions—strictly without unsupported speculation or fabricated predictions (`Research Required`).
- **Potential Subjects (`Provisional Concept` / `Research Required`):** AI acceleration, neural rendering, generative AI, real-time simulation, and advanced graphics computing.

---

## 10. Intended Experience

- **Four-Stage Opening Sequence (`Prototype Direction` — already directionally agreed for Prototype 01):**
  1. Minimal `SILICON` loading screen.
  2. Expanding Frame / 3D Tunnel transition.
  3. Cinematic montage (footage illustrating evolution and applications of graphics technology).
  4. Fullscreen Video Hero with dark overlay and directional typewriter-inspired title reveal.
  - *Implementation Details Remaining `Open Decision`:* Exact animation timing and duration, tunnel/frame geometry, camera movement, transition mechanics, skip and replay behavior, and technical implementation.
- **Navigation (`Established Product Direction` style / `Open Decision` specification):**
  - Minimal and **line-based**, providing orientation without obstructing content and avoiding persistent conventional header/nav menus.
  - Conceptual elements: small `SILICON` identity mark, thin progress line, minimal chapter labels where needed, and contextual controls. Precise UI layout and responsive interaction spec remain **`Open Decision`** (for future `02-design/INTERACTION_SPECIFICATION.md`).
- **Hybrid Scroll Experience (`Established Product Direction`):**
  - Guided and controlled transitions for opening and chapter changes.
  - Natural vertical scrolling within editorial sections.
  - Contextual horizontal timeline (e.g., Chapter 03) driven by vertical scroll, releasing scroll smoothly at start/end boundaries and supporting reverse scrolling.
  - Avoid trapping users or fighting scroll with selective 3D hardware controls.

---

## 11. Creative Direction Overview

- **Core Aesthetic:** `Dark Cinematic + Minimal Editorial` (`Established Product Direction`).
- **Palette System:** Monochromatic neutral base (`black`, `charcoal`, `gray`, `silver`) aligned with industrial GPU hardware finishes; **NVIDIA green** and **Radeon red** used strictly contextually when historically relevant, never as a global site accent (`Established Product Direction`).
- **Chapter Atmospheres:** Hybrid visual identity—shared global documentary coherence paired with distinct chapter atmosphere modulation (`Established Product Direction` concept; per-chapter specs remain `Open Decision`).
- **Editorial Discipline:** Visual-led presentation prioritizing visual clarity where stronger than long-form text while keeping essential historical context intact; strong negative space, intentional asymmetry, minimal editorial typography (`Established Product Direction`).
- **Prototype 01 Typography (`Prototype Direction`):**
  - `Space Grotesk` — primary display typography.
  - `Manrope` — body and interface typography.
  - `Oswald` — technical and condensed accents.
  - *Constraint:* Do not introduce additional font families without Creative Director approval; explicitly recognized as Prototype 01 direction rather than permanent bar against future refinement.
- **Non-Normative Visual References:** Integrated SYBIOSME and AD.BOUTIQUE notes live in [research/README.md](../research/README.md) (`PROPOSED`). Lando Norris screenshots and any unsubmitted third-party references remain unavailable.

---

## 12. Interaction and Motion Philosophy

- **Intentionality:** Every motion and interaction must serve narrative flow, spatial comprehension, or usability ([ANTI_SLOP_RULES.md](../00-governance/ANTI_SLOP_RULES.md)).
- **Four-Level Motion Hierarchy (`Provisional Concept`):**
  1. **Cinematic motion** (opening sequence, macro hero/chapter scenes)
  2. **Storytelling motion** (scroll-driven timeline and diagram progression)
  3. **Object interaction** (selective Tier 3 hardware/3D exploration)
  4. **Micro-interaction** (tactile button/navigation feedback)
- **Tooling Division (`Provisional Concept`):** GSAP as proposed primary motion engine; CSS and native transitions for simple UI interactions; strict single-controller rule per element/property; full `prefers-reduced-motion` compliance.
- **Silicon Particle Field Background (`Prototype Direction` exploration; `Open Decision` chapter scope):** Exploration direction for a minimalist circuit-inspired ambient backdrop (subtle geometric particles, fine circuit traces, small nodes, monochrome palette, gentle cursor response). Whether, where, and how it should be implemented across chapters remains an `Open Decision`; the prototype must validate its actual visual and experiential value before any broader implementation decision, and it must not be forced into every chapter.

---

## 13. Historical Scope

- Covers computing graphics relevance through NVIDIA and ATI Technologies / AMD Radeon milestones, the 2006 AMD acquisition context, shared architectural eras, internal GPU concepts, and grounded future trajectories.
- **Strict Factuality Boundary (`Research Required`):** Individual dates, specs, architectural comparisons, GPU selections per tier, and historical sources are **not yet researched or verified**. Agents must never fabricate product specs, release timelines, or predictions.

---

## 14. Technical Direction Overview

Owned under delegated technical authority by the Design & Technical Advisor (`MASTER_PROJECT_INSTRUCTION.md` v1.1 Section 02 & 09), subject to not overriding creative decisions:

- **Proposed Frontend Stack (`Provisional Concept` — NOT implemented yet):**
  - Core: React, TypeScript, Vite.
  - Styling: Vanilla CSS and CSS Modules.
  - Motion & Scroll: GSAP + ScrollTrigger (primary); CSS/native for lightweight UI; Motion (optional isolated React UI); Lenis (under evaluation against native scrolling priority).
  - Visualization & 3D: D3.js selectively for data-driven/architectural diagrams; Three.js / React Three Fiber selectively for justified Tier 3 GPU exploration.
- **Engineering Principle:** Always choose the simplest approach capable of delivering the approved experience, keeping performance, maintainability, accessibility, responsiveness, and reduced-motion first.

---

## 15. Project Constraints

1. **Anti-Catalog & Anti-Slop Compliance:** Binding rules in [ANTI_SLOP_RULES.md](../00-governance/ANTI_SLOP_RULES.md), including the 5-question prototype plan checkpoint and stop-on-failure rule.
2. **Asset Authenticity & Licensing:** Authentic historical imagery or clearly labeled illustrations only; AI imagery never presented as archival evidence; research screenshots under `documentation/research/` never published or redistributed.
3. **Phase & Dependency Gate:** Currently in Foundation / Design Research (`01-product/` `APPROVED` `1.0`; `02-design/`..`05-validation/` not yet authored); zero source files, npm installs, localhost servers, or prototypes authorized yet.
4. **Pure vs Experience Dependencies:** Technical dependencies require Design & Technical Advisor approval; experience-affecting dependencies (motion, 3D, UX) require Creative Director approval.

---

## 16. Governance and Authority Summary

SILICON runs on a two-role model detailed in [MASTER_PROJECT_INSTRUCTION.md](../00-governance/MASTER_PROJECT_INSTRUCTION.md) v1.1 and [AGENT_GOVERNANCE_AND_WORKFLOW.md](../00-governance/AGENT_GOVERNANCE_AND_WORKFLOW.md) (`APPROVED`):

- **Creative Director / Product Owner (User):** Final authority over product identity, creative/art/editorial direction, UX/interactions, experience-affecting trade-offs, specialist model escalation, and final product acceptance.
- **Design & Technical Advisor (ChatGPT):** Delegated owner of technical architecture, documentation hierarchy, governance/workflow, model routing recommendations, experimentation strategy, purely technical dependency selection, and quality standards.
- **Execution Workflow:** Gemini 4 Neon (Planner) + Gemini 4 Hydrogen (Executor) default orchestrator; optional specialist models require pre-execution Creative Director authorization. Visual prototypes run isolated in **Experiment** and never merge into **Primary** without Creative Director acceptance.
- **6-Layer Hierarchy:** `1. Master Authority` -> `2. Product Authority` -> `3. Governance` -> `4. Design & Editorial` -> `5. Technical Architecture` -> `6. Validation` (with `research/` non-normative).

---

## 17. Current Development Phase

- **Active Phase:** `FOUNDATION, DOCUMENTATION INTEGRATION, AND PRODUCT UNDERSTANDING` *(Ongoing — not complete)*.
- **Completed:** Tasks 01–04.3 completed the `APPROVED` governance foundation (`00-governance/`, `documentation/README.md`), non-normative visual research integration (`research/`), updated root [README.md](../../README.md), Task 05 Product Understanding Test (`PASSED WITH CONDITIONS — 47/50`), and Tasks 06–06.2 Layer 2 Product Authority (`01-product/`, promoted to `APPROVED` `1.0` in Task 07 Phase 0).
- **In Progress:** Task 07 Interactive Design Research & Experience Analysis (non-normative research under `documentation/research/design-research/`).
- **Not Yet Started:** Layer 4 Design & Editorial specs (`02-design/`, `03-editorial/`), Layer 5 Technical Architecture (`04-architecture/`), Layer 6 formal validation record (`05-validation/`), Prototype 00/01, and any application implementation.

---

## 18. Known Limitations

1. **Missing Layer 4–6 Specifications:** No visual design system, interaction spec, motion spec, editorial guide, historical source policy, technical architecture, or environment strategy documents exist yet.
2. **Incomplete Reference Coverage:** Lando Norris screenshots are missing; SYBIOSME/AD.BOUTIQUE screenshots are low-resolution (`624x351 px`) research captures; additional inspiration sources mentioned outside workspace (e.g., Lusion, Persepolis Reimagined, The Other Side of Truth in Task 05) have zero documentation or notes in the repository.
3. **Unverified Historical Content:** Comprehensive GPU historical research, source licensing verification, and 3D hardware asset availability have not been conducted.
4. **Untracked Local Work:** Working-tree documentation files remain uncommitted on `main` (`c9cf25d`) until Git commit authorization is granted.

---

## 19. Open Decisions

Cross-cutting unresolved decisions (distinguishing creative approvals from prototype-validated execution details without reopening already-established directions) tracked against [PRD.md](./PRD.md):

| Area | Decision Needed | Maturity Category | Resolution Path | Decision Owner |
| --- | --- | --- | --- | --- |
| Target Audience | Primary audience tier & assumed hardware/CS literacy | `Open Decision` | Creative Approval | Creative Director |
| Opening Sequence Details | Exact animation timing/duration, tunnel/frame geometry, camera movement, transition mechanics, skip/replay behavior & technical implementation *(4-stage structure already `Prototype Direction`)* | `Open Decision` | Prototype Validation + Creative Approval *(for skip/replay UX)* | Creative Director (Creative/UX) + Advisor (Technical) |
| Ch 03 "Start from the Present" Execution | Visual transition, pacing, reversal choreography & navigation mechanics *(Start from the Present direction already `Established Product Direction`)* | `Prototype Validation` | Prototype Validation | Creative Director + Advisor |
| Ch 03 Six Historical Eras | Finalize historical six-era grouping | `Provisional Concept` / `Research Required` | Historical Research + Creative Approval | Creative Director + Curated Research (`03-editorial/`) |
| Navigation UI | Exact visual/interactive geometry for Minimal Line-Based Navigation *(line-based orientation already `Established Product Direction`)* | `Open Decision` | Creative Approval + Prototype Validation | Creative Director |
| Chapter Atmospheres & Particle Field | Specific mood and palette accents per chapter, plus whether, where, and how Silicon Particle Field (`Prototype Direction`) is implemented across chapters after prototype validation of visual & experiential value | `Open Decision` | Prototype Validation + Creative Approval | Creative Director |
| Prototype Scope | Clear functional boundaries & acceptance criteria separating Prototype 00 vs Prototype 01 | `Open Decision` | Creative Approval + Technical Alignment | Creative Director + Advisor |
| External References | Supply Lando Norris screenshots & clarify whether external sites beyond SYBIOSME/AD.BOUTIQUE/Lando Norris are official references | `Open Decision` | Creative Approval | Creative Director |
| Motion & Scrolling Tooling | Evaluate native scroll vs Lenis and finalize GSAP / Motion / Three.js scope | `Provisional Concept` / `Open Decision` | Technical Evaluation + Prototype Validation | Design & Technical Advisor (+ Creative Director for UX impact) |
| Performance Budgets | Target FPS, LCP, INP, CLS, bundle size, video bitrate, and 3D complexity thresholds | `Open Decision` | Technical Evaluation | Design & Technical Advisor |
| Historical & Asset Curation (`OD-011`) | Verified GPU release years and historical chronology; historical GPU generation roster including proposed Tier 1–3 classification; important architecture and technological milestones; authentic archival image and video sourcing (with licensing and attribution); and 3D asset sourcing and feasibility | `Open Decision` / `Research Required` | Historical Research + Technical Feasibility + Creative Approval | Creative Director + Curated Research (`03-editorial/`) + Advisor (3D feasibility) |
