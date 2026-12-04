/**
 * File: assets/js/data/tempat.js
 * Fungsi: Sumber data tunggal untuk 3 area reservasi, nomor WhatsApp kasir, jam operasional, dan status reservasi.
 * Terhubung dengan: booking-flow.js dan storage.js.
 */

/* Nomor WhatsApp kasir resmi (format internasional tanpa tanda +) */
export const NOMOR_WHATSAPP_KASIR = "6289682034929";

/* Daftar 3 ruangan resmi TeraSpace (Teras JTI Polije) beserta kapasitas, tarif, DP, lokasi, foto, dan fasilitasnya */
export const BATAS_DURASI_JAM = 5;

export const TEMPAT = Object.freeze([
  {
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

export const STATUS_RESERVASI = Object.freeze({
  MENUNGGU_PEMBAYARAN: "menunggu_pembayaran",
  TERKONFIRMASI: "terkonfirmasi",
  DIBATALKAN: "dibatalkan",
  SELESAI: "selesai",
  KEDALUWARSA: "kedaluwarsa",
});

export const BATAS_WAKTU_BAYAR_MS = 24 * 60 * 60 * 1000;

