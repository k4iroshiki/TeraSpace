/**
 * File: assets/js/booking-flow.js
 * Fungsi: Mengatur render halaman detail tempat serta alur formulir reservasi 3 langkah hingga membuat link WhatsApp kasir.
 * Terhubung dengan: detail-tempat.html, reservasi.html, storage.js, menu-flow.js, data/tempat.js.
 */

import {
  BATAS_DURASI_JAM,
  JAM_OPERASIONAL,
  NOMOR_WHATSAPP_KASIR,
} from "./data/tempat.js";
import { bacaKeranjangMenu, hitungRingkasanKeranjang } from "./menu-flow.js";
import { getTempat } from "./storage.js";

// Query string halaman (misal ?tempat=vip dari tombol Pilih di detail ruangan)
// dibaca sekali di awal lalu dipakai baik oleh mode detail maupun mode reservasi.
const params = new URLSearchParams(window.location.search);

/**
 * Mengamankan teks sebelum dimasukkan ke innerHTML agar karakter HTML tidak dieksekusi (mencegah XSS).
 * Input: teks (string/nilai apa saja).
 * Output: string aman dengan karakter &, <, >, " ter-escape.
 */
function aman(teks) {
  return String(teks).replace(
    /[&<>"]/g,
    (karakter) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[karakter],
  );
}

/**
 * Memformat angka menjadi format mata uang Rupiah tanpa desimal.
 * Input: nilai (number).
 * Output: string format Rupiah (contoh: "Rp 16.000").
 */
function rupiah(nilai) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(nilai);
}

/**
 * Mengambil tanggal hari ini sesuai zona waktu WIB (Asia/Jakarta) dalam format YYYY-MM-DD
 * agar batas minimal tanggal reservasi akurat di perangkat dengan timezone berbeda.
 * Input: tidak ada.
 * Output: string tanggal "YYYY-MM-DD".
 */
function tanggalWibHariIni() {
  const bagian = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const nilai = Object.fromEntries(
    bagian.map(({ type, value }) => [type, value]),
  );
  return `${nilai.year}-${nilai.month}-${nilai.day}`;
}

/**
 * Mengubah tanggal YYYY-MM-DD menjadi indeks hari JavaScript (0 Minggu - 6 Sabtu) di zona WIB.
 * Input: tanggal (string "YYYY-MM-DD").
 * Output: number (0 sampai 6).
 */
function hariUntuk(tanggal) {
  return new Date(`${tanggal}T00:00:00+07:00`).getDay();
}

// Mengubah format "HH:MM" menjadi total menit agar jam datang, durasi, dan jam
// tutup bisa dibandingkan sebagai angka biasa tanpa parsing string berulang.
function jamKeMenit(jam) {
  const [jamAngka, menit] = String(jam).split(":").map(Number);
  return jamAngka * 60 + menit;
}

// Mengubah total menit kembali ke format "HH:MM"; dipakai menampilkan jam selesai
// reservasi di ringkasan dan di pesan WhatsApp kasir.
function formatJam(menit) {
  return `${String(Math.floor(menit / 60)).padStart(2, "0")}:${String(menit % 60).padStart(2, "0")}`;
}

/**
 * Merender gambar tempat atau kotak placeholder jika tempat belum memiliki foto.
 * Input: tempat (object), className (string), altText (string opsional).
 * Output: string HTML elemen <img> atau <div> placeholder.
 */
// Ambil foto utama atau tampilkan placeholder jika belum ada foto
function renderFotoTempat(tempat, className, altText) {
  const src = tempat?.daftarFoto?.[0] || tempat?.foto;
  if (!src) {
    return `<div class="${aman(className)} tempat-placeholder" role="img" aria-label="Foto ${aman(tempat?.nama || "tempat")} belum tersedia">Foto belum tersedia</div>`;
  }
  const alt = altText || `Foto area ${tempat.nama} TeraSpace`;
  return `<img src="${aman(src)}" alt="${aman(alt)}" class="${aman(className)}" loading="lazy" width="640" height="400" />`;
}

/**
 * Menampilkan pesan error halaman secara aman dan tombol kembali ke beranda.
 * Input: root (HTMLElement), pesan (string).
 * Output: tidak mengembalikan nilai (mengubah isi root).
 */
function tampilkanMasalah(root, pesan) {
  root.innerHTML = `<section class="section-card"><h1>Halaman Tidak Dapat Ditampilkan</h1><p class="banner banner-gagal">${aman(pesan)}</p><a class="tombol" href="index.html">Kembali ke Beranda</a></section>`;
}

/**
 * Merender halaman detail tempat (foto, galeri, fasilitas, jam operasional, tombol pilih) berdasarkan query ?tempat=.
 * Input: root (HTMLElement target).
 * Output: Promise<void>.
 */
async function tampilDetail(root) {
  const daftarTempat = await getTempat();
  const idDiminta = params.get("tempat");
  const tempat = idDiminta
    ? daftarTempat.find((item) => item.id === idDiminta)
    : daftarTempat[0];
  if (!tempat)
    return tampilkanMasalah(root, "Tempat yang dipilih tidak ditemukan.");

  const daftarFoto = tempat.daftarFoto?.length
    ? tempat.daftarFoto
    : tempat.foto
      ? [tempat.foto]
      : [];
  const galeriHtml = daftarFoto.length
    ? `<div class="detail-gallery">${daftarFoto.map((foto, idx) => `<img src="${aman(foto)}" alt="Foto ${aman(tempat.nama)} ${idx + 1}" class="detail-gallery-img" loading="lazy" width="320" height="200" />`).join("")}</div>`
    : `<div class="tempat-placeholder" role="img" aria-label="Foto ${aman(tempat.nama)} belum tersedia">Foto belum tersedia</div>`;

  const badgeTarif =
    tempat.biaya > 0
      ? `${rupiah(tempat.biaya)} (DP ${rupiah(tempat.dp)})`
      : "Gratis";

  root.innerHTML = `<div class="detail-container"><a class="kembali-link" href="index.html">Kembali ke Beranda</a>
    <div class="detail-grid"><section class="detail-card">
    <div class="tempat-photo-box">${renderFotoTempat(tempat, "tempat-photo-img", `Foto utama ${tempat.nama} TeraSpace`)}</div>
    ${daftarFoto.length > 1 ? galeriHtml : ""}
    <div class="tempat-header"><h1 class="tempat-title">${aman(tempat.nama)}</h1><span class="dp-badge">${aman(badgeTarif)}</span></div>
    <p class="tempat-kapasitas">${aman(tempat.lokasi)} &middot; Kapasitas maksimal ${tempat.kapasitas} orang</p>
    <p>${aman(tempat.deskripsi || "")}</p>
    <h2>Fasilitas</h2><div class="fasilitas-list">${tempat.fasilitas.map((item) => `<span class="fasilitas-tag">${aman(item)}</span>`).join("")}</div>
    <h2>Jam Operasional</h2><p>Senin–Sabtu 08:00–17:00 WIB &middot; Minggu tutup &middot; Maks. ${BATAS_DURASI_JAM} jam per sesi.</p></section>
    <aside class="detail-side-col"><section class="detail-card reservasi-card"><h2 class="reservasi-heading">Reservasi Tempat</h2>
    <p>Lanjutkan untuk memilih tanggal, jam, dan mengisi data diri.</p>
    <a class="btn-reservasi" href="reservasi.html?tempat=${encodeURIComponent(tempat.id)}">Pilih ${aman(tempat.nama)}</a></section></aside></div></div>`;
}

/**
 * Menampilkan atau menghapus pesan error validasi di bawah input tertentu serta menandai aria-invalid.
 * Input: id (string id input), pesan (string pesan error atau kosong).
 * Output: tidak mengembalikan nilai.
 */
function pesanError(id, pesan) {
  const elemen = document.getElementById(`error-${id}`);
  if (elemen) elemen.textContent = pesan || "";
  const input = document.getElementById(id);
  if (input) input.setAttribute("aria-invalid", String(Boolean(pesan)));
}

/**
 * Menginisialisasi formulir reservasi 3 langkah: pilihan tempat, validasi tanggal/jam, validasi data diri, ringkasan menu, dan kirim ke WhatsApp.
 * Input: root (HTMLElement container [data-booking-page="reservasi"]).
 * Output: Promise<void>.
 */
async function tampilFormulir(root) {
  const daftarTempat = await getTempat();
  const daftarPilihan = root.querySelector("#daftar-pilihan-tempat");
  const inputTanggal = root.querySelector("#tanggal");
  const inputJam = root.querySelector("#jam");
  const inputDurasi = root.querySelector("#durasi");
  const statusEl = root.querySelector("#form-status");
  if (!daftarPilihan || !inputTanggal || !inputJam) return;

  // Batas "min" mencegah kalender browser menawarkan tanggal lampau; default diisi
  // hari ini (versi WIB) agar pengguna tidak perlu mengetik manual.
  const hariIni = tanggalWibHariIni();
  inputTanggal.min = hariIni;
  if (!inputTanggal.value || inputTanggal.value < hariIni)
    inputTanggal.value = hariIni;

  // Simpan state langkah saat ini dan pilihan pengguna
  let langkahAktif = 1;
  let tempatDipilih =
    daftarTempat.find((item) => item.id === params.get("tempat")) ||
    daftarTempat[0] ||
    null;

  // Render kartu pilihan tempat bergaya katalog 3:4 (Indoor, Outdoor, Ruang VIP)
  const renderKartuTempat = () => {
    daftarPilihan.innerHTML = daftarTempat
      .map((item) => {
        const terpilih = tempatDipilih?.id === item.id;
        const infoTarif =
          item.biaya > 0
            ? `${rupiah(item.biaya)} (DP ${rupiah(item.dp)})`
            : "Gratis";
        return `
        <label class="tempat-card${terpilih ? " is-selected" : ""}" data-tempat-id="${aman(item.id)}">
          <input
            type="radio"
            name="tempat"
            value="${aman(item.id)}"
            class="visually-hidden"
            ${terpilih ? "checked" : ""}
          />
          <div class="tempat-card-media">
            ${renderFotoTempat(item, "tempat-card-img")}
            <span class="tempat-card-check" aria-hidden="true">
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </span>
          </div>
          <div class="tempat-card-body">
            <h3 class="tempat-card-title">${aman(item.nama)}</h3>
            <p class="tempat-card-meta">${aman(infoTarif)} &middot; Maks. ${item.kapasitas} orang &middot; ${aman(item.fasilitas.join(", "))}</p>
            <span class="tempat-card-btn">${terpilih ? "Terpilih" : "Pilih"}</span>
          </div>
        </label>`;
      })
      .join("");
  };
  renderKartuTempat();

  const form = root.querySelector("#form-booking");
  const inputNama = root.querySelector("#nama");
  const inputHp = root.querySelector("#no_hp");
  const inputJumlah = root.querySelector("#jumlah");
  const inputCatatan = root.querySelector("#catatan");

  const normalisasiNomorHp = (nilai) =>
    String(nilai || "").replace(/[\s-]/g, "");
  // Keranjang dibaca sekali dari sessionStorage (diisi menu-flow.js saat di menu.html),
  // lalu dipakai untuk panel ringkasan dan isi pesan WhatsApp.
  const ringkasanMenu = hitungRingkasanKeranjang(bacaKeranjangMenu());

  const ringkasanMenu = hitungRingkasanKeranjang(bacaKeranjangMenu());

  /**
   * Memperbarui daftar pesanan menu opsional di panel ringkasan dari keranjang sessionStorage.
   * Input: tidak ada (membaca ringkasanMenu).
   * Output: tidak mengembalikan nilai.
   */
  const perbaruiRingkasanMenu = () => {
    const menuListEl = root.querySelector("#ringkasan-menu-list");
    const menuTotalEl = root.querySelector("#ringkasan-menu-total");
    if (menuListEl) {
      menuListEl.innerHTML = ringkasanMenu.rincian.length
        ? ringkasanMenu.rincian
            .map(
              (m) =>
                `<li>${aman(m.nama)} &times; ${m.qty} (${m.harga !== null ? aman(rupiah(m.harga * m.qty)) : "Tanya kasir"})</li>`,
            )
            .join("")
        : "<li>Belum ada menu dipilih (opsional).</li>";
    }
    if (menuTotalEl) {
      menuTotalEl.textContent = ringkasanMenu.rincian.length
        ? `${rupiah(ringkasanMenu.perkiraanTotal)}${ringkasanMenu.adaHargaBelumPasti ? "+" : ""}`
        : "-";
    }
  };

  /**
   * Memperbarui panel ringkasan kanan (tempat, kapasitas, tanggal, jam, jumlah orang, badge langkah) secara real-time.
   * Input: tidak ada.
   * Output: tidak mengembalikan nilai.
   */
  // Format singkat tarif untuk panel ringkasan: tempat gratis cukup ditulis
  // "Gratis", tempat berbayar ditampilkan harga sesi beserta DP-nya.
  const formatTarifRingkas = (tempat) => {
    if (!tempat) return "-";
    return tempat.biaya > 0
      ? `${rupiah(tempat.biaya)}/sesi (DP ${rupiah(tempat.dp)})`
      : "Gratis";
  };

  const perbaruiRingkasan = () => {
    const rTempat = root.querySelector("#ringkasan-tempat");
    const rTarif = root.querySelector("#ringkasan-tarif");
    const rKapasitas = root.querySelector("#ringkasan-kapasitas");
    const rTanggal = root.querySelector("#ringkasan-tanggal");
    const rJam = root.querySelector("#ringkasan-jam");
    const rDurasi = root.querySelector("#ringkasan-durasi");
    const rJumlah = root.querySelector("#ringkasan-jumlah");
    const rBadge = root.querySelector("#ringkasan-badge");
    if (rTempat)
      rTempat.textContent = tempatDipilih
        ? tempatDipilih.nama
        : "Belum dipilih";
    if (rTarif) rTarif.textContent = formatTarifRingkas(tempatDipilih);
    if (rKapasitas)
      rKapasitas.textContent = tempatDipilih
        ? `${tempatDipilih.kapasitas} orang`
        : "-";
    if (rTanggal) rTanggal.textContent = inputTanggal.value || "-";
    if (rJam) rJam.textContent = inputJam.value ? `${inputJam.value} WIB` : "-";
    if (rDurasi)
      rDurasi.textContent = inputDurasi?.value
        ? `${inputDurasi.value} jam`
        : "-";
    if (rJumlah)
      rJumlah.textContent = inputJumlah?.value
        ? `${inputJumlah.value} orang`
        : "-";
    if (rBadge) rBadge.textContent = `Langkah ${langkahAktif}/3`;
    if (inputJumlah && tempatDipilih)
      inputJumlah.max = String(tempatDipilih.kapasitas);
  };

  /**
   * Berpindah antar langkah formulir (1: Tempat, 2: Tanggal, 3: Data Diri) dan menyinkronkan stepper.
   * Input: langkahBaru (number 1 | 2 | 3).
   * Output: tidak mengembalikan nilai.
   */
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

  /**
   * Memvalidasi tanggal (tidak boleh lampau dan bukan hari Minggu) serta jam kedatangan (sesuai JAM_OPERASIONAL).
   * Input: tidak ada (membaca nilai inputTanggal & inputJam).
   * Output: boolean (true jika valid).
   */
  const validasiTanggalDanJam = () => {
    const tanggal = inputTanggal.value;
    const jam = inputJam.value;
    const durasi = Number(inputDurasi?.value || 2);
    let pesanTanggal = "";
    let pesanJam = "";
    let pesanDurasi = "";

    if (!tanggal) {
      pesanTanggal = "Tanggal reservasi wajib dipilih.";
    } else if (tanggal < tanggalWibHariIni()) {
      pesanTanggal = `Tanggal tidak boleh lampau. Pilih mulai ${tanggalWibHariIni()}.`;
    } else {
      // JAM_OPERASIONAL hanya mendefinisikan Senin-Sabtu, jadi hari Minggu tidak punya
      // aturan dan otomatis ditolak (TeraSpace tutup setiap Minggu).
      const aturan = JAM_OPERASIONAL[hariUntuk(tanggal)];
      if (!aturan) {
        pesanTanggal = "TeraSpace tutup pada hari Minggu. Pilih hari lain.";
      } else if (!jam) {
        pesanJam = "Jam kedatangan wajib diisi.";
      } else if (jam < aturan.mulai || jam >= aturan.selesai) {
        pesanJam = `Jam datang harus antara ${aturan.mulai}–${aturan.selesai} WIB.`;
      } else if (
        !Number.isInteger(durasi) ||
        durasi < 1 ||
        durasi > BATAS_DURASI_JAM
      ) {
        pesanDurasi = `Durasi maksimal ${BATAS_DURASI_JAM} jam per sesi.`;
      } else if (jamKeMenit(jam) + durasi * 60 > jamKeMenit(aturan.selesai)) {
        pesanDurasi = `Jam selesai melewati tutup (${aturan.selesai} WIB). Kurangi durasi atau majukan jam datang.`;
      }
    }

    pesanError("tanggal", pesanTanggal);
    pesanError("jam", pesanJam);
    pesanError("durasi", pesanDurasi);
    return !pesanTanggal && !pesanJam && !pesanDurasi;
  };

  /**
   * Memvalidasi nama (maks 80 karakter), nomor HP Indonesia, jumlah orang (1..kapasitas tempat), dan catatan (maks 300 karakter).
   * Input: tidak ada (membaca input data diri).
   * Output: boolean (true jika semua field valid).
   */
  const validasiDataDiri = () => {
    const nama = inputNama?.value.trim() || "";
    const noHp = normalisasiNomorHp(inputHp?.value);
    const jumlah = Number(inputJumlah?.value);
    const catatan = inputCatatan?.value.trim() || "";
    const maks = tempatDipilih?.kapasitas || 1;
    const errors = {};

    if (!nama) errors.nama = "Nama lengkap wajib diisi.";
    else if (nama.length > 80)
      errors.nama = "Nama lengkap maksimal 80 karakter.";

    if (!noHp) errors.no_hp = "Nomor HP / WhatsApp wajib diisi.";
    // Pola nomor HP Indonesia: harus diawali 08, +62, atau 62 lalu 8 (provider)
    // dan 8-12 digit berikutnya, jadi nomor luar format tidak bisa dikirim ke kasir.
    else if (!/^(?:\+62|62|0)8[1-9][0-9]{7,11}$/.test(noHp)) {
      errors.no_hp =
        "Format nomor HP tidak valid (contoh: 081234567890 atau +6281234567890).";
    }

    if (
      !inputJumlah?.value ||
      !Number.isInteger(jumlah) ||
      jumlah < 1 ||
      jumlah > maks
    ) {
      errors.jumlah = `Jumlah orang wajib diisi antara 1 sampai ${maks} orang.`;
    }

    if (catatan.length > 300) errors.catatan = "Catatan maksimal 300 karakter.";

    ["nama", "no_hp", "jumlah", "catatan"].forEach((id) =>
      pesanError(id, errors[id]),
    );
    return Object.keys(errors).length === 0;
  };

  // Memasang listener pada radio tiap kartu tempat: begitu pengguna memilih area,
  // pilihan tersimpan diperbarui lalu otomatis lanjut ke langkah jadwal.
  const sinkronKartuTempat = () => {
    daftarPilihan.querySelectorAll('input[name="tempat"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        tempatDipilih =
          daftarTempat.find((item) => item.id === radio.value) || null;
        daftarPilihan.querySelectorAll(".tempat-card").forEach((card) => {
          const aktif = card.dataset.tempatId === radio.value;
          card.classList.toggle("is-selected", aktif);
          const btn = card.querySelector(".tempat-card-btn");
          if (btn) btn.textContent = aktif ? "Terpilih" : "Pilih";
        });
        pesanError("tempat", "");
        pindahLangkah(2);
      });
    });
  };
  sinkronKartuTempat();

  inputTanggal.addEventListener("change", () => {
    if (validasiTanggalDanJam()) pindahLangkah(3);
    else perbaruiRingkasan();
  });
  inputJam.addEventListener("change", () => {
    if (validasiTanggalDanJam()) pindahLangkah(3);
    else perbaruiRingkasan();
  });
  inputDurasi?.addEventListener("change", () => {
    validasiTanggalDanJam();
    perbaruiRingkasan();
  });

  // Tombol Lanjut & Reset pada sidebar katalog reservasi
  root.querySelector("#btn-sidebar-lanjut")?.addEventListener("click", () => {
    if (!tempatDipilih) {
      pesanError("tempat", "Pilih salah satu tempat terlebih dahulu.");
      return;
    }
    if (!validasiTanggalDanJam()) return;
    pindahLangkah(3);
    inputNama?.scrollIntoView({ behavior: "smooth", block: "center" });
    inputNama?.focus({ preventScroll: true });
  });

  root.querySelector("#btn-sidebar-reset")?.addEventListener("click", () => {
    form?.reset();
    tempatDipilih = daftarTempat[0] || null;
    inputTanggal.value = hariIni;
    inputJam.value = "10:00";
    [
      "tempat",
      "tanggal",
      "jam",
      "durasi",
      "nama",
      "no_hp",
      "jumlah",
      "catatan",
    ].forEach((id) => pesanError(id, ""));
    renderKartuTempat();
    sinkronKartuTempat();
    pindahLangkah(1);
  });

  root.querySelector("#btn-ke-step-2")?.addEventListener("click", () => {
    if (!tempatDipilih) {
      pesanError("tempat", "Pilih salah satu tempat terlebih dahulu.");
      return;
    }
    pindahLangkah(2);
  });

  root
    .querySelector("#btn-kembali-step-1")
    ?.addEventListener("click", () => pindahLangkah(1));
  root.querySelector("#btn-ke-step-3")?.addEventListener("click", () => {
    if (!validasiTanggalDanJam()) return;
    pindahLangkah(3);
  });
  root
    .querySelector("#btn-kembali-step-2")
    ?.addEventListener("click", () => pindahLangkah(2));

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
        statusEl.innerHTML =
          '<p class="banner banner-gagal">Periksa kembali kolom yang bertanda merah.</p>';
      }
      return;
    }
    // Susun pesan terstruktur (tempat, jadwal, pemesan, dan menu opsional) lalu buka WhatsApp kasir dengan teks ter-encode
    const catatanTeks = inputCatatan?.value.trim() || "-";
    const barisMenu = ringkasanMenu.rincian.length
      ? [
          "- Pesanan Menu (Opsional):",
          ...ringkasanMenu.rincian.map(
            (m) =>
              `  * ${m.nama} x${m.qty} (${m.harga !== null ? rupiah(m.harga * m.qty) : "Tanya kasir"})`,
          ),
          `- Perkiraan Total Menu: ${rupiah(ringkasanMenu.perkiraanTotal)}${ringkasanMenu.adaHargaBelumPasti ? " (+ menu tanya kasir)" : ""}`,
        ]
      : ["- Pesanan Menu: Tidak ada (hanya reservasi tempat)"];

    const durasi = Number(inputDurasi?.value || 2);
    const jamSelesai = formatJam(jamKeMenit(inputJam.value) + durasi * 60);

    const pesanWa = [
      "Halo kak, saya ingin reservasi tempat:",
      `- Tempat: ${tempatDipilih.nama}`,
      `- Tarif: ${formatTarifRingkas(tempatDipilih)}`,
      `- Tanggal: ${inputTanggal.value}`,
      `- Jam: ${inputJam.value}–${jamSelesai} WIB (${durasi} jam)`,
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

// Titik masuk modul: berjalan setelah DOM siap, lalu memilih mode render (detail
// ruangan atau formulir reservasi) dari atribut data-booking-page pada HTML.
document.addEventListener("DOMContentLoaded", () => {
  const root = document.querySelector("[data-booking-page]");
  if (!root) return;
  const tampilan = { detail: tampilDetail, reservasi: tampilFormulir }[
    root.dataset.bookingPage
  ];
  if (tampilan)
    tampilan(root).catch((error) => tampilkanMasalah(root, error.message));
});
