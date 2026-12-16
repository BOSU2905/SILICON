# SILICON — MCP Environment Audit & Browser Exploration Log

- **Status:** PROPOSED
- **Version:** 0.1
- **Layer:** Non-Normative Research Input (`research/design-research/`)
- **Source:** Task 07 Phase 1 (MCP Audit), Phase 2 (Playwright Live Exploration), and Phase 6 (Context7 Verification)
- **Viewport Audited:** Desktop `1440x900` (`scale: "css"`)
- **Exploration Date (Workspace Clock):** 2026-12-16 UTC (`2026-12-17` local UTC+7)

> **NON-NORMATIVE RESEARCH NOTICE:** Log observasi faktual hasil audit MCP dan eksplorasi peramban langsung. Tidak menggantikan atau mengubah dokumen `APPROVED` Layer 1–3.

---

## 1. Phase 1 — MCP Environment Audit

### 1.1 Playwright MCP Server (`playwright`)
Verified active schema directory (`C:\Users\user\.gemini\antigravity\mcp\playwright\`, 25 tool definitions) and live Chromium launch:

| Capability | Tool Verified | Outcome | Notes & Observed Limitations |
| --- | --- | --- | --- |
| Browser Launch & Viewport Sizing | `browser_resize` | **Verified** | Launched headless Chromium and set `1440x900` cleanly. |
| Navigation | `browser_navigate` | **Verified** | Loaded all 6 external URLs directly with status & page title telemetry. |
| DOM / Accessibility Tree | `browser_snapshot` | **Verified** | Captured live accessible role trees & element refs (`r1`..`r31`). |
| Visual Capture | `browser_take_screenshot` | **Verified** | Saved 23 viewport PNGs (`scale: "css"`) directly to `./assets/` (all gitignored). |
| DOM / Style / Canvas / Font Telemetry | `browser_evaluate` | **Verified** | Inspected `scrollHeight`, `overflow`, `document.fonts`, `<canvas>`, `<video>`, `h1/h2`, and nav DOM. |
| Pointer & Keyboard Interactions | `browser_click`, `browser_press_key`, `browser_evaluate` (`WheelEvent` / `scrollTo`) | **Verified** | Tested menu toggles, Enter key, `Escape`, `PageDown`, programmatic scroll, and perspective switcher. |
| Console Diagnostics | `browser_console_messages` | **Verified** | Captured runtime console warnings/errors (`AudioContext`, preload hints, Vimeo oEmbed refusal, GSAP warnings). |
| Drag / Mobile Viewport / Hardware Audio | `browser_drag`, mobile resize, speaker output | **Not tested** | Desktop `1440x900` prioritized per scope; audio blocked by headless autoplay policy until gesture (`AudioContext` warning). |
| Software WebGL & Auto-Scroll Constraint | `webgl2` / custom wheel listeners | **Limitation observed** | Headless Chromium renders live WebGL (`sybiosme`, `landonorris`, `lusion`, `persepolis`, `otherside`), though frame pacing cannot represent discrete consumer GPU FPS. Custom wheel-intercepting engines (`persepolis`) ignored synthetic `window` `wheel`/`Enter` until targeted `WheelEvent` on `#canvas` + wait cycles. |

### 1.2 Context7 MCP Server (`context7`)
Verified active schema directory (`C:\Users\user\.gemini\antigravity\mcp\context7\`) and live documentation queries (`resolve-library-id` + `query-docs`) for:
1. **Lenis** (`/darkroomengineering/lenis`) — GSAP ScrollTrigger sync (`autoRaf: false`, `lagSmoothing(0)`), sticky/overflow caveats (`overflow: clip`), nested scroll isolation (`data-lenis-prevent`), `lenis/snap`.
2. **GSAP** (`/websites/gsap`) — `ScrollTrigger.matchMedia()`, `gsap.matchMedia({ reduceMotion: "(prefers-reduced-motion: reduce)" })`, `getScrollLookup(..., { containerAnimation })`.
3. **Motion** (`/websites/motion_dev`) — `<MotionConfig reducedMotion="user">`, `useReducedMotion()`.
4. **D3.js** (`/websites/d3js`) — declarative pure-math React JSX (`d3-scale`, `d3-array`, `d3-shape`) vs imperative DOM (`useEffect` + `ref`).
5. **React Three Fiber** (`/pmndrs/react-three-fiber`) — `<Canvas frameloop="demand">`, `invalidate()`, idle rAF loop suspension.

---

## 2. Phase 2 — Chronological Reference Exploration Log

### Reference 01 — SYBIOSME
- **Target URL:** `https://www.sybiosme.com/en` (`Resolved URL:` same)
- **Accessibility Status:** `Directly observed` (live, HTTP OK, `0` console errors, `1` warning)
- **Visual & Technical Telemetry (`Directly observed`):**
  - Title: `Custom Website Design Subscription | SYBIOSME`
  - Scroll architecture: Fixed `<div class="lenis">` container (`clientH: 900`, `scrollH: 19581`, `overflow-y: auto`), `html { overflow: hidden }`, `body { overflow: clip visible }`. Stack signatures indicate SvelteKit + Lenis + 14 custom canvases (`1440x900` & `1425x900` fullscreen background stages + multiple `halftone-canvas` and `tile-canvas` instances). Zero `<video>` tags.
  - Fonts loaded: `SYBIOSME Numerals Copy` (`400`, `500`), `Overused Grotesk` (`400`, `500`).
  - Dynamic ground (`Directly observed`): Hero (`#top`) uses charcoal `#4f4f4f`-range textured halftone canvas with light typography (`"Your custom website, live in 10 days."`, bold giant bottom `"SYBIOSME"` display wordmark); `.story-process` & `.story-road` shift to near-black textured dot ground; `#work` shifts to `#f5f5f5` light ground with `#111111` ink and curved 3D showcase tiles.
- **Interactions Tested:**
  - `Click` `Open navigation` (`Menu`) -> opened rounded dark floating panel anchored top-right with numbered anchor items `01`–`06` (`Websites by subscription` .. `Resources`), active item indicator dot (`Directly observed`).
  - `Click` `02 How we create it` -> closed drawer smoothly, updated URL hash to `#process`, scrolled `.lenis` container smoothly to `scrollTop: 1771` inside `.story-process` (`Directly observed`).
  - `Scroll` `.lenis` to `scrollTop: 5500` (`.story-road`) & `scrollTop: 7600` (`#work`) -> observed `.story-process` vertical ruler ticks (`MON DEC 14`, `TUE DEC 15`, `WED DEC 16` + `"A simple process in three steps."`), `.story-road` perspective halftone wedge (`"turn your website into a real asset."`), and `#work` curved WebGL project tiles (`Directly observed`).
  - Hover micro-interactions & Audio playback sound wave output: `Not tested` on speakers; console emitted 1 pre-gesture WebAudio warning (`AudioContext was not allowed to start`).
  - Plan radio cards (`Presence`, `#pricing`, `#checkout`) and mobile viewport: `Not tested` (scrolled/snapshotted tree only: `Partially observed`).
- **Local Captures (gitignored):** `./assets/sybiosme-01-hero.png`, `./assets/sybiosme-02-menu.png`, `./assets/sybiosme-03-process.png`, `./assets/sybiosme-04-road.png`, `./assets/sybiosme-05-work.png`
- **Important Difference vs Earlier Task 02/04 Notes:** The Dec 2026 live site is an updated SvelteKit subscription model (`$119/month`, fixed `.lenis` vertical story track + perspective halftone wedge) distinct from the earlier light/dark toggle portfolio captures stored in `../reference-notes/REFERENCE.md`.

---

### Reference 02 — AD.BOUTIQUE
- **Target URL:** `https://www.ad.boutique/` (`Resolved URL:` same)
- **Accessibility Status:** `Directly observed` (live, HTTP OK, `0` console errors, `18` preload warnings)
- **Visual & Technical Telemetry (`Directly observed`):**
  - Title: `Digitale & Online Marketing Agentur Wien | ad.boutique`
  - Preloader: Percentage counter (`94% -> ad.boutique` captured in snapshot `r7`) before full reveal (`Directly observed`).
  - Scroll architecture: Standard document vertical scroll (`scrollH: 23308`), zero `<canvas>` elements (`canvases: []`), Next.js image optimization + `<video>` (`https://www.ad.boutique/media/hero/havenstone-weit.mp4`, `1920x1080`, `muted: true`, `loop: true`, `readyState: 4`).
  - Typography loaded: `satoshi` (`300 900`, `H1: 100.85px`, `H2: 65.016px`), `serifItalic` (`400`, used for expressive second-half italic phrases like `"Agentur Wien."` and `"in drei Monaten, nur digital."`), `serifNum` (`400`).
  - Colors: Full-bleed dark-scrimmed architectural daylight video in hero; warm paper off-white (`adb-paper`, `rgb(255,255,255)`/`#f4f4f0`-like ground) with dark charcoal ink (`#101010`) in body sections + restrained lime/chartreuse micro-accent dots.
- **Interactions Tested:**
  - `Click` `Menü` (`#inhalt` top-right `• Menü`) -> opened fixed bottom visual drawer (`Hauptmenü`) displaying 8 route previews with architectural wireframe mini-thumbnails (`Start`, `Branchen`, `Leistungen`, `Cases`, `Arbeitsweise`, `Preise`, `Über uns`, `Kontakt`), central circular `Schließen` button (`Directly observed`). **Observed collision:** un-dismissed cookie banner (`bottom-right`) partially overlaps the rightmost `Kontakt` card preview in `1440x900` (`Directly observed`).
  - `Press` `Escape` -> cleanly dismissed navigation drawer (`Directly observed`).
  - `Scroll` (`window.scrollTo(0, 4200)`) -> landed in asymmetric 2-column case study showcase (`section.adb-zoom.adb-paper`) pairing bold sans + italic serif headline + crisp photography; top header swapped right CTA to lime `Anfragen` while floating circular `Menü` pill appeared at bottom-center (`Directly observed`).
  - Clicking secondary subpages (`/cases`, `/arbeitsweise`) or pausing hero video (`Film anhalten`): `Not tested`.
- **Console Notes:** `0` errors, `18` `<link rel="preload">` unused-resource warnings.
- **Local Captures (gitignored):** `./assets/ad-boutique-01-hero.png`, `./assets/ad-boutique-02-menu.png`, `./assets/ad-boutique-03-editorial.png`

---

### Reference 03 — Lando Norris
- **Target URL:** `https://landonorris.com/` (`Resolved URL:` same)
- **Accessibility Status:** `Directly observed` (live, HTTP OK, `0` console errors, `0` console warnings)
- **Visual & Technical Telemetry (`Directly observed`):**
  - Title: `McLaren Formula 1 Driver — Lando Norris`
  - Architecture: Webflow (`div.taxi-w` smooth SPA router hints) + hybrid WebGL canvas stack (`canvas.gl` `1440x900` plus 20 auxiliary small canvases for micro-visuals/diagrams). Total `scrollH: 13581`, native `window.scrollTo` functional. Zero `<video>` tags.
  - Fonts loaded: `Mona Sans Variable` (`200 900`, body & geometric display headings) paired with `Brier` (`700`, condensed italic/athletic contrast accents like `"ON"`, `"OFF"`).
  - Visual tokens: Matte off-white/stone contour ground hero (`rgb(40,44,32)` dark olive base transitioning across `.home-marquee`, `.is-horizontal-track`, and `.home-helmets` deep charcoal `#121310`-range ground with pale `#f4f4ed` text and signature neon-lime `#d2ff00`-style accents).
- **Interactions Tested:**
  - Initial viewport (`scrollY: 0`): Hero pairs central photographic portrait with interactive wireframe/textured WebGL 3D helmet overlay (`canvas.gl`), delicate topographic contour SVG lines, top-left stacked `LANDO NORRIS` wordmark, center monogram, lime `STORE` pill, two-line hamburger button, and bottom-left `"NEXT RACE"` track outline widget (`Directly observed`).
  - `Scroll` (`window.scrollTo(0, 3400)`) -> reached `.is-horizontal-track` staggered editorial photo & quote collage (`"MIAMI GP, 2024"`, `"MONACO, 2023"`, `"BRITAIN, 2025"`, subtle handwritten lime signature) (`Directly observed`).
  - `Scroll` (`window.scrollTo(0, 8200)`) -> reached `.home-helmets` (*Helmets Hall of Fame*) 4-column staggered masonry grid of isolated studio helmet cutouts on deep matte dark cards with crisp notched bottom-right label frames (`Season 2025`, `Discoball 2025`, `Dark Glitter 2025`, `Porcelain 2024`, `Japan 2024`, `GIF 2024`, `Dark Mode 2024`) (`Directly observed`). Note: individual grid cards did not expose links directly inside `.home-helmets` DOM list items on home (`Partially observed` — dedicated `/on-track` subpage not visited). Also fixed top-left `"LANDO NORRIS"` wordmark visually overlapped the upper-left corner of the scrolled helmet card (`Directly observed`).
  - `Click` `Open / Close Menu` button -> opened full-screen olive-charcoal split overlay: left `2x2` monochrome photo grid where active `HOME` tile highlights in full-color neon helmet portrait; right oversized nav stack (`HOME` crossed by animated yellow squiggle line, `ON TRACK`, `OFF TRACK`, `CALENDAR`) (`Directly observed`).
- **Local Captures (gitignored):** `./assets/landonorris-01-hero.png`, `./assets/landonorris-02-horizontal.png`, `./assets/landonorris-03-helmets.png`, `./assets/landonorris-04-menu.png`

---

### Reference 04 — Lusion
- **Target URL:** `https://lusion.co/` (`Resolved URL:` same)
- **Accessibility Status:** `Directly observed` (live, HTTP OK, `0` warnings, `5` console errors from Vimeo oEmbed `net::ERR_CONNECTION_REFUSED`)
- **Visual & Technical Telemetry (`Directly observed`):**
  - Title: `Lusion - Award Winning 3D and Interactive Web Studio`
  - Architecture: Astro + full-viewport fixed WebGL2 canvas (`#canvas` `1440x900`) + full-viewport `#transition-overlay` canvas + custom virtual scroll (`html, body { overflow: hidden }`, `scrollH: 900`).
  - Fonts loaded: `Aeonik` (`400`, `500`), `IBMPlexMono` (`400`, `500`), `LusionMono` (`400`).
  - Palette: Pale ice-lavender frame (`#f0f1fa`) housing rounded dark 3D viewport cards (`+ + SCROLL TO EXPLORE + +`).
- **Interactions Tested:**
  - Initial viewport: Full-rounded dark 3D stage rendered live glossy cobalt-blue, charcoal-black, and matte-gray crossed cylindrical meshes in `webgl2` under clean top bar (`LUSION`, centered 3-line statement, audio dash pill, `LET'S TALK •`, `MENU ••`) (`Directly observed`).
  - Virtual scroll (`WheelEvent` + `PageDown`): Translated virtual sections cleanly (`h1` bounding box shifted from `top: 50` to `-2050`), expanding the central frame smoothly to a full-bleed `PLAY • REEL` showreel visual anchored by edge `+` registration crosshairs (`Directly observed`). Clicking `Watch reel button` with blocked Vimeo endpoint: Vimeo oEmbed returned `net::ERR_CONNECTION_REFUSED` (5 errors in console — `Directly observed`).
  - `Click` `Menu button` -> paused above `#home-featured` 2-column project showcase (`Devin AI`, `Of The Oak`, discipline micro-tags) while revealing compact right-aligned white floating stacked navigation cards (`HOME`, `ABOUT US`, `PROJECTS`, `CONTACT`), newsletter card, and black `LABS ↗` badge (`Directly observed`).
  - Freehand cursor drag over hero 3D physics objects & `/projects/*` deep detail pages: `Not tested`.
- **Local Captures (gitignored):** `./assets/lusion-01-hero.png`, `./assets/lusion-02-scrolled.png`, `./assets/lusion-03-menu.png`

---

### Reference 05 — Persepolis Reimagined
- **Target URL:** `https://persepolis.getty.edu/` (`Resolved URL:` same)
- **Accessibility Status:** `Directly observed` / `Partially observed` (live, HTTP OK, `0` console errors, `3` console warnings across interaction flow — guided prologue observed up to post-Enter narration; deeper interior palace nodes `Partially observed` / gate-locked behind prolonged guided scroll).
- **Visual & Technical Telemetry (`Directly observed`):**
  - Title: `Persepolis Reimagined`
  - Architecture: Custom SPA (`vendors.js` with `vue-i18n-manager`) + fullscreen WebGL canvas (`#canvas` `1440x900`) + looping transition videos (`fogTransitionIn1080p.mp4`, `fogTransitionOut1080p.mp4`, `readyState: 4`) + `body { overflow: hidden }` (`scrollH: 900`).
  - Fonts loaded: `Maghfirea` (`400`, evocative monumental display serif), `Graphik` (`400`, UI labels/cues); multi-script webfonts pre-declared (`Arabic`, `Persian/Vazirmatn`, `CJK`, `Devanagari`).
- **Interactions Tested:**
  - Opening screen: Atmospheric misty dark blue-slate landscape (`rgb(37,37,37)` ground), `Getty` mark top-left, single concise narrative line (`"Twenty-five hundred years ago..."`), concentric gold-hairline `"Scroll to continue"` circle, and bottom-right `Accessibility options` (gear) + `Change sound volume` buttons (`Directly observed`).
  - Keyboard `Enter` & initial `window` `WheelEvent` did **not** trigger scene progression (`Directly observed`). Dispatching incremental `WheelEvent` bursts directly on `#canvas` drove volumetric fog parting smoothly: transitioning through beat #2 (`"Built by powerful kings..."`, monument emerging cleanly through haze with right-edge amber hairline progress bar) up to hero reveal `"Persepolis Reimagined"` + `"ENTER"` concentric CTA (`Directly observed`). During rapid multi-tick programmatic wheel scroll, intro subtitle `"Today, we know it as Persepolis."` visually overlapped momentarily with display title `"Persepolis Reimagined"` (`Directly observed`).
  - `Click` `Enter` -> played fog transition into sunlit citadel vista and post-entry guided narration beat #1 (`"Founded by Darius I around 518 BC,"`), leaving `Open menu` button still hidden (`opacity: 0`) during mandatory prologue (`Directly observed`).
  - `Click` `Accessibility options` -> switched canvas presentation cleanly to stationary reduced-motion readability view and opened 8-language accessible `<dialog>` selector (`English`, `Arabic`, `Español`, `فارسی`, `Français`, `हिंदी`, `简体中文`, `繁體中文`) (`Directly observed`).
  - Multi-monument map exploration menu post-prologue: `Partially observed` (locked behind completion of full guided entry sequence in DOM `opacity: 0`).
- **Local Captures (gitignored):** `./assets/persepolis-01-hero.png`, `./assets/persepolis-02-story.png`, `./assets/persepolis-03-interactive.png`, `./assets/persepolis-04-explore.png`, `./assets/persepolis-05-a11y.png`

---

### Reference 06 — The Other Side of Truth
- **Target URL:** `https://theothersideoftruth.com` (`Resolved URL:` `https://theothersideoftruth.com/`)
- **Accessibility Status:** `Directly observed` (live, HTTP OK, `0` console errors, `8` GSAP missing-target warnings on rapid scroll/toggle)
- **Visual & Technical Telemetry (`Directly observed`):**
  - Title: `#standwithukraine`
  - Architecture: Nuxt.js + GSAP ScrollTrigger + PixiJS/WebGL background canvas (`1440x1481`) + native vertical scroll (`scrollH: 36997`, `overflow: hidden auto`) + 4 documentary `<video>` elements (`before-war.mp4`, `canvas-bg.mp4`, `01-washington,usa.mp4`).
  - Fonts loaded: `HelveticaNeueCyr-Roman` / `HelveticaNeueCyr-Heavy` (oversized kinetic display typography), `Nitti-Normal` (`400`, monospaced forensic annotations/timestamps).
- **Interactions Tested:**
  - Opening screen: Yellow-blue daylight atmospheric gradient layered behind massive oblique `UKR` kinetic backdrop typography; razor-thin top bar (`#STANDWITHUKRAINE`, date updated, centered dual-perspective switch `WORLD TRUTH [o] RUSSIAN TRUTH`, `DONATE`, 2-line menu icon); horizontal mid-screen chapter index bar (`/ BEGINNING / DATE / WAR IN NUMBERS / DESTRUCTION / NOT THE SAME / OUR LEADER / SUPPORT`); bottom telemetry strip (`KYIV, UKRAINE (GMT+3)` + `DAYS OF WAR: 1757`) (`Directly observed`).
  - `Click` `button[aria-label="toggle view"]` (`WORLD TRUTH` -> `RUSSIAN TRUTH`) -> triggered dramatic full-viewport crimson red screen transition (`otherside-02-toggle.png`) and dynamically swapped copy, framing, and censorship-bar overlays across the live DOM (`"Woman injured after shelling"` <-> `"Getting out of your comfort zone..."`) (`Directly observed`).
  - `Scroll` (`window.scrollTo(0, 7200)`) -> landed in `#date` timeline section (`"24 FEB 2022"` giant display numerals moving laterally across crimson field with monospaced left-to-right `Nitti-Normal` annotation anchored to hairline `+` grid) (`Directly observed`).
  - Audio toggle, burger menu drawer, & gallery carousel clicks in `#destruction`: `Not tested`.
- **Console Notes:** `0` errors; `8` `[WARNING] GSAP target not found` messages emitted as GSAP attempted to animate unmounted/conditional targets during scroll/view toggle.
- **Local Captures (gitignored):** `./assets/otherside-01-hero.png`, `./assets/otherside-02-toggle.png`, `./assets/otherside-03-timeline.png`
