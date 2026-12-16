# SILICON — Cross-Reference Comparative Analysis

- **Status:** PROPOSED
- **Version:** 0.1
- **Layer:** Non-Normative Research Input (`research/design-research/`)
- **Source:** Task 07 Phase 4 Cross-Reference Synthesis
- **Evidence Basis:** Live Playwright inspection across all 6 references (`1440x900`) — [MCP_EXPLORATION_LOG.md](./MCP_EXPLORATION_LOG.md) & [REFERENCE_EXPERIENCE_REPORT.md](./REFERENCE_EXPERIENCE_REPORT.md)

> **NON-NORMATIVE RESEARCH NOTICE:**
> Analisis komparatif ini merangkum pola nyata dari enam referensi tanpa memaksa penyatuan gaya ke dalam satu template tunggal. Seluruh keputusan desain akhir tunduk pada Layer 2 (`01-product/*` v1.0 `APPROVED`) dan persetujuan Creative Director.

---

## 1. Cross-Reference Comparative Matrix

| Dimension | 01. SYBIOSME | 02. AD.BOUTIQUE | 03. Lando Norris | 04. Lusion | 05. Persepolis Reimagined | 06. The Other Side of Truth |
| --- | --- | --- | --- | --- | --- | --- |
| **Primary Format** | Commercial agency subscription showcase | Agency case-study & brand showcase | Athlete archive + object showcase | 3D/WebGL interactive studio showcase | Cultural heritage 3D documentary | Interactive investigative documentary |
| **Scroll Architecture (`Directly observed`)** | Fixed `.lenis` container (`19581px`), nested sections sticky | Native document vertical (`23308px`) + sticky `.adb-zoom` | Native document vertical (`13581px`) + masonry track | Locked viewport virtual scroll (`overflow: hidden`, `900px`) | Locked viewport `#canvas` wheel-gated prologue (`900px`) | Native document vertical (`36997px`) + GSAP triggers |
| **3D / Canvas Load (`Directly observed`)** | High (14 canvases: fullscreen halftone + curved tile shaders) | Zero (`0` canvases; pure HTML video + CSS/DOM) | Hybrid (1 primary `canvas.gl` 3D hero + micro canvases) | Heavy (Fullscreen continuous `webgl2` + transition overlay) | Heavy (Fullscreen `webgl` terrain + 1080p fog transition video) | Moderate (1 full-viewport Pixi/WebGL backdrop canvas + videos) |
| **Navigation Model (`Directly observed`)** | Minimal top-right circle icons -> compact `01–06` floating panel | Minimal hero link -> bottom-center circular pill + 8-card visual drawer | Minimal top bar + full-screen split overlay w/ active color 2x2 preview | Top pill controls + compact right floating stack keeping background live | Menu hidden during prologue (`opacity: 0`), persistent a11y + audio circles | Top bar w/ perspective switch + exposed hairline `/ CHAPTER` index strip |
| **Editorial Presentation (`Directly observed`)** | Short bold statements over large ambient halftone space | Magazine split layout pairing Geometric Sans + Italic Serif | Concise dates/locations over offset photos; bare object label + year | Ultra-brief studio manifesto + large clean case-study thumbnails | One historical sentence per frame (`Maghfirea` serif) w/ wide margin | Giant kinetic date typography paired with `Nitti` monospace forensic facts |
| **Chapter / Luminance Shifting** | Charcoal -> near-black `.story-road` -> off-white `#work` | Dark scrimmed video hero -> warm light `adb-paper` interior | Light stone contour -> olive track -> deep matte dark archive | Consistent light frame `#f0f1fa` embracing dark `3D` stage | Misty dark twilight -> sunlit reconstructed golden stone | Yellow-blue truth sky <-> stark crimson censored perspective |
| **Observed Technical / UX Risks** | 3D work tiles overlap headline on scroll; 14 canvases; pre-gesture Audio warn | Cookie banner overlaps last nav preview card; 18 preload warnings | Top-left fixed logo overlaps masonry cards; home cards lack affordance | `overflow: hidden` locks native scroll; Vimeo external oEmbed failed (5 err) | No visible Skip cue during locked prologue; rapid wheel causes text overlap | `36997px` very long scroll; 8 GSAP target-not-found console warnings |
| **Fit for SILICON** | **High** (Ambient texture, compact numbering, process ruler, luminance shifts) | **High** (Dark video hero architecture, restraint, lightweight editorial cadence) | **Very High** for Ch 03 *Iconic Collection* (object cards & notched metadata) | **Selective** (*Expanding Frame* opening only; **reject** full virtual hijack) | **Very High** for narrative tone, museum pacing & persistent a11y toggle | **High** for Minimal Line Nav, Ch 03 era typography scale & contrast lens |

---

## 2. Synthesis Across Key Experience Patterns

### 2.1 Navigation & Orientation Patterns
Terlihat dua spektrum yang kontras di antara enam situs (`Directly observed`):
1. **Hidden Drawer + Exposed Contextual Orientation (`SYBIOSME`, `AD.BOUTIQUE`, `The Other Side of Truth`):** Mempertahankan layar bersih di awal tanpa navbar konvensional berlapis tautan. *The Other Side of Truth* menunjukkan pendekatan paling cocok untuk dokumenter multi-bab karena menempatkan **garis indeks bab tipis (`/ BEGINNING / DATE / ...`)** langsung pada kanvas hero sehingga pengguna langsung tahu seberapa utuh struktur ceritanya, sementara *SYBIOSME* menunjukkan betapa rapihnya penomoran `01–06` dalam laci mengambang kompak.
2. **Locked Cinematic Funnel (`Persepolis Reimagined`):** Menyembunyikan menu (`opacity: 0`) hingga narasi pembuka usai efektif membangun suasana hikmat, **tetapi** menciptakan friksi nyata saat pengunjung ingin melompat antar-bab atau melewati prolog.
- **Implikasi untuk SILICON:** SILICON mengombinasikan **garis progres/indeks bab minimalis** (*Minimal Line-Based Navigation* `PRD-UX-002`) yang selalu memberikan orientasi bab `01–05`, ditambah laci indeks ringkas opsional tanpa meniru menu komersial *Lando Norris Store* atau menyembunyikan akses navigasi secara penuh ala *Persepolis*.

### 2.2 Scroll Mechanics vs Rendering Control
- Situs yang **mengunci scroll alami browser** (*Lusion* dan *Persepolis*) menawarkan koreografi bingkai sinematik yang ketat, namun membawa biaya teknis dan kegunaan tinggi: sintaks wheel khusus tidak selalu merespons seragam antar-perangkat, akses cepat/scrollbar standar hilang, dan beban WebGL terus berjalan bahkan ketika tidak ada elemen bergerak.
- Sebaliknya, **AD.BOUTIQUE** dan **Lando Norris** serta **The Other Side of Truth** memakai guliran vertikal dokumen sebagai tulang punggung dan menyimpan panggung tersemat (`sticky`/GSAP) hanya pada momen spesifik. **SYBIOSME** menggunakan wrapper `.lenis` untuk kelembutan inersia, namun memicu peringatan arsitektural bila terlalu banyak kanvas aktif bersamaan.
- **Implikasi untuk SILICON:** Sejalan dengan `PRD-TECH-001` (*native scrolling priority* + evaluasi kritis Lenis) dan `PRD-CH03-002`, SILICON paling aman menggunakan **scroll vertikal dokumen sebagai tulang punggung utama** dan hanya mengikat segmen horizontal kontekstual (`Chapter 03 The Evolution`) serta *Expanding Frame* Opening secara terkendali dengan jalan pintas / tombol *Skip*.

### 2.3 Editorial Restraint & Object Presentation
- Empat dari enam referensi (*AD.BOUTIQUE*, *Lando Norris*, *Persepolis*, *The Other Side of Truth*) membuktikan bahwa **teks singkat berdisiplin tinggi terasa lebih kuat daripada paragraf padat**, asalkan dipasangkan visual yang benar-benar relevan:
  - *Persepolis* = **1 kalimat puitis-historis** membiarkan rekonstruksi bangunan bercerita.
  - *The Other Side of Truth* = **1 angka tanggal raksasa** + **2 baris anotasi teknis monospace** pada grid rambut `+`.
  - *Lando Norris Helmets* = **foto produk terisolasi di atas hitam pekat + nama & tahun di takik bingkai**, tanpa kartu spesifikasi ritel.
- **Implikasi untuk SILICON:** Langsung menerjemahkan prinsip *"Products are milestones. Technology is the story"* pada Tier 1–3 Chapter 03: angka tahun/era berskala besar (*The Other Side of Truth* model) + bingkai objek takik sudut bersih (*Lando Norris* model) + satu kalimat makna arsitektural mengapa GPU itu mengubah sejarah (*Persepolis / AD.BOUTIQUE* model).

### 2.4 Interactive Storytelling & 3D Restraint
- **Lusion** menampilkan kekuatan *Expanding Frame* dan kedalaman WebGL fisik, namun seluruh situs bergantung pada lingkungan WebGL berlayar penuh yang dirender secara berkelanjutan (`Directly observed` melalui panggung `#canvas` WebGL2 persisten; *frame rate* aktual tidak diukur pada eksplorasi ini). **Persepolis** memadukan video transisi kabut `1080p` ringan untuk momen antar-suasana agar GPU tidak harus menyimulasikan semua partikel secara geometris. **AD.BOUTIQUE** membuktikan kesannya tetap premium **tanpa sebaris pun 3D/canvas** berkat kualitas video arsitektural dan tipografi tegas.
- **Implikasi untuk SILICON:** Sesuai `PRODUCT_PHILOSOPHY.md` §9 (*Selective Technological Complexity*), WebGL/Three.js pada SILICON **harus bersifat selektif** — hanya pada *Tier 3 Iconic GPUs* (atau prototipe tunnel Opening terukur), sementara bagian editorial dan hero memanfaatkan video MP4 teroptimasi, SVG/D3 presisi, atau kanvas 2D super-ringan bila Particle Field disetujui.

---

## 3. Suitable vs Unsuitable Patterns Summary

| Suitable for SILICON Architecture (`Adopt / Adapt`) | Unsuitable for SILICON Architecture (`Reject`) |
| --- | --- |
| Atmospheric video hero + clean typography + pause/accessibility controls (*AD.BOUTIQUE*, *Persepolis*) | Persistent locked `overflow: hidden` scroll hijacking across the whole documentary (*Lusion*, *Persepolis* intro) |
| Hairline chapter index + subtle progress lines + monospace metadata ticks (*The Other Side of Truth*, *SYBIOSME*) | Multi-canvas always-on background rendering (`14` simultaneous canvases in *SYBIOSME*) risking frame drops |
| Staggered matte-dark gallery with chamfered Name + Year frames for curated artifacts (*Lando Norris Helmets*) | Overlapping fixed chrome/3D cards covering headlines or grid items (*SYBIOSME #work*, *Lando Norris* logo collision) |
| Giant kinetic year typography separating historical chapters/eras (*The Other Side of Truth*) | Dependent third-party video embeds without local fallback (*Lusion* Vimeo refusal errors) & uncleaned GSAP selectors |
| Visible, dignified reduced-motion & audio toggle from frame 1 (*Persepolis*, *SYBIOSME*) | Unskippable locked entry gates forcing users through fixed wheel ticks before unlocking navigation |
