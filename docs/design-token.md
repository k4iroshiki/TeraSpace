# Design Tokens & Standar Visual Teras JTI
**Mata Kuliah:** Workshop Desain Aplikasi (TIF110809)  
**Kelompok:** 4 (NoBugNoCry) &middot; Golongan C  

Dokumen ini mendefinisikan variabel resmi (Design Tokens) yang diterapkan di seluruh stylesheet proyek web Teras JTI, mengacu pada prinsip konsistensi desain dan kepatuhan aksesibilitas kontras WCAG 2.1 Level AA.

---

## 1. Palet Warna Resmi (Color Palette)

Semua warna dideklarasikan pada `:root` di file `assets/css/base.css`:

### 1.1 Palet Warna Fungsional (Halaman Internal)

Dipakai pada halaman login, dashboard, reservasi, riwayat, dan profil.

| Token CSS | Nilai HEX | Peran & Penggunaan | Rasio Kontras pada Teks Putih / Latar |
| :--- | :--- | :--- | :--- |
| `--biru` | `#1d4ed8` | Warna Primer (Brand Identity, Tombol Utama, Link Aksen) | 7.04:1 (Memenuhi WCAG AAA) |
| `--biru-tua` | `#1e40af` | Hover State Tombol Utama & Header Aksen | 9.48:1 (Memenuhi WCAG AAA) |
| `--biru-muda` | `#dbeafe` | Latar Belakang Badge, Avatar, & Container Lembut | Digunakan bersama teks `--biru-tua` (8.2:1) |
| `--hijau` | `#15803d` | Status Sukses & Badge Ruang "GRATIS" | 4.88:1 (Memenuhi WCAG AA) |
| `--hijau-muda` | `#dcfce7` | Background Banner Sukses & Badge Gratis | Digunakan bersama teks `#14532d` |
| `--amber` | `#92400e` | Status Peringatan & Badge "DP Rp 50.000" | 6.53:1 (Memenuhi WCAG AAA) |
| `--amber-muda` | `#fef3c7` | Background Banner Menunggu Pembayaran | Digunakan bersama teks `#92400e` |
| `--merah` | `#b91c1c` | Status Bahaya, Pembatalan, & Pesan Error | 5.86:1 (Memenuhi WCAG AA) |
| `--merah-muda` | `#fee2e2` | Background Banner Error / Kotak Peringatan | Digunakan bersama teks `#b91c1c` |
| `--teks` | `#111827` | Warna Teks Utama (Body Text & Heading) | 16.59:1 pada latar belakang `#f8fafc` |
| `--abu` | `#4b5563` | Warna Teks Sekunder & Keterangan Subtitle | 5.48:1 pada latar belakang putih |
| `--abu-muda` | `#e5e7eb` | Latar Belakang Chip, Badge Status Selesai | Digunakan bersama teks gelap |
| `--garis` | `#d1d5db` | Border Pemisah Kartu, Tabel, & Input | Pembatas visual elemen struktural |
| `--latar` | `#f8fafc` | Warna Latar Belakang Halaman Default | Mengurangi silau mata pengguna (soft white) |
| `--kartu` | `#ffffff` | Warna Latar Belakang Card & Panel Form | Kontras tinggi terhadap `--latar` |
| `--kuning` | `#f59e0b` | Aksen Kuning / Highlight Khusus | Dipakai terbatas pada elemen dekoratif |

### 1.2 Palet Warna Pola Landing Page (index.html)

Token tambahan khusus untuk sistem desain pola komponen landing page profil. Dideklarasikan juga di `:root` pada `base.css` dan dipakai secara eksklusif oleh `patterns.css`.

| Token CSS | Nilai HEX | Peran & Penggunaan |
| :--- | :--- | :--- |
| `--navy` | `#1F2A44` | Warna utama brand gelap: navbar kapsul, heading, tombol pill navy, footer, ikon stats |
| `--navy-hover` | `#151D30` | Hover state untuk semua elemen yang memakai `--navy` |
| `--slate-blue` | `#5B6B8A` | Latar kartu fitur Pola B, Pola D (kartu wide) — warna biru keabu-abuan medium |
| `--slate-blue-dark` | `#4A5770` | Hover state untuk elemen `--slate-blue` |
| `--panel-bg` | `#E9EAEF` | Latar panel penuh lebar (Pola C galeri carousel), membedakan section dari halaman |
| `--panel-border` | `#D8DAE2` | Border pembatas halus untuk panel atau card di atas `--panel-bg` |

---

## 2. Token Radius & Bentuk

| Token CSS | Nilai | Dipakai Pada |
| :--- | :--- | :--- |
| `--radius-panel` | `24px` | Sudut kapsul navbar, hero section, mobile drawer, footer atas |
| `--radius-card` | `16px` | Kartu umum: Pola B, C, D; info-card; lokasi-box; CTA banner |
| `--radius-tile` | `12px` | Ikon tile dalam kartu (pola-b-tile-icon), bracket langkah (pola-e-bracket) |
| `--radius-pill` | `9999px` | Tombol pill (`.btn-pill`), badge, chip, ikon lingkaran |
| `--radius` | `8px` | Radius umum komponen internal: tombol halaman dalam, input, badge kecil |
| `--radius-besar` | `12px` | Kartu section pada halaman internal (dashboard, riwayat, reservasi) |

---

## 3. Token Dimensi & Spasi

| Token CSS | Nilai | Keterangan |
| :--- | :--- | :--- |
| `--container-max` | `1320px` | Lebar maksimal kontainer landing page (layout-container di patterns.css) |
| `--container-pad` | `clamp(16px, 4vw, 48px)` | Padding horizontal responsif kontainer landing page |
| `--section-gap` | `clamp(48px, 7vw, 96px)` | Jarak vertikal antar section landing page |
| `--lebar` | `960px` | Lebar maksimal kontainer halaman internal (dashboard, riwayat, profil, dll.) |
| `--gutter` | `max(16px, calc((100% - var(--lebar)) / 2 + 16px))` | Gutter responsif halaman internal |

---

## 4. Tipografi (Typography)

Sistem menggunakan font lokal yang disimpan di `assets/fonts/` untuk memastikan kemandirian aset tanpa dependensi koneksi internet luar:

1. **Heading Font (Judul & Brand):**
   - Keluarga: `"Montserrat", "Poppins", Arial, sans-serif`
   - Weight: `700 (Bold)`, `800 (ExtraBold)` pada hero title
   - Token: `--font-judul`
2. **Body Text Font (Teks Isi & Keterangan):**
   - Keluarga: `"Poppins", Arial, sans-serif`
   - Weight: `400 (Regular)`, `500 (Medium)`, `600 (Semi-Bold)`
   - Line-height: `1.6`
   - Token: `--font-isi`

### Skala Ukuran Huruf (Type Scale):
- **Hero Title (clamp):** `3rem` s.d. `6.5rem` (48px - 104px), `font-weight: 800`
- **Section Heading (clamp):** `1.4rem` s.d. `1.85rem`, `font-weight: 700`
- **H1 (Judul Halaman Internal):** `1.5rem` (24px)
- **H2 (Judul Section Internal):** `1.25rem` (20px)
- **H3 (Sub-judul / Judul Kartu):** `1.0625rem` (17px)
- **Body Regular:** `1rem` (16px)
- **Small / Metadata / Caption:** `0.875rem` (14px), `0.8125rem` (13px), `0.75rem` (12px)

---

## 5. Token Tombol Pill (`btn-pill`)

Sistem tombol kapsul untuk landing page dideklarasikan di `assets/css/components/patterns.css`. Target sentuh minimal 44px.

| Class | Latar | Teks | Border | Dipakai Pada |
| :--- | :--- | :--- | :--- | :--- |
| `.btn-pill-navy` | `--navy` (#1F2A44) | `#ffffff` | `--navy` | Tombol CTA utama di atas latar terang |
| `.btn-pill-white` | `#ffffff` | `--navy` (#1F2A44) | `#ffffff` | Tombol utama di atas latar gelap (hero, footer) |
| `.btn-pill-outline-white` | `transparent` | `#ffffff` | `rgba(255,255,255,0.85)` | Tombol sekunder di atas latar gelap |
| `.btn-pill-outline-navy` | `transparent` | `--navy` (#1F2A44) | `--navy` | Tombol sekunder di atas latar terang |

---

## 6. Efek Gerak & Aksesibilitas

- **Transisi Standar:** `150ms` s.d. `250ms` untuk hover state tombol, kartu, dan link.
- **Prefers Reduced Motion:** Diatur di `base.css` dengan mematikan animasi secara otomatis bagi pengguna yang mengaktifkan mode aksesibilitas sistem operasi.
- **Focus Visible:** `:focus-visible { outline: 2px solid var(--biru); outline-offset: 2px; }` pada halaman internal; `outline: 2px solid var(--navy)` pada elemen landing page memastikan navigasi keyboard terbantu penuh.
- **Touch Target Minimum:** `44px × 44px` pada semua tombol, link navigasi, dan kontrol interaktif.
