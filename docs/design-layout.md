# Dokumentasi Layout & Responsivitas Teras JTI
**Mata Kuliah:** Workshop Desain Aplikasi (TIF110809)  
**Kelompok:** 4 (NoBugNoCry) &middot; Golongan C  

Dokumen ini menjelaskan sistem tata letak (layout grid) dan strategi responsivitas multi-device pada website Teras JTI.

---

## 1. Dua Sistem Kontainer

Proyek ini menggunakan dua sistem kontainer yang terpisah sesuai kategori halaman:

### 1.1 Kontainer Landing Page (Max-Width 1320px)

Halaman `index.html` menggunakan `.layout-container` yang didefinisikan di `patterns.css`:
- Lebar maksimal: `var(--container-max)` = **1320px**
- Padding horizontal: `var(--container-pad)` = `clamp(16px, 4vw, 48px)` (responsif penuh)
- Jarak antar section: `var(--section-gap)` = `clamp(48px, 7vw, 96px)` via class `.section-spacer`
- Lebar dipilih untuk mengakomodasi grid 3 kolom (Pola D) dan carousel 4 kartu di layar desktop luas (1440px).

### 1.2 Kontainer Halaman Internal (Max-Width 960px)

Halaman layanan reservasi (dashboard, detail-tempat, ketersediaan, reservasi, hasil-reservasi, pembayaran, riwayat, profil) menggunakan `main` global dari `layout.css`:
- Lebar maksimal: `var(--lebar)` = **960px** (`margin: 0 auto`)
- Gutter: `var(--gutter)` = `max(16px, calc((100% - var(--lebar)) / 2 + 16px))`
- Lebar ini dipilih untuk menjaga panjang baris teks (reading length) tetap optimal antara 60–80 karakter per baris demi kenyamanan membaca pada halaman berbasis form dan tabel.

---

## 2. Tata Letak Khusus Per Halaman

### 2.1 Landing Page (`index.html`) — Pola-pola di `patterns.css`

Setiap section menggunakan grid tersendiri yang didefinisikan oleh nama pola:

| Pola | Grid | Fallback Mobile |
| :--- | :--- | :--- |
| **Pola B** (Intro 2 Kolom) | `grid-template-columns: 1.2fr 1fr` | 1 kolom di `max-width: 991px` |
| **Pola C** (Carousel Portrait) | Scroll rail horizontal `display: flex` | Kartu diperlebar ke `flex: 0 0 80%` di `max-width: 520px` |
| **Pola D** (3 Kartu Campuran) | `grid-template-columns: 1.4fr 1fr 1fr` | 1 kolom di `max-width: 860px` |
| **Pola E** (3 Langkah Berurut) | `grid-template-columns: repeat(3, 1fr)` | 1 kolom di `max-width: 768px` |
| **Section Jadwal & Aturan** | `grid-template-columns: 1fr 1fr` | 1 kolom di `max-width: 768px` |
| **Section Kontak** | `grid-template-columns: 1.2fr 1fr` | 1 kolom di `max-width: 768px` |
| **Footer** | `grid-template-columns: 1.6fr 1fr 1fr` | 1 kolom di `max-width: 860px` |

### 2.2 Detail Tempat (`detail-tempat.html`) — `detail-tempat.css`

Tata letak 2 kolom yang sedikit lebih luas dari standar internal:
- Grid 2 kolom: Kolom Kiri (≈1.55fr): showcase foto, spesifikasi ruangan, dan grid kalender ketersediaan 7-kolom; Kolom Kanan (≈1fr): panel formulir reservasi cepat yang menempel saat di-scroll (`position: sticky; top: 80px`).

### 2.3 Split-Screen Login (`login.html`) & Registrasi (`registrasi.html`) — `layout.css`

CSS Grid 2 Kolom (`1fr 1fr`):
- Kolom Kiri: Panel branding warna biru `#1d4ed8` dengan logo Teras JTI dan deskripsi lembaga.
- Kolom Kanan: Panel form input putih yang berpusat vertikal.
- Bertransformasi menjadi 1 kolom di `max-width: 768px`.

### 2.4 Profil (`profil.html`) — `layout.css`

Grid 2 kolom dalam `.profil-container` (max-width 1200px):
- Kolom Kiri (320px tetap): Kartu identitas pengguna dengan avatar, nama, email.
- Kolom Kanan (sisa): Daftar menu pengaturan akun.
- Bertransformasi menjadi 1 kolom di `max-width: 768px`.

---

## 3. Navbar & Header per Kategori Halaman

| Halaman | Jenis Header | Implementasi |
| :--- | :--- | :--- |
| `index.html` | Navbar kapsul melayang sticky | `.pola-navbar-wrapper` + `.pola-navbar-capsule` di `patterns.css`; hamburger Bootstrap Collapse untuk mobile (`< 1200px`) |
| `login.html`, `registrasi.html` | Tidak ada header navigasi | Panel split-screen langsung tanpa topbar |
| Semua halaman internal | Topbar putih flat | `.topbar` + `.topbar-inner` di `layout.css`, height `~65px`, `border-bottom` abu |

---

## 4. Breakpoints & Responsivitas

Sistem tata letak diuji pada empat ukuran layar acuan:

| Breakpoint | Layar | Perubahan Utama |
| :--- | :--- | :--- |
| `max-width: 520px` | Mobile kecil (iPhone SE, 375px) | Carousel kartu melebar ke 80%, stats row jadi 1 kolom, padding container terkecil |
| `max-width: 768px` | Mobile / tablet portrait | Grid 2 kolom (Jadwal, Kontak, profil) → 1 kolom; login split → 1 kolom; carousel header susun vertikal |
| `max-width: 860px` | Tablet landscape | Grid Pola D (3 kartu campuran) → 1 kolom; footer grid → 1 kolom |
| `max-width: 991px` | Tablet besar / laptop kecil | Grid Pola B (intro 2 kolom) → 1 kolom |
| `max-width: 1100px` | Laptop standar | Kartu Pola C melebar dari 25% ke 33.333% |
| `max-width: 1200px` | Desktop medium | Navbar desktop tersembunyi, hamburger muncul (`d-xl-none`) |
| `> 1200px` | Desktop lebar | Navbar desktop penuh tampil (`d-xl-flex`) |
| `max-width: 480px` | Mobile kecil global | `main` padding dikurangi; `dl` beralih ke 1 kolom; `section` padding dikurangi |

---

## 5. Galeri / Carousel

Pola C (galeri fasilitas) menggunakan **custom scroll carousel** yang diimplementasikan di:
- **HTML:** `<div class="pola-c-carousel-rail" id="polaCCarouselRail">` di `index.html`
- **CSS:** `.pola-c-carousel-rail { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; }` di `patterns.css`
- **JS:** `assets/js/components/carousel-pola-c.js` — menangani tombol Prev (`#polaCPrevBtn`) / Next (`#polaCNextBtn`) dengan `scrollBy()` dan state disable di ujung rail.

Galeri ini **bukan** menggunakan Bootstrap Carousel (`data-bs-ride`). Pemilihan custom carousel dilakukan agar tampilan kartu portrait (aspek rasio 178:234) dapat ditampilkan dalam satu rail scroll tanpa memerlukan markup Bootstrap Carousel yang lebih kompleks.
