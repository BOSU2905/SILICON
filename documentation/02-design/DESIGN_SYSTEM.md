# SILICON — Design System

- **Status:** APPROVED
- **Version:** 1.0
- **Layer:** Layer 4A — Design & Experience (`02-design/`)
- **Source:** Synthesized from [MASTER_PROJECT_INSTRUCTION.md](../00-governance/MASTER_PROJECT_INSTRUCTION.md) v1.2 (`APPROVED`), [ANTI_SLOP_RULES.md](../00-governance/ANTI_SLOP_RULES.md) (`APPROVED`), Layer 2 Product Authority ([01-product/*](../01-product/MASTER_PROJECT_CONTEXT.md) `APPROVED` v1.0), and non-normative research ([research/design-research/](../research/design-research/README.md)); formalized in Task 09
- **Authority:** Approved by Creative Director (Task 09 Layer 4 Formalization); technical architecture, engineering decisions, and documentation governance remain delegated to Design & Technical Advisor. Approval formalizes the design system foundation while preserving all `Prototype Direction`, `Provisional Concept`, `Open Decision` (`OD-001`–`OD-011`), and `Research Required` classifications.
- **Phase:** Design & Editorial Foundation

> **Maturity Classification Legend:**
> - **Approved Direction:** Directly anchored in `APPROVED` Layer 1 (`MASTER_PROJECT_INSTRUCTION.md` v1.1) or Layer 2 (`01-product/*` v1.0) specifications.
> - **Prototype Direction:** Direction agreed for isolated visual prototype validation (open to visual refinement after Creative Director review).
> - **Provisional Concept:** Structured design hypothesis or working token awaiting prototype validation and explicit Creative Director sign-off.
> - **Open Decision:** Unresolved visual specification requiring Creative Director decision (`OD-*`).
> - **Research Recommendation:** Non-normative transfer insight drawn from [REFERENCE_EXPERIENCE_REPORT.md](../research/design-research/REFERENCE_EXPERIENCE_REPORT.md) / [SILICON_DESIGN_RECOMMENDATIONS.md](../research/design-research/SILICON_DESIGN_RECOMMENDATIONS.md); not binding without Creative Director approval.

---

## 1. Design Philosophy (`Approved Direction`)

SILICON is an immersive interactive digital documentary guided by `"Products are milestones. Technology is the story."` Visual decisions exist to make GPU engineering history legible, atmospheric, and authentic — never to mimic a hardware marketplace or generic AI technology landing page.

1. **Dark Cinematic + Minimal Editorial (`PRD-VIS-001`):** Dark neutral surfaces act as a theatrical darkroom framing industrial silicon, die structures, and footage. Editorial restraint removes ornamental chrome so headlines, dates, and hardware command immediate attention.
2. **Visual Over Text (`PRD-CORE-003`):** Spatial diagrams, film footage, annotated hardware photography, and selective 3D views carry explanatory weight before dense prose. Typography pairs crisply with visuals rather than burying screens under walls of text.
3. **Hybrid Chapter Atmospheres (`PRD-VIS-004`):** One unified typographic and surface grammar binds the documentary together while permitting subtle tonal shifts across chapters to reflect shifting eras of computing.
4. **Editorial Asymmetry (`MASTER_PROJECT_INSTRUCTION.md` §05):** Layouts balance directional typography, visual anchors, and generous breathing room rather than repeating identical centered SaaS card grids.
5. **Strong Negative Space (`PRODUCT_PHILOSOPHY.md` §10):** Empty dark canvas space is structural, not accidental — it establishes pacing, legibility, and museum-like calm around each milestone.
6. **Authentic Visual Materials (`PRD-CORE-004`, `PRD-CONTENT-002`):** Archival photographs, silicon dies, videos, and 3D hardware models must portray real historical artifacts honestly; AI-generated imagery must never masquerade as documentary evidence.
7. **Anti AI-Slop Discipline (`PRD-VIS-005`):** Banned aesthetics ([ANTI_SLOP_RULES.md](../00-governance/ANTI_SLOP_RULES.md)) — unnecessary glowing orbs, RGB rainbow effects, fake sci-fi HUD widgets, gratuitous 3D geometry, and repetitive fade-up cards — must fail the mandatory **5-question visual gate** before prototyping or implementation.

---

## 2. Color System

### 2.1 Governing Color Rules (`Approved Direction`)
- **Monochrome Foundation (`PRD-VIS-001`):** Black, charcoal, mid-gray, and silver form the permanent structural palette of SILICON across background layers, editorial text, hairlines, and surfaces.
- **Strict Contextual Brand Accents (`PRD-VIS-002`):** **NVIDIA green** and **Radeon red** may appear strictly in historically grounded moments (for instance, distinguishing vendor lineages on the unified Chapter 03 timeline or highlighting founder/era inflection points in Chapter 02–03). Neither color may act as a global navigation theme, ambient glow, or persistent decorative brand skin.

### 2.2 Background, Surface & Text Hierarchy (`Provisional Concept` — Working Tokens Under Evaluation)

Exact hex and RGBA values below are strictly **provisional prototype starting tokens** (`Provisional Concept` / `Open Decision`) used to explore visual contrast in Experiment builds; they carry **no final palette approval** and introduce no extra brand colors:

| Role | Provisional Token | Provisional Value | Intended Usage | Maturity |
| --- | --- | --- | --- | --- |
| Primary Void Canvas | `--bg-void` | `#09090B` | Opening sequence, deep documentary sections, darkroom contrast | `Provisional Concept` |
| Charcoal Editorial Surface | `--bg-charcoal` | `#121316` | Primary chapter reading canvas and staggered archival gallery | `Provisional Concept` |
| Elevated Panel / Drawer | `--surface-elevated` | `#1A1C21` | Compact navigation index drawer, modal inspector frame | `Provisional Concept` |
| Hairline Border / Grid | `--border-hairline` | `rgba(229, 231, 235, 0.14)` | Timeline axis ticks, notched object frames (`Research Recommendation`), chapter rails | `Provisional Concept` |
| Primary Editorial Ink | `--ink-primary` | `#F2F2F0` | Display headings, primary narrative headlines, key labels | `Provisional Concept` |
| Secondary Body Ink | `--ink-secondary` | `#B8BBC2` | Editorial paragraphs (`Manrope`) tuned for sustained reading without glare | `Provisional Concept` |
| Muted / Technical Metadata | `--ink-muted` | `#7E8491` | Release years, architectural tags (`Oswald`), figure captions, timestamps | `Provisional Concept` |
| Silver Hardware Highlight | `--accent-silver` | `#D4D7DD` | Active progress hairline, active chapter dot, clean focus outlines | `Provisional Concept` |
| Contextual NVIDIA Lineage | `--accent-nvidia` | Muted emerald `#76B900` *(context-locked)* | Strictly timeline trace / historical NVIDIA callout markers | `Provisional Concept` (`OD-007`) |
| Contextual ATI/AMD Lineage | `--accent-radeon` | Muted crimson `#ED1C24` *(context-locked)* | Strictly timeline trace / historical ATI–AMD callout markers | `Provisional Concept` (`OD-007`) |

*Accessibility Constraint (`PRD-PERF-002`, WCAG 2.2 Level AA Target):* All foreground/background ink and UI component pairs (`--ink-primary`, `--ink-secondary`, `--ink-muted`, hairline controls, and contextual accents) must target **WCAG 2.2 Level AA** minimum contrast (`4.5:1` for normal text, `3:1` for large text, and `3:1` for UI components and graphical objects where applicable) and be contrast-verified during Layer 5 / Prototype validation before sign-off. Never use saturated full-screen color washes that obstruct legibility (`Research Recommendation`).

---

## 3. Typography System (`Prototype Direction` — `PRD-VIS-003`)

SILICON adopts the following three-family system specifically as the agreed **Prototype 01 direction** for visual validation (**not** a permanent product-wide lock):

| Family | Assigned Role | Functional Characteristics |
| --- | --- | --- |
| **Space Grotesk** | Primary Display Typography | Opening title reveal, chapter banners, monumental era numerals (`Research Recommendation` from *The Other Side of Truth* scale contrast), and section statements. |
| **Manrope** | Body & UI Typography | Editorial narrative prose, founder context, hardware significance captions, accessibility/skip labels, and interactive UI controls. |
| **Oswald** | Technical & Condensed Accents | Chronological timeline years, tier tags (`TIER 01`–`03`), hardware architecture callouts, diagram labels, and navigation chapter indices (`01`–`05`). |

- **Scope of Typographic Selection:** No additional or replacement font families may be introduced without Creative Director approval; however, the visual effectiveness of these three families remains subject to **Creative Director review and potential refinement after evaluating Prototype 01** (`PRD-VIS-003`).

### Typographic Usage Principles
- **Editorial Scannability (`PRD-CORE-003`):** Pair large declarative `Space Grotesk` statements with comfortable `Manrope` body columns (a desktop reading measure such as `~55–68ch` may serve as a **provisional reading-comfort guideline**, not a fixed constraint) so visual breathing room stays generous (`Research Recommendation` from *AD.BOUTIQUE* & *Persepolis* pacing).
- **Disciplined Technical Layer:** Keep `Oswald` uppercase/condensed micro-labels restrained and anchored cleanly along structural hairlines (`+` calibration ticks or corner label notches as **provisional examples**) rather than decorative telemetry clutter ([ANTI_SLOP_RULES.md](../00-governance/ANTI_SLOP_RULES.md)).
- **Fluid Responsive Scaling:** Display and editorial sizes should scale proportionally across desktop, tablet, and narrow screens (for example, via modern fluid CSS rules) while preserving clear typographic hierarchy (`Display > Section > Body > Technical Meta`). Exact scale steps, units, and ratios remain `Open Decision` pending prototype visual review.

---

## 4. Layout System

SILICON adopts a flexible compositional system rather than rigid repeating card templates, distinguishing **structural layout principles** from **provisional implementation examples**:

### Structural Principles (`Approved Direction` Foundation)
1. **Editorial Asymmetry (`Approved Direction`):** Narrative chapters alternate full-scope atmospheric beats with asymmetric visual-editorial compositions rather than uniform centered SaaS rows (`Research Recommendation`).
2. **Negative Space & Pacing (`Approved Direction`):** Generous horizontal margins and unhurried vertical intervals separate historical eras and hardware artifacts without heavy box borders or decorative dividers.
3. **Chrome Clearance (`PRD-EXP-002`):** Persistent minimal identity/orientation elements must preserve sufficient vertical and horizontal breathing room so fixed interface marks never overlap editorial prose or GPU photography during scroll (preventing collisions observed in *Lando Norris* & *SYBIOSME* research).

### Provisional Implementation Directions (`Provisional Concept` — Open to Prototype Validation)
4. **Adaptive Column Spine & Responsive Flow:** A multi-column desktop structure (such as a provisional 12-column spine) may anchor asymmetric splits while collapsing cleanly to vertical editorial hierarchy on tablet and mobile (`PRD-FUNC-005`). Exact breakpoints, gutters, margins, and aspect ratios are **not mandatory** prior to prototype evaluation.
5. **Immersive vs Editorial Density Modes:**
   - *Immersive Viewport Mode* (Opening Hero, Chapter Thresholds, Horizontal Chronology Stage): Near/full-viewport framing (e.g., viewport-scaled containers as a provisional example) presenting one focal idea per scene (`Persepolis` insight).
   - *Editorial Reading & Archive Mode* (Ch 01, Ch 02, Ch 03 Collection, Ch 04 Diagrams): Balanced editorial reading density; a staggered **editorial masonry composition** remains a **proposed composition (`Provisional Concept`)** for the *Iconic GPU Collection* (`PRD-CH03-005`), **not** a final locked layout decision.

---

## 5. Visual Asset Principles (`Approved Direction` & `PRD-CONTENT-002/003`)

Every visual asset serves historical comprehension or architectural explanation under strict authenticity rules (linked directly to [EDITORIAL_FRAMEWORK.md](../03-editorial/EDITORIAL_FRAMEWORK.md) §5):

| Asset Category | Design & Framing Standard | Provenance & Authenticity Gate |
| --- | --- | --- |
| **Historical GPU Photography & Product Imagery** | Crisp cutout or darkroom-lit studio framing on neutral matte charcoal surfaces; minimal notched frame metadata (`Name + Year`) avoiding store/SKU badge clutter (`Research Recommendation`). | Must depict actual historical hardware verified in future `HISTORICAL_SOURCE_POLICY.md` (`OD-011`). Zero mislabeled stand-ins. |
| **Archival Photographs & Founder Portraits** | Clean editorial crops with documented date/subject captions; subtle tonal harmonization into SILICON's monochrome mood without altering historical facts. | Source citation and licensing status required (`PRD-CONTENT-003`). Never AI-upscaled into fabricated detail. |
| **Architecture Diagrams & Technical Illustrations** | Crisp dark-mode vector schematics using hairline paths, clear directional flow, restrained `Oswald` labels, and optional contextual vendor color indicators (`Ch 04`). | Clearly marked as `Technical Interpretation` / `Illustrative Schematic`. Favor readable SVG/D3 vectors over fuzzy raster exports. |
| **Video Backgrounds (`Opening` & Thresholds)** | Self-hosted / CDN-controlled compressed MP4 with adaptive dark contrast scrim targeting **WCAG 2.2 Level AA** behind overlay copy/controls, verified poster still frame, `muted loop playsInline`, and accessible pause control (`Research Recommendation`). | Cleared footage license (`OD-011`). Avoid fragile external iframe/oEmbed runtime dependencies observed failing in *Lusion*. |
| **3D GPU Assets (`Tier 3 Selective`)** | Isolated darkroom PBR showcase lighting contrasting matte heatsinks, metallic shrouds, and PCB silk-screen details with clear inspect hotspots. | Authentic verified reference geometry only (`OD-011`). If verified 3D geometry is unavailable, retain authentic high-res photography or technical CAD schematics (`PRD-FUNC-006`). |

**Video Background Contrast & Scrim Validation (`PRD-PERF-002`, WCAG 2.2 Level AA):**
- Adding a dark overlay or scrim does **not** automatically guarantee contrast compliance.
- Text and controls placed over video must target **WCAG 2.2 Level AA** (`4.5:1` minimum contrast ratio for normal text, `3:1` minimum for large text, and `3:1` minimum for UI components and graphical objects where applicable).
- Contrast must be validated against **actual video frame variations**, specifically testing the **brightest and most visually complex frames** behind typography or controls rather than relying solely on theoretical overlay colors.
- If an overlay alone proves insufficient during visual inspection, strengthen the scrim gradient or place a more solid backing behind overlay copy/controls. Do **not** lock a single universal scrim opacity value as a blanket specification.

**Strict Research Exclusion (`PRD-CONTENT-004`):** Third-party screenshots stored in `documentation/research/` (`visual-references/` and `design-research/assets/`) are strictly internal reference tools and must **never** appear in shipped builds or public assets.

---

## 6. Visual Consistency Across Five Chapters (`Approved Direction` + `OD-007`)

Visual consistency does not mean visual monotony. Chapters share invariant structural DNA while modulating subtle atmosphere (`PRD-VIS-004`):

- **Global Visual Invariants (`Approved Direction` Foundations):**
  - Monochromatic base (`black` / `charcoal` / `gray` / `silver`) with strictly contextual NVIDIA green and Radeon red accents.
  - Agreed **Prototype 01** three-font role direction (`Space Grotesk`, `Manrope`, `Oswald` — subject to Creative Director review post-prototype, never substituted unilaterally).
  - Minimal line-based orientation grammar and restrained hairline discipline.
  - Zero AI-slop decorative glows, fake HUDs, or catalog pricing/benchmark grids.
- **Chapter Atmosphere Exploration Directions (`Provisional Concept` — `OD-007` Open):**
  *The chapter moods below are **creative exploration directions**, **not final approved art direction**. Each chapter atmosphere may be visually refined or adjusted after prototype review, and the **Creative Director** retains final authority over every chapter's visual identity:*
  - *Opening Sequence:* Deep void canvas + atmospheric montage lighting -> controlled hero contrast scrim.
  - *Ch 01 — The Beginning:* Subtle charcoal editorial surface transitioning smoothly into early computing visual context.
  - *Ch 02 — The Minds Behind:* Asymmetric monochrome contrast honoring early NVIDIA and ATI origins with strictly restrained contextual highlights where warranted.
  - *Ch 03 — The Evolution:* Neutral-to-obsidian progression across shared timeline milestones, contextual green/red timeline markers along one unified axis, shifting to matte dark-room framing for *Iconic GPU Collection*.
  - *Ch 04 — The Architecture:* High-contrast dark schematic atmosphere tuned for diagram legibility and structural clarity.
  - *Ch 05 — The Next Frontier:* Clean architectural obsidian darkness opening toward calm contemplative contrast without neon cyberpunk clichés.

*See [EXPERIENCE_SPECIFICATION.md](./EXPERIENCE_SPECIFICATION.md) for how these visual tokens behave under scroll, motion, 3D inspection, and reduced-motion modes, and [CHAPTER_CONTENT_FRAMEWORK.md](../03-editorial/CHAPTER_CONTENT_FRAMEWORK.md) for narrative structure per chapter.*
