/**
 * File: assets/js/data/tempat.js
 * Fungsi: Sumber data tunggal untuk 3 area reservasi, nomor WhatsApp kasir, jam operasional, dan status reservasi.
 * Terhubung dengan: booking-flow.js dan storage.js.
 */

/* Nomor WhatsApp kasir resmi (format internasional tanpa tanda +).
 * Dipakai booking-flow.js saat membuat tautan wa.me untuk pesanan reservasi. */
export const NOMOR_WHATSAPP_KASIR = "6289682034929";

/* Batas maksimal durasi satu sesi reservasi (jam). Dipakai validasi form di reservasi.html. */
export const BATAS_DURASI_JAM = 5;

/* Daftar 3 ruangan resmi TeraSpace (Teras JTI Polije).
 *
 * Ini sumber tunggal data ruangan: perbandingan ruang di index.html, kartu di
 * detail-tempat.html (?tempat=indoor|outdoor|vip), dan ringkasan biaya di reservasi.html
 * semuanya membaca array ini lewat storage.js / booking-flow.js, jadi angka cukup diubah sekali.
 * Struktur tiap area:
 * - id: kunci untuk query ?tempat= dan pencarian data
 * - nama & deskripsi: tampilan di kartu ruangan
 * - kapasitas: jumlah orang maksimal (indoor 20, outdoor 25, VIP 15)
 * - biaya: tarif per sesi (0 = gratis; VIP 50000)
 * - dp: uang muka, hanya VIP (25000), hangus bila pemesanan dibatalkan
 * - lokasi & foto: teks lokasi serta path gambar utama
 * - daftarFoto: galeri foto untuk halaman detail ruangan
 * - fasilitas: daftar fitur yang ditampilkan sebagai badge (Wi-Fi, AC, dst.)
 */
export const TEMPAT = Object.freeze([
  {
    /* Area Indoor: gratis, 20 orang, dalam ruangan ber-AC */
    id: "indoor",
    nama: "Indoor",
    deskripsi: "Area dalam ruangan ber-AC dengan Wi-Fi dan stop kontak, cocok untuk diskusi atau kerja kelompok.",
    kapasitas: 20,
    biaya: 0,
    dp: 0,
    lokasi: "Area Dalam TeraSpace (Teras JTI Polije)",
    foto: "assets/images/tempat/indoor/indoor-01.webp",
    daftarFoto: Object.freeze([
      "assets/images/tempat/indoor/indoor-01.webp",
      "assets/images/tempat/indoor/indoor-02.webp",
      "assets/images/tempat/indoor/indoor-03.jpeg",
    ]),
    fasilitas: ["Wi-Fi", "AC", "Stop kontak"],
  },
  {
    /* Area Outdoor: gratis, 25 orang, area terbuka */
    id: "outdoor",
    nama: "Outdoor",
    deskripsi: "Area terbuka dengan sirkulasi udara alami, Wi-Fi, dan stop kontak untuk kegiatan santai atau kelompok besar.",
    kapasitas: 25,
    biaya: 0,
    dp: 0,
    lokasi: "Area Terbuka TeraSpace (Teras JTI Polije)",
    foto: "assets/images/tempat/outdoor/outdoor-01.jpg",
    daftarFoto: Object.freeze([
      "assets/images/tempat/outdoor/outdoor-01.jpg",
      "assets/images/tempat/outdoor/outdoor-02.jpeg",
      "assets/images/tempat/outdoor/outdoor-03.webp",
    ]),
    fasilitas: ["Wi-Fi", "Area Terbuka", "Stop kontak"],
  },
  {
    /* Ruang VIP: berbayar, 15 orang, Rp50.000/sesi dengan DP Rp25.000 */
    id: "vip",
    nama: "Ruang VIP",
    deskripsi: "Ruang privat ber-AC dengan Wi-Fi dan proyektor untuk rapat atau presentasi. Tarif Rp50.000/sesi (DP Rp25.000).",
    kapasitas: 15,
    biaya: 50000,
    dp: 25000,
    lokasi: "Ruang Privat TeraSpace (Teras JTI Polije)",
    foto: "assets/images/tempat/vip/vip-01.png",
    daftarFoto: Object.freeze([
      "assets/images/tempat/vip/vip-01.png",
    ]),
    fasilitas: ["Wi-Fi", "AC", "Proyektor", "Privat"],
  },
]);

/* Aturan jam operasional memakai angka hari JavaScript (0 Minggu tutup, 1-6 Senin-Sabtu 08:00-17:00)
 * agar validasi tanggal dan jam di semua halaman memakai acuan yang sama. */
export const JAM_OPERASIONAL = Object.freeze({
  0: null,
  1: { mulai: "08:00", selesai: "17:00" },
  2: { mulai: "08:00", selesai: "17:00" },
  3: { mulai: "08:00", selesai: "17:00" },
  4: { mulai: "08:00", selesai: "17:00" },
  5: { mulai: "08:00", selesai: "17:00" },
  6: { mulai: "08:00", selesai: "17:00" },
});

/* Status siklus hidup pemesanan, dipakai storage.js saat menyimpan/membaca reservasi
 * di perangkat pengguna. */
export const STATUS_RESERVASI = Object.freeze({
  MENUNGGU_PEMBAYARAN: "menunggu_pembayaran",
  TERKONFIRMASI: "terkonfirmasi",
  DIBATALKAN: "dibatalkan",
  SELESAI: "selesai",
  KEDALUWARSA: "kedaluwarsa",
});

/* Batas waktu pembayaran sejak reservasi dibuat (dalam milidetik; di sini 24 jam).
 * Lewat dari ini, status reservasi dianggap kedaluwarsa. */
export const BATAS_WAKTU_BAYAR_MS = 24 * 60 * 60 * 1000;

