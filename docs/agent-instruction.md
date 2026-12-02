# Catatan Pengembang & Instruksi Sistem Teras JTI
**Mata Kuliah:** Workshop Desain Aplikasi (TIF110809)  
**Kelompok:** 4 (NoBugNoCry) &middot; Golongan C  

Dokumen ini memuat panduan kerja, konvensi teknis, dan catatan arsitektur untuk pengembangan berkelanjutan website Teras JTI.

---

## 1. Konvensi Arsitektur Proyek
- **Model Proyek:** Website Profil Hybrid dengan Layanan Reservasi Interaktif Front-End (Static Simulation).
- **Semantik HTML:** Wajib menggunakan elemen HTML5 semantik (`header`, `nav`, `main`, `section`, `article`, `footer`, `aside`).
- **Styling:**
  - Urutan muat: Bootstrap 5.3 CSS → `base.css` → `layout.css` → `components/button.css` → `components/card.css` → `components/form.css` → `components/status.css` → `components/table.css` → `components/profile.css` → `components/patterns.css`.
  - `patterns.css` selalu dimuat **paling akhir** karena memuat aturan isolasi `body.page-profil` yang menimpa aturan umum `layout.css` khusus untuk landing page.
  - Jangan menimpa token warna pada `:root` secara acak. Pertahankan konsistensi dua palet utama:
    - **Halaman internal:** `--biru` (#1d4ed8) sebagai warna primer.
    - **Landing page:** `--navy` (#1F2A44) dan `--slate-blue` (#5B6B8A) sebagai palet utama.
  - Halaman selain `index.html` tidak perlu memuat `patterns.css` (file hanya dibutuhkan oleh landing page).
- **JavaScript:**
  - Logika murni Vanilla JavaScript (ES6+).
  - Penyimpanan data dummy memanfaatkan `localStorage` browser agar data pengguna dan pemesanan tidak hilang saat berpindah halaman.
  - Penanda shortcut fungsional: `/* shortcut: <keterangan batasan>, <kapan ditingkatkan> */`.

---

## 2. Struktur Folder Aktual (Per 30 November 2026)

```
W11_WebTerasJTI_Kelompok4_NoBugNoCry/
│
├── index.html                  ← Landing page profil publik (body.page-profil)
├── login.html                  ← Gerbang masuk utama (split-screen)
├── registrasi.html
├── dashboard.html
├── detail-tempat.html
├── ketersediaan.html
├── reservasi.html
├── hasil-reservasi.html
├── pembayaran.html             ← Nama file aktual (bukan pembayaran-dp.html)
├── riwayat.html
├── profil.html
│
├── about/
│   └── tentang.html
│
├── assets/
│   ├── css/
│   │   ├── base.css            ← Design tokens, font @font-face, CSS reset
│   │   ├── layout.css          ← Layout halaman internal (topbar, main 960px, footer)
│   │   ├── detail-tempat.css   ← Grid 2 kolom detail tempat + kalender
│   │   └── components/
│   │       ├── button.css      ← Tombol halaman internal
│   │       ├── card.css        ← Kartu article halaman internal
│   │       ├── form.css        ← Input, select, radio, checkbox
│   │       ├── status.css      ← Badge label & banner status
│   │       ├── table.css       ← Tabel data terstruktur
│   │       ├── profile.css     ← Login split-screen, topbar, layout profil
│   │       └── patterns.css    ← SSOT landing page (Pola 0, A–F, semua section)
│   │
│   ├── js/
│   │   ├── main.js             ← Logika utama simulasi frontend
│   │   └── components/
│   │       ├── navbar.js       ← Smooth scroll, active link, collapse close
│   │       └── carousel-pola-c.js  ← Kontrol tombol Prev/Next Pola C
│   │
│   ├── images/
│   │   ├── logo.png
│   │   ├── tempat.jpeg
│   │   ├── aulamini.webp
│   │   ├── interior-01.webp
│   │   ├── outdoor-01.webp
│   │   └── outline-casier.webp
│   │
│   └── fonts/
│       ├── poppins/
│       └── montserrat/
│
├── docs/                       ← Dokumentasi teknis (8 file .md)
├── package.json                ← Node.js Express (backend pengembangan lanjutan)
├── .gitignore
└── README.md
```

---

## 3. Status Pengerjaan (Per 30 November 2026)

- [x] **TODO 1: Migrasi Landing Page ke Website Profil Hybrid** (`index.html` sebagai profil publik, `login.html` sebagai gerbang login terpisah).
- [x] **TODO 2: Pemasangan CDN Bootstrap & Penyelarasan Navigasi Konsisten** (Seluruh 11 file HTML tersinkronisasi).
- [x] **TODO 3: Konsolidasi Konten Profil dari Subfolder** (`about/tentang.html` terintegrasi dengan landing page via tautan footer).
- [x] **TODO 4: Pembuatan Komponen Profil Baru di CSS** (`assets/css/components/profile.css` untuk login, topbar, profil).
- [x] **TODO 5: Pembuatan Sistem Pola Landing Page** (`assets/css/components/patterns.css` sebagai SSOT seluruh visual landing page — Pola 0, A, B, C, D, E, F, plus section Jadwal, FAQ, Kontak).
- [x] **TODO 6: Integrasi Komponen Fungsional Bootstrap** (Accordion FAQ, Modal pembatalan, Navbar Collapse mobile).
- [x] **TODO 7: Logika JavaScript Navigasi, Sesi, & Carousel** (`navbar.js`, `main.js`, `carousel-pola-c.js`).
- [x] **TODO 8: Fungsionalitas Interaktif Reservasi, Riwayat & Pembatalan** (`riwayat.html`, `detail-tempat.html`, `dashboard.html`).
- [x] **TODO 9: Pengisian Dokumen Teknis Lengkap di Folder `docs/`** (8 file: `sitemap`, `token`, `bootstrap-map`, `flowchart`, `user-testing`, `design-implementation`, `design-layout`, `agent-instruction`).

---

## 4. Hal yang Perlu Diperhatikan

### Jangan Lakukan:
- Menambahkan aturan CSS baru di `layout.css` atau `base.css` yang khusus untuk landing page — gunakan `patterns.css`.
- Mengubah nilai token `--navy` / `--slate-blue` / `--panel-bg` di `:root` tanpa memperbarui dokumentasi `design-token.md`.
- Menggunakan nama file `pembayaran-dp.html` — nama file aktual adalah `pembayaran.html`.

### Urutan Load Script (index.html):
```html
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
<script src="assets/js/components/navbar.js"></script>
<script src="assets/js/components/carousel-pola-c.js"></script>
<script src="assets/js/main.js"></script>
```

### NEXT — Rencana Pengembangan Lanjutan:
- [ ] Aktivasi backend Express (`server/app.js`) dengan SQLite database.
- [ ] Migrasi `localStorage` simulation ke API fetch sungguhan.
- [ ] Halaman pengelola dan laporan reservasi.
- [ ] Verifikasi DP oleh pengelola dan notifikasi otomatis.
- [ ] Responsivitas mobile penuh untuk semua form.
