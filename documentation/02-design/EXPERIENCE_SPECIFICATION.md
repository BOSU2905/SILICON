# SILICON — Experience Specification

- **Status:** APPROVED
- **Version:** 1.0
- **Layer:** Layer 4A — Design & Experience (`02-design/`)
- **Source:** Synthesized from [MASTER_PROJECT_INSTRUCTION.md](../00-governance/MASTER_PROJECT_INSTRUCTION.md) v1.2 (`APPROVED`), Layer 2 Product Authority ([PRD.md](../01-product/PRD.md) `APPROVED` v1.0), and non-normative design research ([SILICON_DESIGN_RECOMMENDATIONS.md](../research/design-research/SILICON_DESIGN_RECOMMENDATIONS.md)); formalized in Task 09
- **Authority:** Approved by Creative Director (Task 09 Layer 4 Formalization); technical architecture, engineering decisions, and documentation governance remain delegated to Design & Technical Advisor. Approval formalizes interaction and experience foundations while preserving all `Prototype Direction`, `Provisional Concept`, `Open Decision` (`OD-001`–`OD-011`), and `Research Required` classifications.
- **Phase:** Design & Editorial Foundation

> **Maturity Classification Legend:**
> - **Approved Direction:** Directly anchored in `APPROVED` Layer 1 (`MASTER_PROJECT_INSTRUCTION.md` v1.1) or Layer 2 (`01-product/*` v1.0) specifications.
> - **Prototype Direction:** Direction agreed for isolated visual prototype validation (open to UX/motion refinement after Creative Director review).
> - **Provisional Concept:** Interaction hypothesis designated for experimentation and detailing prior to formal approval.
> - **Open Decision:** Unresolved behavior or parameter requiring prototype validation and/or Creative Director decision (`OD-*`).
> - **Research Recommendation:** Non-normative transfer insight from live reference analysis; requires validation before becoming a requirement.

---

## 1. Navigation Model (`Approved Direction` Style / `OD-006` Open Spec)

SILICON rejects persistent multi-link corporate navigation bars (`PRD-UX-002`) in favor of quiet, **minimal line-based orientation** (`Minimal Line-Based Navigation`):

- **Core Orientation Elements (`Approved Direction`):**
  1. Compact `SILICON` identity mark (returns cleanly to top/overview without interrupting scroll landmarks unless explicitly triggered).
  2. Thin progress line communicating reading position across Opening and Chapters `01`–`05`.
  3. Minimal contextual chapter labels (`01`–`05`) appearing along the timeline or orientation rail when chapter transitions occur (`PRD-UX-002`).
  4. Contextual controls (e.g., compact optional chapter-index toggle drawer, ambient sound opt-in if ever introduced, reduced-motion accessibility control, and Opening `Skip Intro` control — `PRD-UX-006`).
- **Discoverability & Balance Between Linear vs Direct Access (`OD-006`, `PRD-EXP-005`):**
  - First-time visitors experience a seamless chapter arc from Opening onward without visual clutter.
  - Returning or nonlinear visitors must retain orientation across the 5-chapter documentary and clear access to jump directly between chapters without being trapped behind unskippable prologues (`Research Recommendation` derived from avoiding *Persepolis* menu lock-out).
  - Exact line geometry, placement (e.g., top vs edge rail), responsive mobile presentation, and provisional visual patterns — such as an optional compact index drawer (*SYBIOSME*-like) vs an exposed thin chapter strip (*The Other Side of Truth*-like) — remain **provisional illustrative options (`Open Decision` — `OD-006`)**, open for Creative Director review.
- **Anti-Collision Clearance Requirement (`Approved` Ergonomic Principle / Provisional Tuning):** Persistent minimal orientation marks must maintain clean spatial clearance (for example via scroll offset padding or header isolation) so fixed UI never overlaps curated editorial headlines or GPU collection imagery during scroll (preventing overlaps observed on *Lando Norris* & *AD.BOUTIQUE*).

---

## 2. Scroll Experience (`Approved Direction` Behavior / `OD-009` Feel)

SILICON separates **Scroll Behavior** (what happens functionally) from **Scroll Feel** (how motion responds perceptually):

### 2.1 Scroll Behavior (`Approved Direction` — Functional Requirements, `PRD-UX-003`)
1. **Native Vertical Document Foundation:** Standard vertical scrolling governs editorial reading (`Ch 01`, `Ch 02`), architecture explanations (`Ch 04`), and closing perspectives (`Ch 05`), preserving expected browser ergonomics (scrollbar orientation, keyboard navigation, text findability `Ctrl+F`, accessibility).
2. **Guided Opening & Chapter Boundaries:** Opening and major chapter thresholds apply deliberate narrative transitions without globally locking `overflow: hidden` across the entire documentary (`Research Recommendation`: avoid full-site scroll hijacking seen on *Lusion*).
3. **Vertical-Driven Contextual Horizontal Timeline (`PRD-CH03-002`, `PRD-FUNC-002`):**
   - Within desktop Chapter 03 (*The Evolution*), downward vertical scrolling advances horizontal chronological movement across the unified NVIDIA and ATI/AMD axis.
   - **Boundary Release Requirement:** Horizontal progression must engage smoothly upon entry and **cleanly release control back to vertical document flow** past both start and end boundaries (`AC-003`).
   - **Bidirectional / Reverse Scrolling (`PRD-FUNC-001`):** Scrolling upward cleanly reverses back through previous milestones and exits back toward Chapter 02.
   - **Zero Scroll Trapping (`PRD-FUNC-002`):** No scroll loop, modal lock, or canvas listener may trap visitors at any point.

### 2.2 Scroll Feel (`Open Decision` — `OD-009` Experiential Tuning)
4. **Native Browser Response vs Optional Inertia Smoothing:** Defines perceptual responsiveness, subtle wheel/inertia damping, and scrub smoothness across desktop viewports. Native browser scroll feel remains the **default foundation**; evaluating whether optional smoothing (such as Lenis) meaningfully improves timeline transitions vs native scroll stays strictly an **`Open Decision` (`OD-009`)** for isolated **Experiment** comparison — with **no premature library lock-in** and automatic deactivation if `prefers-reduced-motion` is enabled.

---

## 3. Motion System (`Approved Direction` Hierarchy / `Prototype Validation` Details — `PRD-UX-004`)

The **four-level motion hierarchy** paired with the **Single-Controller Rule** (`PRD-TECH-002`: two motion engines must never mutate the same DOM/WebGL element or CSS property simultaneously) is an **Established Design Direction (`Approved Direction` structure)**. Specific implementation techniques, animation timing, easing curves, motion intensity, and visual behavior within each level remain subject to **`Prototype Validation` (`Open Decision`)**:

| Level | Motion Category | Documentary Purpose | Appropriate Functional Examples | Prohibited Anti-Patterns (`ANTI_SLOP_RULES.md`) |
| --- | --- | --- | --- | --- |
| **1** | **Cinematic Motion** | Establishes atmospheric gravity at Opening Hero and Chapter thresholds. | Slow video framing reveal, subtle atmospheric cross-dissolve, controlled Opening frame expansion. | Saturated fullscreen flash wipes, chaotic 3D camera spins, unskippable delay walls. |
| **2** | **Storytelling Motion** | Translates scroll progress directly into spatial or chronological comprehension. | Ch 03 horizontal timeline progression, *Start from the Present* chronological scrub (`Prototype Direction`), Ch 04 step-by-step pipeline diagram progression. | Repetitive generic fade-up cards, decorative multi-layer parallax that obscures reading, jittery scroll fighting. |
| **3** | **Object Interaction** | Invites focused tactile inspection of engineering artifacts. | Tier 3 GPU 3D orbit/rotation inside isolated inspection container, clicking technical hardware hotspots. | Spinning 3D widgets floating aimlessly next to unrelated text, scroll-hijacking orbit canvases. |
| **4** | **Micro-Interaction** | Confirms crisp system responsiveness without stealing visual focus. | Subtle CSS hairline underline states, focus rings, quiet chapter indicator shifts, button state feedback. | Bouncy elastic SaaS pills, glowing RGB hover borders, cursor-trail noise. |

**Non-Negotiable Accessibility Guardrail (`PRD-PERF-001`):** Under `prefers-reduced-motion: reduce`, Level 1–2 continuous motion must step aside gracefully in favor of concise state visibility (`opacity` / immediate transitions) — accessibility is **never** compromised to preserve cinematic timing.

---

## 4. Opening Experience (`Prototype Direction` — `PRD-UX-001`)

The Opening Sequence follows an agreed **four-stage conceptual flow** (`Prototype Direction` for Prototype 01 — `AC-005`):

1. **Stage 1 — Minimal Dark Loading Screen:** Quiet, unadorned dark surface carrying the `SILICON` mark until critical opening media is ready (*avoiding fake cosmetic percentage counters* — `Research Recommendation`).
2. **Stage 2 — Expanding Frame / 3D Tunnel Transition:** Visual opening transition from centered restraint into full-screen documentary scope (inspired directionally by controlled expanding viewport geometry without bright SaaS framing).
3. **Stage 3 — Cinematic Montage:** Concise visual montage illustrating the sweep and computing applications of graphics technology across eras (`PRD-UX-001`).
4. **Stage 4 — Fullscreen Video Hero:** Self-hosted dark-scrimmed hero footage running seamlessly behind the `SILICON` display title with a **directional typewriter-inspired reveal** (`Prototype Direction`), clear editorial lead context, and obvious scroll continuation cue into Chapter 01.

### Explicitly Open Execution Details (`Open Decision` — `OD-005`, `OD-006`)
Do **not** lock the following parameters prior to prototype validation and Creative Director sign-off:
- Exact duration, easing curve, and pacing of Stages 1–4.
- Specific frame expansion ratio or optional 3D tunnel geometry vs CSS/SVG frame alternative.
- Camera trajectory and montage clip sequencing.
- Exact visual placement of **`Skip Intro`** / replay behavior (`PRD-UX-006`) and ambient video pause control (`Research Recommendation`).

---

## 5. Interactive Background (`Prototype Direction` Exploration / `OD-007` Open)

**Silicon Particle Field (`PRD-UX-005`):**
- **Exploration Concept (`Prototype Direction`):** An understated monochrome ambient background inspired by silicon wafer grids and microscopic circuit traces — composed of sparse geometric particles, hair-thin connecting traces, subtle nodes, low-contrast monochromatic shading, delicate cursor proximity response, and gentle ambient drift or displacement.
- **Explicit Open Scope (`OD-007`):**
  - Whether Silicon Particle Field earns inclusion in the shipped documentary remains an **`Open Decision`** pending honest visual evaluation inside isolated **Experiment** prototypes.
  - Which chapters might use it (for instance, Opening threshold, Chapter 04 computational grid texture, or Chapter 05 transition) versus chapters left purely solid matte dark (`Ch 02` / *Iconic Collection*) is not yet decided — **it must never be forced onto every section**.
  - Any candidate numerical starting parameters suggested during research (such as low opacity `< 0.15`, particle density, motion amplitude, DPR cap, or cursor radius) are **strictly provisional prototype starting points**, never approved visual standards.
  - If prototype review reveals it reads as decorative `"AI rain"` without narrative clarity, it must be cut cleanly under [ANTI_SLOP_RULES.md](../00-governance/ANTI_SLOP_RULES.md).

---

## 6. 3D Interaction Principles (`Approved Direction` — `PRD-CH03-004`, `PRD-FUNC-003`)

Interactive 3D exists exclusively on **selected Tier 3 Iconic GPUs** (`Ch 03` and optionally justified hardware/architectural studies) where three-dimensional form explains engineering concepts better than flat photography:

- **Educational Purpose Only:** 3D views must help visitors inspect real structural evolution:
  1. Physical cooling shrouds, heatsink fins, blower/axial airflow paths, and form-factor growth.
  2. Chip/die layout relationships, dual-chip/multi-die milestones, or interconnect bridges.
  3. VRAM module placement surrounding the GPU package and memory bus width implications.
  4. Generational structural transformation from bare board/2D cards to massive modern compute accelerators.
  5. Focused technical callouts or interactive hotspots linking structural geometry directly back to `"what engineering problem this design solved"` *(exact hotspot count and visual placement remain **provisional examples**, not rigid numerical limits, open to Creative Director refinement)*.
- **On-Demand Isolation (`PRD-FUNC-003`, `AC-004`):** Interactive 3D activates only via deliberate user choice (for instance, an explicit inspection trigger on eligible Tier 3 milestones rather than passive hover hijacking) and isolates pointer/drag rotation inside the viewport with unambiguous reset and close/exit controls so document scrolling never conflicts with 3D manipulation. Specific label copy and modal/panel chrome remain open for Creative Director review.
- **Authenticity Gate (`PRD-FUNC-006`, `OD-011`):** Never deploy fabricated generic `"sci-fi GPU"` placeholder meshes. If verified historical 3D geometry is unavailable for a candidate card, present authentic archival photography and labeled technical schematics instead.

---

## 7. Responsive & Accessibility Principles (`Approved Direction` + `PRD-FUNC-005`, `PRD-PERF-001/002`)

Although initial exploratory prototyping focuses on **desktop-first visual validation**, accessibility and responsiveness are **non-negotiable product foundations** that must **never** be weakened in the name of cinematic presentation:

- **Desktop (`Primary Target`):** Full expression of asymmetric editorial spreads, vertical-driven horizontal Chapter 03 timeline, and isolated Tier 3 3D inspection.
- **Tablet & Mobile Adaptation (`PRD-FUNC-005`, `Open Decision` exact UI):**
  - Replace horizontal scroll-pinning with clean, thumb-friendly **vertical chronological progression** (retaining clear Year + Era grouping and shared NVIDIA / ATI-AMD markers without tiny unreadable text or sideways touch-scroll traps).
  - Stack asymmetric 2-column layouts cleanly (visual context anchored first or paired logically with concise prose) and enlarge minimal line controls to comfortable tap targets.
- **Keyboard & Screen Reader Accessibility (`PRD-PERF-002`):**
  - Full `Tab` / `Shift+Tab` / `Enter` / `Escape` navigation across chapter links, drawer overlays, `Skip Intro`, GPU inspection modals, and hotspots with unmistakable high-contrast focus outlines.
  - Proper heading hierarchy (`h1` -> `h2` -> `h3`), meaningful `alt` descriptions for archival GPU photography, and text/schematic alternatives for interactive 3D viewpoints.
- **Reduced Motion (`PRD-PERF-001`, `AC-010`):** Honor OS-level `prefers-reduced-motion: reduce` alongside an accessible reduced-motion/video-pause toggle (`Research Recommendation` from *Persepolis* & *AD.BOUTIQUE*). Disable parallax, tunnel zoom transitions, continuous ambient drift, and automatic animations while preserving instant readability and interactive inspection via static steps/controls.
- **Graceful Fallback (`PRD-FUNC-004`, `PRD-PERF-005`):** When video autoplay is constrained, network bandwidth is low, or WebGL is disabled/unavailable, present crisp static poster photography, readable CSS layouts, and annotated 2D engineering views with zero broken blank stages. Accessibility protections (`prefers-reduced-motion`, accessible `Skip Intro` & pause controls where appropriate, keyboard operation, and fallback content) remain mandatory regardless of visual mode.

---

## 8. Performance Principles (`Open Decision` Budgets — `PRD-PERF-003/004`)

SILICON targets a fluid, responsive experience in which **60 FPS is treated as a practical performance objective for prototype evaluation, not a blanket guarantee across all hardware tiers**. Quantitative metrics (`LCP`, `INP`, `CLS`, exact bundle limits, video bitrates, polygon/texture caps) remain **`Open Decision` (`OD-010`)** to be specified in future Layer 5 (`04-architecture/TECHNICAL_ARCHITECTURE.md`).

Governing architectural principles:

1. **Disciplined Video Loading:** Streamline self-hosted compressed opening/montage video payloads, supply immediate static poster frames (`poster`), avoid heavy pre-decode stalls on initial load, and pause off-screen background videos automatically.
2. **Image Optimization:** Serve responsive modern raster formats sized to column layout with lazy loading below the fold while eagerly preparing above-the-fold hero imagery.
3. **Selective 3D Mounting & Demand Rendering (`Research Recommendation`):**
   - Never mount heavy WebGL canvases globally across every section (`Reject` *Lusion* / multi-canvas *SYBIOSME* overhead).
   - Mount 3D inspection scenes lazily upon Tier 3 activation and leverage **on-demand rendering** (e.g., halting continuous 3D scene frame production when no state change or pointer invalidation requires a new frame — without assuming browser compositing or non-3D activity drops total GPU usage to zero).
   - Explicitly dispose geometries, materials, textures, and listeners upon exit (`PRD-PERF-003`).
4. **Scroll & Compositor Discipline:** Prefer transform/opacity composited updates cleanly isolated per controller (`PRD-TECH-002`); eliminate layout-thrashing measurements inside scroll loops; use bounded `IntersectionObserver` gates to pause off-screen ambient 2D canvas animation if *Silicon Particle Field* is adopted (`OD-007`).
5. **Defer Layer 5 Implementation Lock-In:** Library APIs, bundlers, caching headers, and concrete telemetry harnesses belong in `04-architecture/TECHNICAL_ARCHITECTURE.md` and `ENVIRONMENT_STRATEGY.md` once visual prototypes validate interaction mechanics.

---

## 9. Interaction & Experience Open Decisions Summary

| Area | Current Classification | Owner | Linked Decision |
| --- | --- | --- | --- |
| Opening timing, tunnel/frame geometry, camera & skip/replay UX | `Prototype Direction` (4-stage) / `Open Decision` (details) | Creative Director + Advisor | `OD-005`, `PRD-UX-001/006` |
| Minimal Line Nav exact dimensions, drawer vs exposed markers, mobile UI | `Approved Direction` / `Open Decision` (spec) | Creative Director | `OD-006`, `PRD-UX-002` |
| Ch 03 *Start from the Present* rewind choreography & release pacing | `Approved Direction` (concept) / `Prototype Validation` | Creative Director + Advisor | `OD-003`, `PRD-CH03-003` |
| Silicon Particle Field inclusion, chapter scope & visual tuning | `Prototype Direction` / `Open Decision` | Creative Director | `OD-007`, `PRD-UX-005` |
| Native Scroll vs optional Lenis & exact GSAP/Motion/3D boundary | `Provisional Concept` / `Open Decision` | Design & Technical Advisor (+ Creative Director UX) | `OD-009`, `PRD-TECH-001` |
| Quantitative FPS/CWV/media budgets & low-WebGL fallbacks | `Open Decision` | Design & Technical Advisor | `OD-010`, `PRD-PERF-004/005` |
