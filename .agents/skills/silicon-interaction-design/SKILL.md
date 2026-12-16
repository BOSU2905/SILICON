---
name: silicon-interaction-design
description: >-
  Design and implement SILICON's minimal line-based navigation, Chapter 03 vertical-to-horizontal
  timeline boundaries, Start from the Present flow, keyboard focus, and isolated Tier 3
  3D/2D inspection controls. Use for interactive UX or navigation tasks.
---

# SILICON Interaction Design

## 1. Purpose
Protect SILICON's exploratory ergonomics so navigation, bidirectional scroll progression, Chapter 03 *Start from the Present*, and optional Tier 3 inspection enhance understanding without ever trapping the user or mimicking SaaS chrome.

## 2. Scope and Responsibilities
- **Owns:** Minimal Line-Based Navigation behavior, `Skip Intro` & video pause controls, Chapter 03 horizontal timeline entry/release/reverse behavior, mobile chronological fallback, keyboard/focus management, and Tier 3 modal interaction boundaries.
- **Does NOT own:** Visual palette tokens (`silicon-art-direction`), animation keyframes (`silicon-cinematic-motion`), or final UX decisions (`OD-003`, `OD-005`, `OD-006`).

## 3. Operational Instructions
1. **Minimal Line-Based Navigation (`PRD-UX-002`, `OD-006`):** Exclude conventional multi-link top navigation bars. Provide a compact `SILICON` mark, progress indication, contextual chapter orientation (`01`–`05`), and accessible `Skip Intro` / reduced-motion / pause controls while leaving exact line-nav geometry (`drawer` vs exposed markers) open for Creative Director review (`OD-006`).
2. **Chapter 03 Horizontal Boundary & Reverse Safety (`AC-003`, `PRD-FUNC-001`, `PRD-FUNC-002`):**
   - Scrolling down into desktop Chapter 03 must smoothly advance horizontally along the **single shared NVIDIA + ATI/AMD timeline** (never split into brand catalogs — `PRD-CH03-001`).
   - Reaching the end boundary must release cleanly into vertical scrolling (`Iconic GPU Collection` -> `Ch 04`); scrolling upward must reverse cleanly back through earlier milestones into `Ch 02` with zero scroll trapping.
   - Prototype Ch 03 *Start from the Present* visually starting in the present, rewinding to origins, then advancing forward (`PRD-CH03-003`, `OD-003`).
3. **Tablet & Mobile Chronological Parity (`PRD-FUNC-005`):** Convert horizontal scroll-pinning to touch-friendly vertical chronological cards on narrow/touch viewports without tiny clipped controls.
4. **Tier 3 Selective 3D Isolation & 2D Fallback (`AC-004`, `PRD-FUNC-003`, `PRD-PERF-005`):**
   - Trigger 3D inspection only on explicit user action (`Inspect` control), never via accidental passive hover hijacking.
   - Trap focus cleanly inside the opened modal, keep drag/wheel zoom scoped strictly to the canvas container, support keyboard `Tab` / `Escape` and a visible `Close` / `Reset View` button, and render verified 2D photography + annotated schematics whenever WebGL or 3D assets are unavailable (`PRD-FUNC-006`).
5. **Preserve Linear Ch 03 Reasoning Scale (`CHAPTER_CONTENT_FRAMEWORK.md`):** Present Tier 1–3 milestones proportionally without turning hardware inspection into interactive benchmark/pricing calculators (`PRD` §4).

## 4. Required Reference Documents
- [EXPERIENCE_SPECIFICATION.md](../../../documentation/02-design/EXPERIENCE_SPECIFICATION.md) (§1–§2, §6–§7)
- [CHAPTER_CONTENT_FRAMEWORK.md](../../../documentation/03-editorial/CHAPTER_CONTENT_FRAMEWORK.md) (Ch 03 & cross-chapter interactions)
- [PRD.md](../../../documentation/01-product/PRD.md) (`PRD-EXP-002`–`005`, `PRD-FUNC-001`–`006`, `PRD-UX-002`–`006`, `AC-003`, `AC-004`)
- [TECHNICAL_ARCHITECTURE.md](../../../documentation/04-architecture/TECHNICAL_ARCHITECTURE.md) (§5, §6, §9)

## 5. Authority Boundaries
- Cannot lock open UX specifications (`OD-003`, `OD-005`, `OD-006`) without Creative Director acceptance of prototype behavior.
- Never lock `overflow: hidden` globally or trap keyboard/wheel users (`PRD-FUNC-002`).

## 6. Expected Outputs
- Accessible interactive components and state machines (`MinimalLineNav`, `SkipIntroControl`, timeline boundary handlers, Tier 3 modal focus/close lifecycle) supporting full mouse, touch, and keyboard operation.

## 7. Validation Criteria
- Scroll down enters horizontal timeline smoothly and exits cleanly to Ch 04 (`AC-003`); scrolling up reverses cleanly to Ch 02.
- Opening Tier 3 view isolates canvas drag/zoom and returns focus + scroll control on `Close` or `Escape` (`AC-004`).
- Full keyboard traversal works cleanly across nav, `Skip Intro`, controls, and modals (`PRD-PERF-002`).

## 8. Explicit Limitations
- Exact line-navigation styling/drawer mechanics (`OD-006`), skip/replay placement (`OD-005`), and mobile UI nuances (`PRD-FUNC-005`) require Creative Director confirmation during Prototype 00/01 review.
- Requires browser execution (`Playwright MCP`) rather than static code inspection alone to verify real scroll boundary release.
