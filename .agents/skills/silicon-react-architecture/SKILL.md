---
name: silicon-react-architecture
description: >-
  Structure and build SILICON's React 19, TypeScript strict, Vite, CSS Modules, typed
  local data/provenance architecture, Primary-vs-Experiment workspace isolation, and
  selective lazy 3D disposal. Use for any frontend code, schema, or build-setup task.
---

# SILICON React Architecture

## 1. Purpose
Enforce SILICON's approved Layer 5 engineering blueprint (`TECHNICAL_ARCHITECTURE.md` v1.0 & `ENVIRONMENT_STRATEGY.md` v1.0) so code stays modular, typed, dependency-lean, Windows PowerShell 5.1 compatible, and isolated between **Experiment** and **Primary**.

## 2. Scope and Responsibilities
- **Owns:** `React 19 + TypeScript (strict) + Vite + Vanilla CSS/CSS Modules` structure, typed `src/data/` & `EpistemicClassification` gating, lazy-loaded 3D disposal (`<primitive>`), 7-scenario fallback boundaries, `npm run typecheck` + `vite build`, and Primary/Experiment port & asset isolation.
- **Does NOT own:** Authorizing first-time scaffolding, dependency installs (`PRD-TECH-004`), or `git worktree` / commit baselines (`ENV-014`).

## 3. Operational Instructions
1. **Verify Authorization Before Creating Files or Running Installs:**
   - Never create `package.json`, `src/`, config files, or run `npm install` without explicit task authorization.
   - Respect two-role dependency gating (`PRD-TECH-004`): technical tooling requires Design & Technical Advisor sign-off; motion/visual/UX/3D packages (`gsap`, `motion`, `lenis`, `three`, `@react-three/fiber`) require Creative Director approval.
2. **Maintain Primary vs. Experiment Isolation (`ENV-008`, `ENV-010`, `ENV-014`):**
   - Develop unapproved prototypes inside an isolated **Experiment** workspace on `http://localhost:5174` (`strictPort: true`, `preview: 4174`); never contaminate **Primary** (`c:\SILICON`, `5173`/`4173`) or auto-merge (`Step 9` acceptance required).
   - Keep `git worktree` deferred until an authorized clean Git baseline exists (`ENV-014`); never stash, discard, or overwrite uncommitted work.
3. **Follow Lean 10-Area Directory & Stack Rules (`TECHNICAL_ARCHITECTURE.md` §2–§3, §10):**
   - Organize cleanly under `src/` (`app/`, `chapters/`, `components/Editorial|Media|Navigation`, `timeline/`, `viewer3d/`, `data/`, `motion/`, `styles/`, `utils/`) without premature abstractions (`store/`, `services/`, CMS/backends).
   - Run Node `24.x` + `npm 11.x` (`npm run typecheck`, `vite build`); ensure scripts avoid bash-only `&&`/`||` on Windows PowerShell 5.1.
   - Zero client runtime secrets (`VITE_*` never holds credentials — `ENV-012`).
4. **Type Data & Asset Provenance Strictly (`ARCH-006`, `ARCH-007`):**
   - Use local TypeScript data modules implementing `EDITORIAL_FRAMEWORK.md` §5's 5-tier `EpistemicClassification`, filtering out `unverified_research_required` from UI rendering (`PRD-CONTENT-001`).
   - Enforce zero `documentation/research/` imports or assets in `src/`, `public/`, or `dist/` (`AC-007`).
5. **Defer Heavy Viz/3D & Guarantee Cleanup (`ARCH-012`, `ARCH-013`, §9):**
   - Keep `D3.js` (`d3-scale`/`d3-shape` in JSX `<svg>`) and `Three.js` / `@react-three/fiber@9` (`react >=19 <19.4`) deferred past initial Prototype 00.
   - When 3D mounts lazily, use `<Canvas frameloop="demand">`, `invalidate()`, and **explicit recursive disposal** (`geometry.dispose()`, `material.dispose()`, texture disposal) on `<primitive>`-mounted GLB/GLTF scenes plus `gl.dispose()`.
   - Implement the 7 error/fallback paths (`VideoBackdrop` poster fallback, chapter/viewer `ErrorBoundary`, WebGL probe -> 2D schematics, `IntersectionObserver` reveal guard, reduced-motion static parity).

## 4. Required Reference Documents
- [TECHNICAL_ARCHITECTURE.md](../../../documentation/04-architecture/TECHNICAL_ARCHITECTURE.md) (`APPROVED` v1.0)
- [ENVIRONMENT_STRATEGY.md](../../../documentation/04-architecture/ENVIRONMENT_STRATEGY.md) (`APPROVED` v1.0)
- [AGENT_GOVERNANCE_AND_WORKFLOW.md](../../../documentation/00-governance/AGENT_GOVERNANCE_AND_WORKFLOW.md) (`APPROVED` v1.2, §3–§4)
- [EDITORIAL_FRAMEWORK.md](../../../documentation/03-editorial/EDITORIAL_FRAMEWORK.md) (§5 Evidence Taxonomy)
- [PRD.md](../../../documentation/01-product/PRD.md) (`PRD-TECH-001`–`005`, `AC-007`, `PRD` §17)

## 5. Authority Boundaries
- Formal architecture approval (`v1.0`) never overrides Task boundaries, `ENV-014`, or Creative Director dependency/UI approval gates.
- Do not author `03-editorial/HISTORICAL_SOURCE_POLICY.md` or curate permanent archival assets (`OD-011`) from architecture tasks.

## 6. Expected Outputs
- Type-safe React/TS/Vite components, typed `src/data/` contracts, strict-port Vite configuration, and isolated Experiment builds cleanly passing `npm run typecheck` and `vite build`.

## 7. Validation Criteria
- `npm run typecheck` (`tsc --noEmit`) passes with zero errors (`ENV-009`).
- `npm run build` (`vite build`) produces `dist/` cleanly with zero `documentation/research/` assets (`AC-007`).
- Strict-port `dev` (`5173`/`5174`) and `preview` (`4173`/`4174`) fail visibly if occupied.

## 8. Explicit Limitations
- Quantitative bundle KB caps, Core Web Vitals targets, video bitrates, and 3D poly/texture limits remain `OPEN` (`OD-010`) until measured on Prototype 00/01 builds.
- `HISTORICAL_SOURCE_POLICY.md` remains `PLANNED — NOT YET CREATED`; runtime code must treat placeholder experiment assets strictly as non-final (`PRD-CONTENT-002`).
