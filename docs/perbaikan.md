# Tugas: Perbaikan Website TeraSpace Berdasarkan Masukan Klien

Kamu bekerja di repository website TeraSpace (live: https://teraspace.vercel.app), website profil dan reservasi co-working space JTI Politeknik Negeri Jember.

Kerjakan **bertahap**. Jangan mengubah kode apa pun sebelum Tahap 3 selesai dan aku memberi persetujuan.

## Tahap 0 - Baca aturan kerja

1. Cari dan baca skill **ponytail** dan **ui-ux-pro-max** yang sudah terpasang, termasuk file pendukung yang dirujuk skill tersebut dan relevan dengan tugas ini.
2. Baca `docs/design-token.md`. Semua warna wajib memakai token di dokumen itu. Jangan menambah warna atau token baru tanpa persetujuanku.
3. Baca file instruksi proyek jika ada (README, AGENTS.md, CLAUDE.md, isi folder `docs/`).
4. Laporkan skill dan dokumen yang benar-benar kamu baca beserta path-nya. Jika ada yang tidak ditemukan, katakan terus terang dan tanyakan. Jangan menebak isinya.
5. Jika instruksi skill, design token, dan prompt ini bertentangan, tunjukkan pertentangannya dan tanyakan.

## Tahap 1 - Pahami proyek

- Petakan stack, struktur folder, cara menjalankan, dan cara deploy.
- Temukan sendiri file untuk setiap bagian: header/navigasi, hero, Tentang, Fitur, Fasilitas, Menu, Galeri, Alur, Jadwal, Tata Tertib, FAQ, Kontak, footer, halaman reservasi, halaman menu.
- Cari sumber data (HTML, JavaScript, JSON, database, atau API): ruangan, harga, DP, kapasitas, jam buka, kontak, aturan. Data yang sama bisa ditulis di beberapa tempat, jadi cari semuanya.
- Telusuri alur reservasi dari klik pertama sampai akhir, lalu bandingkan dengan klaim di halaman.

## Tahap 2 - Verifikasi masalah

Cek setiap poin di bawah pada kode, jangan langsung percaya. Beri status: **Terbukti**, **Tidak terbukti**, atau **Belum bisa dicek**, sertai path file, nomor baris, dan teks atau data saat ini.

### Prioritas 1: informasi yang bertentangan atau kurang
1. **Alur booking.** Halaman menjanjikan tiket digital langsung terbit dan DP QRIS dengan timer 24 jam, sedangkan formulir reservasi mengirim pesan ke WhatsApp kasir dan menunggu konfirmasi. Mana yang benar-benar berfungsi?
2. **Klaim "realtime" dan "anti-jadwal bentrok".** Apakah slot benar-benar dicek dan dikunci oleh sistem?
3. **Pembatalan.** Tata Tertib menyebut WhatsApp kasir minimal 1 jam sebelumnya, FAQ menyebut menu Riwayat. Apakah menu Riwayat ada?
4. **Ruang VIP.** Ada DP Rp50.000, tetapi harga total dan nasib DP saat batal belum jelas.
5. **Siapa boleh pakai dan siapa gratis.** Dosen, staf, dan jurusan lain belum jelas. Istilah "Ruang Diskusi" tidak sama dengan nama area (Indoor, Outdoor, VIP).
6. **Area Outdoor.** Muncul di Galeri tetapi tidak ada di Fasilitas, dan status gratis atau bayarnya tidak disebut.
7. **Akun.** Belum dijelaskan perlu akun atau tidak.

### Prioritas 2: kelengkapan dan kenyamanan
8. Nama tidak konsisten: "TeraSpace" dan "Teras JTI".
9. Belum ada perbandingan tiga ruangan: kapasitas, perlengkapan, harga, siapa yang boleh.
10. Belum ada peta lokasi, dan alamat berada di dalam bagian FAQ.
11. Tata Tertib belum mengatur makan dan minum, serta konsekuensi pelanggaran.
12. Batas maksimal durasi booking belum disebut.
13. Foto kurang beragam, ada yang dipakai berulang, dan perlu foto ruangan saat digunakan.
14. Kalimat terlalu kaku seperti proposal. Ubah ke Bahasa Indonesia yang santai, jelas, dan tetap sopan.
15. Isi bagian Fitur mirip dengan bagian Alur.

### Perlu diperiksa secara visual atau diukur
16. Dua gambar di hero: apakah menumpuk dan mengganggu?
17. Navigasi berisi 10 item: periksa di lebar 360px, 390px, 768px, dan desktop. Periksa juga apakah tautan Jadwal dan Kontak mengarah ke tempat yang tepat.
18. Tampilan HP secara keseluruhan: teks terpotong, scroll horizontal, ukuran tombol.
19. Kecepatan: ukur dengan Lighthouse jika bisa. Jika tidak bisa, katakan, jangan mengarang angka.

### Usulan yang belum tentu dikerjakan
Masukkan ke TODO sebagai pertanyaan: menghapus atau mengecilkan Menu Makanan, mengurangi kontak yang diulang, dan menggabungkan item navigasi.

## Tahap 3 - Klarifikasi (WAJIB BERHENTI DI SINI)

Buat file `docs/TODO-perbaikan.md` berisi:

**A. Hasil verifikasi**
Tabel: nomor, masalah, status, bukti (file dan baris), data saat ini, usulan perbaikan.

**B. Data yang kamu ambil**
Semua data bisnis yang ditemukan (ruangan, kapasitas, harga, DP, jam, kontak, alamat, aturan) beserta lokasinya. Tandai data yang berbeda antar tempat.

**C. Pertanyaan untukku**
Format tiap pertanyaan:

- [ ] **Q1. (pertanyaan)**
  - Data saat ini: ...
  - Pilihan atau saranmu: ...
  - Dampak ke file: ...
  - Jawabanku:

Minimal tanyakan:
- Booking final lewat WhatsApp, atau memang ada tiket digital dan QRIS?
- Harga VIP lengkap, aturan DP, dan apakah DP hangus atau kembali?
- Siapa yang gratis, untuk area mana, dan apa arti "Ruang Diskusi"?
- Aturan batal dan terlambat yang resmi?
- Nama resmi yang dipakai?
- Batas durasi booking, aturan makan minum, dan sanksi?
- Link atau titik koordinat peta yang benar?
- Foto tambahan sudah tersedia atau belum?

**D. Rencana eksekusi**
Urutan pekerjaan per komponen.

Setelah itu **berhenti**. Tampilkan ringkasan dan tunggu jawabanku. Jika jawabanku masih ambigu, tanyakan lagi.

## Tahap 4 - Eksekusi (hanya setelah aku setuju)

- Kerjakan satu komponen per langkah, dengan diff kecil dan terarah. Jangan menulis ulang file secara penuh.
- Ikuti ponytail dan ui-ux-pro-max, serta pakai token dari `docs/design-token.md`.
- Pertahankan gaya desain dan stack yang ada. Jangan menambah library tanpa izin.
- Jangan mengarang harga, aturan, kebijakan, foto, atau koordinat. Yang belum dijawab dibiarkan di TODO.
- Jika satu data berubah, perbarui di semua tempat data itu muncul.
- Setelah tiap komponen, jelaskan yang berubah lalu tunggu aku sebelum lanjut.
- Jangan commit, push, atau deploy tanpa izinku.

## Tahap 5 - Pemeriksaan akhir

- Jalankan build atau lint jika ada.
- Uji alur reservasi dan semua tautan tanpa mengirim pesan WhatsApp sungguhan.
- Periksa tampilan di HP dan desktop.
- Cari sisa teks atau data lama yang bertentangan.
- Perbarui `docs/TODO-perbaikan.md`: selesai, belum selesai, dan alasannya.

**Mulai sekarang dari Tahap 0 sampai Tahap 3 saja.**