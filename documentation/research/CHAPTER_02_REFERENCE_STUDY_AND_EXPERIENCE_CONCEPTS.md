# SILICON — Chapter 02 Reference Study & Experience Concepts (`andreysol.in`)

- **Status:** `PROPOSED`
- **Version:** `0.1`
- **Layer / Scope:** Non-normative Design & Interaction Research (`documentation/research/`) prepared under **Task 29** awaiting Creative Director review.
- **Authorization Boundary:** Research and conceptual exploration only. Zero changes made to source code, CSS, design tokens, assets, dependencies, or existing approved documentation.
- **Reference Studied:** `https://www.andreysol.in/` (live Playwright MCP browser audit across `1920×1080`, `1440×900`, `1366×768`, `768×1024`, and `375×812`).
- **Anchored Authorities:** [ANTI_SLOP_RULES.md](../00-governance/ANTI_SLOP_RULES.md) v1.0, [DESIGN_SYSTEM.md](../02-design/DESIGN_SYSTEM.md) v1.0, [EXPERIENCE_SPECIFICATION.md](../02-design/EXPERIENCE_SPECIFICATION.md) v1.0, [HISTORICAL_SOURCE_POLICY.md](../03-editorial/HISTORICAL_SOURCE_POLICY.md) (`PROPOSED v0.2`), [CHAPTER_02_HISTORICAL_RESEARCH.md](./CHAPTER_02_HISTORICAL_RESEARCH.md), [CHAPTER_02_EXPERIENCE_PROPOSAL.md](./CHAPTER_02_EXPERIENCE_PROPOSAL.md), and [CHAPTER_02_SOURCE_AND_ASSET_INVENTORY.md](./CHAPTER_02_SOURCE_AND_ASSET_INVENTORY.md).

> **Evidence Epistemic Labels Used Throughout This Study:**
> - **`[OBSERVED]`** — Directly measured or visually verified in Playwright DOM, computed styles, interaction probes, and screenshots on `https://www.andreysol.in/` or `C:\SILICON`.
> - **`[INFERRED]`** — Engineering mechanism inferred from observed behavior (e.g., internal WebGL canvas interpolation or idle scroll-snap timer).
> - **`[RECOMMENDED]`** — Curated design/architecture adaptation proposed for SILICON Chapter 02 (*The Minds Behind*), subject to Creative Director approval.

---

## 1. Reference Website Overview (`https://www.andreysol.in/`)

- **`[OBSERVED]` Title & Format:** *Andrey Solin — Product designer, ex-frontend developer*. A single-viewport chronological portfolio arranged into **nine chronological stations**: `Intro` (`Hi`) → `2017–18 12 Digital` → `2019–21 Beta Digital` → `2021–22 Citymobil` → `2022–23 Freelance` → `2023–25 Sumsub` → `2026 Symmetre` → `2026 fatstack` → `Now Contact`.
- **`[OBSERVED]` Architectural Footprint:** Rather than scrolling physical HTML content cards down a page, the viewport mounts **one fullscreen WebGL `<canvas>`** (`position: fixed; inset: 0; 1905×1080` @ `1920×1080`), **one fullscreen fixed HUD overlay**, **one right-docked `Case` drawer**, and an offscreen/`1px`-clipped semantic HTML accessibility outline (`sr-only`), backed by a tall empty scroll-proxy track (`style="height:calc(100svh + 960vh)"`) with `0` active `<img>`/`<video>`/`<svg>` elements on the main stage (loading one editorial image inside the opened Case drawer).

### Captured Visual Evidence (Git-Ignored Reference Screenshots)

| State Captured | Viewport | Key Observation | Reference File |
| --- | --- | --- | --- |
| Initial Landing (`Intro`) | `1920×1080` | Dark `#0B0B0C` spatial grid room, point-cloud portrait pedestal, `Start at 2017 ↓` CTA, bottom 9-stop chronology rail | [andreysol-01-1920-initial.png](./design-research/assets/andreysol-01-1920-initial.png) |
| Station 1 (`12 Digital`, `2017–18`) | `1920×1080` | Polarity shift to warm off-white room, `60px` monumental year (`Archivo 800`), 3-zone balance (`360px` left / center point-cloud diorama / `What I did` right) | [andreysol-02-1920-stop1.png](./design-research/assets/andreysol-02-1920-stop1.png) |
| Station 2 (`Beta Digital`, `2019–21`) | `1920×1080` | Return to darkroom polarity, orange single focal accent, clickable `Projects` links with inline `[case]` pills | [andreysol-03-1920-beta-digital.png](./design-research/assets/andreysol-03-1920-beta-digital.png) |
| Case Study Drawer Open | `1920×1080` | `714px`-wide right-docked sheet (`Case 1 / 3 · 2021`), dimmed 3D room visible on left, `Close ✕`, `Role / Year / Stack`, `Next case: Sibur Digital →` | [andreysol-04-1920-case-drawer.png](./design-research/assets/andreysol-04-1920-case-drawer.png) |
| Tablet Adaptive Stage | `768×1024` | Centered upper spatial stage, twin `337px` bottom editorial columns (`y: 599`), taller `48px` chronology stop buttons | [andreysol-05-768-tablet.png](./design-research/assets/andreysol-05-768-tablet.png) |
| Mobile Adaptive Stage | `375×812` | Secondary right column collapsed (`h: 0`), single readable prose block (`y: 467`), compact year-only (`33px`-wide) bottom stops, 3-link header | [andreysol-06-375-mobile.png](./design-research/assets/andreysol-06-375-mobile.png) |

---

## 2. Observed Scrolling Behavior

- **`[OBSERVED]` Vertical Scroll Proxy Driving Fixed Viewport Geometry:**
  - The document has `overflowX: visible` and no horizontal inner scroller (`scrollables: []`).
  - Instead, an empty spacer container sets `height: calc(100svh + 960vh)`, creating **`11,448px`** total height at `1920×1080` (`maxScroll: 10,368px` = **`1,296px`** / `120vh` per interval across 8 transitions between the 9 stops).
  - Scrolling down leaves fixed sections pinned in place (`transform: none` on the active `<section>` while inactive sections cross-fade) while the **bottom chronology rail dot glides horizontally** across `Hi → 2017–18 → … → Now` and the central WebGL 3D room rotates/morphs into the next era.
- **`[OBSERVED]` Vertical Scroll Controls Linear Chronology Progression — NOT Wide Strip Translation:**
  - Crucially for SILICON, Andrey Solin does **not** translate an ultrawide horizontal flex strip past the left edge of the screen; vertical scroll (`0 → 10,368px`) advances **conceptually left-to-right** along the persistent footer timeline while morphing a fixed focal stage.
- **`[OBSERVED]` Hybrid Continuous + Debounced Magnetic Station Snapping:**
  - Testing an immediate jump to exact midpoint `scrollY = 3240` (`Stop 2 @ 2592` → `Stop 3 @ 3888`) showed the viewport hold briefly (~100ms) and then automatically animate `window.scrollY`: `3240` (`0ms`) → `3240` (`100ms`) → `3448` (`250ms`) → `3798` (`450ms`) → `3880` (`750ms`), settling magnetically onto Stop 3 (`Citymobil`).
- **`[OBSERVED]` Direct Chronology Jump Controls & Clean Reverse Scrolling:**
  - Clicking either `Next: Beta Digital ↓` (`y: 968`) or any stop button on the bottom rail smoothly scrolls `window.scrollY` to that period (`1296px → 2592px` measured on clicking `Beta Digital`).
  - Reversing scroll from the final `Now / Contact` section (`10368px`) back to `0px` restores the initial dark `Intro` station (`background: rgb(11, 11, 12)`, single visible panel) with zero visual artifacts or scroll locks.

---

## 3. UI & Visual Composition Analysis

- **`[OBSERVED]` Three-Zone Asymmetric Spatial Framing (`1920×1080`):**
  1. **Left Editorial Column (`x: 28`, `w: 360px`):** Monumental `year` headline + concise monospace `role` subtitle + bold declarative `lead` + 4–5 line micro-narrative. Zero box borders.
  2. **Center Atmospheric Focal Zone (`~613px–1,180px` unobstructed negative space + diorama):** The radial platform (`3D point-cloud + extruded typography + floating stack chips`) dominates the canvas without ever colliding with text columns.
  3. **Right Secondary Context Column (`w: 360px`):** Scannable `What I did` hyphenated bullet list (`5–7` crisp points) and `Projects` triggers (`[case]` inline buttons) placed strictly on desktop/tablet.
- **`[OBSERVED]` Polarity Alternation & Single-Accent Discipline:**
  - Stops alternate darkrooms (`#0B0B0C` obsidian at `Intro`, `Beta Digital`, etc.) with high-key architectural rooms (off-white at `12 Digital`, `Citymobil`), anchored by **one restrained orange highlight accent** (`pencil`, `case badge`, `active brush stroke`).
  - **`[RECOMMENDED FOR SILICON]`:** Do **not** adopt blinding off-white room flashes across SILICON (`DESIGN_SYSTEM.md` §2.1 locks SILICON to *Dark Cinematic + Minimal Editorial* monochrome). Instead, adopt Solin's *controlled contrast relief & focal accent restraint* through subtle matte charcoal depth shifts (`#09090b` ↔ `#111216`) and contextual `1px` NVIDIA (`#76b900`) / ATI-AMD (`#ed1c24`) lineage accents.
- **`[OBSERVED]` Progressive Disclosure via Right-Docked Case Sheet:**
  - Heavy case narratives, screenshots, stack details, and video links do **not** clutter the main chronological canvas; they reside inside a `714px`-wide right drawer (`.caseSheet`, `translateX(714px) → 0`) while keeping the dark 3D timeline partially visible to the left.

### Persistent Chrome vs. Station-Dynamic Elements (`[OBSERVED]`)

| Viewport Zone | Persistent Chrome (Across All Stops) | Dynamic Per-Station Content |
| --- | --- | --- |
| **Top (`h: 72px`)** | Top-left `Andrey Solin` home reset button (`12px` mono) + top-right 5 contact links | Color inversion between dark/light rooms |
| **Left Spine** | Fixed geometric anchor (`x: 28px`, `y: 200px` @ `1920`) | Year digits, `role` monospace line, 2-sentence overview + context note |
| **Center Canvas** | Architectural grid room (`perspective lines`) + circular turntable platform | 3D extruded venue title (`12 DIGITAL`, `BETA DIGITAL`, `CITYMOBIL`), point-cloud subject sculpture, floating tech tags |
| **Right Spine** | Fixed geometric anchor (`x: 1532px` @ `1920`) | Concise action bullets + zero-card `[case]` links |
| **Bottom Rail (`h: 32px+`)** | `Next: [Period] ↓` shortcut + `9`-stop horizontal chronology track & animated active dot | Bolded active stop label + horizontal dot progression (`scrollY / maxScroll`) |
| **Overlay Layer** | Right-docked `714px` Case Sheet shell (`Close ✕`) | Case index (`Case 1 / 3 · 2021`), single large media preview + `Play`, specs row, concise 3-paragraph story, `Next case →` |

---

## 4. Editorial Typography Analysis

- **`[OBSERVED]` Two-Family Discipline:** Strictly `Archivo` (weights `100–900` loaded) and `JetBrains Mono` (`100–800` loaded).
- **`[OBSERVED]` Measured Type Scale Hierarchy:**
  - **Monumental Era Years (`Archivo`, weight `800`):** `60px` at `1920×1080` (`lineHeight: 54px` / `0.90`, `letterSpacing: -0.6px`), scaling proportionally to `51.84px` (`1440×900`), `49.176px` (`1366×768`), and `41.472px` (`768×1024`) (`[INFERRED]` fluid viewport scale capped at `60px`). Wrapped as individual character `<span>` elements (`2`, `0`, `1`, `7`, `—`, `2`, `0`, `1`, `8`).
  - **Station Metadata / Roles / Header (`JetBrains Mono`, weight `400`):** `12px` top chrome & bottom rail; `13px` role subtitle (`lh: 18.2px`); crisp `1px`-bordered `case` micro-badges.
  - **Declarative Lead (`Archivo`, weight `500`):** `26px` (`lh: 30.16px`, `ls: -0.26px`) — delivers the essence of a workplace in ~10 words.
  - **Prose Measure (`~40–45ch`):** Constrained strictly to `360px` (`1920`/`1440`) / `342px` (`1366`), holding body narrative to `~4–6` short lines per stop.
- **Why It Works Without Reading Like a CV:** Monumental tabular years (`60px`) anchor chronology spatially first; monospace metadata separates technical roles cleanly from human story; `360px` max text width refuses multi-paragraph resumes, pushing granular project mechanics (`200+ words`) into the optional Case Sheet.

---

## 5. Motion & Interaction Analysis

| Phenomenon | Status | Observation / Technical Hypothesis |
| --- | --- | --- |
| **Vertical Proxy → Timeline Rail Dot & Canvas Morph** | `[OBSERVED]` / `[INFERRED]` | **`[OBSERVED]`** `scrollY` moves the bottom chronology dot left-to-right while 3D room elements morph in place. **`[INFERRED]`** Custom `<canvas>` shader/point-cloud particle system interpolates vertex buffers between precomputed diorama poses driven by continuous normalized scroll progress. |
| **Per-Digit Year Reveal (`<span>` Split)** | `[OBSERVED]` | Individual character spans inside `.left` (`2 0 1 7 — 2 0 1 8`) show slight staggered vertical offsets mid-transition (`y: 204px → 202px`) as periods switch cleanly. |
| **Monospace Text Scramble Decode** | `[OBSERVED]` | Captured verbatim on `JetBrains Mono` subtitle during Scroll/Snap settling: `"FronQX41 /G+H28DD0O T/QBO"` settling swiftly to `"Frontend developer, Fleet"`. |
| **Magnetic Scroll Settling** | `[OBSERVED]` / `[INFERRED]` | **`[OBSERVED]`** Partial scroll (`3240px`) triggers an automatic ~650ms easing glide to `3880px`. **`[INFERRED]`** Debounced scroll-idle listener computes nearest `index * 1.2 * innerHeight` target and scrolls smoothly via JS `rAF` lerp. |
| **Hover Preview Card Matrix** | `[OBSERVED]` | `.preview` houses `.previewCard` styled with rotated scale matrix (`matrix(0.899452, -0.0314095, 0.0314095, 0.899452, 0, 0)`), revealing contextual preview imagery on pointer hover over `[case]` links without opening the drawer. |
| **Right-Docked Case Sheet (`714px`)** | `[OBSERVED]` | Translates `matrix(1, 0, 0, 1, 714, 0) → 0` cleanly over the dimmed 3D room with internal next-case cycling (`Next case: Sibur Digital →`) and backdrop dismissal (`Close ✕`). |

---

## 6. Responsive Behavior (Five-Viewport Audit)

| Viewport | `scrollHeight` | `overflowX` | Editorial Columns | Monumental Year | Bottom Chronology Rail & Header |
| --- | --- | --- | --- | --- | --- |
| **`1920×1080`** (Primary) | `11,448px` | `false` | Left `360px` (`x: 28`), Right `360px` (`x: 1532`), Center gap `~1,144px` | `60px` | 9 stops (`w: 198px`, `h: 32px`), full `Year + Org` labels, 5 header contact links |
| **`1440×900`** (Desktop) | `9,540px` | `false` | Left `360px` (`x: 28`), Right `360px` (`x: 1037`), Center gap `~649px` | `51.84px` | 9 full-label stops, full header links |
| **`1366×768`** (Laptop) | `8,141px` | `false` | Left `342px` (`x: 27`), Right `342px` (`x: 982`), Center gap `613px` | `49.176px` | 9 full-label stops visible along bottom edge cleanly (`y` inside `768`) |
| **`768×1024`** (Tablet) | `10,854px` | `false` | Repositioned to **twin bottom columns** at `y: 599` (`337px` each) below centered 3D diorama | `41.472px` | 9 tappable stops expanded vertically (`h: 48px`, `w: 73px`) for touch |
| **`375×812`** (Mobile) | `8,607px` | `false` | Left primary column at `y: 467` (`w: 328px`); **Right column hidden (`h: 0`)** to prevent crowding | `Archivo 800` scaled | 9 stops compacted to year/index labels (`33px`-wide buttons), top bar trimmed (`Photos`, `Telegram`, `LinkedIn`) |

- **`[OBSERVED]`** Tablet (`768×1024`) and mobile (`375×812`) do **not** cram wide desktop left/right columns over small canvases; mobile aggressively drops the secondary right column (`What I did`) off the main stage and shortens timeline labels so `overflowX` stays `false`.
- **`[UNTESTED ON REFERENCE]`** `prefers-reduced-motion: reduce` emulation and full video playback inside Case Drawer (`Play the recording`) were not tested on `https://www.andreysol.in/`.

---

## 7. Comparison With Current SILICON Chapter 02

Inspecting `[ChapterTwoMindsBehind.tsx](../../src/features/chapterTwo/ChapterTwoMindsBehind.tsx)`, `[ChapterTwoMindsBehind.module.css](../../src/features/chapterTwo/ChapterTwoMindsBehind.module.css)`, and `[chapterTwoData.ts](../../src/data/chapterTwoData.ts)` alongside live Task 28 `1920×1080` telemetry shows clear structural contrasts:

| Dimension | Current SILICON Chapter 02 (`Task 28`) | Andrey Solin Reference (`andreysol.in`) | Diagnosis & Direction for Chapter 02 |
| --- | --- | --- | --- |
| **Total Length & Pacing** | **`6,980px` vertical stack** (`Beginnings 784px` + `NVIDIA 1911px` + `ATI 1855px` + `Turning Point 2430px`) on top of an already long Hero + Ch01 scroll (`19,840px` total page height). `[OBSERVED]` | Full `100dvh` focal stations advancing horizontally on a compact timeline; no scrolling wall of repeating vertical sections. `[OBSERVED]` | **Fix vertical bloat:** Replace long scrolling prose stacks with a focused horizontal chronological journey of 4 compact visual beats per lineage converging on `2006`. |
| **Founder & Milestone Presentation** | Renders ALL narrative paragraphs, SEC incorporation notes, 3 full founder cards/ledgers (`Jensen Huang`, `Chris Malachowsky`, `Curtis Priem` / `Lee Ka Lau`, `Benny Lau`, `K.Y. Ho`), gap notices, 4 timeline entries, and 3 plates **inline at once** (`~550+ words` visible without interaction). `[OBSERVED]` | Primary screen shows **only** `Year`, `1-sentence Role/Thesis`, `3–4 lines` human story, and `3D/visual artifact`. Deep project architecture & team metrics live inside an optional **Dossier/Case Sheet**. `[OBSERVED]` | **Separate Narrative Anchor vs. Archival Dossier:** Put visual technology evolution (*"what problem -> what changed -> why it mattered"*) front and center; house founder bios, SEC filings (`Form S-1/A`, `40-F`, `8-K/A`), date conflicts, and portrait gap notes inside an on-demand **Archival Dossier Sheet** (accessible yet unobtrusive). |
| **Company Selection Agency** | Passive sequential scroll (`Two Beginnings → NVIDIA → ATI → 2006`), offering only 3 post-scroll branch filter buttons inside `Section 04`. `[OBSERVED]` | Linear chronology with persistent bottom jump stops and `Next:` directional cue. `[OBSERVED]` | **Active `TWO PATHS. ONE INDUSTRY.` Fork:** Let readers actively select `NVIDIA (1993)` or `ATI → AMD RADEON (1985)` right at the threshold (plus seamless switching mid-journey) before converging onto `2006`. |
| **Visual vs. Text Ratio** | Silicon die micrographs (`NV1`, `R100`, `R420`, `RIVA 128`) are visually strong, but secondary adapter plates sit low below fold inside tall columns. `[OBSERVED]` | The visual artifact occupies >60% of `1920×1080` real estate while framing typography occupies two clean narrow editorial margins. `[OBSERVED]` | **Promote Hardware/Die Artifacts to Monumental Stage Centerpiece** per beat while shrinking on-stage copy to crisp documentary statements (`<=45 words`). |

### Proposed Content Restructuring Matrix (`[RECOMMENDED]`)

| Content Type from `chapterTwoData.ts` | Primary Horizontal Stage (Always Visible) | Secondary Contextual Dossier / Tooltip (On Demand) |
| --- | --- | --- |
| **Founding Years & Location** | `1993` (*Santa Clara*) / `1985` (*Markham*) in large `Space Grotesk` + `Oswald` location line | Exact incorporation dates (`Aug 20, 1985`, `Array Technology Inc.`, `SEC Form S-1/A / 40-F` citations) |
| **Founding Minds** | Crisp typographic byline strip on Origin Station (`Huang · Malachowsky · Priem` / `Lee Ka Lau · Benny Lau · K.Y. Ho`) | Full role descriptions, prior careers (`Sun GX`, `LSI Logic`, `U of T Comway`, `Wong's Electronics`), `Francis Lau` & portrait clearance notes (`GAP-02-01..02`) |
| **Technological Milestones** | Focused 4-station arc per company answering: **What Problem → What Changed → Why It Mattered → What Next** (`<=45` words visible) paired 1:1 with giant darkroom silicon die / hardware plate | Deep architectural specs (`CW16800` ISA modes, `STG-2000` quadratic texture mapping math commentary, `R300` 256-bit FP pipeline details, Sega `$5M` pivot context) |
| **2006 Turning Point** | Dramatic visual & editorial climax: `Oct 24, 2006` AMD–ATI merger (`ATI Radeon → AMD Radeon 2010`) + parallel Nov 2006 `G80 + CUDA` shift | Exact transaction terms (`$4.26B` cash, `57,946,017` shares, `$5.4B/$5.61B` SEC `Form 8-K/A` breakdown) |

---

## 8. Three Materially Distinct Interaction Concepts (`TWO PATHS. ONE INDUSTRY.`)

> All three concepts strictly obey SILICON governance:
> - **NVIDIA (`1993`)** and **ATI (`1985`)** stay historically separate until **`2006`** (AMD acquisition closing Oct 24, 2006 → AMD Radeon evolution + parallel GPU compute turn).
> - Monochrome darkroom base (`#09090b` / `#121316`) + `Space Grotesk` / `Manrope` / `Oswald`; `#76b900` / `#ed1c24` strictly restricted to `1px` contextual lineage rails/indicators.
> - Zero AI portraits, zero glowing orbs, zero SaaS cards, zero fake telemetry HUDs, zero generic timeline dots-and-lines clichés.

---

### CONCEPT A — *The Dual-Track Chronology Stage* (`Pinned Journey Selector + Horizontal Darkroom Spreads + Archival Dossier Sheet`)

| Dimension | Specification |
| --- | --- |
| **1. Initial Composition (`Intro`)** | Opening `100dvh` dark threshold anchored by left-aligned `CHAPTER 02 / THE MINDS BEHIND`, statement **`TWO PATHS. ONE INDUSTRY.`**, and **two monumental darkroom selector monoliths** side-by-side in crisp hairline framing (zero SaaS shadows): left **`ATI TECHNOLOGIES · 1985`** (`Markham · Compatibility to Radeon`, preview silhouette of `ati-graphics-solution.webp`, subtle `--accent-radeon` `1px` top hairline) vs. right **`NVIDIA · 1993`** (`Santa Clara · Workstation Silicon to GPU`, `nv-nv1-die.webp`, subtle `--accent-nvidia` `1px` top hairline). A persistent quiet footer rail hints `CHOOSE A LINEAGE OR SCROLL TO BEGIN`. |
| **2. Company Selection** | Clicking/pressing **`Enter`** on either monolith sets the active track (`activePath = 'ati' | 'nvidia'`), highlights its contextual hairline, and smoothly advances into that company's 4-beat horizontal pin strip. If the visitor scrolls straight down without clicking, defaults gently to **`ATI TECHNOLOGIES (1985)`** first (chronological priority) with a persistent top-left compact toggle pill (`PATH: ATI→AMD [1985] ⇄ NVIDIA [1993]`) allowing instant switching at any point. |
| **3. Journey Progression** | On desktop (`>= 1024px`), vertical scroll pins a `100dvh` architectural darkroom stage cleanly via GSAP `ScrollTrigger` (`scrub: 1.0`, NO harsh scroll-jacking magnet) so downward scroll glides smoothly left-to-right across 4 spatial milestone stations + 1 final Convergence station (`~5.2×100vw` total track). |
| **4. Years & Milestones** | Echoes Solin's scale discipline cleanly inside SILICON: monumental per-digit `Space Grotesk` year (`clamp(3.25rem, 6.2vw, 7.5rem)` — `1985–87`, `1991–94`, `1996–2002`, `2006` for ATI; `1993–95`, `1997`, `1999`, `2001–06` for NVIDIA) anchors the left 35% editorial column. Each station answers cleanly: **Problem** (`1-line mono`) → **Shift** (`headline`) → **Why it mattered** (`<=40 words`) → subtle **`WHAT HAPPENED NEXT →`** cue. |
| **5. Images & Artifacts** | Every milestone elevates **one monumental darkroom visual artifact** (`~58%` viewport area on right with masked subtle parallax `xPercent: -2.5% → +2.5%`, darkroom radial scrim, WCAG AA provenance footer strip): `ATI Graphics Solution` → `EGA Wonder 480` → `Radeon R100 Die` → `R420 Die` (or `NV1 Die` → `RIVA 128ZX Die` → `GeForce 256 DDR` → `G80/Compute Continuity`), keeping visual craft paramount. |
| **6. Editorial Information Reveal** | Founders (`Huang / Malachowsky / Priem` or `Lee Ka Lau / Benny Lau / K.Y. Ho`) appear as a clean 3-name editorial credit strip on Station 1 alongside a minimal hairline button **`[ ARCHIVAL DOSSIER · FOUNDERS & FILINGS ]`**. Activating it slides open a Solin-inspired **right-docked `640px` darkroom Dossier Sheet** (`var(--bg-charcoal)`, keyboard trapped + `Escape` close) housing founder career origins, `SEC Form S-1/A / 40-F / 8-K/A` citations, historical conflict disclosures, and `GAP-02-01..02` transparency without cluttering the horizontal filmstrip. |
| **7. Reverse Navigation** | Scrolling upward cleanly reverses horizontally station-by-station back to Station 1 and unpins smoothly back up to the `TWO PATHS. ONE INDUSTRY.` selector (`refreshPriority` ordered cleanly behind Ch 01); clicking any stop on the persistent bottom horizontal track (`1985 → 1993 → 1999 → 2002 → 2006`) smoothly scrolls `window.scrollY` to that station forward or backward. |
| **8. 2006 Convergence Conclusion** | Both tracks terminate on the exact same **`2006 · CONVERGENCE`** final horizontal station (`100vw`), where the selected path's trajectory meets a split documentary spread showing **AMD's acquisition of ATI (`Oct 24, 2006`, ATI heritage enduring through `AMD Radeon 2010`)** alongside **NVIDIA's `Nov 2006` unified `G80 + CUDA` shift**, accompanied by an understated invitation **`EXPLORE OTHER PATH (`NVIDIA` / `ATI→AMD`)`** or scroll onward. |
| **9. Transition to Chapter 03** | Scrolling past `2006 · CONVERGENCE` unpins smoothly back into vertical flow, narrowing two contextual hairline borders inward into a single silver vertical stem reading **`CHAPTER 03 · THE EVOLUTION — TWO LINEAGES NOW SHARE ONE TIMELINE`** ready to hand directly into Chapter 03's *Start from the Present* stage. |

**Anti AI-Slop 5-Question Audit — Concept A:**
1. *Serves narrative?* **PASS** — turns corporate history into two parallel technological origin journeys uniting at 2006.
2. *Improves experience?* **PASS** — cuts vertical fatigue by >50%, removes the CV feel cleanly via Solin's primary-vs-dossier split.
3. *Clear visual hierarchy?* **PASS** — giant dates + monumental die/board hardware first, short editorial problem/impact second, deep legal/founder notes in Dossier Sheet.
4. *Complexity justified?* **PASS** — relies only on existing GSAP ScrollTrigger + CSS Grid + React state (0 new libraries).
5. *Feels like SILICON?* **PASS** — darkroom `#09090b` stillness, crisp hairlines, contextual green/red restraint, honest archival provenance tags.

---

### CONCEPT B — *The Split-Aperture Filmstrip* (`Synchronized Dual Horizontal Tracks Along Real Historical Time`)

| Dimension | Specification |
| --- | --- |
| **1. Initial Composition** | Full-screen `100dvh` dual-band stage divided horizontally by a `1px` center timeline axis (`#e5e7eb 14%`): **`ATI TECHNOLOGIES (1985)`** occupies the upper `50dvh` channel and **`NVIDIA (1993)`** occupies the lower `50dvh` channel. Overlaid lightly across the center seam at rest sits `TWO PATHS. ONE INDUSTRY.` + company aperture controls. |
| **2. Company Selection** | Three crisp **Aperture Modes** along the center dividing rail: **`SPLIT COMPARE (50/50)`**, **`FOCUS ATI → AMD (80/20)`**, and **`FOCUS NVIDIA (20/80)`**. Selecting a company smoothly expands that track's vertical band (`grid-template-rows` / flex basis animated safely or discrete height transition without GSAP collision) while compressing the secondary track into a quiet translucent `Year + Title` ticker strip. |
| **3. Journey Progression** | Single pinned `100dvh` ScrollTrigger translates **one shared horizontal master time coordinate (`1985 → 2006`)** left-to-right. Critically respecting historical chronology: between **`1985` and `1992`**, the upper ATI band exhibits *Graphics Solution*, *EGA Wonder*, and *Mach8/32*, while the lower NVIDIA band intentionally shows **quiet dark negative space** reading `PRIOR TO INCORPORATION (EST. APRIL 1993)` before NVIDIA's `1993` founder anchor enters visibly mid-scroll! |
| **4. Years & Milestones** | Continuous vertical year markers slice through the shared center horizon (`1985` → `1993` → `1995` → `1997` → `1999` → `2002` → `2006`). Each visible card/spread keeps strictly short milestone captions (`Problem → Pivot`) aligned directly opposite what its rival (or future rival) was building that very year. |
| **5. Images & Artifacts** | Horizontal darkroom hardware & die plates run inside the focused band at `3:2` / `1:1` framing; expanding a band scales its primary image smoothly while revealing its archival credit strip. |
| **6. Editorial Information Reveal** | Hovering/tapping any milestone plate opens an inline contextual annotation panel anchored cleanly inside that band (`<=55ch` founder/SEC detail toggle) without spawning floating modal clutter. |
| **7. Reverse Navigation** | Scrolling upward reverses the synchronized `1985 ↔ 2006` master time track cleanly, re-collapsing NVIDIA back into dark empty space ahead of `1993` as you return to `1985`. |
| **8. 2006 Convergence Conclusion** | At the `2006` boundary on the right end of the shared scroll track, the horizontal center hairline divider dissolves (`opacity: 0`), uniting the upper and lower apertures into a single `100dvh` full-height **AMD + ATI (`Oct 2006`) & NVIDIA `G80` (`Nov 2006`)** convergence spread. |
| **9. Transition to Chapter 03** | Releasing downward from the unified `2006` frame drops seamlessly into vertical space leading toward Chapter 03. |

**Anti AI-Slop 5-Question Audit — Concept B:**
1. *Serves narrative?* **PASS** — makes the 8-year head start of ATI (`1985`) vs NVIDIA (`1993`) spatially unforgettable.
2. *Improves experience?* **BORDERLINE** — at `1366×768` (`768px` vertical budget), splitting into two horizontal halves yields only ~`330px` height per band in 50/50 mode before subtracting header/seam/rail margins, risking cramped imagery and stacked text (`silicon-visual-composition` laptop density risk!).
3. *Clear visual hierarchy?* **BORDERLINE** — two scrolling bands compete visually for eye focus when split equally.
4. *Complexity justified?* **BORDERLINE** — synchronizing aperture expansion with pinned horizontal scroll geometry cleanly across resize/mobile adds non-trivial layout fragility (`mobile` must discard 50/50 sidebands altogether).
5. *Feels like SILICON?* **PASS** (conceptual discipline), **CAUTION** against slipping visually toward a dual-lane comparison chart if text density rises.

---

### CONCEPT C — *The Archival Focal Deck* (`Fixed-Viewport Discrete Spatial Stations + Depth Transitions`, Closest to `andreysol.in`)

| Dimension | Specification |
| --- | --- |
| **1. Initial Composition** | Pinned `100dvh` obsidian darkroom room anchored by **left `360px` column (`CHAPTER 02 / TWO PATHS. ONE INDUSTRY.`)**, **centered large SVG architectural compass / wafer coordinate reticle** (monochrome hairlines, zero neon glow), and **right `360px` selector** letting users trigger **`EXPLORE ATI → AMD (1985–2006)`** or **`EXPLORE NVIDIA (1993–2006)`**. Bottom persistent horizontal chronology rail shows the active lineage's years cleanly (`1985 → 1987 → 1993 → 2000 → 2006`). |
| **2. Company Selection** | Minimal twin selector pills in top-center chrome (`ATI · 1985` | `NVIDIA · 1993`) swap the active station dataset smoothly in place (cross-fading specimen plates and morphing the bottom year rail ticks with crisp tabular transition) — functioning as two curated darkroom exhibition rooms selectable anytime. |
| **3. Journey Progression** | Faithful to `andreysol.in`'s discrete proxy mechanism (without aggressive magnetic scroll hijacking): a vertical scroll spacer pins the single `100dvh` darkroom stage and cross-transitions between **5 discrete full-viewport stations** (`Origin/Founders` → `Early Struggle` → `Architectural Breakthrough` → `Platform Maturation` → `2006 Convergence`) using CSS `clip-path` wipes, subtle scale shifts (`1.04 → 1.0`), and animated horizontal dot progress on the bottom rail. |
| **4. Years & Milestones** | Monumental single-line per-digit `Space Grotesk` years (`1985`, `1986`, `1993`, `2000` / `1993`, `1995`, `1997`, `1999`) positioned upper-left (`x: 4vw`) in `~64px` heavy condensed rhythm, paired strictly with `<=35`-word concise narrative bullets (*Problem → Pivot*) and bottom horizontal jump stops. |
| **5. Images & Artifacts** | The chosen station's macro silicon die (`NV1`, `R100`, `R420`) or hardware card fills center stage cleanly (`~46vw × 62vh`) on a quiet dark plinth with subtle pointer-tilt sheen (`1.5deg` max, disabled on `reduced-motion`), never competing with adjacent cards because only one milestone exists on screen per scroll stop. |
| **6. Editorial Information Reveal** | Right column holds a ultra-terse 4-bullet summary (`What changed`, `What problem solved`, `Why it mattered`, `What next`) + clickable **`[ ARCHIVAL DOSSIER ]`** links opening a Solin-style right-docked `640px` slide-over drawer with founder biographies, SEC EDGAR quotes, and archival attribution URLs. |
| **7. Reverse Navigation** | Scrolling upward cleanly reverse-scrubs the clip-path / scale reveal back through earlier milestones (`2002 ← 1999 ← 1997 ← 1993`), or single clicks on bottom chronology stops (`1985`, `1993`, etc.) smoothly jump `window.scrollY` to any year backward or forward. |
| **8. 2006 Convergence Conclusion** | Station 5 locks onto **`2006`** and displays both lineages side-by-side in the center plinth (`AMD + ATI` die beside `NVIDIA G80` narrative lineage), locking the dual-track story together regardless of which selector was active. |
| **9. Transition to Chapter 03** | Scrolling past the 5th station unpins cleanly from the fixed darkroom stage into a clean Chapter 03 editorial threshold card (`CHAPTER 03 · THE EVOLUTION`). |

**Anti AI-Slop 5-Question Audit — Concept C:**
1. *Serves narrative?* **PASS** — delivers museum-grade focus on one artifact & one engineering problem per beat.
2. *Improves experience?* **PASS** — completely eliminates vertical fatigue and corporate CVs; zero card-grid clutter.
3. *Clear visual hierarchy?* **PASS** — Solin's proven 3-zone balance guarantees desktop & laptop breathing space.
4. *Complexity justified?* **CAUTION** — relies on discrete vertical-scroll-to-fixed-stage mapping (`proxy spacer + ScrollTrigger pin` on desktop), so Chapter 02 feels slightly more like a *slide deck with bottom progress rail* than true physical horizontal strip movement (unlike Chapter 01 and what many readers visualize when requesting horizontal scrolling).
5. *Feels like SILICON?* **PASS** — subtle adaptation keeping SILICON's monochrome darkroom identity cleanly distinct from Solin's personal 3D stylized aesthetic (never copying WebGL voxel statues or orange cartoon motifs).

---

## 9. Concept Comparison Matrix (Strengths & Weaknesses)

| Criteria | Concept A (*Dual-Track Chronology Stage*) | Concept B (*Split-Aperture Filmstrip*) | Concept C (*Archival Focal Deck*) |
| --- | --- | --- | --- |
| **Core Experience Metaphor** | Two selectable horizontal darkroom exhibition corridors + right Dossier Drawer converging on `2006` | Simultaneous parallel timeline bands aligned to real `1985–2006` clock time | Single centered fixed focal gallery cross-dissolving between discrete milestones |
| **Feels Literally Horizontal?** | **Strongest** — true horizontal filmstrip motion paired with Solin's bottom horizontal timeline rail | Strong — horizontal strip, though vertically split in two | Moderate — fixed stage cross-fades while footer dot moves horizontally (`andreysol.in` style) |
| **Eliminates CV / Bloat Feel?** | **Strong** (`~40 words/station`; deep bios & SEC filings tucked cleanly into Dossier Sheet) | Moderate (both bands risk dense text at lower heights) | **Strongest** (zero prose walls; strict 3-zone discipline) |
| **`1366×768` Laptop Headroom** | **High** — full `100dvh` (`768px`) dedicated to one track & one hero plate | **Tight / High Risk** — `50/50` split leaves `~330px` per lane before chrome | **High** — `100dvh` spatial breathing room mirrors Solin's clean `613px` center gap |
| **Historical Separation (`1985` vs `1993`)** | Clear per-track narrative + timeline ticks (`1985` start for ATI, `1993` for NVIDIA) | **Best conceptual representation** (`1985–92` NVIDIA void makes the 8-year gap visceral) | Clear per-lineage deck + shared bottom scale cues |
| **Mobile / Reduced-Motion Parity** | Clean single-column vertical sequence behind tabbed `[ATI 1985] / [NVIDIA 1993]` selector | Weak — `50/50` visual premise disappears completely on portrait screens | Clean vertical stack of focused milestone frames + Dossier drawer |
| **Implementation & ScrollTrigger Risk** | Low–Moderate (reuses proven Chapter 01 horizontal-pin pattern + Dossier state) | High (dual track dynamic `flex/grid` resize while pinned) | Moderate (discrete cross-fade pin transitions can feel abrupt under fast wheel scroll) |

---

## 10. Recommended Direction With Reasoning (`[RECOMMENDED]`)

**Recommendation:** Adopt **Concept A (*The Dual-Track Chronology Stage*)** enhanced with **three subtle interaction refinements drawn from Concept C and `andreysol.in`**:

1. **Solin's Typographic & Three-Zone Restraint:** Monumental per-digit years (`Space Grotesk`), terse editorial problem/impact framing (`What changed → Why it mattered`, `<=40 words`), and generous unobstructed space around each hardware/silicon plate.
2. **Right-Docked Archival Dossier Sheet (`~640px` drawer):** Moves founder biographies (`Huang / Malachowsky / Priem`, `Lee Ka Lau / Benny Lau / K.Y. Ho`), statutory incorporation filings (`Form S-1/A`, `40-F`, `8-K/A`), historical discrepancies, and `GAP-02-01..04` disclosures out of the main flow into optional, dignified inspection — immediately resolving the "feels like two CVs" critique while preserving 100% of verified research.
3. **Persistent Horizontal Bottom Chronology Rail (Interactive Jump + Linear Progress Dot):** Gives readers Solin-grade spatial orientation across the selected company's years (`1985→2006` or `1993→2006`), clickable to jump backward/forward, **without** adopting Solin's automatic scroll-hijack magnet (which fights native trackpad inertia and conflicts with `PRD-FUNC-002`).

**Why Concept A wins over B and C:**
- Compared to **Concept B**, it keeps full `1080p` / `900p` / `768p` vertical space for massive silicon die plates and avoids visual crowding on laptops.
- Compared to **Concept C**, it fulfills the Creative Director's desire for genuine horizontal chronological movement paired cleanly with company switching, while preventing Chapter 02 from feeling like an exact structural clone of `andreysol.in`.

---

## 11. Proposed Experience Flow (Concept A Synthesis)

```mermaid
flowchart LR
  CH1_EXIT["Ch 01 Exit (Vertical Breathe)"] --> FORK["Ch 02 Threshold: TWO PATHS. ONE INDUSTRY."]
  FORK -->|"Select ATI (1985)"| ATI_PATH["ATI Journey (100dvh Horizontal Pin · 4 Beats)"]
  FORK -->|"Select NVIDIA (1993) / Scroll Default"| NV_PATH["NVIDIA Journey (100dvh Horizontal Pin · 4 Beats)"]
  ATI_PATH <-->|"Top Toggle Switch · Jump Anytime"| NV_PATH
  ATI_PATH -->|"Click [Archival Dossier]"| DOSSIER["Right Slide-Over Dossier (Founders + SEC Filings)"]
  NV_PATH -->|"Click [Archival Dossier]"| DOSSIER
  ATI_PATH --> CONV["2006 Convergence Station (AMD + ATI -> Radeon & G80/CUDA)"]
  NV_PATH --> CONV
  CONV -->|"Optional: Explore Other Path"| FORK
  CONV -->|"Scroll Past End Boundary (Unpin)"| CH3_BRIDGE["Vertical Bridge -> Chapter 03: THE EVOLUTION"]
```

### Beat-by-Beat Content Blueprint (`NVIDIA` vs. `ATI → AMD Radeon`, Keeping `What Changed / Problem / Why It Mattered / What Next`)

- **Path 1 — `ATI TECHNOLOGIES (1985)` (`4 Stations + 2006 Convergence`):**
  1. **`1985–86` · `Markham Origin & Graphics Solution`:** *Problem:* Fragmented IBM PC display standards (`MDA / Hercules / CGA / EGA`). *Shift:* Single multi-mode OEM board (`CW16800`). *Matters:* Compatibility volume funded custom silicon ambition. *Visual:* `ati-graphics-solution.webp`. *[Dossier: K.Y. Ho, Lee Ka Lau, Benny Lau + Array Technology Inc. `Form 40-F`]*.
  2. **`1986–87` · `EGA & VGA Wonder`:** *Problem:* Upgrading monitors broke software investments. *Shift:* Universal retail adapter family bridging EGA/VGA compatibility. *Matters:* Transformed ATI from quiet OEM contractor into an independent retail brand. *Visual:* `ati-ega-wonder.webp`.
  3. **`1993–2002` · `Mach64 → Radeon (R100 & R300)`:** *Problem:* CPU stalls on GUI graphics, then programmable shaders in 3D gaming. *Shift:* Nov 1993 TSX IPO capital funded 2D GUI engines into `3D Rage` and flagship `Radeon`. *Matters:* Put ATI neck-and-neck at the DirectX 9 summit. *Visual:* `ati-r100-die.webp`.
- **Path 2 — `NVIDIA (1993)` (`4 Stations + 2006 Convergence`):**
  1. **`1993–95` · `Santa Clara Origin & NV1`:** *Problem:* Consumer PCs lacked Unix workstation 3D speed. *Shift:* Sun/LSI Logic architects tried unified audio/video/3D via quadratic surfaces (`NV1`). *Matters:* Brilliant integration caught on the wrong side of industry API standardization. *Visual:* `nv-nv1-die.webp`. *[Dossier: Jensen Huang, Chris Malachowsky, Curtis Priem `Form S-1/A`]*.
  2. **`1997` · `Direct3D Survival Pivot (RIVA 128)`:** *Problem:* PC gaming locked behind Microsoft Direct3D/OpenGL triangles while `NV1` stalled. *Shift:* Rebuilt silicon from scratch around 128-bit triangle pipelines (`NV3`). *Matters:* Saved NVIDIA from insolvency and launched its 1999 IPO. *Visual:* `nv-riva128-die.webp`.
  3. **`1999–2001` · `GeForce 256 & Programmable Shaders`:** *Problem:* Host CPUs choked calculating 3D vertex transforms & lighting. *Shift:* Integrated hardware Transform & Lighting (`T&L`) in `GeForce 256` (coining *GPU*), followed by `GeForce3` programmable shaders. *Matters:* Turned display cards into programmable pipelines. *Visual:* `nv-geforce256-card.webp`.
- **Shared Station (`Both Paths Arrive Here`) — `2006 CONVERGENCE`:**
  - Unites **AMD's October 24, 2006 closing acquisition of ATI Technologies** (evolving `ATI Radeon` into **`AMD Radeon`**, heterogeneous CPU+GPU `Fusion`) alongside **NVIDIA's November 2006 `G80` unified scalar shader + `CUDA` architecture**, showing visually how two rival paths converged on general-purpose parallel computing (*Plate:* `ati-r420-die.webp` paired in Dossier with `SEC Form 8-K/A` details).

---

## 12. Technical Feasibility & Risks (`[INFERRED]` / `[RECOMMENDED]`)

- **Stack Feasibility (`Zero New Dependencies`):** Achievable cleanly with existing **React 19**, **GSAP `Timeline` + `ScrollTrigger`** (`@gsap/react` `useGSAP()`), **CSS Modules**, and existing optimized `.webp` plates in `public/media/ch02/`.
- **Key Engineering Risks & Mitigations:**
  1. **Pinned Fatigue Across Adjacent Chapters (`Ch 01 Horizontal → Ch 02 Horizontal`):**
     - *Risk:* Running two pinned horizontal sections closely back-to-back without breathing room feels repetitive.
     - *Mitigation:* Maintain generous vertical document breathing space (`~45–60dvh`) around the `TWO PATHS. ONE INDUSTRY.` selector fork before engaging Chapter 02 pinning, and enforce strict `ScrollTrigger` `refreshPriority` order: `hero-to-ch01-reveal (2)` → `ch01-horizontal-pin (1)` → `ch02-chronology-pin (0)` → `ScrollProgressLine (-1)`.
  2. **Dynamic Company Switching Mid-Pin (`activePath` change):**
     - *Risk:* Switching from `ATI` to `NVIDIA` while scrolled inside the pinned strip could desync `track.scrollWidth` or strand `window.scrollY`.
     - *Mitigation:* Run `gsap.context()` / `useGSAP(..., { dependencies: [activePath], revertOnUpdate: true })` or stabilize both paths to identical station counts (`4 beats + Convergence = 500vw`), calling `ScrollTrigger.refresh()` safely inside `requestAnimationFrame` cleanly aligned to Station 1 when switching.
  3. **Magnetic Snap Trap vs. Natural Reverse Scroll (`AC-003`, `PRD-FUNC-002`):**
     - *Risk:* `andreysol.in`'s auto-scrolling idle magnet (`t=250ms` jump) can trap trackpad gestures or disorient users reversing slowly backward.
     - *Mitigation:* **Do NOT implement idle scroll-hijacking magnets.** Use clean smooth `scrub` (`~0.85–1.0s`), crisp visual landmark framing per `100vw` beat, and clickable bottom rail anchor buttons (`window.scrollTo({ top, behavior: ... })`) respecting `prefers-reduced-motion`.
  4. **Dossier Sheet Accessibility & Scroll Isolation (`AC-004`, `PRD-PERF-002`):**
     - *Mitigation:* Keep focus management inside the Dossier Sheet (`Tab` cycling, `Escape` & visible `Close ✕` returning focus accurately to its trigger button) without mutating global scroll position when opening/closing.
  5. **Mobile & Reduced-Motion Fallbacks (`< 1024px`, `prefers-reduced-motion: reduce`):**
     - *Mitigation:* Tear down all horizontal ScrollTrigger pins cleanly via `gsap.matchMedia()`, rendering clean vertical milestone stops under an explicit `[ ATI · 1985 ] | [ NVIDIA · 1993 ]` switcher with inline expandable dossier accordions and `0` horizontal overflow.

---

## 13. Historical Content & Asset Considerations

- **Historical Integrity Preserved:** All foundational dates remain untouched (`ATI Technologies` Ontario incorporation `August 20, 1985`, `NVIDIA` California incorporation `April 1993`, `AMD` legal closing of `ATI` acquisition `October 24, 2006`, `ATI` prefix retirement into `AMD Radeon` `August 30, 2010`), keeping pre-2006 narratives historically distinct (`GAP-02-01..04` remain honestly disclosed, with zero fabricated portraits).
- **Zero-Download Asset Reuse Plan (`public/media/ch02/` already cleared from Task 28):**

| Station / Role | Reused Existing Asset | License & Attribution |
| --- | --- | --- |
| **ATI `1985–86` Origin** | `ati-graphics-solution.webp` (`1440×1074`) | `CC BY-SA 4.0` — `Xsecret` |
| **ATI `1986–87` Breakthrough** | `ati-ega-wonder.webp` (`1440×1080`) | `CC BY-SA 4.0` — `Tomasz Sopyło` |
| **ATI `2000` Radeon Architecture** | `ati-r100-die.webp` (`1200×1200`) | `CC0 1.0 Public Domain` — `Fritzchens Fritz` |
| **NVIDIA `1993–95` NV1 Bet** | `nv-nv1-die.webp` (`1200×1200`) | `CC0 1.0 Public Domain` — `Fritzchens Fritz (2019)` |
| **NVIDIA `1997` Triangle Pivot** | `nv-riva128-die.webp` (`1200×1268`) | `CC0 1.0 Public Domain` — `Fritzchens Fritz (2019)` |
| **NVIDIA `1999` First GPU Milestone** | `nv-geforce256-card.webp` (`1440×1080`) | `Public Domain` — `Hyins (2010)` |
| **2006 Convergence (AMD–ATI Peak)** | `ati-r420-die.webp` (`1200×1208`) | `CC0 1.0 Public Domain` — `Fritzchens Fritz` |

*(Optional future addition if Concept A selector stage wants an 8th asset later: `VIS-02-ATI04` ATI 3D Rage II+ `CC0` or `VIS-02-NV02a` RIVA 128 board `Public Domain` already audited in [CHAPTER_02_SOURCE_AND_ASSET_INVENTORY.md](./CHAPTER_02_SOURCE_AND_ASSET_INVENTORY.md) — **not downloaded in Task 29**.)*

---

## 14. Questions Requiring Creative Director Approval

Before authorizing Prototype implementation for redesigned Chapter 02:

1. **Concept Selection:** Do you approve **Concept A (*The Dual-Track Chronology Stage*)** as our Chapter 02 direction, or do you prefer exploring **Concept C (*The Archival Focal Deck*)** or **Concept B (*Split-Aperture Filmstrip*)**?
2. **Entry Behavior When Scrolling Without Clicking Selector:** In Concept A, if a visitor scrolls straight past `TWO PATHS. ONE INDUSTRY.` without clicking `NVIDIA` or `ATI → AMD`, should Chapter 02 enter **`ATI (1985)` first** (strict chronological priority), **`NVIDIA (1993)` first**, or hold at an explicit prompt button (`SELECT A PATH TO BEGIN`)?
3. **2006 Convergence Completion Rule:** When a visitor finishes reading Path 1 through `2006 · CONVERGENCE`, should scrolling further down flow naturally toward **Chapter 03 (`THE EVOLUTION`)** while keeping an optional button to explore Path 2, OR encourage switching to the other company before exiting?
4. **Dossier Sheet UI Preference:** Do you approve moving founder details, SEC citations, and historical caveats into a Solin-inspired **right-docked slide-over Archival Dossier Sheet (`~640px`)** so the main chronology stays ultra-clean and visual-first?
5. **Typography Micro-Motion:** Would you like to adopt a subtle, brief **monospace character-decode transition** (inspired by `andreysol.in`'s technical role subtitle) strictly on small `Oswald` date/location tags alongside SILICON's primary `Space Grotesk` clip-path reveals, or retain pure masked editorial reveals across all typography?
