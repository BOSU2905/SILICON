# SILICON — Chapter Content Framework

- **Status:** APPROVED
- **Version:** 1.0
- **Layer:** Layer 4B — Editorial & Narrative (`03-editorial/`)
- **Source:** Derived from [MASTER_PROJECT_INSTRUCTION.md](../00-governance/MASTER_PROJECT_INSTRUCTION.md) v1.2 §04 (`APPROVED`), [MASTER_PROJECT_CONTEXT.md](../01-product/MASTER_PROJECT_CONTEXT.md) v1.0 (`APPROVED`), and [PRD.md](../01-product/PRD.md) v1.0 (`APPROVED`); formalized in Task 09
- **Authority:** Approved by Creative Director (Task 09 Layer 4 Formalization); technical governance and documentation architecture remain delegated to Design & Technical Advisor. Approval formalizes the five-chapter narrative framework while preserving all `Prototype Hypothesis`, `Provisional Concept`, `Open Decision` (`OD-001`–`OD-011`), and `Research Required` classifications.
- **Phase:** Design & Editorial Foundation

> **Maturity Classification & Research Boundary:**
> This framework defines the **narrative architecture and content requirements** for SILICON's five chapters — it does **not** author final copy or finalize GPU rosters, release dates, or technical specifications. Unverified historical facts, product lists, media assets, and 3D hardware feasibility remain strictly **`Research Required` (`OD-011`)**. Never invent historical dates, specs, quotes, or predictions.

---

## Narrative Arc Overview (`Approved Direction`)

`Opening Sequence (Hero) -> Ch 01 The Beginning -> Ch 02 The Minds Behind -> Ch 03 The Evolution -> Ch 04 The Architecture -> Ch 05 The Next Frontier`

---

## CHAPTER 01 — THE BEGINNING (`PRD-CH01-001`, `PRD-CH01-002`)

- **Core Purpose (`Approved Direction`):** Establish *why* computer graphics and visual computing matter before introducing GPU companies or product names — shifting computers from sequential symbol processors into interactive visual instruments.
- **Explicit Narrative Boundary:** Chapter 01 explores four focused documentary inquiry areas (`Research Required` for historical evidence) without turning into an encyclopedic history of all computer graphics applications:
  1. Why visual computing became increasingly significant across computing workloads.
  2. Which architectural and computational limitations characterized earlier sequential computing approaches.
  3. How dedicated graphics hardware emerged alongside general-purpose computing (`Research Required`).
  4. How early graphics hardware developments formed a foundation toward modern GPU architectures (`Research Required`).
- **Opening Narrative Pickup:** Flows directly from Opening Sequence Stage 4 (`Video Hero`), framing curated representative domains (`early graphics, engineering simulation, CAD/3D design, film CGI/VFX, real-time gaming` — `Provisional Concept` / `Research Required`) strictly as illustrations of rising computational demand rather than standalone industry histories.
- **Key Historical Investigation Questions (`Research Required`):**
  1. What computational demands drove the development of dedicated graphics hardware? (`Research Required`)
  2. Which technical limitations encouraged the separation of graphics workloads from general-purpose computing? (`Research Required`)
  3. How did graphics workloads and hardware capabilities influence one another over time? (`Research Required`)
- **Required Visual Materials (`OD-011`):** Verified archival computer graphics imagery/stills, curated comparative visuals contrasting early wireframe/2D output against later graphical breakthroughs, and restrained SVG/annotated conceptual frames (`Authentic` vs explicitly labeled `Illustrative`).
- **Potential Interactive Moments (`Provisional Concept`):** Controlled visual comparison or interactive stepped sequence contrasting general-purpose sequential output limits vs dedicated graphics acceleration demands — paired with atmospheric Opening-to-editorial visual pacing ([EXPERIENCE_SPECIFICATION.md](../02-design/EXPERIENCE_SPECIFICATION.md)).
- **Transition to Chapter 02:** Moving from exploring the technical demands that encouraged dedicated graphics hardware to introducing the engineers and startups who stepped forward to pursue visual computing.

---

## CHAPTER 02 — THE MINDS BEHIND (`PRD-CH02-001`, `PRD-CH02-002`)

- **Core Purpose (`Approved Direction`):** Introduce the founding teams and formative visions behind **NVIDIA** and **ATI Technologies / AMD**, humanizing the industry's origins without collapsing into sprawling, unfocused personal biographies.
- **Confirmed Protagonists & Historical Turning Point (`Approved Direction` / `Research Required` for dates & archival verification):**
  - **NVIDIA:** **Jensen Huang**, **Chris Malachowsky**, **Curtis Priem**.
  - **ATI Technologies:** **Lee Ka Lau**, **Benny Lau**, **Kwok Yuen Ho (K.Y. Ho)**.
  - **Industry Transition:** ATI's landmark transition following its acquisition by **AMD in 2006** (`PRD-CH02-002`).
- **Focused Editorial Lenses (Anti-Biography Guardrail):**
  1. **Founding Context & Industry Conditions:** What early 3D/PC hardware chaos, fragmented graphics standards, and workstation gaps existed at founding?
  2. **Early Ambitions & Pivotal Decisions:** What technological bets shaped each company's survival and differentiation?
  3. **Company Evolution:** How contrasting engineering cultures positioned both companies—and how the 2006 AMD acquisition reshaped ATI's silicon trajectory into modern Radeon computing.
- **Required Visual Materials (`OD-011`):** Authentic, licensing-cleared archival founder portraits and period company/industry photography framed cleanly via editorial asymmetric spreads ([DESIGN_SYSTEM.md](../02-design/DESIGN_SYSTEM.md) §4–5), with strict zero tolerance for synthetic/AI portraits.
- **Potential Interactive Moments (`Provisional Concept`):** Focused dual-lineage origin toggle or side-by-side milestone inflection beat preparing visitors conceptually for the unified dual-brand timeline ahead — without breaking monochrome restraint or stealing NVIDIA green / Radeon red into global chrome.
- **Transition to Chapter 03:** Having met the protagonists behind both lineages, step directly onto **one shared chronological timeline** examining the architectures they built across decades.

---

## CHAPTER 03 — THE EVOLUTION (`PRD-CH03-001`..`PRD-CH03-006`)

This is SILICON's central historical chapter and core documentary centerpiece.

### Structural Invariants & Open Hypotheses
- **Unified Shared Timeline (`Approved Direction` — `PRD-CH03-001`):** NVIDIA and ATI Technologies / AMD Radeon milestones progress along **one single chronological timeline axis**. They must never be split into isolated vendor product silos or shopping/spec comparisons.
- **Start from the Present Opening (`Approved Direction` direction / `Prototype Hypothesis` execution — `PRD-CH03-003`, `OD-003`):**
  - Chapter 03 opens anchored in the **present computing era**, visually rewinds backward to early graphics origins, and then advances chronologically forward through the evolutionary eras.
  - Specific visual transition choreography, rewind scrubbing pacing, direction indicators, and scroll/reverse release mechanics remain **`Prototype Hypothesis` / `Open Decision` (`OD-003`)** awaiting Experiment validation ([EXPERIENCE_SPECIFICATION.md](../02-design/EXPERIENCE_SPECIFICATION.md) §2).
- **Six Provisional Historical Eras (`Provisional Concept` / `Research Required` — `PRD-CH03-002`):** Provisional until full historical verification (`OD-011`) and Creative Director validation:
  1. **Before the GPU**
  2. **The Rise of 3D Graphics**
  3. **The GPU Revolution**
  4. **The Parallel Era**
  5. **The Real-Time Revolution**
  6. **Beyond Graphics**

### Three-Tier Presentation & Content Requirements (`Approved Direction` — `PRD-CH03-004`)

| Tier | Documentary Role | Required Content Elements | Visual & Interaction Treatment |
| --- | --- | --- | --- |
| **Tier 1 — Generation Overview** | Establishes macro technological epoch breaks. | Era title, verified year window, concise industry context, core architectural transition. | Monumental display year/era typography (`Space Grotesk`) anchoring hairline timeline axis (`Research Recommendation`). |
| **Tier 2 — Important GPU Generations** | Traces continuous evolutionary steps across both brands. | Verified product photography, generation framing, concise editorial & technological significance answering the 5 questions below. | Asymmetric editorial cards/beats along contextual horizontal desktop scroll (vertical stack on narrow viewports). |
| **Tier 3 — Iconic GPUs** | Deep dives into transformative architectural inflection points. | Verified Tier 2 essentials + deeper engineering breakdown + verified physical/architectural construction insights (`OD-011`). | Selective isolated 3D exploration on explicit user trigger (e.g., provisional `Inspect 3D` affordance when authentic 3D asset is verified) with annotated engineering callouts ([EXPERIENCE_SPECIFICATION.md](../02-design/EXPERIENCE_SPECIFICATION.md) §6). |

### Editorial Reasoning Guidelines Across Chapter 03 Milestones
The five questions below serve as **editorial reasoning guidelines** to shape curated narratives — **not** five mandatory paragraphs, fixed UI sections, or identical card templates repeated mechanically across every GPU. Editorial presentation should scale proportionally to each milestone's historical significance:
1. **What changed?** (Architectural inflection vs preceding hardware)
2. **What problem was being solved?** (Bandwidth, fixed-function rigidity, programmable shading, compute bottlenecks, lighting physics)
3. **Why was this breakthrough important?** (Significance beyond clock speed or retail benchmark bars)
4. **What did it enable?** (New software, rendering techniques, industries, or compute workloads)
5. **How did it influence the next generation?** (Forward historical continuity linking milestones to later eras)

### Proposed Iconic GPU Collection (`Provisional Concept` — `PRD-CH03-005`, Anti-Catalog)
- Placed near the close of Chapter 03 as a curated editorial archive (**proposed editorial grid / staggered masonry composition** inspired by object-focused museum browsing, *never* a final locked layout or sortable price/spec benchmark catalog).
- Preserves quiet darkroom object isolation (`Name + Year` notched frame metadata as a provisional example — `Research Recommendation`) with unambiguous activation cues for interactive Tier 3 milestones. Final inclusion roster remains **`Research Required` (`OD-011`)**.
- **Transition to Chapter 04:** Having traced *when and why* milestones arrived chronologically across eras, pause the timeline and open the hardware hood to ask *how GPUs actually execute this work internally*.

---

## CHAPTER 04 — THE ARCHITECTURE (`PRD-CH04-001`)

- **Core Purpose (`Approved Direction`):** Demystify internal GPU operation clearly for curious visitors — progressing cleanly **from physical hardware components to parallel computational behavior** without degenerating into an illustrated dry university textbook.
- **Narrative Progression (`Provisional Concept` / `Research Required` for technical verification):**
  1. **Physical Foundation -> Architecture Overview:** Silicon die, compute arrays, board-level subsystems, and specialized fixed/programmable units.
  2. **Parallel Processing Paradigm (`Research Required`):** Examines how parallel processing handles graphics and matrix-heavy workloads differently from general-purpose CPU designs—framed strictly as differing architectural design priorities and workload trade-offs rather than an absolute dichotomy. Execution-unit counts, physical organization, and scheduling vary across GPU vendors and hardware generations rather than following a single universal hardware model; concrete architectural claims require verification against authoritative sources (`Research Required`).
  3. **Shader Architecture:** Progression from rigid pipeline stages to flexible programmable shaders computing vertices, pixels/fragments, and general compute threads.
  4. **Memory Architecture & VRAM:** Why bandwidth, cache hierarchies, wide buses, and high-speed VRAM feed massively parallel throughput.
  5. **The Rendering Pipeline:** Visual step-by-step transformation from 3D geometry & textures to rasterized shaded pixels on screen.
  6. **Ray Tracing Acceleration:** Physical light simulation concepts, BVH traversal/intersection hardware concepts, and hybrid raster + ray-traced rendering.
- **Diagram Clarity & Audience Calibration Mandate:** Every topic pairs concise plain-language explanation with clear schematics (SVG/D3 paths or controlled stepped diagrams — [EXPERIENCE_SPECIFICATION.md](../02-design/EXPERIENCE_SPECIFICATION.md)), adhering strictly to `Technical Interpretation` labeling ([EDITORIAL_FRAMEWORK.md](./EDITORIAL_FRAMEWORK.md) §5). Visual explanations must genuinely illuminate computational concepts rather than become decorative diagrams, and explanatory depth must remain calibrated to the target audience defined under **`OD-001`**.
- **Transition to Chapter 05:** Once readers grasp *why GPUs act as massively parallel computing engines*, show how those exact primitives propel computing beyond traditional computer graphics.

---

## CHAPTER 05 — THE NEXT FRONTIER (`PRD-CH05-001`)

- **Core Purpose (`Approved Direction`):** Connect decades of historical evolution (`Ch 03`) and parallel hardware architecture (`Ch 04`) to contemporary and emerging frontiers — closing the documentary with perspective and intellectual honesty.
- **Subject Scope (`Provisional Concept` / `Research Required`):**
  - **AI Acceleration:** How parallel matrix math evolved from graphics shading into large-scale machine learning execution.
  - **Neural Rendering:** Coupling physically based graphics pipelines with machine-learned reconstruction, denoising, and frame/appearance synthesis.
  - **Generative AI & Simulation:** Real-time world modeling, physics simulation, scientific digital twins, and computational media.
  - **Future GPU Directions:** Emerging memory, packaging, and efficiency trajectories (`Research Required`).
- **Strict Epistemic Discipline (`PRD-CH05-001`, [EDITORIAL_FRAMEWORK.md](./EDITORIAL_FRAMEWORK.md) §5):**
  - Clearly separate **Verified Present Capabilities** (*deployed mechanisms documented in computing research/engineering*) from **Future Hypotheses & Exploration** (*explicitly framed as open technical challenges, physical trade-offs, and trajectory questions*).
  - **Never** publish hype slogans, unverified roadmaps, or speculative predictions disguised as settled historical or technical fact.
- **Documentary Closing Resonance:** Echo Chapter 01's founding motivation without duplicating earlier history, clarifying how contemporary compute and AI grew directly from the historical evolution (`Ch 03`) and parallel hardware foundations (`Ch 04`).

---

## Cross-Chapter Traceability & Curation Gate (`OD-011`)

| Chapter | Layer 2 Requirements | Design & Interaction Coupling | Mandatory Pre-Draft Gate (`OD-011`) |
| --- | --- | --- | --- |
| **Ch 01 — The Beginning** | `PRD-CH01-001`, `PRD-CH01-002` | Asymmetric hero continuation + quiet charcoal editorial pacing | Cleared archival visual computing stills & verified era milestones |
| **Ch 02 — The Minds Behind** | `PRD-CH02-001`, `PRD-CH02-002` | Founder split compositions + careful contextual vendor markers | Verified founding context, 2006 AMD/ATI milestone sources, licensed portraits |
| **Ch 03 — The Evolution** | `PRD-CH03-001`..`PRD-CH03-006`, `OD-003` | Contextual vertical-to-horizontal timeline + *Start from the Present* prototype + staggered collection + Tier 3 3D modal | Verified release dates, final 6 eras, Tier 1–3 GPU roster, archival card photos & verified Tier 3 3D geometry |
| **Ch 04 — The Architecture** | `PRD-CH04-001` | High-contrast precision dark schematics (`SVG/D3` + `Oswald` micro-labels) | Technically verified schematic abstractions (`Technical Interpretation`) |
| **Ch 05 — The Next Frontier** | `PRD-CH05-001` | Clean obsidian atmosphere transitioning to calm closing thesis | Verified capability baselines & explicit separation of present fact vs hypothesis |
