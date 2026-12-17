# SILICON — Environment Strategy

- **Status:** APPROVED
- **Version:** 1.1
- **Layer:** Layer 5 — Technical Architecture (`04-architecture/`)
- **Source:** Live system environment audit, [MASTER_PROJECT_INSTRUCTION.md](../00-governance/MASTER_PROJECT_INSTRUCTION.md) v1.2, [AGENT_GOVERNANCE_AND_WORKFLOW.md](../00-governance/AGENT_GOVERNANCE_AND_WORKFLOW.md) v1.2, [ANTI_SLOP_RULES.md](../00-governance/ANTI_SLOP_RULES.md), [REPORTING_STANDARD.md](../00-governance/REPORTING_STANDARD.md), [MASTER_PROJECT_CONTEXT.md](../01-product/MASTER_PROJECT_CONTEXT.md) v1.0, [PRD.md](../01-product/PRD.md) v1.0, [DESIGN_SYSTEM.md](../02-design/DESIGN_SYSTEM.md) v1.0, and [EXPERIENCE_SPECIFICATION.md](../02-design/EXPERIENCE_SPECIFICATION.md) v1.0; formalized in Task 11.2
- **Authority:** Approved under delegated technical governance of Design & Technical Advisor (`ChatGPT`) in Task 11.2. **Important Authority Boundary:** Formal approval of this environment strategy does **not** authorize dependency installation, `package.json` creation, frontend scaffolding, prototype implementation, Git commit/push, or worktree creation (`ENV-014`). The Creative Director / Product Owner retains final authority over product identity, creative direction, narrative, UX/interactions, experience-affecting dependencies, and final product acceptance.

## Revision History

- **v0.1:** Initial proposed environment strategy (Task 10) and precision refinements (Task 10.1: strict preview ports `4173`/`4174`, local `npm run typecheck` script, and explicit `ENV-014` worktree baseline deferral).
- **v1.0:** Formalized Layer 5 Environment Strategy upon Design & Technical Advisor acceptance (Task 11.2); preserved all `CONFIRMED`, `PROPOSED`, and `OPEN` classifications (including `ENV-014`–`ENV-018`) and non-authorization of implementation or package installation.
- **v1.1:** Synchronized Creative Director viewport priority standard with `1920 × 1080` (Full HD, 16:9) as the primary design and visual validation reference (Task 15), preserving all other approved environment architecture decisions and classifications.

---

## Scope & Document Boundaries

This document defines **how SILICON is configured, executed, isolated, validated, and maintained across development environments** so the project can transition cleanly toward isolated visual prototyping (`Prototype 00` / `Prototype 01`) without premature complexity.

It is **not**:
- The application software/component architecture specification (covered separately in [TECHNICAL_ARCHITECTURE.md](./TECHNICAL_ARCHITECTURE.md) v1.0).
- The historical verification and archival licensing policy (deferred to `03-editorial/HISTORICAL_SOURCE_POLICY.md`, `PLANNED — NOT YET CREATED`).
- Authorization to install dependencies, scaffold `package.json`, start dev servers, or begin frontend implementation.

---

## 1. Environment Audit (`CONFIRMED` Live Inspection)

All claims below reflect **direct command/filesystem inspection** on the active workstation; nothing was installed, updated, or assumed from prior tasks.

| Area | Verified State (`CONFIRMED`) | Practical Constraint / Implication |
| --- | --- | --- |
| **Operating System & Hardware** | `Microsoft Windows 11 Pro` (`Version 10.0.26300`, `Build 26300`, `64-bit`); `31.93 GB` RAM; `12` logical CPU cores; GPU `AMD Radeon RX 6650 XT` | High-end local workstation introduces **hardware bias** during animation/3D testing; case-insensitive NTFS requires disciplined file casing |
| **Default Command Shell** | Windows PowerShell `5.1.26100.10248` (`Desktop` edition) | Does not support `&&` / `||` operators or POSIX CLI flags (`head`, `tail`, `grep`, `rm -rf`); project scripts should rely on cross-platform npm/Node scripts |
| **Node.js & npm** | `node v24.19.0` (`C:\Program Files\nodejs\node.exe`); `npm 11.17.0`; `npx 11.17.0`; `corepack 0.35.0` | Modern Node runtime (`24.x`) and npm are immediately ready without installing extra runtime managers |
| **Other Package / Runtime Tools** | `pnpm`: `NOT_FOUND`; `yarn`: `NOT_FOUND`; `nvm`: `NOT_FOUND`; `bun 1.4.2` present under `C:\Users\user\AppData\Local\Kiro-Cli\bun.exe`; `Python 3.14.7`; `uv 0.13.0`; Cursor `code` CLI `3.34.14` | Selecting `pnpm` or `yarn` would add extra environment setup; `bun` is a user-level helper binary, not a declared project runtime |
| **Git & Repository State** | `git version 2.53.0.windows.2`; repo root `c:\SILICON`; remote `origin` = `https://github.com/BOSU2905/SILICON.git`; branch `main` at commit `c9cf25d chore: initialize SILICON project`; `core.autocrlf=true` | Working tree currently holds uncommitted changes (`M README.md`, `?? documentation/`); no root `.gitignore`, `package.json`, `src/`, or `node_modules/` exists |
| **Local Ports (`5173` / `5174`)** | `0` active TCP listeners on ports `5173` and `5174` | Proposed Primary (`5173`) and Experiment (`5174`) ports are currently free |
| **Browsers Installed** | Google Chrome `159.0.8154.59` (`C:\Program Files\Google\Chrome\Application\chrome.exe`); Microsoft Edge `159.0.4402.55` (`C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`); neither binary on `PATH`; Firefox not installed | Both Chromium-family desktop browsers are installed for manual review; Firefox and Safari/WebKit are absent on this Windows host |
| **MCP Capabilities** | Active MCP directories verified (`C:\Users\user\.gemini\antigravity\mcp\`): **Playwright MCP** (navigation, DOM snapshot, screenshots, viewport resize, console & network capture, pointer/drag/hover/key actions, media emulation incl. `prefers-reduced-motion`) and **Context7 MCP** (library docs lookup) | Automated headless/headed browser testing and docs lookup are already operational without extra plugins; browser coverage is Chromium-engine based |
| **Existing Ignore Rules** | Local `.gitignore` files present in [research/visual-references/.gitignore](../research/visual-references/.gitignore) and [research/design-research/assets/.gitignore](../research/design-research/assets/.gitignore) (blocking `*.png`, `*.jpg`, `*.jpeg`, `*.webp`, `*.gif`) | Protects local third-party design research screenshots from accidental Git tracking; root `.gitignore` is still absent |

---

## 2. Development Environment Strategy

### 2.1 Runtime Requirements & Version Consistency

- **Node.js Baseline (`PROPOSED`):** Standardize on **Node.js `24.x`** matching the verified `v24.19.0` runtime. When frontend scaffolding is authorized, declare `"engines": { "node": ">=24.0.0 <25.0.0", "npm": ">=11.0.0" }` in `package.json` and include a minimal `.node-version` (`24`).
- **Package Manager (`PROPOSED`):** Use **`npm` (`11.x`)** with a single committed `package-lock.json` and reproducible `npm ci` installs cleanly across Windows and CI without forcing Corepack activation or extra global tooling (`No Overengineering`). Using `pnpm` remains an `OPEN` fallback only if future repo scale ever justifies it.
- **Line-Ending & Editor Consistency (`PROPOSED`):** Because Git currently uses `core.autocrlf=true` (observed producing LF/CRLF warnings on Windows diffs), future scaffolding should add a minimal `.editorconfig` and `.gitattributes` normalizing source, CSS, JSON, and Markdown files cleanly (keeping LF or consistent repo line endings) alongside explicit `utf8` formatting.

### 2.2 Local Development Server & Port Allocation

Aligned with [MASTER_PROJECT_INSTRUCTION.md](../00-governance/MASTER_PROJECT_INSTRUCTION.md) v1.2 §9 & §12 and [AGENT_GOVERNANCE_AND_WORKFLOW.md](../00-governance/AGENT_GOVERNANCE_AND_WORKFLOW.md) v1.1 §4:

- **Bundler / Dev & Preview Server Direction (`PROPOSED`):** **Vite** (not yet installed) bound strictly to loopback `localhost` (`127.0.0.1` / `--host localhost`) rather than public LAN exposure by default, with `strictPort: true` enforced on **both** `dev` and `preview` servers so occupied ports fail visibly instead of silently switching ports.
- **Port Allocation Table (`PROPOSED`):**

| Environment Role | Workspace / Branch | Dev Port (`strictPort: true`) | Static Production Preview Port (`strictPort: true`) | Purpose |
| --- | --- | --- | --- | --- |
| **Primary** | `c:\SILICON` (`main`) | `http://localhost:5173` | `http://localhost:4173` | Approved Creative Director baseline only |
| **Experiment** | Isolated sibling directory (`exp/*`) | `http://localhost:5174` | `http://localhost:4174` | Unapproved prototypes (`Prototype 00`, `Prototype 01`, motion/3D trials) |

Before starting any dev or preview server, inspect active listeners (`Get-NetTCPConnection -LocalPort 5173,5174,4173,4174`) rather than assuming a designated port is free. Preview servers must fail visibly if `4173` (Primary) or `4174` (Experiment) is occupied and must never silently switch ports.

### 2.3 Browser Testing Environment

- **Automated Verification (`CONFIRMED` capability / `PROPOSED` standard):** **Playwright MCP** serves as the primary verification browser for navigation flows, scroll pinning/release checks (`AC-003`), keyboard tab/focus traversal, console/network zero-error checks, `prefers-reduced-motion: reduce` emulation (`AC-010`), and responsive multi-viewport verification starting at the primary `1920 × 1080` (Full HD, 16:9) reference and covering secondary desktop (`1440 × 900`), laptop (`1366 × 768`), tablet (`768 × 1024`), and mobile (`375 × 812`) viewports.
- **Manual Visual Inspection (`CONFIRMED` browsers):** Google Chrome (`159.x`) and Microsoft Edge (`159.x`) on Windows for direct Creative Director visual and motion feel review (since automated screenshots capture states rather than live motion fluidity).
- **Non-Chromium Engine Coverage (`OPEN`):** Firefox and macOS/iOS Safari (WebKit) cannot be tested natively on this Windows host; cross-engine validation approach remains an open operational item prior to production release.

### 2.4 Development vs. Production Build Separation

- **Development (`dev`):** Fast unbundled ESM + HMR on ports `5173` (Primary) or `5174` (Experiment) for rapid visual/motion iteration. Never treat `dev` mode as representative of initial load performance, asset path correctness, or production bundle footprint.
- **Production Verification (`typecheck` + `build` + `preview`):** Every milestone and pre-acceptance validation must run a dedicated npm script (for example, `npm run typecheck`, executing the project's locally installed TypeScript compiler via `tsc --noEmit`) + clean production bundle (`vite build` -> static `dist/`) served locally via Vite `preview` with `strictPort: true` (`localhost:4173` for Primary or `localhost:4174` for Experiment, failing visibly if occupied) to catch dead imports, missing assets, broken worker/shader chunks, or inadvertent `research/` asset leakage (`AC-007`) before Creative Director review.

---

## 3. Project Workspace Strategy

### 3.1 Primary vs. Experiment Isolation (`PRD-TECH-003`)

SILICON mandates strict separation between the approved baseline and unapproved visual exploration:

- **Primary (`c:\SILICON`, `main` branch):** Holds only documentation and implementation explicitly accepted by the Creative Director (Visual-First Workflow Step 9 -> Step 10). Agents must never overwrite Primary with unreviewed prototype code.
- **Isolated Experiment Workspace (`PROPOSED` mechanism):**
  - **Preferred Mechanism (`git worktree`):** Create a sibling worktree outside Primary (for example, `c:\SILICON-experiment` on branch `exp/<scope>`, e.g., `exp/prototype-00-opening`) running its own `node_modules` install and dev server on `localhost:5174`. A Git worktree isolates source files, build caches (`.vite/`, `dist/`), and localhost ports while letting Primary and Experiment run side-by-side in separate browser tabs for visual comparison.
  - **Prerequisite Constraint (`OPEN` — `ENV-014`):** On the current repository, `README.md` (`M`) and `documentation/` (`??`) remain uncommitted on `main` (`c9cf25d`). No baseline commit, Git commit, or push is currently authorized; existing uncommitted changes must never be discarded, overwritten, or stashed, and no worktree may be created yet. Implementing the Experiment `git worktree` remains deferred until the repository has a safe, explicitly authorized baseline — without inventing an alternative workspace mechanism or silently changing the approved isolation strategy.
  - **No Automatic Merge (`MANDATORY`):** Experiment branches and directories never merge into `main` automatically. Promotion into Primary requires explicit Step 9 Creative Director acceptance followed by controlled integration.

### 3.2 Directory, Asset, Documentation & Artifact Rules

| Category | Workspace Placement & Rule | Rationale |
| --- | --- | --- |
| **Governance & Specs** | `c:\SILICON\documentation\` | Single source of truth for layers 1–6; decoupled from Vite public/build inputs |
| **Non-Normative Research (`research/`)** | `c:\SILICON\documentation\research\` | Reference screenshots (`visual-references/`, `design-research/assets/`) stay local-only via `.gitignore` and must **never** be imported in `src/`, copied to `public/`, or emitted in `dist/` (`AC-007`) |
| **Application Source (`PROPOSED` future)** | `src/` inside the active workspace (Primary or Experiment) | Modular separation deferred cleanly to `TECHNICAL_ARCHITECTURE.md` |
| **Runtime Media & Public Assets (`PROPOSED` future)** | Self-hosted `public/` or imported `src/assets/` with explicit provenance metadata once `HISTORICAL_SOURCE_POLICY.md` (`OD-011`) is active | Ensures authentic GPU photography, cleared MP4 video/posters, and selective Tier 3 3D assets load deterministically offline/on preview |
| **Temporary Prototype Placeholders** | Permitted inside **Experiment** only when authorized for geometry/motion validation (`Prototype 00`/`01`), visibly tagged non-final and never disguised as historical archival proof | Respects `MASTER_PROJECT_INSTRUCTION.md` §05 & `EXPERIENCE_SPECIFICATION.md` §6 authenticity gates |
| **Generated Artifacts & Scratch Files** | `dist/`, `node_modules/`, `.vite/`, coverage/Playwright reports excluded from Git; agent one-off verification scripts/baselines stored outside repo in Antigravity scratch directory | Keeps working tree clean and prevents accidental commits of binaries/logs |

### 3.3 Git Branch & Working-Tree Safety

1. Inspect `git status` before modifying or creating any file.
2. Never run destructive resets (`git reset --hard`, `git checkout --`, `git clean -fd`) or overwrite uncommitted user edits.
3. Never run `git commit` or `git push` without explicit user authorization.
4. **Proposed Branch Naming (`PROPOSED`):** `main` (approved Primary only), `exp/<prototype-slug>` (isolated experiments), `docs/<topic>` (documentation tasks when branches are used).

---

## 4. Environment Configuration and Security

### 4.1 Environment Variables & Client Exposure

- SILICON is conceived as a client-side interactive documentary with **zero user accounts, auth backends, retailer feeds, or admin CMS** (`PRD.md` §17). Consequently, production builds should require **zero runtime secrets**.
- Only non-sensitive public configuration (such as optional build target flags or base URL paths if ever needed) may use Vite's `VITE_*` prefix, and every variable must be documented cleanly in a future `.env.example` template (not created yet).
- **Critical Rule:** Anything prefixed with `VITE_` is embedded directly into public browser JavaScript bundles and visible to every visitor. **Never store API keys, tokens, or credentials in `VITE_*` variables or frontend config.**

### 4.2 Local Configuration Files & Secret Management

- **Deferred Creation Rule:** Do **not** create `.env`, `.env.example`, `.editorconfig`, `.gitattributes`, or root `.gitignore` during Foundation/Layer 5 planning unless explicitly authorized (`Task 10` §8 forbids extra config files).
- **MCP / Workstation Credentials:** External tool or API credentials (if ever configured in IDE/MCP plugins) must live strictly in user-level host configuration outside `c:\SILICON` and must never be copied into `.md` files, command outputs, or project source.
- **Asset & Media Safety:**
  - Prefer self-hosted/repository-controlled MP4/WebM & raster assets with verified provenance (`HISTORICAL_SOURCE_POLICY.md`) over external iframe/third-party embeds that break or inject third-party cookies/trackers.
  - Validate static bundle output (`dist/`) before shipping to ensure zero design-research screenshots (`research/`) or raw unstripped EXIF/source dumps leak into builds.

### 4.3 Proposed Root `.gitignore` Blueprint (`PROPOSED` — Not Created Yet)

When project initialization is authorized, create root `.gitignore` covering at minimum:

- Dependencies & runtime caches: `node_modules/`, `.vite/`, `*.tsbuildinfo`
- Build & test outputs: `dist/`, `dist-ssr/`, `playwright-report/`, `test-results/`
- Local environment overrides & secrets: `.env`, `.env.local`, `.env.*.local`
- Logs & editor/OS artifacts: `*.log`, `npm-debug.log*`, `.DS_Store`, `Thumbs.db`
- Preserve existing subdirectory protections in [research/visual-references/.gitignore](../research/visual-references/.gitignore) and [research/design-research/assets/.gitignore](../research/design-research/assets/.gitignore).

---

## 5. Practical Development Workflow (Authorized Execution Loop)

Once implementation or prototyping is explicitly authorized, agents follow this repeatable 7-step operational loop grounded in [AGENT_GOVERNANCE_AND_WORKFLOW.md](../00-governance/AGENT_GOVERNANCE_AND_WORKFLOW.md) v1.1 §3:

1. **Open Project & Pre-Flight Audit:**
   - Verify active directory (`c:\SILICON` for docs/Primary vs sibling Experiment worktree for prototypes), confirm `git status --short`, check `node -v` (`24.x`) and `npm -v` (`11.x`), and verify target port availability (`5174` for Experiment or `5173` for Primary).
   - Read relevant Layer 1–5 specs and confirm exact Creative Director / Technical Advisor authorization for the task.
2. **Start Local Server cleanly:**
   - Launch the isolated **Experiment** dev server on `http://localhost:5174` (`strictPort: true`) — never test unapproved prototype changes on Primary (`5173`).
3. **Implement Authorized Task Under Governance Gates:**
   - Follow **Neon (Planner) → Hydrogen (Executor)** routing per [MODEL_ALLOCATION_AND_ROUTING.md](../00-governance/MODEL_ALLOCATION_AND_ROUTING.md).
   - Before writing prototype UI code, record the brief 5-question Anti AI-Slop evaluation in the plan ([ANTI_SLOP_RULES.md](../00-governance/ANTI_SLOP_RULES.md) §3).
   - Enforce **Dependency Authorization Gate**: no `npm install` without prior Advisor approval (purely technical packages) or Creative Director approval (UX, motion, 3D, or visual packages).
   - Maintain Single-Controller motion discipline (`PRD-TECH-002`): never drive the same element/property with two animation libraries simultaneously.
4. **Run Browser Validation (Playwright MCP + Manual Browser Review):**
   - Begin primary visual validation at **1920 × 1080 (Full HD, 16:9)** — evaluating typography, composition, and visual review screenshots at Full HD first — then verify responsive integrity across Secondary desktop (`1440 × 900`), Secondary laptop (`1366 × 768`), Tablet (`768 × 1024`), and Mobile (`375 × 812`) with zero horizontal overflow. Keep `1920 × 1080` as a responsive design composition reference (not a fixed-size canvas) without compromising desktop visual quality to optimize solely for mobile.
   - Verify zero uncaught console errors or failed HTTP asset requests.
   - Exercise real interactions: vertical-to-horizontal timeline boundary transitions & release (`AC-003`), isolated Tier 3 3D pointer/close controls (`AC-004`), keyboard `Tab`/`Enter`/`Escape` focus navigation, WCAG 2.2 AA text/control contrast against the brightest video frames behind overlay copy ([DESIGN_SYSTEM.md](../02-design/DESIGN_SYSTEM.md) §5), and `prefers-reduced-motion: reduce` emulation (`AC-010`).
5. **Run Production Build & Static Preview Checks:**
   - Run the project's dedicated TypeScript validation npm script (for example, `npm run typecheck`, executing the locally installed TypeScript compiler) and `npm run build` (`vite build`), then verify the rendered static bundle via Vite `preview` with `strictPort: true` (`localhost:4174` for Experiment / `localhost:4173` for Primary, failing visibly if occupied).
   - Confirm `dist/` contains zero screenshots from `documentation/research/` (`AC-007`) and loads cleanly without dev-only assumptions.
6. **Report Results Honestly (`REPORTING_STANDARD.md`):**
   - Deliver concise Indonesian report (`CHANGES`, `IMPACT`, `RECOMMENDATION`) with explicit `COMPLETED / INCOMPLETE / FAILED / UNTESTED` classification and `git status`. Never mark a build, runtime interaction, or visual check as tested unless actually executed after the final edit.
7. **Preserve Approved Primary Version:**
   - Leave validated prototype isolated in **Experiment** (`localhost:5174`) for Creative Director visual/motion review. Integrate into **Primary** (`c:\SILICON`, `main`, `localhost:5173`) **only** after explicit Step 9 acceptance.

---

## 6. Performance & Compatibility Considerations (Environment-Level)

All statements below distinguish **environment targets & validation rules** from **verified runtime results** (`UNTESTED` — no application code or build exists yet).

- **Viewport Standard & Validation Priority (`APPROVED` Creative Director Reference + `PROPOSED` Validation Matrix):**
  - **`1920 × 1080` (Full HD, 16:9)** is the primary design composition and visual validation reference — **not a fixed-size canvas**. All layouts must remain responsive across the priority tiers below (`PRD-FUNC-005`), evaluating typography and composition at Full HD first, capturing primary-viewport screenshots for visual review, preserving desktop visual quality without compromising it to optimize solely for mobile, and enforcing zero horizontal overflow across all secondary viewports ([EXPERIENCE_SPECIFICATION.md](../02-design/EXPERIENCE_SPECIFICATION.md) §7):

  | Priority | Resolution | Validation Role |
  | --- | --- | --- |
  | Primary | `1920 × 1080` | Primary Full HD (16:9) design composition, typography, asymmetric layout, timeline progression, and screenshot review reference |
  | Secondary desktop | `1440 × 900` | Responsive desktop integrity and zero horizontal overflow check |
  | Secondary laptop | `1366 × 768` | Responsive laptop integrity and above-the-fold framing check |
  | Tablet | `768 × 1024` | Responsive editorial stacking, timeline behavior, and zero horizontal overflow check |
  | Mobile | `375 × 812` | Clean vertical fallback without horizontal scroll traps or fixed-chrome collisions |
  - **Host Hardware Bias Notice (`CONFIRMED` constraint):** The development workstation (`AMD Radeon RX 6650 XT`, `31.93 GB RAM`, `12` cores) masks GPU fill-rate stalls, shader compilation hitches, and CPU main-thread bottlenecks common on integrated laptop GPUs or tablets. Environment validation plans should include CPU throttling / software-rendering checks before judging frame smoothness.
- **Browser Compatibility (`CONFIRMED` local vs `OPEN` external):**
  - Evergreen modern browsers (Chromium Chrome/Edge, Firefox, Safari/WebKit) supporting CSS Grid, CSS custom properties, ES2022+, `IntersectionObserver`, HTML5 `<video>`, and WebGL.
  - Only Chrome `159.x` and Edge `159.x` (plus Playwright Chromium) are locally verifiable today; non-Chromium testing stays `OPEN`.
- **Video & Media Handling (`PROPOSED` environment check):**
  - Self-hosted compressed MP4 (`H.264` baseline/high for broad compatibility) and optional WebM assets served from local static routes during preview so autoplay muted playback, instant `poster` frame fallback, off-screen video pausing, and WCAG 2.2 AA contrast validation on brightest frames are tested reliably without network CDN unpredictability. Exact bitrate and resolution caps remain `OPEN` (`OD-010`).
- **WebGL / 3D Capability Fallback (`PRD-PERF-005`):**
  - Selective lazy mounting + on-demand rendering on Tier 3 scenes (`EXPERIENCE_SPECIFICATION.md` §8) without global background WebGL canvases.
  - Test environment must explicitly simulate WebGL-unavailable / software-fallback contexts (e.g., browser launch flags or capability guard override in Playwright) to confirm graceful fallback to archival GPU photography and annotated 2D schematics with zero blank boxes or uncaught crashes.
- **Reduced-Motion Verification (`PRD-PERF-001`, `AC-010`):**
  - Test every prototype pass with Playwright's `prefers-reduced-motion: reduce` emulation (`browser_emulate_media`) to confirm tunnel zoom transitions, parallax, scroll-pinning flourishes, and any ambient particle motion suppress cleanly while navigation and narrative remain 100% accessible.
- **Performance Honesty Boundary (`OD-010`):**
  - Per [EXPERIENCE_SPECIFICATION.md](../02-design/EXPERIENCE_SPECIFICATION.md) §8, **60 FPS is a practical evaluation objective for prototyping, never an unmeasured guarantee**. Quantitative `LCP`, `INP`, `CLS`, initial bundle KB limits, video bitrate caps, and 3D polygon/texture budgets remain `OPEN` (`OD-010`, deferred to `04-architecture/TECHNICAL_ARCHITECTURE.md`) and have **not** been tested yet.

---

## 7. Decision Register (`CONFIRMED` / `PROPOSED` / `OPEN`)

> **Formalization Note:** Promoting this document to `APPROVED v1.0` formalizes the environment strategy direction without silently promoting `PROPOSED` (pre-implementation) or `OPEN` (`ENV-014`–`ENV-018`) entries to `CONFIRMED` and without authorizing installation, scaffolding, Git commits, or worktree creation.

| ID | Topic | Decision / Fact | Status | Owner | Source / Link |
| --- | --- | --- | --- | --- | --- |
| `ENV-001` | Workstation OS & Shell | Windows 11 Pro (`10.0.26300`, 64-bit) with PowerShell `5.1.26100.10248` (`31.93 GB` RAM, `12` cores, `RX 6650 XT`) | `CONFIRMED` | Technical Architect | Live OS Audit (§1) |
| `ENV-002` | Installed Node & Git | `node v24.19.0`, `npm 11.17.0`, `npx 11.17.0`, `git 2.53.0.windows.2` (`core.autocrlf=true`) on repo `c:\SILICON` (`main` @ `c9cf25d`) | `CONFIRMED` | Technical Architect | Live CLI Audit (§1) |
| `ENV-003` | Installed Browsers & MCP | Chrome `159.0.8154.59`, Edge `159.0.4402.55`, Playwright MCP, and Context7 MCP verified available; ports `5173`/`5174` free | `CONFIRMED` | Technical Architect | Live Tool Audit (§1) |
| `ENV-004` | Research `.gitignore` Guards | Local screenshot `.gitignore` files active in `research/visual-references/` and `research/design-research/assets/` | `CONFIRMED` | Technical Architect | Repo Inspection (§1) |
| `ENV-005` | Node `24.x` Engine Baseline | Pin Node `24.x` (`>=24.0.0 <25.0.0`) & `.node-version` when scaffolding begins | `PROPOSED` | Design & Technical Advisor | §2.1 |
| `ENV-006` | `npm 11.x` + Lockfile Strategy | Use built-in `npm` with `package-lock.json` & `npm ci` (`pnpm` left unchosen unless future scaling requires it) | `PROPOSED` | Design & Technical Advisor | §2.1 |
| `ENV-007` | Line-Ending Normalization | Add `.editorconfig` + `.gitattributes` when scaffolding begins to avoid Windows `core.autocrlf=true` diff friction | `PROPOSED` | Design & Technical Advisor | §2.1 |
| `ENV-008` | Vite Loopback & Strict Ports | Vite `dev` (`localhost:5173` Primary / `5174` Experiment) and static `preview` (`localhost:4173` Primary / `4174` Experiment), both enforcing `strictPort: true` so occupied ports fail visibly without silent port switching | `PROPOSED` | Design & Technical Advisor | MPI v1.2 §12, §2.2 |
| `ENV-009` | Production Build Gate | Require dedicated npm TypeScript check script (e.g., `npm run typecheck` running locally installed `tsc`) + `vite build` + strict-port `preview` (`4173`/`4174`) + `AC-007` `dist/` inspection before any prototype acceptance report | `PROPOSED` | Design & Technical Advisor | §2.4, §5 Step 5 |
| `ENV-010` | Sibling `git worktree` Isolation | Run Experiment workspace in sibling folder (`c:\SILICON-experiment`, branch `exp/*`) separate from Primary (`c:\SILICON`) | `PROPOSED` | Design & Technical Advisor | §3.1, `PRD-TECH-003` |
| `ENV-011` | Root Config & `.gitignore` Blueprint | Add root `.gitignore`, `.editorconfig`, `.gitattributes`, and public `.env.example` (if needed) upon scaffold authorization | `PROPOSED` | Design & Technical Advisor | §4.2, §4.3 |
| `ENV-012` | Zero Client Secrets Policy | Client-only runtime (`PRD` §17); prohibit secrets in `VITE_*` vars and maintain host-only MCP credentials | `PROPOSED` | Design & Technical Advisor | §4.1, §4.2 |
| `ENV-013` | Browser Validation Baseline | Playwright MCP (Primary `1920 × 1080` + Secondary `1440 × 900` / `1366 × 768` / `768 × 1024` / `375 × 812` checks, console/network, keyboard, `reduced-motion`, WCAG 2.2 AA contrast) + Chrome/Edge review | `PROPOSED` | Design & Technical Advisor | §5 Step 4, §6 |
| `ENV-014` | Git Worktree Baseline Prerequisite | No baseline commit, push, stash, discard, or worktree creation is authorized while `main` holds uncommitted `documentation/` & `README.md`; defer `git worktree` creation until a safe, authorized baseline exists without inventing an alternative workspace mechanism | `OPEN` | User / Technical Advisor | §3.1 |
| `ENV-015` | Non-Chromium Browser Testing | Strategy for testing Firefox & macOS/iOS Safari (WebKit) beyond local Windows Chrome/Edge & Playwright Chromium | `OPEN` | Design & Technical Advisor | §2.3, §6 |
| `ENV-016` | Exact Prototype 00 / 01 Scope & Deps | Prototype feature boundaries (`OD-008`), native scroll vs Lenis (`OD-009`), and dependency approval before first `npm install` | `OPEN` | Creative Director + Advisor | `PRD` §12, `OD-008`, `OD-009` |
| `ENV-017` | Quantitative Perf & Fallback Specs | Concrete `LCP`/`INP`/`CLS`/bundle/video/3D thresholds and exact low-WebGL fallback design (`OD-010`, deferred to `TECHNICAL_ARCHITECTURE.md`) | `OPEN` | Design & Technical Advisor | `OD-010`, `PRD-PERF-004/005` |
| `ENV-018` | Historical Media Provenance Prerequisite | Create `03-editorial/HISTORICAL_SOURCE_POLICY.md` before curating permanent archival GPU imagery, footage, or 3D meshes (`OD-011`) | `OPEN` | Creative Director + Advisor | MPI v1.2 §13, `OD-011` |
