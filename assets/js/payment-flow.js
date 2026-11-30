/**
 * Fungsi file: menangani pembayaran DP simulasi, countdown persisten, dan tiket reservasi.
 * Dipakai oleh: pembayaran.html dan hasil-reservasi.html.
 * Jika dihapus: status DP tidak dapat dikonfirmasi dan tiket tidak dapat membaca booking tersimpan.
 */

import { STATUS_RESERVASI } from "./data/tempat.js";
import { getReservasi, getTempatById, perbaruiKedaluwarsa, tandaiDibayar } from "./storage.js";

const kode = new URLSearchParams(window.location.search).get("kode")?.trim().toUpperCase();

function aman(teks) {
  return String(teks || "").replace(/[&<>"]/g, (karakter) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[karakter]);
}

function rupiah(nilai) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(nilai);
}

async function ambilReservasi() {
  if (!kode) return null;
  return (await getReservasi()).find((item) => item.kode === kode) || null;
}

function formatSisa(ms) {
  const detik = Math.max(0, Math.floor(ms / 1000));
  return `${String(Math.floor(detik / 3600)).padStart(2, "0")}:${String(Math.floor((detik % 3600) / 60)).padStart(2, "0")}:${String(detik % 60).padStart(2, "0")}`;
}

function tampilkanMasalah(root, pesan) {
  root.innerHTML = `<section class="section-card"><h1>Data Reservasi Tidak Ditemukan</h1><p class="banner banner-gagal">${aman(pesan)}</p><a class="tombol" href="dashboard.html">Kembali ke Katalog</a></section>`;
}

async function tampilPembayaran(root) {
  const reservasi = await ambilReservasi();
  if (!reservasi) return tampilkanMasalah(root, "Buka halaman pembayaran melalui reservasi yang baru dibuat atau riwayat reservasi.");
  const tempat = await getTempatById(reservasi.tempatId);
  if (!tempat || tempat.dp <= 0) return window.location.replace(`hasil-reservasi.html?kode=${encodeURIComponent(reservasi.kode)}`);
  if (reservasi.status !== STATUS_RESERVASI.MENUNGGU_PEMBAYARAN) return window.location.replace(`hasil-reservasi.html?kode=${encodeURIComponent(reservasi.kode)}`);

  root.innerHTML = `<a class="kembali-link" href="riwayat.html">Kembali ke Riwayat</a>
    <section class="section-card"><div class="page-header"><div><h1 class="page-heading">Pembayaran DP</h1><p class="page-subheading">Kode booking: ${aman(reservasi.kode)}</p></div></div>
    <div class="bayar-timer"><div><h2>Batas Waktu Pembayaran</h2><p>Selesaikan sebelum waktu habis agar slot tidak dibuka kembali.</p></div><div class="bayar-timer-countdown"><small>Sisa waktu</small><strong id="countdown-timer"></strong></div></div>
    <div id="bayar-status" role="status" aria-live="polite"></div>
    <h2>Rincian Biaya</h2><table><tbody><tr><th>Biaya tempat</th><td>${rupiah(tempat.biaya)}</td></tr><tr><th>DP dibayar sekarang</th><td>${rupiah(tempat.dp)}</td></tr><tr><th>Sisa dibayar di tempat</th><td>${rupiah(Math.max(0, tempat.biaya - tempat.dp))}</td></tr></tbody></table>
    <form id="form-bayar" novalidate><fieldset><legend>Metode Pembayaran</legend><label><input type="radio" name="metode" value="qris" checked> QRIS (simulasi)</label><label><input type="radio" name="metode" value="transfer"> Transfer bank (simulasi)</label></fieldset>
    <label><input id="konfirmasi-bayar" type="checkbox"> Saya memahami ini simulasi dan menyatakan DP telah dibayar.</label><p id="error-bayar" class="form-error-msg"></p>
    <button class="tombol" type="submit">Konfirmasi Pembayaran DP</button></form></section>`;

  const timer = root.querySelector("#countdown-timer");
  let interval;
  const perbaruiTimer = async () => {
    const sisa = new Date(reservasi.batasBayarPada).getTime() - Date.now();
    timer.textContent = formatSisa(sisa);
    if (sisa <= 0) {
      window.clearInterval(interval);
      await perbaruiKedaluwarsa();
      root.querySelector("#bayar-status").innerHTML = '<p class="banner banner-gagal">Waktu pembayaran habis. Reservasi telah kedaluwarsa.</p>';
      root.querySelector("#form-bayar button").disabled = true;
    }
  };
  await perbaruiTimer();
  interval = window.setInterval(() => { perbaruiTimer().catch(() => window.clearInterval(interval)); }, 1000);

  root.querySelector("#form-bayar").addEventListener("submit", async (event) => {
    event.preventDefault();
    const setuju = root.querySelector("#konfirmasi-bayar");
    const error = root.querySelector("#error-bayar");
    if (!setuju.checked) { error.textContent = "Centang konfirmasi sebelum melanjutkan."; return; }
    const tombol = event.currentTarget.querySelector("button"); tombol.disabled = true; tombol.textContent = "Memproses...";
    try {
      await tandaiDibayar(reservasi.kode);
      window.clearInterval(interval);
      window.location.assign(`hasil-reservasi.html?kode=${encodeURIComponent(reservasi.kode)}`);
    } catch (errorBayar) {
      root.querySelector("#bayar-status").innerHTML = `<p class="banner banner-gagal">${aman(errorBayar.message)}</p>`;
      tombol.disabled = false; tombol.textContent = "Konfirmasi Pembayaran DP";
    }
  });
}

async function tampilTiket(root) {
  const reservasi = await ambilReservasi();
  if (!reservasi) return tampilkanMasalah(root, "Masukkan kode booking dari reservasi Anda melalui Riwayat Reservasi.");
  const tempat = await getTempatById(reservasi.tempatId);
  if (!tempat) return tampilkanMasalah(root, "Data tempat untuk reservasi ini tidak ditemukan.");
  const status = {
    [STATUS_RESERVASI.MENUNGGU_PEMBAYARAN]: ["Menunggu Pembayaran DP", "label-menunggu"],
    [STATUS_RESERVASI.TERKONFIRMASI]: ["Terkonfirmasi", "label-sukses"],
    [STATUS_RESERVASI.DIBATALKAN]: ["Dibatalkan", "label-gagal"],
    [STATUS_RESERVASI.SELESAI]: ["Selesai", "label-selesai"],
    [STATUS_RESERVASI.KEDALUWARSA]: ["Kedaluwarsa", "label-gagal"],
  }[reservasi.status] || [reservasi.status, "label"];
  const perluBayar = reservasi.status === STATUS_RESERVASI.MENUNGGU_PEMBAYARAN;
  root.innerHTML = `<section class="tiket-card"><div class="tiket-head"><div><h1>Tiket Reservasi</h1><p>Perlihatkan kode booking ini kepada petugas bila diperlukan.</p></div><span class="label ${status[1]}">${status[0]}</span></div>
    ${perluBayar ? '<p class="banner banner-menunggu">Reservasi menunggu DP. Slot belum terkonfirmasi sampai pembayaran simulasi diselesaikan.</p>' : ""}
    <div class="tiket-grid"><div><span class="tiket-field-label">Kode Booking</span><strong class="tiket-field-value">${aman(reservasi.kode)}</strong></div><div><span class="tiket-field-label">Pemesan</span><span class="tiket-field-value">${aman(reservasi.pemesan.nama)}</span></div><div><span class="tiket-field-label">Tempat</span><span class="tiket-field-value">${aman(tempat.nama)}</span></div><div><span class="tiket-field-label">Jadwal</span><span class="tiket-field-value">${aman(reservasi.tanggal)} · ${aman(reservasi.mulai)}–${aman(reservasi.selesai)} WIB</span></div><div><span class="tiket-field-label">Peserta</span><span class="tiket-field-value">${reservasi.jumlahOrang} orang</span></div><div><span class="tiket-field-label">Agenda</span><span class="tiket-field-value">${aman(reservasi.agenda)}</span></div></div>
    <div class="tiket-actions">${perluBayar ? `<a class="tombol" href="pembayaran.html?kode=${encodeURIComponent(reservasi.kode)}">Bayar DP Sekarang</a>` : ""}<a class="tombol tombol-sekunder" href="riwayat.html">Lihat Riwayat</a><button class="tombol tombol-sekunder" type="button" id="cetak-tiket">Cetak / Simpan Tiket</button></div></section>`;
  root.querySelector("#cetak-tiket").addEventListener("click", () => window.print());
}

document.addEventListener("DOMContentLoaded", () => {
  const root = document.querySelector("[data-payment-page]");
  if (!root) return;
  const tampilan = root.dataset.paymentPage === "pembayaran" ? tampilPembayaran : tampilTiket;
  tampilan(root).catch((error) => tampilkanMasalah(root, error.message));
});
