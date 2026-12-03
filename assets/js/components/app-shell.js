/**
 * Fungsi file: memasang navbar dan footer yang sama pada halaman aplikasi.
 * Dipakai oleh: dashboard, detail, ketersediaan, reservasi, pembayaran, tiket, dan riwayat.
 * Jika dihapus: halaman tetap punya markup cadangan lama, tetapi menu/footer tidak terseragamkan.
 */

const MENU = [
  { href: "dashboard.html", label: "Beranda" },
  { href: "riwayat.html", label: "Riwayat" },
  { href: "riwayat.html#cek-reservasi", label: "Cek Reservasi" },
];

function buatNavbar(halamanAktif, prefix = "") {
  const linkDesktop = MENU.map(({ href, label }) => {
    const tujuan = `${prefix}${href}`;
    const aktif = tujuan === halamanAktif;
    return `<li><a class="app-navbar-link${aktif ? " active" : ""}"${aktif ? ' aria-current="page"' : ""} href="${tujuan}">${label}</a></li>`;
  }).join("");
  const linkMobile = MENU.map(({ href, label }) => {
    const tujuan = `${prefix}${href}`;
    const aktif = tujuan === halamanAktif;
    return `<li><a class="app-navbar-mobile-link${aktif ? " active" : ""}"${aktif ? ' aria-current="page"' : ""} href="${tujuan}">${label}</a></li>`;
  }).join("");

  return `
    <div class="app-navbar-row">
      <div class="app-navbar-capsule">
        <a class="app-navbar-brand" href="${prefix}dashboard.html" aria-label="Beranda Aplikasi Teras JTI">
          <span class="app-navbar-logo-circle"><img src="${prefix}assets/images/logo.png" alt="Logo Teras JTI Polije" width="26" height="26"></span>
          <span class="app-navbar-brand-name">TeraSpace</span>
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

function buatFooter() {
  return "<p>&copy; 2026 Teras JTI &middot; Politeknik Negeri Jember &middot; Kelompok 4 (NoBugNoCry)</p><p class=\"small text-muted\">Data reservasi hanya tersimpan di perangkat ini.</p>";
}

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
