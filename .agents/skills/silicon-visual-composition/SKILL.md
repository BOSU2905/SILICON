---
name: silicon-visual-composition
description: >-
  Structure SILICON's asymmetric editorial spreads, negative space, chrome clearance,
  responsive framing, and WCAG 2.2 Level AA video/media contrast validation. Use when
  designing or coding page layouts, hero staging, media figures, or GPU collections.
---

# SILICON Visual Composition

## 1. Purpose
Translate SILICON's editorial layout and media framing principles around the primary `1920 × 1080` (Full HD, 16:9) design composition reference into spacious, responsive compositions and contrast-verified media staging without locking provisional layout measurements prematurely or turning Full HD into a fixed-size canvas.

## 2. Scope and Responsibilities
- **Owns:** Editorial asymmetry, negative space rhythm, fixed-chrome collision clearance, responsive container stacking, video scrim & WCAG 2.2 AA validation strategy, and visual provenance framing slots.
- **Does NOT own:** Palette/font selection (`silicon-art-direction`), animation timelines (`silicon-cinematic-motion`), interactive controls (`silicon-interaction-design`), or build bundling (`silicon-react-architecture`).

## 3. Operational Instructions
1. **Check Modern CSS Guidance First:** Before authoring modern CSS Grid, responsive `clamp()`, `@container`, or aspect-ratio media wrappers, run `modern-web-guidance` per installed plugin instructions (`modern-web-guidance` skill).
2. **Compose with Asymmetry & Structural Negative Space:** Alternate atmospheric full-viewport beats (`Opening`, thresholds) with asymmetric editorial spreads using generous margins (`~55–68ch` reading measure guideline on prose). Never enclose everything in heavy SaaS bordered cards.
3. **Guarantee Chrome Clearance (`PRD-EXP-002`):** Ensure persistent minimal orientation elements leave clean breathing space so headers/lines never collide with headlines or GPU cutouts during scroll.
4. **Keep Provisional Layout Values Non-Mandatory (`DESIGN_SYSTEM.md` §4):** Treat candidate desktop 12-column spines, breakpoints (e.g., `1024px` / `768px`), and the *Iconic GPU Collection* staggered masonry grid (`PRD-CH03-005`) as provisional prototype hypotheses open to Creative Director review.
5. **Enforce Video & Media Composition Rules (`DESIGN_SYSTEM.md` §5):**
   - Always pair video containers with an immediate matched `poster` still frame, `muted loop playsInline`, crisp darkroom image framing (`aspect-ratio` locked to prevent CLS), and mandatory `Caption + Role (Authentic | Illustrative)` metadata slots.
   - Never assume a static dark scrim opacity guarantees accessibility: require **WCAG 2.2 Level AA** contrast (`4.5:1` normal text, `3:1` large text & UI/graphical controls) checked against the **brightest and most complex actual video frames** behind text/controls; strengthen gradients or backing when needed without hardcoding one universal opacity value.
6. **Follow the Viewport Priority Standard & Primary Reference:**
   - Design typography scale, negative space, asymmetric spreads, and chrome clearance against **`1920 × 1080` (Full HD, 16:9)** as the primary design composition reference — **not a fixed-size canvas**. All layouts must remain responsive without compromising desktop visual quality to optimize solely for mobile:

     | Priority | Resolution |
     | --- | --- |
     | Primary | `1920 × 1080` |
     | Secondary desktop | `1440 × 900` |
     | Secondary laptop | `1366 × 768` |
     | Tablet | `768 × 1024` |
     | Mobile | `375 × 812` |

   - Evaluate typography and composition at `1920 × 1080` first, verify responsive integrity across all secondary viewports with zero horizontal overflow, and support primary-viewport (`1920 × 1080`) screenshot capture for visual review.

## 4. Required Reference Documents
- [DESIGN_SYSTEM.md](../../../documentation/02-design/DESIGN_SYSTEM.md) (§4 Layout System, §5 Visual Asset Principles & WCAG 2.2 AA)
- [PRD.md](../../../documentation/01-product/PRD.md) (`PRD-EXP-002`, `PRD-CH03-005`, `PRD-FUNC-005`, `PRD-PERF-002`, `PRD-CONTENT-004`)
- [CHAPTER_CONTENT_FRAMEWORK.md](../../../documentation/03-editorial/CHAPTER_CONTENT_FRAMEWORK.md) (Tier 1–3 visual roles & *Iconic Collection*)

## 5. Authority Boundaries
- Cannot unilaterally replace approved editorial asymmetry, convert the *Iconic GPU Collection* into a sortable e-commerce grid, or publish internal screenshots from `documentation/research/` (`AC-007`).
- Final grid/masonry aesthetics require Creative Director acceptance after prototype review.

## 6. Expected Outputs
- Semantic HTML/JSX layout structure + scoped CSS Modules implementing responsive editorial spreads, safe chrome margins, poster-backed scrims, and provenance-ready `MediaFigure` framing.

## 7. Validation Criteria
- Primary typography, composition, and visual review screenshot evaluated first at `1920 × 1080` (Full HD, 16:9) without treating it as a fixed-size canvas and without compromising desktop visual quality for mobile-only optimization.
- Zero overlap between fixed minimal chrome and hero/editorial typography across Primary (`1920 × 1080`), Secondary desktop (`1440 × 900`), Secondary laptop (`1366 × 768`), Tablet (`768 × 1024`), and Mobile (`375 × 812`).
- Zero horizontal viewport overflow (`scrollWidth <= clientWidth`) on editorial sections across all five priority viewports.
- Overlay copy/controls meet WCAG 2.2 AA (`4.5:1` / `3:1`) against brightest actual video frames.

## 8. Explicit Limitations
- Exact breakpoints, column spans, masonry ratios, and scrim gradient stops remain provisional until visually tuned in isolated prototypes.
- Does not verify runtime frame pacing or interactive scroll-pin bounds (`silicon-qa-review`).
