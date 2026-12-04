<div align="center">

<img src="assets/images/logo/logo-2.png" alt="Logo TeraSpace - Teras JTI Polije" width="150" />

# TeraSpace — Teras JTI Polije

**Platform Profil, Katalog Menu Mini Cafe, & Reservasi Co-Working Space**  
Jurusan Teknologi Informasi · Politeknik Negeri Jember

<p>
  <a href="#ringkasan-proyek">Ringkasan</a> &bull;
  <a href="#showcase-ruangan">Ruangan</a> &bull;
  <a href="#arsitektur--alur-sistem">Arsitektur</a> &bull;
  <a href="#halaman--fitur-utama">Fitur</a> &bull;
  <a href="#menjalankan-secara-lokal">Instalasi</a> &bull;
  <a href="#tim-pengembang">Tim</a>
</p>

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3_Modular-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Bootstrap 5](https://img.shields.io/badge/Bootstrap_5.3-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript_ESM-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

</div>

---

## Ringkasan Proyek

**TeraSpace (Teras JTI Polije)** adalah aplikasi web statis yang dirancang untuk memperkenalkan ruang belajar dan co-working space di lingkungan Jurusan Teknologi Informasi, Politeknik Negeri Jember, sekaligus menyederhanakan alur reservasi tempat dan pemesanan menu mini cafe dalam satu pengalaman terpadu.

| Tantangan Sebelumnya | Solusi yang Dibangun |
| :--- | :--- |
| Informasi fasilitas, tarif Ruang VIP, dan aturan penggunaan belum tersaji secara terstruktur dalam satu halaman. | Halaman profil terpadu dengan perbandingan 3 ruangan, jadwal operasional, tata tertib, FAQ, dan peta lokasi Google Maps. |
| Calon pengunjung harus mengetik format pesan manual saat memesan tempat atau menanyakan menu mini cafe. | Form reservasi interaktif **tanpa akun** dengan validasi jadwal WIB, pilihan durasi (1–5 jam), keranjang menu opsional (`sessionStorage`), dan generator pesan WhatsApp kasir otomatis. |

### Sorotan Utama

| Total Kapasitas | Katalog Mini Cafe | Akses Pemesanan | Batas Durasi Sesi |
| :---: | :---: | :---: | :---: |
| **60 Orang** (3 Area) | **46 Item Menu** | **Tanpa Login / Akun** | **Maks. 5 Jam / Sesi** |

---

## Showcase Ruangan

Seluruh data kapasitas, tarif, DP, dan fasilitas bersumber tunggal dari [`assets/js/data/tempat.js`](assets/js/data/tempat.js):

| Area Indoor | Area Outdoor | Ruang VIP |
| :---: | :---: | :---: |
| <img src="assets/images/tempat/indoor/indoor-01.webp" alt="Area Indoor TeraSpace" width="260" /> | <img src="assets/images/tempat/outdoor/outdoor-01.jpg" alt="Area Outdoor TeraSpace" width="260" /> | <img src="assets/images/tempat/vip/vip-01.png" alt="Ruang VIP TeraSpace" width="260" /> |
| **Kapasitas:** 20 orang | **Kapasitas:** 25 orang | **Kapasitas:** 15 orang |
| **Tarif:** Gratis | **Tarif:** Gratis | **Tarif:** Rp50.000/sesi (DP Rp25.000) |
| **Fasilitas:** Wi-Fi, AC, Stop kontak | **Fasilitas:** Wi-Fi, Area Terbuka, Stop kontak | **Fasilitas:** Wi-Fi, AC, Proyektor, Privat |

---

## Arsitektur & Alur Sistem

Aplikasi dibangun dengan arsitektur **Vanilla JavaScript ES Modules** tanpa framework berat sehingga ringan, mudah dipelihara, dan dapat langsung dijalankan di static hosting.

```mermaid
flowchart LR
    A["index.html<br/>Profil & Perbandingan Ruang"] -->|"Lihat Detail"| B["detail-tempat.html<br/>Galeri & Tarif Area"]
    A -->|"Pilih Sajian"| C["menu.html<br/>46 Item & Keranjang"]
    C -->|"sessionStorage"| D["reservasi.html<br/>Form & Validasi WIB"]
    B -->|"Query ?tempat="| D
    A -->|"CTA Reservasi"| D
    D -->|"booking-flow.js + tempat.js"| E["WhatsApp Kasir Resmi<br/>+62 896-8203-4929"]
```

---

## Halaman & Fitur Utama

| Halaman | Peran | Fitur Kunci |
| :--- | :--- | :--- |
| [`index.html`](index.html) | Landing & Profil | Hero section dengan maskot TeraSpace, keunggulan layanan, perbandingan 3 ruangan, 4 menu andalan, galeri, alur & tata tertib, jadwal, FAQ, kontak, dan embed Google Maps. |
| [`menu.html`](menu.html) | Katalog Mini Cafe | Pencarian real-time, filter kategori untuk **46 item menu**, serta keranjang opsional yang tersinkron ke halaman reservasi melalui `sessionStorage`. |
| [`detail-tempat.html`](detail-tempat.html) | Detail Ruangan | Rendering dinamis berdasarkan parameter `?tempat=indoor\|outdoor\|vip` berisi galeri foto, badge tarif/DP, fasilitas, dan jam operasional. |
| [`reservasi.html`](reservasi.html) | Formulir Reservasi | Validasi tanggal (anti-tanggal lampau & tutup hari Minggu) berbasis waktu WIB, validasi jam & durasi (1–5 jam), ringkasan biaya otomatis, dan integrasi WhatsApp kasir. |

<details>
<summary><strong>Lihat Aturan Layanan & Tata Tertib Lengkap</strong></summary>

- **Jam Operasional:** Senin – Sabtu `08:00 – 17:00 WIB` · Minggu **Tutup**.
- **Durasi Maksimal:** **5 jam** per sesi pemesanan (jam selesai divalidasi agar tidak melewati `17:00 WIB`).
- **Toleransi Keterlambatan:** **15 menit** dari jadwal kedatangan; lewat dari batas tersebut slot otomatis hangus.
- **Pembatalan:** Hubungi WhatsApp kasir minimal **1 jam** sebelum jadwal. Khusus **Ruang VIP**, DP **Rp25.000** (via QRIS/kasir) hangus jika pemesanan dibatalkan.
- **Makanan & Minuman:** Bebas membawa makanan/minuman maupun memesan dari menu mini cafe.

</details>

<details>
<summary><strong>Lihat Struktur Direktori Proyek</strong></summary>

```text
W11_WebTerasJTI_Kelompok4_NoBugNoCry/
├── index.html                        # Halaman utama / profil TeraSpace
├── menu.html                         # Katalog 46 menu & keranjang opsional
├── detail-tempat.html                # Detail ruangan (?tempat=...)
├── reservasi.html                    # Formulir reservasi ke WhatsApp kasir
├── package.json                      # Metadata proyek & skrip uji (npm test)
├── assets/
│   ├── css/
│   │   ├── base.css                  # Design tokens & gaya dasar
│   │   ├── layout.css                # Container, grid, & section spacer
│   │   ├── detail-tempat.css         # Gaya halaman detail ruangan
│   │   ├── menu.css                  # Gaya katalog menu & keranjang
│   │   ├── reservasi.css             # Gaya layout formulir reservasi
│   │   └── components/               # button.css, form.css, patterns.css, status.css
│   ├── images/
│   │   ├── logo/                     # logo-2.png, TeraSpace-Logo.png, teras-jti-logo.webp, package-logo.png
│   │   ├── menu/                     # Aset foto menu mini cafe
│   │   └── tempat/                   # Aset foto area indoor/, outdoor/, vip/
│   └── js/
│       ├── booking-flow.js           # Logika detail ruangan, validasi jadwal, & kirim WA
│       ├── menu-flow.js              # Render katalog menu & kelola keranjang
│       ├── storage.js                # Pengambilan data tempat & utilitas penyimpanan
│       ├── components/               # app-shell.js, carousel-pola-c.js, navbar.js
│       └── data/                     # menu.js (46 item) & tempat.js (3 area)
└── docs/                             # Dokumentasi desain, flowchart, skenario uji, & TODO perbaikan
```

</details>

---

## Menjalankan Secara Lokal

Proyek ini menggunakan **JavaScript ES Modules** (`type="module"`), sehingga perlu dijalankan melalui server HTTP lokal:

```bash
# 1. Clone repository
git clone https://github.com/k4iroshiki/Web-TerasJTI-Workspace.git
cd Web-TerasJTI-Workspace

# 2. Jalankan server lokal (atau gunakan Live Server di VS Code)
python3 -m http.server 8000
```

Buka **`http://localhost:8000`** di browser Anda.

### Verifikasi Sintaks JavaScript

```bash
npm test
```

Menjalankan `node --check` pada seluruh modul JavaScript aktif (`tempat.js`, `menu.js`, `storage.js`, `booking-flow.js`, `menu-flow.js`, `navbar.js`, dan `carousel-pola-c.js`).

---

## Tim Pengembang

Dikembangkan oleh **Kelompok 4 — NoBugNoCry** · Golongan C · D4 Teknik Informatika · Politeknik Negeri Jember  
Mata Kuliah **Workshop Desain Aplikasi (`TIF110809`)**

| Nama | NIM | Peran |
| :--- | :--- | :--- |
| **Farrel Ananta Firmansyah** | `E41261072` | Design Engineer / Full-Stack Generalist |
| **Wildzan Suryabuana Jarot** | `E41260847` | Frontend Developer |
| **Achmad Solikhin** | `E41260957` | UI/UX Designer & QA / Tester |
| **Deva Riski Anjani** | `E41260874` | Project Manager |
| **Firsty Maylisha Putri** | `E41261055` | Backend Developer |

---

## Kontak & Lokasi

- **Lokasi:** Gedung Jurusan Teknologi Informasi (Lantai 1), Politeknik Negeri Jember, Jl. Mastrip PO BOX 164, Jember, Jawa Timur 68101 *(sisi barat lobi utama, samping lab multimedia & mini cafe)*
- **WhatsApp Kasir:** [+62 896-8203-4929](https://wa.me/6289682034929)
- **Email:** `terasjti@gmail.com`
- **Instagram:** [@terasjti](https://instagram.com/terasjti)

---

<div align="center">
  <sub>&copy; 2026 TeraSpace (Teras JTI Polije) &middot; Kelompok 4 NoBugNoCry</sub>
</div>
