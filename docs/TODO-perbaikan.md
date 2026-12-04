# TODO Perbaikan Website TeraSpace / Teras JTI

Dokumen ini dibuat sebagai hasil **Tahap 0–3** berdasarkan instruksi di [docs/perbaikan.md](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/docs/perbaikan.md).  
**Status:** Tahap 4 (eksekusi) & Tahap 5 (pemeriksaan akhir) selesai.

---

## A. Hasil Verifikasi Masalah

| No | Masalah | Status | Bukti (File & Baris) | Data Saat Ini | Usulan Perbaikan |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Alur booking bertentangan (tiket digital & DP QRIS 24 jam vs WhatsApp kasir) | **Terbukti** | [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L253-L268), [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L616-L617), [reservasi.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/reservasi.html#L232-L243), [booking-flow.js](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/assets/js/booking-flow.js#L378-L395), [storage.js](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/assets/js/storage.js#L145-L211), [package.json](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/package.json#L7) | Halaman depan menjanjikan tiket digital langsung terbit & DP QRIS 24 jam, padahal formulir di `reservasi.html` hanya menyusun pesan ke WhatsApp kasir (`wa.me/6289682034929`) dan menunggu konfirmasi. `storage.js` tidak dipakai oleh `booking-flow.js`, dan `package.json` masih mereferensikan `payment-flow.js` & `history-flow.js` yang sudah tidak ada. | Samakan seluruh narasi di `index.html` dengan alur WhatsApp kasir yang benar-benar berjalan, atau tentukan apakah tiket digital/QRIS memang akan dibangun. |
| 2 | Klaim "realtime" dan "anti-jadwal bentrok" | **Terbukti** | [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L241-L242), [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L601), [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L822), [booking-flow.js](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/assets/js/booking-flow.js#L251-L275) | `validasiTanggalDanJam()` hanya mengecek tanggal tidak lampau, bukan hari Minggu, dan jam antara `08:00–17:00` WIB. Tidak ada pengecekan atau penguncian slot ke database/server (`cekBentrok` di `storage.js` tidak dipanggil). | Hapus klaim "realtime" / "anti-jadwal bentrok otomatis", ganti dengan penjelasan jujur bahwa ketersediaan slot dicek dan dikonfirmasi oleh kasir via WhatsApp. |
| 3 | Pembatalan (WhatsApp kasir vs menu Riwayat) | **Terbukti** | [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L665), [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L782) | Tata Tertib menyebut pembatalan lewat WhatsApp kasir min. 1 jam sebelumnya; FAQ menyebut pembatalan melalui "menu Riwayat", padahal halaman/menu Riwayat (`riwayat.html`) tidak ada. | Hapus penyebutan "menu Riwayat" di FAQ dan arahkan pembatalan ke WhatsApp kasir sesuai aturan resmi yang disepakati. |
| 4 | Ruang VIP (DP Rp50.000, harga total, nasib DP saat batal) | **Terbukti** | [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L756), [tempat.js](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/assets/js/data/tempat.js#L45-L57) | FAQ menyebut DP Rp50.000 untuk Ruang VIP, tetapi tidak menyebut harga total sewa maupun status DP (hangus/kembali) saat batal. Di `tempat.js`, Ruang VIP justru tertulis `biaya: 0, dp: 0`. | Lengkapi info harga total, aturan DP, dan kebijakan pembatalan VIP setelah dikonfirmasi klien; sinkronkan `tempat.js` dan `index.html`. |
| 5 | Siapa boleh pakai, siapa gratis, dan istilah "Ruang Diskusi" | **Terbukti** | [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L254), [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L617), [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L704), [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L720-L730), [detail-tempat.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/detail-tempat.html#L123), [tempat.js](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/assets/js/data/tempat.js#L11-L58) | FAQ 1 menyebut mahasiswa, dosen, staf JTI, dan jurusan lain (dengan konfirmasi), tetapi tidak jelas siapa yang gratis. FAQ 2 menyebut "Ruang Diskusi" gratis 100%, sedangkan 3 area resmi di `tempat.js` bernama `Indoor`, `Outdoor`, dan `Ruang VIP`. | Ganti istilah "Ruang Diskusi" agar konsisten dengan nama area resmi (`Indoor` / `Outdoor`), dan jelaskan tarif/hak pakai untuk dosen, staf, dan jurusan lain. |
| 6 | Area Outdoor tidak ada di Fasilitas & status gratis/bayar tidak disebut | **Terbukti** | [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L277-L342), [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L517-L532), [tempat.js](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/assets/js/data/tempat.js#L29-L43) | `#fasilitas` hanya menampilkan Katalog, Area Indoor, dan Ruang VIP. Area Outdoor hanya muncul di `#galeri`. Status gratis/berbayar Outdoor (dan Indoor) tidak ditulis di halaman. | Tambahkan Area Outdoor ke section Fasilitas / perbandingan ruangan dan cantumkan status gratis/bayar di setiap kartu ruangan. |
| 7 | Perlu akun atau tidak belum dijelaskan | **Terbukti** | [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L682-L786), [reservasi.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/reservasi.html#L168-L244) | Tidak ada keterangan di FAQ, Alur, maupun formulir bahwa reservasi bisa dilakukan langsung tanpa perlu membuat akun/login. | Tambahkan keterangan jelas di Alur dan FAQ bahwa pemesanan tidak memerlukan akun. |
| 8 | Nama tidak konsisten: "TeraSpace" dan "Teras JTI" | **Terbukti** | [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L15), [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L49), [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L89), [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L141), [menu.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/menu.html#L43), [reservasi.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/reservasi.html#L36) | Navbar brand desktop dan hero `<h1>` memakai `TeraSpace`, sedangkan judul tab halaman lain, drawer mobile, konten section, footer, dan pesan WA memakai `Teras JTI`. | Seragamkan seluruh nama brand di `<title>`, navbar, hero, konten, footer, dan pesan WhatsApp sesuai nama resmi pilihan klien. |
| 9 | Belum ada perbandingan tiga ruangan | **Terbukti** | [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L277-L342) | Informasi 3 ruangan tersebar di `#fasilitas` (hanya 2 ruang) dan `#galeri` tanpa rincian lengkap kapasitas, perlengkapan, harga, dan siapa yang boleh memakai secara berdampingan. | Tambahkan blok/tabel perbandingan 3 ruangan (Indoor, Outdoor, Ruang VIP) di `#fasilitas`. |
| 10 | Belum ada peta lokasi, dan alamat berada di dalam bagian FAQ | **Terbukti sebagian** (Peta: **Terbukti**; Alamat di FAQ: **Tidak terbukti**) | [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L793-L816) | Alamat saat ini sudah berada di section `#kontak` (bukan di FAQ). Namun peta lokasi (embed/link Google Maps) memang belum ada. | Tambahkan tautan atau embed peta lokasi di section `#kontak` setelah koordinat/link resmi dikonfirmasi klien. |
| 11 | Tata Tertib belum mengatur makan/minum & konsekuensi pelanggaran | **Terbukti** | [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L658-L667), [detail-tempat.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/detail-tempat.html#L147-L155) | Daftar 5 poin tata tertib saat ini tidak membahas aturan membawa makanan/minuman dari luar dan tidak menyebut sanksi/konsekuensi pelanggaran. | Tambahkan poin aturan makan/minum dan sanksi sesuai kebijakan resmi klien. |
| 12 | Batas maksimal durasi booking belum disebut | **Terbukti** | [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L626-L669), [reservasi.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/reservasi.html#L144-L155) | Tidak ada informasi batas maksimal durasi peminjaman, dan formulir `reservasi.html` hanya meminta jam kedatangan (`#jam`) tanpa jam selesai. | Cantumkan batas maksimal durasi di Tata Tertib/FAQ serta pertimbangkan input durasi/jam selesai di formulir setelah aturan dikonfirmasi. |
| 13 | Foto kurang beragam, ada yang dipakai berulang, perlu foto saat digunakan | **Terbukti** | [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L120), [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L321), [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L483), [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L501) | `indoor-01.webp` dipakai di Hero & Galeri 1; `vip-01.png` dipakai di Fasilitas & Galeri 2. Total foto tempat di `assets/images/tempat/` hanya 7 file (3 indoor, 3 outdoor, 1 VIP). | Gunakan foto berbeda untuk tiap slot (`indoor-02.webp`, `indoor-03.jpeg`, `outdoor-02.jpeg`, dll.) dan tambahkan foto baru jika klien sudah menyediakannya. |
| 14 | Kalimat terlalu kaku seperti proposal | **Terbukti** | [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L145), [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L167-L170), [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L254), [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L284), [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L704) | Banyak frasa formal/kaku ("civitas akademika", "Dedikasi untuk Kolaborasi Akademik Tanpa Sekat", "birokrasi perizinan berbelit", "fasilitas belajar representatif"). | Tulis ulang copywriting di `index.html` menjadi Bahasa Indonesia yang santai, jelas, langsung ke inti, dan tetap sopan. |
| 15 | Isi bagian Fitur mirip dengan bagian Alur | **Terbukti** | [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L230-L270), [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L593-L621) | 3 kartu di `#tentang` (Anti-Jadwal Bentrok, Booking Mandiri Cepat, Sistem DP QRIS) mengulang isi yang hampir sama dengan 3 langkah di `#alur` (Pilih Slot Realtime, Isi Form, Terima Tiket/DP QRIS). | Bedakan fokus keduanya: `#tentang` menonjolkan keunggulan tempat/layanan (mis. Wi-Fi, lokasi strategis di JTI, area santai/privat), sedangkan `#alur` murni menjelaskan langkah booking. |
| 16 | Dua gambar di hero menumpuk dan mengganggu | **Terbukti (secara CSS/struktur)** | [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L119-L137), [patterns.css](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/assets/css/components/patterns.css#L557-L634) | `.pola-hero-bg` (`indoor-01.webp`) ditumpuk oleh `.pola-hero-ilustrasi` (`ella.png`) di sisi kanan pada layar `>= 768px` (`display: none` di `< 768px`). | Pertimbangkan menghapus `ella.png` atau memisahkannya agar foto ruangan di hero tampil bersih tanpa tumpang tindih. |
| 17 | Navigasi 10 item di 360px, 390px, 768px, desktop, serta tautan Jadwal & Kontak | **Terbukti (kepadatan 10 item); Tautan tepat** | [index.html](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/index.html#L53-L108), [patterns.css](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/assets/css/components/patterns.css#L242-L445) | Di `< 1200px` (360/390/768px), nav beralih ke tombol hamburger `42×42px` + Offcanvas drawer. Di `>= 1200px`, 10 link dalam kapsul maks `1200px` berisiko sempit. Tautan `#jadwal` dan `#kontak` sudah mengarah ke section yang benar (`index.html:626` dan `793`). | Sederhanakan/gabungkan item navigasi desktop (mis. 5–6 item inti) dan besarkan tombol hamburger minimal `44×44px` sesuai standar sentuh. |
| 18 | Tampilan HP keseluruhan (teks terpotong, scroll horizontal, ukuran tombol) | **Belum bisa dicek visual penuh** | [patterns.css](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/assets/css/components/patterns.css#L88), [patterns.css](file:///mnt/data/Projects/W11_WebTerasJTI_Kelompok4_NoBugNoCry/assets/css/components/patterns.css#L435-L438) | Bootstrap 5 dimuat via CDN sehingga tampilan penuh tidak bisa dirender di sandbox offline. Secara CSS ditemukan `overflow-x: hidden` di `body.page-profil` dan tombol hamburger `42×42px` (< `44×44px`). | Uji di browser dengan koneksi aktif pada lebar 360px & 390px saat Tahap 4/5, dan pastikan seluruh tombol sentuh minimal `44×44px`. |
| 19 | Pengukuran kecepatan (Lighthouse) | **Belum bisa dicek** | — | CLI `lighthouse` dan `google-chrome` tidak terpasang di environment ini, serta tidak ada akses jaringan untuk `npx lighthouse`. Tidak ada angka performa yang dikarang. | Jalankan Lighthouse di browser lokal/CI setelah perbaikan diterapkan pada Tahap 5. |

---

## B. Data Bisnis yang Ditemukan & Inkonsistensinya

| Kategori | Data yang Ditemukan | Lokasi File & Baris | Catatan Perbedaan / Inkonsistensi |
| :--- | :--- | :--- | :--- |
| **Nama Brand** | `TeraSpace` vs `Teras JTI` | `index.html:13,15,40,49,141`, `menu.html:43`, `detail-tempat.html:37`, `reservasi.html:36` vs `index.html:89,349,820,860,915`, `booking-flow.js:379` | **Berbeda antar tempat.** |
| **Ruangan 1: Indoor** | Nama: `Indoor` / `Area Indoor` / `Ruang Diskusi`; Kapasitas: `20 orang` (atau `8 orang` di fallback HTML); Biaya: `0` (data JS) / `GRATIS 100%` (FAQ); Fasilitas: `Wi-Fi, AC, Stop kontak` | `tempat.js:12-27`, `index.html:203,313-314,493-494,720-730`, `detail-tempat.html:123-134` | **Berbeda:** `detail-tempat.html` statis menulis "Ruang Diskusi" kapasitas 8 orang + proyektor; `tempat.js` menulis "Indoor" kapasitas 20 orang tanpa proyektor. |
| **Ruangan 2: Outdoor** | Nama: `Outdoor` / `Area Outdoor`; Kapasitas: `25 orang`; Biaya: `0` (data JS); Fasilitas: `Wi-Fi, Area Terbuka, Stop kontak` | `tempat.js:29-43`, `index.html:203,529-530` | **Tidak lengkap:** Tidak ada di section `#fasilitas`, status gratis/bayar tidak disebut di `index.html`. |
| **Ruangan 3: Ruang VIP** | Nama: `Ruang VIP`; Kapasitas: `15 orang`; Biaya/DP: `biaya: 0, dp: 0` (di `tempat.js`) vs `DP Rp 50.000` (di FAQ); Fasilitas: `Wi-Fi, AC, Proyektor, Privat` | `tempat.js:45-57`, `index.html:203,337-338,511-512,756` | **Berbeda:** `tempat.js` bernilai `0`, sedangkan FAQ `index.html:756` menyebut `DP Rp 50.000`. Harga total sewa belum ada. |
| **Total Kapasitas** | `60 Kapasitas` (20 + 25 + 15) | `index.html:212`, `tempat.js:16,32,48` | Konsisten dengan `tempat.js`. |
| **Jam Operasional** | Senin–Sabtu `08:00–17:00 WIB`, Minggu Tutup/Libur | `tempat.js:62-70`, `index.html:223-224,640-649,813,888-889`, `reservasi.html:141`, `detail-tempat.html:138-143` | Konsisten di semua file. |
| **Kontak WhatsApp** | `+62 896-8203-4929` (`6289682034929`) | `tempat.js:8`, `index.html:175,811,892`, `menu.html:202`, `detail-tempat.html:367` | Konsisten di semua file. |
| **Kontak Email & IG** | Email: `terasjti@gmail.com`; IG: `@terasjti` | `index.html:180,185,810,812,897,902`, `menu.html:207,212`, `detail-tempat.html:372,377` | Konsisten di semua file. |
| **Alamat Lokasi** | Gedung Jurusan Teknologi Informasi (Lantai 1), Politeknik Negeri Jember, Jl. Mastrip PO BOX 164, Jember, Jawa Timur 68101 (sisi barat lobi utama, samping lab multimedia & mini cafe) | `index.html:798-804` | Hanya ada di `#kontak`; belum ada link/embed peta. |
| **Aturan & Pembatalan** | Toleransi terlambat 15 menit; Pembatalan via WhatsApp kasir min. 1 jam sebelumnya (Tata Tertib) vs via menu Riwayat (FAQ) | `index.html:660-665,782`, `detail-tempat.html:150-154` | **Berbeda:** Tata Tertib vs FAQ (menu Riwayat tidak ada). |
| **Menu Makanan/Minuman** | 47 item menu (`menu.js`), 4 item andalan di `index.html` (`Brown Sugar Latte` Rp16.000, `Nasi Telor Sambal` Rp10.000, `Nasi Katsu` Rp17.000, `Brownies Cheesecake` Rp15.000); 2 item di `menu.js` berharga `null` ("Tanya kasir") | `assets/js/data/menu.js`, `index.html:356-446`, `menu.html` | Konsisten dengan `docs/terasjti-menu.md`. |

---

## C. Pertanyaan untuk Klarifikasi (Wajib Dijawab Sebelum Eksekusi)

- [x] **Q1. Bagaimana alur booking final yang resmi?**
  - Data saat ini: `index.html` mengklaim tiket digital langsung terbit, slot realtime anti-bentrok, dan DP QRIS 24 jam. Namun kode yang berfungsi di `reservasi.html` & `booking-flow.js` adalah pengisian form yang mengirim pesan ke WhatsApp kasir (`+62 896-8203-4929`) lalu menunggu konfirmasi manual.
  - Pilihan atau saranmu: (A) Jadikan alur WhatsApp kasir sebagai alur resmi dan sesuaikan semua teks di `index.html` agar jujur & akurat (disarankan untuk web statis saat ini), atau (B) Tetap ingin sistem tiket digital/QRIS otomatis (membutuhkan backend/database).
  - Dampak ke file: `index.html` (section Tentang, Alur, FAQ), `reservasi.html`, `assets/js/booking-flow.js`.
  - Jawabanku: untuk alur bookingnya tetap pakai opsi A yaitu menjadikan alur
  whatsapp kasir sebagai alur resmi agar tetap jujur dan akurat
  datanya

- [x] **Q2. Bagaimana harga lengkap Ruang VIP, aturan DP, dan nasib DP jika batal?**
  - Data saat ini: FAQ (`index.html:756`) menyebut DP Ruang VIP Rp 50.000, tetapi harga total sewa dan nasib DP saat batal tidak tertulis. Sementara `assets/js/data/tempat.js` mencatat `biaya: 0, dp: 0`.
  - Pilihan atau saranmu: Mohon sebutkan tarif sewa Ruang VIP (per jam atau per sesi), besaran DP resmi, metode pembayaran DP (transfer/QRIS/kasir), serta apakah DP hangus atau dikembalikan jika pemesan membatalkan.
  - Dampak ke file: `assets/js/data/tempat.js`, `index.html` (Fasilitas, FAQ), `reservasi.html`, `assets/js/booking-flow.js`.
  - Jawabanku: untuk harga tarif sewanya adalah sebesar 50.000 dengan DP resminya yaitu 25.000, metode pembayaran bisa lewat QRIS atau kasir, dan jika pemesanan dibatalkan maka DP akan hangus

- [x] **Q3. Siapa saja yang gratis, untuk area mana saja, dan apa arti "Ruang Diskusi"?**
  - Data saat ini: FAQ 1 menyebut mahasiswa, dosen, staf JTI, dan jurusan lain (konfirmasi pengelola). FAQ 2 menyebut "Ruang Diskusi" gratis 100% untuk mahasiswa aktif Polije. Area resmi di data adalah `Indoor`, `Outdoor`, dan `Ruang VIP`.
  - Pilihan atau saranmu: Disarankan menghapus istilah "Ruang Diskusi" dan menggantinya langsung dengan `Area Indoor` dan `Area Outdoor`, serta menegaskan apakah keduanya gratis untuk semua mahasiswa/dosen/staf JTI dan bagaimana tarif/aturan untuk jurusan lain.
  - Dampak ke file: `index.html` (Tentang, Fasilitas, Alur, FAQ), `detail-tempat.html`, `assets/js/data/tempat.js`.
  - Jawabanku: untuk area indoor dan outdoor memang gratis untuk semua orang hanya ruang VIP yang perlu bayar 50.000 dan dp 25.000

- [x] **Q4. Bagaimana aturan pembatalan dan keterlambatan yang resmi?**
  - Data saat ini: Tata Tertib menyebut batal lewat WhatsApp kasir minimal 1 jam sebelum jadwal; FAQ menyebut lewat menu Riwayat (yang tidak ada) dan toleransi terlambat 15 menit.
  - Pilihan atau saranmu: Disarankan menyamakan semua ke WhatsApp kasir minimal 1 jam sebelumnya (karena menu Riwayat tidak ada), dan mengonfirmasi apakah toleransi terlambat 15 menit berarti slot otomatis hangus/diberikan ke orang lain setelah lewat 15 menit.
  - Dampak ke file: `index.html` (Tata Tertib & FAQ), `detail-tempat.html`.
  - Jawabanku: oke untuk ini ikut sesuai pilihanku, menyamakan semuanya ke whatsapp kasir minimal 1 jam sebelumnya dan konfirmasi 15 menit slot otomatis hangus

- [x] **Q5. Apa nama resmi yang dipakai di seluruh website?**
  - Data saat ini: Campuran antara `TeraSpace` (navbar brand & hero `<h1>`) dan `Teras JTI` (judul halaman lain, konten section, footer, pesan WA).
  - Pilihan atau saranmu: Pilih satu nama utama yang konsisten (misal: `Teras JTI`, atau `TeraSpace` dengan sub-keterangan `Teras JTI Polije`).
  - Dampak ke file: `index.html`, `menu.html`, `detail-tempat.html`, `reservasi.html`, `assets/js/booking-flow.js`.
  - Jawabanku: untuk nama resminya adalah TeraSpace dengan subjudul bila ada yaitu Teras JTI Polije

- [x] **Q6. Bagaimana batas maksimal durasi booking, aturan makan & minum, dan sanksi pelanggaran?**
  - Data saat ini: Belum ada aturan batas durasi booking, belum ada aturan makan/minum di dalam ruangan, dan belum ada sanksi jika melanggar tata tertib. Di `reservasi.html` juga baru ada input jam datang tanpa jam selesai.
  - Pilihan atau saranmu: Mohon sebutkan batas durasi maksimal (misal: maks. 2 atau 3 jam per sesi), aturan makanan/minuman (misal: boleh dari mini cafe / dilarang bawa makanan berbau menyengat di VIP/Indoor), dan sanksi (misal: teguran / blacklist sementara / ganti rugi kerusakan).
  - Dampak ke file: `index.html` (Tata Tertib, Jadwal, FAQ), `detail-tempat.html`, `reservasi.html`, `assets/js/booking-flow.js`.
  - Jawabanku:untuk batas sesinya adalah selama 5 jam per sesi pemesanan booking, untuk aturan makanan/minuman itu bebas

- [x] **Q7. Apa link Google Maps atau titik koordinat lokasi yang benar?**
  - Data saat ini: Section `#kontak` hanya berisi alamat teks Gedung JTI Polije Lantai 1 tanpa peta atau tautan arah Google Maps.
  - Pilihan atau saranmu: Berikan link Google Maps resmi (atau koordinat lintang/bujur) untuk disematkan sebagai tombol/iframe peta di section `#kontak`.
  - Dampak ke file: `index.html` (section `#kontak`).
  - Jawabanku: untuk link iframenya ini, <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3949.44837005151!2d113.72042697613045!3d-8.157499391872985!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd6951864f25eeb%3A0x399e164ca3a29322!2sTeras%20JTI!5e0!3m2!1sid!2sid!4v1796365631489!5m2!1sid!2sid" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>

- [x] **Q8. Apakah foto tambahan ruangan (terutama saat digunakan & Ruang VIP) sudah tersedia?**
  - Data saat ini: Hanya tersedia 7 foto tempat (`3 indoor`, `3 outdoor`, `1 VIP`), dan foto `indoor-01.webp` serta `vip-01.png` dipakai berulang di `index.html`.
  - Pilihan atau saranmu: Jika foto baru belum ada, sementara kita bedakan pemakaian 7 foto yang sudah ada agar tidak duplikat di halaman yang sama. Jika sudah ada foto baru, silakan unggah/sertakan di `assets/images/tempat/`.
  - Dampak ke file: `index.html` (Hero, Fasilitas, Galeri), `assets/js/data/tempat.js`.
  - Jawabanku: untuk sementara kit abedakan pemakaian 7 fotonya karena data gambarnya masih belum ada

- [x] **Q9. (Usulan opsional) Apakah Menu Makanan & Minuman tetap ditampilkan penuh, diperkecil, atau dihapus?**
  - Data saat ini: Terdapat section `#menu` di `index.html` dan halaman khusus `menu.html` berisi 47 item menu dengan keranjang opsional yang diteruskan ke pesan WhatsApp.
  - Pilihan atau saranmu: (A) Pertahankan seperti sekarang jika mini cafe memang bagian dari layanan utama, (B) Perkecil menjadi info ringkas tanpa keranjang, atau (C) Hapus agar website fokus 100% pada reservasi ruangan.
  - Dampak ke file: `index.html`, `menu.html`, `reservasi.html`, `assets/js/booking-flow.js`.
  - Jawabanku: tetap pertahankan seperti sekarang

- [x] **Q10. (Usulan opsional) Apakah kontak yang diulang di halaman boleh diringkas, dan item navigasi digabung?**
  - Data saat ini: Kontak (WA, Email, IG) muncul di 3 tempat pada `index.html` (`#tentang`, `#kontak`, dan `footer`). Navigasi desktop memiliki 10 item (`Beranda`, `Tentang`, `Fasilitas`, `Menu`, `Galeri`, `Alur`, `Jadwal`, `FAQ`, `Kontak`, `Reservasi`).
  - Pilihan atau saranmu: Disarankan menyisakan ikon kontak di `#kontak` & `footer` saja, serta menggabungkan navigasi menjadi 5–6 item inti (misal: `Beranda`, `Fasilitas`, `Menu`, `Alur & Aturan`, `FAQ & Kontak`, `Reservasi`) agar lega di desktop dan tidak padat.
  - Dampak ke file: `index.html`, `menu.html`, `detail-tempat.html`, `assets/js/components/navbar.js`.
  - Jawabanku: oke untuk data menu navigasinya bisa dibuat lebih ringkas

- [x] **Q11. (Usulan visual) Bagaimana perlakuan terhadap dua gambar menumpuk di Hero (`ella.png` di atas `indoor-01.webp`)?**
  - Data saat ini: `ella.png` menutupi sisi kanan foto ruangan `indoor-01.webp` pada layar tablet/desktop.
  - Pilihan atau saranmu: Disarankan menghapus `ella.png` agar foto ruangan dan teks hero terlihat lebih bersih dan profesional (tidak bertumpuk).
  - Dampak ke file: `index.html`, `assets/css/components/patterns.css`.
  - Jawabanku: jangan dihapus karena itu adalah maskot teraspace

---

## D. Rencana Eksekusi (Dijalankan Bertahap Setelah Persetujuan Tahap 3)

1. **Sinkronisasi Data Sumber (`assets/js/data/tempat.js` & `package.json`):**
   - Perbarui data 3 area (`Indoor`, `Outdoor`, `Ruang VIP`) sesuai tarif, DP, kapasitas, fasilitas, dan foto final.
   - Rapikan skrip `test` di `package.json` agar sesuai file JS yang aktif saat ini.
2. **Header, Navigasi, & Hero (`index.html`, `menu.html`, `detail-tempat.html`, `reservasi.html`, `patterns.css`, `navbar.js`):**
   - Seragamkan nama brand resmi di semua halaman.
   - Sederhanakan item navigasi (jika disetujui) dan pastikan ukuran target sentuh tombol hamburger `>= 44×44px`.
   - Perbaiki komposisi Hero (penghapusan/penyesuaian ilustrasi menumpuk dan pembaruan copywriting santai & sopan).
3. **Section Tentang, Fasilitas, Perbandingan Ruangan, & Galeri (`index.html`, `patterns.css`):**
   - Bedakan isi bagian Tentang/Keunggulan dengan bagian Alur agar tidak berulang.
   - Tambahkan Area Outdoor dan tabel/kartu perbandingan 3 ruangan (kapasitas, perlengkapan, harga/DP, siapa yang boleh) di `#fasilitas`.
   - Hilangkan pemakaian foto berulang di Hero, Fasilitas, dan Galeri.
4. **Section Alur, Jadwal, Tata Tertib, & FAQ (`index.html`, `detail-tempat.html`):**
   - Sesuaikan Alur & FAQ dengan mekanisme booking aktual (WhatsApp kasir / tanpa akun / tanpa klaim realtime palsu).
   - Tambahkan aturan durasi maksimal, makan/minum, toleransi keterlambatan, pembatalan, dan sanksi pelanggaran.
5. **Section Kontak, Peta Lokasi, & Menu Opsional (`index.html`, `menu.html`):**
   - Tambahkan peta lokasi (link/embed Google Maps) di `#kontak` dan ringkas kontak berulang jika disetujui.
   - Terapkan keputusan terkait section Menu (`#menu` dan `menu.html`).
6. **Formulir & Alur Reservasi (`reservasi.html`, `assets/js/booking-flow.js`):**
   - Tambahkan info harga/DP/durasi dan sesuaikan format pesan WhatsApp kasir sesuai data terbaru.
7. **Pemeriksaan Akhir (Tahap 5):**
   - Jalankan syntax check JS, uji seluruh alur reservasi & tautan tanpa mengirim WA sungguhan, cek tampilan HP & desktop, cari sisa teks/data lama yang bertentangan, dan perbarui status di dokumen ini.

---

## E. Status Pemeriksaan Akhir (Tahap 5)

### Selesai
- **Sinkronisasi data & skrip uji:** `assets/js/data/tempat.js` (tarif VIP Rp50.000, DP Rp25.000, batas durasi 5 jam) dan `package.json` (`npm test` lulus `exit code 0`).
- **Konsistensi nama & copywriting:** Nama resmi diseragamkan ke **TeraSpace (Teras JTI Polije)** di seluruh HTML dan JS; kalimat diperbarui agar santai dan jujur sesuai alur WhatsApp kasir (tanpa akun, tanpa klaim tiket instan/realtime).
- **Navigasi & aksesibilitas sentuh:** Menu navigasi diringkas menjadi 6 item inti (`Beranda`, `Fasilitas`, `Menu`, `Alur & Aturan`, `Kontak`, `Reservasi`) dan tombol hamburger diperbesar menjadi `44×44px`.
- **Konten & fitur baru:** Penambahan Area Outdoor di `#fasilitas`, tabel **Perbandingan Tiga Ruangan**, pemisahan 7 foto agar tidak duplikat di `index.html`, aturan durasi 5 jam, keterlambatan 15 menit (hangus), pembatalan H-1 jam via WhatsApp, makan/minum bebas, embed Google Maps di `#kontak`, serta pilihan durasi & ringkasan tarif/DP di `reservasi.html` + `booking-flow.js`.
- **Pencarian teks lama:** `rg` terhadap istilah bertentangan (`Ruang Diskusi`, `menu Riwayat`, `realtime`, `tiket digital`, `24 jam`, `anti-jadwal`, `tanpa bentrok`) pada seluruh HTML & JS aktif menghasilkan 0 kecocokan.

### Belum Selesai & Alasannya
- **Sanksi pelanggaran tata tertib spesifik:** Belum ditambahkan karena belum ada keputusan sanksi resmi dari klien pada Q6 (tidak dikarang).
- **Foto tambahan ruangan saat digunakan & variasi Ruang VIP:** Belum ditambahkan karena aset foto baru belum tersedia dari klien (Q8); saat ini menggunakan 7 foto yang ada tanpa duplikasi di `index.html`.
- **Uji visual responsif penuh (360px, 390px, 768px, desktop) & pengukuran Lighthouse:** Belum dapat dijalankan di lingkungan sandbox karena tidak ada akses jaringan untuk memuat Bootstrap CDN maupun menjalankan `npx lighthouse`, serta `lighthouse` CLI tidak terpasang. Perlu diuji langsung di browser lokal/Vercel setelah deploy.
