/**
 * Fungsi file: sumber data resmi sementara untuk seluruh tempat reservasi.
 * Dipakai oleh: storage.js dan controller halaman reservasi pada fase berikutnya.
 * Jika dihapus: halaman tidak lagi memiliki acuan nama, biaya, kapasitas, atau jam layanan.
 */

/* Nomor WhatsApp kasir resmi (format internasional tanpa tanda +) */
export const NOMOR_WHATSAPP_KASIR = "6289682034929";

/* Data resmi 3 pilihan tempat reservasi Teras JTI */
export const TEMPAT = Object.freeze([
  {
    id: "indoor",
    nama: "Indoor",
    deskripsi: "Area dalam ruangan Teras JTI dengan fasilitas Wi-Fi, AC, dan stop kontak untuk diskusi maupun kerja kelompok.",
    kapasitas: 20,
    biaya: 0,
    dp: 0,
    lokasi: "Area Dalam Teras JTI",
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
    deskripsi: "Area terbuka Teras JTI dengan sirkulasi udara alami, dilengkapi Wi-Fi dan stop kontak untuk kegiatan santai maupun kelompok besar.",
    kapasitas: 25,
    biaya: 0,
    dp: 0,
    lokasi: "Area Terbuka Teras JTI",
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
    deskripsi: "Ruang privat ber-AC di Teras JTI yang dilengkapi Wi-Fi dan proyektor untuk rapat atau presentasi kelompok.",
    kapasitas: 15,
    biaya: 0,
    dp: 0,
    lokasi: "Ruang Privat Teras JTI",
    foto: "assets/images/tempat/vip/vip-01.png",
    daftarFoto: Object.freeze([
      "assets/images/tempat/vip/vip-01.png",
    ]),
    fasilitas: ["Wi-Fi", "AC", "Proyektor", "Privat"],
  },
]);

/* PENTING: Hari memakai angka JavaScript: 0 Minggu sampai 6 Sabtu.
 * Semua halaman kelak membaca aturan ini, agar tidak ada jam layanan yang berbeda-beda. */
export const JAM_OPERASIONAL = Object.freeze({
  0: null,
  1: { mulai: "08:00", selesai: "16:00" },
  2: { mulai: "08:00", selesai: "16:00" },
  3: { mulai: "08:00", selesai: "16:00" },
  4: { mulai: "08:00", selesai: "16:00" },
  5: { mulai: "08:00", selesai: "16:00" },
  6: { mulai: "08:00", selesai: "12:00" },
});

export const STATUS_RESERVASI = Object.freeze({
  MENUNGGU_PEMBAYARAN: "menunggu_pembayaran",
  TERKONFIRMASI: "terkonfirmasi",
  DIBATALKAN: "dibatalkan",
  SELESAI: "selesai",
  KEDALUWARSA: "kedaluwarsa",
});

export const BATAS_WAKTU_BAYAR_MS = 24 * 60 * 60 * 1000;

