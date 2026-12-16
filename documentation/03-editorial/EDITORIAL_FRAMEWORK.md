# SILICON — Editorial Framework

- **Status:** APPROVED
- **Version:** 1.0
- **Layer:** Layer 4B — Editorial & Narrative (`03-editorial/`)
- **Source:** Synthesized from [MASTER_PROJECT_INSTRUCTION.md](../00-governance/MASTER_PROJECT_INSTRUCTION.md) v1.2 (`APPROVED`), [PRODUCT_PHILOSOPHY.md](../01-product/PRODUCT_PHILOSOPHY.md) (`APPROVED` v1.0), and [PRD.md](../01-product/PRD.md) (`APPROVED` v1.0); formalized in Task 09
- **Authority:** Approved by Creative Director (Task 09 Layer 4 Formalization); technical governance and documentation architecture remain delegated to Design & Technical Advisor. Approval formalizes editorial foundations while preserving all `Provisional Concept`, `Open Decision` (`OD-001`–`OD-011`), and `Research Required` classifications.
- **Phase:** Design & Editorial Foundation

> **Maturity Classification Legend:**
> - **Approved Direction:** Directly anchored in `APPROVED` Layer 1 (`MASTER_PROJECT_INSTRUCTION.md` v1.1) or Layer 2 (`01-product/*` v1.0) specifications.
> - **Prototype Direction:** Direction agreed for isolated prototype validation.
> - **Provisional Concept:** Editorial model structured for review prior to formal Creative Director approval.
> - **Open Decision:** Unresolved editorial question (`OD-001`, `OD-002`, `OD-011`) requiring research or Creative Director decision.
> - **Research Recommendation:** Non-normative transfer insight regarding prose pacing and editorial-visual pairing.

---

## 1. Editorial Philosophy (`Approved Direction`)

Every word inside SILICON exists to illuminate how visual computing evolved and why hardware engineering breakthroughs changed what computers can do (`PRODUCT_PHILOSOPHY.md` §2–7):

1. **"Products Are Milestones. Technology Is the Story." (`PRD-CORE-002`):** Hardware cards, silicon dies, and release years serve as temporal markers within one continuous computing arc — never as isolated product spec sheets or retail entries.
2. **Historical Context Matters:** A breakthrough only makes sense when readers see what visual problem, bandwidth bottleneck, or computational constraint existed just before it arrived.
3. **Engineering Breakthroughs Lead the Drama:** Instead of naming models sequentially (`X -> Y -> Z`), prose highlights architectural shifts (fixed-function pipelines, hardware transform & lighting, programmable shading, unified shaders, general-purpose compute, ray tracing, tensor/neural acceleration).
4. **Visual Storytelling Complements Technical Explanation (`PRD-CORE-003`):** Diagrams, archival video, and selective 3D geometry shoulder spatial/mechanistic complexity; writing supplies historical anchoring, cause-and-effect insight, and editorial composure.
5. **Concise Writing Must Never Sacrifice Accuracy (`PRD-CONTENT-005`):** Tight pacing strips filler adjectives and hype, **never** historical precision, caveats, or attribution boundaries.

---

## 2. Narrative Structure (`Provisional Concept` Anchored to `Approved Direction`)

SILICON weaves seamlessly across **six narrative modes** so chapters feel like an authored documentary rather than alternating disconnected encyclopedia boxes:

| Narrative Mode | Role in Documentary Flow | Typical Transition Pattern |
| --- | --- | --- |
| **Historical Context** | Frames computing constraints, industry inflection points, or creative demands of an era. | Sets stage before introducing founders or milestones (`Ch 01`, `Ch 02`, `Ch 03` Tier 1). |
| **Human Stories** | Grounds hardware in founders' early ambitions, pivotal bets, and corporate turning points without sprawling biographies. | Bridges why graphics mattered (`Ch 01`) to who built the early competitors (`Ch 02`). |
| **Product Milestones** | Anchors abstract engineering shifts onto concrete landmark GPUs along one combined NVIDIA + ATI/AMD axis. | Grounded focal points emerging out of Historical Context (`Ch 03` Tiers 2 & 3). |
| **Engineering Breakthroughs** | Answers *how* a milestone actually overcame prior limits and unlocked subsequent generations. | Pairs directly with Product Milestones in `Ch 03` and deepens into `Ch 04`. |
| **Technical Explanation** | Translates internal hardware mechanics (pipelines, shaders, VRAM, parallel cores, ray traversal) cleanly for curious non-specialists. | Translates historical evolution into lasting conceptual mental models (`Ch 04`). |
| **Future Implications** | Connects documented architectural history forward into ongoing compute frontiers with strict epistemic restraint. | Closes the arc cleanly in `Ch 05`, echoing `Ch 01`'s thesis without speculative hype. |

---

## 3. Reusable Content Hierarchy (`Provisional Concept`)

Content across all five chapters composes consistently from this **7-level documentary hierarchy**:

1. **Chapter:** Top-level documentary movement (`Ch 01`–`Ch 05`), each holding one irreducible thesis and atmospheric signature ([DESIGN_SYSTEM.md](../02-design/DESIGN_SYSTEM.md) §6).
2. **Section:** Thematic or chronological sub-movement inside a chapter (e.g., an industry catalyst in `Ch 01`, a founding origin in `Ch 02`, a historical era in `Ch 03`, or an architectural subsystem in `Ch 04`).
3. **Narrative Moment:** Focused viewport beat introducing one clear claim, transition, or turning point (*"one strong idea per visual frame"* — `Research Recommendation`).
4. **Historical Milestone:** Dated artifact entry uniting NVIDIA or ATI/AMD hardware/company history cleanly in sequence (assigned explicitly to **Tier 1 Era Overview**, **Tier 2 Important GPU**, or **Tier 3 Iconic GPU** in Chapter 03).
5. **Technical Explanation:** Concise prose + optional layered deep-dive unpacking *why it worked* without dumping unmotivated textbook jargon (`PRD-CH04-001`).
6. **Supporting Visual:** Verified photography, film clip, or SVG schematic paired intentionally with the prose beat it clarifies.
7. **Interactive Exploration:** Selective hands-on mechanism (horizontal timeline progression, diagram stage scrubbing, or activated Tier 3 3D inspection — [EXPERIENCE_SPECIFICATION.md](../02-design/EXPERIENCE_SPECIFICATION.md)).

**When to Use Which Level:** Use **Narrative Moments + Supporting Visuals** for smooth atmospheric storytelling; elevate to **Historical Milestones** only when marking verified evolutionary shifts; invoke **Interactive Exploration** strictly when direct manipulation reveals structure or sequence better than static reading (`PRD-EXP-003`).

---

## 4. Writing Principles (`Approved Direction` Style + `OD-001` / `OD-002` Open)

*Pending Creative Director resolutions on target reader technical depth (`OD-001`) and primary documentary language / localization scope (`OD-002`), all SILICON copy adheres to the following **editorial guidelines** (intended to sustain conciseness, readability, narrative pacing, and technical accuracy — never sacrificing necessary historical context or technical explanation merely to satisfy a rigid word or sentence cap):*

| Format Element | Editorial Writing Guideline | Avoid / Prohibited |
| --- | --- | --- |
| **Headlines (`Space Grotesk`)** | Declarative, evocative, grounded; keep tight and punchy (*around a single scannable clause as a pacing guideline, not a fixed word quota*) to signal turning points cleanly. | Clickbait, empty slogans (`"Revolutionizing Everything Forever"`), SaaS promotional bragging. |
| **Subheadings** | Clarify scope shifts or technical subjects directly between narrative beats. | Generic marketing teasers detached from engineering reality. |
| **Body Copy (`Manrope`)** | Active, authoritative editorial prose (*favor brief, focused paragraphs per narrative beat where pacing calls for restraint, expanding only as needed so accuracy stays intact*); introduce technical concepts through clear analogies paired with sound mechanics. | Dense unbroken walls of prose; unexplained acronyms; benchmark spreadsheet narration; marketing hype. |
| **Captions** | Identify exact artifact, subject/model revision, year, role (`Authentic` vs `Illustrative`), and archival attribution concisely without dropping required context. | Ambiguous labels or generic uncredited captions. |
| **Technical Explanations** | Progressive clarity: *(1) Plain-language problem -> (2) Hardware/algorithmic mechanism -> (3) Historical impact*. | Textbook equation dumps without visual correspondence; hand-wavy `"AI magic"` buzzwords. |
| **Timeline Annotations (`Oswald`)** | Ultra-terse chronological & engineering anchors (`YEAR • MILESTONE • CORE SHIFT`). | Unverified release dates, guessed clock/transistor figures, SKU price badges. |
| **Historical Context** | Situates industry reality honestly (both NVIDIA and ATI/AMD constraints, market catalysts, competing technical answers). | One-sided brand glorification, invented drama, undocumented anecdotes. |
| **Source Citations** | Traceable citation records in archival/source metadata (backed by future `03-editorial/HISTORICAL_SOURCE_POLICY.md`). | Unattributed claims or synthetic summaries treated as primary sources. |

---

## 5. Historical Accuracy and Sources (`Approved Direction` — `PRD-CORE-004`, `PRD-CONTENT-001`)

Historical credibility is non-negotiable (`PRODUCT_PHILOSOPHY.md` §7). Every factual statement, release year, architecture attribution, and hardware visual undergoes verification governed under **`OD-011` (`Research Required`)** and future curated `03-editorial/HISTORICAL_SOURCE_POLICY.md`.

### Five-Tier Epistemic Evidence Taxonomy
Every draft entry and asset manifest record must distinguish explicitly among five truthfulness categories:

1. **`Verified Historical Fact`:** Dates, product releases, founders, corporate acquisitions (e.g., AMD–ATI in 2006), and published engineering mechanisms corroborated by authoritative primary/peer-reviewed/official historical records (`research-verified`).
2. **`Technical Interpretation`:** Clear conceptual synthesis translating complex hardware mechanics (e.g., simplified rendering pipeline stages in `Ch 04`) accurately for editorial clarity without falsifying underlying computer architecture.
3. **`Editorial Interpretation`:** Curatorial framing connecting historical events into documentary narrative themes (must remain clearly distinguishable from raw chronology and faithful to verified facts).
4. **`Unverified Claim` (`STOP / TAG`):** Any recalled spec, release timing, attribution, or causal link lacking verified primary confirmation — **must be flagged `Research Required` and excluded from publication drafts**. Never invent specifications, dates, people, quotes, or capabilities (`PRD-CONTENT-001`).
5. **`Hypothesis / Prediction`:** Forward-looking engineering discussion (`Ch 05`) grounded in documented industry trends — **must be framed explicitly as ongoing research/trajectory, never as established future certainty**.

*(See [DESIGN_SYSTEM.md](../02-design/DESIGN_SYSTEM.md) §5 for visual provenance & licensing requirements tying imagery directly to this taxonomy.)*

---

## 6. Visual–Editorial Relationship (`Approved Direction`)

Words and visuals function as one composite instrument (`PRD-CORE-003`):

- **Never Place Decorative Filler Next to Prose:** Every photograph, film clip, schematic, or 3D scene must either **show the hardware being discussed**, **illustrate the architectural bottleneck prose names**, or **establish historical atmosphere grounded in authentic era media**.
- **Typography-as-Rhythm Integration:** Monumental timeline years (`Space Grotesk`) can mark epoch transitions spatially so body paragraphs (`Manrope`) remain uncrowded while concise `Oswald` labels anchor hardware roles along schematics (`Research Recommendation` from *The Other Side of Truth* & *AD.BOUTIQUE*).
- **Interactive Pairing Discipline:** Visuals and interactive behaviors must actively improve comprehension and remain visibly connected to the written narrative rather than floating independently. Specific visual-interaction behaviors — for example, collapsing prose next to a 3D canvas, docked hotspot callouts, or pointer-relative labels — are **provisional examples** only, not mandatory UI patterns; the exact presentation must be determined through prototype validation ([EXPERIENCE_SPECIFICATION.md](../02-design/EXPERIENCE_SPECIFICATION.md) §6).

*Next step within Editorial Foundation: apply these principles chapter by chapter in [CHAPTER_CONTENT_FRAMEWORK.md](./CHAPTER_CONTENT_FRAMEWORK.md).*
