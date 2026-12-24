# SILICON — Chapter 04 PCB Local Asset Inspection & Integration Proposal

- **Status:** `INSPECTION COMPLETE — INTEGRATION PENDING CREATIVE DIRECTOR DECISION`
- **Date Verified:** `2026-12-25`
- **Workspace:** `C:\SILICON` (`main` branch, non-commercial scope)
- **Inspected Asset:** `media-sources/ch04/pcb_nvidia_rtx_4090_graphic_card.glb`
- **Governing References:** [CHAPTER_04_3D_ASSET_RESEARCH.md](./CHAPTER_04_3D_ASSET_RESEARCH.md), [CHAPTER_04_RTX4090_ASSET_INSPECTION.md](./CHAPTER_04_RTX4090_ASSET_INSPECTION.md), [ASSET_ATTRIBUTION_REGISTRY.md](./ASSET_ATTRIBUTION_REGISTRY.md), [PRD.md](../01-product/PRD.md) (`PRD-CONTENT-002`, `PRD-FUNC-006`, `OD-011`).

---

## 1. Local Asset Discovery & Integrity Verification

Inspection of `C:\SILICON\media-sources\ch04\` confirmed exactly two unmodified archives and zero naming ambiguity:

| File | Byte Size | Last Modified | SHA-256 Digest | Role |
| --- | --- | --- | --- | --- |
| `geforce_rtx_4090_founders_edition.glb` | `87,152,456` (`83.12 MiB`) | `2026-12-24 21:09:17` | `5308577DB5629258B0FEED3896F265BC1774FD2D6E696A159B3A5A9D93C270D4` | Active Chapter 04 FE Exterior (Task 50 baseline unchanged) |
| `pcb_nvidia_rtx_4090_graphic_card.glb` | `193,929,536` (`184.95 MiB`) | `2026-12-25 00:00:51` | `D1186EE0D00203FF5D20D8003B320872958DF6DE79AEAF371FA135B3F66B6494` | Newly supplied PCB specimen candidate (read-only audit) |

### Archive & Embedded glTF Metadata
- **Format:** glTF `2.0` Binary (`.glb`), single binary file (no external `.bin`/image sidecars).
- **GLB Header:** `magic = "glTF"`, `version = 2`, `totalLen = 193,929,536` bytes, JSON chunk = `3,031,316` bytes (`~2.89 MiB` JSON tree alone).
- **Generator:** `Sketchfab-15.49.0`.
- **Extensions Used:** `KHR_materials_specular` (zero `extensionsRequired`).
- **Embedded `asset.extras`:**
  - `author`: `damongraphics (https://sketchfab.com/damongraphics)`
  - `license`: `CC-BY-4.0 (http://creativecommons.org/licenses/by/4.0/)`
  - `source`: `https://sketchfab.com/3d-models/pcb-nvidia-rtx-4090-graphic-card-0eeef36c440f44f586501532dd61bba0`
  - `title`: `PCB NVIDIA RTX 4090 Graphic Card`

---

## 2. Direct Technical Inspection (Actual Measured Properties)

Inspection was performed directly against the local `.glb` binary JSON/accessor/image headers without estimation:

### Geometry & Draw-Call Totals
- **Scenes:** `1` (`nodes`: `6,888`)
- **Meshes / Indexed Primitives:** `2,979` meshes (`2,979` indexed primitives, `0` non-indexed) — **every mesh triggers a separate draw call (`2,979` draw calls)**
- **Vertices:** `3,417,907`
- **Triangles:** `5,860,546`
- **Animations:** `0`

### Node Hierarchy & Component Separation Assessment
- Scene root (`Sketchfab_model` → `f3122259d44f4303ae917e52e86fb630.fbx` → `RootNode`) contains an unused `CINEMA_4D_Editor` camera node and a hero assembly node **explicitly named `RTX_3090`** (`node #5`, `97` children):
  - `Plane_1` (`2` meshes, `79,488` tris): main substrate board & mapped metallics (`material`, `Mat_1`).
  - `Plate` (`1` mesh `Boole_OctUniversal3_1_0`, `16,998` tris): I/O bracket / retention plate.
  - `PCB_Objekte` (`790` meshes, **`2,985,212` tris**): `47` `Cube_*` blocks plus **`740` `Cube_Instance_*` SMD blocks rendered at `4,032` tris each** (`2,983,680` tris).
  - `Cube_999` / `Cube_1..71` / `Cube_999_2..20` (~`85` children under `RTX_3090`): mostly `448`-tri blocks (vrm/inductor/header forms).
  - `fFront` (`2,090` meshes, **`2,734,812` tris**): Voronoi/Cinema 4D MoGraph `Fracture` & `Fracture_1..999_492` nodes (`352`–`4,032` tris each).
- **Component Identification Finding:**
  - **None of the major subsystems carry semantic node names** (there are no named nodes for `GPU_Die`, `GDDR6X`, `VRM`, `PCIe`, or `Power_Connector`).
  - The bare GPU die artwork (`img[4]`), front/back silkscreened pads & PCIe/NVLink fingers (`img[0]`, `img[2]`), I/O bracket (`Plate`), and top-mounted capacitors/inductors/VRAM packages (`PCB_Objekte`, `fFront`, `Cube_*`) exist as physically distinct geometry regions, so an experienced 3D artist/tool script can identify and re-group major components by spatial bounds & material index — **however, semantic node labels and part cleanup do not exist out-of-the-box**.

### Materials, Textures & UV Integrity
- **Materials:** `23` (`doubleSided: true` on all `23`), converted from Cinema 4D **Octane Render** (`OctGlossy*`, `OctUniversal*`, `material`, `Mat_1`, `Mat_1_1`, `Cube_Instance_739__0`, `Mat_2`).
  - `18` un-textured factor-only materials (`baseColorFactor` + `roughnessFactor` mostly low-roughness `0.035–0.29`, plus diffuse plastics at `0.48–0.62`).
  - `3` textured materials (`material`, `Mat_1`, `Mat_1_1`) carrying `5` embedded `4096 × 4096` PNG images.
- **Textures / Images:** `5` PNG images (`10.68 MiB` encoded inside GLB):
  - `img[0]` (`baseColor` for `material` — backside PCB & silkscreen): `4096 × 4096`, `5,113.2 KB`, `~85.3 MB` GPU RGBA+mips
  - `img[1]` (`metallicRoughness` for `material`): `4096 × 4096`, `571.6 KB`, `~85.3 MB` GPU RGBA+mips
  - `img[2]` (`baseColor` for `Mat_1` — front PCB w/ `GIGABYTE` silkscreen, VRAM pads, NVLink/PCIe traces): `4096 × 4096`, `3,058.6 KB`, `~85.3 MB` GPU RGBA+mips
  - `img[3]` (`metallicRoughness` for `Mat_1`): `4096 × 4096`, `677.8 KB`, `~85.3 MB` GPU RGBA+mips
  - `img[4]` (`baseColor` for `Mat_1_1` — bare GPU die laser marking): `4096 × 4096`, `1,515.0 KB`, `~85.3 MB` GPU RGBA+mips
  - **Total Estimated GPU Texture VRAM Alone:** **`~426.6 MB`** (uncompressed RGBA + mipmaps, before geometry buffers).
- **UV Integrity:** `0` missing-`TEXCOORD_0` primitives (`2,979 / 2,979` have UVs); `5` primitives exhibit normalized UVs slightly outside `[0, 1]` (tiling/wrap-dependent).
- **Scale & Pivot Origin:**
  - World bounding box: `min [-8.8664, -8.4436, -7.4365]`, `max [9.1309, 9.1792, 6.9658]` → size **`[17.9973, 17.6228, 14.4023]`** (non-meter arbitrary export units, tilted diagonally inside C4D scene space).
  - Bounding-box center offset from world origin `[0, 0, 0]`: `[+0.1322, +0.3678, -0.2353]` (`offset length: 0.4562`). Requires runtime/offline centering + rotation normalization before presentation.

---

## 3. Critical Hardware Accuracy, License & Provenance Findings

1. **Physical Hardware Mismatch (`PRD-CONTENT-002` / `PRD-FUNC-006` Gate):**
   Direct inspection of embedded textures and scene hierarchy confirms this asset **physically models an Ampere `GeForce RTX 3090` AIB (Gigabyte) PCB — NOT an Ada Lovelace `RTX 4090` PCB**:
   - **Scene hierarchy root:** Named **`RTX_3090`** (`node #5`).
   - **Silicon Die Texture (`img[4]`):** Clearly stamped **`NVIDIA`** / **`GA102-300-A1`** (RTX 3090 silicon die; RTX 4090 uses **`AD102`**).
   - **Board Layout & Markings (`img[0]`, `img[2]`):** **`GIGABYTE`** silkscreen, top **NVLink** edge finger connector (removed on RTX 4090), dual 8-pin legacy power layout (vs RTX 4090 `12VHPWR`), and `24`-module double-sided memory footprint (`12` front pads + `12` back pads; RTX 4090 uses `12` single-sided pads).
   - **Required Editorial Constraint:** Under SILICON accuracy standards, this asset **must never be presented or labeled as an "RTX 4090 PCB"**. Using it requires either (a) Creative Director decision to label it honestly (e.g., as an **RTX 3090 (`GA102`) PCB Reference**), or (b) sourcing an authentic `AD102` RTX 4090 PCB instead.

2. **License & Authorship Risk Assessment:**
   - **Declared Creator & License:** `damongraphics` declares **`CC BY 4.0`** (permits commercial & non-commercial use with attribution, including modifications).
   - **Provenance Uncertainty:** Although Sketchfab lists `damongraphics` under `CC BY 4.0`, the internal file retains Cinema 4D German object naming (`PCB_Objekte`), MoGraph fracture nodes (`Fracture_999_*`), and an **`RTX_3090`** root that contradicts the Sketchfab upload title **`PCB NVIDIA RTX 4090 Graphic Card`**. `CC BY 4.0` reflects only the uploader's claim, not independently verified original authorship or third-party trademark clearance for `NVIDIA` / `GA102` / `GIGABYTE` silkscreens. Asset remains **NOT cleared for production** without explicit Creative Director sign-off on identity & provenance risk.

---

## 4. Optimization Feasibility & Non-Destructive Pipeline Recommendation

| Metric | Raw Measured Archive | Target Web Budget | Primary Optimization Method |
| --- | --- | --- | --- |
| File size | `184.95 MiB` | `~4–8 MiB` | Mesh decimation/instancing + WebP + Meshopt |
| Triangles | `5,860,546` | `<= 180K–220K` | Replace/decimate `4,032`-tri chamfered SMD cubes |
| Draw calls / meshes | `2,979` | `<= 16–24` | Spatial merge by material & semantic hardware group |
| Texture memory (VRAM) | `~426.6 MB` (`5 × 4K` PNG) | `< 80 MB` | Downscale `4K → 2K` (`baseColor`) & `1K` (`ORM`/`die`) + WebP |

**Recommended Two-Stage Pipeline (Non-Destructive — Original Archive Untouched):**
1. **Stage 1 — Blender Preprocessing (Authoring Gate Required):**
   - Remove `CINEMA_4D_Editor` helper node.
   - Normalize world scale & flatten board horizontal orientation around `[0, 0, 0]`.
   - Batch/decimate the ~`1,370` over-subdivided `4,032`-tri SMD instances (`Cube_Instance_*` and `Fracture_*` accounting for `97.5%` of all triangles) and join meshes cleanly by material + hardware role into ~`8` semantic named groups: `GPU_Package_Die`, `GDDR6X_Modules`, `VRM_Stages`, `SMD_Capacitors`, `PCIe_Edge`, `Power_Headers`, `IO_Bracket`, and `PCB_Substrate`.
2. **Stage 2 — `@gltf-transform/cli` Web Packaging (Already Installed):**
   - Apply `dedup`, `prune`, `flatten` (clean parent matrices), `resize` (`img[0]/img[2]` to `2048×2048`, `img[1]/img[3]/img[4]` to `1024×1024`), `webp`, `meshopt`, plus `mat.onBeforeCompile` monochrome satin calibration (balancing Octane `0.035–0.17` ultra-gloss metals in runtime).

---

## 5. Proposed PCB Integration Architecture (`EXTERIOR | PCB`) — Proposal Only

Do **not** build a separate technical dashboard or duplicate `<Canvas>`. Integrate cleanly inside the existing `ChapterFourPrototypeFoundation` stage:

1. **Shared Interaction & Specimen Config Contract:**
   - Reuse [annotationTypes.ts](file:///C:/SILICON/src/features/chapterFourPrototype/annotationTypes.ts) (`HardwareSpecimenConfig`) without any numerical badges (`indexLabel` never rendered; floating headings display component names directly, e.g. `GPU PACKAGE`, `MEMORY ARRAY`, `VRM POWER DELIVERY`, `CAPACITORS & FILTERING`, `PCIE INTERFACE`, `POWER CONNECTOR`).
   - Add an optional camera block per specimen (`heroCameraPos`, `heroCameraTarget`, `introStartCameraPos`, `minZoomDistance`, `maxZoomDistance`, `groundingShadowScale`, `groundingShadowY`) so `EXTERIOR` (3/4 angled enclosure + fan animation) and `PCB` (higher oblique overhead 3/4 view maximizing die/VRM readability) each land in their bespoke hero framing on switch and on `RESET`.
2. **Minimal Specimen Switcher (`EXTERIOR | PCB`):**
   - Restrained editorial toggle positioned quietly below the upper-left title block or alongside upper-right utilities (`EXTERIOR | PCB`), matching `RESET` hairline typography (`var(--font-tech)`, uppercase tracking).
   - Switching specimens cross-fades lighting slightly, disposes the inactive GLTF GPU buffers via `disposeObject3D` + `useGLTF.clear(previousUrl)` cleanly, clears any pinned annotation, and animates smoothly to the target specimen's `heroCameraPos` via the unified GSAP camera controller (preserving OrbitControls + GSAP zoom + spherical Reset ownership).
3. **Prerequisite Gates Before Writing Code:**
   - (a) Creative Director decision on accurate hardware labeling (`RTX 3090 / GA102` vs sourcing an `AD102` RTX 4090 PCB) & `damongraphics` provenance acceptance.
   - (b) Authorized Blender mesh consolidation & `gltf-transform` export into `public/media/ch04/` alongside updated `ASSET_ATTRIBUTION_REGISTRY.md` entry.
