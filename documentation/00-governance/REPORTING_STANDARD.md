# Reporting Standard

- **Status:** APPROVED
- **Version:** 1.0
- **Source:** Derived from `MASTER_PROJECT_INSTRUCTION.md` v1.1 (Section 10 Rules 2 & 10, Section 11), refined in Tasks 04–04.3
- **Authority:** Approved for operational adoption under delegated technical authority of Design & Technical Advisor
- **Phase:** Foundation, Documentation Integration, and Product Understanding

---

## 1. Standardized Report Flow

All task reports delivered to the Creative Director must follow one standard structure:

**`CHANGES` -> `IMPACT` -> `RECOMMENDATION`**

Use clear top-level sections:

```markdown
### CHANGES
### IMPACT
### RECOMMENDATION
```

### Standard Implementation / Modification Tasks

- **`### CHANGES`**: Report exact files/folders created or modified, resolved inconsistencies or implemented steps, and all verification commands/checks actually run.
- **`### IMPACT`**: Explain how the work affects project governance, architecture, quality, remaining limitations, and any unresolved issues.
- **`### RECOMMENDATION`**: Provide prioritized, phase-appropriate next steps and highlight any decisions still requiring Creative Director review or approval.

---

## 2. Read-Only Task Reporting Rules

For strictly read-only tasks (such as audits, documentation reviews, consistency checks, or asset discovery):

- **`### CHANGES`**: Describes what was inspected, reviewed, discovered, and verified — and explicitly confirms that no repository files or original external files were modified.
- **`### IMPACT`**: Describes verified findings (grouped by severity where relevant: `CRITICAL`, `HIGH`, `MEDIUM`, `LOW`) and their implications for the project.
- **`### RECOMMENDATION`**: Describes the next useful action and lists decisions awaiting Creative Director clarification or approval.

---

## 3. Language & Style Requirements

- Write reports in **concise, understandable Indonesian**.
- Avoid unnecessary technical jargon; prioritize clarity for Creative Director decision-making.
- Preserve exact official status labels (`APPROVED`, `PROPOSED`, `UNDER REVIEW`, `DEPRECATED`), completion states (`Completed`, `Incomplete`, `Failed`, `Untested`), and file/symbol identifiers accurately where needed.

---

## 4. Verification Honesty & Evidence Separation

Every report must enforce strict factual accuracy:

1. **Four Completion States:** Clearly distinguish what is:
   - **Completed** (*Selesai*)
   - **Incomplete** (*Belum selesai*)
   - **Failed** (*Gagal*)
   - **Untested** (*Belum diuji*)
2. **Verified Findings vs Assumptions:** Explicitly separate **verified findings** (directly observed in files read or tool/command output) from **assumptions**, inferences, or unverified points.
3. **No False Claims:** Never claim success for any check, test, build, link validation, or review that was not actually executed and observed after the final edit.

---

## 5. Visual Evidence Policy & Approval Gates

- Do **not** include routine screenshots in task reports unless explicitly requested by the Creative Director.
- After delivering the final report at any review or phase gate, **stop and wait** for the Creative Director's approval or next instruction before taking further action.
