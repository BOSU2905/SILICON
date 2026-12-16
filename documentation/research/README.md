# SILICON Research & Visual References

- **Status:** PROPOSED
- **Version:** 0.2
- **Source:** Task 04 Reference Integration & `MASTER_PROJECT_INSTRUCTION.md` v1.0 (Section 06)
- **Phase:** Foundation, Documentation Integration, and Product Understanding

---

## 1. Purpose, Non-Normative Status & Strict Usage Rules

This directory holds design research notes and local visual reference captures that provide context and inspiration for SILICON's visual direction and interaction studies.

- **Non-Normative Inputs Only:** Research materials are strictly **non-normative inputs**, not a documentation authority layer. They provide context and inspiration but do **not** independently establish approved design decisions.
- **Creative Director Approval Required:** Explicit **Creative Director approval** is required before any research inspiration becomes an approved product direction.
- **Inspiration Only — Never Copy:** Per [MASTER_PROJECT_INSTRUCTION.md](../00-governance/MASTER_PROJECT_INSTRUCTION.md) (Section 06) and [ANTI_SLOP_RULES.md](../00-governance/ANTI_SLOP_RULES.md), contributors may extract targeted interaction, editorial, or spatial composition principles, but must **never** copy a complete website or visual identity.
- **Internal Research Only:** Reference screenshots are third-party captures saved solely for internal design reference. They must **never** be published, redistributed, or presented as SILICON-owned production assets.

---

## 2. Reference Sources & Extracted Principles

| Reference | Source URL | Principles Extracted for SILICON | Notes / Asset Status |
| --- | --- | --- | --- |
| **SYBIOSME** | https://www.sybiosme.com/en | Minimalist gray/neutral palette suited to monochrome GPU imagery; interactive background; purposeful button micro-interactions; smooth scrolling; contextual upper/lower horizontal timeline concept for Chapter 03. | Notes in [reference-notes/REFERENCE.md](./reference-notes/REFERENCE.md); 2 local PNG captures (`624x351`). |
| **AD.BOUTIQUE** | https://www.ad.boutique/ | Fullscreen cinematic video hero depicting GPU usage across eras (gaming to non-gaming); minimal hero composition with concise `SILICON` title and minimal supporting copy. | Notes in [reference-notes/REFERENCE.md](./reference-notes/REFERENCE.md); 1 local PNG capture (`624x351`). |
| **Lando Norris** | https://landonorris.com/ | Interactive browsing experience; object-focused presentation; editorial grid and masonry composition; interactive collection browsing inspiration for the Chapter 03 Iconic GPU Collection. | Direction documented in `MASTER_PROJECT_INSTRUCTION.md` Sec. 04 & 06; **screenshot not yet available in workspace** (pending delivery by Creative Director; no placeholder created). |

---

## 3. Local-Only Screenshot Storage & Git Exclusion

Due to third-party copyright precautions and the non-redistribution rule for this repository (which tracks remote `origin` at `https://github.com/BOSU2905/SILICON.git`), the decoded screenshot files are kept **local-only** and **excluded from Git tracking** via [visual-references/.gitignore](./visual-references/.gitignore):

| Reference | Local File Path (Relative to `documentation/research/`) | Dimensions | Byte Size | Git Status |
| --- | --- | --- | --- | --- |
| SYBIOSME (`[image1]`) | [visual-references/sybiosme/sybiosme-01-theme-interaction.png](./visual-references/sybiosme/sybiosme-01-theme-interaction.png) | `624x351` px | `154,408` bytes | Ignored (Local only) |
| SYBIOSME (`[image2]`) | [visual-references/sybiosme/sybiosme-02-horizontal-timeline.png](./visual-references/sybiosme/sybiosme-02-horizontal-timeline.png) | `624x351` px | `216,675` bytes | Ignored (Local only) |
| AD.BOUTIQUE (`[image3]`) | [visual-references/ad-boutique/ad-boutique-01-video-hero.png](./visual-references/ad-boutique/ad-boutique-01-video-hero.png) | `624x351` px | `175,716` bytes | Ignored (Local only) |

- **Fresh Clone Behavior:** Because [visual-references/.gitignore](./visual-references/.gitignore) excludes these binary screenshots from Git tracking, locally ignored screenshots will **not** automatically exist on a fresh repository clone.
- **No Fabricated Replacements:** Missing local screenshots (whether absent after a fresh clone or not yet supplied, such as Lando Norris captures) must **not** be replaced with fabricated or unrelated assets.
- The original uploaded attachment outside the workspace (`media_1797442252702_31676b49.md`) remains untouched.
- Future visual references (including Lando Norris screenshots when supplied separately by the Creative Director) should be placed in dedicated subdirectories under `visual-references/` (`lando-norris/` when needed) following the same local-only exclusion policy unless explicitly cleared otherwise.
