# SILICON — Product Philosophy

- **Status:** APPROVED
- **Version:** 1.0
- **Layer:** Layer 2 — Product Authority (`01-product/`)
- **Source:** Derived from `MASTER_PROJECT_INSTRUCTION.md` v1.1 (Sections 01, 03, 04, 07) & Task 06–06.2 Product Direction; approved in Task 07 Phase 0
- **Authority:** Approved by Creative Director (Task 07 Phase 0)
- **Phase:** Foundation, Documentation Integration, and Product Understanding

---

## 1. Document Metadata and Status

This document defines **why SILICON exists**, the editorial and product principles that guide every creative and technical trade-off, and what the product must protect or refuse to become.

- For complete product structure and active context, see [MASTER_PROJECT_CONTEXT.md](./MASTER_PROJECT_CONTEXT.md).
- For formal functional, historical, and verifiable requirements, see [PRD.md](./PRD.md).
- For operational visual prohibitions and the prototype checklist, see [ANTI_SLOP_RULES.md](../00-governance/ANTI_SLOP_RULES.md).

---

## 2. The Core Idea

Graphics processing is one of the most consequential shifts in modern computing—transforming computers from symbol processors into engines capable of rendering worlds, visualizing engineering, and accelerating artificial intelligence. SILICON exists to make that technological arc tangible as a **curated digital documentary** where industrial craft, human ambition, and computer architecture converge into one coherent story.

---

## 3. Products Are Milestones. Technology Is the Story.

Consumer hardware culture typically reduces GPUs to launch prices, frame-rate charts, and isolated product names. SILICON inverts that lens:

- **Products are markers in time:** A notable graphics card is important because it proves a new architectural idea crossed into reality.
- **Technology is the continuous thread:** Fixed-function pipelines, programmable shaders, unified architectures, parallel compute, real-time ray tracing, and neural acceleration are chapters in one unbroken engineering narrative.
- **Design implication:** Every hardware showcase must answer *"What changed in how computing works because this milestone existed?"* rather than *"How fast did it run in a retail chart?"*

---

## 4. Why SILICON Exists

Public writing about GPU history is fragmented across spec databases, hardware reviews, brand press releases, and dense academic papers. SILICON exists to unite historical narrative, visual engineering explanation, and authentic hardware appreciation in a format worthy of cultural curation—bridging the gap between inaccessible technical literature and superficial tech journalism.

---

## 5. Technology as the Main Narrative

Although NVIDIA and ATI Technologies / AMD Radeon drive the historical drama, **brands exist inside the story of GPU evolution—not above it**:

- Framing both lineages along one shared timeline highlights competing architectural answers to the same physical and computational limits.
- Historical brand signatures (NVIDIA green, Radeon red) belong strictly to authentic narrative moments rather than dominating SILICON's overall identity.
- Even Chapter 02 (*The Minds Behind*) focuses on founding context, vision, and turning points—such as the 2006 AMD acquisition of ATI—in service of understanding why those engineering cultures emerged.

---

## 6. Visual Storytelling

SILICON prioritizes **visual communication over walls of long-form text** whenever spatial relationships, architectural mechanisms, or chronological momentum can be shown more clearly than written paragraphs allow.

At the same time, **visuals never replace necessary explanation or historical context**:

- Visual composition exists to illuminate information, never merely to decorate empty screen space.
- Editorial copy works in tandem with visuals—succinct, disciplined prose that grounds what the viewer is seeing in historical truth.

---

## 7. Historical Authenticity

Credibility is non-negotiable in a documentary:

- **No fabricated history:** Dates, specifications, capabilities, milestones, and industry turning points must rest on verified research rather than plausible-sounding assumptions.
- **Truth in imagery:** Archival photography must depict the actual historical hardware cleanly documented with provenance and licensing; any illustrative reconstruction or AI-generated visual aid must never be misrepresented as authentic archival evidence.
- **Honest speculation limits:** Future-facing exploration (Chapter 05) connects documented trajectories without making unsupported predictions.

---

## 8. Meaningful Interaction

Every interactive element on SILICON must earn its presence by doing one of three jobs:

1. **Storytelling support:** Guiding pacing, chapter rhythm, or narrative reveals.
2. **Spatial or technical understanding:** Allowing visitors to inspect hardware geometry or observe how an internal GPU pipeline behaves.
3. **Clear usability:** Providing crisp orientation and responsive tactile feedback.

Interactions that add cursor noise, decorative physics, or mandatory scroll gymnastics without adding clarity or emotional weight violate SILICON's philosophy.

---

## 9. Selective Technological Complexity

SILICON embraces modern web craft—GSAP choreography, data visualization, and selective 3D rendering—with disciplined engineering restraint:

- **Simplest capable approach:** Use vanilla CSS and native browser behavior where simple, reserve heavier animation/3D engines for moments that genuinely demand them.
- **Earned 3D:** Interactive 3D exploration is reserved for Tier 3 iconic hardware milestones where inspecting spatial form adds real documentary value—never scattered across every section as technical proof.
- **Stability over spectacle:** An impressive visual technique that destroys frame stability, obscures typography, or traps scroll input has failed as a product choice.

---

## 10. Editorial Restraint

Minimalism in SILICON means **purposeful concentration**, not emptiness:

- Generous negative space gives iconic hardware silhouettes room to carry visual authority.
- Monochromatic foundations (`black`, `charcoal`, `gray`, `silver`) let authentic engineering artifacts and footage command attention.
- Intentional asymmetry, strong typographic hierarchy, and quiet, line-based navigation preserve documentary composure instead of mimicking noisy promotional microsites.

---

## 11. The Relationship Between Education and Experience

SILICON is neither a dry university textbook nor a pure sensory art piece detached from meaning:

- **Emotional engagement opens the door:** Cinematic atmosphere and tangible hardware presence create curiosity in visitors who might otherwise ignore computer architecture.
- **Structured clarity delivers understanding:** Visualized diagrams (parallel execution, shaders, VRAM, rendering pipelines, ray tracing) reward that curiosity with clear, jargon-controlled insight.
- Education is therefore inseparable from the experience: visitors should leave both *moved* by the ambition of the history and *clearer* on what a GPU actually does.

---

## 12. What SILICON Should Be

- **Cinematic** in visual framing, light restraint, and pacing.
- **Editorial** in curatorial hierarchy, prose discipline, and typographic clarity.
- **Historically grounded** in sources, protagonists, and chronology.
- **Intentional** in every interaction, transition, diagram, and 3D artifact.
- **Accessible and performant** across real browsers and reduced-motion preferences.

---

## 13. What SILICON Must Never Become

- A generic dark-mode tech landing page filled with neon orbs, glowing borders, or fake futuristic HUD overlays.
- A sortable retail GPU database, spec-sheet mirror, or FPS benchmark aggregator.
- An exhibition of gratuitous 3D gimmicks or repetitive scroll fade-up cards without narrative linkage.
- An unverified patchwork of guessed specs, mislabeled GPU photos, or copied reference templates.
- A site whose navigation or animation blocks reading, traps scrolling, or forces users through unskippable spectacle at the expense of usability.

---

## 14. Product Decision Principles

Whenever a design, editorial, interaction, or technical choice must be evaluated—before specs are finalized or prototypes are built—apply these guiding checks alongside the mandatory gate in [ANTI_SLOP_RULES.md](../00-governance/ANTI_SLOP_RULES.md):

1. **Story First:** Does this highlight technological evolution rather than turn a GPU into a standalone catalog card?
2. **Evidence & Honesty:** Can every historical date, claim, and hardware image in this section be verified? If not, mark it `Research Required` rather than filling gaps.
3. **Visual Discipline:** Does visual presentation clarify the concept directly while retaining essential narrative context?
4. **Proportional Complexity:** Is the chosen animation, library, or 3D treatment the simplest reliable way to fulfill the approved creative outcome?
5. **Authority & Gate Respect:** Does this stay within delegated technical scope, or does it touch visual/narrative/UX identity requiring Creative Director approval?
