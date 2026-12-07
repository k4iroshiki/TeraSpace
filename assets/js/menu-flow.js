/**
 * File: assets/js/menu-flow.js
 * Fungsi: Mengatur katalog menu (menu andalan, filter kategori, pencarian, modal detail) dan keranjang opsional di sessionStorage.
 * Terhubung dengan: menu.html, data/menu.js, dan booking-flow.js (mengimpor bacaKeranjangMenu & hitungRingkasanKeranjang).
 */

import { KATEGORI_MENU, MENU } from "./data/menu.js";

// Kunci tunggal keranjang menu. Dipakai sessionStorage (bukan localStorage) karena
// pesanan menu hanya relevan selama satu sesi pemesanan: saat tab ditutup, keranjang
// otomatis terreset dan tidak menyisakan data basi di perangkat pengunjung.
export const KUNCI_KERANJANG_MENU = "teras_jti_menu_cart";

// 3 minuman untuk panel Menu Populer dan 3 item untuk section Rekomendasi
const ID_MENU_POPULER = ["brown-sugar-latte", "americano", "caramel-latte"];
const ID_MENU_ANDALAN = ["nasi-katsu", "brownies-cheesecake", "garlic-bread"];

/**
 * Mengamankan teks sebelum dimasukkan ke innerHTML untuk mencegah XSS.
 * Input: teks (string).
 * Output: string aman.
 */
function aman(teks) {
  return String(teks).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
}

/**
 * Memformat harga menu ke Rupiah; jika harga null/undefined ditampilkan "Tanya kasir".
 * Input: harga (number | null | undefined).
 * Output: string harga terformat.
 */
function formatRupiah(harga) {
  if (harga === null || harga === undefined) return "Tanya kasir";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(harga);
}

/**
 * Membaca keranjang menu dari sessionStorage secara aman (mengembalikan objek kosong jika rusak/kosong).
 * Input: tidak ada.
 * Output: object peta { [idMenu]: jumlah }.
 */
export function bacaKeranjangMenu() {
  try {
    const mentah = window.sessionStorage.getItem(KUNCI_KERANJANG_MENU);
    if (!mentah) return {};
    const data = JSON.parse(mentah);
    return data && typeof data === "object" && !Array.isArray(data) ? data : {};
  } catch {
    return {};
  }
}

/**
 * Menyimpan objek keranjang menu ke sessionStorage agar tetap terbaca saat pengguna pindah ke reservasi.html.
 * Input: keranjang (object).
 * Output: tidak mengembalikan nilai.
 */
function simpanKeranjangMenu(keranjang) {
  try {
    window.sessionStorage.setItem(KUNCI_KERANJANG_MENU, JSON.stringify(keranjang));
  } catch (error) {
    console.warn("Gagal menyimpan keranjang menu ke sessionStorage:", error);
  }
}

/**
 * Menghitung jumlah total item, perkiraan total harga, dan daftar rincian menu dari objek keranjang.
 * Input: keranjang (object { [idMenu]: jumlah }).
 * Output: object { jumlahItem, perkiraanTotal, adaHargaBelumPasti, rincian }.
 */
export function hitungRingkasanKeranjang(keranjang) {
  let jumlahItem = 0;
  let perkiraanTotal = 0;
  let adaHargaBelumPasti = false;
  const rincian = [];

  for (const [id, qty] of Object.entries(keranjang)) {
    const jumlah = Number(qty);
    if (!Number.isInteger(jumlah) || jumlah <= 0) continue;
    const item = MENU.find((m) => m.id === id);
    if (!item) continue;
    jumlahItem += jumlah;
    if (typeof item.harga === "number") {
      perkiraanTotal += item.harga * jumlah;
    } else {
      adaHargaBelumPasti = true;
    }
    rincian.push({ ...item, qty: jumlah });
  }
  return { jumlahItem, perkiraanTotal, adaHargaBelumPasti, rincian };
}

/**
 * Menyusun markup HTML satu kartu menu horizontal (foto membulat di kiri, info di kanan, kontrol +/- di pojok kanan bawah).
 * Input: item (object menu), qty (number).
 * Output: string HTML <article class="menu-hcard">.
 */
function buatKartuMenu(item, qty) {
  const statusTeks = item.tersedia ? `${item.kategori} · Tersedia` : `${item.kategori} · Habis`;
  return `
    <article class="menu-hcard" data-menu-id="${aman(item.id)}">
      <button
        type="button"
        class="menu-hcard-media"
        data-action="detail"
        data-id="${aman(item.id)}"
        aria-label="Lihat detail ${aman(item.nama)}"
      >
        <img
          src="${aman(item.gambar)}"
          alt="Foto menu ${aman(item.nama)} Teras JTI"
          class="menu-hcard-img"
          loading="lazy"
          width="112"
          height="112"
        />
      </button>
      <div class="menu-hcard-body">
        <div class="menu-hcard-info">
          <h3 class="menu-hcard-title">
            <button type="button" class="menu-hcard-title-btn" data-action="detail" data-id="${aman(item.id)}">
              ${aman(item.nama)}
            </button>
          </h3>
          <p class="menu-hcard-desc">${aman(statusTeks)}</p>
        </div>
        <div class="menu-hcard-foot">
          <p class="menu-hcard-price">${aman(formatRupiah(item.harga))}</p>
          <div class="menu-qty-control" aria-label="Jumlah ${aman(item.nama)}">
            ${qty > 0 ? `
              <button type="button" class="menu-qty-btn" data-action="kurang" data-id="${aman(item.id)}" aria-label="Kurangi ${aman(item.nama)}">-</button>
              <span class="menu-qty-val">${qty}</span>
            ` : ""}
            <button type="button" class="menu-qty-btn menu-qty-btn-add" data-action="tambah" data-id="${aman(item.id)}" aria-label="Tambah ${aman(item.nama)}">+</button>
          </div>
        </div>
      </div>
    </article>`;
}

/**
 * Menyusun markup item minuman untuk panel Menu Populer.
 * Input: item (object menu).
 * Output: string HTML <article class="menu-populer-item">.
 */
function buatItemPopuler(item) {
  return `
    <article class="menu-populer-item">
      <img
        src="${aman(item.gambar)}"
        alt="Foto minuman ${aman(item.nama)} Teras JTI"
        class="menu-populer-img"
        loading="lazy"
        width="84"
        height="84"
      />
      <h3 class="menu-populer-name">${aman(item.nama)}</h3>
      <p class="menu-populer-meta">${aman(item.kategori)} &middot; Tersedia</p>
      <p class="menu-populer-price">${aman(formatRupiah(item.harga))}</p>
    </article>`;
}

// Titik masuk halaman menu.html: mengumpulkan elemen UI, membaca keranjang
// tersimpan, lalu memasang render awal beserta seluruh event listener.
document.addEventListener("DOMContentLoaded", () => {
  const listPopuler = document.getElementById("menu-populer-list");
  const gridAndalan = document.getElementById("menu-andalan-grid");
  const filterContainer = document.getElementById("menu-filter-list");
  const gridUtama = document.getElementById("menu-grid");
  const kosongEl = document.getElementById("menu-kosong");
  const inputCari = document.getElementById("menu-cari");
  const cartBar = document.getElementById("menu-cart-bar");
  const cartCount = document.getElementById("menu-cart-count");
  const cartTotal = document.getElementById("menu-cart-total");
  const cartList = document.getElementById("keranjang-list");
  const cartModalTotal = document.getElementById("keranjang-modal-total");
  const detailBody = document.getElementById("modal-detail-body");
  if (!gridAndalan || !filterContainer || !gridUtama) return;

  let kategoriAktif = "Semua";
  let kataKunci = "";
  let keranjang = bacaKeranjangMenu();

// Menyinkronkan seluruh tampilan keranjang (bar bawah, jumlah item, perkiraan
// total, dan daftar di modal keranjang) dari data keranjang terbaru.
  const perbaruiKeranjangUI = () => {
    const { jumlahItem, perkiraanTotal, adaHargaBelumPasti, rincian } = hitungRingkasanKeranjang(keranjang);
    if (cartBar) cartBar.hidden = jumlahItem === 0;
    if (cartCount) cartCount.textContent = `${jumlahItem} item dipilih (opsional)`;
    const teksTotal = `${formatRupiah(perkiraanTotal)}${adaHargaBelumPasti ? " (+ menu tanya kasir)" : ""}`;
    if (cartTotal) cartTotal.textContent = `Perkiraan: ${teksTotal}`;
    if (cartModalTotal) cartModalTotal.textContent = teksTotal;

    if (cartList) {
      cartList.innerHTML = rincian.length
        ? rincian.map((item) => `
            <li class="list-group-item d-flex justify-content-between align-items-center gap-2">
              <div>
                <div class="fw-semibold">${aman(item.nama)}</div>
                <small class="text-muted">${aman(formatRupiah(item.harga))} &times; ${item.qty}</small>
              </div>
              <div class="menu-qty-control">
                <button type="button" class="menu-qty-btn" data-action="kurang" data-id="${aman(item.id)}" aria-label="Kurangi ${aman(item.nama)}">-</button>
                <span class="menu-qty-val">${item.qty}</span>
                <button type="button" class="menu-qty-btn menu-qty-btn-add" data-action="tambah" data-id="${aman(item.id)}" aria-label="Tambah ${aman(item.nama)}">+</button>
              </div>
            </li>`).join("")
        : '<li class="list-group-item text-muted">Belum ada menu yang dipilih. Anda tetap bisa reservasi tanpa memesan menu.</li>';
    }
  };

// Merender 3 minuman populer di halaman depan katalog berdasarkan daftar id tetap,
// dipanggil sekali saat halaman dibuka (dan setelah keranjang berubah).
  const renderPopuler = () => {
    if (!listPopuler) return;
    const items = ID_MENU_POPULER.map((id) => MENU.find((m) => m.id === id)).filter(Boolean);
    listPopuler.innerHTML = items.map((item) => buatItemPopuler(item)).join("");
  };

// Merender 3 menu andalan di grid rekomendasi; jumlah di kartu mengikuti isi
// keranjang terkini agar tombol +/- tetap konsisten setelah render ulang.
  const renderAndalan = () => {
    const items = ID_MENU_ANDALAN.map((id) => MENU.find((m) => m.id === id)).filter(Boolean);
    gridAndalan.innerHTML = items.map((item) => buatKartuMenu(item, keranjang[item.id] || 0)).join("");
  };

// Merender pil filter kategori dari KATEGORI_MENU dan menandai kategori aktif.
  const renderFilter = () => {
    filterContainer.innerHTML = KATEGORI_MENU.map((kat) => `
      <button
        type="button"
        class="menu-filter-pill${kat === kategoriAktif ? " is-active" : ""}"
        data-kategori="${aman(kat)}"
        aria-pressed="${kat === kategoriAktif}"
      >
        ${aman(kat)}
      </button>`).join("");
  };

// Merender grid katalog 46 menu sesuai filter aktif; pencarian dan kategori
// digabung, dan nama dicocokkan tanpa membedakan huruf besar/kecil.
  const renderGrid = () => {
    const cari = kataKunci.trim().toLowerCase();
    const hasil = MENU.filter((item) => {
      const cocokKategori = kategoriAktif === "Semua" || item.kategori === kategoriAktif;
      const cocokCari = !cari || item.nama.toLowerCase().includes(cari) || item.kategori.toLowerCase().includes(cari);
      return cocokKategori && cocokCari;
    });
    gridUtama.innerHTML = hasil.map((item) => buatKartuMenu(item, keranjang[item.id] || 0)).join("");
    if (kosongEl) kosongEl.hidden = hasil.length > 0;
  };

// Mengisi dan membuka modal detail menu (Bootstrap); kontrol jumlahnya berbagi
// logika keranjang yang sama dengan kartu di grid.
  const bukaDetailModal = (id) => {
    const item = MENU.find((m) => m.id === id);
    if (!item || !detailBody) return;
    const qty = keranjang[item.id] || 0;
    detailBody.innerHTML = `
      <div class="row g-3 align-items-center">
        <div class="col-12 col-md-5">
          <img src="${aman(item.gambar)}" alt="Foto menu ${aman(item.nama)} Teras JTI" class="menu-modal-img" />
        </div>
        <div class="col-12 col-md-7">
          <span class="badge text-bg-primary mb-2">${aman(item.kategori)}</span>
          <h3 class="h5 fw-bold mb-1">${aman(item.nama)}</h3>
          <p class="fw-bold text-primary fs-5 mb-2">${aman(formatRupiah(item.harga))}</p>
          <p class="small text-muted mb-3">Status: ${item.tersedia ? "Tersedia di katalog" : "Tidak tersedia"}. Pembayaran dan konfirmasi dilakukan langsung dengan kasir (opsi QRIS dibahas pada tahap selanjutnya).</p>
          <div class="d-flex align-items-center gap-2">
            <button type="button" class="menu-qty-btn" data-action="kurang" data-id="${aman(item.id)}" aria-label="Kurangi ${aman(item.nama)}">-</button>
            <span class="menu-qty-val" id="modal-detail-qty">${qty}</span>
            <button type="button" class="menu-qty-btn menu-qty-btn-add" data-action="tambah" data-id="${aman(item.id)}" aria-label="Tambah ${aman(item.nama)}">+</button>
          </div>
        </div>
      </div>`;
    const modalEl = document.getElementById("modal-detail-menu");
    if (modalEl && window.bootstrap?.Modal) {
      window.bootstrap.Modal.getOrCreateInstance(modalEl).show();
    }
  };

// Satu-satunya jalur perubahan jumlah menu (tambah/kurang): perbarui keranjang,
// simpan ke sessionStorage, lalu render ulang grid, kartu andalan, dan bar keranjang.
  const ubahJumlah = (id, delta) => {
    const saatIni = Number(keranjang[id] || 0);
    const baru = Math.max(0, saatIni + delta);
    if (baru === 0) delete keranjang[id];
    else keranjang[id] = baru;
    simpanKeranjangMenu(keranjang);
    renderPopuler();
  renderAndalan();
    renderGrid();
    perbaruiKeranjangUI();
    const modalQty = document.getElementById("modal-detail-qty");
    if (modalQty && detailBody?.querySelector(`[data-id="${id}"]`)) {
      modalQty.textContent = String(baru);
    }
  };

// Delegasi klik: satu listener menangani tombol +/- dan detail di semua container
// (grid, kartu andalan, modal, daftar keranjang) sehingga hasil render ulang tetap merespons.
  document.addEventListener("click", (event) => {
    const tombol = event.target.closest("[data-action]");
    if (!tombol) return;
    const { action, id } = tombol.dataset;
    if (action === "tambah") ubahJumlah(id, 1);
    else if (action === "kurang") ubahJumlah(id, -1);
    else if (action === "detail") bukaDetailModal(id);
  });

  filterContainer.addEventListener("click", (event) => {
    const pill = event.target.closest("[data-kategori]");
    if (!pill) return;
    kategoriAktif = pill.dataset.kategori;
    renderFilter();
    renderGrid();
  });

  inputCari?.addEventListener("input", (event) => {
    kataKunci = event.target.value;
    renderGrid();
  });

// Mengosongkan seluruh keranjang sekaligus, lalu menyegarkan semua tampilan menu.
  document.getElementById("btn-kosongkan-keranjang")?.addEventListener("click", () => {
    keranjang = {};
    simpanKeranjangMenu(keranjang);
    renderPopuler();
  renderAndalan();
    renderGrid();
    perbaruiKeranjangUI();
  });

  renderPopuler();
  renderAndalan();
  renderFilter();
  renderGrid();
  perbaruiKeranjangUI();
});
