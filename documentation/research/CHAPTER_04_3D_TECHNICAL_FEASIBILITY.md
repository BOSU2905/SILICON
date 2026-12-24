# SILICON — Chapter 04 3D Technical Feasibility & Pipeline Specification

- **Status:** `PROPOSED`
- **Version:** `0.1`
- **Date:** `2026-12-24`
- **Scope:** Technical feasibility assessment and implementation pipeline proposal for **Chapter 04 — *The Architecture*** (**Prototype `04AB`**) inside `C:\SILICON` (`main` branch). Research documentation only — zero packages installed and zero application code modified.
- **Governing Anchors:** [TECHNICAL_ARCHITECTURE.md](../04-architecture/TECHNICAL_ARCHITECTURE.md) (`APPROVED v1.0`), [ENVIRONMENT_STRATEGY.md](../04-architecture/ENVIRONMENT_STRATEGY.md) (`APPROVED v1.1`), [PRD.md](../01-product/PRD.md) (`PRD-TECH-001..005`, `PRD-PERF-001..005`, `AC-004`, `AC-009`, `AC-010`, `OD-009`, `OD-010`), [CHAPTER_04_EXPERIENCE_SPECIFICATION.md](./CHAPTER_04_EXPERIENCE_SPECIFICATION.md), and [CHAPTER_04_3D_ASSET_RESEARCH.md](./CHAPTER_04_3D_ASSET_RESEARCH.md).

> **Epistemic Classification Discipline:**
> - **`[VERIFIED]`** — Confirmed directly against workspace files (`package.json`), Sketchfab API v3 responses, or Context7 official library documentation (`@react-three/fiber`, `@react-three/drei`, `three`, `@gltf-transform/cli`).
> - **`[ESTIMATE]`** — Engineering calculation derived from verified geometry/texture counts pending runtime measurement.
> - **`[ASSUMPTION / UNVERIFIED]`** — Structural property inside downloadable `.glb` archives that cannot be proven until an authorized, authenticated asset download is inspected locally.
> - **`[UNTESTED]`** — Runtime performance metric awaiting Prototype `04AB` execution on Vite production `preview` (`OD-010`).

---

## 1. Three.js & React Three Fiber Feasibility (`[VERIFIED]`)

- **React 19 Version Compatibility (`[VERIFIED]`):** Workspace `package.json` runs **`react@^19.3.1`**, **`react-dom@^19.3.1`**, **`gsap@^3.15.1`**, **`@gsap/react@^2.1.2`**, **`vite@^8.4.4`**, and **`typescript@^7.0.2`**. Per Context7-verified official `@react-three/fiber` documentation:
  - **`@react-three/fiber@9`** pairs specifically with **`react@19`** (`@react-three/fiber@8` supports `react@18` only and is incompatible).
  - Recommended future Prototype `04AB` dependency set: `three`, `@types/three`, `@react-three/fiber@^9`, and `@react-three/drei` (version matching R3F v9). **`@gltf-transform/cli`** (Node CLI) can be run ad hoc offline during asset preparation without entering runtime production dependencies.
- **Authorization Gate (`[VERIFIED]` — `PRD-TECH-004`, `ARCH-013`):** Zero 3D libraries are currently installed. Installing `three` or `@react-three/fiber` requires explicit Creative Director approval as an experience-affecting dependency before Prototype `04AB` starts.
- **Strict Chunk Isolation (`[VERIFIED]`):** Wrapping Chapter 04's 3D viewport stage in `React.lazy(() => import(...))` guarantees Vite isolates `three`, R3F, and Drei into async chunks loaded **only** when Chapter 04 mounts — keeping Opening and Chapters 01–03 free of WebGL JavaScript weight.

---

## 2. GLB / GLTF Pipeline & Mesh/Material Audit Feasibility

### 2.1 Transport & Decoder Support (`[VERIFIED]`)
- Single-binary **`.glb` (`glTF 2.0`)** stored cleanly under `public/media/ch04/` (or imported with Vite `assetsInclude: ['**/*.glb']`) is the required runtime delivery format — avoiding fragmented external `.bin`/`.png` requests and HTTP path fragility.
- Three.js `GLTFLoader` natively integrates Context7-verified compression decoders:
  - **`DRACOLoader` (`KHR_draco_mesh_compression`)** or **`MeshoptDecoder` (`EXT_meshopt_compression`)** for compact triangle buffers.
  - **`KTX2Loader`** (`detectSupport(renderer)` called once prior to loading) for GPU-compressed Basis Universal textures (`UASTC` normal/PBR maps + `ETC1S` albedo).
  - `@react-three/drei` `useGLTF(url, '/draco-gltf')` accepts local decoder binaries under `public/` so Prototype `04AB` executes offline/self-hosted without external Google CDN calls ([ENVIRONMENT_STRATEGY.md](../04-architecture/ENVIRONMENT_STRATEGY.md)).

### 2.2 Candidate Mesh, Material & VRAM Assessment
Because no candidate archive has been downloaded yet, internal `.glb` topology remains **`[ASSUMPTION / UNVERIFIED]`**:

| Engineering Factor | Primary RTX 4090 FE (`exéla`, `d417c0...`) | Commercial Fallback RTX 3090 (`fluidvoxel`, `e9b61f...`) | Commercial AMD RX 6700 XT (`BlenderFace`, `648b33...`) | Feasibility Risk & Mitigation |
| --- | --- | --- | --- | --- |
| **Raw Vertices / Faces** (`[VERIFIED]`) | `101,526` / `195,310` | `308,654` / `602,291` | `4,166` / `7,620` | `602K` tris (`fluidvoxel`) risks stall on mid-tier laptops -> **simplify to `~100K–160K` tris**. `195K` tris (`exéla`) is usable after Draco/Meshopt compression (`[ESTIMATE]`). |
| **Materials & PBR Workflow** (`[VERIFIED]`) | `4` mats / `metalness` *(Optimal low draw calls)* | `4` mats / `metalness` *(Optimal low draw calls)* | `8` mats / `metalness` | `4` materials keeps draw calls minimal; untextured `pbrType: null` alternatives (`GIHYEON` 4090, `PolyDavid` 5090) require manual shading work. |
| **Texture Memory Estimate** (`[ESTIMATE]`) | `21` × `4K` maps (`~1.34 GB` uncompressed GPU RGBA VRAM if raw!) | `22` PBR maps (`> 1 GB` raw VRAM risk if 4K) | `18` × `1K` maps (`~72 MB` raw RGBA) | **CRITICAL:** Uncompressed `21 × 4K` textures (`4096² × 4B ≈ 67 MB` × `21` incl. mipmaps) cause mobile/integrated-GPU out-of-memory crashes! **Must downsample to `1024px–2048px` + `KTX2`/`WebP`.** |
| **Sub-Mesh Separability** (`[ASSUMPTION / UNVERIFIED]`) | Unknown (`1` anim suggests fan node may exist) | Unknown (`1` anim suggests fan node may exist) | Unknown (`0` anims — possibly merged/grouped) | **Do NOT assume isolated clickable PCB/VRAM sub-meshes.** Combined meshes cannot support exploded component views cleanly. |
| **Pivot / Origin & Scale** (`[ASSUMPTION / UNVERIFIED]`) | Unknown until GLB inspect | Unknown until GLB inspect | Unknown until GLB inspect | Wrap runtime `<primitive>` inside `@react-three/drei` `<Center>` (or Three.js `Box3.setFromObject` normalization) so origin drift never breaks orbit center. |
| **Transparency, Normals & Backfaces** (`[ASSUMPTION / UNVERIFIED]`) | Shroud accent/mesh cutouts may use alpha blend or double-sided mats | Similar cutout/emissive strips possible | Minimal alpha expected | Audit alpha sorting, welded edges, and backface culling in Stage 4 (`gltf-transform` / Three inspector); fix inverted normals only if broken. |

- **External-Only Geometry Rule (`[VERIFIED]`):** All shortlisted models depict **external hardware assemblies**. Individual internal components (GPU core silicon, GDDR6X dies, VRM MOSFETs under heatsinks) are absent and cannot be inspected by peeling away external geometry.

---

## 3. Camera Control Architecture (`Single-Controller Rule — PRD-TECH-002`)

GSAP ScrollTrigger and Three.js `OrbitControls` **must never mutate `camera.position` or `camera.quaternion` concurrently**. Prototype `04AB` enforces a strict four-state finite controller:

```typescript
// Architectural contract illustration (NOT created in workspace yet)
type CameraMode = 'guided' | 'free' | 'hotspot-focus' | 'reduced-motion';
```

| State | Active Owner | Disabled / Paused Actors | Trigger Entering State | Trigger Leaving State |
| --- | --- | --- | --- | --- |
| **`guided`** (`Prototype 04B`) | **GSAP `ScrollTrigger`** inside `useGSAP()` mutating a plain proxy `{ px, py, pz, tx, ty, tz }` and calling `invalidate()` in `onUpdate` | `OrbitControls` (`enabled={false}`, zero wheel capture) | Default desktop Act 1 scroll entry | Clicking `FREE INSPECT`, clicking hotspot pin, OS `reduced-motion`, or scrolling past Act 1 boundary |
| **`free`** (`Prototype 04A`) | **`@react-three/drei` `<OrbitControls>`** (damped orbit + clamped polar/distance + auto `invalidate()` on `change`) | GSAP `ScrollTrigger` camera proxy updates paused *(scroll timeline maintains progress without overriding camera)* | Clicking `FREE INSPECT` or completing `hotspot-focus` glide | Clicking `RETURN TO GUIDED TOUR`, pressing `Escape`, or `Reset` followed by exit |
| **`hotspot-focus`** | **One-shot GSAP Tween** (`~0.85s`) interpolating camera & controls target smoothly to hotspot coordinates (`onUpdate -> invalidate()`) | Both `ScrollTrigger` scrub and user pointer drag locked briefly until `onComplete` | Selecting hotspot `01`..`04` (3D pin or DOM list) | Automatically transitions cleanly into `free` on `onComplete` |
| **`reduced-motion`** | **Discrete Instant Preset Setter** (React state callback calling `.position.set()` + `controls.target.set()` + `invalidate()`) | All continuous scroll scrubbing and camera glides (`AC-010`) | `prefers-reduced-motion: reduce` match | OS motion preference restored |

### Seamless Handoff Detail
- Returning from **`free -> guided`** first queries current `ScrollTrigger.progress` camera pose `(targetPos, targetLookAt)`, runs a brief one-shot GSAP transition (`~0.6s`, `invalidate()` per tick) cleanly back onto the track, and unlocks `ScrollTrigger` proxy updates strictly inside `onComplete` — preventing visual camera snapping.

---

## 4. Guided Scroll Choreography (`04B`) & Free Exploration (`04A`) Trade-Offs

- **Guided Scroll Choreography (`Prototype 04B` — `[VERIFIED]` pattern via GSAP):**
  - Pin Act 1 desktop container (`gsap.matchMedia()` `min-width: 1024px`) with `start: 'top top'`, `scrub: true` (or subtle smoothing via GSAP `scrub: 0.6`), reversing seamlessly backward toward Chapter 03 and releasing cleanly into Act 2 architectural schematics past Station `05` (`AC-003`).
  - Keeping GSAP animation state in plain JS objects (`cameraProxyRef.current`) inside `useGSAP()` avoids React re-renders per scroll frame (`0` React state mutations per wheel tick — only discrete integer `activeStationIndex` updates when crossing station thresholds).
- **Free Exploration Scroll Isolation (`Prototype 04A` — `PRD-FUNC-002`, `AC-004`):**
  - Leaving `OrbitControls` permanently enabled with `enableZoom={true}` while the user tries to scroll vertically through a page is a classic WebGL usability trap.
  - **Solution:** Keep `OrbitControls` disabled while in `guided` scroll mode. Inside explicit `free` inspect mode, support zoom cleanly via: (a) explicit accessible `+` / `-` zoom controls & pinch zoom, plus (b) bounded canvas zoom with clear visual indicator `PRESS ESC OR RETURN TO CONTINUE READING` so visitors are never stranded mid-page.

---

## 5. Hotspot Implementation Strategy

Because mesh node names inside Sketchfab exports are `UNVERIFIED` and combined meshes are common:
1. **Normalized Bounding-Space Coordinates (`[VERIFIED]` pattern):** Wrap the loaded scene in `<Center precise>` (or measure `Box3`) so the GPU hardware always spans normalized bounds around `(0, 0, 0)`. Define hotspot anchors `01`..`04` using deterministic local coordinates `[x, y, z]` calibrated in dev tooling rather than fragile string matching on `scene.getObjectByName(...)`.
2. **Rendering & Occlusion (`[VERIFIED]` via Context7 Drei Docs):**
   - Option A: `@react-three/drei` **`<Html occlude onOcclude={setHidden}>`** — automatically toggles CSS opacity/hidden state when GPU shroud geometry sits between camera and pin.
   - Option B *(Lighter Alternative)*: Lightweight projected vector anchors inside R3F syncing pure React/DOM overlay buttons (eliminating Drei `<Html>` DOM portal overhead if many pins or crisp HUD alignment are desired). Prototype `04AB` evaluates Option A first due to built-in geometric occlusion.
3. **Keyboard & Screen Reader Parity (`PRD-PERF-002`):** Every 3D hotspot maps `1:1` with semantic focusable buttons in the left editorial panel (`Station / Subsystem Index`), allowing keyboard-only and screen-reader users to trigger every close-up angle and read the exact engineering note without mouse raycasting.

---

## 6. Performance Risks, Memory Disposal & WebGL Resilience

### 6.1 Demand Rendering & Idle Power (`[VERIFIED]`)
- Setting **`<Canvas frameloop="demand" dpr={[1, 1.75]}>`** prevents R3F from spinning a `60Hz` `requestAnimationFrame` shader loop when visitors pause to read Act 1 prose.
- Verified via Context7 Drei `OrbitControls.tsx`: Drei's `OrbitControls` automatically invokes R3F `invalidate()` inside its internal `change` callback and calls `performance.regress()` when `regress` prop is used. GSAP camera tweens explicitly invoke `invalidate()` on `onUpdate`.

### 6.2 Critical `<primitive>` Disposal Mandate (`[VERIFIED]` via Context7 R3F Source)
Per Context7-verified `@react-three/fiber` `reconciler.tsx` source:
> *"Never dispose of primitives because their state may be kept outside of React! In order for an object to be able to dispose it ... cannot be a `<primitive object={...} />` ... cannot be a `THREE.Scene`."*

Therefore, **`<primitive object={gltf.scene} />` leaks megabytes of GPU buffers and textures if mounted/unmounted without manual cleanup.** Chapter 04 cleanup inside `useEffect` unload **must**:
1. Traverse `gltf.scene.traverse((obj) => ...)` and dispose every `Mesh` `geometry.dispose()`.
2. Handle both single `Material` and `Material[]` arrays, iterating texture slots (`map`, `normalMap`, `roughnessMap`, `metalnessMap`, `aoMap`, `emissiveMap`) to call `texture.dispose()`, then `material.dispose()`.
3. Call **`useGLTF.clear(url)`** when leaving Chapter 04 completely (preventing retained multi-MB cache while still inside Chapters 01–03) and rely on renderer teardown calling `gl.dispose()` (Context7-verified `WebGLRenderer.dispose()` frees render lists, environments, textures, and stops animation loops).

### 6.3 WebGL Context Loss & 2D Fallback (`[VERIFIED]`, `PRD-PERF-005`)
- `WebGLRenderer` natively hooks `webglcontextlost` (`event.preventDefault()`) and `webglcontextrestored` (`initGLContext()`), verified in Context7 `WebGLRenderer.js`.
- Prototype `04AB` pairs: (1) synchronous `detectWebGL()` check before mounting `<Canvas>`, (2) canvas `onCreated` listener for `webglcontextlost` setting clean fallback state, and (3) a local `ErrorBoundary` around the lazy 3D viewer — gracefully swapping to high-resolution darkroom hardware stills + SVG callouts on failure.

### 6.4 Key Quantitative & Hardware Risks (`[ESTIMATE]` / `[UNTESTED]`)
- **Texture VRAM Spike (`High Risk`):** Raw `21 × 4K` textures (`exéla` RTX 4090) require mandatory resize/KTX2 compression (`<= 2K`, aiming `~15–40 MB` GPU texture memory) to avoid mobile Safari / integrated GPU crashes.
- **High Draw-Call Alternatives (`Medium Risk`):** Avoid models with `29–32` materials (`Muha` 4090, `PolyDavid` 7900 XTX) without material merging (`gltf-transform flatten` / `join`).
- **Missing Baselines (`OD-010`):** Zero FPS, LCP, INP, or heap numbers are verified yet (`UNTESTED`); all budgets remain open until Prototype `04AB` runs on Vite production `preview` with DevTools CPU throttling (`ENVIRONMENT_STRATEGY.md` §6).

---

## 7. 11-Step Asset Acquisition & Optimization Pipeline (`Prototype 04AB`)

Verified `@gltf-transform/cli` workflow (`Context7: /donmccurdy/gltf-transform`) paired with selective external Blender escalation **only when genuinely triggered**:

| Pipeline Step | Action & Commands / Tools (`Verified`) | Tooling Owner | When Blender Is Needed (`Strict Escalation Only`) |
| --- | --- | --- | --- |
| **1. Asset Acquisition** | Download approved candidate archive into ignored local `media-sources/` (never directly into `public/`) | Browser Auth Download + Manifest | — |
| **2. License Verification** | Verify exact downloaded README/license metadata vs Sketchfab page; log 10-field entry (`ASSET_ATTRIBUTION_REGISTRY.md`) | Manual Governance Audit | Disqualify immediately if embedded archive contradicts license |
| **3. GLB / GLTF Inspection** | Run **`npx @gltf-transform/cli inspect model.glb`** to print exact mesh count, triangle count, texture resolutions, compressed sizes, and node hierarchy | **Node / `gltf-transform` CLI** *(No Blender)* | Only if Sketchfab auto-GLB is corrupt and creator's `.blend`/`.c4d`/`.fbx` source file must be exported to `.glb` |
| **4. Mesh & Material Audit** | Check `metallicRoughness`, unused nodes, double-sided flags, floating parts, and `materialCount`; load briefly into minimal preview harness to check normals/backfaces | **`gltf-transform` + Three.js** | **Required ONLY IF:** geometry defects exist (e.g., `PolyDavid` 7900 XTX floating HDMI port), `0`-texture meshes need shading (`GIHYEON` 4090), or `fluidvoxel` `602K` tris needs visual decimation check |
| **5. Texture Optimization** | Resize textures & compress (`webp` or Basis `uastc` normals/metalness + `etc1s` albedo):<br>`gltf-transform resize in.glb s1.glb --width 2048 --height 2048`<br>`gltf-transform uastc s1.glb s2.glb --slots "{normalTexture,occlusionTexture,metallicRoughnessTexture}" --level 4 --rdo --zstd 18`<br>`gltf-transform etc1s s2.glb s3.glb --quality 255` | **`@gltf-transform/cli`** *(No Blender)* | Not needed |
| **6. Geometry Optimization** | Deduplicate, prune unused nodes, and apply Draco (`edgebreaker`) or Meshopt geometry compression:<br>`gltf-transform optimize in.glb out.glb --compress draco --texture-compress webp` *(or `meshopt --level medium`)* | **`@gltf-transform/cli`** *(No Blender)* | Needed ONLY if extreme high-poly decimation (`> 300K` tris like `fluidvoxel` 3090) causes normal distortion needing manual edge preservation |
| **7. Origin & Pivot Correction** | Runtime bounding-box centering via `@react-three/drei` **`<Center precise>`** / Three.js `Box3.setFromObject()` | **Three.js / R3F** *(No Blender)* | Needed ONLY if multiple animated sub-parts (e.g., spinning fan rotor) have mismatched local rotation pivots |
| **8. Camera Positioning** | Calibrate 5 normalized `Guided` camera keyframes + `OrbitControls` `minDistance`/`maxDistance` bounds in TypeScript config | **Three.js / R3F** *(No Blender)* | Not needed |
| **9. Hotspot Coordinate Mapping** | Map `4` model-space `[x, y, z]` coordinates interactively against normalized mesh surface + occlude behavior | **Three.js / R3F Dev Overlay** *(No Blender)* | Not needed |
| **10. Scroll-Driven Choreography** | Connect 5 station keyframes cleanly to GSAP `ScrollTrigger` camera proxy inside `useGSAP()` with Single-Controller handoff | **GSAP + React + R3F** *(No Blender)* | Not needed |
| **11. Performance Validation** | Measure production `vite build` + `vite preview` bundle chunk size, `frameloop="demand"` idle GPU, CPU-throttled frame pacing, and `renderer.info.memory` zero-leak disposal across `3` mount/unmount cycles | **Chrome/Playwright MCP + Vite** *(No Blender)* | Not needed |

---

## 8. Prototype `04AB` Pre-Implementation Execution Checklist

Before any code or package changes occur for future Prototype `04AB`:
1. **Resolve RTX 4090 Licensing (`CD Decision`):** Approve non-commercial documentary use of `exéla`'s RTX 4090 (`CC BY-NC 4.0`), pursue written creator clearance, OR authorize `fluidvoxel` RTX 3090 (`CC BY 4.0`) fallback with accurate labeling.
2. **Authorize 3D Dependencies (`PRD-TECH-004`):** Explicit sign-off to install `three`, `@types/three`, `@react-three/fiber@^9`, and `@react-three/drei` inside `C:\SILICON`.
3. **Inspect Actual GLB Before Coding:** Acquire approved `.glb`, run `gltf-transform inspect` and optimize (`<= 2K` textures, Draco/Meshopt/KTX2), and document true sub-mesh structure and file byte size in [ASSET_ATTRIBUTION_REGISTRY.md](./ASSET_ATTRIBUTION_REGISTRY.md).
4. **Build Prototype `04AB` Inside Isolated Route/Toggle First:** Validate Guided scroll scrub (`04B`), Free Explore orbit/hotspots (`04A`), Single-Controller handoff, `<primitive>` disposal, reduced-motion discrete presets, and 2D WebGL-loss fallback on production `vite preview` at `1920 × 1080` before finalizing Chapter 04 Act 2 prose.
