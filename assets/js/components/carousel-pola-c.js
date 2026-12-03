/**
 * File: assets/js/components/carousel-pola-c.js
 * Fungsi: Mengatur tombol geser kiri/kanan, navigasi keyboard, dan status disabled tombol pada carousel galeri di index.html.
 * Terhubung dengan: index.html (#galeri) dan patterns.css (.pola-c-*).
 */
document.addEventListener("DOMContentLoaded", () => {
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

  // Keyboard navigation when rail is focused
  rail.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      rail.scrollBy({ left: -getScrollAmount(), behavior: "smooth" });
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      rail.scrollBy({ left: getScrollAmount(), behavior: "smooth" });
    }
  });

  rail.addEventListener("scroll", updateButtonStates, { passive: true });
  window.addEventListener("resize", updateButtonStates);

  // Initial check
  updateButtonStates();
});
