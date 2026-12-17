# SILICON — Historical Source & Asset Governance Policy

- **Status:** PROPOSED
- **Version:** 0.1
- **Layer:** Layer 4B — Editorial & Narrative (`03-editorial/`)
- **Decision Reference:** Resolves governance structure for `OD-011` (*Historical & Asset Curation Research*) pending Creative Director formal review and promotion.
- **Anchored Authorities:** [MASTER_PROJECT_INSTRUCTION.md](../00-governance/MASTER_PROJECT_INSTRUCTION.md) v1.2, [PRD.md](../01-product/PRD.md) v1.0, [DESIGN_SYSTEM.md](../02-design/DESIGN_SYSTEM.md) v1.0 §5, [EDITORIAL_FRAMEWORK.md](./EDITORIAL_FRAMEWORK.md) v1.0 §5, and [CHAPTER_CONTENT_FRAMEWORK.md](./CHAPTER_CONTENT_FRAMEWORK.md) v1.0.
- **Audit Scope:** Applies initially to Prototype 01 / Chapter 01 experiment integration in `C:\SILICON-experiment` before any asset or policy promotion to `C:\SILICON`.

---

## 1. Source Credibility Hierarchy

All visual media, still photography, archival films, and documentary video excerpts entering SILICON must undergo tiered source evaluation before download or build inclusion:

| Source Tier | Eligible Repositories & Publishers | Verification Standard |
| --- | --- | --- |
| **Tier 1 — Institutional, Government & Museum Archives** | Internet Archive institutional collections (Prelinger Archives, Computer History Museum *camvchm*, NASA Scientific Visualization Studio), NASA Images & Video Library (`images.nasa.gov`), Wikimedia Commons institutional deposits, national/university archives. | Confirm originating institution metadata, non-restricted public-domain or open CC-BY / CC0 statement, and historical subject match. |
| **Tier 2 — Open-Licensed Creative & Technical Works** | Blender Foundation Open Movies (*Elephants Dream*, *Tears of Steel*, *Big Buck Bunny*, *Sintel*, *Cosmos Laundromat*), documented university/research visualization releases with explicit permissive licenses. | Confirm official license grant (`CC-BY 3.0`, `CC-BY 4.0`, `CC0`, `PD`) allowing excerpts (`derivatives`) and web distribution without NonCommercial (`-NC`) or NoDerivatives (`-ND`) conflicts unless cleared in writing. |
| **Tier 3 — Modern Illustrative Stock Media** | Curated stock repositories (e.g., Pexels, Pixabay) with verified license grants for modern digital computing, optics, or hardware abstractions. | Permitted **exclusively** for modern illustrative context (`Modern Illustrative Footage`); **strictly forbidden** from being labeled or framed as historical archival evidence. |
| **Restricted / Prohibited Without Clearance** | NVIDIA / AMD / OEM corporate press kits (`Personal / Informational / Press Reporting` terms), commercial game captures without license, anonymous social/YouTube re-uploads claiming unverified Public Domain marks, and CC-BY-NC / CC-BY-ND broadcasts (e.g., *Computer Chronicles* `CC BY-ND-NC 1.0`) when editing/trimming is needed. | **Do not integrate** without written Creative Director approval and documented third-party clearance. |

---

## 2. Historical Authenticity & Four-Tier Media Classification

To prevent viewer deception and satisfy SILICON's documentary charter (`PRD-CORE-004`, `PRD-CONTENT-001/002`), every video and visual asset must carry one mandatory authenticity classification both in documentation and in application data (`MediaAuthenticityClass`):

1. **`Authentic Historical Footage`:** Original archival recordings, contemporary engineering/visualization captures, or historic CGI/film releases captured in or directly documenting the historical era depicted (e.g., 1956 IBM SAGE CRT footage, 1997 NASA SVS 3D visualization, 2006 *Elephants Dream* open-movie CGI).
2. **`Modern Illustrative Footage`:** Real, non-archival photography, simulation, or contemporary rendering captured with clear rights (e.g., 2020–2022 NASA HPC simulation renders, 2012 *Tears of Steel* VFX footage) used to illustrate modern visual computing concepts or domains without claiming vintage origin.
3. **`Promotional Footage`:** Official manufacturer b-roll, keynote demonstrations, or product showcases released by hardware vendors (e.g., NVIDIA, AMD, ATI). Requires explicit written permission or verified commercial/documentary clearance before bundling; must be labeled as manufacturer promotional footage.
4. **`Procedural / Generated Placeholder Footage`:** Locally authored geometric SVG plates, optical overlays, or procedural Canvas/FFmpeg placeholder loops (such as temporary semiconductor wafer loops or unverified Act 04 domain placeholders) retained visibly when no licensing-cleared real footage is yet available.

**Anti-Misrepresentation Rule:** Never present `Modern Illustrative Footage`, `Promotional Footage`, or `Procedural / Generated Placeholder Footage` as authentic historical hardware or archival evidence (`PRD-CONTENT-002`).

---

## 3. Copyright & Licensing Matrix

| License Classification | Web Documentary Excerpts (Silent / Visual Background & Inline Documentary Clips) | Required Action |
| --- | --- | --- |
| **Public Domain / US Government Work (`NASA`, `CC0 1.0`, Prelinger `PD`)** | **PERMITTED** for hosting, format transcoding, excerpt trimming, and responsive display. | Record source archive URL, creator/agency, and date; include courteous credit (`Courtesy of NASA` / institution credit). |
| **Creative Commons Attribution (`CC-BY 3.0`, `CC-BY 4.0`, `CC-BY-SA`)** | **PERMITTED**, provided exact attribution string, license URL, and adaptation/excerpt notice are preserved. | Store verbatim required credit string (e.g., Blender Foundation copyright & URL) in metadata and register. *(Note: `CC-BY-SA` derivatives may carry ShareAlike obligations on modified clip files; prefer non-SA `CC-BY` or `PD` where isolation is cleaner.)* |
| **Creative Commons `-ND` (`NoDerivatives`, e.g., `CC BY-ND-NC`)** | **RESTRICTED — EXCLUDED BY DEFAULT** for trimmed loops, stripped audio, cropped frames, or aspect-ratio re-framing (which legally constitute derivative adaptations). | Retain in candidate evaluation log as `REJECTED — LICENSE ND/NC`; use only if explicit rights-holder waiver is acquired and unedited full work is embedded. |
| **Creative Commons `-NC` (`NonCommercial`)** | **RESTRICTED — EXCLUDED BY DEFAULT** unless Creative Director formally locks SILICON as strictly non-commercial AND `-ND` is absent. | Flag `Conditional`; avoid mixing `-NC` assets into distributable media bundles until legal usage scope is finalized. |
| **Corporate Press Kits (NVIDIA, AMD, Game Publishers)** | **PROHIBITED WITHOUT WRITTEN CLEARANCE** (general web terms forbid modification, redistribution in third-party digital experiences, or non-editorial promotional bundling). | Document institutional gap cleanly; request written permission or retain procedural placeholder. |
| **Unverified / Missing License Metadata** | **STRICTLY PROHIBITED** (e.g., anonymous user uploads carrying unverified `Public Domain Mark` without institutional provenance). | Reject candidate immediately; never bundle into `public/media/`. |

---

## 4. Attribution Standards

- Every bundled third-party video asset must include a concise human-readable `creditLine` (`Creator / Institution · Year · License`), `licenseLabel`, and canonical `sourceUrl` inside both:
  1. The research candidate dossier ([CHAPTER_01_FOOTAGE_CANDIDATES.md](../research/CHAPTER_01_FOOTAGE_CANDIDATES.md)), and
  2. The frontend media manifest (`TEMPORARY_ASSET_REGISTER` / asset metadata in `src/data/openingData.ts`).
- On-screen or structural UI metadata must remain typographically restrained (`Oswald` micro-metadata aligned with [DESIGN_SYSTEM.md](../02-design/DESIGN_SYSTEM.md) §3), distinguishing authentic archival provenance cleanly without visually mimicking stock watermarks or catalog badges.

---

## 5. Asset Provenance & Mandatory Metadata Schema

No third-party footage file may enter `public/media/` without recording every field below:

1. **Candidate ID & Title** (verbatim catalog title)
2. **Canonical Source URL** (landing item metadata page, not bare CDN link alone)
3. **Creator / Institution**
4. **Original Publication or Creation Date** (`verified` vs `circa` vs `undated — noted honestly`)
5. **License & Direct Rights Statement / URL**
6. **Attribution Requirement String**
7. **Download Availability & Original Technical Specs** (container, codec, resolution, fps, duration, raw byte size)
8. **Optimized Web Delivery Specs** (`.webm` VP9 + `.mp4` H.264 + `-poster.webp`, target resolution, duration, bitrate/CRF, final byte size)
9. **Visual Relevance & Authenticity Class** (`MediaAuthenticityClass`)
10. **Recommended Narrative Placement & Selection Verdict** (`SELECTED & DOWNLOADED`, `BACKUP / EVALUATED`, `REJECTED`, or `PLACEHOLDER RETAINED`)

---

## 6. Editing & Visual Treatment Rules

- **Permitted Non-Deceptive Web Optimization & Documentary Presentation:**
  - Trimming focused visual excerpts (`6s–10s` seamless documentary beats) from longer cleared works (`PD`, `CC0`, `CC-BY`).
  - Stripping audio tracks (`-an`) for silent ambient documentary playback.
  - Web transcoding (`libvpx-vp9` `.webm`, `libx264` `-movflags +faststart` `.mp4`, `libwebp` posters) and conservative center/pillar framing (`object-fit: cover`).
  - Responsive adaptive typography contrast scrims targeting **WCAG 2.2 Level AA** (`DESIGN_SYSTEM.md` §5) and non-destructive optical overlays (e.g., Chapter 01 *Progressive Visual Fidelity* CSS/opacity treatments preserving clean playback in Act 03–04).
  - Downscaling overly large sources cleanly (e.g., 1080p/720p target caps) to protect bandwidth and LCP/CPU budgets.
- **Prohibited Treatments:**
  - Cropping out mandatory copyright notices when license requires visual retention (use clean caption credit instead).
  - AI upscaling, generative inpainting, or frame-interpolation that invents hardware, dial, bezel, or microchip surface detail never present in the original historical film (`PRD-CONTENT-003`).
  - Re-grading modern color captures to disguise them as authentic archival footage.

---

## 7. AI-Generated Visual Restrictions

- AI-generated images, AI-generated video clips, or synthetic neural upscales must **never** be used as historical evidence, vintage hardware depictions, founder portraits, or archival film reconstruction (`MASTER_PROJECT_INSTRUCTION.md`, `DESIGN_SYSTEM.md` §5).
- Temporary procedural visuals (`ASSET-TMP-*`) authored in code/FFmpeg are permitted **only** as clearly labeled geometric/abstraction placeholders during isolated Experiment prototyping and must remain explicitly logged in `TEMPORARY_ASSET_REGISTER`.

---

## 8. Asset Registration & Creative Director Audit Gate

1. **Two-Stage Registration:** Source masters archived locally during evaluation live in `C:\SILICON-experiment\media-sources\` (excluded from Git via `.gitignore`). Only web-optimized, license-verified derivatives are emitted into `C:\SILICON-experiment\public\media\` and registered in `src/data/`.
2. **Creative Director Sign-Off Gate (`OD-011`):** Every downloaded candidate, rejected license gap, and retained procedural placeholder remains **`PROPOSED`** inside the Experiment branch until audited and approved by the Creative Director before permanent adoption on `main`.
