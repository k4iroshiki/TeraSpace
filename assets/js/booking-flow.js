/**
 * Fungsi file: menghubungkan katalog, detail, slot, dan formulir reservasi.
 * Dipakai oleh: dashboard.html, detail-tempat.html, ketersediaan.html, reservasi.html.
 * Jika dihapus: halaman kembali menjadi tampilan statis dan tidak dapat membuat reservasi baru.
 */

import { JAM_OPERASIONAL, STATUS_RESERVASI } from "./data/tempat.js";
import { buatReservasi, cekBentrok, getReservasi, getTempat, getTempatById } from "./storage.js";

const params = new URLSearchParams(window.location.search);

function aman(teks) {
  return String(teks).replace(/[&<>"]/g, (karakter) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[karakter]);
}

function rupiah(nilai) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(nilai);
}

function tanggalWibHariIni() {
  const bagian = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(new Date());
  const nilai = Object.fromEntries(bagian.map(({ type, value }) => [type, value]));
  return `${nilai.year}-${nilai.month}-${nilai.day}`;
}

function hariUntuk(tanggal) {
  return new Date(`${tanggal}T00:00:00+07:00`).getDay();
}

function jamKeMenit(jam) {
  const [jamAngka, menit] = String(jam).split(":").map(Number);
  return (jamAngka * 60) + menit;
}

function formatJam(menit) {
  return `${String(Math.floor(menit / 60)).padStart(2, "0")}:${String(menit % 60).padStart(2, "0")}`;
}

function tempatDariUrl(daftar) {
  return daftar.find((item) => item.id === params.get("tempat")) || daftar[0] || null;
}

function infoBiaya(tempat) {
  return tempat.dp > 0 ? `DP ${rupiah(tempat.dp)}` : "GRATIS";
}

function tampilkanMasalah(root, pesan) {
  root.innerHTML = `<section class="section-card"><h1>Halaman Tidak Dapat Ditampilkan</h1><p class="banner banner-gagal">${aman(pesan)}</p><a class="tombol" href="dashboard.html">Kembali ke Katalog</a></section>`;
}

async function tampilDashboard(root) {
  const tempat = await getTempat();
  root.innerHTML = `
    <section class="kat-hero" aria-labelledby="judul-halaman">
      <div><p class="kat-breadcrumb">Beranda / Tempat</p><h1 id="judul-halaman" class="kat-hero-title">Tempat Tersedia</h1>
      <p class="kat-hero-desc">Pilih tempat yang sesuai, lalu cek waktu yang masih tersedia.</p>
      <label for="cari">Cari tempat atau fasilitas</label><input id="cari" type="search" placeholder="Contoh: Ruang Diskusi atau Proyektor"></div>
    </section>
    <section class="kat-results-area" aria-labelledby="judul-daftar">
      <div class="kat-results-head"><h2 id="judul-daftar" class="kat-results-count">${tempat.length} tempat</h2></div>
      <div class="kat-grid" id="daftar-tempat"></div>
      <p id="tempat-kosong" class="banner d-none">Tidak ada tempat yang cocok dengan pencarian Anda.</p>
    </section>`;

  const grid = root.querySelector("#daftar-tempat");
  const kosong = root.querySelector("#tempat-kosong");
  const render = (kata = "") => {
    const dicari = kata.trim().toLowerCase();
    const hasil = tempat.filter((item) => [item.nama, ...item.fasilitas].join(" ").toLowerCase().includes(dicari));
    grid.innerHTML = hasil.map((item) => `<article class="kat-card">
      <figure><img src="${aman(item.foto)}" alt="Foto ${aman(item.nama)}" width="640" height="360"></figure>
      <h3>${aman(item.nama)}</h3><p class="kat-card-desc">Kapasitas ${item.kapasitas} orang · ${aman(item.fasilitas.join(", "))}</p>
      <div class="kat-card-meta"><span class="label ${item.dp > 0 ? "label-dp" : "label-gratis"}">${infoBiaya(item)}</span></div>
      <div class="kat-card-actions"><a class="tombol" href="detail-tempat.html?tempat=${encodeURIComponent(item.id)}">Lihat Detail &amp; Jadwal</a></div>
    </article>`).join("");
    kosong.classList.toggle("d-none", hasil.length > 0);
  };
  root.querySelector("#cari").addEventListener("input", (event) => render(event.target.value));
  render();
}

async function tampilDetail(root) {
  const tempat = await getTempatById(params.get("tempat"));
  if (!tempat) return tampilkanMasalah(root, "Tempat yang dipilih tidak ditemukan.");
  const minTanggal = tanggalWibHariIni();
  root.innerHTML = `<div class="detail-container"><a class="kembali-link" href="dashboard.html">Kembali ke Katalog</a>
    <div class="detail-grid"><section class="detail-card"><img class="tempat-photo-img" src="${aman(tempat.foto)}" alt="Foto ${aman(tempat.nama)}">
    <div class="tempat-header"><h1 class="tempat-title">${aman(tempat.nama)}</h1><span class="dp-badge">${infoBiaya(tempat)}</span></div>
    <p class="tempat-kapasitas">Kapasitas maksimal ${tempat.kapasitas} orang · ${aman(tempat.lokasi)}</p>
    <h2>Fasilitas</h2><ul>${tempat.fasilitas.map((item) => `<li>${aman(item)}</li>`).join("")}</ul>
    <h2>Jam Operasional</h2><p>Senin–Jumat 08:00–16:00 WIB · Sabtu 08:00–12:00 WIB · Minggu tutup.</p></section>
    <aside class="detail-side-col"><section class="detail-card reservasi-card"><h2 class="reservasi-heading">Pilih Jadwal</h2>
    <p>Pilih tanggal terlebih dahulu untuk melihat slot yang tersedia.</p><label for="tanggal-detail">Tanggal Reservasi</label>
    <input id="tanggal-detail" type="date" min="${minTanggal}" value="${minTanggal}"><p id="tanggal-detail-error" class="form-error-msg" aria-live="polite"></p>
    <a id="lanjut-slot" class="btn-reservasi" href="#">Cek Ketersediaan Slot</a></section></aside></div></div>`;
  const input = root.querySelector("#tanggal-detail");
  const lanjut = root.querySelector("#lanjut-slot");
  const perbaruiTautan = () => {
    const tutup = !JAM_OPERASIONAL[hariUntuk(input.value)];
    root.querySelector("#tanggal-detail-error").textContent = tutup ? "Teras JTI tutup pada hari Minggu. Pilih hari lain." : "";
    lanjut.href = tutup ? "#" : `ketersediaan.html?tempat=${encodeURIComponent(tempat.id)}&tanggal=${input.value}`;
    lanjut.setAttribute("aria-disabled", String(tutup));
  };
  input.addEventListener("change", perbaruiTautan);
  lanjut.addEventListener("click", (event) => { if (lanjut.getAttribute("aria-disabled") === "true") event.preventDefault(); });
  perbaruiTautan();
}

async function tampilKetersediaan(root) {
  const tempat = await getTempatById(params.get("tempat"));
  if (!tempat) return tampilkanMasalah(root, "Pilih tempat dari katalog terlebih dahulu.");
  const minTanggal = tanggalWibHariIni();
  const awal = params.get("tanggal") >= minTanggal ? params.get("tanggal") : minTanggal;
  root.innerHTML = `<a class="kembali-link" href="detail-tempat.html?tempat=${encodeURIComponent(tempat.id)}">Kembali ke Detail Tempat</a>
    <section class="section-card"><div class="page-header"><div><h1 class="page-heading">Ketersediaan · ${aman(tempat.nama)}</h1><p class="page-subheading">Pilih satu slot kosong untuk melanjutkan.</p></div><span class="label ${tempat.dp > 0 ? "label-dp" : "label-gratis"}">${infoBiaya(tempat)}</span></div>
    <label for="tanggal-slot">Tanggal Reservasi</label><input id="tanggal-slot" type="date" min="${minTanggal}" value="${awal}">
    <p id="slot-pesan" class="form-error-msg" aria-live="polite"></p><div class="table-responsive"><table><caption>Slot tersedia</caption><thead><tr><th>Waktu</th><th>Status</th><th>Pilih</th></tr></thead><tbody id="slot-list"></tbody></table></div>
    <a id="lanjut-form" class="tombol" href="#" aria-disabled="true">Lanjut ke Formulir Reservasi</a></section>`;
  const input = root.querySelector("#tanggal-slot");
  const list = root.querySelector("#slot-list");
  const pesan = root.querySelector("#slot-pesan");
  const lanjut = root.querySelector("#lanjut-form");
  let slotDipilih = null;
  const render = async () => {
    const aturan = JAM_OPERASIONAL[hariUntuk(input.value)];
    slotDipilih = null; lanjut.href = "#"; lanjut.setAttribute("aria-disabled", "true");
    if (!aturan) { list.innerHTML = ""; pesan.textContent = "Teras JTI tutup pada hari Minggu. Pilih hari lain."; return; }
    pesan.textContent = "";
    const mulai = jamKeMenit(aturan.mulai); const selesai = jamKeMenit(aturan.selesai);
    const slots = [];
    for (let menit = mulai; menit < selesai; menit += 60) slots.push([formatJam(menit), formatJam(menit + 60)]);
    const hasil = await Promise.all(slots.map(async ([dari, sampai]) => ({ dari, sampai, bentrok: await cekBentrok(tempat.id, input.value, dari, sampai) })));
    list.innerHTML = hasil.map(({ dari, sampai, bentrok }) => `<tr${bentrok ? " class=\"table-light text-muted\"" : ""}><td>${dari}–${sampai} WIB</td><td><span class="label ${bentrok ? "label-selesai" : "label-gratis"}">${bentrok ? "Terisi" : "Tersedia"}</span></td><td>${bentrok ? "Tidak tersedia" : `<input type="radio" name="slot" value="${dari}|${sampai}" aria-label="Pilih slot ${dari} sampai ${sampai}">`}</td></tr>`).join("");
    list.querySelectorAll('input[name="slot"]').forEach((radio) => radio.addEventListener("change", () => {
      slotDipilih = radio.value.split("|");
      lanjut.href = `reservasi.html?tempat=${encodeURIComponent(tempat.id)}&tanggal=${input.value}&mulai=${slotDipilih[0]}&selesai=${slotDipilih[1]}`;
      lanjut.setAttribute("aria-disabled", "false");
    }));
  };
  input.addEventListener("change", () => { render().catch((error) => { pesan.textContent = error.message; }); });
  lanjut.addEventListener("click", (event) => { if (!slotDipilih) event.preventDefault(); });
  await render();
}

function pesanError(id, pesan) {
  const elemen = document.getElementById(`error-${id}`);
  if (elemen) elemen.textContent = pesan || "";
  const input = document.getElementById(id);
  if (input) input.setAttribute("aria-invalid", String(Boolean(pesan)));
}

async function tampilFormulir(root) {
  const tempat = await getTempatById(params.get("tempat"));
  const tanggal = params.get("tanggal"); const mulai = params.get("mulai"); const selesai = params.get("selesai");
  if (!tempat || !tanggal || !mulai || !selesai) return tampilkanMasalah(root, "Pilih tempat dan slot dari halaman ketersediaan terlebih dahulu.");
  if (tanggal < tanggalWibHariIni()) return tampilkanMasalah(root, `Jadwal yang dipilih (${tanggal}) sudah lampau. Silakan pilih jadwal baru dari halaman ketersediaan.`);
  root.innerHTML = `<a class="kembali-link" href="ketersediaan.html?tempat=${encodeURIComponent(tempat.id)}&tanggal=${tanggal}">Kembali ke Slot</a>
    <section class="dash-card dash-form"><h1>Formulir Reservasi</h1><p>Data hanya disimpan di perangkat browser ini.</p><div id="form-status" role="status" aria-live="polite"></div>
    <dl><dt>Tempat</dt><dd>${aman(tempat.nama)}</dd><dt>Jadwal</dt><dd>${tanggal} · ${mulai}–${selesai} WIB</dd><dt>Biaya</dt><dd>${infoBiaya(tempat)}</dd></dl>
    <form id="form-booking" novalidate><div><label for="nama">Nama Lengkap</label><input id="nama" maxlength="80" autocomplete="name"><p id="error-nama" class="form-error-msg"></p></div>
    <div><label for="kontak">Email atau Nomor WhatsApp</label><input id="kontak" maxlength="120" autocomplete="email" inputmode="email"><p id="error-kontak" class="form-error-msg"></p></div>
    <div><label for="jumlah">Jumlah Orang</label><input id="jumlah" type="number" min="1" max="${tempat.kapasitas}" inputmode="numeric"><p id="error-jumlah" class="form-error-msg"></p></div>
    <div><label for="agenda">Keperluan / Agenda</label><textarea id="agenda" maxlength="300" rows="4"></textarea><p id="error-agenda" class="form-error-msg"></p></div>
    <button class="dash-btn-full" type="submit">Simpan Reservasi</button></form></section>`;
  const form = root.querySelector("#form-booking"); let sedangMengirim = false;
  form.addEventListener("submit", async (event) => {
    event.preventDefault(); if (sedangMengirim) return;
    const nilai = Object.fromEntries(new FormData(form));
    const errors = {};
    if (!nilai.nama?.trim()) errors.nama = "Nama lengkap wajib diisi.";
    if (!nilai.kontak?.trim()) errors.kontak = "Email atau nomor WhatsApp wajib diisi.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nilai.kontak) && !/^\+?[0-9][0-9\s-]{7,14}$/.test(nilai.kontak)) errors.kontak = "Masukkan email atau nomor WhatsApp yang valid.";
    if (!nilai.jumlah || Number(nilai.jumlah) < 1 || Number(nilai.jumlah) > tempat.kapasitas) errors.jumlah = `Jumlah orang harus 1 sampai ${tempat.kapasitas}.`;
    if (!nilai.agenda?.trim()) errors.agenda = "Keperluan reservasi wajib diisi.";
    if (nilai.agenda?.length > 300) errors.agenda = "Keperluan maksimal 300 karakter.";
    ["nama", "kontak", "jumlah", "agenda"].forEach((id) => pesanError(id, errors[id]));
    if (Object.keys(errors).length) { root.querySelector("#form-status").innerHTML = '<p class="banner banner-gagal">Periksa kolom yang diberi pesan merah.</p>'; return; }
    sedangMengirim = true; const tombol = form.querySelector("button"); tombol.disabled = true; tombol.textContent = "Menyimpan...";
    try {
      if (await cekBentrok(tempat.id, tanggal, mulai, selesai)) throw new Error("Slot baru saja terisi. Silakan pilih jadwal lain.");
      const reservasi = await buatReservasi({ tempatId: tempat.id, tanggal, mulai, selesai, jumlahOrang: nilai.jumlah, agenda: nilai.agenda, pemesan: { nama: nilai.nama, kontak: nilai.kontak } });
      const tujuan = reservasi.status === STATUS_RESERVASI.MENUNGGU_PEMBAYARAN ? "pembayaran.html" : "hasil-reservasi.html";
      window.location.assign(`${tujuan}?kode=${encodeURIComponent(reservasi.kode)}`);
    } catch (error) {
      root.querySelector("#form-status").innerHTML = `<p class="banner banner-gagal">${aman(error.message)}</p>`;
      sedangMengirim = false; tombol.disabled = false; tombol.textContent = "Simpan Reservasi";
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const root = document.querySelector("[data-booking-page]");
  if (!root) return;
  const tampilan = { dashboard: tampilDashboard, detail: tampilDetail, ketersediaan: tampilKetersediaan, reservasi: tampilFormulir }[root.dataset.bookingPage];
  tampilan(root).catch((error) => tampilkanMasalah(root, error.message));
});
