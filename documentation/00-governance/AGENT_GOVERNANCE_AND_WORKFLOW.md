# Agent Governance and Workflow

- **Status:** APPROVED
- **Version:** 1.2
- **Source:** Derived from `MASTER_PROJECT_INSTRUCTION.md` v1.2, Tasks 04–04.3 Governance Refinement, Tasks 09.1–09.2 Governance Registry Synchronization & Cleanup, and Task 11.2 Layer 5 Formalization Registry Sync
- **Authority:** Approved under delegated technical governance of Design & Technical Advisor (Creative Director retains final creative authority and product acceptance)
- **Phase:** Foundation & Layer 5 Architecture Approved — Pre-Prototype & Pre-Research Readiness

## Revision History

- **v1.0:** Initial approved Agent Governance and Workflow foundation (Tasks 04–04.3).
- **v1.1:** Controlled governance maintenance (Tasks 09.1–09.2): synchronized Section 5 registry with `MASTER_PROJECT_INSTRUCTION.md` v1.2 and formalized Layer 4 (`APPROVED v1.0`), recorded `03-editorial/HISTORICAL_SOURCE_POLICY.md` as `PLANNED — NOT YET CREATED`, updated stale `v1.1 Section 09` reference in Section 3 to `v1.2 Section 09`, and updated Section 6 Current Project Phase to factual post-Task-09.1 status. All approved governance policies remain unchanged.
- **v1.2:** Registry and phase synchronization following Layer 5 formalization (Task 11.2): registered `04-architecture/TECHNICAL_ARCHITECTURE.md` and `04-architecture/ENVIRONMENT_STRATEGY.md` as `APPROVED v1.0`, removed obsolete Layer 5 `NOT YET CREATED` labels, and updated Section 6 Current Project Phase while preserving `03-editorial/HISTORICAL_SOURCE_POLICY.md` (`PLANNED — NOT YET CREATED`) and Layer 6 (not formally established). All approved governance policies remain unchanged.

---

## 1. Project Authority & Responsibility Model

SILICON separates creative/product ownership from delegated technical direction so engineering decisions move cleanly without ever altering creative intent.

### Creative Director / Product Owner (User)

The user holds **final authority** over:

- Product identity and vision.
- Art direction and visual design.
- Narrative and storytelling.
- Editorial direction and content decisions.
- User experience and interactions.
- Feature approval and experience-affecting technical trade-offs.
- **Final prototype and product acceptance.**

Agents may provide recommendations, constructive critique, and technical concern analysis, but must **never** silently change or replace approved creative decisions. When creative intent or reference guidance is ambiguous, agents must ask for clarification.

### Design & Technical Advisor (ChatGPT)

ChatGPT owns technical direction and is responsible for:

- Technical architecture and engineering decisions.
- Documentation architecture and hierarchy.
- Agent governance and workflow.
- Model allocation and routing recommendations.
- Environment and experimentation strategy.
- Technology and library selection (aligned with approved technical principles).
- Technical quality, performance, accessibility, and security standards.

Technical decisions strictly within this delegated scope do **not** require repeated Creative Director approval, provided they respect [MASTER_PROJECT_INSTRUCTION.md](./MASTER_PROJECT_INSTRUCTION.md), do not alter approved creative decisions, and do not substitute for Creative Director product acceptance.

---

## 2. Mandatory Agent Operating Rules

All agents working on SILICON must follow these 10 rules at all times:

1. **Explicit Authorization:** Only perform work that has been requested or approved (respecting delegated technical scope vs Creative Director approval gates).
2. **Transparent Reporting:** Report what was actually completed and verified. Never claim a test, build, or check passed if it was not executed.
3. **Isolated Experimentation:** Visual and interaction experiments must run in an isolated environment separate from Primary.
4. **No Overengineering:** Do not add unnecessary features, dependencies, abstractions, or complexity.
5. **Creative Authority:** Respect the Creative Director's final authority over product direction and acceptance.
6. **Refinement Before Rebuild:** Prefer targeted improvements when they can achieve the intended result.
7. **Phase Adherence:** Do not implement work outside the currently approved phase.
8. **Git Safety:** Inspect Git status before modifying files. Never discard, overwrite, reset, or delete existing user work. Never commit or push without explicit authorization.
9. **Documentation Consistency:** If documents conflict, identify and report the conflict and request clarification rather than silently resolving it.
10. **Honest Reporting:** Clearly distinguish `Completed`, `Incomplete`, `Failed`, and `Untested` work, and separate verified findings from assumptions.

---

## 3. Visual-First Development Workflow & Approval Gates

SILICON follows **Visual-first Development** coordinated by **Gemini 4 Neon** (Planner) and **Gemini 4 Hydrogen** (Executor) per [MODEL_ALLOCATION_AND_ROUTING.md](./MODEL_ALLOCATION_AND_ROUTING.md):

1. Understand requirements. *(Approval/Clarification gate if creative intent is ambiguous)*
2. Review relevant documentation.
3. Create an implementation plan. *(Read-only audit/review tasks may bypass full Executor handoff when unnecessary)*
4. Validate the proposed direction. *(**Creative Director Gate** for product/visual/UX direction)*
5. Implement an isolated prototype in **Experiment**. *(Only after explicit task authorization & acceptance criteria)*
6. Test the experience.
7. Review visual and technical quality (including anti-slop gate in [ANTI_SLOP_RULES.md](./ANTI_SLOP_RULES.md)).
8. Refine based on feedback.
9. Request **Creative Director approval** *(Mandatory **Final Acceptance Gate**)*.
10. Integrate approved work into **Primary**. *(Only after explicit Step 9 acceptance)*

### Decision Boundary Discipline

Agents must always distinguish three decision categories:

- **Delegated Technical Decisions:** Engineering architecture, clean implementation, accessibility/performance/security compliance, and documentation organization owned by the Design & Technical Advisor within approved creative boundaries.
- **Creative / Product Decisions:** Visual identity, typography, motion feel, layout composition, narrative/historical claims, UX interactions, and scope — always requiring **Creative Director approval**.
- **Final Product Acceptance:** Always belongs exclusively to the **Creative Director / Product Owner**.

### Technical Dependency Authorization

1. Purely technical dependencies that do not materially change the approved product experience may be recommended and authorized by the Design & Technical Advisor.
2. Dependencies that materially affect visual design, motion, 3D presentation, user interaction, or product experience require **Creative Director approval**.
3. Every new dependency must have a clear technical justification.
4. Agents must **not** install dependencies during the Foundation phase unless explicitly authorized.
5. No dependency may be added merely because it is popular or convenient.
6. Existing approved technical decisions (including `MASTER_PROJECT_INSTRUCTION.md` v1.2 Section 09) must remain respected.

During the current **Foundation** phase, no frontend implementation is authorized. Exploratory prototypes (`Prototype 00` and `Prototype 01`) each require explicit task authorization and defined acceptance criteria.

---

## 4. Isolated Visual Experimentation Protocol

SILICON enforces strict separation between approved baseline work and visual/interaction experiments:

- **Primary:**
  - The single source of truth for the project.
  - Contains only work approved by the Creative Director.
- **Experiment:**
  - Uses a separate working directory and separate development process.
  - Used strictly for unapproved visual and interaction prototypes or comparative experiments.
  - **Never** automatically merged into Primary; promotion requires Step 9 Creative Director acceptance.

Technical implementation details for directory/branch layout, scripts, and development ports (such as the proposed example ports `localhost:5173` for Primary and `localhost:5174` for Experiment in [MASTER_PROJECT_INSTRUCTION.md](./MASTER_PROJECT_INSTRUCTION.md)) will be expanded in `04-architecture/ENVIRONMENT_STRATEGY.md` during a later authorized task. Do not create localhost environment configurations or start dev servers until authorized.

---

## 5. Documentation Authority Hierarchy & Maintenance

### Approved 6-Layer Documentation Hierarchy

SILICON documents are organized into six responsibility layers synchronized with [MASTER_PROJECT_INSTRUCTION.md](./MASTER_PROJECT_INSTRUCTION.md) v1.2:

1. **Master Authority**
   - [MASTER_PROJECT_INSTRUCTION.md](./MASTER_PROJECT_INSTRUCTION.md) *(APPROVED v1.2)*
2. **Product Authority**
   - [../01-product/MASTER_PROJECT_CONTEXT.md](../01-product/MASTER_PROJECT_CONTEXT.md) *(APPROVED v1.0)*
   - [../01-product/PRD.md](../01-product/PRD.md) *(APPROVED v1.0)*
   - [../01-product/PRODUCT_PHILOSOPHY.md](../01-product/PRODUCT_PHILOSOPHY.md) *(APPROVED v1.0)*
3. **Governance**
   - [AGENT_GOVERNANCE_AND_WORKFLOW.md](./AGENT_GOVERNANCE_AND_WORKFLOW.md)
   - [ANTI_SLOP_RULES.md](./ANTI_SLOP_RULES.md)
   - [MODEL_ALLOCATION_AND_ROUTING.md](./MODEL_ALLOCATION_AND_ROUTING.md)
   - [REPORTING_STANDARD.md](./REPORTING_STANDARD.md)
4. **Design and Editorial**
   - **Layer 4A — Design & Experience:**
     - [../02-design/DESIGN_SYSTEM.md](../02-design/DESIGN_SYSTEM.md) *(APPROVED v1.0)*
     - [../02-design/EXPERIENCE_SPECIFICATION.md](../02-design/EXPERIENCE_SPECIFICATION.md) *(APPROVED v1.0)*
   - **Layer 4B — Editorial & Narrative:**
     - [../03-editorial/EDITORIAL_FRAMEWORK.md](../03-editorial/EDITORIAL_FRAMEWORK.md) *(APPROVED v1.0)*
     - [../03-editorial/CHAPTER_CONTENT_FRAMEWORK.md](../03-editorial/CHAPTER_CONTENT_FRAMEWORK.md) *(APPROVED v1.0)*
     - `03-editorial/HISTORICAL_SOURCE_POLICY.md` *(PLANNED — NOT YET CREATED)*
5. **Technical Architecture**
   - [../04-architecture/TECHNICAL_ARCHITECTURE.md](../04-architecture/TECHNICAL_ARCHITECTURE.md) *(APPROVED v1.0)*
   - [../04-architecture/ENVIRONMENT_STRATEGY.md](../04-architecture/ENVIRONMENT_STRATEGY.md) *(APPROVED v1.0)*
6. **Validation**
   - `05-validation/PRODUCT_UNDERSTANDING_TEST.md` *(NOT YET CREATED)*

#### Hierarchy Rules & Authority Distinction

- **Distinguish Three Concepts:**
  - **Document Authority:** Binding decision authority across the project.
  - **Operational Organization:** How documents are grouped by responsibility layer in this six-layer structure.
  - **Document Status:** Formal approval state (`APPROVED`, `PROPOSED`, `UNDER REVIEW`, `DEPRECATED`), which independently governs whether a document is binding.
- **Alignment with Master Authority:**
  1. [MASTER_PROJECT_INSTRUCTION.md](./MASTER_PROJECT_INSTRUCTION.md) v1.2 remains the **approved overarching authority** across all phases.
  2. The six-layer hierarchy above is the **approved operational organization** synchronized across Layer 1 and Layer 3 governance documents.
  3. Supporting documents in Layers 2–6 may elaborate on Master Authority requirements but must **never** silently contradict or replace `APPROVED` decisions.
  4. If a conflict affects an actual task, the agent must **stop and report it** rather than independently deciding which document to ignore.
- **Authority Boundaries:** Responsibility layers never grant permission to overwrite approved decisions.
- **Non-Normative Research Input:** Research materials under `documentation/research/` (indexed in [../research/README.md](../research/README.md)) sit outside the normative authority hierarchy as **non-normative inputs** (context and inspiration only).

### Official Document Status Labels

Only these four official status labels are valid across SILICON documentation:

- `APPROVED` — Formally accepted by the competent authority; binding and must never be silently modified.
- `PROPOSED` — Initial or refined draft awaiting review and explicit approval.
- `UNDER REVIEW` — Currently undergoing evaluation or requested revision prior to sign-off.
- `DEPRECATED` — Superseded by a newer approved specification; retained for historical record only.

**Non-Automatic Approval Rule:** An existing `PROPOSED` document does **not** automatically become `APPROVED` merely because it has been created, reviewed, refined, or referenced by another document.

### Revision, Versioning & Maintenance Procedure

1. **Document Revisions:**
   - Never edit an `APPROVED` document silently.
   - To revise an `APPROVED` document, report the proposed change or conflict first, prepare a revision marked `UNDER REVIEW` (or separate change proposal), and apply changes only after explicit approval from the competent authority.
   - If a lower-layer document conflicts with Layer 1 ([MASTER_PROJECT_INSTRUCTION.md](./MASTER_PROJECT_INSTRUCTION.md)), halt, report the conflict, and request clarification.
2. **Version Updates:**
   - Use `0.x` (`0.1`, `0.2`, ...) while a document is `PROPOSED` or `UNDER REVIEW`.
   - Assign `1.0` upon initial `APPROVED` sign-off.
   - Increment minor versions (`1.1`, `1.2`) for approved clarifications/additions and major versions (`2.0`) for approved structural or authority changes.
3. **Status Transitions:**
   - Standard lifecycle: `PROPOSED` -> `UNDER REVIEW` -> `APPROVED` -> `DEPRECATED`.
   - Creative Director final approval is required to promote Master, Product, Design, Editorial, and Validation documents (or standalone Governance sign-off affecting project controls); technical architecture documents require alignment with Design & Technical Advisor scope plus non-interference with creative approvals.
   - When an approved successor replaces an older document, mark the older document `DEPRECATED` and link to its replacement.
4. **Documentation Index Updates:**
   - Whenever any documentation file is created, renamed, updated in version, or transitions status, update [../README.md](../README.md) in the same authorized task so the registry stays accurate.

---

## 6. Current Project Phase

**Active Phase:** `FOUNDATION & LAYER 5 ARCHITECTURE APPROVED — PRE-PROTOTYPE & PRE-RESEARCH READINESS` *(Prototype development, frontend implementation, dependency installation, code scaffolding, and Git commits have not started and remain unauthorized)*

### Factual Documentation & Layer Status

- **Layer 1 — Master Authority & Layer 3 — Governance:** `APPROVED` ([MASTER_PROJECT_INSTRUCTION.md](./MASTER_PROJECT_INSTRUCTION.md) v1.2 and `00-governance/` documents).
- **Layer 2 — Product Authority:** `APPROVED v1.0` ([../01-product/MASTER_PROJECT_CONTEXT.md](../01-product/MASTER_PROJECT_CONTEXT.md), [../01-product/PRODUCT_PHILOSOPHY.md](../01-product/PRODUCT_PHILOSOPHY.md), [../01-product/PRD.md](../01-product/PRD.md)).
- **Layer 4A — Design & Experience:** `APPROVED v1.0` ([../02-design/DESIGN_SYSTEM.md](../02-design/DESIGN_SYSTEM.md), [../02-design/EXPERIENCE_SPECIFICATION.md](../02-design/EXPERIENCE_SPECIFICATION.md)).
- **Layer 4B — Editorial & Narrative:** `APPROVED v1.0` ([../03-editorial/EDITORIAL_FRAMEWORK.md](../03-editorial/EDITORIAL_FRAMEWORK.md), [../03-editorial/CHAPTER_CONTENT_FRAMEWORK.md](../03-editorial/CHAPTER_CONTENT_FRAMEWORK.md)); `03-editorial/HISTORICAL_SOURCE_POLICY.md` remains `PLANNED — NOT YET CREATED`.
- **Layer 5 — Technical Architecture:** `APPROVED v1.0` ([../04-architecture/ENVIRONMENT_STRATEGY.md](../04-architecture/ENVIRONMENT_STRATEGY.md), [../04-architecture/TECHNICAL_ARCHITECTURE.md](../04-architecture/TECHNICAL_ARCHITECTURE.md)) — formal approval does not authorize package installation or implementation.
- **Layer 6 — Validation:** Not formally established (`05-validation/PRODUCT_UNDERSTANDING_TEST.md` not yet created; Task 05 Product Understanding Test was completed as a review report).
- **Research Materials (`research/`):** Non-normative inputs (`PROPOSED`); not an authority layer.

### Completed Governance & Documentation Milestones

- **Tasks 01–04.3:** Workspace audit, documentation foundation, visual reference integration ([../research/README.md](../research/README.md)), governance approval, `MASTER_PROJECT_INSTRUCTION.md` v1.1 synchronization, and root `README.md` alignment.
- **Task 05:** SILICON Product Understanding Test completed (`PASSED WITH CONDITIONS`).
- **Tasks 06–06.2:** Layer 2 Product Authority documents drafted and refined.
- **Tasks 07–07.1:** Layer 2 formalized (`APPROVED v1.0`); non-normative interactive design research (`research/design-research/`, `PROPOSED`) completed and refined.
- **Tasks 08–08.1.1:** Layer 4A and Layer 4B foundation documents drafted and refined.
- **Task 09:** Governance reconciliation (`MASTER_PROJECT_INSTRUCTION.md` v1.2, [../README.md](../README.md), root `README.md`) and Layer 4 formalization (`APPROVED v1.0`).
- **Tasks 09.1–09.2:** Governance registry synchronization and final governance cleanup completed.
- **Tasks 10–10.1:** Layer 5 `04-architecture/ENVIRONMENT_STRATEGY.md` drafted and precision-refined.
- **Tasks 11–11.1:** Layer 5 `04-architecture/TECHNICAL_ARCHITECTURE.md` drafted and audited for cross-document ID & classification consistency.
- **Task 11.2:** Layer 5 formalized (`APPROVED v1.0`) and governance/index registries synchronized.

### Unstarted / Unauthorized Work

- `03-editorial/HISTORICAL_SOURCE_POLICY.md` (`PLANNED — NOT YET CREATED`).
- Layer 6 formal validation document (`05-validation/PRODUCT_UNDERSTANDING_TEST.md`) — not formally established.
- Prototype development, frontend implementation, dependency installation, `package.json` scaffolding, historical/asset curation, and Git commit/push — not started and unauthorized until explicitly approved.
