# SILICON Agent Skills & Capability Registry

- **Scope:** Project-local Antigravity skills under `c:\SILICON\.agents\skills\`
- **Loading Model:** **Task-triggered (progressive disclosure)** — Antigravity injects only each skill's YAML `name` and `description` and loads `SKILL.md` on demand when relevant. No always-loaded (`always_on`) bloat or duplicated normative documentation is introduced.
- **Authoritative Sources:** All normative rules stay inside [../../documentation/README.md](../../documentation/README.md) (Layers 1–5 `APPROVED`). These skills translate those specifications into operational execution checklists.

---

## 1. Created Workspace Skills (`7` Active Task-Triggered Skills)

| Skill Name | Priority | Trigger / Responsibility | Primary Doc References | Explicit Boundary |
| --- | --- | --- | --- | --- |
| [silicon-art-direction](./silicon-art-direction/SKILL.md) | `Priority A` | Visual identity (`Dark Cinematic + Minimal Editorial`), monochrome tokens, contextual NVIDIA/Radeon accents, Prototype 01 fonts (`Space Grotesk`, `Manrope`, `Oswald`), hybrid atmospheres (`OD-007`) | `MASTER_PROJECT_INSTRUCTION.md`, `PRODUCT_PHILOSOPHY.md`, `DESIGN_SYSTEM.md`, `PRD.md` | Owns visual tone/color/type — does NOT own layout (`silicon-visual-composition`), motion (`silicon-cinematic-motion`), or stop-gate (`silicon-anti-slop`) |
| [silicon-anti-slop](./silicon-anti-slop/SKILL.md) | `Priority A` | Mandatory pre-code 5-question Anti AI-Slop checkpoint, prohibited cliché screening, borderline Creative Director escalation, stop-on-failure gate (`AC-002`) | `ANTI_SLOP_RULES.md`, `MASTER_PROJECT_INSTRUCTION.md`, `DESIGN_SYSTEM.md`, `EXPERIENCE_SPECIFICATION.md` | Verification & rejection gate only — never redefines visual direction |
| [silicon-visual-composition](./silicon-visual-composition/SKILL.md) | `Priority A` | Editorial asymmetry, negative space, chrome clearance, provisional grids, poster-first media framing, WCAG 2.2 AA contrast on brightest video frames, `modern-web-guidance` check | `DESIGN_SYSTEM.md`, `CHAPTER_CONTENT_FRAMEWORK.md`, `PRD.md` | Owns static/responsive layout & contrast framing — keeps provisional breakpoints/masonry open |
| [silicon-cinematic-motion](./silicon-cinematic-motion/SKILL.md) | `Priority A` | 4-level motion hierarchy, GSAP `Timeline`/`ScrollTrigger`, Context7-verified `@gsap/react` `useGSAP()` + `contextSafe()`, `gsap.matchMedia()` & `reduced-motion` parity, Single-Controller (`AC-009`, `AC-010`) | `EXPERIENCE_SPECIFICATION.md`, `TECHNICAL_ARCHITECTURE.md`, `PRD.md` | Owns motion orchestration — cannot install GSAP or Lenis without Creative Director approval |
| [silicon-interaction-design](./silicon-interaction-design/SKILL.md) | `Priority A` | Minimal Line-Based Navigation (`OD-006`), `Skip Intro`, Ch 03 horizontal boundary release & reverse (`AC-003`), *Start from the Present* (`OD-003`), Tier 3 modal pointer isolation & 2D fallback (`AC-004`) | `EXPERIENCE_SPECIFICATION.md`, `CHAPTER_CONTENT_FRAMEWORK.md`, `PRD.md`, `TECHNICAL_ARCHITECTURE.md` | Owns user interaction & accessibility flow — cannot lock open UX decisions |
| [silicon-react-architecture](./silicon-react-architecture/SKILL.md) | `Priority B` | `React 19 + TS strict + Vite + CSS Modules` 10-area layout, typed `src/data/` + 5-tier epistemic tags, Primary (`5173`/`4173`) vs Experiment (`5174`/`4174`) isolation, `AC-007` firewall, lazy 3D `<primitive>` disposal | `TECHNICAL_ARCHITECTURE.md`, `ENVIRONMENT_STRATEGY.md`, `AGENT_GOVERNANCE_AND_WORKFLOW.md`, `EDITORIAL_FRAMEWORK.md` | Owns implementation hygiene — cannot scaffold, run installs, or create `git worktree` before `ENV-014` baseline auth |
| [silicon-qa-review](./silicon-qa-review/SKILL.md) | `Priority B` | `npm run typecheck`, `vite build`, strict-port `preview`, Playwright MCP desktop/tablet/mobile & fallback checks, brightest-frame WCAG checks, CPU-throttled awareness, Indonesian reporting | `PRD.md`, `ENVIRONMENT_STRATEGY.md`, `TECHNICAL_ARCHITECTURE.md`, `DESIGN_SYSTEM.md`, `ANTI_SLOP_RULES.md`, `REPORTING_STANDARD.md` | Verification & reporting only — never invents unmeasured `OD-010` numbers |

---

## 2. Deferred Custom Skill (`1` Deferred Until Content/Historical Phase)

| Candidate Skill | Priority | Disposition | Rationale & Coverage Meanwhile |
| --- | --- | --- | --- |
| **Editorial Storytelling** | `Priority C` | `DEFERRED` *(Not created now)* | Full narrative copy authoring and historical claim provenance depend on authoring `03-editorial/HISTORICAL_SOURCE_POLICY.md` (`PLANNED — NOT YET CREATED`) and resolving `OD-001` (audience tier), `OD-002` (language scope), and `OD-011` (verified historical curation). Non-catalog narrative restraint and placeholder honesty during `Prototype 00`/`01` are already enforced by `silicon-art-direction`, `silicon-anti-slop`, and `silicon-react-architecture` (`EpistemicClassification`). |

---

## 3. Official GSAP Capabilities Audit

- **Provenance Verified (`OFFICIAL`):** Official GreenSock AI Skills repository `https://github.com/greensock/gsap-skills` contains modular skills matching SILICON's stack candidates: `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-react`, and `gsap-performance` (plus `gsap-plugins`, `gsap-utils`, `gsap-frameworks`). Verified directly via **Context7 MCP (`/greensock/gsap-skills`)** and `/greensock/react`.
- **Current Disposition (`DEFERRED` Local Install / `ACTIVE READ-ONLY` via Context7):**
  - Agents can query up-to-date official GSAP skill guidance immediately via Context7 MCP (`/greensock/gsap-skills` & `/greensock/react`) without cluttering the workspace.
  - Local CLI installation (`npx skills add greensock/gsap-skills`) is deferred until the Creative Director explicitly authorizes installing the GSAP runtime package (`ARCH-004`).
  - Zero community GSAP skills installed.

---

## 4. Reused Existing MCP & Plugin Capabilities

| Capability | Installation / Session Status | Responsibility in SILICON Prototyping | Operational Constraint / Note |
| --- | --- | --- | --- |
| **Playwright MCP** | Active in `<mcp_servers>` | Primary automated browser QA: Desktop/Tablet/Mobile viewport checks, console/network errors, `AC-003` scroll boundaries, `AC-004` modal isolation, `reducedMotion: 'reduce'` (`AC-010`) | Chromium-based; manual Chrome `159.x`/Edge `159.x` review remains needed for live motion feel |
| **Context7 MCP** | Active in `<mcp_servers>` | Official library documentation lookup (`React`, `Vite`, `GSAP`, `@gsap/react`, `/greensock/gsap-skills`, `D3`, `React Three Fiber`) before writing code | Read-only docs verification; does not replace project specs |
| **Modern Web Guidance** | Installed plugin (`modern-web-guidance-plugin`) | Mandatory pre-edit platform lookup (`npx -y modern-web-guidance@latest`) for modern HTML/CSS patterns, accessibility primitives, media & contrast fallbacks | Does not cover React/GSAP framework APIs (use Context7 for those) |
| **Chrome DevTools Plugin** | Plugin skills installed (`a11y-debugging`, `debug-optimize-lcp`, `memory-leak-debugging`, `chrome-devtools`); MCP schema on disk | Performance trace profiling (`OD-010` calibration), WebGL/3D heap snapshot disposal checks (`<primitive>` leak checks), and CSS cascade debugging | `chrome_devtools` MCP server is **not mounted** in the current session `<mcp_servers>`; verify/connect server before running automated DevTools traces/heap snapshots |

No extra MCP servers, Three.js skills, shader tools, or WebGL extensions were installed (`No Overengineering`).

---

## 5. Non-Authorization Boundary

Creating `.agents/skills/` prepares agent operational readiness only. It does **not** authorize `package.json` creation, `npm install` (including GSAP), Prototype 00/01 implementation, `HISTORICAL_SOURCE_POLICY.md` authoring, permanent historical asset sourcing, or Git commit/push.
