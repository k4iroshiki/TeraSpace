/**
 * Fungsi file: menghubungkan katalog, detail, slot, dan formulir reservasi.
 * Dipakai oleh: dashboard.html, detail-tempat.html, ketersediaan.html, reservasi.html.
 * Jika dihapus: halaman kembali menjadi tampilan statis dan tidak dapat membuat reservasi baru.
 */

import { JAM_OPERASIONAL, NOMOR_WHATSAPP_KASIR, STATUS_RESERVASI } from "./data/tempat.js";
import { bacaKeranjangMenu, hitungRingkasanKeranjang } from "./menu-flow.js";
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

// Ambil foto utama atau tampilkan placeholder jika belum ada foto
function renderFotoTempat(tempat, className, altText) {
  const src = tempat?.daftarFoto?.[0] || tempat?.foto;
  if (!src) {
    return `<div class="${aman(className)} tempat-placeholder" role="img" aria-label="Foto ${aman(tempat?.nama || "tempat")} belum tersedia">Foto belum tersedia</div>`;
  }
  const alt = altText || `Foto area ${tempat.nama} Teras JTI`;
  return `<img src="${aman(src)}" alt="${aman(alt)}" class="${aman(className)}" loading="lazy" width="640" height="400" />`;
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
  const daftarTempat = await getTempat();
  const idDiminta = params.get("tempat");
  const tempat = idDiminta
    ? daftarTempat.find((item) => item.id === idDiminta)
    : daftarTempat[0];
  if (!tempat) return tampilkanMasalah(root, "Tempat yang dipilih tidak ditemukan.");

  const daftarFoto = tempat.daftarFoto?.length ? tempat.daftarFoto : (tempat.foto ? [tempat.foto] : []);
  const galeriHtml = daftarFoto.length
    ? `<div class="detail-gallery">${daftarFoto.map((foto, idx) => `<img src="${aman(foto)}" alt="Foto ${aman(tempat.nama)} ${idx + 1}" class="detail-gallery-img" loading="lazy" width="320" height="200" />`).join("")}</div>`
    : `<div class="tempat-placeholder" role="img" aria-label="Foto ${aman(tempat.nama)} belum tersedia">Foto belum tersedia</div>`;

  root.innerHTML = `<div class="detail-container"><a class="kembali-link" href="index.html">Kembali ke Beranda</a>
    <div class="detail-grid"><section class="detail-card">
    <div class="tempat-photo-box">${renderFotoTempat(tempat, "tempat-photo-img", `Foto utama ${tempat.nama} Teras JTI`)}</div>
    ${daftarFoto.length > 1 ? galeriHtml : ""}
    <div class="tempat-header"><h1 class="tempat-title">${aman(tempat.nama)}</h1><span class="dp-badge">Maks. ${tempat.kapasitas} orang</span></div>
    <p class="tempat-kapasitas">${aman(tempat.lokasi)} &middot; Kapasitas maksimal ${tempat.kapasitas} orang</p>
    <p>${aman(tempat.deskripsi || "")}</p>
    <h2>Fasilitas</h2><div class="fasilitas-list">${tempat.fasilitas.map((item) => `<span class="fasilitas-tag">${aman(item)}</span>`).join("")}</div>
    <h2>Jam Operasional</h2><p>Senin–Jumat 08:00–16:00 WIB &middot; Sabtu 08:00–12:00 WIB &middot; Minggu tutup.</p></section>
    <aside class="detail-side-col"><section class="detail-card reservasi-card"><h2 class="reservasi-heading">Reservasi Tempat</h2>
    <p>Lanjutkan untuk memilih tanggal, jam, dan mengisi data diri.</p>
    <a class="btn-reservasi" href="reservasi.html?tempat=${encodeURIComponent(tempat.id)}">Pilih ${aman(tempat.nama)}</a></section></aside></div></div>`;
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
  const daftarTempat = await getTempat();
  const daftarPilihan = root.querySelector("#daftar-pilihan-tempat");
  const inputTanggal = root.querySelector("#tanggal");
  const inputJam = root.querySelector("#jam");
  const statusEl = root.querySelector("#form-status");
  if (!daftarPilihan || !inputTanggal || !inputJam) return;

  const hariIni = tanggalWibHariIni();
  inputTanggal.min = hariIni;
  if (!inputTanggal.value || inputTanggal.value < hariIni) inputTanggal.value = hariIni;

  // Simpan state langkah saat ini dan pilihan pengguna
  let langkahAktif = 1;
  let tempatDipilih = daftarTempat.find((item) => item.id === params.get("tempat")) || daftarTempat[0] || null;

  // Render kartu pilihan tempat (Indoor, Outdoor, Ruang VIP)
  daftarPilihan.innerHTML = daftarTempat.map((item) => `
    <label class="tempat-card${tempatDipilih?.id === item.id ? " is-selected" : ""}" data-tempat-id="${aman(item.id)}">
      <input
        type="radio"
        name="tempat"
        value="${aman(item.id)}"
        class="visually-hidden"
        ${tempatDipilih?.id === item.id ? "checked" : ""}
      />
      ${renderFotoTempat(item, "tempat-card-img")}
      <div class="tempat-card-body">
        <div class="tempat-card-head">
          <h3>${aman(item.nama)}</h3>
          <span class="label label-gratis">Maks. ${item.kapasitas} orang</span>
        </div>
        <p class="tempat-card-meta">${aman(item.deskripsi || item.lokasi)}</p>
        <p class="tempat-card-meta">${aman(item.fasilitas.join(" · "))}</p>
      </div>
    </label>
  `).join("");

  const form = root.querySelector("#form-booking");
  const inputNama = root.querySelector("#nama");
  const inputHp = root.querySelector("#no_hp");
  const inputJumlah = root.querySelector("#jumlah");
  const inputCatatan = root.querySelector("#catatan");

  const normalisasiNomorHp = (nilai) => String(nilai || "").replace(/[\s-]/g, "");
  const ringkasanMenu = hitungRingkasanKeranjang(bacaKeranjangMenu());

  const perbaruiRingkasanMenu = () => {
    const menuListEl = root.querySelector("#ringkasan-menu-list");
    const menuTotalEl = root.querySelector("#ringkasan-menu-total");
    if (menuListEl) {
      menuListEl.innerHTML = ringkasanMenu.rincian.length
        ? ringkasanMenu.rincian
            .map((m) => `<li>${aman(m.nama)} &times; ${m.qty} (${m.harga !== null ? aman(rupiah(m.harga * m.qty)) : "Tanya kasir"})</li>`)
            .join("")
        : "<li>Belum ada menu dipilih (opsional).</li>";
    }
    if (menuTotalEl) {
      menuTotalEl.textContent = ringkasanMenu.rincian.length
        ? `${rupiah(ringkasanMenu.perkiraanTotal)}${ringkasanMenu.adaHargaBelumPasti ? "+" : ""}`
        : "-";
    }
  };

  const perbaruiRingkasan = () => {
    const rTempat = root.querySelector("#ringkasan-tempat");
    const rKapasitas = root.querySelector("#ringkasan-kapasitas");
    const rTanggal = root.querySelector("#ringkasan-tanggal");
    const rJam = root.querySelector("#ringkasan-jam");
    const rJumlah = root.querySelector("#ringkasan-jumlah");
    const rBadge = root.querySelector("#ringkasan-badge");
    if (rTempat) rTempat.textContent = tempatDipilih ? tempatDipilih.nama : "Belum dipilih";
    if (rKapasitas) rKapasitas.textContent = tempatDipilih ? `${tempatDipilih.kapasitas} orang` : "-";
    if (rTanggal) rTanggal.textContent = inputTanggal.value || "-";
    if (rJam) rJam.textContent = inputJam.value ? `${inputJam.value} WIB` : "-";
    if (rJumlah) rJumlah.textContent = inputJumlah?.value ? `${inputJumlah.value} orang` : "-";
    if (rBadge) rBadge.textContent = `Langkah ${langkahAktif}/3`;
    if (inputJumlah && tempatDipilih) inputJumlah.max = String(tempatDipilih.kapasitas);
  };

  const pindahLangkah = (langkahBaru) => {
    langkahAktif = langkahBaru;
    root.querySelectorAll("[data-step-panel]").forEach((panel) => {
      panel.hidden = Number(panel.dataset.stepPanel) !== langkahAktif;
    });
    // Sinkronkan indikator langkah di dalam halaman maupun navbar (jika tersedia)
    document.querySelectorAll("[data-step-indicator]").forEach((indikator) => {
      const urutan = Number(indikator.dataset.stepIndicator);
      indikator.classList.toggle("is-active", urutan === langkahAktif);
      indikator.classList.toggle("is-done", urutan < langkahAktif);
    });
    if (statusEl) statusEl.innerHTML = "";
    perbaruiRingkasan();
  };

  const validasiTanggalDanJam = () => {
    const tanggal = inputTanggal.value;
    const jam = inputJam.value;
    let pesanTanggal = "";
    let pesanJam = "";

    if (!tanggal) {
      pesanTanggal = "Tanggal reservasi wajib dipilih.";
    } else if (tanggal < tanggalWibHariIni()) {
      pesanTanggal = `Tanggal tidak boleh lampau. Pilih mulai ${tanggalWibHariIni()}.`;
    } else {
      const aturan = JAM_OPERASIONAL[hariUntuk(tanggal)];
      if (!aturan) {
        pesanTanggal = "Teras JTI tutup pada hari Minggu. Pilih hari lain.";
      } else if (!jam) {
        pesanJam = "Jam kedatangan wajib diisi.";
      } else if (jam < aturan.mulai || jam > aturan.selesai) {
        pesanJam = `Jam harus di antara ${aturan.mulai}–${aturan.selesai} WIB.`;
      }
    }

    pesanError("tanggal", pesanTanggal);
    pesanError("jam", pesanJam);
    return !pesanTanggal && !pesanJam;
  };

  const validasiDataDiri = () => {
    const nama = inputNama?.value.trim() || "";
    const noHp = normalisasiNomorHp(inputHp?.value);
    const jumlah = Number(inputJumlah?.value);
    const catatan = inputCatatan?.value.trim() || "";
    const maks = tempatDipilih?.kapasitas || 1;
    const errors = {};

    if (!nama) errors.nama = "Nama lengkap wajib diisi.";
    else if (nama.length > 80) errors.nama = "Nama lengkap maksimal 80 karakter.";

    if (!noHp) errors.no_hp = "Nomor HP / WhatsApp wajib diisi.";
    else if (!/^(?:\+62|62|0)8[1-9][0-9]{7,11}$/.test(noHp)) {
      errors.no_hp = "Format nomor HP tidak valid (contoh: 081234567890 atau +6281234567890).";
    }

    if (!inputJumlah?.value || !Number.isInteger(jumlah) || jumlah < 1 || jumlah > maks) {
      errors.jumlah = `Jumlah orang wajib diisi antara 1 sampai ${maks} orang.`;
    }

    if (catatan.length > 300) errors.catatan = "Catatan maksimal 300 karakter.";

    ["nama", "no_hp", "jumlah", "catatan"].forEach((id) => pesanError(id, errors[id]));
    return Object.keys(errors).length === 0;
  };

  daftarPilihan.querySelectorAll('input[name="tempat"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      tempatDipilih = daftarTempat.find((item) => item.id === radio.value) || null;
      daftarPilihan.querySelectorAll(".tempat-card").forEach((card) => {
        card.classList.toggle("is-selected", card.dataset.tempatId === radio.value);
      });
      pesanError("tempat", "");
      perbaruiRingkasan();
    });
  });

  inputTanggal.addEventListener("change", () => {
    validasiTanggalDanJam();
    perbaruiRingkasan();
  });
  inputJam.addEventListener("change", () => {
    validasiTanggalDanJam();
    perbaruiRingkasan();
  });

  root.querySelector("#btn-ke-step-2")?.addEventListener("click", () => {
    if (!tempatDipilih) {
      pesanError("tempat", "Pilih salah satu tempat terlebih dahulu.");
      return;
    }
    pindahLangkah(2);
  });

  root.querySelector("#btn-kembali-step-1")?.addEventListener("click", () => pindahLangkah(1));
  root.querySelector("#btn-ke-step-3")?.addEventListener("click", () => {
    if (!validasiTanggalDanJam()) return;
    pindahLangkah(3);
  });
  root.querySelector("#btn-kembali-step-2")?.addEventListener("click", () => pindahLangkah(2));

  inputJumlah?.addEventListener("input", perbaruiRingkasan);
  [inputNama, inputHp, inputJumlah, inputCatatan].forEach((el) => {
    el?.addEventListener("blur", () => validasiDataDiri());
  });

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!tempatDipilih) {
      perbaruiRingkasanMenu();
  pindahLangkah(1);
      pesanError("tempat", "Pilih salah satu tempat terlebih dahulu.");
      return;
    }
    if (!validasiTanggalDanJam()) {
      pindahLangkah(2);
      return;
    }
    if (!validasiDataDiri()) {
      if (statusEl) {
        statusEl.innerHTML = '<p class="banner banner-gagal">Periksa kembali kolom yang bertanda merah.</p>';
      }
      return;
    }
    // Susun pesan terstruktur lalu arahkan ke WhatsApp kasir
    const catatanTeks = inputCatatan?.value.trim() || "-";
    const barisMenu = ringkasanMenu.rincian.length
      ? [
          "- Pesanan Menu (Opsional):",
          ...ringkasanMenu.rincian.map(
            (m) => `  * ${m.nama} x${m.qty} (${m.harga !== null ? rupiah(m.harga * m.qty) : "Tanya kasir"})`
          ),
          `- Perkiraan Total Menu: ${rupiah(ringkasanMenu.perkiraanTotal)}${ringkasanMenu.adaHargaBelumPasti ? " (+ menu tanya kasir)" : ""}`,
        ]
      : ["- Pesanan Menu: Tidak ada (hanya reservasi tempat)"];

    const pesanWa = [
      "Halo Kasir Teras JTI, saya ingin reservasi tempat:",
      `- Tempat: ${tempatDipilih.nama}`,
      `- Tanggal: ${inputTanggal.value}`,
      `- Jam: ${inputJam.value} WIB`,
      `- Nama: ${inputNama.value.trim()}`,
      `- No. HP: ${normalisasiNomorHp(inputHp.value)}`,
      `- Jumlah Orang: ${inputJumlah.value} orang`,
      `- Catatan: ${catatanTeks}`,
      ...barisMenu,
    ].join("\n");

    const urlWa = `https://wa.me/${NOMOR_WHATSAPP_KASIR}?text=${encodeURIComponent(pesanWa)}`;
    window.open(urlWa, "_blank", "noopener,noreferrer");

    if (statusEl) {
      statusEl.innerHTML = `<p class="banner banner-sukses">WhatsApp dibuka. Silakan tekan tombol <strong>Kirim</strong> di WhatsApp dan tunggu konfirmasi kasir. <a href="${aman(urlWa)}" target="_blank" rel="noopener noreferrer">Buka ulang WhatsApp</a> jika tab tidak terbuka otomatis.</p>`;
    }
  });

  perbaruiRingkasanMenu();
  pindahLangkah(1);
}

document.addEventListener("DOMContentLoaded", () => {
  const root = document.querySelector("[data-booking-page]");
  if (!root) return;
  const tampilan = { dashboard: tampilDashboard, detail: tampilDetail, ketersediaan: tampilKetersediaan, reservasi: tampilFormulir }[root.dataset.bookingPage];
  tampilan(root).catch((error) => tampilkanMasalah(root, error.message));
});
