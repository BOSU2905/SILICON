# SILICON — Chapter 04 RTX 4090 Founders Edition Technical Asset Inspection

- **Status:** `VERIFIED INSPECTION REPORT`
- **Version:** `1.0`
- **Date:** `2026-12-24`
- **Task Reference:** Task 50 — RTX 4090 Asset Acquisition & Inspection (`C:\SILICON`, `main` branch)
- **Evaluated Asset:** **NVIDIA GeForce RTX 4090 Founders Edition** by `exéla` (Alexander Ershov)
- **Governing Policy & Anchors:** [HISTORICAL_SOURCE_POLICY.md](../03-editorial/HISTORICAL_SOURCE_POLICY.md), [TECHNICAL_ARCHITECTURE.md](../04-architecture/TECHNICAL_ARCHITECTURE.md), [CHAPTER_04_EXPERIENCE_SPECIFICATION.md](./CHAPTER_04_EXPERIENCE_SPECIFICATION.md), [CHAPTER_04_3D_ASSET_RESEARCH.md](./CHAPTER_04_3D_ASSET_RESEARCH.md), [CHAPTER_04_3D_TECHNICAL_FEASIBILITY.md](./CHAPTER_04_3D_TECHNICAL_FEASIBILITY.md), and [ASSET_ATTRIBUTION_REGISTRY.md](./ASSET_ATTRIBUTION_REGISTRY.md).

> **Epistemic Discipline Legend:**
> - **`[VERIFIED]`** — Observed empirically by inspecting the acquired `.glb` binary container, JSON chunks, binary vertex/UV/animation accessors, PNG IHDR headers, file checksum, and embedded `asset.extras` via Node.js v24 and PowerShell on `2026-12-24`.
> - **`[ESTIMATE]`** — Engineering projection for compressed file sizes and GPU texture VRAM based on measured binary dimensions prior to running `@gltf-transform/cli` optimization.
> - **`[UNTESTED]`** — Live interactive 360° WebGL browser rendering checks deferred until Prototype `04AB` dependency and R3F viewer authorization (`Chrome DevTools` automation was blocked during Task 50; R3F implementation is out of scope for Task 50).

---

## 1. Acquisition Status, Provenance & License Record (`[VERIFIED]`)

| Attribute | Verified Record (`2026-12-24`) |
| --- | --- |
| **Acquisition Status** | **`ACQUIRED & PRESERVED UNTOUCHED`** *(Downloaded via authenticated Sketchfab session by Creative Director after Chrome DevTools remote debugging was blocked; stored unmodified inside gitignored `media-sources/ch04/`)* |
| **Untouched Local Path** | `C:\SILICON\media-sources\ch04\geforce_rtx_4090_founders_edition.glb` *(excluded from Git via `.gitignore` entry `media-sources/`)* |
| **File Size** | **`87,152,456` bytes (`83.12 MB`)** |
| **SHA-256 Checksum** | `5308577DB5629258B0FEED3896F265BC1774FD2D6E696A159B3A5A9D93C270D4` |
| **Download Date Recorded** | `2026-12-24` (`LastWriteTime: 2026-12-24 9:09:17 PM`) |
| **Canonical Source URL** | https://sketchfab.com/3d-models/geforce-rtx-4090-founders-edition-d417c0b4c3bd475eb9669afcd14a2601 |
| **Creator** | `exéla` — Alexander Ershov (https://sketchfab.com/exela) |
| **Embedded `glTF.asset.extras`** | `title`: `"GeForce RTX 4090 Founders Edition"`<br>`author`: `"exéla (https://sketchfab.com/exela)"`<br>`source`: `"https://sketchfab.com/3d-models/geforce-rtx-4090-founders-edition-d417c0b4c3bd475eb9669afcd14a2601"`<br>`license`: `"CC-BY-NC-4.0 (http://creativecommons.org/licenses/by-nc/4.0/)"`<br>`generator`: `"Sketchfab-14.15.0"` (`glTF 2.0`) |
| **License & Commercial Status** | **`Creative Commons Attribution-NonCommercial 4.0 International` (`CC BY-NC 4.0`)** — http://creativecommons.org/licenses/by-nc/4.0/<br>**Eligible** strictly under the Creative Director's formal declaration that **SILICON is a non-commercial digital documentary** (`HISTORICAL_SOURCE_POLICY.md` §5). Commercial distribution or monetization remains prohibited without written permission from Alexander Ershov. |
| **Mandatory Attribution Requirements** | 1. Credit: **`GeForce RTX 4090 Founders Edition — exéla (Alexander Ershov) · CC BY-NC 4.0`**.<br>2. Include canonical Sketchfab source URL & Creative Commons license URL (`ASSET_ATTRIBUTION_REGISTRY.md` / future credits & citations).<br>3. Document modifications clearly (non-destructive texture downscaling, `KTX2`/`WebP` compression, `UV1`/`UV2` stripping, and scale/center normalization when optimized `.glb` derivative is created).<br>4. Retain strictly non-commercial distribution notice. |
| **Third-Party Trademark Notice** | `CC BY-NC 4.0` covers the 3D creator's copyright only; **`NVIDIA`** and **`GeForce RTX`** wordmarks depicted on the model remain third-party trademarks under non-commercial documentary editorial context. |

---

## 2. Verified Binary GLB Technical Inspection (`[VERIFIED]`)

### 2.1 File Format, Header & Payload Distribution
- **Format:** Self-contained Binary **glTF 2.0 (`.glb`)**, Sketchfab auto-converted single-file archive (originating from creator `.fbx` export `2fce4507a0554c6cb5f90f77bc6392b2.fbx`).
- **Header Check:** `magic = "glTF"`, `glbVersion = 2`, `declaredLength = 87,152,456 B`, `jsonChunkLen = 24,260 B`, `binChunkLen = 87,128,168 B`.
- **Extensions Used / Required:** `[]` / `[]` — **completely uncompressed raw float/index buffers and uncompressed PNG images** (`Draco`, `Meshopt`, and `KTX2` are NOT yet applied).
- **Scene Registry Counts:** `1` scene, `28` nodes, `13` meshes (`13` primitives), `4` materials, `13` textures, `13` images, `92` accessors, `19` bufferViews, `1` animation.
- **Payload Allocation Inside Binary Chunk (`83.09 MB` BIN):**
  - **Embedded PNG Textures (`13` images):** **`73.52 MB` (`88.5%` of binary payload)**.
  - **Geometry, Tangents, UVs & Animation Buffers:** **`9.58 MB` (`11.5%`)**, which includes **`1.52 MB`** of unused `TEXCOORD_1`/`TEXCOORD_2` channels and **`1.94 MB`** of `TANGENT` attributes.

### 2.2 Scene Node Hierarchy & Independent Addressability (`28` Nodes / `11` Component Groups)

The glTF scene hierarchy is **cleanly partitioned by real physical GPU component** rather than fused into one single blob mesh:

```text
[0] "Sketchfab_model" (root axis correction matrix)
  └─ [1] "2fce4507a0554c6cb5f90f77bc6392b2.fbx" (0.01 cm-to-m FBX wrapper + axis transform)
       └─ [2] "Object_2"
            └─ [3] "RootNode"
                 ├─ [4]  "PCB"           T=[-300, 0, 0]       -> mesh[0] "PCB_main_material_0"
                 ├─ [6]  "VRM"           T=[-300, 0, 0]       -> mesh[1] "VRM_main_material_0"
                 ├─ [8]  "IO_Plate"      T=[-300, 0, 0]       -> mesh[2] "IO_Plate_main_material_0"
                 ├─ [10] "Ports"         T=[-300, 0, 0]       -> mesh[3] "Ports_main_material_0"
                 ├─ [12] "Fan_Back"      T=[8739.01, -2660, 0]-> mesh[4] "Fan_Back_main_material_0"  [ANIMATED]
                 ├─ [14] "Plastic_Cover" T=[-300.001, 0, 0]   -> mesh[5] "Plastic_Cover_main_material_0"
                 ├─ [16] "Metal_Case"    T=[-300.001, 0, 0]   -> mesh[6] "Metal_Case_main_material_0"
                 ├─ [18] "Fan_Front"     T=[-9373.76, 2660, 0]-> mesh[7] "Fan_Front_main_material_0" [ANIMATED]
                 ├─ [20] "Radiator"      T=[-300.001, 0, 0]
                 │    ├─ [21] "Radiator_radiator_1_0"         -> mesh[8]
                 │    ├─ [22] "Radiator_radiator_2_0"         -> mesh[9]
                 │    └─ [23] "Radiator_radiator_3_0"         -> mesh[10]
                 ├─ [24] "Pin_Connector" T=[-300, 0, 0]       -> mesh[11] "Pin_Connector_main_material_0"
                 └─ [26] "Fan_Holders"   T=[-300.0008, 0, 0]  -> mesh[12] "Fan_Holders_main_material_0"
```

*(Note: Structural parent nodes `[4..26]` carry `R=[-0.7071, 0, 0, 0.7071]`, `S=[100, 100, 100]`, combining with `[1]`'s `0.01` matrix to yield millimeter-scale world bounds.)*

**Independently Addressable Component Assessment:**
- **`YES` for major exterior & semi-exterior hardware groups:** `Fan_Front`, `Fan_Back`, `Metal_Case`, `Plastic_Cover`, `Radiator` (`3` material sub-meshes), `IO_Plate`, `Ports`, `Pin_Connector`, `Fan_Holders`, `VRM`, and `PCB` can each be queried directly by exact Three.js `Object3D` node name (`getObjectByName`) without requiring Blender mesh splitting.
- **Pivot Ownership:** `Fan_Front` (`node[18]`) and `Fan_Back` (`node[12]`) have **true centered local rotor pivots** (`T=[-9373.76, 2660, 0]` and `T=[8739.01, -2660, 0]` in FBX pre-scaled space), allowing clean independent axial spinning. Static body groups (`Metal_Case`, `Radiator`, `PCB`, etc.) share the card's assembly origin around `[-300, 0, 0]`.
- **Internal Architecture Boundary (`[VERIFIED]`):** Although `PCB` (`786` tris) and `VRM` (`3,290` tris) exist as named structural nodes, their minimal geometry is strictly low-detail mechanical carrier/exterior filler for vents and gaps — **the model does NOT provide an authentic inspectable `AD102` silicon die, GDDR6X layout, or full internal board trace cutaway**. Chapter 04's *External Geometry Honesty Rule* remains mandatory.

### 2.3 Mesh & Geometry Inventory (`127,184` Vertices / `195,309` Triangles)

| Mesh Index | Component Node & Mesh Name | Material | Vertices | Triangles | Attributes Present |
| --- | --- | --- | ---: | ---: | --- |
| `0` | `PCB_main_material_0` | `main_material` | `506` | `786` | `POSITION`, `NORMAL`, `TANGENT`, `UV0`, `UV1`, `UV2` |
| `1` | `VRM_main_material_0` | `main_material` | `3,501` | `3,290` | `POSITION`, `NORMAL`, `TANGENT`, `UV0`, `UV1`, `UV2` |
| `2` | `IO_Plate_main_material_0` | `main_material` | `8,659` | `13,364` | `POSITION`, `NORMAL`, `TANGENT`, `UV0`, `UV1`, `UV2` |
| `3` | `Ports_main_material_0` | `main_material` | `5,501` | `4,498` | `POSITION`, `NORMAL`, `TANGENT`, `UV0`, `UV1`, `UV2` |
| `4` | `Fan_Back_main_material_0` | `main_material` | `5,125` | `8,246` | `POSITION`, `NORMAL`, `TANGENT`, `UV0`, `UV1`, `UV2` |
| `5` | `Plastic_Cover_main_material_0` | `main_material` | `9,366` | `16,250` | `POSITION`, `NORMAL`, `TANGENT`, `UV0`, `UV1`, `UV2` |
| `6` | `Metal_Case_main_material_0` | `main_material` | `26,226` | `47,868` | `POSITION`, `NORMAL`, `TANGENT`, `UV0`, `UV1`, `UV2` |
| `7` | `Fan_Front_main_material_0` | `main_material` | `5,097` | `8,211` | `POSITION`, `NORMAL`, `TANGENT`, `UV0`, `UV1`, `UV2` |
| `8` | `Radiator_radiator_1_0` | `radiator_1` | `12,403` | `18,414` | `POSITION`, `NORMAL`, `TANGENT`, `UV0`, `UV1` |
| `9` | `Radiator_radiator_2_0` | `radiator_2` | `26,532` | `41,788` | `POSITION`, `NORMAL`, `TANGENT`, `UV0`, `UV1` |
| `10` | `Radiator_radiator_3_0` | `radiator_3` | `16,518` | `22,770` | `POSITION`, `NORMAL`, `TANGENT`, `UV0`, `UV1` |
| `11` | `Pin_Connector_main_material_0` | `main_material` | `2,914` | `2,448` | `POSITION`, `NORMAL`, `TANGENT`, `UV0`, `UV1`, `UV2` |
| `12` | `Fan_Holders_main_material_0` | `main_material` | `4,836` | `7,376` | `POSITION`, `NORMAL`, `TANGENT`, `UV0`, `UV1`, `UV2` |
| **Total** | **`13` Meshes / `13` Primitives** | **`4` Materials** | **`127,184`** | **`195,309`** | *(Note: `Radiator` = `82,972` tris / `42.5%` of total)* |

*(Sketchfab API's `101,526` pre-conversion vertex count expands to `127,184` split glTF vertices at hard normal/UV seams during `.fbx -> .glb` compilation, while triangle count remains exact at `195,309`.)*

### 2.4 World Bounding Box, Scale & Origin Offset Analysis (`[VERIFIED]`)

- **World Minimum Corner (`[X, Y, Z]`):** `[-33.11480, -149.49516, -91.93513]`
- **World Maximum Corner (`[X, Y, Z]`):** `[+29.48406, +169.39265, +61.65382]`
- **World Dimensions (`W × H × D`):** **`62.60 × 318.89 × 153.59` units** — matches real-world RTX 4090 Founders Edition millimeter proportions (`~304+ × 137+ × 61 mm` incl. PCIe fingers/bracket), meaning **raw glTF scale is millimeter-scale (~`319` units tall) rather than meter-scale (`0.32 m`), and the card stands vertically upright along `+Y`**.
- **Computed Bounding-Box Center:** `[-1.81537, +9.94874, -15.14066]`
- **Origin Offset Distance:** **`18.21` units** (`~5.7%` of longest axis) away from world origin `(0, 0, 0)`.
- **Engineering Consequence:** Prototype `04AB` **must** apply deterministic scale normalization (e.g., scaling by `1 / 319` or normalized unit bounding diameter) inside `@react-three/drei` `<Center precise>` (or Three.js `Box3`) so `OrbitControls` orbits around the true visual mass center without camera wobble or extreme far/near plane clipping.

### 2.5 Material & Texture Inventory (`4` Materials, `13` PNG Images — ALL `4096 × 4096`)

All `4` materials use `alphaMode: "OPAQUE"` and `doubleSided: true` with `pbrMetallicRoughness` (`metalness` + `roughness` + `occlusion` packed ORM maps):

| Material (`idx`) | Linked Meshes | Image Slots & Dimensions (`[VERIFIED]` PNG IHDR) | Compressed Binary Size | Est. Uncompressed GPU VRAM (`RGBA8 + Mipmaps`) | Optimization Finding |
| --- | --- | --- | ---: | ---: | --- |
| **`main_material`** (`0`) *(incl. `emissiveFactor: [1,1,1]`)* | `PCB`, `VRM`, `IO_Plate`, `Ports`, `Fans`, `Covers`, `Metal_Case`, `Pin_Connector`, `Fan_Holders` | `img[0]` `baseColor` (`4096×4096` PNG)<br>`img[1]` `ORM` (`4096×4096` PNG)<br>`img[2]` `emissive` (`4096×4096` PNG)<br>`img[3]` `normal` (`4096×4096` PNG) | `1,533.9 KB`<br>`10,797.7 KB`<br>`21.8 KB`<br>`5,968.6 KB` | `85.33 MB`<br>`85.33 MB`<br>`85.33 MB`<br>`85.33 MB` | Hero shroud surface (`img[0..3]`). `img[2]` emissive accent is tiny on disk (`21.8 KB`) yet wastes `85.33 MB` VRAM uncompressed. |
| **`radiator_1`** (`1`) | `Radiator_radiator_1_0` | `img[4]` `baseColor` (`4096×4096` PNG)<br>`img[5]` `ORM` (`4096×4096` PNG)<br>`img[6]` `normal` (`4096×4096` PNG) | `25.8 KB`<br>`13,081.0 KB`<br>`8,147.9 KB` | `85.33 MB`<br>`85.33 MB`<br>`85.33 MB` | `img[4]` (`25.8 KB`) is near-uniform albedo wasting `85.33 MB` VRAM; internal fin normal/ORM maps are oversized at 4K. |
| **`radiator_2`** (`2`) | `Radiator_radiator_2_0` | `img[7]` `baseColor` (`4096×4096` PNG)<br>`img[8]` `ORM` (`4096×4096` PNG)<br>`img[9]` `normal` (`4096×4096` PNG) | `26.9 KB`<br>`11,561.9 KB`<br>`6,844.3 KB` | `85.33 MB`<br>`85.33 MB`<br>`85.33 MB` | Same pattern: `img[7]` (`26.9 KB`) bloats to `85.33 MB` GPU VRAM at runtime if unresized. |
| **`radiator_3`** (`3`) | `Radiator_radiator_3_0` | `img[10]` `baseColor` (`4096×4096` PNG)<br>`img[11]` `ORM` (`4096×4096` PNG)<br>`img[12]` `normal` (`4096×4096` PNG) | `31.4 KB`<br>`10,781.9 KB`<br>`6,456.9 KB` | `85.33 MB`<br>`85.33 MB`<br>`85.33 MB` | Same pattern: `img[10]` (`31.4 KB`) bloats to `85.33 MB` GPU VRAM unless resized/compressed. |
| **Total Texture Cost** | **`13` Images (`4` Materials)** | **`13 × 4096×4096` Uncompressed PNGs** | **`73.52 MB`** | **`1,109.33 MB` (`~1.11 GB`)** | **BLOCKING ISSUE FOR RAW BROWSER USE.** Mandatory resize + KTX2/WebP before web integration. |

### 2.6 UV Integrity Audit (`[VERIFIED]`)
- **Primary `TEXCOORD_0` Quality:** Scanning every single `TEXCOORD_0` vertex across all `13` meshes (`127,184` vertices / `195,309` triangles) confirms:
  - **`0` `NaN` or `Infinity` coordinates.**
  - **`0` vertices outside normalized `[0, 1]` UV bounds** (strictly within `[0.0005, 0.9995]`; clean non-overlapping UV atlas packing across `main_material` components).
  - **`0` degenerate zero-area UV triangles** (`100%` valid UV triangle areas).
- **Redundant UV Channels:** All `13` meshes carry `TEXCOORD_1` and `10` carry `TEXCOORD_2`, totaling **`1.52 MB`**, yet all `4` materials strictly reference **`texCoord: 0`**. Safe to remove during non-destructive optimization.

### 2.7 Animation Audit (`[VERIFIED]`)
- **Animations Found:** `1` animation clip named **`"Takeoff Mode"`**.
- **Channels (`2` targets):**
  - Channel `0` -> `node[12]` **`Fan_Back`**, path `rotation`, `LINEAR`, `40` keyframes, `t = 0.0167s .. 0.6667s` (`duration = 0.65s`), seamless loop (`firstVal === lastVal: [-0.7071, 0, 0, 0.7071]`).
  - Channel `1` -> `node[18]` **`Fan_Front`**, path `rotation`, `LINEAR`, `40` keyframes, `t = 0.0167s .. 0.6667s` (`duration = 0.65s`), seamless loop.
- **Prototype Value:** Both fans can spin smoothly when enabled cleanly under user inspection, or remain paused by default under `<Canvas frameloop="demand">` and `prefers-reduced-motion: reduce` (`AC-010`) so idle GPU utilization stays near zero.

### 2.8 Multi-Angle Defect Check
- **`[VERIFIED — Geometry/Material Flags & Sketchfab Official Render]`:**
  - Zero `alphaMode: "BLEND"` transparency sorting hazards (`100%` `OPAQUE`).
  - `NORMAL` and `TANGENT` attributes present on all `13` meshes, with `doubleSided: true` preventing vanishing thin radiator fins from grazing rear angles.
  - Zero broken UVs (`0` NaN, `0` out-of-range, `0` degenerate UV tris).
  - Visual inspection of official render confirms crisp X-frame, `RTX 4090` & `GEFORCE RTX` markings, PCIe gold fingers, and I/O bracket alignment.
- **`[UNTESTED]`:** Full real-time WebGL inspection rotating interactively across all 6 faces (underside PCIe edge, rear I/O ports, top 16-pin connector) inside a live browser `<Canvas>` was not executed during Task 50 (Chrome DevTools automation was blocked; R3F prototyping is out of scope) and must be executed as Prototype `04AB`'s first visual verification gate.

---

## 3. Non-Destructive Optimization Plan (`[ESTIMATE]` Projections)

Keep **`C:\SILICON\media-sources\ch04\geforce_rtx_4090_founders_edition.glb`** permanently untouched as the archival master. When Prototype `04AB` is authorized, generate an optimized derivative into `public/media/ch04/rtx-4090-fe-opt.glb` via `@gltf-transform/cli` (Context7-verified workflow — **no Blender required**):

1. **Structural Cleanup & Attribute Pruning:**
   - Remove unused `TEXCOORD_1` and `TEXCOORD_2` (`-1.52 MB` buffer savings, zero visual impact) via `prune` / attribute strip (`keep` `TEXCOORD_0` only).
   - Keep `NORMAL`, `POSITION`, `TANGENT`, `TEXCOORD_0`, and both fan `rotation` channels (`"Takeoff Mode"`).
2. **Tiered Texture Resizing (Eliminating the `1.11 GB` VRAM Bottleneck):**
   - `main_material` hero maps (`img[0]` baseColor, `img[1]` ORM, `img[3]` normal): downsample `4096 -> 2048 × 2048` (`4×` pixel & VRAM reduction per map while retaining razor-sharp `RTX 4090` backplate typography at close-up).
   - `main_material` `img[2]` emissive accent: downsample `4096 -> 1024 × 1024` or `512 × 512`.
   - `radiator_1..3` `ORM` + `normal` (`img[5,6,8,9,11,12]`): downsample `4096 -> 1024 × 1024` (internal fin stacks do not need `4K` maps).
   - `radiator_1..3` near-flat `baseColor` maps (`img[4,7,10]`, each ~`26–31 KB` PNG): downsample `4096 -> 256 × 256` or `512 × 512` (saves `~255 MB` VRAM alone with zero visual difference).
3. **Texture Compression (`KTX2` Primary vs `WebP` Fallback):**
   - **Recommended Production Choice — `KTX2` Basis Universal:** Apply `gltf-transform uastc` (`--level 4 --rdo --zstd 18`) to `normalTexture` and `metallicRoughness`/`occlusionTexture`, plus `gltf-transform etc1s` (`--quality 255`) to `baseColorTexture` and `emissiveTexture` (paired with Three.js `KTX2Loader` + local `/basis/` transcoder in `public/`). Unlike PNG/WebP, **KTX2 stays compressed inside GPU VRAM** (`~4–8×` smaller GPU memory footprint!).
   - **Lightweight Prototype Option — `WebP`:** If rapid prototyping starts without Basis transcoders, `--texture-compress webp` shrinks download size drastically, while `2048/1024/256` resizing keeps decoded RGBA GPU VRAM bounded around `~120–150 MB`.
4. **Geometry Compression & Simplification Assessment:**
   - **Compression:** Prefer **`Meshopt` (`EXT_meshopt_compression`)** via `gltf-transform meshopt --level medium` (preserves smooth transform/fan playback compatibility and yields fast WASM decode), OR **`Draco` (`edgebreaker`)** (`9.58 MB` geometry -> **`~1.5–2.5 MB` `[ESTIMATE]`**).
   - **Simplification (`195,309` tris):** **Not required for initial desktop Prototype `04AB`** (`195K` tris across `13` draw calls and `4` opaque materials is well within desktop GPU headroom). Revisit optional `radiator_1..3` decimation (`82,972 -> ~35,000–45,000` tris) only if DevTools throttling during Prototype `04AB` reveals mobile/laptop bottlenecks.
5. **Mesh Separation:** **NOT REQUIRED** — all `11` hardware parts (`Fan_Front`, `Fan_Back`, `Metal_Case`, `Plastic_Cover`, `Radiator`, `IO_Plate`, `Ports`, `Pin_Connector`, `Fan_Holders`, `VRM`, `PCB`) already exist as individually named nodes.

### Estimated Optimized Size & Runtime Footprint Summary

| Metric | Raw Acquired `.glb` (`[VERIFIED]`) | Target Optimized `WebP + Meshopt` (`[ESTIMATE]`) | Target Production `KTX2 + Meshopt` (`[ESTIMATE]`) |
| --- | ---: | ---: | ---: |
| **Total Download `.glb` Size** | `83.12 MB` (`87,152,456 B`) | **`~4.5 – 8.5 MB`** | **`~6.0 – 10.5 MB`** |
| **GPU Texture VRAM (`RGBA` / Compressed)** | `1,109.33 MB` (`~1.11 GB`) | **`~115 – 155 MB`** *(resized RGBA decoded)* | **`~25 – 55 MB`** *(GPU-compressed UASTC/ETC1S)* |
| **Draw Calls / Materials** | `13` primitives / `4` materials | `13` primitives / `4` materials | `13` primitives / `4` materials |
| **Triangles** | `195,309` tris | `195,309` tris *(optional decimation later)* | `195,309` tris |

---

## 4. Prototype `04AB` Readiness Evaluation

| Prototype `04AB` Capability | Assessment | Engineering Requirement / Note |
| --- | --- | --- |
| **Free Rotation (`04A`)** | **Supported (after normalization)** | Wrap root in `<Center precise>` to eliminate the `18.21`-unit world center offset so orbit rotation stays centered on the GPU shroud. |
| **Zoom (`04A`)** | **Supported** | Clean UV/PBR shroud, chamfered `Metal_Case` edges, `Radiator` fins, `Ports`, and `Pin_Connector` hold up well under tight close-ups once `main_material` stays `2048px`. Clamp `minDistance` safely outside normalized bounding box. |
| **Camera Framing (`04A` / `04B`)** | **Supported (needs root transform normalization)** | Raw model arrives standing vertically upright along `+Y` in millimeter scale (`62.6 × 318.9 × 153.6`). Apply uniform scale normalization (`~1 / 319`) and clean rest orientation rotation once on the wrapper `<group>`. |
| **Scroll-Driven Camera Choreography (`04B`)** | **Supported** | `4` opaque materials and `13` cleanly structured meshes keep GPU draw calls low, allowing responsive GSAP ScrollTrigger camera scrubbing under `<Canvas frameloop="demand">` once textures are compressed. |
| **Contextual Hotspot Placement (`04A` / `04B`)** | **Strongly Supported** | Dedicated named nodes (`Metal_Case`, `Radiator`, `Fan_Front`, `Fan_Back`, `IO_Plate`, `Ports`, `Pin_Connector`, `VRM`, `PCB`) make bounding-box anchor computation and `4` editorial hotspots (`Envelope`, `Flow-Through Cooling`, `Host PCIe / Display I/O`, `16-Pin Power & Backplate`) straightforward. |

### Identified Asset & Experience Limitations
1. **Unusable Raw Asset Weight (`[VERIFIED]` Blocker Until Pipeline Runs):** `83.12 MB` `.glb` with `1.11 GB` uncompressed GPU VRAM (`13 × 4K` PNGs) must never be copied raw into `public/` or served to end users.
2. **Coordinate Scale, Upright Orientation & Origin Offset (`[VERIFIED]`):** Raw bounding dimensions (`62.6 × 318.9 × 153.6`, centered `18.21` units from origin) require programmatic normalization before setting `OrbitControls` distances and GSAP camera keyframes.
3. **External-Only Representation (`[VERIFIED]`):** Minimal `PCB` (`786` tris) and `VRM` (`3,290` tris) cannot be used for an authentic `AD102` silicon die exploded view; Chapter 04 Act 2 remains 2D `Technical Interpretation` SVG schematics.
4. **Non-Commercial License Bound (`[VERIFIED]`):** Strict `CC BY-NC 4.0` compliance requires non-commercial SILICON distribution and mandatory visible/credits-page attribution (`Alexander Ershov / exéla`).
5. **Unverified Live WebGL Multi-Angle Pass (`[UNTESTED]`):** Interactive browser orbit inspection of bottom/PCIe and rear I/O normals inside R3F must be performed immediately upon Prototype `04AB` scaffold setup.

---

## 5. Final Readiness Verdict

### **`READY WITH LIMITATIONS`**

**Justification:**
The officially acquired **GeForce RTX 4090 Founders Edition** `.glb` archive (`C:\SILICON\media-sources\ch04\geforce_rtx_4090_founders_edition.glb`, `83.12 MB`) is verified authentic (`exéla` `CC BY-NC 4.0`), structurally clean (`13` named hardware meshes including independently pivoted `Fan_Front` and `Fan_Back` with `"Takeoff Mode"` rotation animation, `4` opaque PBR materials, zero `TEXCOORD_0` UV errors), and eligible for SILICON's non-commercial documentary. It is **fit to advance into Prototype `04AB` preparation**, subject to **three non-negotiable engineering prerequisites** before UI integration:
1. Run the non-destructive `@gltf-transform/cli` optimization pass (pruning unused `UV1/UV2`, resizing `13 × 4K` maps to `2K / 1K / 256px`, and compressing via `KTX2`/`WebP` + `Meshopt`/`Draco`) — preserving the original file untouched in `media-sources/ch04/`.
2. Normalize scale (`~1/319`), card orientation, and bounding center (`<Center precise>`) to eliminate the `18.21`-unit origin offset.
3. Perform a 6-side multi-angle WebGL normal/shading check as the very first visual checkpoint inside the Prototype `04AB` harness.
