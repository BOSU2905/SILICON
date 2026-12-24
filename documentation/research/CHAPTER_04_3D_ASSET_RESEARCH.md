# SILICON — Chapter 04 3D Asset Research & License Audit

- **Status:** `PROPOSED`
- **Version:** `0.1`
- **Date Verified:** `2026-12-24`
- **Primary Objective:** Identify, inspect, and audit downloadable 3D GPU assets for **Chapter 04 — *The Architecture*** (`Prototype 04AB` primary object **NVIDIA GeForce RTX 4090**, plus alternative NVIDIA and AMD Radeon models for commercial resilience and future chapter expansion).
- **Governing Policy & Anchors:** [HISTORICAL_SOURCE_POLICY.md](../03-editorial/HISTORICAL_SOURCE_POLICY.md) (`PROPOSED v0.2` §4–5, §9–10), [PRD.md](../01-product/PRD.md) (`PRD-FUNC-006`, `PRD-CONTENT-002/003`, `OD-011`), [ASSET_ATTRIBUTION_REGISTRY.md](./ASSET_ATTRIBUTION_REGISTRY.md), and [CHAPTER_04_EXPERIENCE_SPECIFICATION.md](./CHAPTER_04_EXPERIENCE_SPECIFICATION.md).

---

## Verification Methodology & Epistemic Boundary

Every finding in this document distinguishes strictly between **empirically observed data** and **unverified archive internals**:

1. **Public Sketchfab Data API v3 (`2026-12-24`):** Model titles, creator accounts, canonical URLs, `isDownloadable` flags, storefront prices (`null` = free vs paid), exact license slugs/labels/URLs/requirements, vertex counts, triangle/face counts, material counts, texture counts, `pbrType` disclosures, animation counts, publish dates, and creator descriptions were retrieved directly from `https://api.sketchfab.com/v3/models/{uid}` and `https://api.sketchfab.com/v3/search`.
2. **Visual Render Audit (`2026-12-24`):** High-resolution official Sketchfab render thumbnails were downloaded outside the workspace (`scratch/task49/`) and visually inspected to detect low-poly artifacts, untextured clay meshes, aggressive RGB AIB branding, geometric defects, and hardware misidentification.
3. **What Remains `UNVERIFIED UNTIL AUTHENTICATED DOWNLOAD`:** Sketchfab requires an authenticated account session to retrieve actual downloadable archive manifests and `.glb`/`.gltf`/source binary files. Therefore, per Task 49 governance (do not bypass download gates and do not download/bundle assets yet), exact **archive file formats**, **compressed byte sizes**, **individual texture pixel dimensions** (where undisclosed in creator text), **sub-mesh node hierarchies** (combined vs separable parts), **UV/normal integrity**, and **origin/pivot coordinates** are explicitly marked **`UNVERIFIED UNTIL AUTHENTICATED DOWNLOAD`**.
4. **Independent Trademark Notice (`HISTORICAL_SOURCE_POLICY.md` §5):** A downloadable model under `Creative Commons` (`CC BY 4.0`) or `Sketchfab Free Standard` grants copyright permission only from the **3D model author**. Neither license grants third-party trademark rights over **NVIDIA**, **GeForce RTX**, **ATI**, **AMD Radeon**, **ROG**, **Sapphire**, or **PowerColor** branding depicted on physical hardware. Editorial legal/trademark posture remains subject to Creative Director review before commercial release.

### Verification Status Classification Taxonomy
- `Verified downloadable and usable` — Free download, permissive commercial license, verified quality & accuracy.
- `Downloadable but attribution required` — Free download, `CC BY 4.0` (commercial allowed with mandatory credit), usability subject to stated visual/technical caveats.
- `Commercial restrictions` — Free download under **`CC BY-NC`**; **prohibited for commercial distribution** without written creator waiver (`HISTORICAL_SOURCE_POLICY.md` §5).
- `Permission required` — Requires external clearance beyond license terms.
- `Paid model` — Storefront purchase required (`price !== null`).
- `Download unavailable` — Viewable only (`isDownloadable: false`).
- `License unclear` — Conflicting authorship or suspicious re-upload mismatching earlier `CC BY-NC` sources; **disqualified**.
- `Unsuitable` — Severe visual/geometric defects, zero PBR materials, fictional hardware (`PRD-FUNC-006`), or wrong hardware physically mislabeled.

---

## 1. Primary Candidate Assessment — NVIDIA GeForce RTX 4090

### Creative Director Reference #1: `GeForce RTX 4090 Founders Edition` (`d417c0b4c3bd475eb9669afcd14a2601`)

| Field | Verified Fact (`2026-12-24`) |
| --- | --- |
| **Canonical Source URL** | https://sketchfab.com/3d-models/geforce-rtx-4090-founders-edition-d417c0b4c3bd475eb9669afcd14a2601 |
| **Model Name** | `GeForce RTX 4090 Founders Edition` (`uid: d417c0b4c3bd475eb9669afcd14a2601`, published `2022-09-30`) |
| **Creator** | `exéla` — Alexander Ershov (`https://sketchfab.com/exela`; linked ArtStation page `https://www.artstation.com/artwork/JeKJlm`) |
| **Download Status** | `isDownloadable: true`, `price: null` (Free authenticated Sketchfab download; `10,460` recorded downloads; `199` likes; `41,150` views). Actual file formats & archive sizes: `UNVERIFIED UNTIL AUTHENTICATED DOWNLOAD`. |
| **Exact License & Version** | **`Creative Commons Attribution-NonCommercial 4.0`** (`slug: by-nc`, http://creativecommons.org/licenses/by-nc/4.0/) |
| **Commercial Use Permission** | **NO — PROHIBITED.** API requirement states *"Author must be credited. No commercial use."* Creator explicitly adds: **`**Not for commercial or sells!**`** |
| **Modification Permission** | **Yes (Non-Commercial Only)** — WebGL compression, decimation, and texture resizing allowed under `CC BY-NC 4.0` provided edits do not serve commercial distribution (`HISTORICAL_SOURCE_POLICY.md` §5). |
| **Attribution Requirement** | Mandatory creator credit (`Alexander Ershov / exéla`), license link, and indication of changes made. |
| **Redistribution Restrictions** | Cannot sell, sublicense, or embed in commercial sites/products; redistribution must keep NonCommercial notice intact. |
| **Disclosed Complexity & Materials** | `101,526` vertices, `195,310` faces (triangles), `4` materials, `21` textures, `pbrType: "metalness"`, `1` animation. Creator states: *"Model have 4K default textures and supports subdiv for almost every part."* |
| **Visual Inspection (Official Render)** | High-fidelity **RTX 4090 Founders Edition** exterior: clean chamfered dark metallic X-frame shroud, subtle glowing frame accent, crisp `RTX 4090` backplate typography, `GEFORCE RTX` side lettering, axial flow-through fan blades, dense angled heatsink fins, gold PCIe edge fingers, rear I/O bracket. Matches SILICON's Dark Cinematic minimal editorial aesthetic cleanly. |
| **Close-Up Inspection Assessment** | **Excellent external close-up detail**, well-suited for `Prototype 04AB` camera stations (`Envelope`, `Axial Fan & Fin Stack`, `PCIe / I/O`, `Power / Backplate`). **Caveats:** (1) `21` `4K` textures require resizing (`<= 2K`) & `WebP`/`KTX2` compression before browser use; (2) Sub-mesh node separation (e.g., whether fan animates separately and backplate/shroud are distinct nodes) is `UNVERIFIED UNTIL AUTHENTICATED DOWNLOAD`; (3) External hardware enclosure only — contains no visible internal silicon die circuitry. |
| **Verification Status** | **`Commercial restrictions`** *(Usable ONLY for non-commercial Prototype 04AB / non-commercial documentary release unless written permission is obtained from Alexander Ershov).* |

---

## 2. NVIDIA Alternative Candidates

Because `exéla`'s RTX 4090 FE carries a **NonCommercial (`CC BY-NC 4.0`)** restriction, every downloadable alternative across RTX 4090, RTX 3090, RTX 5090 FE, and GTX 1080 Ti FE was audited.

### 2.1 Alternative Downloadable RTX 4090 Models on Sketchfab

1. **`RTX 4090 Founders edition`** (`463a9f8002694aa0ac2324637eacc8d3`)
   - **URL:** https://sketchfab.com/3d-models/rtx-4090-founders-edition-463a9f8002694aa0ac2324637eacc8d3
   - **Creator:** `GIHYEON` (`https://sketchfab.com/GIHYEON`, published `2024-03-08`, Cinema 4D source)
   - **License & Download:** `CC Attribution 4.0` (`CC BY 4.0` — http://creativecommons.org/licenses/by/4.0/); commercial use allowed with attribution; `isDownloadable: true`, `price: null`. Formats/size: `UNVERIFIED UNTIL AUTHENTICATED DOWNLOAD`.
   - **Specs:** `49,698` verts, `97,704` faces, `4` materials, **`0` textures**, `pbrType: null`.
   - **Visual Audit:** Recognizable Founders Edition geometry (`RTX 4090` debossed lettering, fan blades, PCIe fingers), **but rendered as flat untextured grey plastic/clay** with zero surface micro-roughness, metallic grain, or decal contrast. Unsuitable for hero close-ups without custom PBR texturing rework.
   - **Status:** **`Downloadable but attribution required`** *(Blocked visually unless textured internally)*.

2. **`Asus ROG Geforce RTX 4090 v2.0`** (`6f527569f14b4efc94c7072842bd41ac`)
   - **URL:** https://sketchfab.com/3d-models/asus-rog-geforce-rtx-4090-v20-6f527569f14b4efc94c7072842bd41ac
   - **Creator:** `MajdyModels` (`MG990`, published `2022-10-20`)
   - **License & Download:** `CC BY 4.0`, commercial allowed with attribution; `isDownloadable: true`, `price: null`.
   - **Specs:** `84,754` verts, `163,798` faces, `15` materials, `3` textures, `pbrType: null` (`"im still working on"` WIP note; creator description links an ASUS CDN webp reference).
   - **Visual Audit:** Bright red/blue ASUS ROG Strix AIB shroud styling with angular gamer decals; low material fidelity (`pbrType: null`) and clashes strongly with SILICON's restrained monochrome identity.
   - **Status:** **`Downloadable but attribution required`** *(Visually unsuitable as Founders Edition primary substitute)*.

3. **`ASUS ROG Strix GeForce RTX 4090 OC Edition`** (`689ed7f461a44066a7e08c151000740a`)
   - **URL:** https://sketchfab.com/3d-models/asus-rog-strix-geforce-rtx-4090-oc-edition-689ed7f461a44066a7e08c151000740a
   - **Creator:** `Muha` (`ma8671498`, published `2023-10-25`)
   - **License & Download:** `CC BY 4.0`, commercial allowed with attribution; `isDownloadable: true`, `price: null`. *(Note: creator description includes promotional text referencing TurboSquid `^said5^` alongside a motherboard).*
   - **Specs:** `176,777` verts, `337,008` faces, `32` materials (heavy draw-call count), `3` textures, `pbrType: null`.
   - **Status:** **`Downloadable but attribution required`** *(Unsuitable — AIB gamer aesthetic, `32` materials, non-FE representation)*.

4. **`GIGABYTE AERO RTX 4090`** (`dcb1a4a03f1d43c7946697d44baccf04`)
   - **URL:** https://sketchfab.com/3d-models/gigabyte-aero-rtx-4090-dcb1a4a03f1d43c7946697d44baccf04
   - **Creator:** `PolyDavid`, published `2025-12-21`
   - **License & Download:** `CC BY 4.0`, commercial allowed with attribution; `isDownloadable: true`, `price: null`.
   - **Specs:** `40,943` verts, `78,030` faces, `17` materials, `9` PBR `metalness` textures.
   - **Visual Audit / Fit:** Clean white AIB Gigabyte Aero design; however, Chapter 04 prioritizes an authentic **RTX 4090 Founders Edition** architectural reference rather than white third-party PC-build hardware.
   - **Status:** **`Downloadable but attribution required`** *(AIB secondary reserve)*.

5. **`Geforce RTX 4090`** (`15e554a470884b83a9272d2ed66078f8`)
   - **URL:** https://sketchfab.com/3d-models/geforce-rtx-4090-15e554a470884b83a9272d2ed66078f8
   - **Creator:** `Larcenie Grant`, published `2025-02-01`
   - **License:** `CC BY 4.0` (`isDownloadable: true`, `price: null`).
   - **Specs:** `19,233` verts, `34,023` faces, `10` materials, `6` PBR `metalness` textures.
   - **Visual Audit:** Stylized generic triple-fan silver/black card (`"shapes arent that complex"`) that does **not** accurately match any real NVIDIA RTX 4090 industrial design -> violates `PRD-FUNC-006`.
   - **Status:** **`Unsuitable`**.

6. **`PCB NVIDIA RTX 4090 Graphic Card`** (`0eeef36c440f44f586501532dd61bba0`) — **CRITICAL HARDWARE MISIDENTIFICATION CATCH**
   - **URL:** https://sketchfab.com/3d-models/pcb-nvidia-rtx-4090-graphic-card-0eeef36c440f44f586501532dd61bba0
   - **Creator:** `damongraphics`, published `2023-11-26`
   - **License:** `CC BY 4.0` (`isDownloadable: true`, `price: null`).
   - **Specs:** **`2,968,391` vertices / `5,860,554` faces**, `23` materials, `9` PBR `metalness` textures.
   - **Empirical Visual Audit (`scratch/task49/13-rtx4090-pcb-damon.jpg`):** Despite claiming `"PCB NVIDIA RTX 4090"` in the title, direct inspection of the bare GPU die laser marking clearly reads **`GA102-300-A1`** mounted on a **`GIGABYTE`** PCB featuring dual 8-pin power connectors and an **NVLink** bridge finger — hardware specs of an **Ampere GeForce RTX 3090** (`GA102`), **NOT** an Ada Lovelace RTX 4090 (`AD102`, `16-pin 12VHPWR`, zero NVLink)! Additionally, `5.86M` triangles is severely oversized for real-time WebGL.
   - **Status:** **`Unsuitable`** *(Hardware Misidentification + Excessive Polygon Count)*.

---

### 2.2 NVIDIA RTX 3090 Candidates (Creative Director Search Reference #2)

1. **`Nvidia RTX 3090`** (`e9b61f6d153b40afa21cc809285313e1`) — **Best Commercial-Permitted Founders Edition Aesthetic Candidate**
   - **URL:** https://sketchfab.com/3d-models/nvidia-rtx-3090-e9b61f6d153b40afa21cc809285313e1
   - **Creator:** `fluidvoxel` (`https://sketchfab.com/fluidvoxel`, published `2021-10-31`)
   - **License & Download:** **`CC BY 4.0` (`Creative Commons Attribution`)** — http://creativecommons.org/licenses/by/4.0/; commercial use permitted with attribution; `isDownloadable: true`, `price: null`.
   - **Specs:** `308,654` verts, `602,291` faces, `4` materials, `22` PBR `metalness` textures, `1` animation.
   - **Visual Audit:** Crisp titanium/obsidian Founders Edition X-frame, illuminated V-accent, `RTX 3090` backplate typography, `GEFORCE RTX` side lettering, radial fan and fin detail visually closest in quality to `exéla`'s RTX 4090.
   - **Caveats & Conditions:** (1) Physically an **RTX 3090**, NOT RTX 4090 — **cannot be labeled `RTX 4090`** (`PRD-CONTENT-002`); requires Creative Director approval if used as a generation fallback; (2) `602,291` faces exceeds mobile/laptop WebGL budgets and requires mandatory mesh decimation (`<= 150K–200K` tris) + texture compression; (3) Originality check recommended upon download given `"e-commerce presentation"` tag.
   - **Status:** **`Downloadable but attribution required`** *(Top commercial-safe Founders Edition fallback if RTX 4090 `CC BY-NC` restriction blocks use)*.

2. **RTX 3090 Candidates With `CC BY-NC 4.0` Restrictions (`Commercial restrictions`):**
   - `Nvidia GeForce RTX 3090` (`9b7cd73fefd5435f99f891567f5a9c2e`, `https://sketchfab.com/3d-models/nvidia-geforce-rtx-3090-9b7cd73fefd5435f99f891567f5a9c2e`) by `Cem Gürbüz` (`2021-12-27`): Lean `50,100` verts / `99,392` faces, `8` mats, `15` PBR `metalness` textures; very crisp FE render, **but `CC BY-NC 4.0`**.
   - `GeForce RTX 3090 Founders Edition` (`f3fcf3384b384e0f8d09a5704260fef5`, `https://sketchfab.com/3d-models/geforce-rtx-3090-founders-edition-f3fcf3384b384e0f8d09a5704260fef5`) by `exéla` (`2020-12-22`): `107,801` verts / `200,876` faces, `30` mats, `4` (8K PNG) PBR textures, `1` anim, **`CC BY-NC 4.0`**.
   - `NVIDIA GeForce RTX 3090 Graphics Card` (`15d93e47af1c484e81cb5dd83cbbc121`, `https://sketchfab.com/3d-models/nvidia-geforce-rtx-3090-graphics-card-15d93e47af1c484e81cb5dd83cbbc121`) by `Astrien` (`2020-12-11`): `128,304` verts / `255,272` faces, `14` mats, `1` tex, **`CC BY-NC 4.0`**.

3. **Additional Commercial `CC BY 4.0` RTX 3090 Candidates:**
   - `RTX 3090 Made in Blender (By Polygon MBW)` (`cc33a9c5a4d84354bd00ba92973ba618`, `https://sketchfab.com/3d-models/rtx-3090-made-in-blender-by-polygon-mbw-cc33a9c5a4d84354bd00ba92973ba618`) by `PolygonMBW`: `CC BY 4.0`, `171,610` verts / `341,590` faces, `10` mats, `2` texs, `pbrType: null`.
   - `RTX 3090 Asus ROG STRIX White Edition videocard` (`506b1c68d24f4a9088ea0eaef41f7dd9`, `https://sketchfab.com/3d-models/rtx-3090-asus-rog-strix-white-edition-videocard-506b1c68d24f4a9088ea0eaef41f7dd9`) by `Carnars`: `CC BY 4.0`, `155,468` verts / `307,551` faces, `21` mats, `1` tex; creator discloses topology errors and no internal components -> `Unsuitable`.

4. **PROVENANCE-CONFLICT DISQUALIFICATIONS (Suspected Re-Uploads — DO NOT USE):**
   - `Nvidia Geforce RTX 3090 - GPU` (`22158616a1a44455917ee8e1e8fc4b09`, `https://sketchfab.com/3d-models/nvidia-geforce-rtx-3090-gpu-22158616a1a44455917ee8e1e8fc4b09`) by `Muhammad Kholis` (published `2022-09-25`, labeled `CC BY 4.0`): Exact identical vertex (`128,304`), face (`255,272`), material (`14`), and texture (`1`) counts as `Astrien`'s `2020-12-11` **`CC BY-NC 4.0`** original.
   - `nvidia-geforce-rtx-3090` (`62cb86ae363f4d65b0ecd298a3ee7726`, `https://sketchfab.com/3d-models/nvidia-geforce-rtx-3090-62cb86ae363f4d65b0ecd298a3ee7726`) by `federico.ravanelli` (published `2024-03-07`, labeled `CC BY 4.0`): Exact identical vertex (`50,100`), face (`99,392`), and material (`8`) counts as `Cem Gürbüz`'s `2021-12-27` **`CC BY-NC 4.0`** original.
   - **Verdict:** Both models are classified **`License unclear` (`DISQUALIFIED`)** under SILICON provenance verification rules — never adopt a `CC BY` re-upload whose mesh metrics match an earlier `CC BY-NC` work.

---

### 2.3 NVIDIA RTX 5090 FE & GTX 1080 Ti FE (Creative Director References #3 & #4)

1. **`(Free) NVIDIA RTX 5090 Founders Edition GPU`** (`4f7869b9febf4f47b45bfbb806f1018d`, Ref #3)
   - **URL:** https://sketchfab.com/3d-models/free-nvidia-rtx-5090-founders-edition-gpu-4f7869b9febf4f47b45bfbb806f1018d
   - **Creator:** `PolyDavid` (published `2025-12-06`)
   - **License & Download:** **`Sketchfab Free Standard`** (`slug: free-st`, https://sketchfab.com/licenses); commercial use permitted on all media under Sketchfab Standard restrictions (prohibiting standalone resale/re-distribution and subject to third-party trademark constraints); `isDownloadable: true`, `price: null`.
   - **Specs:** `58,271` verts, `116,503` faces, `14` materials, **`0` textures**, `pbrType: null`.
   - **Creator Disclosure & Visual Audit:** Creator explicitly writes: **`"- geometry is pretty bad, so only use it for show"`**. Render shows flat un-textured dark grey shading, coarse edges, no surface grain or heatsink depth.
   - **Status:** **`Unsuitable`** *(Poor mesh topology admitted by creator + zero PBR textures — fails close-up inspection)*.

2. **`Nvidia GeForce GTX 1080 ti FE - Rev2`** (`43561a3309854d94858c293e1ba454d4`, Ref #4)
   - **URL:** https://sketchfab.com/3d-models/nvidia-geforce-gtx-1080-ti-fe-rev2-43561a3309854d94858c293e1ba454d4
   - **Creator:** `MUSHROOM_BUILDS` (`https://sketchfab.com/MUSHROOM_BUILDS`, published `2021-03-18`, exported from Blender)
   - **License & Download:** **`CC BY 4.0` (`Creative Commons Attribution`)**, commercial use permitted with attribution; `isDownloadable: true`, `price: null` (`2,186` downloads).
   - **Specs:** `70,865` verts, `139,558` faces, `17` materials, `5` textures (`pbrType: null`, `blender-exporter`).
   - **Visual & Technical Audit:** Iconic Pascal angular metallic blower shroud, green illuminated `GEFORCE GTX` edge mark, radial blower fan, dual 6+8 power connectors, and gold PCIe fingers. Fits Chapter 03/04 aesthetic well. **Technical Caveat:** Creator explicitly warns *"Metal textures don't quite work in sketchfab's render engine, model is built for a path tracing renderer, but also works fine in eevee"* — GLTF metallic/roughness PBR maps will likely need scalar calibration inside Three.js / `gltf-transform`.
   - **Status:** **`Downloadable but attribution required`** *(Strong historical NVIDIA companion / lean fallback candidate, though representing 2017 Pascal blower architecture rather than modern dual-axial flow-through)*.

---

## 3. AMD Radeon Alternative Candidates

Per Task 49 guidance, AMD models prioritize visual quality and verified licensing rather than forcing symmetric model counts.

### 3.1 Creative Director AMD References (#5 & #6)

1. **`GPU AMD RX 6700 XT`** (`648b333a485040f68c6d47d166ee7532`, Ref #5) — **Best Clean Lightweight AMD Reference**
   - **URL:** https://sketchfab.com/3d-models/gpu-amd-rx-6700-xt-648b333a485040f68c6d47d166ee7532
   - **Creator:** `BlenderFace` (`BlenderFace1`, published `2024-02-20`)
   - **License & Download:** **`CC BY 4.0`**, commercial allowed with attribution; `isDownloadable: true`, `price: null` (`1,171` downloads).
   - **Specs:** **`4,166` verts, `7,620` faces** (creator notes `3,814` faces pre-triangulation), `8` materials, `18` **1K PBR `metalness`** textures.
   - **Visual & Close-Up Audit:** Clean AMD reference RDNA 2 aesthetic — brushed silver-black metallic band, subtle contextual red `RADEON` accent stripe, central `R` badge, visible PCIe edge fingers, rear I/O plate. Exceptionally lightweight (`~7.6K` tris) and stylized faithfully to reference AMD engineering. **Close-Up Limitation:** Faceted polygon segmentation around circular fan shrouds and `1K` textures mean ultra-tight macro close-ups show low-poly bevels compared to the `195K`-tri RTX 4090 FE.
   - **Status:** **`Downloadable but attribution required`** *(Recommended lightweight AMD expansion candidate)*.

2. **`PowerColor RADEON RX 570 Graphics card`** (`5a8b14b3d3cd4ae3acd6532e4ec505aa`, Ref #6)
   - **URL:** https://sketchfab.com/3d-models/powercolor-radeon-rx-570-graphics-card-5a8b14b3d3cd4ae3acd6532e4ec505aa
   - **Creator:** `jiet17` (published `2023-09-08`)
   - **License & Download:** **`CC BY 4.0`**, commercial allowed with attribution; `isDownloadable: true`, `price: null`.
   - **Specs:** `4,613` verts, `7,552` faces, `12` materials, `4` textures, `pbrType: null`.
   - **Visual Audit:** Shows clear display I/O (`DP` / `HDMI` / `DVI`) and PCIe interface cleanly, but low-poly plastic surface feel and PowerColor Red Dragon AIB styling make it visually inferior to `RX 6700 XT` as an architectural showcase.
   - **Status:** **`Downloadable but attribution required`** *(Low-poly secondary AMD AIB backup)*.

### 3.2 Additional AMD Search Targets (`RX 6800 XT`, `RX 7900 XTX`, `RX 9070 XT`, Legacy)

| Search Target | Top Sketchfab Result(s) Found (`downloadable=true`) | Technical & Visual Finding | Verification Verdict |
| --- | --- | --- | --- |
| **`RX 6800 XT`** | **`0` downloadable results** | Exhausted search for `"RX 6800 XT"` and `"RX 6800"` returned zero downloadable models. | **`Download unavailable` / Verified Asset Gap** |
| **`RX 7900 XTX`** | **`AMD Sapphire NITRO+ Radeon RX 7900 XTX`** (`34ae089114524c61880235e96b48f7f6`) by `PolyDavid` — `CC BY 4.0` (https://sketchfab.com/3d-models/amd-sapphire-nitro-radeon-rx-7900-xtx-34ae089114524c61880235e96b48f7f6) | `132,102` verts / `258,717` faces, `29` mats, **`0` textures**, `pbrType: null`. Detailed rear cutout, triple 8-pin, heatsink blocks — **BUT creator explicitly discloses `"there is a HDMI port that is just floating"`** and no PBR maps exist. Zero official MBA AMD reference `RX 7900 XTX` found. | **`Downloadable but attribution required`** *(Requires Blender repair + PBR shading before use)* |
| **`RX 9070 XT`** | **`0` downloadable results** *(only AIB untextured `XFX Mercury AMD Radeon RX 9060 XT White`, `bf7189f898f04cd9959d6a144fa3b965`, `0` textures)* | No RDNA 4 RX 9070 XT downloadable model exists on Sketchfab as of `2026-12-24`. | **`Download unavailable` / Verified Asset Gap** |
| **`RX 5700 XT`** | **`RX-5700-XT`** (`1451daa9e6e745f9a6ad456d6c49458e`) by `habib.aldous` — `CC BY 4.0` | `159,235` verts / `318,512` faces, `1` mat, **`0` textures**. Untextured raw mesh. | **`Unsuitable`** *(Untextured single-material)* |
| **`RX 6650 XT`** | **`AMD Radeon XFX RX 6650 XT`** (`8fec95171d3a495493d4e8ca5a163811`) by `fylhtq1` — `CC BY 4.0` | `349,416` verts / `689,368` faces; creator warns **`"unfinished and possibly crooked"`**. | **`Unsuitable`** *(Disclosed malformed geometry)* |
| **`Radeon HD 6850`** | **`AMD Radeon HD6850`** (`caabf8fc638d4b35818f36e9a7c04dbd`) by `Lassi Kaukonen` — `CC BY 4.0` (https://sketchfab.com/3d-models/amd-radeon-hd6850-caabf8fc638d4b35818f36e9a7c04dbd) | `45,491` verts / `91,287` faces, `1` mat, `3` textures (`Metashape` photogrammetry scan of aged Club 3D card). White sticker scuff mark & scan noise unsuitable for clean modern architectural stage (usable only as historical scan reference). | **`Unsuitable`** *(Photogrammetry surface artifacts for Ch04 hero)* |
| **`Radeon Vega / VII`** | `Radeon XVII - [Non Existing FanMade] GPU model` (`a749bbfa0bfd49dda7ad61bfbe899df8`) | **`0` real Vega / Radeon VII** downloadable models; only result is explicitly labeled **`Non Existing FanMade`**. | **`Unsuitable`** *(Fictional hardware violates `PRD-FUNC-006`)* |
| **`Radeon HD 4850 / RX 6900 XT`** | `HD4850` (`5bf2a9a3993242928f4ce5555a4c7cd2`, `8.8K` tris, `13` texs) / `Rx6900XT` (`f21fc17d04404bf897a7b1727ee95f15`, `0` textures) — `CC BY 4.0` | Very low-poly legacy (`HD4850`) or untextured (`Rx6900XT`). | **`Unsuitable`** for hero Chapter 04 inspection |

---

## 4. Consolidated Candidate Comparison Table

| Candidate Model (`UID`) | Brand | Creator | License & Version | Commercial Use | Attribution | Download Status | Verts / Tris | Mats / Texs / PBR | Close-Up Suitability | Verification Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **`GeForce RTX 4090 Founders Edition`** (`d417c0b4c3bd475eb9669afcd14a2601`) | NVIDIA | `exéla` (Alexander Ershov) | `CC BY-NC 4.0` | **NO** *(Prohibited without waiver)* | Mandatory | Free Downloadable (`UNVERIFIED` archive format) | `101.5K` / `195.3K` | `4` / `21` (4K) / `metalness` | **High** *(Best FE visual fit)* | **`Commercial restrictions`** |
| **`Nvidia RTX 3090`** (`e9b61f6d153b40afa21cc809285313e1`) | NVIDIA | `fluidvoxel` | `CC BY 4.0` | **Yes** *(Trademark separate)* | Mandatory | Free Downloadable (`UNVERIFIED` archive format) | `308.7K` / `602.3K` | `4` / `22` / `metalness` | **High** *(After poly reduction; is 3090, not 4090)* | **`Downloadable but attribution required`** |
| **`Nvidia GeForce GTX 1080 ti FE - Rev2`** (`43561a3309854d94858c293e1ba454d4`) | NVIDIA | `MUSHROOM_BUILDS` | `CC BY 4.0` | **Yes** *(Trademark separate)* | Mandatory | Free Downloadable (`UNVERIFIED` archive format) | `70.9K` / `139.6K` | `17` / `5` / `null` (Blender metal) | **Medium-High** *(Needs PBR metallic tuning)* | **`Downloadable but attribution required`** |
| **`RTX 4090 Founders edition`** (`463a9f8002694aa0ac2324637eacc8d3`) | NVIDIA | `GIHYEON` | `CC BY 4.0` | **Yes** | Mandatory | Free Downloadable | `49.7K` / `97.7K` | `4` / `0` / `null` | **Low** *(Untextured grey C4D mesh)* | **`Downloadable but attribution required`** |
| **`PCB NVIDIA RTX 4090 Graphic Card`** (`0eeef36c440f44f586501532dd61bba0`) | NVIDIA | `damongraphics` | `CC BY 4.0` | **Yes** | Mandatory | Free Downloadable | **`2.97M` / `5.86M`** | `23` / `9` / `metalness` | **Invalid** *(Visibly `GA102` RTX 3090 PCB, not 4090)* | **`Unsuitable`** |
| **`(Free) NVIDIA RTX 5090 Founders Edition GPU`** (`4f7869b9febf4f47b45bfbb806f1018d`) | NVIDIA | `PolyDavid` | Sketchfab `Free Standard` | **Yes*** *(Standard rules; trademark separate)* | Sketchfab Standard | Free Downloadable | `58.3K` / `116.5K` | `14` / `0` / `null` | **Poor** *(Creator warns bad geometry; 0 texs)* | **`Unsuitable`** |
| **`GPU AMD RX 6700 XT`** (`648b333a485040f68c6d47d166ee7532`) | AMD | `BlenderFace` | `CC BY 4.0` | **Yes** *(Trademark separate)* | Mandatory | Free Downloadable | **`4.2K` / `7.6K`** | `8` / `18` (1K) / `metalness` | **Medium** *(Clean reference look; faceted edges)* | **`Downloadable but attribution required`** |
| **`AMD Sapphire NITRO+ Radeon RX 7900 XTX`** (`34ae089114524c61880235e96b48f7f6`) | AMD | `PolyDavid` | `CC BY 4.0` | **Yes** | Mandatory | Free Downloadable | `132.1K` / `258.7K` | `29` / `0` / `null` | **Needs Repair** *(Floating HDMI port + 0 texs)* | **`Downloadable but attribution required`** |
| **`PowerColor RADEON RX 570`** (`5a8b14b3d3cd4ae3acd6532e4ec505aa`) | AMD | `jiet17` | `CC BY 4.0` | **Yes** | Mandatory | Free Downloadable | `4.6K` / `7.6K` | `12` / `4` / `null` | **Low** *(Low-poly AIB styling)* | **`Downloadable but attribution required`** |
| **RTX 3090 Suspect Pairs** (`221586...`, `62cb86...`) | NVIDIA | `Muhammad Kholis` / `federico.ravanelli` | Claims `CC BY 4.0` | **UNCLEAR** | Conflicted | Flagged Re-Upload | `128.3K` / `50.1K` | Identical to `Astrien` / `Cem Gürbüz` `CC BY-NC` | **Disqualified** | **`License unclear`** |

---

## 5. Recommendations & Selection Guidance

1. **Recommended Primary Model (Prototype `04AB` — Strictly Conditional on Non-Commercial Scope or Permission):**
   - **`GeForce RTX 4090 Founders Edition`** (`d417c0b4c3bd475eb9669afcd14a2601`, `exéla` / Alexander Ershov).
   - **Why:** Unmatched silhouette, surface fidelity, PBR `metalness` pipeline, `4` clean material groups, and editorial Dark Cinematic parity.
   - **Mandatory Gate (`OD-011`):** Must **NOT** be published in a commercial product unless Alexander Ershov grants written commercial clearance, OR SILICON restricts distribution strictly to non-commercial educational documentary use with full `CC BY-NC 4.0` attribution.

2. **Recommended Commercial-Safe Fallbacks (`CC BY 4.0`):**
   - **Visual-Parity NVIDIA Founders Fallback:** **`Nvidia RTX 3090`** (`e9b61f6d153b40afa21cc809285313e1`, `fluidvoxel`, `CC BY 4.0`) — subject to Creative Director approval to depict Ampere `RTX 3090 Founders Edition` accurately *(never mislabeled RTX 4090)*, post-download authorship confirmation, and mandatory `gltf-transform` decimation (`602K -> <= 150K` tris) + texture compression.
   - **Lean Historical NVIDIA Fallback:** **`Nvidia GeForce GTX 1080 ti FE - Rev2`** (`43561a3309854d94858c293e1ba454d4`, `MUSHROOM_BUILDS`, `CC BY 4.0`, `139.6K` tris) — requires PBR scalar roughness/metalness cleanup.
   - **Recommended AMD Reference Candidate (Future Multi-Architecture Expansion):** **`GPU AMD RX 6700 XT`** (`648b333a485040f68c6d47d166ee7532`, `BlenderFace`, `CC BY 4.0`, `7.6K` tris, `18` 1K PBR textures).
   - **Mandatory Non-WebGL Architectural Fallback (`PRD-PERF-005`):** High-resolution cleared darkroom stills (`ASSET_ATTRIBUTION_REGISTRY.md`) paired with Chapter 04 SVG callout diagrams.

---

## 6. Unresolved Asset & Provenance Gaps (`OD-011`)

1. **Zero Commercial-Cleared Photorealistic PBR `RTX 4090 Founders Edition`:** All free `CC BY 4.0` 4090 alternatives discovered are untextured clay (`GIHYEON`), stylized gamer AIB cards (`ROG Strix`, `Aero`), fictionally contoured (`Larcenie Grant`), or hardware-misidentified (`damongraphics` `GA102`).
2. **AMD Modern Flagship Gaps:** Zero downloadable models exist on Sketchfab for **RX 6800 XT**, **RX 9070 XT**, **Radeon Vega**, **Radeon VII**, or clean **MBA RX 7900 XTX** (`Sapphire NITRO+` requires Blender floating-port fix + PBR texturing).
3. **Internal Cutaway / Die Absence:** No verified external model exposes accurate internal Ada (`AD102`) / RDNA PCB+die+VRAM subsystems; Act 2 internal computation explanations **must** rely on honest 2D `Technical Interpretation` SVG schematics rather than fabricated 3D interiors.
4. **Pre-Download Archive Uncertainty:** Actual `.glb`/`.gltf` sizes, embedded node trees, pivot alignment, and normal/backface cleanliness remain `UNVERIFIED UNTIL AUTHENTICATED DOWNLOAD`.
5. **Corporate Trademark Policy:** Commercial usage posture regarding manufacturer logos/wordmarks depicted in community `CC BY` models requires explicit Creative Director guidance.
