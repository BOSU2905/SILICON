---
name: silicon-anti-slop
description: >-
  Run the mandatory Anti AI-Slop checkpoint and stop-on-failure quality gate before
  and after planning any SILICON visual prototype, UI layout, 3D concept, or motion
  treatment. Always trigger for visual prototype plans and creative reviews.
---

# SILICON Anti AI-Slop Gate

## 1. Purpose
Enforce SILICON's binding Anti AI-Slop criteria so every visual element, interaction, and animation serves documentary storytelling or engineering clarity instead of generic AI web clichés.

## 2. Scope and Responsibilities
- **Owns:** Pre-implementation 5-question checkpoint verification, prohibited-pattern screening, borderline Creative Director escalation, and mandatory stop-on-failure enforcement.
- **Does NOT own:** Designing replacement art direction (`silicon-art-direction`), spatial layout (`silicon-visual-composition`), or technical architecture (`silicon-react-architecture`).

## 3. Operational Instructions
1. **Screen Against Explicitly Prohibited Patterns (`ANTI_SLOP_RULES.md` §3):**
   - Generic AI website aesthetics, unnecessary gradients, glowing orbs, excessive RGB effects.
   - Fake futuristic HUD interfaces, meaningless decorative 3D objects, excessive/repetitive fade-up animations.
   - Generic SaaS landing page layouts or uniform SaaS card grids lacking narrative purpose.
   - Fabricated technical specs, mislabeled/fake historical images, AI imagery posed as archival evidence, or decorative interactions giving zero insight.
   - Decorative drifting particles (*"AI rain"*) lacking narrative justification (`OD-007`).
2. **Record the 5-Question Checkpoint Before Visual Implementation (`ANTI_SLOP_RULES.md` §6):**
   In every visual prototype plan, briefly state the design decision, its narrative/usability purpose, and explicit answers to all five questions:
   1. Does it support the narrative?
   2. Does it improve the experience?
   3. Does it strengthen visual hierarchy?
   4. Is the technical complexity justified?
   5. Does it preserve SILICON's identity?
3. **Apply Escalation & Stop Rules:**
   - **Borderline cases:** Present the concern and a concrete recommendation to the Creative Director rather than silently lowering quality standards.
   - **Failed evaluation:** **STOP immediately** and report under governance rules before coding or proceeding (`AC-002`).

## 4. Required Reference Documents
- [ANTI_SLOP_RULES.md](../../../documentation/00-governance/ANTI_SLOP_RULES.md) (binding checkpoint & prohibitions)
- [MASTER_PROJECT_INSTRUCTION.md](../../../documentation/00-governance/MASTER_PROJECT_INSTRUCTION.md) (§03, §06, §07)
- [DESIGN_SYSTEM.md](../../../documentation/02-design/DESIGN_SYSTEM.md) (§1, §5)
- [EXPERIENCE_SPECIFICATION.md](../../../documentation/02-design/EXPERIENCE_SPECIFICATION.md) (§3, §5)

## 5. Authority Boundaries
- Agents must never silently weaken, reinterpret, or bypass Anti AI-Slop criteria.
- Only the Creative Director can approve borderline visual treatments or grant exemptions.

## 6. Expected Outputs
- A concise written 5-question Anti AI-Slop evaluation inside every visual prototype plan (`AC-002`), plus pass/borderline/fail findings during post-build review.

## 7. Validation Criteria
- Implementation plans contain all 5 answered questions before UI code is written.
- DOM and visual inspection show zero prohibited patterns (glow orbs, fake HUDs, SaaS cards, repetitive fade-ups, decorative 3D, uncredited research captures).

## 8. Explicit Limitations
- Passing the Anti AI-Slop gate confirms only the absence of prohibited clichés; it does not verify WCAG contrast ratios, TypeScript safety, or Creative Director aesthetic approval.
