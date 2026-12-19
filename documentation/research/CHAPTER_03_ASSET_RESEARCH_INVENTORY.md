# SILICON — Chapter 03 Asset & Source Research Inventory

- **Status:** `VERIFIED / MIGRATION READY`
- **Version:** `1.0` *(Task 43 Production Dual-Timeline GPU Asset Verification & Provenance Registry)*
- **Layer / Scope:** Source & Visual Asset Provenance Registry (`documentation/research/`).
- **Policy Reference:** [HISTORICAL_SOURCE_POLICY.md](../03-editorial/HISTORICAL_SOURCE_POLICY.md) (`OD-011`) & [CHAPTER_02_SOURCE_AND_ASSET_INVENTORY.md](../../../SILICON/documentation/research/CHAPTER_02_SOURCE_AND_ASSET_INVENTORY.md).
- **Governance Rule:** Every integrated image in `public/media/ch03/` (plus reused Ch02 cleared assets) has been visually inspected, locally converted to WebP with preserved aspect ratio, and verified for reuse licensing. **AI-generated hardware photography and unclear-license imagery remain strictly prohibited.** Where no verified standalone open-license photo exists (e.g., `GeForce GTX 680`), an honest placeholder is retained rather than substituting an unrelated GPU variant.

---

## 0. Task 43 Production Dual-Timeline GPU Asset Provenance Registry

### 0.1 Release-Date Verification Corrections Applied
- **NVIDIA `GeForce RTX 2080 Ti`:** Placed accurately at **`2018`** (launched/shipped **September 20, 2018**) rather than `2019` (`AMD Radeon RX 5700 XT` occupies **`2019`**, launched **July 7, 2019**). Independent year arrays preserve strict historical chronology across both timelines.
- **ATI/AMD `Radeon X1950 XTX`:** Verified launch **August 23, 2006 / retail availability September 14, 2006** (`2006`).
- **All Other Milestones Verified:** `GeForce 256` (`Oct 11, 1999`), `ATI Rage 128` (late 1998 announce / early 1999 retail), `GeForce4 Ti 4600` (`Feb 6, 2002`), `Radeon 9700 Pro` (`Aug 2002`), `GeForce 8800 GTX` (`Nov 8, 2006`), `GeForce GTX 280` (`Jun 16, 2008`), `Radeon HD 4870` (`Jun 25, 2008`), `GeForce GTX 680` (`Mar 22, 2012`), `Radeon HD 7970` (`Jan 9, 2012` retail), `GeForce GTX 1080 Ti` (`Mar 10, 2017`), `Radeon RX Vega 64` (`Aug 14, 2017`), `GeForce RTX 3080` (`Sep 17, 2020`), `Radeon RX 6800 XT` (`Nov 18, 2020`), `GeForce RTX 5090` (`Jan 30, 2025`), `Radeon RX 9070 XT` (`Mar 6, 2025`).

### 0.2 NVIDIA Timeline Assets (`1999 – 2025`)

| GPU Model | Exact Image Source | Original Creator / Copyright Holder | License | Attribution Requirement | Source URL | Downloaded File Path | Image Resolution | Verification Status |
|---|---|---|---|---|---|---|---|---|
| **GeForce 256** (`1999`) | Wikimedia Commons: `File:Canopus GeForce 256 DDR.png` | `Hyins` | `Public Domain` | None legally required; credit displayed as `Photo: Hyins (2010) — Public Domain` | https://commons.wikimedia.org/wiki/File:Canopus_GeForce_256_DDR.png | `/media/ch02/nv-geforce256-card.webp` *(reused cleared Ch02 asset)* | Local WebP: `1440×1080` | **Verified & Integrated** (Complete card) |
| **GeForce4 Ti 4600** (`2002`) | Wikimedia Commons: `File:NVIDIA GeForce4 Ti 4600 Mac.jpg` | `Hyins` | `Public Domain` | None legally required; credit displayed as `Photo: Hyins — Public Domain` | https://commons.wikimedia.org/wiki/File:NVIDIA_GeForce4_Ti_4600_Mac.jpg | `/media/ch03/nv-geforce4-ti4600.webp` | Orig `2048×1216` -> WebP `1280×760` | **Verified & Integrated** (Complete card) |
| **GeForce 8800 GTX** (`2006`) | Wikimedia Commons: `File:NVIDIA GeForce 8800 GTX Board.jpg` | `Hyins` | `Public Domain` | None legally required; credit displayed as `Photo: Hyins — Public Domain (G80 board)` | https://commons.wikimedia.org/wiki/File:NVIDIA_GeForce_8800_GTX_Board.jpg | `/media/ch03/nv-geforce-8800gtx.webp` | Orig `2048×1216` -> WebP `1280×760` | **Verified & Integrated** (No open shrouded 8800 GTX found; authentic G80 board documented honestly) |
| **GeForce GTX 280** (`2008`) | Wikimedia Commons: `File:NVIDIA GeForce GTX280 DSC00997 (23791208991).jpg` | `Fritzchens Fritz` | `CC0 1.0` | None legally required; credit displayed as `Photo: Fritzchens Fritz — CC0 1.0` | https://commons.wikimedia.org/wiki/File:NVIDIA_GeForce_GTX280_DSC00997_(23791208991).jpg | `/media/ch03/nv-gtx-280.webp` | Orig `4912×3264` -> WebP `1280×850` | **Verified & Integrated** (Complete shrouded blower card) |
| **GeForce GTX 680** (`2012`) | None verified (`Category:NVIDIA GeForce GTX 680` empty; Commons only holds GTX 670/650 Ti or full PC builds) | N/A | N/A — Unclear / Unavailable | N/A | https://commons.wikimedia.org/wiki/Category:Nvidia_GeForce_600_series_video_cards | `N/A — Placeholder` | N/A | **Placeholder** (`ARCHIVE PENDING · VERIFIED GTX 680 PHOTO REQUIRED`; no wrong-variant substitution) |
| **GeForce GTX 1080 Ti** (`2017`) | Wikimedia Commons: `File:GeForce GTX 1080ti Front.jpg` | `Kaptainvet` | `CC BY-SA 4.0` | Creator + license credit displayed in `<figcaption>`; Share-Alike noted in registry | https://commons.wikimedia.org/wiki/File:GeForce_GTX_1080ti_Front.jpg | `/media/ch03/nv-gtx-1080ti.webp` | Orig `4976×2614` -> WebP `1280×672` | **Verified & Integrated** (Complete Founders Edition card) |
| **GeForce RTX 2080 Ti** (`2018`) | Wikimedia Commons: `File:MSI GeForce RTX 2080 Ti Gaming X Trio 11GB - front view.jpg` | `ITEagle Europe - Sebastiaan Broekhoven` | `CC BY-SA 4.0` | Creator + license credit displayed in `<figcaption>`; Share-Alike noted in registry | https://commons.wikimedia.org/wiki/File:MSI_GeForce_RTX_2080_Ti_Gaming_X_Trio_11GB_-_front_view.jpg | `/media/ch03/nv-rtx-2080ti.webp` | Orig `2902×2901` -> WebP `1280×1280` | **Verified & Integrated** (Complete RTX 2080 Ti 11GB card; year corrected to 2018) |
| **GeForce RTX 3080** (`2020`) | Wikimedia Commons: `File:ASUS ROG STRIX-RTX3080-O10G-Gundam 20210131.jpg` | `Solomon203` | `CC BY-SA 4.0` | Creator + license credit displayed in `<figcaption>`; Share-Alike noted in registry | https://commons.wikimedia.org/wiki/File:ASUS_ROG_STRIX-RTX3080-O10G-Gundam_20210131.jpg | `/media/ch03/nv-rtx-3080.webp` | Orig `2800×1575` -> WebP `1280×720` | **Verified & Integrated** (Physical ROG Strix RTX 3080 card installed in showcase rig) |
| **GeForce RTX 5090** (`2025`) | Wikimedia Commons: `File:RTX 5090 - duża wydajność dużym kosztem (2160p 30fps VP9 LQ-96kbit AAC)-00.00.04.100.png` | `ZMASLO` | `CC BY 3.0` | Creator + license credit displayed in `<figcaption>` | https://commons.wikimedia.org/wiki/File:RTX_5090_-_du%C5%BCa_wydajno%C5%9B%C4%87_du%C5%BCym_kosztem_(2160p_30fps_VP9_LQ-96kbit_AAC)-00.00.04.100.png | `/media/ch03/nv-rtx-5090.webp` | Orig `3840×2160` -> WebP `1280×720` | **Verified & Integrated** (Complete Founders Edition card) |

### 0.3 ATI / AMD Radeon Timeline Assets (`1999 – 2025`)

| GPU Model | Exact Image Source | Original Creator / Copyright Holder | License | Attribution Requirement | Source URL | Downloaded File Path | Image Resolution | Verification Status |
|---|---|---|---|---|---|---|---|---|
| **ATI Rage 128** (`1999`) | Wikimedia Commons: `File:ATI Rage 128.JPG` | `RobChafer` | `CC BY-SA 3.0` | Creator + license credit displayed in `<figcaption>`; Share-Alike noted in registry | https://commons.wikimedia.org/wiki/File:ATI_Rage_128.JPG | `/media/ch03/rd-rage-128.webp` | Orig `2879×1929` -> WebP `1280×858` | **Verified & Integrated** (Complete board) |
| **Radeon 9700 Pro** (`2002`) | Wikimedia Commons: `File:ATI-Radeon-9700-Pro.png` | Uploader attribution blank (`Public Domain`) | `Public Domain` | None legally required; credit displayed as `Photo: Wikimedia Commons — Public Domain` | https://commons.wikimedia.org/wiki/File:ATI-Radeon-9700-Pro.png | `/media/ch03/rd-radeon-9700pro.webp` | Orig `993×669` -> WebP `993×670` | **Verified & Integrated** (Complete card; upgraded from R300 silicon-only image) |
| **Radeon X1950 XTX** (`2006`) | Wikimedia Commons: `File:HIS ATI Radeon X1950XTX 512Mb GDDR4 Graphics Card.jpg` | `Sgroey` | `CC BY-SA 4.0` | Creator + license credit displayed in `<figcaption>`; Share-Alike noted in registry | https://commons.wikimedia.org/wiki/File:HIS_ATI_Radeon_X1950XTX_512Mb_GDDR4_Graphics_Card.jpg | `/media/ch03/rd-radeon-x1950xtx.webp` | Orig `3704×1966` -> WebP `1280×680` | **Verified & Integrated** (Complete IceQ3 blower card) |
| **Radeon HD 4870** (`2008`) | Wikimedia Commons: `File:Radeon4870.jpg` | `TorQue Astur` | `CC BY-SA 4.0` | Creator + license credit displayed in `<figcaption>`; Share-Alike noted in registry | https://commons.wikimedia.org/wiki/File:Radeon4870.jpg | `/media/ch03/rd-radeon-hd4870.webp` | Orig `1595×1119` -> WebP `1280×898` | **Verified & Integrated** (Complete reference ATI red blower card) |
| **Radeon HD 7970** (`2012`) | Wikimedia Commons: `File:SAPPHIRE Radeon HD 7970.jpg` | `Aunva6` | `CC BY-SA 3.0` | Creator + license credit displayed in `<figcaption>`; Share-Alike noted in registry | https://commons.wikimedia.org/wiki/File:SAPPHIRE_Radeon_HD_7970.jpg | `/media/ch03/rd-radeon-hd7970.webp` | Orig `1516×705` -> WebP `1280×596` | **Verified & Integrated** (Physical Tahiti XT PCB view; no open-license shrouded HD 7970 found on Commons) |
| **Radeon RX Vega 64** (`2017`) | Wikimedia Commons: `File:Vega 64 Limited Edition (Vorderseite).jpg` | `Verte95` | `CC BY-SA 4.0` | Creator + license credit displayed in `<figcaption>`; Share-Alike noted in registry | https://commons.wikimedia.org/wiki/File:Vega_64_Limited_Edition_(Vorderseite).jpg | `/media/ch03/rd-rx-vega64.webp` | Orig `3778×1818` -> WebP `1280×616` | **Verified & Integrated** (Complete reference Limited Edition brushed aluminum shroud) |
| **Radeon RX 5700 XT** (`2019`) | Wikimedia Commons: `File:AMD@7nm@RDNA 1th gen@Navi10@Radeon RX 5700 XT@215-0917210@ DSCx1@NIR.jpg` | `FritzchensFritz` | `CC0 1.0` | None legally required; credit displayed as `Photo: Fritzchens Fritz — CC0 1.0 (Navi 10 silicon die)` | https://commons.wikimedia.org/wiki/File:AMD@7nm@RDNA_1th_gen@Navi10@Radeon_RX_5700_XT@215-0917210@_DSCx1@NIR.jpg | `/media/ch03/rd-rx-5700xt-die.webp` | Orig `4912×3264` -> WebP `1280×850` | **Verified Silicon Die Fallback** (Authentic Navi 10 die of RX 5700 XT; no open-license full-card photo found on Commons) |
| **Radeon RX 6800 XT** (`2020`) | Wikimedia Commons: `File:Amd-radeon-rx6800xt-from2020year-front.jpg` | `Vitaly Zdanevich` | `CC BY-SA 4.0` | Creator + license credit displayed in `<figcaption>`; Share-Alike noted in registry | https://commons.wikimedia.org/wiki/File:Amd-radeon-rx6800xt-from2020year-front.jpg | `/media/ch03/rd-rx-6800xt.webp` | Orig `1280×612` -> WebP `1280×612` | **Verified & Integrated** (Complete reference triple-fan card) |
| **Radeon RX 9070 XT** (`2025`) | Wikimedia Commons: `File:Sapphire Pulse Radeon RX 9070 XT - Lüfter 1.jpg` | `Chaddy` | `CC BY-SA 4.0` | Creator + license credit displayed in `<figcaption>`; Share-Alike noted in registry | https://commons.wikimedia.org/wiki/File:Sapphire_Pulse_Radeon_RX_9070_XT_-_L%C3%BCfter_1.jpg | `/media/ch03/rd-rx-9070xt.webp` | Orig `3650×1760` -> WebP `1280×618` | **Verified & Integrated** (Complete triple-fan AIB card) |

---

## 1. Written Historical Source Registry

### 1.1 Tier 1 Primary Filings, Vendor Announcements & Standards Records
| Source ID | Issuer / Repository | Document / Event Scope | Verification Status |
| --- | --- | --- | --- |
| **SRC-02-NV01** | U.S. SEC EDGAR (`CIK 0001045810`) | NVIDIA Form S-1/A (`Jan 20, 1999`) — CA founding, `NV1` (`May 1995`), `RIVA 128` (`Aug 1997`), `RIVA TNT` (`Jul 1998`) | **VERIFIED IN CH02** |
| **SRC-02-ATI01** | U.S. SEC EDGAR (`CIK 0001065331`) | ATI Technologies Form 40-F (`Jan 21, 2003`) — Aug 20, 1985 founding, Graphics Solution / EGA Wonder era | **VERIFIED IN CH02** |
| **SRC-02-AMD01 / 02** | U.S. SEC EDGAR (`CIK 0000002488`) | AMD Form 8-K (`Jul 24, 2006`) & 8-K/A (`Jan 9, 2007`) — AMD–ATI merger signing (`Jul 23, 2006`) and legal closing (`Oct 24, 2006`) | **VERIFIED IN CH02** |
| **SRC-03-KHR01** | Khronos Group / SGI Archives | `OpenGL 1.0` formal specification release (`June 1992`) | **VERIFIED VIA WEB SEARCH** (`khronos.org`) |
| **SRC-03-NV01** | NVIDIA Press / USPTO Records | `GeForce 256` Palm Springs unveiling (`Aug 31, 1999`), T&L GPU framing, market release (`Oct 11, 1999`) | **VERIFIED VIA WEB SEARCH** (`nvidia.com` / `uspto.gov`) |
| **SRC-03-NV02** | NVIDIA / Macworld Tokyo | `GeForce3` (`NV20`) programmable shader unveiling (`Feb 22, 2001`) + IDF PC launch context | **VERIFIED VIA WEB SEARCH** (`nvidia.com` / `macworld.com`) |
| **SRC-03-NV03 / 04** | NVIDIA Newsroom / Technical Docs | `GeForce 8800 GTX` (`G80`, `Nov 8, 2006`) unified shader launch + `CUDA 1.0 SDK` (`June 2007`) | **VERIFIED VIA WEB SEARCH** (`nvidia.com`) |
| **SRC-03-NV05** | NVIDIA Newsroom | `Turing` architecture at SIGGRAPH (`Aug 2018`) & `RTX 2080` Gamescom unveil (`Aug 20, 2018`) / ship (`Sep 20, 2018`) | **VERIFIED VIA WEB SEARCH** (`nvidia.com`) |
| **SRC-03-NV06 / 07 / 08** | NVIDIA GTC Announcements | `Ampere A100` (`May 2020`), `Hopper H100` (`Mar 2022`), and `Blackwell B200` (`Mar 2024`) | **VERIFIED VIA WEB SEARCH** (`nvidia.com`) |
| **SRC-03-AMD01..05** | AMD Newsroom & Hot Chips | `GCN HD 7970` (`Dec 22, 2011` launch / `Jan 9, 2012` retail), `RDNA 1` (`Jun 10 / Jul 7, 2019`), `RDNA 2` (`Oct 28 / Nov 18, 2020`), `RDNA 3` (`Nov 3 / Dec 13, 2022`), `MI300X` (`Jun 13 / Dec 6, 2023`) | **VERIFIED VIA WEB SEARCH** (`amd.com` / `hotchips.org`) |

### 1.2 Tier 2 Trade & Secondary Records *(Require Tier 1 Direct Archive Check Before Final Copy Lock)*
| Source ID | Subject | Corroboration Note (`OD-011`) |
| --- | --- | --- |
| **SRC-03-HIST01** | `IBM VGA` (`Apr 1987`) | Corroborated (`PS/2` history); locate IBM PS/2 Technical Reference manual citation for copy lock. |
| **SRC-03-HIST02** | `3dfx Voodoo Graphics` (`Oct 1996`) | Corroborated launch window; trade coverage verified. |
| **SRC-03-ATI01** | `ATI 3D Rage` (`Nov 1995` Comdex reveal / `Apr 1996` ship) | Trade archive verified; original Comdex 1995 ATI release sheet flagged `[OPEN]`. |
| **SRC-03-ATI02** | `ATI Radeon DDR` (`Apr 25, 2000` preview / `Jul–Aug 2000` retail) | Verified via hardware press archives (`TechSpot` / `Wikipedia`); locate Wayback `ati.com` release link. |
| **SRC-03-ATI03** | `ATI Radeon 9700 Pro` (`Jul 18, 2002` announce / `Aug 2002` ship) | Verified via hardware press archives (`Tom's Hardware` / museum records); locate archived ATI `R300` press kit. |

---

## 2. Asset Classification Framework & Wikimedia Commons Inventory

Per SILICON asset governance (`Task 37`), every visual candidate or required slot is classified strictly into one of five operational statuses:
1. **`Verified and usable`** — Public Domain / `CC0 1.0` assets verified via Wikimedia Commons API or already bundled in `public/media/ch02/` (zero attribution blocker).
2. **`Usable with attribution`** — `CC BY` / `CC BY-SA` photography verified via Wikimedia Commons API requiring explicit creator + license badge (`caption` + credit compliance).
3. **`Requires permission`** — Proprietary corporate vendor press imagery (`AMD Newsroom` / `NVIDIA Newsroom`) needing explicit written clearance before production bundle.
4. **`Missing`** — Subjects with zero clean open-license candidates verified in current archive audits.
5. **`Suitable fallback`** — Verified SVG architectural schematic, macro silicon substitute, or **clearly labeled temporary Prototype 03A placeholder** ensuring interaction testing proceeds without fabricating historical imagery or blocking on slow permissions.

> **Strict Anti-Fabrication Mandate:** Never synthesize AI-generated GPU hardware photographs as historical documentary evidence.

### 2.1 Open-License Candidates (`Verified and usable` / `Usable with attribution`)

All newly discovered candidates below were checked directly against `commons.wikimedia.org/w/api.php` (`imageinfo` + `extmetadata`). Already-downloaded Chapter 02 cleared assets (`VIS-02-*`) may be reused symmetrically across Era 1–3 bridges.

| Asset ID | Wikimedia File & Canonical Description URL | Creator | Dimensions | Classification & Verified License | Authenticity Class | Timeline Assignment |
| --- | --- | --- | --- | --- | --- | --- |
| **VIS-02-ATI01 / 02** | `ATI Small Wonder Graphics Solution.jpg` & `ATI EGA Wonder 480.jpg` *(already in `public/media/ch02/`)* | `Xsecret` / `Tomasz Sopyło` | `1440px` WebP | **`Usable with attribution`** (`CC BY-SA 4.0`, already cleared in Ch02) | `Modern Illustrative Imagery` *(vintage board photos)* | Era 1 bridge (`1985–1987`) — **CLEARED / READY** |
| **VIS-02-NV01 / 02 / 03** | `NV1 die`, `RIVA 128ZX die`, `Canopus GeForce 256 DDR.png` *(already in `public/media/ch02/`)* | `Fritzchens Fritz` / `Hyins` | `1200–1440px` WebP | **`Verified and usable`** (`CC0 1.0` / `Public Domain`) | `Modern Illustrative Imagery` *(macro silicon & card)* | Era 2 (`NV1`, `RIVA 128`) & Era 3 (`GeForce 256`) — **CLEARED / READY** |
| **VIS-02-ATI06** | `ATI@180nm@Fixed-pipeline@R100@Radeon 7200@...jpg` *(already in `public/media/ch02/`)* | `Fritzchens Fritz` | `1200×1200` WebP | **`Verified and usable`** (`CC0 1.0`) | `Modern Illustrative Imagery` *(macro silicon)* | Era 3 (`Radeon R100`, `2000`) — **CLEARED / READY** |
| **VIS-03-ATI01** | `File:ATI 3D Rage GW806.jpg`<br>`https://commons.wikimedia.org/wiki/File:ATI_3D_Rage_GW806.jpg` | `Mister rf` | `5670×4030` | **`Usable with attribution`** (`CC BY-SA 4.0`) | `Modern Illustrative Imagery` *(vintage card photo)* | Era 2 (`ATI 3D Rage`, `1995–1996`) — **CANDIDATE VERIFIED** |
| **VIS-03-IND01** | `File:3Dfx@Voodoo Graphics FrontsideA.jpg`<br>`https://commons.wikimedia.org/wiki/File:3Dfx@Voodoo_Graphics_FrontsideA.jpg` | `Fritzchens Fritz` | `9805×6340` | **`Verified and usable`** (`CC0 1.0`) | `Modern Illustrative Imagery` *(board macro)* | Era 2 catalyst (`3dfx Voodoo`, `1996`) — **CANDIDATE VERIFIED** |
| **VIS-03-ATI02** | `File:ATI Rage 128 VR.png`<br>`https://commons.wikimedia.org/wiki/File:ATI_Rage_128_VR.png` | `Trio3D` | `852×860` | **`Usable with attribution`** (`CC BY-SA 3.0`) | `Modern Illustrative Imagery` *(board photo)* | Era 2 (`ATI Rage 128`, `1998`) — **CANDIDATE VERIFIED** |
| **VIS-03-ATI03** | `File:ATI-Radeon-9700-Pro.png`<br>`https://commons.wikimedia.org/wiki/File:ATI-Radeon-9700-Pro.png` | *Attribution field blank (PD)* | `993×669` | **`Verified and usable`** (`Public Domain`) | `Modern Illustrative Imagery` *(product cutout)* | Era 3 (`Radeon 9700 Pro`, `2002`) — **CANDIDATE VERIFIED** |
| **VIS-03-ATI04** | `File:ATI R300 GPU (rectified, perspective change, cropped).jpg`<br>`https://commons.wikimedia.org/wiki/File:ATI_R300_GPU_(rectified,_perspective_change,_cropped).jpg` | `Gona.eu` / `Pittigrilli` | `1275×1276` | **`Usable with attribution`** (`CC BY-SA 2.5`) | `Modern Illustrative Imagery` *(silicon chip shot)* | Era 3 (`R300` chip close-up, `2002`) — **CANDIDATE VERIFIED** |
| **VIS-03-NV01** | `File:NVIDIA GeForce 8800 GTX Board.jpg`<br>`https://commons.wikimedia.org/wiki/File:NVIDIA_GeForce_8800_GTX_Board.jpg` | `Hyins` | `2048×1216` | **`Verified and usable`** (`Public Domain`) | `Modern Illustrative Imagery` *(board photo)* | Era 4 (`GeForce 8800 GTX`, `2006`) — **CANDIDATE VERIFIED** |
| **VIS-03-NV02** | `File:Nvidia G80 die shot - high resolution (stitched).jpg`<br>`https://commons.wikimedia.org/wiki/File:Nvidia_G80_die_shot_-_high_resolution_(stitched).jpg` | `Martijn Boer` | `21510×20734` | **`Verified and usable`** (`Public Domain`) | `Modern Illustrative Imagery` *(stitched macro silicon)* | Era 4 (`G80 / CUDA`, `2006–2007`) — **CANDIDATE VERIFIED** |
| **VIS-03-AMD01** | `File:AMD@28nm@GCN 1st gen@Tahiti@Radeon HD 7950 GHz Edition...jpg`<br>`https://commons.wikimedia.org/wiki/File:AMD@28nm@GCN_1st_gen@Tahiti@Radeon_HD_7950_GHz_Edition@1312_NCC858.00_512-0821065_Stack-DSC03197-DSC03218_-_ZS-retouched_(30132516316).jpg` | `Fritzchens Fritz` | `3873×3459` | **`Verified and usable`** (`CC0 1.0`) *(caption strictly as `28nm Tahiti GCN` silicon macro)* | `Modern Illustrative Imagery` | Era 4 (`GCN Architecture`, `2011–2012`) — **CANDIDATE VERIFIED** |
| **VIS-03-NV03** | `File:Nvidia@12nm@Turing@TU104@GeForce RTX 2080@...50x.jpg`<br>`https://commons.wikimedia.org/wiki/File:Nvidia@12nm@Turing@TU104@GeForce_RTX_2080@S_TAIWAN_1841A1_PKYN44.000_TU104-400-A1_DSCx1_polysilicon@50x.jpg` | `Fritzchens Fritz` | `900×788` | **`Verified and usable`** (`CC0 1.0`) | `Modern Illustrative Imagery` *(50x Turing polysilicon macro)* | Era 5 (`Turing`, `2018`) — **CANDIDATE VERIFIED** |
| **VIS-03-NV04** | `File:2023 MSI GeForce RTX 2080 Gaming X Trio (5).jpg`<br>`https://commons.wikimedia.org/wiki/File:2023_MSI_GeForce_RTX_2080_Gaming_X_Trio_(5).jpg` | `Jacek Halicki` | `4718×2650` | **`Usable with attribution`** (`CC BY-SA 4.0`) | `Modern Illustrative Imagery` *(AIB partner board)* | Era 5 (`RTX 2080` board option — **backup vs NVIDIA Founders Press**) |
| **VIS-03-NV05** | `File:NVIDIA H100 (极客湾Geekerwan) 024.png`<br>`https://commons.wikimedia.org/wiki/File:NVIDIA_H100_(%E6%9E%81%E5%AE%A2%E6%B9%BEGeekerwan)_024.png` | `极客湾Geekerwan` | `3840×2160` | **`Usable with attribution`** (`CC BY 3.0`) | `Modern Illustrative Imagery` *(hardware photography)* | Era 6 (`Hopper H100`, `2022`) — **CANDIDATE VERIFIED** |

> **Share-Alike (`CC BY-SA`) Compliance Note:** Assets under `CC BY-SA 2.5/3.0/4.0` require visible creator + license attribution and Share-Alike notice for derived WebP files. Where `CC0` / `Public Domain` equivalents exist (`Verified and usable`), prioritize them for clean darkroom composition consistency.

---

## 3. Licensing Gaps, Permission Queue & Prototype Fallbacks (`GAP-03-*`)

Modern architectures and Tier 3 3D models show specific licensing gaps. **Initial Prototype 03A MUST NOT wait on slow vendor permissions** — any un-cleared visual renders a clean, explicitly marked **`Suitable fallback`** SVG hardware schematic or temporary geometric placeholder frame:

| Gap ID | Missing Asset / Subject | Asset Strategy Classification | Required Clearance Action (`OD-011`) | **`Suitable fallback`** / Prototype 03A Rule |
| --- | --- | --- | --- | --- |
| **GAP-03-01** | **IBM PS/2 VGA Display Adapter (`1987`)** | **`Missing`** *(no `>= 800px` open photo confirmed)* | Search CHM archive (`computerhistory.org`) | Vector scan-out & `640×480` CRT raster calibration schematic |
| **GAP-03-02** | **NVIDIA GeForce3 (`NV20`, `2001`)** | **`Missing`** *(open card photo) / `Requires permission`* | Check `Fritzchens Fritz` archive or request NVIDIA Press Kit | Precision programmable vertex/pixel shader block SVG schematic |
| **GAP-03-03** | **AMD RDNA (`RX 5700 XT`, `2019`)** | **`Requires permission`** *(AMD Press Room)* | Request AMD Press Kit clearance | Deferred (`Tier 2`); use architectural SVG diagram if surfaced |
| **GAP-03-04** | **AMD RDNA 2 (`RX 6800`, `2020`)** | **`Requires permission`** *(AMD Press Room)* | Request AMD Press Kit clearance | Clean dual-compute Ray Accelerator SVG fallback + temporary placeholder plate |
| **GAP-03-05** | **NVIDIA Ampere (`A100`, `2020`)** | **`Requires permission`** *(NVIDIA Press Kit)* | Request NVIDIA Press Kit clearance | Deferred (`Tier 2`); use verified `H100` (`VIS-03-NV05`) for Era 6 photo |
| **GAP-03-06** | **AMD RDNA 3 (`RX 7900 XTX`, `2022`)** | **`Requires permission`** *(AMD Press Room)* | Request AMD RDNA 3 chiplet imagery | `5nm GCD + 6nm MCD` chiplet vector diagram fallback |
| **GAP-03-07** | **AMD Instinct (`MI300X`, `2023`)** | **`Requires permission`** / **`Missing`** *(only MI50 found under CC BY)* | Request AMD Advancing AI press pack | `HBM3 + 3D chiplet` schematic plate + temporary placeholder notice |
| **GAP-03-08** | **NVIDIA Blackwell (`B200`, `2024`) & Present Horizon** | **`Requires permission`** *(NVIDIA GTC Press Kit)* | Request NVIDIA GTC 2024 press pack | Darkroom typographical *Present Horizon* plate (zero fake hardware render!) |
| **GAP-03-09** | **Tier 3 Authentic 3D Hardware Assets (`.glb` / photogrammetry)** | **`Missing`** *(zero verified `.glb` models in workspace)* | Verify licensed/photogrammetry 3D models pre-Ch03 final build | **Interactive 2D macro die + darkroom viewer** (`PRD-PERF-005`; no Three.js yet) |

---

## 4. Task 46 Asset Audit Addendum (`GeForce RTX 3080`)

- **Audited asset:** `public/media/ch03/nv-rtx-3080.webp` (`nv-2020`, GeForce RTX 3080).
- **Open-license search findings:** Wikimedia Commons (`Category:NVIDIA_GeForce_RTX_3080`) and Openverse contain no clean standalone non-Ti RTX 3080 Founders Edition photo (`Geekerwan` frames compare `RTX 3080 Ti` with `RTX 4080 Super`; Pexels `35569900` inspected visually shows a `GeForce RTX 5080`; Pexels `34552803` is a generic unidentifiable PC build). Official NVIDIA Newsroom / ASUS press kits require written clearance under `HISTORICAL_SOURCE_POLICY.md` §5 and were therefore not used without permission.
- **Resolution applied (superseded in Task 47 below):** Tightly cropped to remove burned-in text.

---

## 5. Task 47 Verified Asset Additions & Replacements (`GTX 680` & `RTX 3080`)

| Asset File (`public/media/ch03/`) | Product (`nv-*`) | Provenance & Canonical URL | Creator & License | Dimensions | Authenticity & Notes |
| --- | --- | --- | --- | --- | --- |
| `nv-gtx-680.webp` | **GeForce GTX 680 (`nv-2012`)** | Openverse / Flickr `6864873920`: `https://www.flickr.com/photos/43266053@N00/6864873920` | `The Master Shake Signal` — **`CC BY-NC-SA 2.0`** *(Conditional NonCommercial notice per `HISTORICAL_SOURCE_POLICY.md` §5; Creative Director clearance note required for commercial deployment)* | `990 × 448` WebP | Authentic **EVGA GeForce GTX 680** reference-blower shroud photo (cropped cleanly to remove background keyboard/desk edge without altering hardware geometry or branding). Wikimedia Commons `File:Assemble_a_Desktop_PC_-_Jan._2013.jpg` contained no isolated GPU card view, and Flickr `All Rights Reserved` photos were excluded. |
| `nv-rtx-3080-strix-v2.webp` | **GeForce RTX 3080 (`nv-2020`)** | Wikimedia Commons `File:ASUS_ROG_STRIX-RTX3080-O10G-Gundam_20210131.jpg` (`https://commons.wikimedia.org/wiki/File:ASUS_ROG_STRIX-RTX3080-O10G-Gundam_20210131.jpg`) | `Solomon203` — **`CC BY-SA 4.0`** | `1280 × 497` WebP | Re-processed directly from original `2800 × 1575` JPEG (`scale=1280:-1`) with tight shroud crop removing the embedded `"ROG Strix RTX 3080 OC GUNDAM"` caption bar, top rig cables, and bottom mount. Saved under new cache-busting filename `nv-rtx-3080-strix-v2.webp`; stale `nv-rtx-3080.webp` deleted from `public/media/ch03/` (previous stale `dist/media/ch03/nv-rtx-3080.webp` cleared on rebuild). Variant explicitly identified as **ASUS ROG Strix RTX 3080 OC Gundam Edition**. |

---

## 6. Task 48 — RTX 3080 Founders Edition Blocker Audit

- **Goal:** Replace `ASUS ROG Strix RTX 3080 OC Gundam Edition` with a verified standalone **NVIDIA GeForce RTX 3080 Founders Edition** photograph without substituting an RTX 3080 Ti / 3090 or violating licensing rules.
- **Evaluated Candidates & Licensing Blockers:**
  1. **Wikimedia Commons (`Category:NVIDIA_Founders_Editions` & `Category:NVIDIA_GeForce_RTX_3080`):** Contains Founders Edition categories only for **RTX 3070 Ti FE**, **RTX 3080 Ti FE**, **RTX 3090 FE**, and **RTX 4090 FE** (`0` standalone non-Ti RTX 3080 Founders Edition files).
  2. **Geekerwan (`CC BY` Commons frames `13`, `14`, `15`):** Side-by-side comparison frames depict **RTX 3080 Ti** and **RTX 4080 Super**, not a standalone RTX 3080.
  3. **Flickr (`51887035946` — `GEFORCE RTX 3080`):** Marked **`All Rights Reserved`** via Flickr oEmbed; rejected.
  4. **Pexels (`35569900` — "GeForce RTX 3080"):** Visually inspected in full; actual printed hardware model reads **`GEFORCE RTX 5080`** (excluded for misidentification).
  5. **NVIDIA Newsroom Press Imagery:** Proprietary corporate copyright with personal/editorial news-only Terms of Use; prohibited for web bundling without written clearance under [HISTORICAL_SOURCE_POLICY.md](../03-editorial/HISTORICAL_SOURCE_POLICY.md) §5.
- **Decision Applied (Phase 1 Fallback Policy):** Preserve `/media/ch03/nv-rtx-3080-strix-v2.webp` (`ASUS ROG Strix RTX 3080 OC Gundam Edition`, `Solomon203`, `CC BY-SA 4.0`, `1280×497`) temporarily with exact product/variant identification until written NVIDIA Press clearance or a verified open-license RTX 3080 Founders Edition photograph is secured.
