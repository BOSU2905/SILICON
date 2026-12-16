# Model Allocation and Routing

- **Status:** APPROVED
- **Version:** 1.0
- **Source:** Derived from `MASTER_PROJECT_INSTRUCTION.md` v1.1 (Section 08 & Final Principle), refined in Tasks 04–04.3
- **Authority:** Approved under delegated technical authority of Design & Technical Advisor (specialist escalation requires Creative Director authorization)
- **Phase:** Foundation, Documentation Integration, and Product Understanding

---

## 1. Core Orchestration Principle

> One Project. One Source of Truth. One Primary Workflow. Specialized Models Only When Needed.

SILICON operates on a single primary workflow (**Gemini 4 Neon + Gemini 4 Hydrogen**). Design & Technical Advisor (ChatGPT) provides model allocation and routing recommendations under delegated technical governance in [AGENT_GOVERNANCE_AND_WORKFLOW.md](./AGENT_GOVERNANCE_AND_WORKFLOW.md), while specialist model escalation remains strictly gated by Creative Director authorization.

---

## 2. Default Orchestrator Workflow

### Gemini 4 Neon — Planner

Planner and primary reasoning coordinator:

- Analyze requirements from the Creative Director, Design & Technical Advisor, and project documentation.
- Plan implementation steps and phase-appropriate deliverables.
- Evaluate architecture, scope boundaries, and technical trade-offs.
- Define clear acceptance criteria prior to execution.
- Review implementation outputs and verification results.
- Identify conflicts, missing specifications, and project risks early.

### Gemini 4 Hydrogen — Executor

Executor and implementation agent:

- Execute approved implementation plans strictly within authorized scope.
- Implement React, TypeScript, CSS Modules, vanilla CSS, and components cleanly (when frontend phases are authorized).
- Integrate approved animation systems without multiple animation controllers targeting the same element or property simultaneously.
- Execute builds, checks, and tests and report observed results accurately.
- Verify completed outputs against the acceptance criteria defined in the plan.

---

## 3. Optional Specialist Models

Specialist models remain **optional** and must never be invoked casually or simultaneously without clear justification:

| Model | Designated Role | Example Scope When Justified |
| --- | --- | --- |
| **Gemini Carbon** | Complex technical investigation | Deep architectural bottlenecks, multi-system contention, or complex engineering diagnostics. |
| **Gemini Argon** | Independent technical evaluation and experiment review | Assessing competing isolated prototypes, performance trade-offs, or experimental interaction approaches. |
| **Claude Opus** | Strategic and creative critique | Independent narrative, editorial, or creative direction critique against anti-slop principles. |
| **Claude Sonnet** | Selective implementation and code review | Targeted second-opinion code review or selective implementation support. |

---

## 4. Mandatory Routing & Escalation Rules

All model routing decisions must comply with these six rules:

1. **Planner Recommendation:** Gemini 4 Neon may recommend escalating a task or sub-problem to a specialist model.
2. **Mandatory Pre-Execution Authorization:** Specialist escalation requires explicit **Creative Director authorization before execution**.
3. **Reason & Expected Benefit:** Before asking for authorization, Neon must clearly explain **why** the default workflow is insufficient and the **expected benefit** of involving the specialist.
4. **Non-Override Rule:** A specialist model **cannot** override approved project decisions, creative direction, or `APPROVED` documents (including [MASTER_PROJECT_INSTRUCTION.md](./MASTER_PROJECT_INSTRUCTION.md)).
5. **Disagreement Transparency:** If a specialist's recommendations conflict with Neon's analysis or existing plan, report the disagreement transparently to the Creative Director rather than silently choosing a new direction.
6. **Read-Only Task Optimization:** Read-only tasks (such as workspace audits, documentation reviews, or reference discovery) do **not** need to follow the full Planner -> Executor -> Planner cycle when unnecessary. Neon may conduct read-only verification and report directly under [REPORTING_STANDARD.md](./REPORTING_STANDARD.md).

---

## 5. Status & Operational Adoption Notice

Per [AGENT_GOVERNANCE_AND_WORKFLOW.md](./AGENT_GOVERNANCE_AND_WORKFLOW.md), this document is **APPROVED v1.0** for operational adoption under delegated technical governance synchronized with [MASTER_PROJECT_INSTRUCTION.md](./MASTER_PROJECT_INSTRUCTION.md) v1.1. Specialist escalation continues to require explicit Creative Director authorization prior to execution.
