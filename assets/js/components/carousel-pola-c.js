/**
 * File: assets/js/components/carousel-pola-c.js
 * Fungsi: Mengatur tombol geser kiri/kanan, navigasi keyboard, dan status disabled tombol pada carousel galeri di index.html.
 * Terhubung dengan: index.html (#galeri) dan patterns.css (.pola-c-*).
 *
 * Cara kerja: rel (rail) adalah wadah horizontal yang digeser lewat scrollBy, bukan
 * carousel Bootstrap. Satu klik = geser satu kartu; tombol otomatis nonaktif saat mentok.
 */
document.addEventListener("DOMContentLoaded", () => {
  // Rel adalah elemen yang benar-benar discroll; tombol hanya pemicu geser.
  const rail = document.getElementById("polaCCarouselRail");
  const prevBtn = document.getElementById("polaCPrevBtn");
  const nextBtn = document.getElementById("polaCNextBtn");

  if (!rail || !prevBtn || !nextBtn) return;

  /**
   * Menghitung jarak geser horizontal untuk 1 kartu ditambah jarak antar kartu (gap).
   * Input: tidak ada (membaca lebar elemen DOM).
   * Output: number (jarak geser dalam piksel).
   */
  const getScrollAmount = () => {
    const card = rail.querySelector(".pola-c-card");
    if (!card) return 240;
    const style = window.getComputedStyle(rail);
    const gap = parseFloat(style.columnGap || style.gap) || 20;
    return card.offsetWidth + gap;
  };

  /**
   * Menonaktifkan tombol prev/next saat rel sudah mentok di ujung kiri atau kanan.
   * Input: tidak ada.
   * Output: tidak mengembalikan nilai (mengubah properti disabled tombol).
   */
  const updateButtonStates = () => {
    const scrollLeft = rail.scrollLeft;
    const maxScroll = rail.scrollWidth - rail.clientWidth;
    const tolerance = 4; // toleransi subpixel

    prevBtn.disabled = scrollLeft <= tolerance;
    nextBtn.disabled = scrollLeft >= maxScroll - tolerance;
  };

  prevBtn.addEventListener("click", () => {
    rail.scrollBy({ left: -getScrollAmount(), behavior: "smooth" });
  });

  nextBtn.addEventListener("click", () => {
    rail.scrollBy({ left: getScrollAmount(), behavior: "smooth" });
  });

  // Navigasi keyboard saat rel sedang fokus (aksesibilitas untuk pengguna tanpa mouse)
  rail.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      rail.scrollBy({ left: -getScrollAmount(), behavior: "smooth" });
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      rail.scrollBy({ left: getScrollAmount(), behavior: "smooth" });
    }
  });

  // Perbarui status tombol setiap kali rel digulir maupun saat ukuran layar berubah
  rail.addEventListener("scroll", updateButtonStates, { passive: true });
  window.addEventListener("resize", updateButtonStates);

  // Cek posisi awal saat halaman dibuka
  updateButtonStates();
});
