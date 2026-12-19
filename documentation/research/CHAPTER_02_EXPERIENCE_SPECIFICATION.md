# SILICON — Chapter 02 Experience Specification: *Two Paths. One Industry.*

- **Status:** `PROPOSED`
- **Version:** `0.2` *(Updated for Creative Direction Revision: Dual Founder Portrait Opening)*
- **Layer / Scope:** Implementation-ready Design & Experience Specification (`documentation/research/`) awaiting **Creative Director** review and implementation authorization.
- **Recommended Foundation:** *Concept A — The Dual-Track Chronology Stage* from [CHAPTER_02_REFERENCE_STUDY_AND_EXPERIENCE_CONCEPTS.md](./CHAPTER_02_REFERENCE_STUDY_AND_EXPERIENCE_CONCEPTS.md), updated with the **Creative Direction Revision — Dual Founder Portrait Opening** (*replacing Chapter 02 opening video footage with historical founder photography*).
- **Governance Anchors:** [MASTER_PROJECT_INSTRUCTION.md](../00-governance/MASTER_PROJECT_INSTRUCTION.md), [ANTI_SLOP_RULES.md](../00-governance/ANTI_SLOP_RULES.md), [PRD.md](../01-product/PRD.md), [DESIGN_SYSTEM.md](../02-design/DESIGN_SYSTEM.md), [EXPERIENCE_SPECIFICATION.md](../02-design/EXPERIENCE_SPECIFICATION.md), [TECHNICAL_ARCHITECTURE.md](../04-architecture/TECHNICAL_ARCHITECTURE.md), and [HISTORICAL_SOURCE_POLICY.md](../03-editorial/HISTORICAL_SOURCE_POLICY.md) (`PROPOSED v0.2`).
- **Historical & Asset Anchors:** [CHAPTER_02_HISTORICAL_RESEARCH.md](./CHAPTER_02_HISTORICAL_RESEARCH.md), [CHAPTER_02_SOURCE_AND_ASSET_INVENTORY.md](./CHAPTER_02_SOURCE_AND_ASSET_INVENTORY.md) (`PROPOSED v0.2`), and [CHAPTER_02_FOUNDER_PORTRAIT_RESEARCH.md](./CHAPTER_02_FOUNDER_PORTRAIT_RESEARCH.md) *(Archived future reference: [CHAPTER_02_ARCHIVAL_VIDEO_RESEARCH.md](./CHAPTER_02_ARCHIVAL_VIDEO_RESEARCH.md))*.

> **Decision Classification Legend (Strictly Enforced Across All Sections):**
> - **`[APPROVED EXISTING]`** — Bound by approved SILICON governance, visual identity, viewport hierarchy, or Creative Director addenda (`MASTER_PROJECT_INSTRUCTION.md`, `DESIGN_SYSTEM.md` v1.0, `EXPERIENCE_SPECIFICATION.md` v1.0, Task 30 *Dual Archival Opening* addendum).
> - **`[PROPOSED DESIGN]`** — Refined experiential structure, spatial framing, progressive disclosure, and motion choreography proposed for implementation approval.
> - **`[OPEN CD DECISION]`** — Explicit creative judgment calls highlighted for Creative Director decision prior to Experiment/Primary coding.
> - **`[TECH RECOMMENDATION]`** — Engineering structure, GSAP ScrollTrigger orchestration, fallback, and accessibility implementation guidance.

---

## 1. Final Experience Narrative

- **`[APPROVED EXISTING]` Documentary Imperative:** Preserve SILICON's core principle (*"Products are milestones. Technology is the story."*) and Dark Cinematic + Minimal Editorial identity across Chapter 02 — *The Minds Behind*. Do not turn the chapter into a generic SaaS feature comparison, a symmetrical company landing page, a collection of identical horizontal cards, or two long-form corporate CVs.
- **`[PROPOSED DESIGN]` Narrative Premise (*TWO PATHS. ONE INDUSTRY.*):**
  - The current vertical Chapter 02 (`6,980px` at `1920×1080` across [ChapterTwoMindsBehind.tsx](../../src/features/chapterTwo/ChapterTwoMindsBehind.tsx)) presents all founding biographies, SEC incorporation notes, and milestone rows inline simultaneously.
  - The refined experience separates **Atmospheric Visual Storytelling** on the primary horizontal stage from **Documentary Depth** tucked into an on-demand **Archival Dossier Sheet**, organized as four intentional acts:
    1. **Dual Founder Portrait Opening (`100dvh`):** Left (**NVIDIA** — *Jensen Huang · Chris Malachowsky · Curtis Priem · Founded 1993*) and Right (**ATI Technologies** — *Lee Ka Lau · Benny Lau · Kwok Yuen Ho · Founded 1985*) establish two human engineering lineages through large-scale historical founder photography before asking the visitor to choose.
    2. **The Fork (`TWO PATHS. ONE INDUSTRY.`):** An integrated darkroom company selector invites the visitor to enter either **NVIDIA (`1993`)** or **ATI → AMD Radeon (`1985`)**, with seamless switching at any point.
    3. **Selected Horizontal Chronology (`4 Milestones per Path`):** Each company unfolds across 4 visually distinct milestones answering *What problem existed → What changed → Why it mattered → What happened next*.
    4. **2006 Convergence & Chapter 03 Bridge:** Both paths conclude on **`2006`**, presenting **AMD's acquisition of ATI Technologies** and **NVIDIA's GeForce 8800 GTX (`G80`) + CUDA breakthrough** as two historically separate developments uniting one shared parallel computing industry heading into **Chapter 03 — *The Evolution***.

```mermaid
flowchart LR
  CH1_EXIT["Ch 01 Exit (Vertical Breathe)"] --> OPENING["Dual Founder Portrait Opening: LEFT NVIDIA | RIGHT ATI"]
  OPENING -->|"Scroll / Skip Opening"| FORK["Statement & Selector: TWO PATHS. ONE INDUSTRY."]
  FORK -->|"Select NVIDIA (1993)"| NV_CHRON["NVIDIA Horizontal Stage (4 Milestones)"]
  FORK -->|"Select ATI -> AMD Radeon (1985)"| ATI_CHRON["ATI Horizontal Stage (4 Milestones)"]
  NV_CHRON <-->|"Integrated Switcher (Stay in Ch 02)"| ATI_CHRON
  NV_CHRON -->|"Optional Trigger"| DOSSIER["Archival Dossier Sheet (Founders · SEC Filings · Provenance)"]
  ATI_CHRON -->|"Optional Trigger"| DOSSIER
  NV_CHRON --> CONV["2006 Convergence: AMD+ATI & NVIDIA G80+CUDA"]
  ATI_CHRON --> CONV
  CONV -->|"Scroll Past Boundary (Unpin)"| CH3_BRIDGE["Vertical Bridge -> Chapter 03: THE EVOLUTION"]
```

---

## 2. Opening Composition — Dual Founder Portrait Opening (*Revised Creative Direction*)

> **Direction Supersession Note:** Per the Creative Director revision, Chapter 02 no longer opens with archival video footage. All opening video autoplay, playback, video encoding, and video preloading requirements are **removed from the Chapter 02 implementation plan**. Prior video research in [CHAPTER_02_ARCHIVAL_VIDEO_RESEARCH.md](./CHAPTER_02_ARCHIVAL_VIDEO_RESEARCH.md) is **retained strictly as archived future research material**.

### 2.1 Visual Architecture, Symmetry & Darkroom Treatment

- **`[APPROVED EXISTING]` Dual-Screen 50/50 Founder Split (`100dvh`):** Following Chapter 01's `.verticalExitSection` vertical transition buffer, Chapter 02 opens with an equal-importance, full-viewport (`100dvh`) 50/50 portrait stage:
  - **LEFT (`50%` desktop width): `NVIDIA` — `FOUNDED 1993`:** Introduces **Jensen Huang**, **Chris Malachowsky**, and **Curtis Priem** (`Santa Clara, California · Est. 1993`) anchored with a subtle `1px` contextual `--accent-nvidia` hairline accent and clean `Space Grotesk` + `Oswald` editorial typography.
  - **RIGHT (`50%` desktop width): `ATI TECHNOLOGIES` — `FOUNDED 1985`:** Introduces **Lee Ka Lau**, **Benny Lau**, and **Kwok Yuen Ho** (`Markham, Ontario · Est. 1985`) anchored with a matched `1px` contextual `--accent-radeon` hairline accent.
  - **Center Divide:** One razor-thin `1px` hairline rule (`var(--border-hairline)`) — zero glowing dividers, zero generic "VS" badges, zero fake telemetry HUDs, zero conventional profile bio cards.
- **`[APPROVED EXISTING]` Authentic Group Photography Priority & Unified Individual Composition:**
  1. Prioritize an **authentic verified historical group photograph** of all three NVIDIA founders (Left) and all three ATI founders (Right) when clearable and Creative Director-approved.
  2. Where suitable group photographs are unavailable (confirmed for current open-licensed archives in [CHAPTER_02_FOUNDER_PORTRAIT_RESEARCH.md](./CHAPTER_02_FOUNDER_PORTRAIT_RESEARCH.md)), compose **verified individual portraits arranged inside a unified editorial triptych** (three restrained full-height monochrome portrait bands separated by `1px` void gaps inside each 50% canvas — never boxy SaaS avatar cards!).
  3. **Strict Anti-Fabrication & Parity Gate:** Never synthesize AI founder portraits, never assume web images are reusable without license verification, and **never ship an unbalanced portrait-vs-hardware mismatch** without Creative Director approval. When founder portraits are awaiting permission clearance, display verified existing cleared hardware & silicon die plates (`public/media/ch02/`) symmetrically as an **approved temporary historical fallback** while preserving equal prominence for both founding teams' names and founding years (`1993` vs. `1985`).
- **`[PROPOSED DESIGN]` Darkroom Grading & WCAG 2.2 AA Contrast Rules:**
  - Photographs share restrained darkroom monochrome tonal harmonization (calibrated exposure, gentle radial/edge vignette, zero over-processed filters) so distinct photographic eras inhabit one documentary visual grammar.
  - All overlaid elements (`NVIDIA`, `1993`, `ATI TECHNOLOGIES`, `1985`, founder names, provenance captions, `[ SKIP OPENING ↓ ]`) preserve **WCAG 2.2 Level AA** contrast (`4.5:1` normal text, `3:1` large display/controls) verified against brightest image regions behind text.

### 2.2 Opening Wireframe (`1920 × 1080` Desktop)

```text
+---------------------------------------------------------------------------------------------------+
| SILICON (scrolling Hero mark above)                                      [ Global Progress Bar ]  |
+-------------------------------------------------+-------------------------------------------------+
| LEFT SCREEN (50vw) — NVIDIA                     | RIGHT SCREEN (50vw) — ATI TECHNOLOGIES          |
|                                                 |                                                 |
| 02 // THE MINDS BEHIND                          |                                  MARKHAM · 1985 |
| -- (1px --accent-nvidia tick)                   |                (1px --accent-radeon tick) --    |
|                                                 |                                                 |
|   [ Verified NVIDIA Group Photograph OR         |   [ Verified ATI Group Photograph OR            |
|     Unified 3-Portrait Editorial Slivers ]      |     Unified 3-Portrait Editorial Slivers ]      |
|   (Fallback until OD-011 clearance: NV1 /       |   (Fallback until OD-011 clearance: Graphics    |
|    RIVA 128ZX / GeForce 256 cleared plates)     |    Solution / EGA Wonder / R100 cleared plates) |
|                                                 |                                                 |
| FOUNDED 1993                                    |                                    FOUNDED 1985 |
| NVIDIA                                          |                                ATI TECHNOLOGIES |
| Jensen Huang · Chris Malachowsky · Curtis Priem |        Kwok Yuen Ho · Lee Ka Lau · Benny Lau    |
| [Verified Identity · Date · Source · License]   |   [Verified Identity · Date · Source · License] |
+-------------------------------------------------+-------------------------------------------------+
|                         SCROLL TO ENTER  ·  [ SKIP OPENING ↓ ] (keyboard focusable)               |
+---------------------------------------------------------------------------------------------------+
```

### 2.3 Restrained Cinematic Motion & Reduced-Motion Parity (`[APPROVED EXISTING]` + `[TECH RECOMMENDATION]`)

- **Native Vertical Entry (No Unskippable Wall):** Sits smoothly in vertical flow with `[ SKIP OPENING ↓ ]` (`min-height: 2.75rem`, keyboard/screen-reader focusable) jumping cleanly to `TWO PATHS. ONE INDUSTRY.`.
- **Documentary Image Choreography (`GPU-Composited Only`):**
  - Clean image reveal (`clip-path` / darkroom exposure lift upon entering Chapter 02 — no flashy zoom bounces).
  - Subtle, restrained large-format scaling (`scale(1.00 → 1.045)` slowly on entry or gentle scrub) paired with controlled opposing vertical scroll parallax across the Left/Right photographic planes.
  - Progressive founder-name appearance (*Jensen Huang → Chris Malachowsky → Curtis Priem* left; *Kwok Yuen Ho → Lee Ka Lau → Benny Lau* right) staggered gently in sync with the reveal, resolving cleanly into the `TWO PATHS. ONE INDUSTRY.` threshold.
- **Reduced Motion (`prefers-reduced-motion: reduce`, `AC-010`):** Suppresses scale drift, reveal wipes, and opposing scroll parallax; renders full-contrast static founder photographs (or temporary cleared hardware fallback) with all six founder names visible immediately at `opacity: 1`.
- **Missing Asset Fallback (`PRD-FUNC-004`):** If any portrait fails network loading or remains un-cleared under `OD-011`, render the verified cleared darkroom `.webp` asset without broken-image icons or layout shift (`aspect-ratio` / container locked).

### 2.4 Founder Portrait Readiness & Approved Temporary Fallback (`OD-011`)

> Detailed provenance URLs, identity disambiguation warnings (excluding unrelated Wikimedia commons namesakes of Benny Lau & Kwok Yuen Ho), and institutional licensing paths are audited in [CHAPTER_02_FOUNDER_PORTRAIT_RESEARCH.md](./CHAPTER_02_FOUNDER_PORTRAIT_RESEARCH.md).

| Asset Track | Verification Status (`Dec 2026 Audit`) | Portrait Coverage & Clearance Status | Approved Fallback Until Cleared (`PRD-CONTENT-002`) |
|---|---|---|---|
| **`REQ-CH02-PORT-NV01` (Left — NVIDIA Trio)** | **2/3 Individual Portraits Open-Licensed (Modern `2016–2026`); Group Photo & Curtis Priem `CLEARANCE REQUIRED`** | `Jensen Huang` (`CC0 1.0` `SC18`, `CC BY 4.0` `Stanford`) & `Chris Malachowsky` (`CC BY 4.0` `Maryland GovPics`) verified; **Curtis Priem** & **1993 group photo** require RPI / NVIDIA PR / CHM clearance (`GAP-02-01`). | Paired symmetrically with `nv-nv1-die.webp`, `nv-riva128-die.webp`, `nv-geforce256-card.webp` (`CC0`/`PD`) inside crisp Left darkroom field until Creative Director selects/clears final portrait set. |
| **`REQ-CH02-PORT-ATI01` (Right — ATI Trio)** | **0/3 Individual Open-Licensed; 2 Primary Archive Leads (`Torstar 1993` + `CHM 2021`) `CLEARANCE REQUIRED`** | **Kwok Yuen Ho** (`Digital Archive Ontario / Toronto Star` Apr 13, 1993 by Keith Beaty — license via `syndicate@torstar.com`) + **Benny Lau & Lee Ka Lau** (`CHM Cat. 102792249` — license via `research@computerhistory.org`) identified (`GAP-02-02`). | Paired symmetrically with `ati-graphics-solution.webp`, `ati-ega-wonder.webp`, `ati-r100-die.webp`, `ati-r420-die.webp` (`CC BY-SA 4.0`/`CC0`) inside crisp Right darkroom field — **equal visual weight guaranteed**. |

---

## 3. Company Selector Behavior (`TWO PATHS. ONE INDUSTRY.`)

### 3.1 Narrative Transition Choreography

- **`[APPROVED EXISTING]` Sequenced Context Before Choice:** Scrolling past (or skipping) the Dual Founder Portrait Opening softly lowers the luminosity of the split portrait backdrop into deep void `#09090b`, revealing the centered editorial thesis **`TWO PATHS. ONE INDUSTRY.`** alongside a concise 1-line bridge (*"Eight years apart, two teams solved different bottlenecks — before forging one shared computing era."*), followed immediately by two interactive **Lineage Entry Portals**.
- **`[PROPOSED DESIGN]` Selector Design — Documentary Portals, Not SaaS Tabs:**
  - Rather than placing two small browser-tab pills over a crowded text box, the selector fills the desktop viewport cleanly as **two expansive vertical architectural monoliths** (`width: ~42vw` each, `max-width: 44rem`, thin `1px` `var(--border-hairline)` perimeter, subtle `nv-nv1-die.webp` vs `ati-r100-die.webp` low-opacity darkroom underlays):
    - **Left Portal (`NVIDIA · 1993`):** Monumental `1993` + `NVIDIA`, subtitle `Santa Clara · Workstation 3D to Consumer GPU`, subtle `--accent-nvidia` `1px` top hairline, CTA cue **`ENTER PATH →`**.
    - **Right Portal (`ATI → AMD RADEON · 1985`):** Monumental `1985` + `ATI → AMD RADEON`, subtitle `Markham · Display Compatibility to Radeon`, subtle `--accent-radeon` `1px` top hairline, CTA cue **`ENTER PATH →`**.
  - On focus/hover, the selected portal brightens its `1px` perimeter line and reveals its preview silhouette while the unfocused portal steps back delicately (`opacity: 0.58`), without glowing borders or bounce transitions.
- **`[PROPOSED DESIGN]` Persistent In-Journey Switcher (No Page Restart):**
  - Once inside the pinned horizontal journey (`Section 4` or `Section 5`), a restrained **Lineage Switcher Rail** remains anchored safely at top-left below/beside chrome clearance (`CH 02 · SWITCH PATH: [ NVIDIA (1993) ] / [ ATI → AMD RADEON (1985) ]`).
  - Activating the alternate path swaps the active milestone dataset in place, preserves scroll-trigger pinning integrity (`ScrollTrigger.refresh()`), resets cleanly to Station 1 of the newly selected company, and leaves Chapter 01 untouched. Two competing horizontal timelines are **never** rendered side-by-side simultaneously.
- **`[OPEN CD DECISION]` Unclicked Scroll-Through Behavior:** Define whether scrolling directly downward past the `TWO PATHS. ONE INDUSTRY.` selector *without* clicking a portal automatically enters **`ATI → AMD Radeon (1985)`** (strict chronological priority), automatically enters **`NVIDIA (1993)`**, or holds gently at an accessible prompt until one path is chosen. *(Technical default recommendation: auto-enter **`NVIDIA (1993)`** or **`ATI (1985)`** seamlessly so wheel momentum is never blocked — `PRD-FUNC-002` zero scroll-trapping.)*

### 3.2 Selector & In-Journey Switcher Wireframe

```text
STATE A — ENTRY SELECTOR STAGE (1920 × 1080)
+---------------------------------------------------------------------------------------------------+
|                                      CHAPTER 02 · THE MINDS BEHIND                                |
|                                        TWO PATHS. ONE INDUSTRY.                                   |
|               "Before 2006 united visual computing, two architectures grew apart."                |
|                                                                                                   |
|  +-------------------------------------------+   +-------------------------------------------+    |
|  | === (--accent-nvidia 2px)                 |   | === (--accent-radeon 2px)                 |    |
|  | 1993                                      |   | 1985                                      |    |
|  | NVIDIA                                    |   | ATI -> AMD RADEON                         |    |
|  | Santa Clara · Workstation 3D Silicon      |   | Markham · Multi-Mode to DirectX 9        |    |
|  |                                           |   |                                           |    |
|  |   [ Low-key NV1 Silicon Underlay ]        |   |   [ Low-key Radeon R100 Underlay ]        |    |
|  |                                           |   |                                           |    |
|  |                       ENTER NVIDIA ->     |   |                 ENTER ATI -> AMD RADEON ->|    |
|  +-------------------------------------------+   +-------------------------------------------+    |
+---------------------------------------------------------------------------------------------------+

STATE B — TOP CHROME DURING HORIZONTAL JOURNEY (No collision with SILICON mark or global progress bar)
+---------------------------------------------------------------------------------------------------+
| PATH: (o) NVIDIA · 1993   ( ) ATI -> AMD RADEON · 1985          [ STATION 02 / 05 ]               |
+---------------------------------------------------------------------------------------------------+
```

---

## 4. NVIDIA Journey Structure (`1993 → 2006`, 4 Milestones + Convergence)

All milestone copy below strictly preserves verified historical facts and SEC filings from [CHAPTER_02_HISTORICAL_RESEARCH.md](./CHAPTER_02_HISTORICAL_RESEARCH.md). Zero unverified stats or invented quotes.

| Station | Monumental Year | Verified Title & Problem Solved (*What Changed / Problem / Why It Mattered / What Next*) | Spatial Composition & Visual Asset (`public/media/ch02/` + Dossier) |
| --- | --- | --- | --- |
| **N1** | **`1993–95`** | **The Workstation Bet & `NV1` (`STG-2000`)**<br>• *Problem:* Early consumer PCs lacked real-time Unix workstation 3D speed and affordable multimedia integration.<br>• *What Changed:* Founded in California (April 1993) by Jensen Huang, Chris Malachowsky, and Curtis Priem (`Sun GX` & `LSI Logic` veterans), NVIDIA built `NV1` integrating 3D, audio, and quadratic texture mapping (`May 1995`).<br>• *Why It Mattered:* Early technical integration missed the industry's upcoming API convergence (`Direct3D` / `OpenGL` triangles).<br>• *Next:* Forced an existential architecture reset in 1997. | **Archetype 1 — Editorial Spine + Tall Silicon Die:** Left monumental `1993–95` (`Space Grotesk`) + founder credit strip (*Huang · Malachowsky · Priem*) + `[ Archival Dossier ]`; Right full-height **`nv-nv1-die.webp`** (`CC0 1.0`). *(Verified `SEC Form S-1/A` bio citations tucked inside Dossier.)* |
| **N2** | **`1997`** | **Direct3D Survival Pivot — `RIVA 128` (`NV3`)**<br>• *Problem:* Proprietary quadratic surfaces stalled commercially once software coalesced around triangular polygon pipelines.<br>• *What Changed:* Canceling quadratic `NV2`, NVIDIA bet its survival on a clean 128-bit Direct3D triangle accelerator shipping in **August 1997**.<br>• *Why It Mattered:* Rescued NVIDIA commercially (`$86.8M` 9M-1998 product revenue, `Jan 22, 1999` NASDAQ IPO) and established fast six-month execution.<br>• *Next:* Shifting Transform & Lighting off the host CPU. | **Archetype 2 — Centered Macro Immersion + Floating Ledger:** Large widescreen focal presentation of **`nv-riva128-die.webp`** (`CC0 1.0`) with subtle horizontal depth shift, anchored cleanly by top-right `1997` stamp and bottom-left translucent editorial block (`rgba(9,9,11,0.88)` WCAG backing). |
| **N3** | **`1999`** | **Hardware Transform & Lighting — `GeForce 256` (`NV10`)**<br>• *Problem:* 3D scene vertex transforms and lighting math bottlenecked host CPUs as polygon counts climbed.<br>• *What Changed:* Integrated full hardware Transform & Lighting (`T&L`) onto a single consumer chip (`Fall 1999`), marketed by NVIDIA as the world's first **GPU**.<br>• *Why It Mattered:* Formally separated the Graphics Processing Unit from CPU geometry dependencies.<br>• *Next:* Opening fixed pipelines to developer-written shader code. | **Archetype 3 — Hardware Specimen Split:** Left large darkroom framed period card photograph **`nv-geforce256-card.webp`** (`Public Domain`, `Hyins 2010`); Right concise editorial column anchored by `1999`. |
| **N4** | **`2001`** | **Programmable Shaders — `GeForce3` (`NV20`)**<br>• *Problem:* Rigid fixed-function rendering confined visual developers to pre-wired shading equations.<br>• *What Changed:* Introduced consumer programmable vertex and pixel shaders (`2001`), turning pixels and vertices into developer-authored instructions.<br>• *Why It Mattered:* Laid the programmability foundation that culminated five years later in unified `G80` scalar shaders and `CUDA`.<br>• *Next:* Arriving at **`2006` Convergence**. | **Archetype 4 — Architectural Schematic Spread:** Large `2001` display typography paired with a crisp darkroom SVG architectural vector illustrating *Fixed Function → Programmable Vertex & Pixel Shaders* (explicitly labeled **`TECHNICAL INTERPRETATION · ILLUSTRATIVE SCHEMATIC`** under `HISTORICAL_SOURCE_POLICY.md` §4 since no cleared `NV20` die photo is currently bundled). |
| **N5** | **`2006`** | **Convergence Station (Shared Ending)** | See **Section 10** (`G80 + CUDA Nov 2006` alongside `AMD acquires ATI Oct 24, 2006`). |

---

## 5. ATI Technologies / AMD Radeon Journey Structure (`1985 → 2006`, 4 Milestones + Convergence)

All milestone copy preserves statutory Ontario incorporation records (`Array Technology Inc.`), `ATI Form 40-F`, and documented secondary context from [CHAPTER_02_HISTORICAL_RESEARCH.md](./CHAPTER_02_HISTORICAL_RESEARCH.md).

| Station | Monumental Year | Verified Title & Problem Solved (*What Changed / Problem / Why It Mattered / What Next*) | Spatial Composition & Visual Asset (`public/media/ch02/` + Dossier) |
| --- | --- | --- | --- |
| **A1** | **`1985–86`** | **Markham Origin & `Graphics Solution`**<br>• *Problem:* Mid-1980s IBM PC clones fractured across incompatible monochrome and color standards (`MDA`, `Hercules`, `CGA`).<br>• *What Changed:* Founded **August 20, 1985** in Markham, Ontario by Kwok Yuen Ho, Lee Ka Lau, and Benny Lau (`Array Technology Inc.`, renamed `ATI Technologies` Dec 1985), ATI launched an 8-bit ISA board unifying multiple video modes (`CW16800`).<br>• *Why It Mattered:* Pragmatic OEM manufacturing volume funded custom display silicon.<br>• *Next:* Stepping out from behind OEM contracts onto retail shelves. | **Archetype 1 — Editorial Spine + Hardware Board:** Left monumental `1985` + founder credit strip (*Lee Ka Lau · Benny Lau · Kwok Yuen Ho*) + `[ Archival Dossier ]` (`Array Tech → ATI`, `Form 40-F`, initial capitalization note on Francis Lau); Right vintage ISA board **`ati-graphics-solution.webp`** (`CC BY-SA 4.0`). |
| **A2** | **`1986–87`** | **Multi-Standard Retail Identity — `EGA` & `VGA Wonder`**<br>• *Problem:* Upgrading a monitor or PC threatened consumers' existing display software.<br>• *What Changed:* Released `EGA Wonder` and `VGA Wonder` multi-standard adapters bridging competing PC graphics formats on single monitors.<br>• *Why It Mattered:* Transformed ATI from a contract board assembler into an independent global graphics hardware brand.<br>• *Next:* Scaling beyond display standards into dedicated Windows GUI acceleration. | **Archetype 2 — Centered Board Immersion:** Widescreen darkroom framing of **`ati-ega-wonder.webp`** (`CC BY-SA 4.0`) with top-right `1986–87` stamp and bottom-left translucent editorial block preserving sharp PCB silkscreen legibility. |
| **A3** | **`1991–94`** | **2D Co-Processors & Public Capital — `Mach8` to `Mach64`**<br>• *Problem:* Graphical user interfaces (`Windows`) stalled host CPUs on repetitive bitmap blitting and window redraws.<br>• *What Changed:* Built dedicated 2D accelerators (`Mach8` `1991` → `Mach32` `1992` → `Mach64` `1994`) paired with ATI's **November 1993 TSX IPO** (`ATY`).<br>• *Why It Mattered:* Public equity capital financed ATI's heavy multi-million-dollar transition from 2D co-processors into full 3D silicon pipelines (`3D Rage`).<br>• *Next:* Reinventing the 3D architecture cleanly under the `Radeon` banner. | **Archetype 4 — Architectural Schematic Spread:** Large `1991–94` chronology numerals paired with a crisp darkroom SVG diagram contrasting Host CPU Blit vs. Dedicated `Mach` BitBLT 2D Co-Processor *(marked `TECHNICAL INTERPRETATION`; optional upgrade to already-inventoried `CC0` `VIS-02-ATI05 Mach64 GT-B` die later upon CD approval)*. |
| **A4** | **`2000–02`** | **Birth of Radeon — `R100` to `Radeon 9700 Pro` (`R300`)**<br>• *Problem:* Modern 3D titles demanded massive memory bandwidth efficiency and full DirectX 9 floating-point programmability.<br>• *What Changed:* Replaced *Rage* with **Radeon (`R100`, 2000)** adding HyperZ & hardware T&L, then delivered **Radeon 9700 Pro (`R300`, 2002)** with a `256-bit` memory bus and programmable pipelines.<br>• *Why It Mattered:* Cemented **Radeon** as a flagship GPU architecture rivaling NVIDIA at the DirectX 9 performance crown.<br>• *Next:* Arriving at **`2006` Convergence** (`ATI → AMD Radeon`). | **Archetype 3 — Optical Die Specimen Split:** Large framed optical die micrograph **`ati-r100-die.webp`** (`CC0 1.0`) left; balanced right editorial column anchored by monumental `2000–02` numeral. |
| **A5** | **`2006`** | **Convergence Station (Shared Ending)** | See **Section 10** (`AMD acquires ATI Oct 24, 2006 → AMD Radeon 2010` alongside `NVIDIA G80 + CUDA Nov 2006`). |

---

## 6. Milestone Presentation Anatomy (*Rotating Four-Archetype Grammar*)

To prevent repetitive "template card rows" (`ANTI_SLOP_RULES.md` §3), **adjacent milestones never use the same layout geometry**:

- **Mandatory Structural Discipline Per `100vw` Horizontal Station (`<= 45 words` primary visible copy):**
  1. **Chronological Anchor:** Monumental `Space Grotesk` year (`clamp(3rem, 5.5vw, 6.75rem)`).
  2. **Contextual Provenance Tag:** Condensed `Oswald` location / generation code + contextual `1px` vendor tick.
  3. **Core Engineering Question Grid:** Concise `Manrope` thesis answering *Problem → Breakthrough → Impact* (`max-width: 44ch`) + subtle inline `Next:` direction.
  4. **Monumental Hardware / Silicon Centerpiece:** Single locked `aspect-ratio` darkroom specimen with matched radial vignette (`max-height: 64dvh` on `1366×768` laptops so caption metadata never clips below bottom chronology rail).
  5. **Authentic Metadata Footer:** Mandatory `Modern Die Micrograph` / `Vintage Hardware Photo` / `Technical Interpretation` role + exact credit + license label (`DESIGN_SYSTEM.md` §5, `HISTORICAL_SOURCE_POLICY.md` §6).
  6. **Unobtrusive Progressive Trigger:** Hairline button `[ ARCHIVAL DOSSIER · FOUNDERS & FILINGS ]` (optional inspection, zero interruption to horizontal visual rhythm).

```text
DESKTOP HORIZONTAL MILESTONE ARCHETYPE 1 (e.g. N1 NVIDIA 1993-95 / A1 ATI 1985-86) · 1920 × 1080
+---------------------------------------------------------------------------------------------------+
| PATH: (*) NVIDIA · 1993   ( ) ATI -> AMD RADEON · 1985                    [ GLOBAL PROGRESS BAR ] |
+---------------------------------------------------------------------------------------------------+
|                                        |                                                          |
| -- (1px --accent-nvidia tick)          |   +--------------------------------------------------+   |
| SANTA CLARA · CALIFORNIA               |   |                                                  |   |
|                                        |   |                                                  |   |
| 1993—95                                |   |         [ nv-nv1-die.webp ]                      |   |
| The Workstation Bet & NV1              |   |         Large 1:1 Darkroom Silicon Specimen      |   |
|                                        |   |         (with restrained GSAP x-parallax)        |   |
| Consumer PCs lacked Unix workstation   |   |                                                  |   |
| 3D speed. Three architects integrated  |   |                                                  |   |
| 3D, audio, and quadratic surfaces on   |   |                                                  |   |
| one chip — just before Direct3D        |   |                                                  |   |
| locked the industry onto triangles.    |   +--------------------------------------------------+   |
|                                        |   | MODERN DIE MICROGRAPH · GENUINE 1995 SILICON     |   |
| FOUNDERS: Huang · Malachowsky · Priem  |   | Fritzchens Fritz (2019) · CC0 1.0 Public Domain  |   |
| [ ARCHIVAL DOSSIER · FOUNDERS & SEC ]  |   +--------------------------------------------------+   |
|                                        |                                                          |
| Next: 1997 RIVA 128 Survival Pivot ->  |                                                          |
+---------------------------------------------------------------------------------------------------+
| 1993–95 (●)------------- 1997 -------------- 1999 -------------- 2001 -------------- 2006         |
+---------------------------------------------------------------------------------------------------+
```

---

## 7. Archival Dossier Interaction (*Progressive Disclosure*)

Inspired structurally by Andrey Solin's clean separation of **primary visual chronology** from **deep Case Study documentation**, adapted strictly into SILICON's monochrome darkroom language (`#121316` surface, crisp `1px` `var(--border-hairline)` divider — **zero white background flash**):

- **Trigger Mechanism:** Available on every milestone via the quiet `[ ARCHIVAL DOSSIER · FOUNDERS & FILINGS ]` hairline button (as well as directly via clicking any founder name credit). Defaults cleanly to the currently visible station's curated dossier tab (`Founders`, `Corporate & SEC Filings`, `Hardware Context`, `Sources & Provenance`).
- **Contained Structured Contents (Preserving 100% of Task 28 Research Without Visual Bloat):**
  1. **Founding Minds Roster:** Legal + editorial names (*Jen-Hsun "Jensen" Huang*, *Chris A. Malachowsky*, *Curtis R. Priem* / *Kwok Yuen "K.Y." Ho*, *Lee Ka Lau*, *Benny Lau*), verified prior careers (`Sun GX`, `LSI Logic Coreware`, `AMD`, `U of T`, `Wong's Electronics`), and candid historical disclosure on ATI's initial capital partner (*Francis Lau*).
  2. **Primary Corporate & SEC Filings:** Statutory Ontario Articles (*Aug 20, 1985*, *Form 40-F*), NVIDIA California Incorporation (*Apr 1993*, *Form S-1/A*), NASDAQ IPO (*Jan 22, 1999*, *S-1MEF*), TSX IPO (*Nov 1993*), AMD–ATI Closing (*Oct 24, 2006*, *Form 8-K/A*).
  3. **Historical Discrepancy & Nuance Notes:** Explains *Aug 20 vs. Aug 1, 1985*, *Oct 24 closing vs. Oct 25 press announcement*, and retrospective origins framing (*HISTORICAL_SOURCE_POLICY.md` §7).
  4. **Portrait Gap & Provenance Ledger:** Full source URL, creator, license, and honest statement of open-license portrait clearance gaps (`GAP-02-01..04`).
- **Accessibility & Focus Lifecycle (`AC-004`, `PRD-PERF-002`):**
  - Rendered with semantic dialog semantics (`role="dialog" aria-modal="true" aria-labelledby="..."`).
  - Dimmed left backdrop shade (`rgba(9, 9, 11, 0.72)`) allows clicking outside or pressing `Escape` or `Close ✕` to dismiss immediately.
  - Traps `Tab` / `Shift+Tab` inside the drawer while open, isolates wheel/touch scrolling inside `.dossierBody` (`overscroll-behavior: contain`) without disturbing underlying page `window.scrollY`, and returns focus straight back to the originating trigger button on close.

```text
ARCHIVAL DOSSIER OPEN STATE (1920 × 1080)
+---------------------------------------------------+-----------------------------------------------+
|  [ Dimmed Pinned Chronology Stage ]               |  ARCHIVAL DOSSIER · NVIDIA (1993)    [CLOSE ✕]|
|  rgba(9, 9, 11, 0.72) backdrop overlay            +-----------------------------------------------+
|                                                   |  FOUNDING TEAM                                |
|  Main horizontal canvas stays paused calmly       |  -------------------------------------------  |
|  behind scrim without losing window.scrollY       |  Jensen Huang (Jen-Hsun Huang)     Pres./CEO  |
|                                                   |  LSI Logic Coreware ('85-'93) · AMD ('83-'85)  |
|                                                   |  Chris Malachowsky               VP Eng.      |
|                                                   |  Sun Microsystems GX co-inventor ('87-'93)    |
|                                                   |  Curtis Priem                    CTO          |
|                                                   |  Sun GX single-chip GUI · IBM PGA             |
|                                                   |                                               |
|                                                   |  CORPORATE RECORD · SEC FORM S-1/A & S-1MEF   |
|                                                   |  California Inc. Apr 1993 · IPO Jan 22, 1999  |
|                                                   |                                               |
|                                                   |  ARCHIVAL GAPS & SOURCE LEDGER                |
|                                                   |  [GAP-02-01] 1990s portraits awaiting license |
+---------------------------------------------------+-----------------------------------------------+
```

---

## 8. Scroll & Reverse-Scroll Behavior

- **`[APPROVED EXISTING]` Natural Scroll Supremacy (`PRD-FUNC-001`, `PRD-FUNC-002`):**
  - Strictly **forbid** Andrey Solin's debounced magnetic snap timer (`3240 → 3880` auto-glide), wheel-event blocking, or discrete per-tick sliding. Smooth native vertical browser scrolling (`scroll-behavior` untouched on document root) drives everything deterministically.
- **`[PROPOSED DESIGN]` & `[TECH RECOMMENDATION]` Vertical-to-Horizontal Mechanics (`Desktop >= 1024px`):**
  - **Vertical Section 1 (`Dual Founder Portrait Opening` + `TWO PATHS. ONE INDUSTRY.` Fork):** Stays purely unpinned vertical flow (`~135–160dvh` total height). This creates deliberate pacing calm after Chapter 01's pinned montage and prevents jarring pin-to-pin fatigue.
  - **Horizontal Section (`Selected Lineage Chronology` + `2006 Convergence`):** Pins at `top top` (`pin: true`, `scrub: 0.9`, `anticipatePin: 1`, `invalidateOnRefresh: true`) translating a seamless `500vw` (`5 × 100vw`) horizontal stage across the viewport.
  - **Mandatory Global `ScrollTrigger` Priority Chain (Preserving Chapter 01 Intact):**
    1. `hero-to-ch01-reveal` (`OpeningExperience.tsx`): `refreshPriority: 2`
    2. `ch01-horizontal-pin` (`ChapterOneEvolutionMontage.tsx`): `refreshPriority: 1`
    3. `ch02-chronology-pin` (`ChapterTwoMindsBehind.tsx`): `refreshPriority: 0`
    4. `silicon-scroll-progress` (`ScrollProgressLine.tsx`): `refreshPriority: -1`
  - **Symmetric Track Equalization for Path Switching:** Both NVIDIA and ATI journeys share exact `500vw` geometry (`4 Stations + 1 Shared Convergence Station`). Switching companies inside the sticky bar swaps content immediately and runs `ScrollTrigger.refresh()` safely without shifting document `scrollHeight` or stranding the scrollbar!
  - **Reverse Scroll Guarantee:** Scrolling upward from Chapter 02 Station 3/4/5 smoothly scrubs back to Station 1, releases `ch02-chronology-pin` back up into the `TWO PATHS. ONE INDUSTRY.` selector & Dual Archival Opening, and continues reliably backward through Chapter 01 `Act 04 → Act 01`, `CHAPTER 01 / THE BEGINNING`, and Hero (`scrollY === 0`) without stuck fixed frames.

---

## 9. Progress Indicator Behavior

- **`[PROPOSED DESIGN]` Persistent Chapter Chronology Rail (Bottom Edge of Pinned Stage):**
  - Centered softly at `bottom: clamp(1rem, 2.2vh, 1.75rem)` with clear vertical separation from milestone captions and hardware specimens (`PRD-EXP-002` anti-collision rule).
  - Displays the active path's 5 milestone stops cleanly (`NVIDIA`: `1993–95 · 1997 · 1999 · 2001 · 2006` | `ATI→AMD`: `1985–86 · 1986–87 · 1991–94 · 2000–02 · 2006`) connected by a `1px` `var(--border-hairline)` track.
  - A subtle progress indicator (`--accent-nvidia` or `--accent-radeon` shifting smoothly toward `--accent-silver` as `progress → 1.0` at `2006`) glides proportionally across the rail tracks tied 1:1 to `ch02-chronology-pin` progress.
  - Each milestone year on the rail acts as a semantic interactive `<button>` (`aria-current="step"` on active landmark) jumping smoothly (`window.scrollTo`) to the matching normalized progress position inside `ch02-chronology-pin` — enabling fast exploration backward or forward without trapping the wheel.
- **Global Coherence:** Coexists cleanly with the top hairline [ScrollProgressLine.tsx](../../src/features/opening/ScrollProgressLine.tsx) (`refreshPriority: -1`), which tracks macro documentary position (`Hero → Ch 01 → Ch 02 → Future Ch 03`).

---

## 10. 2006 Convergence Choreography (`Station 5` on Both Paths)

- **`[APPROVED EXISTING]` Historical Separation Mandate:** **`2006` MUST be communicated accurately as two separate historical turning points occurring within one decisive window — NEVER as an NVIDIA + ATI corporate merger or single homogenized company trajectory.**
- **`[PROPOSED DESIGN]` Spatial Composition & Motion:**
  - As the horizontal track scrubs smoothly into the final `100vw` **`2006 CONVERGENCE`** spread, two architectural SVG convergence traces — `--accent-nvidia` descending from upper left and `--accent-radeon` descending from upper right — curve inward symmetrically to flank a massive centered **`2006`** display numeral, running cleanly **parallel** down a central spine rather than colliding into one mixed icon.
  - **Dual Historical Columns Beneath `2006`:**
    - **Left Track (`OCT 24, 2006 · AMD ACQUIRES ATI TECHNOLOGIES`):** Explains *why it mattered* (uniting AMD's x86 microprocessors with ATI's graphics silicon for heterogeneous computing), traces how ATI's Markham engineering heritage endured inside AMD (continuing *ATI Radeon* before unifying under **`AMD Radeon`** in `August 2010`), and pairs cleanly with **`ati-r420-die.webp`** (`130nm R420`, ATI's late independent flagship die) + SEC `Form 8-K/A` facts inside the Dossier (`$5.4B` July agreement / `$4.26B` cash + `57,946,017` shares closing).
    - **Right Track (`NOV 2006 · NVIDIA GEFORCE 8800 GTX [G80] & CUDA`):** Explains NVIDIA's parallel architectural leap — unifying separate vertex/pixel shaders into general scalar compute processors alongside **`CUDA`** — paired with **`nv-riva128-die.webp`** architecture continuity visual *(or restrained SVG diagram showing Fixed Stages → Unified Scalar Compute Arrays, pending future cleared `G80` die imagery)* + Dossier link.
  - Includes one quiet optional action **`EXPLORE [ALTERNATE COMPANY] PATH`** (`NVIDIA` or `ATI → AMD Radeon`) for visitors who wish to inspect the second origin journey before continuing downward into Chapter 03.

```text
2006 CONVERGENCE STATION (Station 05 / 05 — Reached at End of Either Path) · 1920 × 1080
+---------------------------------------------------------------------------------------------------+
|                                                                                                   |
|  1993 NVIDIA LINEAGE ───────────┐                           ┌──────────── 1985 ATI LINEAGE        |
|  (--accent-nvidia 1px path)      \                         /      (--accent-radeon 1px path)      |
|                                   \         2006          /                                       |
|                                    └─[ TWO SHIFTS, ONE ERA ]─┘                                    |
|                                                                                                   |
|  +------------------------------------------+   +------------------------------------------+      |
|  | NOV 2006 · ARCHITECTURAL BREAKTHROUGH    |   | OCT 24, 2006 · STRATEGIC ACQUISITION     |      |
|  | NVIDIA GeForce 8800 GTX (G80) & CUDA     |   | AMD Acquires ATI -> AMD Radeon           |      |
|  |                                          |   |                                          |      |
|  | Unified scalar shaders and CUDA turned   |   | AMD acquired ATI ($5.4B agreement / Oct  |      |
|  | dedicated rendering hardware into general|   | 24 close) to pair x86 CPUs with Radeon   |      |
|  | programmable parallel compute engines.   |   | GPUs — preserving Markham's GPU lineage  |      |
|  |                                          |   | from ATI Radeon into AMD Radeon (2010).  |      |
|  | [ Paired G80 Schematic / NV3 Lineage ]   |   | [ ati-r420-die.webp ]                    |      |
|  | [ Dossier: CUDA Timeline Notes ]         |   | [ Dossier: AMD Form 8-K/A Details ]      |      |
|  +------------------------------------------+   +------------------------------------------+      |
|                          [ OPTIONAL: EXPLORE OTHER PATH ]    v SCROLL TO CHAPTER 03               |
+---------------------------------------------------------------------------------------------------+
```

---

## 11. Transition Into Chapter 03 (*The Evolution*)

- **`[PROPOSED DESIGN]` Clean Horizontal Exit & Narrative Bridge (`AC-003` Parity):**
  - Continuing to scroll past `Station 5 (2006 Convergence)` smoothly releases `ch02-chronology-pin` back into standard vertical flow.
  - A calm vertical exit bridge (`~48dvh`, generous void `#09090b`) extends the twin parallel `2006` contextual ticks downward along one shared center vertical hairline into an understated editorial threshold notice:
    - **`CHAPTER 02 COMPLETE · TWO PATHS ENTER ONE SHARED INDUSTRY`**
    - **`CONTINUING IN CHAPTER 03 — THE EVOLUTION`**
  - No fake locked navigation buttons or premature Chapter 03 UI; leaves a clean spatial dock where Chapter 03's future *Start from the Present → Rewind* threshold attaches seamlessly (`EXPERIENCE_SPECIFICATION.md` §2.1).

---

## 12. Responsive Behavior & Viewport Adaptations

Synchronized with SILICON's Primary viewport priority (`1920 × 1080` composition reference, responsive down without compromising desktop craft):

| Viewport Priority | Resolution | Opening Stage (`Dual Founder Portrait Opening`) | Company Selection & Chronology Layout | Dossier Drawer & Targets |
| --- | --- | --- | --- | --- |
| **1. Primary Desktop** | **`1920 × 1080`** | Equal `50vw / 50vw` portrait split (`100dvh`) with darkroom reveal, subtle scaling & opposing vertical parallax | Expansive `100dvh` 2-portal selector → `500vw` pinned horizontal chronology (`<= 68dvh` plates) + bottom 5-stop rail | Right slide-over `640px` sheet; `>= 44px` hit areas; zero collision |
| **2. Secondary Desktop** | **`1440 × 900`** | Equal `50vw / 50vw` portrait split with proportionally scaled founder names & provenance labels | Pinned horizontal `500vw` track; generous horizontal margins (`min(92vw, 108rem)`); plates capped `<= 64dvh` | Right slide-over `580px` sheet; bottom rail full labels preserved |
| **3. Secondary Laptop** | **`1366 × 768`** | `50vw / 50vw` with tightened vertical padding (`1.25rem`) ensuring `1993` / `1985` + founder names & CTA clear fold cleanly | Compact pinned vertical height budget (`100dvh = 768px`): plates capped at **`<= 54dvh`**, compact bottom rail (`2.5rem`), `<= 40ch` copy | `540px` right slide-over sheet (`100dvh` inner scroll); `overflowX: false` |
| **4. Tablet** | **`768 × 1024`** | Dual portrait fields stack cleanly vertically (`>= 44dvh` top NVIDIA / `>= 44dvh` bottom ATI) above `TWO PATHS.` | **Horizontal pin torn down (`< 1024px`)**. Sticky inline switcher (`NVIDIA · 1993` \| `ATI → AMD · 1985`) drives unpinned vertical spreads ending at `2006 Convergence` | Full-height right sheet (`88vw`, max `600px`); tap targets `>= 44×44px` |
| **5. Mobile** | **`375 × 812`** | Clean stacked portrait/fallback diptych displaying full founder teams, `1993`/`1985` stamps & provenance without horizontal clipping, flowing into `TWO PATHS. ONE INDUSTRY.` | **Unpinned vertical reading flow** under sticky two-button lineage toggle (`NVIDIA` \| `ATI → AMD`), single-column milestones (`plate` paired cleanly above crisp prose + accessible `[ Archival Dossier ]` sheet) | Fullscreen `<dialog>` sheet; compact year ticks; `0` horizontal overflow |

---

## 13. Accessibility & Reduced-Motion Behavior

- **WCAG 2.2 Level AA Contrast Compliance (`DESIGN_SYSTEM.md` §2 & §5):**
  - Normal editorial text (`#f2f2f0` primary, `#b8bbc2` secondary, `#9a9fa9` meta) achieves `>= 7:1`–`18:1` on void `#09090b` / `#121316`.
  - Overlay typography atop Dual Founder Portrait Opening imagery and centered Macro plates requires luminance verification against the **brightest photographic areas** behind labels (`>= 4.5:1` normal text, `>= 3:1` large display), backed by dark edge scrims and `rgba(9, 9, 11, 0.9)` metadata strips where bright highlights exist.
- **Full Keyboard & Screen-Reader Parity (`PRD-PERF-002`):**
  - Clean landmark tree (`<section>`, `<header>`, `<article>`, `<figure>`, native `<dialog>`), `<h1>`–`<h4>` logical order, `aria-pressed` on company selector portals & switcher buttons, `aria-current="step"` on the bottom chronology rail, and `sr-only` live announcement (`aria-live="polite"`) when switching between NVIDIA and ATI journeys.
  - Unambiguous high-contrast `2px solid var(--accent-silver)` (`offset: 3px`) focus ring on all interactive controls outside clipped containers.
- **Reduced Motion Parity (`prefers-reduced-motion: reduce`, `AC-010`):**
  - Dual Founder Portrait Opening suppresses entry reveal wipes, slow portrait scale drift, opposing vertical parallax, and staggered name animations; displays crisp static photographs (or temporary cleared hardware fallback) cleanly at `opacity: 1`.
  - `gsap.matchMedia()` tears down ALL ScrollTrigger pins, horizontal track scrubbing, image parallax, and convergence stroke-draw delays; `Opening`, `Selector`, all `4 Stations`, and `2006 Convergence` render cleanly stacked vertically at `opacity: 1` with zero clipped text.
  - Bottom chronology jumps and `[ Skip Opening ]` execute cleanly via instant scroll (`behavior: 'auto'`).

---

## 14. Technical Implementation Strategy (`[TECH RECOMMENDATION]`)

### 14.1 Stack & Constraints

- **Zero New Dependencies:** Implemented cleanly using approved core stack only — **React 19**, **TypeScript (strict)**, **Vite**, **CSS Modules**, **`gsap`**, **`@gsap/react`** (`useGSAP`), and **`ScrollTrigger`** (`TECHNICAL_ARCHITECTURE.md`).
- **Preserve Existing Work:** Zero edits to `ChapterOneEvolutionMontage.*`, `OpeningExperience` loading/hero/ch01-reveal logic (beyond preserving `<ChapterTwoMindsBehind />` slot in [OpeningExperience.tsx](../../src/features/opening/OpeningExperience.tsx)), `public/media/ch01/*`, or `C:\SILICON-experiment`.

### 14.2 Proposed Modular File Decomposition (*Conceptual Target When Authorized*)

- [src/types/chapterTwo.ts](../../src/types/chapterTwo.ts) — Extended safely with `LineageId` (`'nvidia' | 'ati'`), `OpeningPortraitColumnSpec` (supporting either group photograph or unified 3-portrait composition + symmetric fallback), `ChronologyStation` (4 archetype tags + structured `problem` / `whatChanged` / `whyItMattered` / `whatNext` + `dossier` metadata).
- [src/data/chapterTwoData.ts](../../src/data/chapterTwoData.ts) — Curated station datasets cleanly splitting primary stage strings from full Archival Dossier records, preserving every verified provenance credit, SEC ID, founder attribution, and `GAP-02-01..04`.
- `src/features/chapterTwo/` *(decomposed single-responsibility UI components)*:
  - `ChapterTwoMindsBehind.tsx` — Coordinates active company state (`activeLineage`), Dossier sheet open state, `gsap.matchMedia()`, and global scroll transitions.
  - `DualFounderOpening.tsx` *(evolving existing `DualArchivalOpening.tsx` in Experiment)* — Full-viewport 50/50 founder photography stage with progressive founder-name appearance, subtle macro scaling & scrubbed vertical parallax, temporary `.webp` fallback parity until all 6 founder portraits clear `OD-011`, and `Skip Opening` action.
  - `LineageSelector.tsx` — Architectural `TWO PATHS. ONE INDUSTRY.` monolith portal selector + compact in-journey top switcher.
  - `ChronologyStage` orchestration (`ChapterTwoMindsBehind.tsx`) — Desktop `ScrollTrigger` horizontal pin controller (`refreshPriority: 0`, `scrub: 0.9`, `500vw` track) collapsing cleanly to unpinned vertical reading on `< 1024px` or `prefers-reduced-motion: reduce`.
  - `MilestoneSpread.tsx` + [ArchivalPlate.tsx](../../src/features/chapterTwo/ArchivalPlate.tsx) + `ArchitecturalSchematic.tsx` — Implements the 4 rotating compositional archetypes with single-controller parallax and clamped media frames.
  - `ConvergenceStation.tsx` — Dual-development `2006` station + parallel contextual paths (`AMD acquires ATI → AMD Radeon` vs. `NVIDIA G80 + CUDA`) + alternate-path shortcut.
  - `ChronologyProgressRail.tsx` — Interactive chapter-local bottom progress rail synced to `ch02-chronology-pin`.
  - `ArchivalDossierSheet.tsx` — Accessible right-docked `640px` native `<dialog>` drawer (`showModal()`, `closedby="any"` + fallback, CSS `overscroll-behavior: contain`, native `Escape` & focus return).

### 14.3 Motion & Resource Lifecycle Rules

- **Single-Controller Rule (`PRD-TECH-002`):** GSAP `useGSAP(..., { scope })` owns horizontal track translation (`x`), subtle portrait/specimen parallax (`yPercent` / `xPercent`), and entry reveals (`clip-path` / founder-name stagger). CSS handles strictly static layout, hover hairline color changes, and native `<dialog>` drawer styling — never animating the same node's transform concurrently with GSAP.
- **Lazy Image Budget & Deferred Loading:** Opening `.webp` founder portraits (or temporary cleared hardware fallback assets) carry explicit intrinsic `width`/`height`, `decoding="async"`, and `loading="lazy"` outside Hero (`hero` video budgets at Hero `scrollY = 0` remain untouched). Chapter 02 removes all video streams, multi-codec bitrate ladders, and runtime media playback gating.

---

## 15. Risks, Validation Criteria & Anti AI-Slop Audit

### 15.1 Key Implementation Risks & Mitigations

| Risk | Severity | Concrete Mitigation |
| --- | --- | --- |
| **1. Founder Portrait Licensing & Asymmetric Availability (`REQ-CH02-PORT-NV01/ATI01`)** | **High** | Audit (`CHAPTER_02_FOUNDER_PORTRAIT_RESEARCH.md`) confirms `0/3` ATI founders and `2/3` modern NVIDIA founders are open-licensed today. Enforce equal visual importance rule: hold unbalanced portraits off production until institutional clearances (`Torstar` for K.Y. Ho `1993`, `CHM` for Benny & Lee Lau, `RPI`/`NVIDIA PR` for Curtis Priem) clear `OD-011`, using cleared `.webp` hardware/silicon die plates as symmetric temporary fallback without AI portrait fabrication. |
| **2. Wikimedia Commons Identity Confusion** | **High (Integrity)** | Explicitly exclude unrelated Commons namesakes (`Rabbi Binyamin/Benny Lau` and director `Benny Lau Wai Hang`) from every asset query and ingestion pipeline. |
| **3. Pinned-to-Pinned Fatigue (`Ch 01 Horizontal → Ch 02 Horizontal`)** | **Medium–High** | Maintain an unpinned vertical act (`Dual Founder Portrait Opening` + `TWO PATHS. ONE INDUSTRY.` selector = `~150dvh` natural vertical scroll) between Chapter 01's horizontal exit and Chapter 02's horizontal pin. |
| **4. Laptop Vertical Compression (`1366 × 768`)** | **Medium** | Cap hardware plate containers at `max-height: 54dvh` and typography scale proportionally via `clamp()`, keeping caption + `[Archival Dossier]` + bottom chronology rail cleanly visible above `768px` with zero clipping. |
| **5. ScrollTrigger Desync When Switching Companies Mid-Pin** | **Medium** | Enforce equal `500vw` track dimensions across both lineages using stable keyed station wrappers so toggling lineage swaps content seamlessly with `0px` scroll drift. |
| **6. False Historical Equivalence in 2006** | **High (Editorial)** | Visually maintain **two parallel paths arriving at one year** (`AMD acquires ATI` left vs `NVIDIA G80 + CUDA` right); copy and SVG rails explicitly forbid any merged NVIDIA–ATI icon. |

### 15.2 Pre-Acceptance Validation Criteria *(When Updated Portrait Implementation Runs)*

1. `npm run typecheck` (`tsc --noEmit`) & `npm run build` (`vite build`) pass cleanly with `0` errors; `dist/` contains zero `documentation/research/` files (`AC-007`).
2. Zero regressions across `Loading → Hero → Chapter 01 Reveal → Chapter 01 Horizontal Montage` (`ch01VideoCountAtHero === 0`, intact video playback).
3. Playwright inspection across all 5 viewports (`1920×1080`, `1440×900`, `1366×768`, `768×1024`, `375×812`) confirms `scrollWidth <= clientWidth` (`overflowX === false`), zero chrome collisions, crisp WCAG 2.2 AA contrast over brightest portrait areas, verified image attribution strings (`Complete/NaturalWidth > 0`), and `0` console/network errors.
4. Interactive audit confirms Dual Founder Portrait Opening reveal + `Skip Opening ↓`, switching between `NVIDIA` & `ATI → AMD Radeon` without losing `window.scrollY`, clickable bottom chronology stops, reliable reverse scroll all the way back to `Hero`, Dossier keyboard focus restoration (`Escape` / `Close ✕`), and clean `prefers-reduced-motion: reduce` fallback.

### 15.3 Mandatory 5-Question Anti AI-Slop Review (`ANTI_SLOP_RULES.md` §6)

1. **Does the design serve the narrative?** **PASS** — Opening 50/50 founder photography places the real engineers of NVIDIA (`1993`) and ATI (`1985`) at human center stage before the technical fork, while horizontal stations explain architecture (*Problem → Breakthrough → Why it mattered*) and deep filings stay inside the Archival Dossier.
2. **Does the interaction improve the experience?** **PASS** — Eliminates heavy dual-video playback risk and long vertical CVs; visitors experience portrait arrival, choose a path, and inspect Dossier depth without modal spam or scroll traps.
3. **Is the visual hierarchy clear?** **PASS** — Clear pyramid per screen: darkroom photography + monumental `1993`/`1985` typography + founder names first, `<= 45-word` engineering thesis cleanly separated from supporting provenance metadata.
4. **Is the complexity justified?** **PASS** — Zero video decoding overhead in Chapter 02; built with React 19 + GSAP `ScrollTrigger` + CSS Modules + native `<dialog>` and verified WebP assets.
5. **Does it preserve SILICON's identity rather than copying a portfolio template?** **PASS** — Rejects conventional startup founder cards/circular avatars in favor of large monochrome darkroom portrait framing, hairline rules, verified archival attribution, and equal-protagonist integrity.

---

## Summary Ledger — Open Creative Director Decisions (`OD-CH02-REF`)

Before finalizing the Chapter 02 portrait implementation in Experiment (`C:\SILICON-experiment`):

1. **`[OPEN CD DECISION — 01]` Authorize Institutional Founder Portrait Clearance (`OD-011`):** Approve outreach to (a) **Torstar Syndication Services** (`syndicate@torstar.com`) for Keith Beaty's 1993 portrait of **Kwok Yuen Ho**, (b) **Computer History Museum** (`research@computerhistory.org`) for **Benny Lau & Lee Ka Lau** (`Cat. 102792249`) + optional **Jensen Huang** imagery (`Cat. 102809035`), and (c) **RPI / NVIDIA Corporate Communications** for **Curtis Priem** (plus any clearable 1993 trio group photo).
2. **`[OPEN CD DECISION — 02]` Composition Approval (Group Photo vs. Unified 3-Portrait Editorial Slivers):** Once licensed assets are confirmed, approve final visual composition pairing: full-bleed group photo (if obtainable) OR synchronized 3-vertical-sliver darkroom triptych across both halves (*excluding all conventional founder bio cards*).
3. **`[OPEN CD DECISION — 03]` Temporary Prototype Mode Until Portrait Clearance:** Confirm retaining the symmetrical cleared hardware & silicon die plates (`public/media/ch02/`) behind the `FOUNDED 1993` / `FOUNDED 1985` + full 6-founder name typography inside the Experimental Opening until ALL six founder portraits are cleared for equal-importance pairing (avoiding unbalanced 2-vs-0 portrait asymmetry).
4. **`[OPEN CD DECISION — 04]` Post-Convergence Cross-Path Flow:** On reaching `2006 Convergence`, confirm current clean vertical release toward Chapter 03 paired with the optional `EXPLORE [ALTERNATE LINEAGE] PATH →` shortcut.
