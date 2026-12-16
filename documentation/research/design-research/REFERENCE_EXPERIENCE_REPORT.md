# SILICON — Reference Experience Report & Application Classification

- **Status:** PROPOSED
- **Version:** 0.1
- **Layer:** Non-Normative Research Input (`research/design-research/`)
- **Source:** Task 07 Phase 2 (A–G Experience Anatomy) & Phase 3 (1–6 Evaluation + `ADOPT` / `ADAPT` / `REJECT`)
- **Evidence Basis:** Live Playwright exploration (`1440x900`) recorded in [MCP_EXPLORATION_LOG.md](./MCP_EXPLORATION_LOG.md)

> **NON-NORMATIVE RESEARCH NOTICE:**
> Evaluasi di bawah ini merupakan masukan analitis untuk Phase 4 (`02-design/`) dan **tidak** mengikat sebelum melalui validasi prototipe dan persetujuan Creative Director. Klasifikasi **`ADOPT`**, **`ADAPT`**, atau **`REJECT`** mengacu pada kesesuaian terhadap Layer 2 (`01-product/*` v1.0 `APPROVED`) dan [ANTI_SLOP_RULES.md](../../00-governance/ANTI_SLOP_RULES.md). Prinsip desain diekstrak — identitas visual referensi tidak disalin.

---

## Reference 01 — SYBIOSME (`https://www.sybiosme.com/en`)

### Experience Anatomy (Phase 2 A–G)
- **A. First Impression (`Directly observed`):** Visitor segera disambut bidang halftone abu-abu charcoal dengan aksen cahaya halus berdenyar, wordmark raksasa edge-to-edge `"SYBIOSME"` di bagian bawah layar, pernyataan singkat di kanan, harga/CTA di kiri, dan empat tombol ikon bulat ringkas di kanan atas. Tujuan situs tertangkap dalam < 2 detik, namun situs live Des 2026 tampil jauh lebih komersial-agensi ketimbang portofolio editorial terdahulu.
- **B. Navigation (`Directly observed`):** Header tetap minimal: monogram `S` di kiri, klaster ikon kanan atas (`Contact`, `Audio`, `Account`, `Menu`). Mengklik `Menu` membuka panel mengambang kompak bernomor `01`–`06` dengan penanda titik aktif. Orientasi terjaga baik meski menu tidak selalu terbuka; klik `#process` menggulir halus tepat ke bab tersebut.
- **C. Scroll Experience (`Directly observed`):** Memakai kontainer `<div class="lenis">` tetap (`19581px` tinggi virtual) yang memperhalus guliran vertikal sekaligus memicu transisi latar gelap-terang (`#top` charcoal -> `.story-process`/`.story-road` hampir hitam -> `#work` putih pucat `#f5f5f5`) serta menyematkan panel progresif pada `.story-process` dan `.story-road`. Guliran terasa mulus tanpa mengunci pengguna secara paksa.
- **D. Motion & Transitions (`Directly observed`):** Gerakan ditumpukan pada tiga lapisan: canvas halftone ambient yang merespons guliran/atmosfer, penggaris titik vertikal bergaris tanggal/step (`.story-process`), serta tile 3D melengkung di `#work`. Tempo ritmis dan terkendali, walau lengkungan tile di `#work` teramati menabrak awal teks judul `"Made for you."` pada offset tertentu (`sybiosme-05-work.png`).
- **E. Interaction (`Directly observed` / `Partially observed`):** Klik `Menu` (`e12`) dan loncat bab `#process` berfungsi halus. Audio button terdeteksi di DOM dengan peringatan standar browser (`AudioContext` diblokir sebelum gestur). Interaksi paket radio `#pricing` & suara aktual tidak diuji (`Not tested`).
- **F. Visual Composition (`Directly observed`):** Mengandalkan ruang negatif besar, pengontrasan skala ekstrem antara wordmark display raksasa dan copy tubuh ringan (`Overused Grotesk` + `SYBIOSME Numerals Copy`), serta transisi nilai warna (abu medium -> hitam pekat -> off-white).
- **G. Overall Experience (`Directly observed`):** Kesan bersih dan presisi muncul bukan dari hiasan glow atau kartu seragam, melainkan dari **ketekunan satu motif visual (halftone grid / penggaris titik)** yang mengaitkan latar, penanda proses, dan ritme baca dari atas ke bawah.

### Evaluation & SILICON Classification (Phase 3)
1. **Observed Experience:** Latar halftone ambient berevolusi mengikuti atmosfer tiap seksi di dalam kontainer Lenis, dipadukan drawer bernomor `01`–`06` dan seksi `.story-process` berpenanda penggaris titik (`MON DEC 14`..`WED DEC 16`).
2. **Interaction Breakdown:** Drawer navigasi terstruktur cepat, anchor scroll bekerja dalam `.lenis`, WebAudio menunggu klik sadar pengguna (mencegah kejutan suara).
3. **Strengths:** Konsistensi motif halftone monokromatik; transisi atmosfer antar-seksi tanpa terasa terputus; menu kompak bernomor `01–06` beridentitas kuat; ruang negatif sangat lega.
4. **Weaknesses:** Ketergantungan 14 elemen `<canvas>` bersamaan menaikkan beban DOM/GPU; pada `#work`, elemen visual melengkung sempat menumpuk sebagian judul teks saat bergulir; penekanan komersial agensi di Hero (`$119/month`) bertolak belakang dengan nada dokumenter.
5. **Design Insights:** (a) Satu tekstur grafis berkarakter (titik/silikon halus) dapat berfungsi sebagai benang merah lintas bab ketimbang latar dekoratif generik; (b) penggaris titik tipis sangat efektif menandai urutan waktu tanpa kotak kartu; (c) pergeseran luminans antar-bab membangun suasana secara non-verbal.

| Insight / Pattern | Classification | Rationale for SILICON |
| --- | --- | --- |
| Compact numbered index overlay (`01`–`05` chapters) & active marker | **`ADOPT`** | Memenuhi `PRD-UX-002` (navigasi minimalis berbasis garis/angka tanpa menuh-menuhi navbar) dan menjaga orientasi antar-bab. |
| Subtle ambient particle/dot-grid field that stays monochrome & reactive | **`ADAPT`** | Relevan untuk *Silicon Particle Field* (`PROTOTYPE DIRECTION`), namun wajib dibatasi 1 `<canvas>` ringan (bukan 14 canvas) dan tunduk pada `OD-007` + `prefers-reduced-motion`. |
| Step-by-step dotted ruler / hairline tick progress visual | **`ADAPT`** | Berguna untuk skala waktu historis Chapter 03 atau Chapter 04; hindari tanggal kalender komersial dan jaga jarak aman agar grafik tidak menindih tipografi. |
| Heavy 3D-warped portfolio tiles colliding with editorial headlines (`#work`) | **`REJECT`** | Melanggar kejelasan baca editorial (`PRD-CORE-003`) dan `ANTI_SLOP_RULES.md`. |
| Pre-gesture autoplaying WebAudio / commercial pricing hero framing | **`REJECT`** | Audio harus opt-in pasca-gestur; nada hero harus dokumenter historis, bukan landing page SaaS. |

---

## Reference 02 — AD.BOUTIQUE (`https://www.ad.boutique/`)

### Experience Anatomy (Phase 2 A–G)
- **A. First Impression (`Directly observed`):** Setelah preloader angka persentase singkat (`94%`), pengunjung disambut video arsitektural berlayar penuh dengan lapisan gelap tipis, judul hero besar dua baris yang memadukan sans geometris dan italic serif ekspresif, lead 2–3 baris ringkas, dan satu CTA titik neon halus. Langsung terasa sinematik dan editorial.
- **B. Navigation (`Directly observed`):** Navigasi paling minimal di atas lipatan: wordmark di kiri, `• Menü` di kanan. Ketika bergulir ke tubuh halaman, pill tombol bulat `Menü` muncul konsisten di tengah bawah layar. Membuka `Menü` menghadirkan *bottom drawer* berisi 8 pratinjau skematik miniatur tiap halaman. Catatan friksi: *cookie banner* di sudut kanan bawah sempat menimpa pratinjau terakhir (`Kontakt`) pada `1440x900`.
- **C. Scroll Experience (`Directly observed`):** Guliran vertikal dokumen standar sepenuhnya tanpa virtual hijack maupun canvas WebGL (`canvases: []`). Seksi `.adb-zoom` (`2160px`) memandu transisi dari video hero ke halaman kertas hangat bergaya majalah cetak.
- **D. Motion & Transitions (`Directly observed`):** Animasi tipis, terukur, fokus pada pelepasan tipografi, perpindahan scrim gelap ke kertas hangat editorial (`adb-paper`), dan status hover kursor. Tidak ada efek melambung atau 3D berlebihan.
- **E. Interaction (`Directly observed` / `Partially observed`):** Klik `Menü`, `Escape` menutup drawer, dan scroll ke studi kasus asimetris diuji dan responsif instan. Tombol `Film anhalten` tersedia di DOM namun tidak diklik (`Not tested`).
- **F. Visual Composition (`Directly observed`):** Kekuatan utamanya adalah **disiplin tipografi dua suara** (`Satoshi` tebal untuk fakta/judul tegas + `serifItalic` anggun untuk penekanan naratif, misalnya `"in drei Monaten, nur digital."`) dipasangkan fotografi penuh nafas dan ruang kosong asimetris yang lebar.
- **G. Overall Experience (`Directly observed`):** Terasa seperti editorial cetak kelas atas yang diberi satu layer gerak halus: **tidak adanya kanvas 3D berat membuat tipografi dan video nyata menjadi pusat perhatian dengan responsivitas sangat ringan**.

### Evaluation & SILICON Classification (Phase 3)
1. **Observed Experience:** Transisi mulus dari Fullscreen Dark Video Hero menjadi sebaran editorial kertas-hangat berkolom asimetris, dibantu drawer navigasi berskema mini dan tombol menu bawah tengah saat menggulir.
2. **Interaction Breakdown:** Drawer navigasi kaya informasi tanpa menghalangi hero; penutupan lewat `Escape` dan tombol `Schließen` intuitif.
3. **Strengths:** Kombinasi video hero + dark scrim sangat terukur (`havenstone-weit.mp4` tanpa bloat JS 3D); hierarki tipografi sans-tegas + aksen kontras sangat bersih; nol WebGL sehingga stabil & cepat; menyertakan tombol pause film (`Film anhalten`) untuk aksesibilitas.
4. **Weaknesses:** Preloader angka persentase terasa sedikit arbitrer untuk halaman tanpa aset 3D besar; banner persetujuan kuki bertabrakan dengan kartu `Kontakt` pada drawer navigasi bawah; banyak aset CSS/gambar dilabeli `link rel="preload"` tapi memicu 18 peringatan konsol karena belum langsung terpakai.
5. **Design Insights:** (a) Video hero ber-scrim gelap + dua hingga tiga baris teks fokus jauh lebih sinematik daripada pamer efek WebGL; (b) variasi tempo teks editorial (lebar penuh vs split 50:50 asimetris) menjaga ritme dokumenter panjang tetap segar; (c) tombol jeda video sangat berharga untuk mengurangi gangguan gerak.

| Insight / Pattern | Classification | Rationale for SILICON |
| --- | --- | --- |
| Fullscreen dark-scrimmed hero video + ultra-clean minimal chrome + pause control | **`ADOPT`** | Mendukung langsung tahap 4 *Opening Sequence* (`PROTOTYPE DIRECTION`) & atmosfer gelap-sinematik (`PRD-VIS-001`) dengan kontrol aksesibilitas. |
| Asymmetric 2-column & editorial typographic rhythm (concise copy next to authentic visual) | **`ADOPT`** | Ideal untuk bab narasi (`Ch 01 The Beginning`, `Ch 02 The Minds Behind`) agar teks tetap ringkas & visual-led (`PRD-CORE-003`). |
| Wireframe mini-previews inside compact chapter navigation drawer | **`ADAPT`** | Bisa diadaptasi menjadi indeks ringkas 5 bab SILICON pada drawer opsional, sambil memastikan tidak ada tabrakan Z-index footer/cookie UI. |
| Adopting Light warm paper theme as primary global identity or adding Satoshi/Serif font outside Prototype 01 | **`REJECT`** | SILICON memiliki arah *Dark Cinematic + Minimal Editorial* (`APPROVED`) dan tipografi Prototype 01 `Space Grotesk` / `Manrope` / `Oswald` (`PRD-VIS-003`). |
| Blocking percentage preloader without genuine streaming progress need | **`REJECT`** | Gunakan transisi pembuka yang bermakna (*4-Stage Opening Sequence*), bukan bar/angka persentase hiasan. |

---

## Reference 03 — Lando Norris (`https://landonorris.com/`)

### Experience Anatomy (Phase 2 A–G)
- **A. First Impression (`Directly observed`):** Langsung menempel di ingatan lewat **komposisi berlapis real-ke-wireframe**: potret fotografi di tengah dipadukan helm 3D setengah-transparan/terbelah pada `canvas.gl`, dikelilingi garis kontur tipis mirip garis teknik, dengan widget metadata kecil di pojok kiri bawah (`NEXT RACE / SAKHIR GP`). Identitas tokoh dan gairah motorsport terasa instan.
- **B. Navigation (`Directly observed`):** Top bar sangat ringkas (wordmark, monogram tengah, tombol aksi kontras di kanan, tombol menu dua-garis). Saat menu dibuka (`landonorris-04-menu.png`), panel terbagi dua: kisi `2x2` foto hitam-putih yang menyala penuh warna saat menyorot halaman aktif, diimbangi daftar navigasi display raksasa di kanan dengan coretan garis-sirkuit aktif. Kelemahan nyata teramati: logo tetap kiri atas (`LANDO NORRIS`) menimpa sudut atas kartu helm pertama saat menggulir melewati seksi *Helmets*.
- **C. Scroll Experience (`Directly observed`):** Scroll vertikal mulus (`13581px`) berpadu mulus dengan perubahan atmosfer antar-blok: putih-batu teknis -> zaitun gelap hangat pada `.is-horizontal-track` (kolase kronologis asimetris bertahun & lokasi) -> hitam matte gelap pada `.home-helmets`.
- **D. Motion & Transitions (`Directly observed`):** Gerakan terasa "mekanik-presisi": garis kontur topografik dan batas kartu bersudut miring (*chamfered/notched card labels*) memberi sensasi dokumen teknik/telemetry tanpa meniru UI game murahan.
- **E. Interaction (`Directly observed` / `Partially observed`):** Opening canvas 3D, pergeseran ke seksi kolase horizontal-track dan grid helm, serta pembukaan full-screen split Menu berhasil diverifikasi (`0` error/warning). Namun di DOM beranda, item individual grid `.home-helmets` tidak mengekspos tautan inspeksi detail langsung (`Not tested` di subpage `/on-track`).
- **F. Visual Composition (`Directly observed`):** **Helmets Hall of Fame (`landonorris-03-helmets.png`)** menampilkan pengarsipan objek yang sangat kuat: grid 4 kolom *masonry/staggered* berjarak lega di atas latar hitam pekat, di mana setiap objek helm terisolasi sempurna dalam bingkai garis tipis bersudut takik (`Discoball 2025`, `Porcelain 2024`, `Dark Mode 2024`). Tanpa deskripsi panjang di kartu!
- **G. Overall Experience (`Directly observed`):** Terasa seperti **arsip kurasi piala dan objek desain pribadi**, bukan katalog produk jualan — kunci penciptaannya adalah isolasi objek foto beresolusi tinggi, takik sudut label bersahaja (*nama + tahun*), dan ketidakseragaman (*stagger*) tata letak kolom.

### Evaluation & SILICON Classification (Phase 3)
1. **Observed Experience:** Perpaduan potret + wireframe 3D hero, kolase historis bertahun dan kutipan tangan di tengah perjalanan scroll, serta puncak objek-sentris di *Helmets Hall of Fame* pada kanvas hitam matte.
2. **Interaction Breakdown:** Split Menu visual berfungsi sangat ekspresif dengan 0 console errors; peralihan latar warna antar-bab mempertegas perbedaan konteks (karir vs arsip helm).
3. **Strengths:** Referensi terbaik sejauh ini untuk **presentasi objek historis tanpa nuansa e-commerce** (`Helmets Hall of Fame`); penggabungan garis teknis/kontur tipis dengan tipografi ekspresif; label kartu minimalis (`Nama + Tahun` pada sudut takik) menghormati visual objek; nol error/warning konsol.
4. **Weaknesses:** Wordmark tetap di kiri atas bertabrakan secara visual di atas kartu helm kanan-kiri saat discroll; kartu helm di beranda tampak pasif tanpa indikator langsung apakah bisa diperbesar/diinspeksi lebih jauh; warna neon-lime cukup dominan pada beberapa aksen.
5. **Design Insights:** (a) Bingkai garis tipis gelap + label takik sudut bawah (`Nama GPU + Tahun Arsitektur`) mencegah koleksi GPU terasa seperti kartu toko/SaaS generik; (b) variasi *masonry* asimetris memberi ritme kuratorial museum pasca-timeline horizontal; (c) perpaduan grafis skematik-kontur dan fotografi menciptakan nuansa teknik tanpa HUD klise.

| Insight / Pattern | Classification | Rationale for SILICON |
| --- | --- | --- |
| Staggered editorial dark masonry grid + notched corner metadata labels (`Name + Year`) | **`ADOPT`** | Pola sangat kuat untuk *Iconic GPU Collection* Chapter 03 (`PROVISIONAL` -> menggeser nuansa katalog SKU menjadi arsip objek bermakna). Tambahan wajib: penanda jelas hanya untuk GPU Tier 3 yang interaktif 3D! |
| Photographic / object isolation enhanced by thin contour/wireframe technical overlay | **`ADAPT`** | Dapat dipakai selektif pada *Tier 3 Iconic GPU* atau Chapter 04 penjelasan arsitektur (silikon/die diagram di atas foto PCB asli), bukan di semua gambar. |
| Hybrid atmospheric ground shift from chapter narrative surface to deep obsidian archive | **`ADAPT`** | Selaras dengan *Hybrid chapter atmospheres* (`PRD-UX-005`), asal tetap menjaga palet monokrom dasar + aksen hijau/merah kontekstual (`OD-007`). |
| Fixed header wordmark overlapping grid photography & passive grid items lacking clear inspect affordance | **`REJECT`** | Header SILICON tidak boleh menumpuk gambar kurasi; setiap kartu Tier 2/3 harus punya kejelasan klik-detail / kontrol eksplorasi. |

---

## Reference 04 — Lusion (`https://lusion.co/`)

### Experience Anatomy (Phase 2 A–G)
- **A. First Impression (`Directly observed`):** Bingkai terang keabu-biruan (`#f0f1fa`) memeluk jendela panggung WebGL2 gelap bersudut membulat penuh obyek 3D mengilap & matte yang tampak tangibel/fisik. Header minimalis bertumpu pada satu pernyataan 3-baris bersih di atas panggung 3D. Kesan studio teknik WebGL sangat kuat dalam 1 detik.
- **B. Navigation (`Directly observed`):** Header 3 tombol kanan atas (`Audio`, `LET'S TALK`, `MENU`) ringkas. Mengklik `MENU` membuka daftar putih bertumpuk kecil di sisi kanan layar tanpa menutupi seluruh panggung utama — sehingga pengunjung tetap sadar posisi sedang di proyek mana.
- **C. Scroll Experience (`Directly observed`):** Scroll bawaan browser dinonaktifkan total (`html, body { overflow: hidden }`, `scrollH: 900`) dan diganti virtual scroll terikat penuh ke animasi kamera 3D serta transformasi frame (`+ + SCROLL TO EXPLORE + +`). Mengirimkan guliran mengembang-luaskan bingkai hero menjadi *Showreel* layar penuh yang presisi.
- **D. Motion & Transitions (`Directly observed`):** Transisi *expanding frame* antara hero dan reel sangat halus dan bermakna; penanda garis silang `+` di pinggir bingkai memberi estetika kalibrasi optik/kamera tanpa terkesan *sci-fi* klise.
- **E. Interaction (`Directly observed` / `Partially observed`):** Virtual scroll menggerakkan skena penuh `PLAY REEL` (`h1Top` bergeser hingga `-2050`), Menu kanan terbuka bersih. Namun ketika terhubung ke pemutar eksternal Vimeo di lingkungan terbatas sandbox, oEmbed memunculkan 5 error koneksi (`net::ERR_CONNECTION_REFUSED`) — menunjukkan risiko ketergantungan host video eksternal (`Directly observed`). Drag physics objek hero tidak diuji (`Not tested`).
- **F. Visual Composition (`Directly observed`):** Tipografi `Aeonik` bersih berpadu `IBMPlexMono` mikro berdisiplin tinggi; kontras kuat antara bingkai terang `#f0f1fa` vs kanvas gelap 3D (kebalikan dominan gelap SILICON, namun teknik *expanding frame*-nya relevan!).
- **G. Overall Experience (`Directly observed`):** Sensasi futuristik namun elegan datang dari **kualitas materialitas pencahayaan 3D PBR + framing optik bersih** — di sisi lain, virtual scroll penuh membuat pengalaman terasa sangat "terkendali penuh oleh mesin skena" (risiko tinggi bila diimplementasikan pada situs panjang seperti SILICON).

### Evaluation & SILICON Classification (Phase 3)
1. **Observed Experience:** Pengalaman berbasis panggung WebGL2 tunggal (`#canvas`) berbingkai ruang terang dan marker teknis `+`, meluas dinamis saat digulir menuju video reel dan grid proyek 2 kolom.
2. **Interaction Breakdown:** Virtual scroll berhasil menggeser kamera dan skala bingkai; menu mengambang kanan mempertahankan konteks halaman; kegagalan Vimeo oEmbed memunculkan 5 error konsol saat endpoint video luar tertolak.
3. **Strengths:** Teknik *Expanding Frame* (`hero frame -> full stage`) sangat berkelas; penanda mikro `+` & tipografi mono memberi presisi teknik tanpa HUD AI generik; Menu kompak yang tidak menghapus konteks visual di belakangnya.
4. **Weaknesses:** Penguncian penuh `overflow: hidden` + `scrollH: 900` mengorbankan scrollbar standar browser, pencari halaman (`Ctrl+F`), dan berisiko pada *accessibility / trackpad momentum* berbeda-beda; kanvas WebGL penuh permanen menuntut daya GPU tinggi sepanjang sesi; ketergantungan video oEmbed eksternal rentan putus.

| Insight / Pattern | Classification | Rationale for SILICON |
| --- | --- | --- |
| Expanding Frame transition principle (`rounded viewport stage -> fullscreen cinematic montage`) | **`ADAPT`** | Menginspirasi langsung Tahap 2 (`Expanding Frame / 3D Tunnel`) menuju Tahap 3 (`Cinematic Montage`) pada Opening Sequence SILICON — versi SILICON harus ber-ground gelap dan menyertakan tombol `Skip` / fallback ringan. |
| Subtle technical crosshair calibration ticks (`+`) paired with monospace micro-labels | **`ADAPT`** | Cocok untuk aksen `Oswald` / teknis Chapter 03 & Chapter 04 dengan takaran sangat hemat agar bebas AI-slop HUD. |
| Compact docked Menu card that retains underlying documentary context | **`ADOPT`** | Cocok sebagai model drawer indeks bab opsional tanpa perlu memutus alur fokus pengunjung. |
| Full-page `overflow: hidden` virtual-scroll WebGL engine & always-on heavy `<canvas>` scene | **`REJECT`** | Bertentangan dengan *Native scrolling priority* / aksesibilitas baca dokumenter (`PRD-TECH-001`, `PRD-PERF-001`) dan prinsip *Selective Technological Complexity* (`PRODUCT_PHILOSOPHY.md` §9). |
| Dependent third-party external video oEmbed (Vimeo API failure observed) | **`REJECT`** | Video historis/Opening SILICON harus self-hosted terkompresi lokal/CDN dengan poster fallback teruji, bukan bergantung embed rentan blokir. |

---

## Reference 05 — Persepolis Reimagined (`https://persepolis.getty.edu/`)

### Experience Anatomy (Phase 2 A–G)
- **A. First Impression (`Directly observed`):** Salah satu pembuka dokumenter terbaik dari enam referensi: lanskap kabut senja berdimensi halus + siluet bukit dan pepohonan, merek kuratorial kecil `Getty`, satu kalimat historis serif bermartabat (`"Twenty-five hundred years ago..."`), serta tombol lingkaran konsentris berlabel `"Scroll to continue"`. Tanpa kesibukan UI — pengunjung langsung merasakan skala sejarah dan keheningan atmosferik.
- **B. Navigation (`Directly observed` / `Partially observed`):** Pada prolog pembuka, tombol menu sudut kanan atas sengaja disembunyikan (`opacity: 0`), menyisakan hanya `Accessibility options` (gigi roda) dan `Change sound volume` di kanan bawah serta garis progres tipis vertikal berwarna emas amber di sisi kanan layar. Ini memandu narasi berurut secara paksa di awal — efektif secara sinematik, namun membatasi pengunjung berulang yang ingin langsung melompat ke bab monumen tertentu.
- **C. Scroll Experience (`Directly observed`):** Memakai kanvas WebGL penuh dengan `body { overflow: hidden }` serta penggerak wheel-listener langsung pada `#canvas`. Guliran tidak memindahkan scrollbar dokumen melainkan **mengendalikan progres atmosfer & partisi kabut** selapis demi selapis (`fogTransitionIn1080p.mp4` + 3D terrain -> kemunculan kota kuno Persepolis di balik kabut -> gerbang `ENTER`). Menariknya, tombol keyboard `Enter` gagal memicu perpindahan sebelum progres prolog terpenuhi.
- **D. Motion & Transitions (`Directly observed`):** Transisi kabut video terlapisi dan *cross-dissolve* kalimat naratif menghadirkan tempo kontemplatif yang sangat cocok dengan bobot sejarah. Catatan kelemahan: saat input wheel datang bertumpuk cepat (`persepolis-03-interactive.png`), teks transisi lama (`"Today, we know it as Persepolis."`) sempat menimpa sesaat di atas judul besar (`"Persepolis Reimagined"`).
- **E. Interaction (`Directly observed` / `Partially observed`):** Mengirimkan burst `WheelEvent` pada `#canvas` menggeser tahapan prolog 1 -> 2 -> Hero `ENTER`, lalu klik `Enter` membawa ke visual kota terpadu (`"Founded by Darius I around 518 BC,"`). Mengklik `Accessibility options` langsung merapikan kanvas ke tampilan statis mudah baca dan membuka dialog pemilihan bahasa 8 aksara (`Arabic`, `Persian`, `Chinese`, `Hindi`, dll.). Eksplorasi peta monumen lanjutan (`Open menu`) tidak tercapai penuh dalam batas prolog (`Partially observed`).
- **F. Visual Composition (`Directly observed`):** Penulisan serif klasik (`Maghfirea`) berjarak baris sangat lapang di tengah pemandangan rekonstruksi berdebu hangat keemasan menciptakan suasana pameran museum digital berkelas tertinggi.
- **G. Overall Experience (`Directly observed`):** Terasa seperti **dokumenter interaktif berskala museum**: penciptanya bukan kemewahan widget, melainkan **kesabaran narasi satu gagasan per layar** yang mengizinkan atmosfer dan visual kota berbicara bersama satu kalimat editorial.

### Evaluation & SILICON Classification (Phase 3)
1. **Observed Experience:** Prolog bertahap melalui kabut tipis menuju rekonstruksi istana Persepolis dengan narasi historis satu baris per ketukan, diiringi kendali aksesibilitas & multibahasa.
2. **Interaction Breakdown:** `#canvas` merespons wheel terarah (namun mengabaikan key `Enter` awal & synthetic window wheel); klik `Enter` berjalan halus; tombol Aksesibilitas segera meminimalkan distraksi dan membuka pilihan bahasa lengkap.
3. **Strengths:** Referensi tolok ukur tertinggi untuk **nada dokumenter autentik**, **penceritaan bertempo satu gagasan per momen**, **transisi atmosferik yang bermakna** (kabut -> pencerahan situs sejarah), dan **kontrol aksesibilitas kelas museum** di sudut layar sejak awal.
4. **Weaknesses:** Penguncian menu eksplorasi (`Open menu opacity: 0`) selama prolog cukup lama dan ketiadaan tombol *Skip Intro* terlihat jelas dapat membuat pengunjung kembali merasa terjebak; input wheel cepat menyebabkan teks sementara saling tumpang-tindih sesaat (`persepolis-03-interactive.png`); ketiadaan scrollbar alami.

| Insight / Pattern | Classification | Rationale for SILICON |
| --- | --- | --- |
| Museum-grade documentary tone: one crisp historical beat per visual frame + atmospheric reveal | **`ADOPT`** | Menyempurnakan prinsip `PRD-CORE-003` & *Storytelling Flow* Layer 2 (terutama Opening -> Ch 01 -> Ch 03 transisi era). |
| Visible, dignified **Accessibility / Reduced Motion & Audio toggle** accessible from frame 1 | **`ADOPT`** | Teladan implementasi nyata bagi `PRD-PERF-001` (`prefers-reduced-motion` + fallback statis terkurasi + kontrol mute sadar). |
| Progressive atmospheric veil clearing to reveal historical milestone | **`ADAPT`** | Dapat diterjemahkan menjadi konsep terungkapnya era historis GPU / transisi monokrom ke aksen era di Opening atau Chapter 03. |
| Blocking navigation access / unskippable locked prologue without visible Skip cue | **`REJECT`** | Melanggar prinsip *Skip / usability* (`PRODUCT_PHILOSOPHY.md` §13 & `PRD-UX-006`) — Opening Sequence SILICON harus dapat dilewati dengan mudah. |

---

## Reference 06 — The Other Side of Truth (`https://theothersideoftruth.com/`)

### Experience Anatomy (Phase 2 A–G)
- **A. First Impression (`Directly observed`):** Langsung menyengat kesadaran lewat latar gradien kuning-biru penuh layar bertindih tipografi raksasa miring `"UKR"`, bilah navigasi super-tipis bermarka waktu nyata (`KYIV, UKRAINE GMT+3` & `DAYS OF WAR: 1757`), indeks bab horizontal tepat di tengah horizon (`/ BEGINNING / DATE / WAR IN NUMBERS / ...`), dan sebuah tombol sakelar perspektif paling atas (`WORLD TRUTH [o] RUSSIAN TRUTH`).
- **B. Navigation (`Directly observed`):** Menggabungkan **indeks bab horizontal bergaris (`/ BEGINNING` s/d `/ SUPPORT`)** yang langsung mengomunikasikan struktur 7 bab dokumenter dari atas ke bawah, ditambah tombol hamburger dua-garis standar di kanan atas untuk akses menu seluler/laci. Orientasi amat tinggi sejak detik pertama tanpa kotak menu berat.
- **C. Scroll Experience (`Directly observed`):** Mengandalkan scroll vertikal alami (`36997px`) yang dipadukan GSAP ScrollTrigger dan satu kanvas Pixi/WebGL atmosferik. Seksi `#date` menyulap tanggal (`24 FEB 2022`) menjadi blok tipografi raksasa penuh viewport melintas horizontal dengan catatan fakta mikro monospaced (`Nitti-Normal`) di tepi garis rambut `+`.
- **D. Motion & Transitions (`Directly observed`):** Setiap gerak bersifat naratif-jurnalistik: paling berkesan adalah perpindahan mode `WORLD TRUTH` <-> `RUSSIAN TRUTH` yang menyapu seluruh layar dengan tirai merah darah (`otherside-02-toggle.png`) sekaligus menyisipkan balok sensor merah/putih di atas foto dan mengganti narasi teks (`otherside-03-timeline.png`).
- **E. Interaction (`Directly observed` / `Partially observed`):** Menguji klik sakelar `toggle view` (terkonfirmasi mengganti sudut pandang DOM editorial secara real-time) dan scroll hingga `#date` (`scrollY: 7200`). Konsol memunculkan `8` peringatan `GSAP target not found` akibat animasi ScrollTrigger menyasar node yang berubah/belum termuat. Galeri foto di `#destruction` dan tautan donasi eksternal belum diklik (`Not tested`).
- **F. Visual Composition (`Directly observed`):** Keseimbangan mencolok antara **tipografi display raksasa sebagai lanskap visual** (`HelveticaNeueCyr Heavy`) dengan **anotasi fakta forensik serba kecil ber-monospaced** (`Nitti-Normal`) di atas bidang grid rambut tipis dan marka silang `+`.
- **G. Overall Experience (`Directly observed`):** Pengalaman terasa mendesak, tajam, dan jujur seperti **pameran jurnalisme investigasi interaktif**, dicapai melalui kombinasi metadata hidup (*timestamps*, penanda tanggal besar), tata letak garis tipis presisi, dan mekanisme perbandingan perspektif secara langsung.

### Evaluation & SILICON Classification (Phase 3)
1. **Observed Experience:** Dokumenter kronologis multi-bab bergulir vertikal yang memungkinkan pengguna berpindah sudut pandang editorial seketika, dengan bagian tanggal/kronologi berskala tipografi ekstrem dan anotasi garis rambut presisi.
2. **Interaction Breakdown:** Klik sakelar perspektif langsung menukar konten editorial dan palet suasana; indeks bab `/ CHAPTER` memudahkan pemindaian struktur keseluruhan sejak hero.
3. **Strengths:** **Struktur orientasi garis & garis miring (`/ BEGINNING / DATE / ...`)** luar biasa selaras dengan konsep *Minimal Line-Based Navigation* SILICON; skala kontras antara tahun/tanggal monumental (`24 FEB 2022`) dan catatan teknik mikro menciptakan drama dokumenter yang kuat tanpa objek 3D rumit; perbandingan paralel dua narasi sangat inspiratif secara struktural.
4. **Weaknesses:** Peringatan konsol GSAP (`8` target tidak ditemukan saat scroll cepat / toggle) membuktikan kerapuhan jika DOM kondisional tidak dibersihkan/dikelompokkan lewat `gsap.context()` / `useGSAP()`; durasi scroll `36997px` sangat panjang; tirai transisi penuh warna pekat merah terlalu agresif/traumatis bila diterapkan tanpa keperluan naratif setinggi topik perang.

| Insight / Pattern | Classification | Rationale for SILICON |
| --- | --- | --- |
| Hairline horizontal chapter orientation markers (`/ 01 / 02 ...`) + monospace metadata ticks (`YEAR • ARCH`) | **`ADOPT`** | Contoh eksekusi konkret terbaik untuk *Minimal Line-Based Navigation* (`PRD-UX-002`) dan label kronologis GPU (`Oswald` / aksen teknis `PRD-VIS-003`). |
| Monumental era/year display typography moving laterally paired with crisp micro historical facts on hairline `+` grid | **`ADOPT`** | Sangat efektif untuk pembatas antar-6-era di Chapter 03 (*The Evolution*) agar hierarki Tier 1 terasa sinematik tanpa perlu 3D untuk setiap generasi. |
| Interactive dual-perspective framing (`WORLD vs ...`) adapted as **NVIDIA vs ATI/AMD architectural lens / era inflection** | **`ADAPT`** | Bukan memisah timeline (karena SILICON mewajibkan 1 timeline kronologis gabungan `PRD-CH03-004`), melainkan inspirasi untuk mekanisme highlight / perbandingan dua jawaban arsitektural pada era yang sama! |
| Fullscreen saturated flash-curtain color wipe & uncleaned GSAP selectors (`GSAP target not found`) | **`REJECT`** | Kedipan warna penuh menyalahi kenyamanan baca/aksesibilitas SILICON; selaras Layer 2, warna merek hanya kontekstual dan GSAP harus selalu scoped & dibersihkan aman di React. |
