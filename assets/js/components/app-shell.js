/**
 * File: assets/js/components/app-shell.js
 * Fungsi: Komponen pembangun navbar/footer cadangan lama (tidak lagi dimuat halaman aktif setelah diseragamkan ke index.html).
 * Terhubung dengan: (cadangan/tidak dipakai halaman aktif saat ini).
 */

/* Daftar tautan navbar versi lama. Hanya dipakai oleh file ini; navbar resmi kini sudah
 * diseragamkan langsung di tiap HTML. */
const MENU = [
  { href: "index.html", label: "Beranda" },
  { href: "menu.html", label: "Menu" },
  { href: "reservasi.html", label: "Reservasi" },
];

/**
 * Menyusun markup navbar lengkap (desktop + mobile) sebagai satu string HTML.
 * halamanAktif: nama file halaman sekarang (untuk menandai link .active).
 * prefix: awalan path (dipakai bila halaman berada di subfolder).
 * Hasilnya disuntikkan ke elemen .app-navbar-wrapper lewat innerHTML.
 */
function buatNavbar(halamanAktif, prefix = "") {
  const linkDesktop = MENU.map(({ href, label }) => {
    const tujuan = `${prefix}${href}`;
    const aktif = tujuan === halamanAktif;
    const cta = href === "reservasi.html" ? " app-navbar-link-cta" : "";
    return `<li><a class="app-navbar-link${cta}${aktif ? " active" : ""}"${aktif ? ' aria-current="page"' : ""} href="${tujuan}">${label}</a></li>`;
  }).join("");
  const linkMobile = MENU.map(({ href, label }) => {
    const tujuan = `${prefix}${href}`;
    const aktif = tujuan === halamanAktif;
    const cta = href === "reservasi.html" ? " app-navbar-mobile-link-cta" : "";
    return `<li><a class="app-navbar-mobile-link${cta}${aktif ? " active" : ""}"${aktif ? ' aria-current="page"' : ""} href="${tujuan}">${label}</a></li>`;
  }).join("");

  return `
    <div class="app-navbar-row">
      <div class="app-navbar-capsule">
        <a class="app-navbar-brand" href="${prefix}index.html" aria-label="Beranda Teras JTI">
          <span class="app-navbar-logo-circle"><img src="${prefix}assets/images/logo/teras-jti-logo.webp" alt="Logo Teras JTI Polije" width="26" height="26"></span>
          <span class="app-navbar-brand-name">Teras JTI</span>
        </a>
        <nav class="app-navbar-nav" aria-label="Navigasi aplikasi"><ul class="app-navbar-links">${linkDesktop}</ul></nav>
        <details class="app-navbar-mobile-details">
          <summary class="app-navbar-hamburger" aria-label="Buka menu aplikasi">Menu</summary>
          <nav class="app-navbar-mobile-panel" aria-label="Navigasi aplikasi mobile"><ul class="app-navbar-mobile-links">${linkMobile}</ul></nav>
        </details>
      </div>
      <a href="${prefix}index.html" class="app-navbar-exit-pill">Profil Utama</a>
    </div>`;
}

/**
 * Menyusun markup footer sederhana (copyright + catatan data lokal) sebagai string HTML.
 * Mengganti isi footer lama saat JavaScript aktif; markup asli tetap jadi cadangan.
 */
function buatFooter() {
  return "<p>&copy; 2026 Teras JTI &middot; Politeknik Negeri Jember &middot; Kelompok 4 (NoBugNoCry)</p><p class=\"small text-muted\">Data reservasi hanya tersimpan di perangkat ini.</p>";
}

/* Titik masuk: setelah DOM siap, semua .app-navbar-wrapper (tanpa data-navbar-custom)
 * diganti isi navbar hasil buatNavbar(), dan footer lama diganti hasil buatFooter(). */
document.addEventListener("DOMContentLoaded", () => {
  /* Kecualikan navbar khusus alur reservasi agar tidak ditimpa menu aplikasi lama */
  document.querySelectorAll(".app-navbar-wrapper:not([data-navbar-custom])").forEach((header) => {
    const aktif = header.querySelector('[aria-current="page"]')?.getAttribute("href") || "";
    header.innerHTML = buatNavbar(aktif, header.dataset.prefix || "");
  });

  /* PENTING: Footer lama diganti pada browser yang menjalankan JavaScript. Markup lama tetap
   * menjadi cadangan bila JavaScript dimatikan saat masa transisi komponen. */
  document.querySelectorAll("footer:not(.pola-footer)").forEach((footer) => {
    footer.innerHTML = buatFooter();
  });
});
