/**
 * File: assets/js/components/navbar.js
 * Fungsi: Mengatur efek bayangan navbar saat scroll, menutup sidebar mobile otomatis saat link diklik, smooth scroll, dan penanda menu aktif (ScrollSpy).
 * Terhubung dengan: index.html, menu.html, detail-tempat.html, reservasi.html (dan Bootstrap Offcanvas).
 *
 * Kenapa lewat JS? Navbar Bootstrap + offcanvas dipakai di semua halaman, jadi perilaku
 * (scroll, link aktif, tutup panel mobile) cukup ditulis sekali di sini dan otomatis aktif
 * di tiap halaman tanpa perlu edit HTML satu per satu.
 */
document.addEventListener("DOMContentLoaded", () => {
  // Elemen yang dibutuhkan: kapsul navbar, panel sidebar mobile, dan semua tautan di dalamnya.
  // Kalau elemen tidak ada di halaman tertentu, blok terkait otomatis dilewati.
  const navbarWrapper = document.querySelector(".pola-navbar-wrapper");
  const mobilePanel = document.getElementById("navMobilePanel");
  const mobileNavLinks = document.querySelectorAll("#navMobilePanel a");

  // 1. Bayangan kapsul melayang lebih pekat saat halaman digulir > 8px
  if (navbarWrapper) {
    const handleScrollShadow = () => {
      if (window.scrollY > 8) {
        navbarWrapper.classList.add("is-scrolled");
      } else {
        navbarWrapper.classList.remove("is-scrolled");
      }
    };
    window.addEventListener("scroll", handleScrollShadow, { passive: true });
    handleScrollShadow();
  }

  // 2. Tutup otomatis sidebar mobile setelah salah satu tautan diklik
  if (mobilePanel && window.bootstrap) {
    mobileNavLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (mobilePanel.classList.contains("show")) {
          const bsOffcanvas = window.bootstrap.Offcanvas.getInstance(mobilePanel);
          if (bsOffcanvas) {
            bsOffcanvas.hide();
          }
        }
      });
    });
  }

  // 3. Smooth scrolling untuk tautan internal anchor (#)
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId && targetId !== "#" && !targetId.startsWith("#modal")) {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }
    });
  });

  // 4. ScrollSpy berbasis IntersectionObserver dengan fallback scroll listener
  const desktopLinks = document.querySelectorAll(".pola-navbar-link[href^='#']");
  const mobileLinks = document.querySelectorAll(".pola-navbar-mobile-link[href^='#']");
  const allNavLinks = [...desktopLinks, ...mobileLinks];

  // Daftar id section yang dipantau untuk penanda link aktif (hanya relevan di index.html,
  // di halaman lain section ini tidak ada sehingga ScrollSpy otomatis tidak aktif).
  const sectionIds = ["beranda", "fasilitas", "menu", "alur", "kontak"];
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  /**
   * Mengaktifkan atau menonaktifkan kelas aktif pada link navbar desktop dan mobile.
   * Input: currentId (string id section yang sedang terlihat).
   * Output: tidak mengembalikan nilai (memperbarui class .active dan aria-current).
   */
  const setActiveLink = (currentId) => {
    allNavLinks.forEach((link) => {
      const href = link.getAttribute("href");
      const isActive = href === `#${currentId}`;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  // Utama: IntersectionObserver (didukung semua browser modern). Section mana yang sedang
  // terlihat di viewport, link navbar dengan href="#<id>" itulah yang ditandai aktif.
  if ("IntersectionObserver" in window && sections.length > 0) {
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -65% 0px",
      threshold: 0,
    };

    let activeSectionId = "beranda";

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          activeSectionId = entry.target.id;
          setActiveLink(activeSectionId);
        }
      });
    }, observerOptions);

    sections.forEach((section) => observer.observe(section));

    // Fallback bila pengguna telah menggulir sampai dasar halaman (aktifkan kontak)
    window.addEventListener(
      "scroll",
      () => {
        const atBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 16;
        if (atBottom) {
          setActiveLink("kontak");
        }
      },
      { passive: true }
    );
  } else {
    // Fallback standar scroll offset
    const handleScrollSpy = () => {
      const offset = 110;
      let currentId = "beranda";

      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= offset) {
          currentId = section.id;
        }
      });

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 16;
      if (atBottom) currentId = "kontak";

      setActiveLink(currentId);
    };

    window.addEventListener("scroll", handleScrollSpy, { passive: true });
    handleScrollSpy();
  }
});
