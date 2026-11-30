# Pemetaan Komponen Bootstrap vs Custom CSS
**Mata Kuliah:** Workshop Desain Aplikasi (TIF110809)  
**Kelompok:** 4 (NoBugNoCry) &middot; Golongan C  

Dokumen ini mendokumentasikan strategi arsitektur CSS di proyek Teras JTI, membedakan secara tegas bagian mana yang memanfaatkan framework **Bootstrap 5.3** dan bagian mana yang murni dibangun dengan **Custom CSS**. Hal ini menjadi landasan materi untuk penulisan **Bab 4.2 (Hasil dan Pembahasan Kode)** dalam Laporan Akhir.

---

## 1. Filosofi & Strategi Integrasi

Sesuai arahan modul praktikum, Bootstrap **bukan digunakan sebagai template instan yang mendominasi seluruh tampilan**, melainkan sebagai **komponen fungsional selektif**.

### Urutan Pemuatan (Load Order) Stylesheet:
```html
<!-- 1. Framework Utama (Reboot & Utilities Dasar) -->
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />

<!-- 2. Custom CSS (Spesifisitas Lebih Tinggi, Mempertahankan Brand Identity) -->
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

`patterns.css` dimuat paling akhir karena memuat aturan isolasi `body.page-profil` yang menimpa aturan umum di `layout.css` khusus untuk landing page, tanpa merusak halaman internal lainnya.

---

## 2. Tabel Pemetaan Komponen

| Komponen Tampilan | Teknologi Utama | Alasan Pemilihan & Peran | File Lokasi |
| :--- | :--- | :--- | :--- |
| **Navbar Collapse (Mobile Drawer)** | **Bootstrap 5** | Menyediakan transisi toggle hamburger menu yang mulus dan ramah aksesibilitas (`aria-expanded`) tanpa perlu menulis ratusan baris skrip custom. Hanya memanfaatkan `data-bs-toggle="collapse"`. | `index.html` + `patterns.css` |
| **Topbar Header Internal** | **Custom CSS** | Desain bar putih dengan layout flexbox khusus, avatar initial dinamis, dan ikon lonceng SVG. | `assets/css/layout.css` |
| **Navbar Kapsul Melayang** | **Custom CSS** | Desain kapsul radius penuh dengan `backdrop-filter blur`, warna navy transparan, dan animasi hover garis bawah scaleX. | `assets/css/components/patterns.css` |
| **Hero Section Landing Page** | **Custom CSS** | Cover foto full-bleed dengan overlay gradien, tipografi fluid `clamp`, dan tombol pill kapsul. | `assets/css/components/patterns.css` |
| **Kartu Fitur & Fasilitas (Pola B, D)** | **Custom CSS** | Grid kartu slate-blue kustom, foto cover dengan overlay gelap, dan ikon lingkaran transparan. | `assets/css/components/patterns.css` |
| **Carousel Galeri Kartu Portrait (Pola C)** | **Custom CSS + JS** | Scroll rail horizontal dengan `scroll-snap-type`, tombol Prev/Next custom, dan kartu portrait aspek 178:234. Tidak memakai Bootstrap Carousel agar tidak memerlukan markup `carousel-item` dan `data-bs-ride`. | `assets/css/components/patterns.css`, `assets/js/components/carousel-pola-c.js` |
| **Accordion Tanya Jawab (FAQ)** | **Bootstrap 5** | Interaksi *expand/collapse* yang terstruktur dengan `data-bs-toggle="collapse"` dan `aria-expanded`. Di-override secara visual dengan CSS kustom (`.faq-accordion`) agar konsisten dengan palet navy. | `index.html` + `patterns.css` |
| **Modal Dialog Pembatalan** | **Bootstrap 5** | Pop-up konfirmasi dengan backdrop redup untuk memastikan pengguna tidak membatalkan reservasi secara tidak sengaja. Diinisialisasi via `new window.bootstrap.Modal(el)`. | `riwayat.html`, `assets/js/main.js` |
| **Kartu Konten Umum (Halaman Internal)** | **Custom CSS** | Grid kartu `article` modular, badge status kustom, dan tombol aksi tertanam. | `assets/css/components/card.css` |
| **Kalender Tanggal Ketersediaan** | **Custom CSS + JS** | Grid kalender 7 kolom berbasis CSS Grid murni dengan status pill dinamis dan klik pilih tanggal. | `assets/css/detail-tempat.css`, `assets/js/main.js` |
| **Tabel Slot & Rincian DP** | **Hybrid (Custom + Bootstrap utility)** | Memanfaatkan beberapa class utilitas Bootstrap (`table-bordered`, spacing utility) yang di-override dengan token warna thead kustom. | `ketersediaan.html`, `pembayaran.html`, `assets/css/components/table.css` |
| **Split-Screen Login & Register** | **Custom CSS** | Tata letak 2 kolom `1fr 1fr` dengan panel branding biru dan panel form putih, responsif 1 kolom di mobile. | `assets/css/layout.css`, `login.html` |
| **Status Banner & Badge** | **Custom CSS** | Banner bergaris tepi kiri 4px (`.banner-sukses`, `.banner-menunggu`) dan badge pill warna kustom (`.label-gratis`, `.label-dp`, dll.). | `assets/css/components/status.css` |
| **Footer Navy Landing Page (Pola F)** | **Custom CSS** | Footer full-width dengan sudut kiri-kanan atas `border-radius: 24px`, grid 3 kolom, dan tautan putih pudar. | `assets/css/components/patterns.css` |

---

## 3. Poin Penjelasan untuk Laporan Akhir (Bab 4.2)

1. **HTML5 Semantik:** Struktur halaman memanfaatkan tag bermakna baku (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`) sehingga memenuhi standar praktikum dan mudah diindeks peramban.
2. **CSS3 Modular:** Pemisahan file berdasarkan hierarki *Base → Layout → Components* memudahkan pemeliharaan kode dan mencegah redundansi selector. File `patterns.css` mengisolasi dunia visual landing page dari halaman internal.
3. **Bootstrap 5:** Berperan sebagai pendukung fungsionalitas UI modern (Accordion FAQ, Modal pembatalan, Navbar Collapse mobile) tanpa menghilangkan orisinalitas desain visual kelompok. Carousel galeri sengaja dibuat custom agar lebih fleksibel secara visual.
4. **JavaScript:** Bertanggung jawab atas logika simulasi front-end (manajemen sesi pengguna via `localStorage`, filter pencarian live, sinkronisasi kalender, countdown timer) dan kontrol carousel scroll kustom.
