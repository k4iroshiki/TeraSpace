/**
 * File: assets/js/storage.js
 * Fungsi: Pintu akses data tempat (getTempat, getTempatById) serta fungsi cadangan baca/tulis reservasi di localStorage.
 * Terhubung dengan: booking-flow.js dan data/tempat.js.
 */

import {
  BATAS_WAKTU_BAYAR_MS,
  JAM_OPERASIONAL,
  STATUS_RESERVASI,
  TEMPAT,
} from "./data/tempat.js";

// localStorage (bukan sessionStorage) dipakai untuk data reservasi karena kode booking
// harus bertahan setelah tab ditutup, misal saat pengguna kembali mengecek status DP.
const KUNCI_RESERVASI = "teras_jti_reservations_v2";

// Membangun pesan error seragam untuk kegagalan baca/tulis penyimpanan lokal.
function pesanPenyimpanan(action) {
  return `Data reservasi tidak dapat ${action} di perangkat ini. Silakan periksa ruang penyimpanan browser lalu coba lagi.`;
}

// Membaca daftar reservasi dari localStorage; jika JSON rusak, error sengaja
// dilempar ke pemanggil alih-alih dihapus diam-diam (lihat catatan BATASAN di bawah).
function bacaReservasi() {
  try {
    const mentah = window.localStorage.getItem(KUNCI_RESERVASI);
    if (!mentah) return [];
    const data = JSON.parse(mentah);
    if (!Array.isArray(data)) throw new Error("Bentuk data bukan daftar");
    return data;
  } catch (error) {
    /* BATASAN: Data rusak tidak dihapus otomatis agar masih dapat dipulihkan oleh pemilik perangkat. */
    console.warn("Teras JTI: data reservasi tidak dapat dibaca.", error);
    throw new Error(pesanPenyimpanan("dibaca"));
  }
}

// Menyimpan seluruh daftar reservasi (tulis penuh) ke localStorage.
function simpanReservasi(data) {
  try {
    window.localStorage.setItem(KUNCI_RESERVASI, JSON.stringify(data));
  } catch (error) {
    console.warn("Teras JTI: data reservasi tidak dapat disimpan.", error);
    throw new Error(pesanPenyimpanan("disimpan"));
  }
}

// Offset +07:00 di-hardcode karena TeraSpace beroperasi di Jember (WIB); jam
// perangkat pengunjung bisa memakai zona lain sehingga tidak bisa dipercaya langsung.
function waktuWib(tanggal, jam) {
  return new Date(`${tanggal}T${jam}:00+07:00`).getTime();
}

// Membuat kode unik format TS-YYYYMMDD-XXXXXX (randomUUID bila tersedia) agar
// reservasi bisa dilacak tanpa perlu akun pengguna.
function buatKodeBooking() {
  const acak = window.crypto?.randomUUID?.().slice(0, 6).toUpperCase()
    || Math.random().toString(36).slice(2, 8).toUpperCase();
  return `TS-${new Date().toISOString().slice(0, 10).replaceAll("-", "")}-${acak}`;
}

// Hanya status menunggu pembayaran dan terkonfirmasi yang mengunci slot waktu;
// reservasi yang batal/kedaluwarsa tidak lagi dianggap menghuni ruangan.
function statusMemblokirSlot(status) {
  return [
    STATUS_RESERVASI.MENUNGGU_PEMBAYARAN,
    STATUS_RESERVASI.TERKONFIRMASI,
  ].includes(status);
}

// Tanggal hari ini versi WIB, patokan batas agar reservasi tidak boleh di masa lalu.
function tanggalWibHariIni() {
  const bagian = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
  const nilai = Object.fromEntries(bagian.map(({ type, value }) => [type, value]));
  return `${nilai.year}-${nilai.month}-${nilai.day}`;
}

// Validasi lapis data (di luar formulir): nama, kontak, agenda, tanggal (tolak
// lampau dan Minggu), jumlah orang vs kapasitas, serta rentang jam dalam jam operasional.
function validasiDataReservasi(data, tempat) {
  const nama = String(data.pemesan?.nama || "").trim();
  const kontak = String(data.pemesan?.kontak || "").trim();
  const agenda = String(data.agenda || "").trim();
  const jumlah = Number(data.jumlahOrang);
  const aturan = JAM_OPERASIONAL[new Date(`${data.tanggal}T00:00:00+07:00`).getDay()];
  if (!nama || nama.length > 80) throw new Error("Nama lengkap wajib diisi dan maksimal 80 karakter.");
  if (!kontak || kontak.length > 120) throw new Error("Email atau nomor WhatsApp wajib diisi dengan benar.");
  if (!agenda || agenda.length > 300) throw new Error("Keperluan wajib diisi dan maksimal 300 karakter.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.tanggal) || data.tanggal < tanggalWibHariIni()) throw new Error(`Tanggal reservasi tidak boleh lampau. Pilih tanggal mulai ${tanggalWibHariIni()} atau sesudahnya.`);
  if (!aturan) throw new Error("Teras JTI tutup pada hari Minggu.");
  if (!Number.isInteger(jumlah) || jumlah < 1 || jumlah > tempat.kapasitas) throw new Error(`Jumlah orang harus 1 sampai ${tempat.kapasitas}.`);
  if (waktuWib(data.tanggal, data.selesai) <= waktuWib(data.tanggal, data.mulai)
    || data.mulai < aturan.mulai || data.selesai > aturan.selesai) throw new Error("Jam reservasi berada di luar jam operasional atau tidak valid.");
}

/** CATATAN BACKEND: Semua fungsi publik mengembalikan Promise supaya penggantian ke fetch() tidak
 * memaksa halaman ditulis ulang. */
/**
 * Mengambil salinan daftar seluruh tempat dari data/tempat.js dalam bentuk Promise agar siap jika kelak diganti fetch() API.
 * Input: tidak ada.
 * Output: Promise<Array<object>> daftar tempat.
 */
export async function getTempat() {
  // Salinan (bukan referensi langsung) sengaja dikirim agar render halaman tidak
  // bisa ikut memodifikasi data asli di tempat.js.
  return TEMPAT.map((tempat) => ({
    ...tempat,
    fasilitas: [...tempat.fasilitas],
    daftarFoto: [...(tempat.daftarFoto || [])],
  }));
}

/**
 * Mencari satu data tempat berdasarkan id ("indoor", "outdoor", atau "vip").
 * Input: id (string).
 * Output: Promise<object | null>.
 */
export async function getTempatById(id) {
  const tempat = TEMPAT.find((item) => item.id === id);
  return tempat
    ? {
        ...tempat,
        fasilitas: [...tempat.fasilitas],
        daftarFoto: [...(tempat.daftarFoto || [])],
      }
    : null;
}

// Mengembalikan daftar reservasi setelah status kedaluwarsa disegarkan lebih dulu,
// dipanggil tiap kali daftar reservasi ditampilkan.
export async function getReservasi() {
  await perbaruiKedaluwarsa();
  return bacaReservasi();
}

// Pencarian reservasi tanpa login: kode booking harus cocok dengan kontak pemesan,
// sehingga orang yang hanya mengetahui kode tidak bisa melihat detail orang lain.
export async function cariReservasi(kode, kontak) {
  const kodeNormal = String(kode || "").trim().toUpperCase();
  const kontakNormal = String(kontak || "").trim().toLowerCase();
  if (!kodeNormal || !kontakNormal) return null;

  return bacaReservasi().find((reservasi) => (
    reservasi.kode === kodeNormal
    && String(reservasi.pemesan?.kontak || "").trim().toLowerCase() === kontakNormal
  )) || null;
}

// Deteksi tabrakan jadwal pada tempat dan tanggal yang sama memakai irisan dua
// rentang jam (mulaiBaru < selesaiLama && selesaiBaru > mulaiLama); jam tidak valid
// dianggap bentrok supaya slot berisiko tidak lolos.
export async function cekBentrok(tempatId, tanggal, mulai, selesai, kecualiKode = null) {
  const mulaiBaru = waktuWib(tanggal, mulai);
  const selesaiBaru = waktuWib(tanggal, selesai);
  if (!Number.isFinite(mulaiBaru) || !Number.isFinite(selesaiBaru) || selesaiBaru <= mulaiBaru) {
    return true;
  }

  return bacaReservasi().some((reservasi) => {
    if (reservasi.kode === kecualiKode || reservasi.tempatId !== tempatId || reservasi.tanggal !== tanggal) return false;
    if (!statusMemblokirSlot(reservasi.status)) return false;
    const mulaiLama = waktuWib(reservasi.tanggal, reservasi.mulai);
    const selesaiLama = waktuWib(reservasi.tanggal, reservasi.selesai);
    return mulaiBaru < selesaiLama && selesaiBaru > mulaiLama;
  });
}

// Membuat reservasi baru end-to-end: validasi data, cek bentrok jadwal, susun
// objek reservasi (status awal bergantung tempat ber-DP atau tidak), lalu simpan.
export async function buatReservasi(data) {
  const tempat = await getTempatById(data.tempatId);
  if (!tempat) throw new Error("Tempat yang dipilih tidak ditemukan.");
  /* UJI: Validasi di lapisan data mencegah data salah masuk meski formulir halaman kelak berubah. */
  validasiDataReservasi(data, tempat);
  if (await cekBentrok(data.tempatId, data.tanggal, data.mulai, data.selesai)) {
    throw new Error("Jadwal ini sudah terisi atau jam yang dipilih tidak valid.");
  }

  const dibuatPada = new Date().toISOString();
  const perluDp = tempat.dp > 0;
  const reservasi = {
    kode: buatKodeBooking(),
    tempatId: tempat.id,
    pemesan: {
      nama: String(data.pemesan?.nama || "").trim(),
      kontak: String(data.pemesan?.kontak || "").trim(),
    },
    tanggal: data.tanggal,
    mulai: data.mulai,
    selesai: data.selesai,
    jumlahOrang: Number(data.jumlahOrang),
    agenda: String(data.agenda || "").trim(),
    status: perluDp ? STATUS_RESERVASI.MENUNGGU_PEMBAYARAN : STATUS_RESERVASI.TERKONFIRMASI,
    dibuatPada,
    batasBayarPada: perluDp ? new Date(Date.now() + BATAS_WAKTU_BAYAR_MS).toISOString() : null,
    dibayarPada: null,
    dibatalkanPada: null,
  };

  const semua = bacaReservasi();
  simpanReservasi([reservasi, ...semua]);
  return reservasi;
}

// Menandai DP sudah dibayar selama masih dalam batas waktu, lalu mengunci slot
// menjadi terkonfirmasi.
export async function tandaiDibayar(kode) {
  const semua = bacaReservasi();
  const reservasi = semua.find((item) => item.kode === kode);
  if (!reservasi) throw new Error("Reservasi tidak ditemukan.");
  if (reservasi.status !== STATUS_RESERVASI.MENUNGGU_PEMBAYARAN) {
    throw new Error("Reservasi ini tidak menunggu pembayaran.");
  }
  if (new Date(reservasi.batasBayarPada).getTime() <= Date.now()) {
    await perbaruiKedaluwarsa();
    throw new Error("Batas waktu pembayaran sudah habis.");
  }

  reservasi.status = STATUS_RESERVASI.TERKONFIRMASI;
  reservasi.dibayarPada = new Date().toISOString();
  simpanReservasi(semua);
  return reservasi;
}

// Membatalkan reservasi yang belum berlangsung; slot waktu dilepas agar bisa
// dipesan pengguna lain.
export async function batalkan(kode) {
  const semua = bacaReservasi();
  const reservasi = semua.find((item) => item.kode === kode);
  if (!reservasi) throw new Error("Reservasi tidak ditemukan.");
  if (!statusMemblokirSlot(reservasi.status)) throw new Error("Reservasi ini tidak dapat dibatalkan.");
  if (waktuWib(reservasi.tanggal, reservasi.mulai) <= Date.now()) {
    throw new Error("Reservasi yang sudah berlangsung atau selesai tidak dapat dibatalkan.");
  }

  reservasi.status = STATUS_RESERVASI.DIBATALKAN;
  reservasi.dibatalkanPada = new Date().toISOString();
  simpanReservasi(semua);
  return reservasi;
}

// Penjaga status otomatis: menunggu DP lewat batas waktu menjadi KEDALUWARSA,
// dan terkonfirmasi yang sudah lewat jam selesai menjadi SELESAI.
export async function perbaruiKedaluwarsa() {
  const semua = bacaReservasi();
  let berubah = false;

  semua.forEach((reservasi) => {
    if (reservasi.status === STATUS_RESERVASI.MENUNGGU_PEMBAYARAN
      && new Date(reservasi.batasBayarPada).getTime() <= Date.now()) {
      reservasi.status = STATUS_RESERVASI.KEDALUWARSA;
      berubah = true;
    }
    if (reservasi.status === STATUS_RESERVASI.TERKONFIRMASI
      && waktuWib(reservasi.tanggal, reservasi.selesai) <= Date.now()) {
      reservasi.status = STATUS_RESERVASI.SELESAI;
      berubah = true;
    }
  });

  if (berubah) simpanReservasi(semua);
  return semua;
}
