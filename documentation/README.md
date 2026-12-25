# SILICON Documentation Index

- **Status:** APPROVED
- **Version:** 1.9
- **Source:** Synchronized with `MASTER_PROJECT_INSTRUCTION.md` v1.2, `AGENT_GOVERNANCE_AND_WORKFLOW.md` v1.2 (Task 11.2), approved governance (`00-governance/`), approved Layer 2 (`01-product/` v1.0), formalized Layer 4 (`02-design/` & `03-editorial/` v1.0, Task 09), formalized Layer 5 (`04-architecture/ENVIRONMENT_STRATEGY.md` `APPROVED v1.2` & `04-architecture/TECHNICAL_ARCHITECTURE.md` `APPROVED v1.0`), Task 07 non-normative research (`research/design-research/`), and placement of `03-editorial/HISTORICAL_SOURCE_POLICY.md` (`PLANNED — NOT YET CREATED`)
- **Phase:** Foundation & Layer 5 Architecture Approved — Pre-Prototype & Pre-Research Readiness

## Revision History

- **v1.4:** Reconciled index and registry with `MASTER_PROJECT_INSTRUCTION.md` v1.2 and formalized Layer 4 (`APPROVED v1.0`, Task 09).
- **v1.5:** Synchronized registry version for `AGENT_GOVERNANCE_AND_WORKFLOW.md` (`1.0 -> 1.1`) and removed obsolete legacy-placeholder Registry Note after Task 09.1–09.2 completion.
- **v1.6:** Registered `04-architecture/ENVIRONMENT_STRATEGY.md` (`PROPOSED v0.1`, Task 10).
- **v1.7:** Registered `04-architecture/TECHNICAL_ARCHITECTURE.md` (`PROPOSED v0.1`, Task 11).
- **v1.8:** Promoted Layer 5 (`04-architecture/ENVIRONMENT_STRATEGY.md` and `04-architecture/TECHNICAL_ARCHITECTURE.md`) to `APPROVED v1.0` and synchronized `AGENT_GOVERNANCE_AND_WORKFLOW.md` to `v1.2` (Task 11.2).
- **v1.9:** Updated `04-architecture/ENVIRONMENT_STRATEGY.md` to `v1.2` reflecting post-Task 45 consolidation (`c:\SILICON` sole active workspace, `c:\SILICON-experiment` preserved read-only).

---

## 1. Purpose & Governance Overview

This folder is the **Single Source of Truth** for SILICON (`"Products are milestones. Technology is the story."`). It enforces clear boundaries between:

- **Creative Director / Product Owner (User):** Final authority over product identity, visual/art direction, narrative, editorial content, UX/interactions, and final product acceptance.
- **Design & Technical Advisor (ChatGPT):** Delegated owner of technical architecture, documentation hierarchy, governance/workflow, model routing recommendations, experimentation strategy, library selection, and technical quality standards.

Detailed governance rules, workflow gates, and delegated vs creative boundaries are documented in [AGENT_GOVERNANCE_AND_WORKFLOW.md](./00-governance/AGENT_GOVERNANCE_AND_WORKFLOW.md).

---

## 2. Official Document Status Labels & Maintenance

Only these **four official status labels** are valid across SILICON documentation:

| Label | Definition |
| --- | --- |
| `APPROVED` | Officially accepted by the competent authority; binding and must not be silently modified. |
| `PROPOSED` | Initial or refined draft awaiting review and explicit approval. |
| `UNDER REVIEW` | Currently undergoing evaluation or requested revision prior to approval. |
| `DEPRECATED` | Superseded and kept solely for historical traceability. |

**Important Rule:** An existing `PROPOSED` document does **not** automatically become `APPROVED` merely because it was created, reviewed, or referenced.

### Summary Maintenance Procedure

- **Revisions:** Never alter an `APPROVED` document silently. Submit proposed edits in a review or `UNDER REVIEW` revision and wait for explicit approval. Layer 1 ([MASTER_PROJECT_INSTRUCTION.md](./00-governance/MASTER_PROJECT_INSTRUCTION.md)) must remain unchanged unless explicitly revised by the Creative Director.
- **Versioning:** Use `0.x` while `PROPOSED` or `UNDER REVIEW`; set `1.0` upon initial `APPROVED` sign-off; increment `1.x` for minor approved updates and `2.0` for major revisions.
- **Transitions:** Follow `PROPOSED` -> `UNDER REVIEW` -> `APPROVED` -> `DEPRECATED` under [AGENT_GOVERNANCE_AND_WORKFLOW.md](./00-governance/AGENT_GOVERNANCE_AND_WORKFLOW.md).
- **Index Sync:** Always update this `documentation/README.md` registry whenever files are created, versioned, renamed, or change status.

---

## 3. Approved Six-Layer Documentation Hierarchy

Documents are organized into six responsibility layers synchronized with [00-governance/MASTER_PROJECT_INSTRUCTION.md](./00-governance/MASTER_PROJECT_INSTRUCTION.md) v1.2:

1. **Master Authority**
   - [00-governance/MASTER_PROJECT_INSTRUCTION.md](./00-governance/MASTER_PROJECT_INSTRUCTION.md)
2. **Product Authority**
   - [01-product/MASTER_PROJECT_CONTEXT.md](./01-product/MASTER_PROJECT_CONTEXT.md)
   - [01-product/PRD.md](./01-product/PRD.md)
   - [01-product/PRODUCT_PHILOSOPHY.md](./01-product/PRODUCT_PHILOSOPHY.md)
3. **Governance**
   - [00-governance/AGENT_GOVERNANCE_AND_WORKFLOW.md](./00-governance/AGENT_GOVERNANCE_AND_WORKFLOW.md)
   - [00-governance/ANTI_SLOP_RULES.md](./00-governance/ANTI_SLOP_RULES.md)
   - [00-governance/MODEL_ALLOCATION_AND_ROUTING.md](./00-governance/MODEL_ALLOCATION_AND_ROUTING.md)
   - [00-governance/REPORTING_STANDARD.md](./00-governance/REPORTING_STANDARD.md)
4. **Design and Editorial**
   - **Layer 4A — Design & Experience:**
     - [02-design/DESIGN_SYSTEM.md](./02-design/DESIGN_SYSTEM.md)
     - [02-design/EXPERIENCE_SPECIFICATION.md](./02-design/EXPERIENCE_SPECIFICATION.md)
   - **Layer 4B — Editorial & Narrative:**
     - [03-editorial/EDITORIAL_FRAMEWORK.md](./03-editorial/EDITORIAL_FRAMEWORK.md)
     - [03-editorial/CHAPTER_CONTENT_FRAMEWORK.md](./03-editorial/CHAPTER_CONTENT_FRAMEWORK.md)
     - `03-editorial/HISTORICAL_SOURCE_POLICY.md` *(PLANNED — NOT YET CREATED; required prerequisite prior to historical research & asset curation)*
5. **Technical Architecture**
   - [04-architecture/TECHNICAL_ARCHITECTURE.md](./04-architecture/TECHNICAL_ARCHITECTURE.md) *(APPROVED v1.0)*
   - [04-architecture/ENVIRONMENT_STRATEGY.md](./04-architecture/ENVIRONMENT_STRATEGY.md) *(APPROVED v1.2)*
6. **Validation**
   - `05-validation/PRODUCT_UNDERSTANDING_TEST.md`

### Authority, Operational Organization & Status Distinction

Distinguish clearly between **Document Authority** (binding decision power), **Operational Organization** (this approved six-layer grouping), and **Document Status** (`APPROVED`, `PROPOSED`, `UNDER REVIEW`, `DEPRECATED`):

1. [00-governance/MASTER_PROJECT_INSTRUCTION.md](./00-governance/MASTER_PROJECT_INSTRUCTION.md) v1.2 remains the **approved overarching authority** across all phases.
2. This six-layer hierarchy is the **approved operational organization** synchronized across Layer 1 and this index.
3. **Layer 4 Position & Bounded Authority:** Layer 4 (`02-design/*` and `03-editorial/*`, now `APPROVED` v1.0) translates Layer 1 Master Authority and Layer 2 Product Authority into the approved design, experience, editorial, and narrative foundations; it remains subordinate to Layers 1–2 and preserves all `Prototype Direction`, `Provisional Concept`, `Open Decision`, and `Research Required` classifications until validated or resolved.
4. Supporting documents in Layers 2–6 may elaborate on Master Authority without silently contradicting or replacing it; if a conflict affects an actual task, the agent must **stop and report it** rather than independently choosing which document to ignore.
5. **Research Materials:** Files under `documentation/research/` (indexed in [research/README.md](./research/README.md)) sit outside the normative authority hierarchy as **non-normative inputs** for context and inspiration only.

---

## 4. Folder Structure & Document Registry

```text
documentation/
├── README.md
├── 00-governance/
│   ├── MASTER_PROJECT_INSTRUCTION.md
│   ├── AGENT_GOVERNANCE_AND_WORKFLOW.md
│   ├── MODEL_ALLOCATION_AND_ROUTING.md
│   ├── ANTI_SLOP_RULES.md
│   └── REPORTING_STANDARD.md
├── 01-product/
│   ├── MASTER_PROJECT_CONTEXT.md
│   ├── PRODUCT_PHILOSOPHY.md
│   └── PRD.md
├── 02-design/
│   ├── DESIGN_SYSTEM.md
│   └── EXPERIENCE_SPECIFICATION.md
├── 03-editorial/
│   ├── EDITORIAL_FRAMEWORK.md
│   └── CHAPTER_CONTENT_FRAMEWORK.md
├── 04-architecture/
│   ├── TECHNICAL_ARCHITECTURE.md
│   └── ENVIRONMENT_STRATEGY.md
├── 05-validation/
└── research/
    ├── README.md
    ├── design-research/
    │   ├── README.md
    │   ├── MCP_EXPLORATION_LOG.md
    │   ├── REFERENCE_EXPERIENCE_REPORT.md
    │   ├── COMPARATIVE_ANALYSIS.md
    │   ├── SILICON_DESIGN_RECOMMENDATIONS.md
    │   └── assets/
    │       └── .gitignore
    ├── reference-notes/
    │   └── REFERENCE.md
    └── visual-references/
        ├── .gitignore
        ├── sybiosme/
        └── ad-boutique/
```

### Document Registry

| Path | Document Status | Version | Layer | Notes |
| --- | --- | --- | --- | --- |
| [README.md](./README.md) | `APPROVED` | `1.9` | Index | Central documentation index & registry |
| [00-governance/MASTER_PROJECT_INSTRUCTION.md](./00-governance/MASTER_PROJECT_INSTRUCTION.md) | `APPROVED` | `1.2` | Layer 1 | Overarching Creative Director master instruction (reconciled §13) |
| [00-governance/AGENT_GOVERNANCE_AND_WORKFLOW.md](./00-governance/AGENT_GOVERNANCE_AND_WORKFLOW.md) | `APPROVED` | `1.2` | Layer 3 | Authority model, workflow gates, isolation & maintenance |
| [00-governance/MODEL_ALLOCATION_AND_ROUTING.md](./00-governance/MODEL_ALLOCATION_AND_ROUTING.md) | `APPROVED` | `1.0` | Layer 3 | Neon/Hydrogen default & gated specialist escalation |
| [00-governance/ANTI_SLOP_RULES.md](./00-governance/ANTI_SLOP_RULES.md) | `APPROVED` | `1.0` | Layer 3 | Operational expression of approved v1.2 Section 07 |
| [00-governance/REPORTING_STANDARD.md](./00-governance/REPORTING_STANDARD.md) | `APPROVED` | `1.0` | Layer 3 | Indonesian `CHANGES / IMPACT / RECOMMENDATION` rules |
| [research/README.md](./research/README.md) | `PROPOSED` | `0.2` | Non-normative | Visual reference index, local paths & non-redistribution rules |
| [research/reference-notes/REFERENCE.md](./research/reference-notes/REFERENCE.md) | `PROPOSED` | `0.1` | Non-normative | Integrated SYBIOSME & AD.BOUTIQUE notes with relative image links |
| [research/design-research/README.md](./research/design-research/README.md) | `PROPOSED` | `0.1` | Non-normative | Task 07 design research index, confidence legend & local asset notes |
| [research/design-research/MCP_EXPLORATION_LOG.md](./research/design-research/MCP_EXPLORATION_LOG.md) | `PROPOSED` | `0.1` | Non-normative | Phase 1 MCP audit & live Playwright log of 6 reference sites |
| [research/design-research/REFERENCE_EXPERIENCE_REPORT.md](./research/design-research/REFERENCE_EXPERIENCE_REPORT.md) | `PROPOSED` | `0.1` | Non-normative | Per-reference experience breakdown & ADOPT/ADAPT/REJECT rulings |
| [research/design-research/COMPARATIVE_ANALYSIS.md](./research/design-research/COMPARATIVE_ANALYSIS.md) | `PROPOSED` | `0.1` | Non-normative | Cross-reference comparative matrix & UX/motion synthesis |
| [research/design-research/SILICON_DESIGN_RECOMMENDATIONS.md](./research/design-research/SILICON_DESIGN_RECOMMENDATIONS.md) | `PROPOSED` | `0.1` | Non-normative | Phase 5 design recommendations (8 areas) & Phase 6 technical implications |
| [01-product/MASTER_PROJECT_CONTEXT.md](./01-product/MASTER_PROJECT_CONTEXT.md) | `APPROVED` | `1.0` | Layer 2 | Comprehensive product context, chapters & open decisions |
| [01-product/PRODUCT_PHILOSOPHY.md](./01-product/PRODUCT_PHILOSOPHY.md) | `APPROVED` | `1.0` | Layer 2 | Product reasoning, narrative principles & boundaries |
| [01-product/PRD.md](./01-product/PRD.md) | `APPROVED` | `1.0` | Layer 2 | Numbered requirements, maturity tags & testable acceptance criteria |
| [02-design/DESIGN_SYSTEM.md](./02-design/DESIGN_SYSTEM.md) | `APPROVED` | `1.0` | Layer 4A | Approved visual philosophy, provisional color/layout tokens, Prototype 01 typography & WCAG 2.2 AA media standards |
| [02-design/EXPERIENCE_SPECIFICATION.md](./02-design/EXPERIENCE_SPECIFICATION.md) | `APPROVED` | `1.0` | Layer 4A | Approved navigation model, scroll behavior/feel separation, 4-level motion hierarchy, opening direction, 3D & accessibility specs |
| [03-editorial/EDITORIAL_FRAMEWORK.md](./03-editorial/EDITORIAL_FRAMEWORK.md) | `APPROVED` | `1.0` | Layer 4B | Approved editorial philosophy, 7-tier content hierarchy, writing guidelines & 5-tier historical evidence taxonomy |
| [03-editorial/CHAPTER_CONTENT_FRAMEWORK.md](./03-editorial/CHAPTER_CONTENT_FRAMEWORK.md) | `APPROVED` | `1.0` | Layer 4B | Approved five-chapter narrative framework, Ch 03 Tier 1–3 structure & research gates (`OD-011`) |
| `03-editorial/HISTORICAL_SOURCE_POLICY.md` | — | — | Layer 4B | **PLANNED — NOT YET CREATED** *(required before historical research & asset curation: source/spec verification, hardware authenticity, archival provenance, licensing/usage rights, AI imagery restrictions, citations & verified-vs-unresolved claim boundaries)* |
| [04-architecture/TECHNICAL_ARCHITECTURE.md](./04-architecture/TECHNICAL_ARCHITECTURE.md) | `APPROVED` | `1.0` | Layer 5 | Approved stack evaluation, React app & data architecture, GSAP/scroll, selective 3D, media, perf/a11y & fallbacks *(does not authorize installs/coding)* |
| [04-architecture/ENVIRONMENT_STRATEGY.md](./04-architecture/ENVIRONMENT_STRATEGY.md) | `APPROVED` | `1.2` | Layer 5 | Approved environment audit, dev/build separation, consolidated Main workflow (`c:\SILICON`) with read-only historical Experiment (`c:\SILICON-experiment`), security & validation |
| `05-validation/PRODUCT_UNDERSTANDING_TEST.md` | — | — | Layer 6 | Pending Future Task *(Not yet created)* |

> **Registry Note:** Entries marked `—` in `Document Status` represent planned uncreated documents (`PLANNED — NOT YET CREATED`; `—` is not a fifth document status label). `MASTER_PROJECT_INSTRUCTION.md` v1.2 §13, [AGENT_GOVERNANCE_AND_WORKFLOW.md](./00-governance/AGENT_GOVERNANCE_AND_WORKFLOW.md) v1.2 §5, and this registry are synchronized across the active six-layer documentation structure.

---

## 5. Research & References (`research/`)

- **Non-Normative Inputs:** Research materials in [research/README.md](./research/README.md), [research/reference-notes/REFERENCE.md](./research/reference-notes/REFERENCE.md), and Task 07 reports in [research/design-research/README.md](./research/design-research/README.md) are **non-normative inputs** (context and inspiration only), not an authority layer. They do not independently establish approved design decisions; **Creative Director approval** is required before any research inspiration becomes an approved product direction.
- **Local Git-Excluded Screenshots:** Reference screenshots decoded in Task 04 (`documentation/research/visual-references/`) and live captures taken in Task 07 (`documentation/research/design-research/assets/`, 23 PNG files across 6 references) are stored locally only and **excluded from Git tracking** via `documentation/research/visual-references/.gitignore` and `documentation/research/design-research/assets/.gitignore`.
- **Fresh Clone & Missing Assets:** Screenshots excluded from Git via local `.gitignore` rules will **not** automatically exist on a fresh repository clone. Missing local screenshots must **not** be replaced with fabricated or unrelated assets.

---

## 6. Root `README.md` Alignment Status

- Repository root `README.md` (`c:\SILICON\README.md`) was updated in Task 68 to accurately document the completed five-chapter interactive documentary build, verified `package.json` stack, prototype routes (`04ab`, `05a`, `05b`), performance engineering, and centralized asset attribution links ([research/ASSET_ATTRIBUTION_REGISTRY.md](./research/ASSET_ATTRIBUTION_REGISTRY.md)).
- Normative governance and layer documents (`00-governance/`, `01-product/`, `02-design/`, `03-editorial/`, `04-architecture/`) retain their historical approval baselines; `03-editorial/HISTORICAL_SOURCE_POLICY.md` and formal Layer 6 user validation (`05-validation/PRODUCT_UNDERSTANDING_TEST.md`) remain uncreated as standalone normative files outside `documentation/research/`.
