# Dokumentasi Implementasi Desain & Kode Teras JTI
**Mata Kuliah:** Workshop Desain Aplikasi (TIF110809)  
**Kelompok:** 4 (NoBugNoCry) &middot; Golongan C  

Dokumen ini merangkum implementasi teknis kode HTML, CSS, JavaScript, dan Bootstrap pada website profile hybrid Teras JTI.

---

## 1. Struktur Semantik HTML5

Seluruh halaman web mematuhi kaidah semantik baku:
- `<header>`: Memuat navbar kapsul melayang pada landing page, dan topbar internal pada halaman layanan reservasi.
- `<nav>`: Navigasi link lintas halaman, navigasi mobile drawer, dan navigasi topbar.
- `<main>`: Konten utama setiap halaman yang memisahkan area kerja dengan header/footer.
- `<section>`: Pengelompokan bagian tematik pada landing page (Hero, Tentang, Fasilitas, Galeri, Alur, Jadwal & Aturan, FAQ, Kontak) dan pada halaman internal.
- `<article>`: Komponen mandiri yang dapat diulang, seperti kartu ruangan pada Pola B/C/D dan kartu riwayat pemesanan.
- `<aside>`: Kolom samping untuk formulir pemesanan cepat pada halaman detail dan branding panel pada halaman login.
- `<footer>`: Footer navy full-width dengan sudut atas melengkung pada landing page; footer sederhana pada halaman internal.

---

## 2. Struktur Modular CSS3

Direktori CSS dikelompokkan secara bersih dengan hirarki **Base → Layout → Components**:

| File | Tanggung Jawab |
| :--- | :--- |
| `assets/css/base.css` | Reset CSS, deklarasi `@font-face` (Poppins & Montserrat lokal), dan definisi design tokens seluruh proyek pada `:root` (warna fungsional, navy/slate-blue, radius, dimensi, font). |
| `assets/css/layout.css` | Layout global halaman internal: topbar flexbox, `main` container max-width 960px, footer sederhana, split-screen login, dan layout profil 2 kolom. |
| `assets/css/components/button.css` | Tombol standar halaman internal (`.tombol`, `.tombol-sekunder`, `.tombol-bahaya`) dengan target sentuh 48px. |
| `assets/css/components/card.css` | Kartu konten umum `<article>`, chip list filter, dan elemen kartu halaman internal (dashboard, riwayat). |
| `assets/css/components/form.css` | Input teks, select box, radio button, checkbox, dan label halaman form yang ramah sentuhan. |
| `assets/css/components/status.css` | Badge status label (`.label`, `.label-gratis`, `.label-dp`, `.label-gagal`, `.label-selesai`) dan kotak banner informasi (`.banner-sukses`, `.banner-menunggu`, `.banner-gagal`). |
| `assets/css/components/table.css` | Pengaturan tabel data dengan caption dan thead terstruktur pada halaman riwayat dan ketersediaan. |
| `assets/css/components/profile.css` | Komponen eksklusif halaman internal: layout split-screen login (`.login-wrapper`, `.login-brand`, `.login-panel`), topbar internal (`.topbar`, `.topbar-inner`, `.brand`), dan layout dua kolom halaman profil (`.profil-layout`, `.profil-card`). |
| `assets/css/components/patterns.css` | **Satu Sumber Kebenaran (Single Source of Truth) untuk landing page** (`index.html`). Mengelola: isolasi `body.page-profil`, sistem grid kontainer 1320px, tombol pill (`.btn-pill-*`), serta seluruh pola komponen visual (Pola 0 Navbar, A Hero, B Intro, C Carousel, D Fasilitas, E Alur, F Footer, section Jadwal, FAQ Accordion, Kontak). |
| `assets/css/detail-tempat.css` | Khusus tata letak grid 2 kolom halaman detail ruangan dan grid kalender ketersediaan. |

### Urutan Pemuatan CSS (Load Order)

```html
<!-- 1. Framework Bootstrap (Reboot & Utilities) -->
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />

<!-- 2. Custom CSS (Spesifisitas lebih tinggi, mempertahankan brand identity) -->
<link rel="stylesheet" href="assets/css/base.css" />
<link rel="stylesheet" href="assets/css/layout.css" />
<link rel="stylesheet" href="assets/css/components/button.css" />
<link rel="stylesheet" href="assets/css/components/card.css" />
<link rel="stylesheet" href="assets/css/components/form.css" />
<link rel="stylesheet" href="assets/css/components/status.css" />
<link rel="stylesheet" href="assets/css/components/table.css" />
<link rel="stylesheet" href="assets/css/components/profile.css" />
<link rel="stylesheet" href="assets/css/components/patterns.css" />
```

`patterns.css` dimuat paling akhir karena ia memuat aturan isolasi `body.page-profil` yang menimpa aturan umum `layout.css` dan `base.css` khusus untuk landing page, tanpa merusak halaman internal lainnya.

---

## 3. Pola Komponen Landing Page (index.html)

Landing page `index.html` menggunakan sistem pola visual bernama yang didefinisikan secara eksklusif di `patterns.css`:

| Nama Pola | Selector Utama | Deskripsi Visual |
| :--- | :--- | :--- |
| **Pola 0 — Navbar Kapsul** | `.pola-navbar-wrapper`, `.pola-navbar-capsule` | Navbar melayang sticky, latar navy gelap transparan (`rgba(31,42,68,0.94)`), `border-radius: 9999px`, backdrop-filter blur |
| **Pola A — Hero Foto Full** | `.pola-hero`, `.pola-hero-content` | Cover foto penuh dengan overlay gradien gelap ke bawah, tipografi raksasa `clamp(3rem, 8vw, 6.5rem)`, dua tombol pill |
| **Pola B — Intro 2 Kolom** | `.pola-b-grid`, `.pola-b-card` | Grid 1.2fr/1fr: teks + statistik + sosial kiri, tiga kartu slate-blue bertumpuk kanan |
| **Pola C — Carousel Portrait** | `.pola-c-section-fullbleed`, `.pola-c-carousel-rail` | Pita penuh lebar `--panel-bg`, scroll rail horizontal dengan 4 kartu portrait beraspek 178:234 |
| **Pola D — 3 Kartu Campuran** | `.pola-d-grid`, `.pola-d-card` | Grid 1.4fr/1fr/1fr: satu kartu slate-blue wide + dua kartu foto cover dengan overlay |
| **Pola E — 3 Langkah Berurut** | `.pola-e-grid`, `.pola-e-step` | Grid 3 kolom dengan ikon bracket bernomor dan teks deskripsi langkah |
| **Pola F — Footer Navy** | `.pola-footer`, `.pola-footer-grid` | Footer navy full-width, sudut kiri-kanan atas `border-radius: 24px`, grid 1.6fr/1fr/1fr |

---

## 4. Logika JavaScript & Interaktivitas

Logika antarmuka diatur dalam tiga berkas modular di `assets/js/`:

| File | Tanggung Jawab |
| :--- | :--- |
| `assets/js/components/navbar.js` | Smooth scroll untuk tautan jangkar (`#beranda`, `#fasilitas`, dll.), penutupan otomatis Bootstrap collapse setelah tautan mobile diklik, sinkronisasi kelas `.active` pada navbar kapsul berdasarkan posisi scroll (IntersectionObserver). |
| `assets/js/components/carousel-pola-c.js` | Logika scroll carousel Pola C: tombol Prev/Next (`#polaCPrevBtn`, `#polaCNextBtn`) menggeser rail `#polaCCarouselRail` sebesar lebar satu kartu, penanganan gesture scroll keyboard, dan state disable tombol di ujung scroll. |
| `assets/js/main.js` | Inisialisasi data dummy `localStorage`, sinkronisasi UI pengguna, logika form login & registrasi, logout, filter pencarian dashboard, kalender interaktif `detail-tempat.html`, pembuatan tiket reservasi baru, tampilan tiket di `hasil-reservasi.html`, render & pembatalan riwayat dengan Bootstrap Modal, dan countdown timer `pembayaran.html`. |

---

## 5. Strategi Dua Dunia: Landing Page vs Halaman Internal

Proyek ini membagi halaman menjadi dua dunia visual yang dikelola secara terpisah namun tetap berbagi satu file `base.css`:

| Aspek | Landing Page (`index.html`) | Halaman Internal |
| :--- | :--- | :--- |
| **Lebar Kontainer** | `1320px` via `--container-max` | `960px` via `--lebar` |
| **Warna Utama** | `--navy` (#1F2A44) & `--slate-blue` (#5B6B8A) | `--biru` (#1d4ed8) |
| **Tombol** | `.btn-pill-*` (kapsul penuh, 44px) | `.tombol`, `.tombol-sekunder` (kotak, 48px) |
| **CSS Utama** | `patterns.css` | `layout.css` + `profile.css` |
| **Isolasi** | `body.page-profil` menimpa aturan layout umum | Tidak ada override khusus |
| **Navbar** | Kapsul melayang sticky (custom) | Topbar putih flat (custom) |
