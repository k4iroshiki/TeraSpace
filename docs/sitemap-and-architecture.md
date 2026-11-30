# Arsitektur Informasi & Sitemap Hybrid Teras JTI
**Mata Kuliah:** Workshop Desain Aplikasi (TIF110809)  
**Kelompok:** 4 (NoBugNoCry) &middot; Golongan C  
**Program Studi:** D4 Teknik Informatika, Jurusan Teknologi Informasi, Politeknik Negeri Jember  

---

## 1. Konsep Desain Hybrid

Website Teras JTI mengusung arsitektur **Hybrid Web Profile & Reservation System**:
1. **Lapisan Profil Publik (Core Identity):**
   - Berfungsi sebagai representasi resmi fasilitas *co-working space* Jurusan Teknologi Informasi Polije.
   - Dapat diakses langsung oleh masyarakat umum, mahasiswa, dan dosen tanpa kewajiban login.
   - Memuat informasi visi, masalah yang diselesaikan, fasilitas unggulan, galeri dokumentasi kegiatan, jadwal operasional, FAQ, serta kanal kontak dan lokasi.
2. **Lapisan Layanan Reservasi (Supporting Service):**
   - Layanan interaktif peminjaman ruangan mandiri berbasis *client-side simulation* (data sesi disimpan di `localStorage`, tanpa backend server saat ini).
   - Menyediakan katalog tempat, pengecekan ketersediaan slot tanggal & jam, formulir booking, simulasi pembayaran uang muka (DP), dan panel pemantauan riwayat pemesanan.

---

## 2. Peta Situs (Sitemap)

```
[ PENGUNJUNG UMUM & MAHASISWA ]
               |
               v
       +-------------------------------+
       |    LANDING PAGE PROFIL        |
       |       (index.html)            |
       +---------------+---------------+
                       |
       +---------------+-----------------------+-----------------------+
       |               |                       |                       |
       v               v                       v                       v
[ Section Hero ] [ Section Tentang ]   [ Section Fasilitas ]   [ Section Kontak ]
- Slogan & CTA   - Profil Singkat      - Ruang Diskusi         - Gedung JTI Polije
- Quick Stats    - Statistik           - Aula Mini (DP)        - WhatsApp / Email
- Galeri Pola C  - Alur Reservasi      - Jadwal & Aturan       - CTA Banner
                                               |
                                               v
                                   [ CTA "Pesan Tempat" ]
                                               |
                                               v
                                   +-----------------------+
                                   |      GERBANG MASUK    |
                                   |      (login.html)     |
                                   +-----------+-----------+
                                               |
                       +-----------------------+-----------------------+
                       |                                               |
                       v                                               v
       +-------------------------------+               +-------------------------------+
       |       KATALOG RESERVASI       |               |         DAFTAR AKUN           |
       |       (dashboard.html)        |               |      (registrasi.html)        |
       +---------------+---------------+               +-------------------------------+
                       |
       +---------------+---------------+
       |                               |
       v                               v
[ Detail Tempat ]             [ Riwayat Pemesanan ]
(detail-tempat.html)           (riwayat.html)
- Kalender Slot                - Status Terkonfirmasi
- Form Booking                 - Status Menunggu DP
       |                       - Tombol Pembatalan
       v                               |
+--------------+                       v
| Pembayaran DP| ------------> [ Tiket Hasil Booking ]
(pembayaran.html)              (hasil-reservasi.html)
- QRIS Simulation              - Kode TRX & Detail
- Countdown Timer
```

---

## 3. Rincian URL & Struktur Halaman

| File Halaman | Peran & Aksesibilitas | Deskripsi & Komponen Kunci |
| :--- | :--- | :--- |
| `index.html` | **Publik (Utama)** | Landing page profil lengkap: Navbar kapsul melayang, Hero Pola A, Intro Pola B, Fasilitas Pola D, Carousel Galeri Pola C (custom JS), Alur Pola E, Jadwal & Aturan, Accordion FAQ Bootstrap, Kontak & CTA, Footer Pola F. |
| `about/tentang.html` | **Publik (Pendukung)** | Latar belakang lengkap proyek, identifikasi masalah, dan profil 5 anggota Kelompok 4 (NoBugNoCry). |
| `login.html` | **Publik / Gerbang Masuk** | Tampilan split-screen login mahasiswa dengan autentikasi simulasi front-end via `localStorage`. |
| `registrasi.html` | **Publik / Registrasi** | Formulir pendaftaran akun mahasiswa baru dengan integrasi nama dan NIM ke `localStorage`. |
| `dashboard.html` | **Layanan Reservasi** | Katalog kartu ruangan dengan filter realtime ("Semua", "Gratis", "Berbayar") dan pencarian teks live. |
| `detail-tempat.html` | **Layanan Reservasi** | Layout 2 kolom: detail fasilitas + kalender interaktif di kiri, formulir pemesanan langsung di kanan. |
| `ketersediaan.html` | **Layanan Reservasi** | Tabel matriks ketersediaan slot jam harian per tanggal tertentu. |
| `reservasi.html` | **Layanan Reservasi** | Formulir konfirmasi detail peminjaman sebelum penerbitan tiket. |
| `pembayaran.html` | **Layanan Reservasi** | Rincian DP Rp 50.000, simulasi pilihan metode pembayaran (QRIS / Transfer), unggah bukti, dan countdown timer 24 jam. |
| `hasil-reservasi.html` | **Layanan Reservasi** | Tiket digital bukti reservasi berhasil dilengkapi kode unik TRX dan opsi kembali ke beranda. |
| `riwayat.html` | **Layanan Reservasi** | Dashboard riwayat pengguna, filter status pemesanan, dan modal Bootstrap pembatalan jadwal. |
| `profil.html` | **Layanan Reservasi** | Panel pengaturan akun mahasiswa, identitas pengguna dari `localStorage`, dan tombol logout simulasi. |

---

## 4. Struktur Folder Proyek Aktual

```
W11_WebTerasJTI_Kelompok4_NoBugNoCry/
│
├── index.html                  ← Landing page profil publik
├── login.html                  ← Gerbang masuk (bukan index.html)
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
│   └── tentang.html            ← Profil tim NoBugNoCry
│
├── assets/
│   ├── css/
│   │   ├── base.css            ← Design tokens, font, reset
│   │   ├── layout.css          ← Layout halaman internal
│   │   ├── detail-tempat.css   ← Khusus halaman detail tempat
│   │   └── components/
│   │       ├── button.css
│   │       ├── card.css
│   │       ├── form.css
│   │       ├── status.css
│   │       ├── table.css
│   │       ├── profile.css     ← Login split-screen, topbar, profil
│   │       └── patterns.css    ← SSOT landing page (pola 0, A-F, dll.)
│   │
│   ├── js/
│   │   ├── main.js             ← Logika utama simulasi frontend
│   │   └── components/
│   │       ├── navbar.js       ← Scroll, collapse, active link
│   │       └── carousel-pola-c.js  ← Kontrol carousel Pola C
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
│       ├── poppins/            ← Font Poppins (Regular, Medium, SemiBold, dll.)
│       └── montserrat/         ← Font Montserrat (Bold, ExtraBold, dll.)
│
├── docs/                       ← Dokumentasi teknis proyek
│   ├── agent-instruction.md
│   ├── bootstrap-component-map.md
│   ├── design-implementation.md
│   ├── design-layout.md
│   ├── design-token.md
│   ├── flowchart-and-logic.md
│   ├── sitemap-and-architecture.md
│   └── user-testing-scenarios.md
│
├── package.json                ← Node.js (Express backend — pengembangan lanjutan)
├── .gitignore
└── README.md
```

> **Catatan:** Backend Express (`server/`) dan database SQLite (`better-sqlite3`) dipersiapkan di `package.json` untuk pengembangan lanjutan, namun belum aktif digunakan pada tahap saat ini. Semua logika interaktif berjalan murni di sisi client menggunakan `localStorage`.
