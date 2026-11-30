/**
 * Fungsi file: sumber data resmi sementara untuk seluruh tempat reservasi.
 * Dipakai oleh: storage.js dan controller halaman reservasi pada fase berikutnya.
 * Jika dihapus: halaman tidak lagi memiliki acuan nama, biaya, kapasitas, atau jam layanan.
 */

/* PENTING: Nilai kapasitas berikut dipilih untuk menyatukan angka yang sebelumnya berbeda di
 * beberapa halaman. Pemilik proyek perlu menggantinya dengan data fasilitas yang sudah resmi. */
export const TEMPAT = Object.freeze([
  {
    id: "ruang-diskusi",
    nama: "Ruang Diskusi",
    kapasitas: 8,
    biaya: 150000,
    dp: 50000,
    lokasi: "Teras JTI",
    foto: "assets/images/tempat.jpeg",
    fasilitas: ["Wi-Fi", "Proyektor", "Stop kontak", "AC"],
  },
  {
    id: "ruang-umum",
    nama: "Ruang Umum",
    kapasitas: 8,
    biaya: 0,
    dp: 0,
    lokasi: "Teras JTI",
    foto: "assets/images/aulamini.webp",
    fasilitas: ["Wi-Fi", "Stop kontak", "AC"],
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

