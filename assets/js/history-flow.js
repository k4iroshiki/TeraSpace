/**
 * Fungsi file: menampilkan riwayat perangkat ini, cek booking, dan pembatalan aman.
 * Dipakai oleh: riwayat.html.
 * Jika dihapus: pengguna tidak dapat melihat, mencari, atau membatalkan reservasinya.
 */

import { STATUS_RESERVASI } from "./data/tempat.js";
import { batalkan, cariReservasi, getReservasi, getTempatById } from "./storage.js";

function aman(teks) {
  return String(teks || "").replace(/[&<>"]/g, (karakter) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[karakter]);
}

function statusInfo(status) {
  return {
    [STATUS_RESERVASI.MENUNGGU_PEMBAYARAN]: ["Menunggu Pembayaran", "label-menunggu"],
    [STATUS_RESERVASI.TERKONFIRMASI]: ["Terkonfirmasi", "label-sukses"],
    [STATUS_RESERVASI.DIBATALKAN]: ["Dibatalkan", "label-gagal"],
    [STATUS_RESERVASI.SELESAI]: ["Selesai", "label-selesai"],
    [STATUS_RESERVASI.KEDALUWARSA]: ["Kedaluwarsa", "label-gagal"],
  }[status] || [status, "label"];
}

function masihBolehBatal(reservasi) {
  return [STATUS_RESERVASI.MENUNGGU_PEMBAYARAN, STATUS_RESERVASI.TERKONFIRMASI].includes(reservasi.status)
    && new Date(`${reservasi.tanggal}T${reservasi.mulai}:00+07:00`).getTime() > Date.now();
}

async function kartuReservasi(reservasi) {
  const tempat = await getTempatById(reservasi.tempatId);
  const [status, kelas] = statusInfo(reservasi.status);
  const aksiBayar = reservasi.status === STATUS_RESERVASI.MENUNGGU_PEMBAYARAN
    ? `<a class="tombol" href="pembayaran.html?kode=${encodeURIComponent(reservasi.kode)}">Bayar DP</a>` : "";
  const aksiBatal = masihBolehBatal(reservasi)
    ? `<button class="tombol tombol-bahaya" type="button" data-batal="${aman(reservasi.kode)}">Batalkan</button>` : "";
  return `<article class="riwayat-card"><div class="riwayat-card-head"><div><span class="label ${kelas}">${status}</span><h2>${aman(tempat?.nama || "Tempat tidak ditemukan")}</h2><p>${aman(reservasi.tanggal)} · ${aman(reservasi.mulai)}–${aman(reservasi.selesai)} WIB · ${reservasi.jumlahOrang} orang</p></div><div><span class="tiket-field-label">Kode Booking</span><strong>${aman(reservasi.kode)}</strong></div></div><div class="riwayat-card-meta"><strong>Agenda:</strong> ${aman(reservasi.agenda)}</div><div class="riwayat-card-foot"><span>${aman(reservasi.pemesan.nama)}</span><div class="d-flex gap-2 flex-wrap"><a class="tombol tombol-sekunder" href="hasil-reservasi.html?kode=${encodeURIComponent(reservasi.kode)}">Lihat Tiket</a>${aksiBayar}${aksiBatal}</div></div></article>`;
}

document.addEventListener("DOMContentLoaded", async () => {
  const root = document.querySelector("[data-history-page]");
  if (!root) return;
  let daftar = [];
  let filterAktif = "semua";
  let kodeBatal = null;
  const modalEl = document.getElementById("modalBatalReservasi");
  const modal = modalEl && window.bootstrap ? new window.bootstrap.Modal(modalEl) : null;

  root.innerHTML = `<section class="section-card"><div class="page-header"><div><h1 class="page-heading">Riwayat Reservasi</h1><p class="page-subheading">Reservasi pada perangkat browser ini.</p></div><a class="tombol" href="dashboard.html">Buat Reservasi</a></div>
    <div id="riwayat-status" role="status" aria-live="polite"></div><div class="chip-list" id="filter-riwayat"></div><div id="daftar-riwayat-container"></div></section>
    <section class="section-card" id="cek-reservasi"><h2>Cek Reservasi dengan Kode Booking</h2><p>Masukkan kode booking dan email/nomor WhatsApp yang digunakan saat memesan.</p><form id="form-cek-reservasi" novalidate><div><label for="kode-cek">Kode Booking</label><input id="kode-cek" maxlength="40"><p id="error-kode-cek" class="form-error-msg"></p></div><div><label for="kontak-cek">Email atau Nomor WhatsApp</label><input id="kontak-cek" maxlength="120"><p id="error-kontak-cek" class="form-error-msg"></p></div><button class="tombol" type="submit">Cek Reservasi</button></form><div id="hasil-cek" class="mt-3"></div></section>`;

  const container = root.querySelector("#daftar-riwayat-container");
  const filter = root.querySelector("#filter-riwayat");
  const status = root.querySelector("#riwayat-status");
  const render = async () => {
    daftar = await getReservasi();
    const statusTampil = ["semua", ...Object.values(STATUS_RESERVASI)];
    filter.innerHTML = statusTampil.map((item) => `<button type="button" class="chip-item${filterAktif === item ? " active" : ""}" data-filter="${item}">${item === "semua" ? "Semua" : statusInfo(item)[0]}</button>`).join("");
    const hasil = daftar.filter((item) => filterAktif === "semua" || item.status === filterAktif);
    container.innerHTML = hasil.length ? (await Promise.all(hasil.map(kartuReservasi))).join("") : '<p class="banner">Belum ada reservasi pada kategori ini.</p>';
    filter.querySelectorAll("button").forEach((tombol) => tombol.addEventListener("click", () => { filterAktif = tombol.dataset.filter; render().catch(tampilkanError); }));
    container.querySelectorAll("[data-batal]").forEach((tombol) => tombol.addEventListener("click", () => {
      kodeBatal = tombol.dataset.batal;
      if (modal) modal.show(); else status.innerHTML = '<p class="banner banner-gagal">Dialog pembatalan tidak tersedia di browser ini.</p>';
    }));
  };
  const tampilkanError = (error) => { status.innerHTML = `<p class="banner banner-gagal">${aman(error.message)}</p>`; };

  document.getElementById("btn-eksekusi-batal")?.addEventListener("click", async () => {
    if (!kodeBatal) return;
    try {
      await batalkan(kodeBatal);
      modal?.hide(); status.innerHTML = '<p class="banner banner-sukses">Reservasi berhasil dibatalkan. Riwayat tetap tersimpan.</p>';
      await render();
    } catch (error) { modal?.hide(); tampilkanError(error); }
  });

  root.querySelector("#form-cek-reservasi").addEventListener("submit", async (event) => {
    event.preventDefault();
    const kode = root.querySelector("#kode-cek").value.trim();
    const kontak = root.querySelector("#kontak-cek").value.trim();
    root.querySelector("#error-kode-cek").textContent = kode ? "" : "Kode booking wajib diisi.";
    root.querySelector("#error-kontak-cek").textContent = kontak ? "" : "Email atau nomor WhatsApp wajib diisi.";
    if (!kode || !kontak) return;
    const reservasi = await cariReservasi(kode, kontak);
    root.querySelector("#hasil-cek").innerHTML = reservasi
      ? `<p class="banner banner-sukses">Reservasi ditemukan: <a href="hasil-reservasi.html?kode=${encodeURIComponent(reservasi.kode)}">lihat tiket ${aman(reservasi.kode)}</a>.</p>`
      : '<p class="banner banner-gagal">Reservasi tidak ditemukan. Periksa kembali kode dan kontak Anda.</p>';
  });
  await render();
});
