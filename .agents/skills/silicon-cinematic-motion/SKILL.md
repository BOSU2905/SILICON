---
name: silicon-cinematic-motion
description: >-
  Orchestrate SILICON's four-level motion hierarchy, GSAP Timeline and ScrollTrigger
  patterns, @gsap/react StrictMode cleanup, Single-Controller ownership, and
  prefers-reduced-motion parity. Use when designing or coding animations or scroll choreography.
---

# SILICON Cinematic Motion

## 1. Purpose
Implement purposeful, documentary-grade motion choreography honoring SILICON's four-level hierarchy and React-safe GSAP lifecycle discipline while protecting browser ergonomics and `prefers-reduced-motion` accessibility.

## 2. Scope and Responsibilities
- **Owns:** Four-level motion hierarchy execution (`Cinematic`, `Storytelling`, `Object Interaction`, `Micro-interaction`), GSAP `Timeline` + `ScrollTrigger` orchestration, `@gsap/react` cleanup, `gsap.matchMedia()` breakpoint/`reduced-motion` teardown, and Single-Controller enforcement.
- **Does NOT own:** Authorizing installation of `gsap`, `motion`, or `lenis` without Creative Director approval (`ARCH-004`, `ARCH-014`), or UX nav/modal UI design (`silicon-interaction-design`).

## 3. Operational Instructions
1. **Enforce Pre-Install Dependency Gate:** Confirm Creative Director authorization before installing `gsap` / `@gsap/react` (`PRD-TECH-004`). Keep `Lenis` (`OPEN` — `OD-009`) uninstalled unless an isolated prototype proves native scrolling insufficient and the Creative Director approves.
2. **Enforce Single-Controller Rule (`PRD-TECH-002`, `AC-009`):** Never let two motion engines (or CSS `transition` + GSAP) animate the same DOM element or transform/opacity property simultaneously. Reserve CSS transitions for simple hover/focus micro-interactions untouched by GSAP.
3. **Query Official GSAP Docs Before Writing Motion Code:** Use Context7 MCP (`/greensock/gsap-skills` and `/greensock/react`) to verify current syntax before writing timelines or ScrollTriggers.
4. **Follow React-Safe GSAP Patterns (`TECHNICAL_ARCHITECTURE.md` §2.2 & §5):**
   - Prefer GPU-composited transforms (`x`, `y`, `scale`, `autoAlpha` / `opacity`) over layout-thrashing properties.
   - Wrap all component tweens, timelines, and `ScrollTrigger` instances in `useGSAP((context, contextSafe) => ..., { scope })` so unmount and React 19 `StrictMode` revert cleanly.
   - Wrap post-mount event handler tweens in `contextSafe()` and clean up any manual DOM event listeners.
   - Use `gsap.matchMedia()` (paired with `gsap.matchMediaRefresh()` if UI toggles exist) to tear down Ch 03 horizontal pinning on narrower viewports (`< 768px` provisional example) and honor `(prefers-reduced-motion: reduce)` (`AC-010`).
5. **Respect Prototype Scope (`OD-003`, `OD-005`, `OD-007`):** Keep Opening Stage 1–4 durations, tunnel geometry, *Start from the Present* rewind timing, and any *Silicon Particle Field* motion parameters tunable for Creative Director visual feedback; suppress spatial parallax/tunnel zooms completely under reduced-motion.

## 4. Required Reference Documents
- [EXPERIENCE_SPECIFICATION.md](../../../documentation/02-design/EXPERIENCE_SPECIFICATION.md) (§2–§5)
- [TECHNICAL_ARCHITECTURE.md](../../../documentation/04-architecture/TECHNICAL_ARCHITECTURE.md) (§2.1–§2.2, §5)
- [PRD.md](../../../documentation/01-product/PRD.md) (`PRD-UX-001`, `PRD-UX-004`, `PRD-TECH-002`, `PRD-PERF-001`, `AC-005`, `AC-009`, `AC-010`)

## 5. Authority Boundaries
- Cannot install GSAP, `motion`, or `lenis` unilaterally (`ARCH-004`, `ARCH-014`).
- Cannot block visitors behind unskippable intro walls (`PRD-UX-006`) or violate zero scroll-trapping (`PRD-FUNC-002`).

## 6. Expected Outputs
- Scoped motion modules (`src/motion/` when scaffolding is authorized) using `useGSAP()`, `gsap.matchMedia()`, clean ScrollTrigger entry/exit bounds, and deterministic reduced-motion fallbacks.

## 7. Validation Criteria
- Zero dual-controller property conflicts (`AC-009`).
- Clean mount/unmount under React `StrictMode` with zero leaked `ScrollTrigger` spacers or listeners.
- Enabling `prefers-reduced-motion: reduce` disables parallax, tunnel zoom, pin scrubbing, and ambient drift while showing full content cleanly (`AC-010`).

## 8. Explicit Limitations
- Exact Opening duration curves (`OD-005`), *Start from the Present* rewind pacing (`OD-003`), Lenis evaluation (`OD-009`), and 60 FPS empirical profiling (`OD-010`) cannot be settled by code structure alone and require isolated prototype review.
- Never claim smooth frame rate without post-build trace measurement.
