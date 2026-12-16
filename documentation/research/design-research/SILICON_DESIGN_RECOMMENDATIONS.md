# SILICON — Interactive Design Recommendations & Technical Implications

- **Status:** PROPOSED
- **Version:** 0.1
- **Layer:** Non-Normative Research Input (`research/design-research/`)
- **Source:** Task 07 Phase 5 (Design Recommendations) & Phase 6 (Design & Technical Advisor Stack Assessment)
- **Grounded In:** Layer 2 (`01-product/*` v1.0 `APPROVED`), [ANTI_SLOP_RULES.md](../../00-governance/ANTI_SLOP_RULES.md), Playwright exploration ([MCP_EXPLORATION_LOG.md](./MCP_EXPLORATION_LOG.md)), and Context7 library documentation

> **NON-NORMATIVE RESEARCH NOTICE & AUTHORITY BOUNDARY:**
> - **Part A (Phase 5 — Design & UX Recommendations)** bersifat **usulan riset non-normatif**; seluruh penerapannya membutuhkan validasi prototipe dan persetujuan **Creative Director**. Dokumen ini tidak mengubah `ESTABLISHED` maupun `OPEN DECISION` pada `PRD.md` v1.0 (`OD-001`–`OD-011`).
> - **Part B (Phase 6 — Technical Implications)** mencerminkan asesmen arsitektur & tooling oleh **Design & Technical Advisor (ChatGPT)**. Pustaka yang berdampak langsung pada nuansa gerak, interaksi, atau 3D (*experience-affecting dependencies*) tetap menunggu persetujuan Creative Director sebelum instalasi paket apa pun diizinkan.

---

## PART A — SILICON Design Recommendations (Phase 5)

### 1. Opening Experience
*(Resolves design context for `PRD-UX-001` / `OD-005` — 4-Stage Opening Sequence: `PROTOTYPE DIRECTION`)*

- **Supporting References:** `AD.BOUTIQUE`, `Lusion`, `Persepolis Reimagined`
- **Actual Observations:**
  - `AD.BOUTIQUE` (`Directly observed`): Video hero arsitektural `1920x1080` ber-scrim gelap + judul besar terarah + tombol jeda film menghasilkan pembukaan sinematik dengan nol kanvas WebGL. Preloader persentase `94%` di awal terasa agak mekanis untuk halaman ber-HTML standar.
  - `Lusion` (`Directly observed`): Panggung *Expanding Frame* (`lusion-01-hero.png` -> `lusion-02-scrolled.png`) memperluas bingkai gelap pusat menjadi video penuh dengan aksen `+` presisi; namun Vimeo oEmbed gagal saat diblokir.
  - `Persepolis Reimagined` (`Directly observed`): Prolog berkabut bertempo sabar + kontrol *Accessibility* di pojok kanan bawah mengesankan bobot dokumenter, namun tidak adanya *Skip* yang langsung terlihat membuat penguncian terasa lamban bila diulang.
- **Design Reasoning:** Urutan 4-tahap SILICON (*Minimal Loading Screen -> Expanding Frame / 3D Tunnel -> Cinematic Montage -> Video Hero dengan directional reveal*) bisa menjaga atmosfer gelap monokromatik dokumenter tanpa bergantung pada loop WebGL penuh atau preloader angka palsu.
- **Proposed Application:**
  1. Stage 1 (*Minimal Loading*): Hapus preloader persentase dekoratif; gunakan layar gelap sunyi dengan tanda identitas `SILICON` singkat yang langsung memudar segera setelah video hero/aset inti siap (*minimal wait*).
  2. Stage 2 (*Expanding Frame / Tunnel*): Terapkan efek bingkai yang mengembang dari fokus tengah gelap (inspirasi *Expanding Frame Lusion*, namun tetap di palet hitam/charcoal) dengan CSS transform / lightweight GSAP tanpa memblokir dokumen; sediakan tombol **`Skip Intro`** bermakna sejak awal.
  3. Stage 3–4 (*Montage & Video Hero*): Gunakan file video MP4 self-hosted bermutu (`muted`, `loop`, `playsInline`, poster siap sedia), overlay scrim gelap konsisten untuk keterbacaan tipografi `Space Grotesk` + lead ringkas `Manrope`, serta tombol *Pause ambient video* (`AD.BOUTIQUE` lesson).
- **Potential Technical Implications:** Video transisi/hero di-hosting secara lokal/CDN terkompresi (bukan iframe/oEmbed eksternal), menggunakan `<video>` native + GSAP timeline terkurasi yang langsung melewati animasi menuju Hero akhir bila `prefers-reduced-motion: reduce` aktif.
- **Risks & Trade-offs:** Efek "3D Tunnel" penuh pada Stage 2 berisiko menambah ukuran bundle Three.js saat *First Paint*; prototipe awal (`Prototype 00`/`01`) sebaiknya membandingkan *CSS/SVG expanding frame* vs *lightweight 3D tunnel* untuk melihat apakah kompleksitas WebGL terjustifikasi (`OD-005`).

---

### 2. Navigation
*(Supports `PRD-UX-002` & `OD-006` — Minimal Line-Based Navigation)*

- **Supporting References:** `The Other Side of Truth`, `SYBIOSME`, `Lusion`, `Lando Norris`
- **Actual Observations:**
  - `The Other Side of Truth` (`Directly observed`): Garis indeks bab horisontal tipis (`/ BEGINNING / DATE / WAR IN NUMBERS / ...`) langsung mengomunikasikan struktur dokumenter tanpa kotak navbar berat.
  - `SYBIOSME` (`Directly observed`): Klaster ikon minimal di kanan atas + panel laci bernomor `01–06` menjaga 95% kanvas tetap lega.
  - `Lando Norris` (`Directly observed`): Wordmark tetap kiri-atas tumpang-tindih dengan grid foto saat scroll (`landonorris-03-helmets.png`); *AD.BOUTIQUE* (`Directly observed`): menu bawah bertabrakan dengan cookie popup.
- **Design Reasoning:** Pengunjung dokumenter panjang (`5 Bab`) butuh kesadaran lokasi kronologis sekaligus kemudahan lompat ke bab mana saja tanpa merasakan menu bar agensi atau korporat.
- **Proposed Application:**
  - Gunakan satu garis orientasi tipis (*progress hairline* + penanda 5 bab ringkas berangka `01`–`05` menggunakan aksen terkondensasi `Oswald` berukuran mikro) di tepi viewport atau horizon header minimal bersama tanda kata `SILICON`.
  - Sediakan satu tombol laci kompak (*Dock Index Menu* gaya `SYBIOSME` / `Lusion` yang tetap mempertahankan konteks latar) sebagai opsi lompat langsung ke Bab 01–05 & `Iconic GPU Collection`, ditambah tautan loncat *Accessibility / Reduced Motion & Sound* di tepi (`Persepolis` lesson).
  - Terapkan `safe-area` margin jelas agar logo atas tidak menabrak kartu editorial atau grid koleksi saat menggulir (`Lando Norris` & `SYBIOSME` fix).
- **Potential Technical Implications:** Header ringan bermodal CSS position/visibility + `IntersectionObserver` / GSAP ScrollTrigger callbacks (atau `getScrollLookup` untuk target di dalam timeline horizontal Chapter 03).
- **Risks & Trade-offs:** Navigasi garis terlalu samar dapat terlewat oleh pengunjung awam (*discoverability*); label angka `01–05` atau teks tipis saat hover diperlukan agar orientasi jelas di desktop maupun seluler.

---

### 3. Chapter Transitions
*(Supports `PRD-UX-005` & `OD-007` — Hybrid Chapter Atmospheres)*

- **Supporting References:** `SYBIOSME`, `AD.BOUTIQUE`, `Persepolis Reimagined`, `The Other Side of Truth`
- **Actual Observations:**
  - `SYBIOSME` (`Directly observed`): Luminans kanvas berpindah dari charcoal ke hampir hitam (`story-road`) lalu off-white (`#work`) secara halus seiring topik berganti.
  - `Persepolis Reimagined` (`Directly observed`): Transisi video kabut terukur membawa perubahan suasana emosional dari misteri masa lalu ke kejelasan situs kuno.
  - `The Other Side of Truth` (`Directly observed`): Transisi merah pekat seketika mengagetkan dan berisiko melelahkan mata bila dipakai sering.
- **Design Reasoning:** Bab SILICON berjalan dari suasana kontemplatif historis (*The Beginning*, *The Minds Behind*), ke kejelasan presisi kronologis (*The Evolution*), presisi skematik (*The Architecture*), dan cakrawala futuristik terukur (*The Next Frontier*). Transisi nilai hitam-abu-perak (dengan percikan aksen hijau NVIDIA / merah Radeon yang amat kontekstual di Bab 02–03) harus terasa sinematik, bukan disko warna.
- **Proposed Application:** Gunakan pergeseran gradien nilai monokrom halus (misal `#09090b` obsidian -> `#141416` deep charcoal -> `#111312` dengan aksen tipis era) antar-bab melalui transisi CSS/GSAP bertempo pelan, diselingi layar pengantar bab ber-tipografi tenang (`Persepolis` beat rule). Hindari sapuan warna primer menyala mendadak memenuhi layar (`REJECT` *The Other Side of Truth* red flash).
- **Potential Technical Implications:** CSS Custom Properties (`--surface-bg`, `--ink-primary`, `--accent-era`) yang di-interpolasi atau di-toggle halus saat memasuki viewport tiap bab menggunakan ScrollTrigger / CSS transitions.
- **Risks & Trade-offs:** Terlalu sering mengubah latar antar-seksi tanpa struktur dapat terasa acak; perubahan suasana sebaiknya dibatasi **pada batas 5 Bab utama** serta era kunci Chapter 03.

---

### 4. Editorial Composition
*(Supports `PRD-CORE-003` & Visual-over-Text Hierarchy)*

- **Supporting References:** `AD.BOUTIQUE`, `Persepolis Reimagined`, `The Other Side of Truth`, `SYBIOSME`
- **Actual Observations:**
  - `AD.BOUTIQUE` (`Directly observed`): Komposisi 50:50 asimetris dengan ruang negatif lebar dan copy 2–3 baris berhadapan dengan fotografi besar menciptakan kenyamanan baca majalah cetak.
  - `Persepolis Reimagined` (`Directly observed`): Ketekunan satu ide kunci per jendela mencegah kelelahan membaca paragraf panjang.
  - `The Other Side of Truth` (`Directly observed`): Kombinasi angka raksasa + anotasi mikro monospace `+` sangat pas untuk angka historis/engineering.
- **Design Reasoning:** Tanpa aturan komposisi yang ketat, dokumenter sejarah GPU mudah berubah menjadi artikel Wikipedia penuh dinding teks atau brosur spesifikasi penuh tabel.
- **Proposed Application:**
  - **Bab 01 & Bab 02:** Terapkan tata letak editorial asimetris terinspirasi `AD.BOUTIQUE` — visual arsip beresolusi tinggi (potret pendiri / perangkat grafis awal) berpasangan dengan copy singkat `Manrope` 2–4 kalimat serta penekanan kutipan/tahun menggunakan display `Space Grotesk` + tag teknis ringkas `Oswald`.
  - **Bab 04 (*The Architecture*):** Gabungkan anotasi bergaya teknis `Oswald` + garis pembidik tipis (*crosshair grid* terinspirasi `The Other Side of Truth`, dijaga amat minimal bebas HUD fiktif) di samping diagram interaktif SVG/Canvas paralelisme & pipeline rendering.
- **Potential Technical Implications:** Sistem grid CSS responsif berkolom asimetris murni tanpa pustaka tata letak eksternal; optimasi ukuran font fluid `clamp()`.
- **Risks & Trade-offs:** Menyingkat narasi berisiko menghilangkan konteks sejarah penting; pertahankan opsi *Expand Technical Context* atau catatan kaki historis yang ringkas bila diperlukan agar kesederhanaan visual tidak mengorbankan akurasi.

---

### 5. Chapter 03 Timeline & Iconic GPU Collection
*(Supports `PRD-CH03-002..006`, `OD-003` — Combined Timeline, Start from the Present & Tier 1–3)*

- **Supporting References:** `The Other Side of Truth`, `Lando Norris`, `SYBIOSME`
- **Actual Observations:**
  - `The Other Side of Truth` (`Directly observed`): Tipografi tahun monumental (`24 FEB 2022`) bergerak horizontal di bidang timeline memberi bobot perubahan zaman sebelum pembaca masuk ke detail insiden.
  - `SYBIOSME` (`Directly observed`): Penggaris titik vertikal dengan penanda langkah memberi penjangkaran progres kronologis yang bersih.
  - `Lando Norris` (`Directly observed`): *Helmets Hall of Fame* (`landonorris-03-helmets.png`) menyusun objek ikonik ber bingkai tipis bersudut takik (`Nama + Tahun`) pada grid staggered gelap yang terasa seperti museum koleksi, sama sekali bebas tampilan katalog harga.
- **Design Reasoning:** Chapter 03 adalah jantung SILICON dengan tiga tantangan sekaligus: arah **Start from the Present -> origins -> maju kronologis**, **satu alur gabungan NVIDIA + ATI/AMD**, dan pemisahan **Tier 1 (Era/Generasi), Tier 2 (GPU Penting), Tier 3 (GPU Ikonik 3D) + Collection**.
- **Proposed Application:**
  1. **Start from the Present Entrance:** Awali Chapter 03 dengan blok hero tipografi tahun masa kini (`2020s+`) lalu memundurkan penanda skala timeline halus (*rewind scrubbing motif*, inspirasi penggaris titik `SYBIOSME` + skala tahun `The Other Side of Truth`) menuju `Before the GPU`, sebelum beralih mulus ke eksplorasi horizontal kronologis maju. (Wajib diuji di prototipe untuk mencegah kebingungan arah scroll — `OD-003`).
  2. **Shared Chronology Track:** Satu sumbu timeline horizontal kontekstual (`desktop`), menggunakan indikator jalur atas/bawah tipis (`NVIDIA` jalur aksen halus hijau saat historis relevan vs `ATI / AMD Radeon` aksen merah kontekstual) agar perbandingan inovasi era (*e.g., unified shaders, hardware T&L*) tampak berdampingan secara seketika — mengadaptasi konsep dual-lensa *The Other Side of Truth* tanpa memecah sejarah.
  3. **3-Tier Clarity & Collection Mode:**
     - **Tier 1 (Era Break):** Tipografi tahun raksasa + 1 kalimat pengubah arsitektur.
     - **Tier 2 (Milestone GPU):** Foto perangkat autentik dalam komposisi editorial ringkas + signifikansi teknis.
     - **Tier 3 (Iconic GPU) & Collection:** Grid editorial *staggered* gelap ala `Lando Norris Helmets` (*notched hairline frame*, *Nama GPU + Tahun*) hanya sebagai tampilan kurasi terintegrasi di Bab 03, dengan penanda eksplisit **`3D Inspect`** untuk kartu Tier 3 agar pengunjung langsung tahu kartu mana yang interaktif (`Lando Norris` passive-card fix).
- **Potential Technical Implications:** Pada desktop, ScrollTrigger `pin: true` + `containerAnimation` untuk segmen timeline horizontal kontekstual (disiapkan `gsap.matchMedia()` fallback menjadi tumpukan vertikal bersih pada mobile & `prefers-reduced-motion`). Hindari men-trigger *tab-trap* atau mengubah arah gulir secara tidak terduga.
- **Risks & Trade-offs:** Transisi "Start from the Present" mundur lalu maju dapat membuat bingung pengguna jika label tahun tidak selalu menempel jelas saat scrubbing; penunjuk tahun aktif & jalur lompat era (`Era 01`..`06`) harus selalu terjangkar selama segmen horizontal berjalan.

---

### 6. Interactive GPU Objects
*(Supports `PRD-CH03-006`, `PRD-TECH-002`, `OD-011` — Tier 3 Selective 3D Exploration)*

- **Supporting References:** `Lando Norris`, `Lusion`, `Persepolis Reimagined`
- **Actual Observations:**
  - `Lusion` (`Directly observed`): Visualisasi objek 3D PBR matte vs kilap di panggung gelap terisolasi tampak menonjol, namun situs tersebut menggunakan lingkungan WebGL berlayar penuh yang dirender secara berkelanjutan (`#canvas` WebGL2 persisten; *frame rate* aktual tidak diukur pada eksplorasi ini) dan bergantung pada embed video eksternal yang gagal di lingkungan sandbox.
  - `Lando Norris` (`Directly observed`): Hero memakai `canvas.gl` terpadu hanya pada satu objek simbolis bermakna (helm 3D ber-wireframe di atas potret).
- **Design Reasoning:** Mengikuti `PRODUCT_PHILOSOPHY.md` §9 (*Selective Technological Complexity*), 3D real-time bukan hiasan latar belakang — ia hadir **secara terisolasi** saat pengunjung memilih menginspeksi *Tier 3 Iconic GPU* (mis. arsitektur kipas/heatsink, ukuran die/bus, atau posisi PCB historis).
- **Proposed Application:**
  - Tampilkan preview foto studio beresolusi tinggi sebagai bawaan pada kartu koleksi (cepat, ringan, akurat secara sejarah).
  - Hanya ketika pengguna mengklik **`Inspect 3D`** (atau memasuki modal/panggung inspeksi *Tier 3* terbatas), mount satu instance `<Canvas>` secara *on-demand* dengan pencahayaan studio terukur (matte heatsink dark vs metal/PCB trace specular) serta tombol hotspot penjelasan teknis (`2–4` titik anotasi per GPU) yang bisa diputar bebas via OrbitControls atau digantikan *annotated schematic fallback* jika WebGL dimatikan/lambat.
- **Potential Technical Implications:** React Three Fiber `<Canvas frameloop="demand">` + `invalidate()` (verified via Context7) menghentikan produksi *frame* berkelanjutan oleh renderer Three.js/R3F ketika objek diam dan tidak ada *invalidation* atau perubahan state yang meminta *frame* baru — namun ini tidak berarti utilisasi GPU peramban secara keseluruhan turun ke nol, karena proses peramban lain, *compositing*, dan aktivitas rendering non-3D tetap dapat memakai sumber daya GPU. Pendekatan *demand rendering* tetap direkomendasikan untuk objek GPU interaktif yang di-*mount* secara selektif, dipadukan *lazy-load chunk* (`React.lazy` + Suspense) dan *explicit geometry/texture disposal* saat modal ditutup agar tidak memicu *memory leak* lintas bab.
- **Risks & Trade-offs:** Aset model 3D GPU historis autentik berpotensi mahal/sulit diverifikasi akurat secara bentuk (`OD-011`). Jika model 3D GPU era tertentu belum terverifikasi otentik, tetap gunakan foto arsip terverifikasi atau diagram CAD teknis presisi — **jangan pernah memasang model 3D asal-asalan (`ANTI_SLOP_RULES.md`)**.

---

### 7. Background and Ambient Interactions
*(Supports `PRD-UX-005`, `OD-007` — Silicon Particle Field: `PROTOTYPE DIRECTION` exploration; implementation `OPEN DECISION`)*

- **Supporting References:** `SYBIOSME`, `Lando Norris`
- **Actual Observations:**
  - `SYBIOSME` (`Directly observed`): Bidang titik halftone monokromatik menjadi motif tekstur ambient yang halus tanpa gradient warna-warni atau bola cahaya AI generik — namun membuat 14 kanvas berbeda untuk efek tile/halftone terasa berlebihan.
  - `Lando Norris` (`Directly observed`): Garis kontur topografi super-tipis statis di latar memberi tekstur spasial sangat ringan tanpa perlu GPU shader konstan.
- **Design Reasoning:** Memenuhi aturan `ANTI_SLOP_RULES.md` (menolak *glowing orbs* & *generic ambient gradients*), *Silicon Particle Field* harus terasa seperti kisi wafer/mikrotekstur silikon yang amat tenang dan hampir tak terlihat saat pengguna membaca teks.
- **Proposed Application:**
  - Jadikan pengujian prototipe terisolasi di **Experiment** untuk menilai apakah satu kanvas mikro-kisi silikon amat redup (dengan nilai seperti `opacity < 0.15` diperlakukan murni sebagai **titik awal prototipe sementara** — *provisional prototype starting point*, **bukan** standar desain yang disetujui atau syarat visual final) benar-benar menambah nilai makna atau justru mengganggu ketenangan editorial. Nilai *opacity*, kepadatan (*density*), amplitudo gerak (*motion amplitude*), serta respons terhadap kursor maupun *scroll* pada bagian pembuka atau transisi Bab 04/05 wajib dievaluasi melalui pengujian prototipe serta disetujui **Creative Director** (`OD-007`).
  - Jika prototipe membuktikan manfaat visualnya, batasi ketat pada **maksimal satu kanvas 2D ringan terpadu atau garis kontur SVG**, jeda otomatis saat `prefers-reduced-motion: reduce` atau saat modal/3D inspector terbuka.
- **Potential Technical Implications:** Prioritaskan HTML5 `<canvas>` 2D (*devicePixelRatio* terkendali, FPS terbatasi atau jeda saat keluar layar via `IntersectionObserver`) dibandingkan shader WebGL tambahan agar tidak berebut konteks WebGL dengan inspeksi Tier 3.
- **Risks & Trade-offs:** Efek latar belakang amat mudah tergelincir menjadi klise "hujan titik teknologi AI" (*AI slop*). Jika penguji di `Experiment` merasa kehadirannya bersifat dekoratif semata tanpa kontribusi emosional/naratif, *Silicon Particle Field* wajib ditolak (`REJECT`) sesuai `OD-007` & `ANTI_SLOP_RULES.md`.

---

### 8. Motion and Scroll Behavior
*(Supports `PRD-TECH-001`, `PRD-PERF-001`, `OD-009` — Hierarchical Motion & Scroll Discipline)*

- **Supporting References:** `AD.BOUTIQUE`, `SYBIOSME`, `Lusion`, `The Other Side of Truth`, `Persepolis Reimagined`
- **Actual Observations:**
  - `AD.BOUTIQUE` & `Lando Norris` (`Directly observed`): Scroll dokumen native menjaga `Ctrl+F`, scrollbar konvensional, serta stabilitas aksesibilitas jauh lebih andal dibanding situs dengan `overflow: hidden` penuh.
  - `The Other Side of Truth` (`Directly observed`): 8 pesan konsol `[WARNING] GSAP target not found` memperlihatkan bahaya nyata jika tween GSAP tidak dibersihkan atau di-scope ketat pada komponen SPA modern.
  - `Persepolis Reimagined` (`Directly observed`): Tombol aksesibilitas di sudut kanan bawah memberikan kontrol langsung bagi pengguna sensitif gerak di samping CSS OS-level `prefers-reduced-motion`.
- **Design Reasoning:** Dokumenter sejarah harus mudah dibaca ulang, discroll balik, diakses via keyboard/browser standar, dan bebas gejala *motion sickness*.
- **Proposed Application:**
  - Terapkan 4 tingkat hierarki gerak terencana: (1) *Micro-feedback CSS* instan (`hover`, fokus), (2) *Editorial reveal* satu arah halus (*no bouncing, no repetitive fade-up loop*), (3) *Contextual ScrollTrigger* hanya di Opening & Bab 03 Timeline, (4) *Interactive 3D/Architecture inspection* atas permintaan pengguna.
  - Sediakan sakelar *Reduce Motion & Audio* yang konsisten dengan dukungan penuh `gsap.matchMedia({ reduceMotion: "(prefers-reduced-motion: reduce)" })` serta `<MotionConfig reducedMotion="user">`.
- **Potential Technical Implications:** Arsitektur *single-controller per property* (CSS/Motion tidak pernah bertarung dengan GSAP pada elemen `transform` atau `opacity` yang sama), manajemen lifecycle melalui `useGSAP()`, dan dokumentasi target performa sebelum tahap Prototype 01 (`OD-010`).
- **Risks & Trade-offs:** Kombinasi *smooth scrolling* (seperti Lenis) + pinning horizontal bisa memicu *jitter* atau hilangnya fokus Anchor link bila tidak dikonfigurasi ketat (`lagSmoothing(0)`, `overflow: clip`). Wajib diuji perbandingannya vs Native Scroll secara langsung di Experiment (`OD-009`).

---

## PART B — Technical Implications Assessment (Phase 6)

*Evaluasi teknis di bawah ini disiapkan dalam kapasitas **Design & Technical Advisor** sebagai panduan arsitektur sebelum authoring `04-architecture/TECHNICAL_ARCHITECTURE.md` dan `ENVIRONMENT_STRATEGY.md`. Tidak ada paket yang diinstal dalam tugas ini.*

### 1. Native Scrolling vs Lenis
- **Temuan Eksplorasi + Context7 (`/darkroomengineering/lenis`):**
  - *AD.BOUTIQUE* & *Lando Norris* berjalan mulus memakai native browser scroll. *SYBIOSME* menggunakan fixed `.lenis` container; namun dokumentasi resmi Lenis mencatat beberapa persyaratan ketat saat berpasangan dengan GSAP ScrollTrigger: wajib `autoRaf: false` digerakkan oleh `gsap.ticker`, `gsap.ticker.lagSmoothing(0)` wajib dimatikan guna mencegah *scrub drift*, `position: sticky` rusak oleh `overflow: hidden`/`auto` (harus `overflow: clip`), `scroll-snap` CSS tidak didukung tanpa modul tambahan `lenis/snap`, dan nested scrollable modal membutuhkan atribut `data-lenis-prevent`.
- **Advisor Assessment:**
  - **Pertahankan Native Document Scrolling sebagai baseline default** untuk Prototype 00/awal, karena `PRD-TECH-001` memprioritaskan native scrolling, aksesibilitas (`Ctrl+F`, keyboard, *reduced-motion*), dan nol risiko desinkronisasi scroll-frame.
  - Evaluasi **Lenis sebagai peningkatan opsional** di *Experiment* (hanya di desktop & otomatis nonaktif ketika `prefers-reduced-motion: reduce` aktif) bila uji coba langsung membuktikan transisi antar-video/timeline membutuhkan redaman inersia roda tetikus (`OD-009`). **Tolak** penguncian virtual scroll penuh `body { overflow: hidden }` gaya *Lusion*.

### 2. GSAP & ScrollTrigger
- **Temuan Eksplorasi + Context7 (`/websites/gsap`):**
  - *The Other Side of Truth* memicu 8 peringatan `GSAP target not found` karena elemen tidak dibungkus *context scope* aman di framework SPA. Dokumentasi resmi GSAP menyediakan `gsap.matchMedia()` untuk memecah aturan desktop (`horizontal timeline pin`) vs mobile (`vertical fallback`) dan `reduceMotion` secara otomatis dengan teardown/cleanup bawaan, serta `getScrollLookup(..., { containerAnimation })` untuk navigasi akurat ke kartu di dalam segmen horizontal yang memakai `ease: "none"`.
- **Advisor Assessment:**
  - **Direkomendasikan sebagai *Primary Scroll & Timeline Engine*** (khusus koreografi Opening Sequence dan segmen horizontal Chapter 03 + scrubber timeline), **selalu dibungkus dalam React `useGSAP()` / `gsap.context()`** agar pembersihan animasi pada unmount komponen mencegah kebocoran/peringatan *target not found*.
  - *Lisensi & Kebutuhan:* Fitur inti GSAP + ScrollTrigger kini terbuka penuh untuk kebutuhan proyek standar, namun tetap dicatat di `OD-009` sebelum authoring architecture spec.

### 3. CSS & Native Transitions (Baseline Layer)
- **Temuan Eksplorasi:**
  - Mayoritas umpan balik hover, garis orientasi navigasi, peralihan tema luminans antar-bab (variabel warna CSS), dan *focus states* pada *AD.BOUTIQUE* & *SYBIOSME* dapat dieksekusi dengan nol beban JS.
- **Advisor Assessment:**
  - **Wajib menjadi lapisan pertama untuk seluruh transisi UI mikro**, *chapter theme palette transitions* via CSS Custom Properties, dan *scroll-margin/sticky* layout. Jangan gunakan JavaScript/GSAP untuk animasi hover tombol sederhana atau *fade* statis yang bisa dikerjakan CSS murni.

### 4. Motion (`motion/react`)
- **Temuan Eksplorasi + Context7 (`/websites/motion_dev`):**
  - Menyediakan `<MotionConfig reducedMotion="user">` (otomatis mematikan *transform/layout animation* bagi pengguna *reduced-motion* sambil menjaga *opacity* halus) dan `useReducedMotion()`.
- **Advisor Assessment:**
  - **Opsional / Selektif saja.** Gunakan *hanya* jika antarmuka React memerlukan animasi berbasis state yang rumit (mis. *shared layout morph* atau transisi dialog drawer detail GPU Tier 2/3 saat pengguna menelusuri koleksi Bab 03). Jika drawer/modal dapat ditangani bersih lewat CSS transitions + `<dialog>` / ARIA state, jangan tambahkan overhead runtime `motion` ganda hanya untuk dekorasi. Terapkan ketat **Single-Controller Rule**: elemen yang dianimasikan GSAP dilarang disentuh `motion`.

### 5. D3.js (Chapter 04 Architecture & Scales)
- **Temuan Eksplorasi + Context7 (`/websites/d3js`):**
  - Modul inti matematika (`d3-scale`, `d3-array`, `d3-shape`) tidak menyentuh DOM dan dapat digunakan murni deklaratif di dalam JSX React `<svg>`, sedangkan `d3-selection` / `d3-axis` wajib diisolasi dalam `useEffect + ref` agar tidak berbenturan dengan Virtual DOM React.
- **Advisor Assessment:**
  - **Direkomendasikan secara selektif (sub-modul ringan seperti `d3-scale` / `d3-shape`)** bila Bab 04 (*The Architecture*) dan skala kronologi Bab 03 membutuhkan diagram SVG presisi (mis. *core count / bandwidth scaling*, *render pipeline stages*, *timeline ticks*). Hindari mengimpor bundling seluruh monolith `d3` jika beberapa fungsi pembantu CSS/SVG atau sub-modul kecil sudah mencukupi.

### 6. Three.js / React Three Fiber (`@react-three/fiber`)
- **Temuan Eksplorasi + Context7 (`/pmndrs/react-three-fiber`):**
  - Mengamati *Lusion* dan *Persepolis* menegaskan dua sisi: *Lusion* menjalankan lingkungan WebGL berlayar penuh yang dirender secara berkelanjutan (`Directly observed` pada panggung `#canvas` WebGL2 persisten; *frame rate* aktual tidak diukur), dan bersama *Persepolis* menunjukkan risiko kompleksitas aset/rendering di seluruh sesi, sedangkan *Lando Norris* membuktikan efektivitas menempatkan `<canvas>` terisolasi hanya untuk objek simbolik/fokus. React Three Fiber memungkinkan `<Canvas frameloop="demand">` bersama `invalidate()`, sehingga perulangan rendering aktif (`requestAnimationFrame` loop R3F) berhenti memproduksi *frame* baru ketika model diam hingga ada perubahan state, interaksi, atau pemanggilan `invalidate()`. Meski demikian, hal ini hanya menghentikan produksi *frame* adegan 3D berkelanjutan dan tidak mengklaim utilisasi GPU total peramban menjadi nol (aktivitas *compositing* maupun proses peramban lain tetap dapat menggunakan GPU).
- **Advisor Assessment:**
  - **Direkomendasikan secara sangat selektif & terisolasi** (*lazy-loaded React Three Fiber + `<Canvas frameloop="demand">`*) khusus untuk **Tier 3 Iconic GPU 3D Inspector** (Bab 03) — serta sebagai kandidat opsional terukur bagi Tahap 2 *Opening Sequence* jika prototipe membuktikan versi WebGL lebih unggul dari CSS/SVG expanding frame (`OD-005`). Wajib disertai *explicit GPU resource disposal* (`geometry.dispose()`, `material.dispose()`) dan *2D editorial archival photo fallback* bila perangkat memiliki batasan WebGL atau `reduced-motion` aktif (`PRD-PERF-005`).

### 7. WebGL & 2D Canvas Alternatives
- **Temuan Eksplorasi:**
  - `SYBIOSME` memicu 14 `<canvas>` serentak (halftone + curved work tiles); `The Other Side of Truth` memakai 1 kanvas backdrop full-viewport; `AD.BOUTIQUE` membuktikan hasil amat sinematik tanpa satupun `<canvas>`.
- **Advisor Assessment:**
  - Untuk latar *Silicon Particle Field* (`OD-007`), **prioritaskan satu `<canvas>` 2D terpadu yang hemat** (memulai uji prototipe dengan batas sementara seperti `DPR ≤ 1.5` sebagai **titik awal prototipe sementara** — bukan standar desain/performa final yang disetujui — serta berhenti di luar viewport dan nonaktif di `reduced-motion`) atau garis SVG statis bergaya kontur (*Lando Norris*) sebelum mempertimbangkan *shader WebGL custom* kedua. Jangan pernah menumpuk multi-konteks WebGL bersamaan karena browser membatasi jumlah konteks WebGL aktif secara ketat.

### 8. Summary Tooling Readiness Matrix

| Technology | Recommended Role | Conditional Approval Needed (`AGENT_GOVERNANCE`)? | Justification Threshold |
| --- | --- | --- | --- |
| **CSS / Native + Custom Properties** | Default micro-interactions, layout, chapter atmosphere luminance shift | Technical Advisor scope | Always use first (*Simplest Reliable Solution*) |
| **Native Document Scroll** | Primary documentary scroll backbone | Technical Advisor scope | Default until prototype proves Lenis benefits |
| **Lenis (`autoRaf: false`)** | Optional inertia smoothing evaluated vs native scroll | Creative Director + Advisor (`OD-009` UX feel) | Adopt only if desktop scroll-scrubbing visibly stutters |
| **GSAP + ScrollTrigger (`useGSAP`, `matchMedia`)** | Primary timeline choreography (Opening + Ch 03 horizontal segment) | Creative Director (`experience-affecting`) | Justified by `PRD-UX-001` & `PRD-CH03-002` horizontal pin |
| **Motion (`motion/react`)** | Optional React stateful drawer/modal transitions (`reducedMotion="user"`) | Creative Director if UI motion spec relies on it | Skip unless CSS `<dialog>` / state layout falls short |
| **D3.js (`d3-scale` / `d3-shape`)** | Declarative SVG math/paths for Ch 04 Architecture & Ch 03 scale ticks | Technical Advisor scope | Adopt for non-trivial quantitative/pipeline diagrams |
| **Three.js / R3F (`frameloop="demand"`)** | Lazy-loaded Tier 3 Iconic GPU 3D inspection (+ prototype check for Opening) | Creative Director (`experience-affecting` + `OD-011` assets) | Justified only with verified authentic 3D GPU assets |
| **Single 2D Canvas / SVG Contours** | Optional lightweight Silicon Particle Field / halftone backdrop | Creative Director (`OD-007` prototype evaluation) | Zero extra WebGL contexts; instant reduced-motion disable |
