# SILICON — Historical Source & Asset Governance Policy

- **Status:** PROPOSED
- **Version:** 0.2
- **Layer:** Layer 4B — Editorial & Narrative (`03-editorial/`)
- **Decision Reference:** Establishes the historical verification and archival asset governance baseline for `OD-011` (*Historical & Asset Curation Research*) across Chapter 01 through Chapter 05, pending Creative Director formal review and approval.
- **Anchored Authorities:** [MASTER_PROJECT_INSTRUCTION.md](../00-governance/MASTER_PROJECT_INSTRUCTION.md) v1.2, [PRD.md](../01-product/PRD.md) v1.0, [DESIGN_SYSTEM.md](../02-design/DESIGN_SYSTEM.md) v1.0 §5, [EDITORIAL_FRAMEWORK.md](./EDITORIAL_FRAMEWORK.md) v1.0 §5, and [CHAPTER_CONTENT_FRAMEWORK.md](./CHAPTER_CONTENT_FRAMEWORK.md) v1.0.
- **Scope:** Applies to all written historical claims, technical specifications, dates, biographies, still photography, archival films, hardware die imagery, and 3D assets researched or integrated across SILICON (including Chapter 01 on `main` and Chapter 02+ foundation research).

---

## 1. Historical Source Hierarchy

Every historical statement, corporate timeline, founder attribution, engineering milestone, and documentary media asset in SILICON must be evaluated using this four-tier credibility hierarchy:

| Source Tier | Eligible Repositories & Document Classes | Verification Standard |
| --- | --- | --- |
| **Tier 1 — Primary Corporate, Regulatory & Institutional Archives** | Official SEC filings (`Form S-1`, `Form 10-K`, `Form 8-K`, `Form 40-F` on `sec.gov`), Ontario/California/Delaware corporate registries, official company founding/press announcements, contemporaneous hardware datasheets & architectural whitepapers, peer-reviewed computer-graphics publications (`ACM SIGGRAPH`, `IEEE`), museum collections (Computer History Museum, Prelinger Archives, NASA `images.nasa.gov` / SVS), and verified recorded oral histories / original interviews. | Highest authority for legal incorporation dates, executive/founder titles at IPO, corporate M&A structures, transaction closing dates, and architectural claims. |
| **Tier 2 — Authoritative Secondary Histories & Technical Press** | Verified museum essays, investigative semiconductor history books, and reputable archival technical journalism (*AnandTech*, *Tom's Hardware*, *Ars Technica*, *IEEE Spectrum*, documented business profiles) corroborated against primary dates/documents. | Acceptable for historical industry context, engineering narratives, and qualitative market reactions when cross-checked against Tier 1 facts where primary filings exist. |
| **Tier 3 — Tertiary Compendia & Discovery Pointers** | Encyclopedias, Wikimedia Commons metadata indices, hardware databases (*TechPowerUp GPU Database*), and curated enthusiast archives. | Permissible **solely as discovery pointers** to locate Tier 1/2 sources or open-licensed hardware photography. Never cite an uncorroborated tertiary wiki paragraph as sole proof of a historical fact, founder anecdote, or date. |
| **Tier 4 — Prohibited / Disqualified Sources** | Unverified personal blogs, anonymous social-media or forum posts, uncredited YouTube/Twitch re-uploads claiming unverified Public Domain marks, generative AI summaries treated as historical facts, and marketing copy containing unverified superlatives. | **Strictly prohibited** from direct factual citation or visual asset bundling. |

---

## 2. Primary vs. Secondary Sources

1. **Primary Source Priority:** Any verifiable structural fact—founding incorporation date, legal entity name changes, IPO date, executive officer biography at registration, acquisition purchase consideration, or legal closing date—must resolve to a **Tier 1 primary record** whenever publicly accessible (such as SEC EDGAR filings or official corporate announcements).
2. **Secondary Source Usage:** Secondary publications and museum/journalistic analyses may provide historical narrative context (such as early industry fragmentation or competitive dynamics around Microsoft Direct3D or early IBM PC graphics adapters), provided no factual contradiction exists with Tier 1 records.
3. **Corroboration Threshold:** Founder anecdotes, product ambitions, or informal conceptual milestones that appear only in retrospective journalism or later interviews (for example, the 1993 San Jose diner meeting prior to NVIDIA's incorporation) must be labeled cleanly as **retrospective founder account / secondary documentary testimony** rather than conflated with legal corporate filings.

---

## 3. Verification of Founding Dates & Founder Identities

Before locking copy for company origins (specifically Chapter 02 — *The Minds Behind*):

1. **Legal Incorporation vs. Operational Inception:** Always distinguish in research notes between:
   - The legal incorporation date recorded in statutory articles / SEC filings (e.g., ATI's Ontario articles dated **August 20, 1985**, or NVIDIA's California incorporation in **April 1993**), and
   - Informal pre-incorporation planning meetings or commonly quoted founding anniversaries.
2. **Founder Names & Role Accuracy:** Record both legal registered names (e.g., *Jen-Hsun Huang* in NVIDIA's 1999 Form S-1/A, *Kwok Yuen Ho* in ATI's Form 40-F) and widely established editorial names (*Jensen Huang*, *K.Y. Ho*), together with verified prior roles/companies rather than inferred titles.
3. **Early-Departing or Less-Publicized Co-Founders:** Never silently alter SILICON's approved protagonist list, and never falsify corporate history. Where SILICON highlights a core protagonist trio (e.g., *Kwok Yuen Ho, Lee Ka Lau, and Benny Lau*), research documentation must honestly record any additional initial co-founders documented in historical corporate accounts (such as *Francis Lau* during ATI's 1985–1986 formation) and explain clearly why narrative emphasis centers on long-term leadership.
4. **Corporate & Brand Continuity:** Track post-acquisition entity names and brand retirement dates separately from acquisition closing dates (e.g., AMD's acquisition closing in **October 2006** vs. AMD's formal announcement retiring the *ATI* consumer prefix in **August 2010**).

---

## 4. Historical Image & Video Provenance

Factual accuracy and visual media rights are **two independent verification gates**. A genuine historical photograph or video still fails acceptance if its redistribution license is unclear, and an open-licensed modern photograph fails authenticity if mislabeled as archival proof.

Every visual asset must carry one mandatory authenticity classification (`MediaAuthenticityClass`) in documentation and application manifests:

1. **`Authentic Historical Footage / Imagery` (`authentic-historical`):** Original archival recordings, contemporary engineering/visualization captures, period product photographs of genuine vintage hardware boards/silicon dies, or contemporaneous founder portraits documenting the depicted subject or era.
2. **`Modern Illustrative Footage / Imagery` (`modern-illustrative`):** Real, non-archival contemporary renders, macro silicon-die microphotography shot later of historical chips, laboratory/facility captures, or modern real-time GPU workloads with cleared rights used to illustrate computing principles without claiming contemporaneous vintage capture.
3. **`Promotional Footage / Imagery` (`promotional`):** Official hardware vendor or publisher b-roll, executive press headshots, keynote captures, or product sheets released by NVIDIA, AMD, or OEMs. Requires explicit written clearance or verified open license terms before bundling; must be labeled as vendor promotional material.
4. **`Procedural / Generated Placeholder Footage` (`procedural-placeholder`):** Code-authored SVG geometry, optical/dot-particle abstractions, or local FFmpeg placeholder loops explicitly retained as temporary placeholders until cleared archival media is secured.

**Anti-Misrepresentation Rule (`PRD-CONTENT-002`):** Never label `Modern Illustrative`, `Promotional`, or `Procedural Placeholder` imagery as authentic historical documentary photography or film.

---

## 5. Copyright & Redistribution Checks

| License Classification | Web Documentary Distribution (Excerpts, Resized Images, Stripped Audio Loops) | Required Verification Action |
| --- | --- | --- |
| **Public Domain / US Government Work (`NASA`, `CC0 1.0`, Prelinger `PD`)** | **PERMITTED** for hosting, web transcoding, excerpt trimming, and responsive cropping. | Record canonical archive landing URL, creator/agency, and date; include courteous attribution credit. |
| **Creative Commons Attribution (`CC-BY 2.0/3.0/4.0`, `CC-BY-SA 3.0/4.0`)** | **PERMITTED** if verbatim attribution string, license name/URL, and adaptation notice are preserved. | For `Wikimedia Commons` YouTube/external imports, verify an explicit **`LicenseReview PASSED`** audit status (or Wayback/channel proof). Note `CC-BY-SA` ShareAlike obligations on derivative files; prefer non-SA `CC-BY` or `CC0`/`PD` when clean isolation is desired. |
| **Creative Commons `-ND` (`NoDerivatives`)** | **EXCLUDED BY DEFAULT** for trimmed clips, stripped audio, crops, or composite edits. | Mark `REJECTED — LICENSE ND`; usable only if rights-holder written waiver exists for unedited full presentation. |
| **Creative Commons `-NC` (`NonCommercial`)** | **EXCLUDED BY DEFAULT** until SILICON distribution rights are formally restricted to non-commercial scope. | Flag `Conditional`; omit from default bundles unless explicitly cleared by Creative Director. |
| **Corporate Press Kits (NVIDIA, AMD, Game Publishers)** | **PROHIBITED WITHOUT WRITTEN CLEARANCE** when site terms limit use to personal viewing or temporary editorial news reporting. | Document the specific gap honestly (`CLEARANCE REQUIRED`) and trace an institutional request path or retain lawful open-licensed / procedural visuals. |
| **Unverified Third-Party Re-Uploads / Missing Provenance** | **STRICTLY PROHIBITED** (including anonymous uploads claiming `PD` without institutional source). | Reject immediately; never copy into `public/media/` or bundle in `dist/`. |

---

## 6. Attribution Standards

1. **Verbatim Credit Preservation:** Every bundled third-party image or video asset must store:
   - Human-readable `creditLine` (`Creator / Institution · Year · License`),
   - Exact `licenseLabel` (and license link in research dossiers), and
   - Canonical `sourceUrl` (item landing page, never a bare CDN binary URL alone).
2. **Dual Traceability:** Attribution must appear in **both**:
   - The chapter's research candidate inventory (`documentation/research/`), and
   - The runtime data/asset register (`src/data/`).
3. **Editorial Display Restraint:** On-screen provenance labels must follow [DESIGN_SYSTEM.md](../02-design/DESIGN_SYSTEM.md) §3 (`Oswald` condensed technical metadata), preserving visual documentary dignity rather than resembling stock-agency watermarks.

---

## 7. Handling Conflicting Historical Accounts

Software/hardware history frequently contains conflicting dates, launch windows, or anecdotal origin claims (for example, corporate incorporation dates vs. informal founding dates, or announcement values vs. post-closing GAAP accounting figures). Agents must apply this conflict protocol:

1. **Never Silently Average or Pick Arbitrary Dates:** When two credible sources disagree, investigate which records legal/contemporaneous evidence vs. retrospective estimation.
2. **Default Tie-Breaker Order:** Statutory corporate / SEC filing date > contemporaneous release announcement or review dated in month of launch > retrospective founder/executive interview > secondary encyclopedia.
3. **Mandatory Conflict Disclosure:** Log unresolved or nuanced discrepancies explicitly in `CHAPTER_XX_HISTORICAL_RESEARCH.md` under a dedicated **Discrepancies & Verification Notes** entry citing both claims and why the primary baseline was chosen (for example: AMD–ATI `$5.4B` announced deal value on July 24, 2006 vs. `$5.61B` final accounting purchase price in Form 8-K/A; August 20, 1985 legal incorporation in ATI Form 40-F vs. August 1, 1985 cited in several secondary histories).

---

## 8. Distinguishing Verified Facts from Interpretation

Synchronized with [EDITORIAL_FRAMEWORK.md](./EDITORIAL_FRAMEWORK.md) §5, every factual proposition, hardware explanation, and editorial transition in research drafts must carry an explicit epistemic tag:

1. **`Verified Historical Fact`:** Directly corroborated by Tier 1 primary records or consensus multi-source technical documentation (`SEC filings`, `IEEE/SIGGRAPH`, museum archives).
2. **`Technical Interpretation`:** Clear, architecturally sound explanation translating low-level hardware mechanics (such as fixed-function vs. unified shader pipelines) for narrative readability without altering technical truth.
3. **`Editorial Interpretation`:** Curatorial thematic synthesis connecting verified events into SILICON's documentary arc (e.g., framing Chapter 02's dual-lineage convergence toward 2006) without inventing historical motives.
4. **`Unverified Claim` (`Research Required`):** Any date, executive title, board spec, quotation, or anecdote lacking verified primary corroboration — **must be flagged `Research Required` and excluded from final copy until verified**.
5. **`Hypothesis / Prediction`:** Documented engineering trajectory discussion (Chapter 05) explicitly bounded as open technical inquiry, never stated as settled future fact.

**Zero-Fabrication Mandate:** Never invent quotations, founder conversations, technical specs, transistor/shader figures, or motivations to fill narrative gaps (`PRD-CONTENT-001`).

---

## 9. Rules for AI-Generated Visual Assets

1. **Absolute Historical Prohibition:** AI-generated images, generative video synthesis, and neural upscaling/inpainting must **never** be used as historical photographs, vintage hardware depictions, founder portraits, corporate headquarters views, or archival documentary footage (`MASTER_PROJECT_INSTRUCTION.md` v1.2, `DESIGN_SYSTEM.md` §5).
2. **Scoped Non-Archival Placeholders Only:** Algorithmic/procedural motion fields (such as Canvas 2D *Computational Matter* / *Computational Pulse*), restrained SVG technical diagrams, and temporary code-generated geometry placeholders (`procedural-placeholder`) remain valid visual tools strictly where labeled honestly as abstract/diagrammatic visuals rather than archival photography.

---

## 10. Asset Documentation Requirements & Approval Gate

No third-party image or video file may enter `public/media/` without a complete 10-field provenance entry recorded in its chapter candidate dossier (`documentation/research/`):

1. **Candidate ID & Catalog Title**
2. **Canonical Landing Source URL**
3. **Creator / Originating Institution**
4. **Original Creation / Publication Date** (`verified exact` vs. `month/year` vs. `circa`)
5. **License Classification & Direct License URL**
6. **Required Attribution String**
7. **Original Technical Specs & Master Availability** (format, codec/MIME, pixel dimensions, fps/duration where video, raw byte size)
8. **Web-Optimized Derivative Specs** (format `.webm`/`.mp4`/`.webp`/`.jpg`, target dimensions, bitrate/quality, final byte size)
9. **Authenticity Class (`MediaAuthenticityClass`)**
10. **Narrative Placement & Verdict** (`SELECTED & DOWNLOADED`, `CANDIDATE READY — OPEN LICENSE`, `BACKUP / EVALUATED`, `CLEARANCE REQUIRED`, `REJECTED`, or `PLACEHOLDER RETAINED`)

**Two-Stage Workspace & Sign-Off Gate (`OD-011`):**
- Raw downloaded archival masters remain isolated inside local ignored `media-sources/` and are excluded from Git via `.gitignore`. Only verified, web-optimized derivatives enter `public/media/`.
- Policy promotion (`PROPOSED v0.2 -> APPROVED v1.0`) and final Chapter 01–05 historical asset sign-off remain **Creative Director authority (`OD-011`)**.
