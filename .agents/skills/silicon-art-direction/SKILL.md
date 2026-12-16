---
name: silicon-art-direction
description: >-
  Apply SILICON's Dark Cinematic and Minimal Editorial visual identity, monochrome
  color rules, contextual brand accents, and Prototype 01 typography roles. Use for
  any visual design, palette, typography, or chapter atmosphere task in SILICON.
---

# SILICON Art Direction

## 1. Purpose
Operationalize SILICON's approved creative identity (`"Products are milestones. Technology is the story."`) across visual styling, color usage, typography, and chapter mood so agents never turn the documentary into a SaaS landing page or GPU shopping catalog.

## 2. Scope and Responsibilities
- **Owns:** Visual tone (`Dark Cinematic + Minimal Editorial`), monochrome palette hierarchy, contextual brand accent restraint, Prototype 01 typographic roles, and hybrid chapter atmosphere exploration boundaries.
- **Does NOT own:** Page layout grids and responsive spacing (see `silicon-visual-composition`), animation/scroll timing (`silicon-cinematic-motion`), or the mandatory 5-question rejection gate (`silicon-anti-slop`).

## 3. Operational Instructions
1. **Enforce Visual Identity:** Treat dark monochrome surfaces (`black`, `charcoal`, `gray`, `silver`) as the darkroom backdrop showcasing hardware engineering, silicon dies, and historical context.
2. **Apply Provisional Color Tokens Correctly:** Use the provisional CSS tokens from `DESIGN_SYSTEM.md` §2.2 (`--bg-void`, `--bg-charcoal`, `--surface-elevated`, `--border-hairline`, `--ink-primary`, `--ink-secondary`, `--ink-muted`, `--accent-silver`) without treating exact HEX values as locked final palette approvals.
3. **Lock Down Brand Accents (`PRD-VIS-002`):** Restrict `--accent-nvidia` and `--accent-radeon` strictly to historically relevant lineage markers or callouts (Ch 02–03). Never promote either color into global navigation, glowing halos, buttons, or site-wide themes.
4. **Apply Prototype 01 Typography Trio (`PRD-VIS-003`):**
   - `Space Grotesk`: Primary display titles, monumental era numerals, chapter statements.
   - `Manrope`: Editorial body prose, historical context captions, UI labels.
   - `Oswald`: Condensed technical tags (`TIER 01`–`03`), diagram labels, timeline years, chapter indices (`01`–`05`).
   - Do **not** add or substitute font families without Creative Director approval. Keep exact fluid type scales open for prototype review (`OD-*`).
5. **Handle Chapter Atmospheres & Particle Field Carefully (`OD-007`):** Subtly adapt contrast/surface mood across chapters while preserving global coherence. Treat any per-chapter atmosphere table and *Silicon Particle Field* exploration strictly as `Provisional Concept` / `Prototype Direction`, never as final approved art direction.

## 4. Required Reference Documents
- [MASTER_PROJECT_INSTRUCTION.md](../../../documentation/00-governance/MASTER_PROJECT_INSTRUCTION.md) (§01, §03, §05, §06)
- [PRODUCT_PHILOSOPHY.md](../../../documentation/01-product/PRODUCT_PHILOSOPHY.md)
- [PRD.md](../../../documentation/01-product/PRD.md) (`PRD-VIS-001`–`PRD-VIS-005`, `OD-007`)
- [DESIGN_SYSTEM.md](../../../documentation/02-design/DESIGN_SYSTEM.md) (§1–§3, §6)

## 5. Authority Boundaries
- Creative Director retains final authority over visual identity, palette sign-off, font permanence (`PRD-VIS-003`), chapter atmospheres, and *Silicon Particle Field* inclusion (`OD-007`).
- Never copy external reference visual identities (`SYBIOSME`, `AD.BOUTIQUE`, `Lando Norris`) or embed `documentation/research/` screenshots (`PRD-CONTENT-004`).

## 6. Expected Outputs
- Style tokens, component styling guidance, or visual concepts explicitly preserving `Dark Cinematic + Minimal Editorial` hierarchy, Prototype 01 font roles, and contextual accent boundaries.

## 7. Validation Criteria
- Monochrome foundation dominates every viewport (`--bg-*` / `--ink-*` / `--border-hairline`).
- NVIDIA green / Radeon red appear only where historically attributed to NVIDIA or ATI/AMD lineage.
- Zero extra font families beyond `Space Grotesk`, `Manrope`, `Oswald` (plus system fallback).
- Zero commercial pricing badges, benchmark bar charts, or synthetic AI imagery presented as archival hardware.

## 8. Explicit Limitations
- Exact HEX palette tokens (`DESIGN_SYSTEM.md` §2.2), fluid CSS typography scales (§3), per-chapter atmosphere specs, and *Silicon Particle Field* approval remain open to Creative Director review during Prototype 00/01.
- Does not authorize creating frontend files or installing fonts/dependencies unless the active task explicitly authorizes them.
