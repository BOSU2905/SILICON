# SILICON — Chapter 03 Reference Interaction Audit (`storia.osi.swiss`)

- **Status:** `PROPOSED`
- **Version:** `0.1`
- **Layer / Scope:** Non-normative Interaction Research (`documentation/research/`) — lightweight reference study for SILICON Chapter 03.
- **Authorization Boundary:** Research and inspection only. Zero source code, styles, dependencies, or approved creative specifications were modified.
- **Reference Inspected:** `https://storia.osi.swiss/storia` (Orchestra della Svizzera italiana — *90 anni*, live Playwright MCP audit at `1920×1080`, `1440×900`, `768×1024`, and `375×812`).
- **Anchored Governance & Specifications:** [MASTER_PROJECT_INSTRUCTION.md](../00-governance/MASTER_PROJECT_INSTRUCTION.md), [DESIGN_SYSTEM.md](../02-design/DESIGN_SYSTEM.md), [EXPERIENCE_SPECIFICATION.md](../02-design/EXPERIENCE_SPECIFICATION.md), [CHAPTER_CONTENT_FRAMEWORK.md](../03-editorial/CHAPTER_CONTENT_FRAMEWORK.md), [TECHNICAL_ARCHITECTURE.md](../04-architecture/TECHNICAL_ARCHITECTURE.md).

> **Evidence Labels Used in This Report:**
> - **`[OBSERVED]`** — Directly measured or visually verified in browser DOM, computed styles, Playwright probes, and screenshots.
> - **`[INFERRED]`** — Engineering mechanism inferred from observed DOM mutations, library globals, and CSS/animation timing.
> - **`[RECOMMENDED]`** — Proposed adaptation for SILICON Chapter 03, subject to Creative Director and Design & Technical Advisor approval.

---

## 1. Executive Summary & Core Surprise

- **`[OBSERVED]` Neither Horizontal Track Translation nor SVG Motion Path:** Contrary to initial appearance, `https://storia.osi.swiss/storia` does **not** use an SVG `<path>` (`MotionPathPlugin` is not loaded; only UI icon `<svg>` elements exist) and does **not** scroll a wide horizontal strip or rely on GSAP `ScrollTrigger` pinning on `/storia` (`ScrollTrigger.getAll()` returned `[]`).
- **`[OBSERVED]` Circular CSS Wheel with Discrete Wheel Interception:** The viewport locks vertical and horizontal overflow (`html` and `body` both `overflow: hidden`, `documentElement.scrollHeight === window.innerHeight`), intercepts mouse wheel `deltaY` events, and rotates a giant circular `div.circle_component` (`border-radius: 50%`) in **discrete `±20°` steps** across **18 circularly arranged stations** (`1935 → 2025`).
- **`[OBSERVED]` Opposite Scroll Direction vs SILICON's Goal:** Scrolling **down** (`deltaY > 0`) rotates `.circle_component` **counter-clockwise (`-20deg`)**, moving timeline milestones **right-to-left** along the upper arc, while only the bottom pill indicator (`.scroller.cc-storia`) advances left-to-right.

### Captured Reference Evidence (Git-Ignored Screenshots)

| State | Viewport | Key Observation | Screenshot |
| --- | --- | --- | --- |
| Initial State (`1935`) | `1920×1080` | Giant white circular rim, `2025` positioned left (`-20°`), `1935` active at center (`0°`), `Scopri` CTA, bottom `52`-tick pill rail | [storia-01-1920-initial.png](./design-research/assets/storia-01-1920-initial.png) |
| Wheel Down Step | `1920×1080` | Counter-clockwise `-60deg` rotation to `1947`; departing `1938` block visibly tilted `-20°` during exit | [storia-02-1920-step-forward.png](./design-research/assets/storia-02-1920-step-forward.png) |
| Milestone Detail Route | `1920×1080` | Clicking `Scopri` triggers Barba SPA transition to `/event/...` scrollable (`5406px`) archival story | [storia-03-1920-detail.png](./design-research/assets/storia-03-1920-detail.png) |
| Laptop / Secondary Desktop | `1440×900` | Wheel scales to `2736×2736px`; `overflowX: false`; bottom pill rail remains visible (`800×40px`) | [storia-04-1440.png](./design-research/assets/storia-04-1440.png) |
| Tablet Portrait | `768×1024` | Wheel scales to `1690×1690px`; tick rail hidden (`0×0`), replaced by detached `Indietro`/`Avanti` pills | [storia-05-768.png](./design-research/assets/storia-05-768.png) |
| Mobile Portrait | `375×812` | Wheel scales to `1031×1031px`; sub-labels hidden (`display: none`); adjacent `2025`/`1935` touch edges | [storia-06-375.png](./design-research/assets/storia-06-375.png) |

---

## 2. Reference Interaction Anatomy

### Detected Runtime Stack (`[OBSERVED]`)
- **Platform / Transitions:** Webflow + jQuery (`3.5.1`) + `@barba/core` (client SPA routing between `/storia` and `/event/*`) + Slater (`slater.app/13341/44702.js`).
- **Animation & Atmospheric Layers:** GSAP `3.13.0`, `SplitText` (`single-line` / `single-letter` text splitting), `ScrollTrigger` (`3.11.4`, inactive on `/storia` circle stage), `Lenis` (`1.3.3`), `Howler.js` (`2.2.4`), `UnicornStudio` WebGL canvas background (`.gradient-webgl` / `1` `<canvas>`).

### DOM Hierarchy (`[OBSERVED]`)
- `nav.corner-nav` (`position: fixed`), `.toolbar_storia` (`position: fixed`, bottom center pill nav), and `.gradient-webgl` / `.event-circle_bg` (`position: fixed`) frame the viewport.
- `section.section.cc-storia` (`overflow: hidden`) masks the `190vw`-wide square wheel wrapper (`.circle_control` → `.circle_height` → `.circle_component`).
- Inside `.circle_component` (`border-radius: 50%`, `1px solid rgb(255, 255, 255)`), `18` `.circle_item.w-dyn-item` siblings (`position: absolute`, height equal to circle diameter) sit rotated around the circle center at `20°` spacing (`0°, 20°, 40°, …, -20°`).
- Each `.circle_item` owns:
  1. `.circle_link` on the upper perimeter with `.circle_dot` (`11–15px` circle), `.circle_date`, and `.circle_sub-text`.
  2. `.circle_description` below the rim containing a `57px` hairline vertical stem (`.circle_desc-line`), `H1` year/date, `SplitText`-tokenized `H2` title, short subtitle, and `Scopri` (`<a>`) button.

---

## 3. Observed Scrolling Mechanics & State Mapping

| Aspect | Empirical Finding (`[OBSERVED]` unless marked `[INFERRED]`) |
| --- | --- |
| **Vertical → Horizontal Coupling** | `[OBSERVED]` `window.scrollY` stayed `0` during all wheel interactions (`scrollContainers` had `overflow: hidden` on `html`, `body`, and `section.cc-storia`). Custom wheel listeners convert vertical `deltaY` into step increments. |
| **Pinning / Sticky Behavior** | `[OBSERVED]` Neither CSS `sticky` nor GSAP `ScrollTrigger` pin spacers are used on `/storia`. The wheel container is fixed inside an unscrollable `100vh` shell. |
| **Progress Mapping** | `[OBSERVED]` Discrete index-based mapping (`0..17`). A small `+40px` wheel delta jumped straight from index `0` (`0°`) to index `1` (`-20°`), never stopping at fractional angles (e.g., `-7°`). |
| **Bottom Progress Rail Sync** | `[OBSERVED]` `.storia_timeline-wrap` (`580px` wide at desktop, `52` `.marker` ticks) translates `.scroller.cc-storia` (`61px` pill) by `30.294px` per step (`0px → 515px` across 18 stations) and shifts `.marker.active` / `.marker.semi-active` classes in lockstep. |
| **Transition & Snapping Model** | `[OBSERVED]` Discrete step snapping (`rotate(-20deg * index)`) with eased transitions (`itemTransition: all`, `descTransition: opacity 0.3s 0.5s`, `SplitText` `.single-letter` opacity `0 → 1` across `~350–700ms`). `[INFERRED]` GSAP/CSS transition handles easing toward the snapped step angle after each wheel threshold. |
| **Drag & Keyboard Probes** | `[OBSERVED]` Dragging horizontally across the upper wheel canvas (`x: 1100 → 650`) produced **zero rotation** (`transform: translate(0px, 0px)`). Dragging the bottom `.storia_timeline-wrap` and clicking `Avanti`/`Indietro` did advance steps (`scrollerTransform` updated to `484.706px`). Pressing `ArrowRight` did not advance the wheel. |
| **Start & End Boundaries** | `[OBSERVED]` Infinite circular wraparound: scrolling up (`deltaY: -120`) from index `0` (`1935`) wrapped backward to index `17` (`2025`, `style.transform: rotate(20deg)`, bottom pill jumped from `0px` to `515px`). During rapid reverse chaining (`wheelUp` + `Indietro` + `.circle_link` click), `.current` temporarily reported `-1` (`rotate(40deg)`). |
| **Reverse Scrolling** | `[OBSERVED]` Scrolling up from `1947` (`-60°`) cleanly stepped backward (`-40° → 0°`, `1947 → 1938 → 1935`) and synchronized markers back to initial state. However, in automated Playwright checks after leaving index `0`, `.circle_description` on stepped stations remained `opacity: 0` even after `1600ms` (`afterWheel1600`), while letter spans inside `.circle_desc-heading` animated `opacity: 0 → 1`. |
| **Content Reveal (`Scopri`)** | `[OBSERVED]` Reaching a stop reveals the central editorial summary; clicking `Scopri` navigates via Barba to a separate vertical page (`/event/...`, `5406px` height) with `Indietro` top-left return control. |

---

## 4. Responsive Observations (`1920`, `1440`, `768`, `375`)

| Viewport | `overflowX` | Circle Diameter & Position | Navigation Chrome Adaptation | Observed Visual / Functional Notes |
| --- | --- | --- | --- | --- |
| **`1920×1080`** | `false` | `3648×3648px` (`x: -864, y: 204`) | Centered `800×40px` pill bar + `52`-tick track | Generous framing; adjacent `-20°` and `+20°` labels readable without clipping |
| **`1440×900`** | `false` | `2736×2736px` (`x: -648, y: 186`) | Same `800×40px` bottom bar (`x: 320, y: 826`) | Circle scales proportionally (`~190vw`); `h2` shrinks `80px → 76px` (`date: 32.3px`) |
| **`768×1024`** | `false` | `1690×1690px` (`x: -461, y: 198`) | Bottom tick bar hidden (`0×0`); detached `Indietro` (`x: 32`) & `Avanti` (`x: 649`) pills | Wheel wheel-up/down steps cleanly (`0° ↔ -20°`); `.circle_description` read `opacity: 0` in headless test |
| **`375×812`** | `false` | `1031×1031px` (`x: -328, y: 250`) | Detached floating pills + compact bottom footer; tick track hidden | `.circle_sub-text` set to `display: none`; adjacent `2025` (`-20°`) and `1935` (`+20°`) clip near viewport edges; `Avanti` pill advances stations |

---

## 5. SILICON Chapter 03 Adaptation Model

Because SILICON requires **continuous, scroll-scrubbed linear progression** ("vertical scroll down moves the timeline horizontally to the **right**, reversing naturally on scroll up") and tracks **two parallel GPU lineages converging across shared history**, we must adapt the **visual spirit** of a curved editorial horizon while fundamentally redesigning the **scroll mechanics and path geometry**.

### Key Architectural Differences (`[RECOMMENDED]`)

| Dimension | Reference (`storia.osi.swiss`) | Recommended SILICON Chapter 03 Model |
| --- | --- | --- |
| **Scroll Coupling** | Virtual wheel listener (`overflow: hidden`) firing discrete `±20°` snaps | **Real vertical scroll container pinned via GSAP `ScrollTrigger` (`scrub`)** — continuous progress `0.0 → 1.0`, zero scroll hijacking, native scrollbar + reverse-scroll parity |
| **Scroll Direction** | Rotating wheel moves items right-to-left (`-20deg`) | Scroll down translates a **wide SVG/DOM coordinate track horizontally** cleanly in the intended direction (continuous arc travel without spinning text upside-down) |
| **Boundary Behavior** | Circular `1935 ↔ 2025` infinite loop (confusing for historical causality) | **Bounded chronology** (`e.g., Fixed-Function → Programmable Shaders → Unified Architecture → Ray Tracing / AI`), seamlessly entering from Ch02 and exiting cleanly toward Ch04 |
| **Path Construction** | Single white CSS `border-radius: 50%` ring (`all items locked at 20°`) | **Responsive SVG Bézier / dual-spline curve** representing technological trajectories: **NVIDIA** line (restrained `#76B900`) & **ATI / AMD Radeon** line (restrained `#ED1C24`) running across shared eras and converging/crossing at inflection points |
| **Milestone Placement** | Equal `20°` circular gaps regardless of actual time gap | **Scale-true horizontal spacing** along SVG paths (`getPointAtLength` / deterministic precomputed LUT coords) placing GPU milestones naturally along architectural inflection arcs |
| **Active Reveal** | Hard step swap + `0.5s`-delayed `opacity` reveal | **Scroll-driven focal crossfade** anchored in a stable reading zone + optional non-intrusive inspection sheet/panel (matching SILICON's `<dialog>` / archival dossier patterns) without forcing full-page Barba reloads |

### Recommended Visual & Interaction Model for SILICON (`[RECOMMENDED]`)
1. **Aesthetic Translation:** Replace OSI's light pastel WebGL backdrop with SILICON's `#09090B` darkroom canvas, ultra-thin `#27272A` hairline vertical era guides, restrained `NVIDIA` (`#76B900` @ low/medium glow opacity) and `Radeon` (`#ED1C24`) vector paths, and Space Grotesk / monospace typography (`DESIGN_SYSTEM.md`).
2. **Continuous Motion Mechanics:**
   - Pin the Chapter 03 viewport stage (`100dvh`) with GSAP `ScrollTrigger` (`pin: true, scrub: 0.85`), reusing SILICON's proven Single-Controller Pattern (`matchMedia` for desktop vs vertical timeline fallback on narrow mobile `< 768px` or `prefers-reduced-motion: reduce`).
   - Rather than CSS-rotating a giant `3648px` DOM box (which tilts reading text off-axis), **translate the dual-curve SVG + milestone markers horizontally** relative to the viewport focal reticle (centered vertical hairline), or map progress `p` directly along the curve so active milestone nodes stay **horizontally level and crisp to read**.
   - Progressive **SVG `stroke-dashoffset` draw-in** illuminates each lineage path dynamically ahead of or up to the active scroll reticle.
3. **Interactive Milestone Selection:** Allow both scroll scrubbing AND clicking any milestone node or bottom era tick pill to smoothly `window.scrollTo` the target `ScrollTrigger` scroll position (`behavior: 'smooth'` or `'auto'` under reduced motion), keeping keyboard navigation (`Tab`, `Enter`, arrow/stop buttons) synchronized with scroll position.

---

## 6. Performance, Engineering & Accessibility Concerns (`[RECOMMENDED]`)

1. **Avoid Scroll-Hijacking (`overflow: hidden` + virtual wheel):** Locking `documentElement.overflow` breaks browser find-in-page, scrollbar feedback, accessibility readers, keyboard PageUp/PageDown, and natural trackpad inertia. Keep real document height with `ScrollTrigger` pinning (`Ch01`/`Ch02` pattern).
2. **Avoid Huge Rotating DOM Subtrees + `SplitText` Thrash on Mobile:** Rotating a `3648×3648px` container with nested `1426×3491px` elements and dozens of `.single-letter` nodes increases layout/compositing bounds. For SILICON, keep curves inside a crisp vector `<svg>` and update active headline/info via clean opacity/transform transitions (`will-change` scoped strictly to active container) without per-character DOM spans on continuous scrub.
3. **Dual-Resolution Responsiveness (`375×812` & `768×1024`):** On `storia.osi.swiss`, hiding `.circle_sub-text` and tick tracks left edge nodes clipped on `375px` width. On `< 768px` mobile, SILICON should transition gracefully to an unpinned **vertical curved spine / stacked milestone sequence** (`matchMedia`) so nothing clips horizontally.
4. **Reduced Motion (`prefers-reduced-motion: reduce`) & WCAG 2.2 AA Contrast:** Ensure non-active milestone nodes stay legible against `#09090B` (using silver/muted grey text tokens rather than faint low-contrast grey on white), provide instant unpinned timeline access under `prefers-reduced-motion: reduce`, and keep clickable milestones/era pills `>= 44×44px` hit-target compliant where interactive.

---

## 7. Open Questions for Advisor & Creative Director

1. Should the two curved paths (NVIDIA green & ATI/AMD red) stay **strictly parallel** throughout Chapter 03, or visually **braid/converge** at shared industry eras (e.g., DirectX/programmable shader adoption, unified shaders, GPGPU/CUDA/OpenCL)?
2. Does scrolling down in Chapter 03 move the **camera rightward along the timeline** (milestones shift right-to-left, like Ch01/Ch02 tracks) OR specifically translate **the path rightward across screen**? Clarifying coordinate direction (`track moving left` = advancing rightward vs `track moving right`) will lock GSAP translation polarity before prototype implementation.
3. Should selecting a Chapter 03 milestone expand an inline editorial card or open an archival detail sheet similar to Chapter 02's `ArchivalDossierSheet`?
