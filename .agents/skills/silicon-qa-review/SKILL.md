---
name: silicon-qa-review
description: >-
  Run SILICON's visual, accessibility, build, fallback, and Anti AI-Slop QA verification
  using Playwright MCP, production Vite preview, WCAG 2.2 AA video contrast checks, and
  honest Indonesian reporting. Use before claiming completion on any UI or prototype task.
---

# SILICON QA Review

## 1. Purpose
Verify implemented SILICON prototypes and builds honestly against acceptance criteria (`AC-001`–`AC-010`), production build gates (`ENV-009`), accessibility protections, and governance reporting rules without fabricating test results.

## 2. Scope and Responsibilities
- **Owns:** Post-implementation verification orchestration across **Playwright MCP** browser runs, strict-port Vite production `preview`, `dist/` firewall audits (`AC-007`), WCAG 2.2 AA video contrast checks, `prefers-reduced-motion` testing (`AC-010`), Anti AI-Slop screening (`silicon-anti-slop`), Chrome DevTools skill coordination, and standardized Indonesian reports.
- **Does NOT own:** Silently fixing unapproved UX/art direction (`OD-*`), promoting Experiment into Primary (`Step 9`), or inventing unmeasured quantitative performance specs (`OD-010`).

## 3. Operational Instructions
1. **Verify Production Build First (`ENV-009`):**
   - Never validate bundle health or asset paths solely on Vite `dev` HMR.
   - Run `npm run typecheck`, `npm run build` (`vite build`), serve static `dist/` on strict-port `preview` (`localhost:4174` Experiment or `localhost:4173` Primary), and verify zero `documentation/research/` files appear in `dist/` (`AC-007`).
2. **Run Playwright MCP Browser Verification (`ENVIRONMENT_STRATEGY.md` §5–§6):**
   - Start primary visual inspection at **1920 × 1080 (Full HD, 16:9)** via `browser_resize`, evaluating typography and composition at Full HD first (`1920 × 1080` is the primary design composition reference, not a fixed-size canvas; desktop visual quality must not be compromised to optimize solely for mobile).
   - Capture visual review screenshots at the primary `1920 × 1080` viewport (saving outside the Git repository in scratch/artifact storage) and verify responsive integrity across all secondary viewports with zero horizontal overflow (`scrollWidth <= clientWidth`) and zero fixed-chrome collisions:

     | Priority | Resolution |
     | --- | --- |
     | Primary | `1920 × 1080` |
     | Secondary desktop | `1440 × 900` |
     | Secondary laptop | `1366 × 768` |
     | Tablet | `768 × 1024` |
     | Mobile | `375 × 812` |
   - Check `browser_console_messages` and `browser_network_requests` for zero uncaught JS errors or failed media/font requests.
   - Exercise interactive gates: Ch 03 downward scroll advance + end-boundary vertical release + upward reverse scroll (`AC-003`), Tier 3 modal pointer isolation & `Close`/`Escape` scroll restoration (`AC-004`), and keyboard `Tab`/`Shift+Tab`/`Enter`/`Escape` focus visibility (`PRD-PERF-002`).
   - Emulate reduced motion (`browser_emulate_media` with `reducedMotion: 'reduce'`) to confirm animations suppress while narrative/navigation stay intact (`AC-010`).
   - Verify degraded fallback states (video `poster` fallback `PRD-FUNC-004`, WebGL-disabled 2D fallback `PRD-PERF-005`).
3. **Run WCAG 2.2 AA & Anti AI-Slop Audits:**
   - Validate `4.5:1` normal text and `3:1` large text/UI controls against the **brightest and most complex actual video frames** behind overlay copy (`DESIGN_SYSTEM.md` §5).
   - Confirm visual plan and rendered DOM pass `silicon-anti-slop` (`AC-002`).
4. **Coordinate Plugin Tooling Honestly:**
   - Use installed `modern-web-guidance` for semantic HTML/CSS platform verification.
   - Coordinate installed `chrome-devtools-plugin` skills (`a11y-debugging`, `debug-optimize-lcp`, `memory-leak-debugging`) **only when the `chrome_devtools` MCP server is connected in the active session** (current baseline session exposes `playwright` & `context7` in `<mcp_servers>`, while `chrome_devtools` schemas exist on disk but are not mounted).
   - Account for **host hardware bias** (`Windows 11`, `31.93 GB RAM`, `12` cores, `AMD Radeon RX 6650 XT` — `ENVIRONMENT_STRATEGY.md` §6): run CPU-throttled tracing before judging animation smoothness, and never claim unmeasured `60 FPS` or `OD-010` thresholds as passed.
5. **Deliver Standardized Indonesian Report (`REPORTING_STANDARD.md`):**
   - Report `CHANGES`, `IMPACT`, `RECOMMENDATION`, explicitly separating `COMPLETED`, `INCOMPLETE`, `FAILED`, and `UNTESTED`, verified facts vs assumptions, plus exact `git status`.
   - Attach or link visual review screenshots captured at the primary `1920 × 1080` viewport (stored outside the Git repository in scratch/artifact paths) for visual review tasks, while avoiding unnecessary screenshots on non-visual maintenance checks (`REPORTING_STANDARD.md` §5).

## 4. Required Reference Documents
- [PRD.md](../../../documentation/01-product/PRD.md) (§13–§14 `AC-001`–`AC-010`)
- [ENVIRONMENT_STRATEGY.md](../../../documentation/04-architecture/ENVIRONMENT_STRATEGY.md) (§2.3–§2.4, §5–§6)
- [TECHNICAL_ARCHITECTURE.md](../../../documentation/04-architecture/TECHNICAL_ARCHITECTURE.md) (§8–§9)
- [DESIGN_SYSTEM.md](../../../documentation/02-design/DESIGN_SYSTEM.md) (§5 WCAG 2.2 Level AA)
- [ANTI_SLOP_RULES.md](../../../documentation/00-governance/ANTI_SLOP_RULES.md)
- [REPORTING_STANDARD.md](../../../documentation/00-governance/REPORTING_STANDARD.md)

## 5. Authority Boundaries
- Final prototype acceptance (`Step 9`) and permission to merge Experiment into Primary belong strictly to the **Creative Director**.
- Technical QA cannot approve creative tradeoffs (`OD-003`, `OD-005`–`OD-007`) on the Creative Director's behalf.

## 6. Expected Outputs
- Indonesian verification report containing executed commands, primary `1920 × 1080` inspection and screenshot review evidence, secondary responsive viewport/interaction results (`1440 × 900`, `1366 × 768`, `768 × 1024`, `375 × 812`), build/contrast/`AC-007` audit status, `COMPLETED`/`INCOMPLETE`/`FAILED`/`UNTESTED` ledger, and `git status`.

## 7. Validation Criteria
- Every check reported as `COMPLETED` was actually executed after the final edit with observed output.
- Primary typography and composition were evaluated at `1920 × 1080` first, secondary viewports show zero horizontal overflow, and desktop visual quality is not compromised for mobile-only layout targets.
- Zero false performance/FPS claims (`OD-010`) and zero omitted `FAILED` or `UNTESTED` items.

## 8. Explicit Limitations
- Automated browser checks capture DOM/layout/interaction states cleanly, but live cinematic motion feel (`OD-005`, `OD-009`) requires manual Creative Director inspection in Chrome/Edge.
- Chrome DevTools performance trace / heap snapshot automation (`debug-optimize-lcp`, `memory-leak-debugging`) requires `chrome_devtools` MCP to be mounted in the active session or manual browser DevTools profiling.
