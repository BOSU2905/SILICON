# SILICON — Interactive Design Research & Experience Analysis

- **Status:** PROPOSED
- **Version:** 0.1
- **Layer:** Non-Normative Research Input (`research/design-research/`)
- **Source:** Task 07 — Live Playwright MCP exploration of six reference websites and Context7 MCP verification
- **Phase:** Foundation, Documentation Integration, and Product Understanding

> **NON-NORMATIVE RESEARCH NOTICE:**
> Seluruh dokumen di direktori `documentation/research/design-research/` bersifat **non-normatif** (*research input*, bukan spesifikasi yang mengikat). Dokumen ini **tidak** mengubah atau menggantikan Layer 1 ([MASTER_PROJECT_INSTRUCTION.md](../../00-governance/MASTER_PROJECT_INSTRUCTION.md) v1.1), Layer 2 (`01-product/*` v1.0 `APPROVED`), maupun Layer 3 (`00-governance/*`). Setiap adopsi prinsip visual, UX, atau interaksi tetap memerlukan validasi prototipe dan persetujuan **Creative Director**, sedangkan keputusan arsitektur dan *tooling* teknis berada di bawah tinjauan **Design & Technical Advisor (ChatGPT)**.

---

## 1. Document Registry (`research/design-research/`)

| File | Purpose | Status | Version |
| --- | --- | --- | --- |
| [README.md](./README.md) | Index, non-normative governance boundary, evidence legend, and asset handling notes | `PROPOSED` | `0.1` |
| [MCP_EXPLORATION_LOG.md](./MCP_EXPLORATION_LOG.md) | Phase 1 MCP environment audit (Playwright & Context7) + chronological live browser log for all six references | `PROPOSED` | `0.1` |
| [REFERENCE_EXPERIENCE_REPORT.md](./REFERENCE_EXPERIENCE_REPORT.md) | Phase 2 (A–G experience anatomy) and Phase 3 (strengths, weaknesses, insights, `ADOPT` / `ADAPT` / `REJECT`) per reference | `PROPOSED` | `0.1` |
| [COMPARATIVE_ANALYSIS.md](./COMPARATIVE_ANALYSIS.md) | Phase 4 cross-reference comparative matrix and pattern synthesis | `PROPOSED` | `0.1` |
| [SILICON_DESIGN_RECOMMENDATIONS.md](./SILICON_DESIGN_RECOMMENDATIONS.md) | Phase 5 recommendations across 8 SILICON UX/UI domains + Phase 6 delegated technical stack assessment | `PROPOSED` | `0.1` |

Sibling prior research remains indexed at [research/README.md](../README.md) (`PROPOSED` `0.2`), containing [REFERENCE.md](../reference-notes/REFERENCE.md) (`PROPOSED` `0.1`). Note that live exploration showed `https://www.sybiosme.com/en` has evolved visually since those earlier static screenshots (`sybiosme-01-theme-interaction.png` / `sybiosme-02-horizontal-timeline.png`); both historical notes and Dec 2026 live browser observations are preserved honestly without overwriting prior records.

---

## 2. Observation Confidence Legend

Every observation in this folder explicitly distinguishes verification certainty:

- **`Directly observed`:** Verified directly via Playwright live browser viewport rendering, computed styles/DOM inspection, accessible tree snapshots, console logs, or local captured screenshots.
- **`Partially observed`:** Observed up to a reached interactive stage or scrolled viewport offset, while deeper secondary routes/menus or uncompleted guided gates were not exhausted.
- **`Inferred`:** Architectural or behavioral interpretation derived from DOM classes, script chunks, computed layouts, or frame transitions rather than reading private source code.
- **`Not tested`:** Interaction or viewport variant (e.g., audio playback output on hardware speakers, mobile `390x844` responsiveness, downstream subpages) not exercised in this exploration pass.
- **`Inaccessible`:** Resource or endpoint blocked, unreached, or gated (e.g., Vimeo oEmbed connection refused on `lusion.co` in this network environment; WebAudio `AudioContext` suspended pre-gesture).

---

## 3. Local Reference Screenshots & Fresh-Clone Policy

- Third-party screenshots captured during Task 07 live Playwright exploration live in `./assets/` (`23` PNG captures across all six references).
- All raster images under `./assets/` (`*.png`, `*.jpg`, `*.jpeg`, `*.webp`, `*.gif`) are excluded from Git tracking via [assets/.gitignore](./assets/.gitignore) as internal design-research captures only and **must never be committed, published, or redistributed** as SILICON-owned assets.
- **Fresh-Clone Note:** Because `./assets/` binaries are intentionally gitignored, relative screenshot paths cited inside [MCP_EXPLORATION_LOG.md](./MCP_EXPLORATION_LOG.md) only resolve on workspaces where local captures exist or are re-captured cleanly. Missing captures must never be substituted with fabricated or unrelated images.
