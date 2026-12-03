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
    kapasitas: 20,
    biaya: 0,
    dp: 0,
    lokasi: "Area Dalam Teras JTI",
    foto: "assets/images/indoor/indoor-01.webp",
    fasilitas: ["Wi-Fi", "AC", "Stop kontak"],
  },
  {
    id: "outdoor",
    nama: "Outdoor",
    kapasitas: 25,
    biaya: 0,
    dp: 0,
    lokasi: "Area Terbuka Teras JTI",
    foto: "assets/images/outdoor/outdoor-01.jpg",
    fasilitas: ["Wi-Fi", "Area Terbuka", "Stop kontak"],
  },
  {
    id: "ruang-vip",
    nama: "Ruang VIP",
    kapasitas: 15,
    biaya: 0,
    dp: 0,
    lokasi: "Ruang Privat Teras JTI",
    foto: "assets/images/vip/ruang-vip.png",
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

