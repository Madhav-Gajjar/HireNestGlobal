(function ($) {
  "use strict";

  let ticking = false;

  /* =========================
     Sticky Header + Scroll Spy (MERGED & THROTTLED)
     ========================= */
  $(window).on("scroll", function () {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const scroll = window.scrollY;
        const hero = document.querySelector(".header-text")?.offsetHeight || 0;
        const header = document.querySelector("header")?.offsetHeight || 0;

        // Sticky Header
        if (scroll >= hero - header) {
          document.querySelector("header")?.classList.add("background-header");
        } else {
          document.querySelector("header")?.classList.remove("background-header");
        }

        // Scroll Spy
        document.querySelectorAll(".nav a[href^='#']").forEach(link => {
          const target = document.querySelector(link.getAttribute("href"));
          if (!target) return;

          const top = target.offsetTop - 110;
          const bottom = top + target.offsetHeight;

          if (scroll >= top && scroll <= bottom) {
            document.querySelectorAll(".nav a").forEach(a => a.classList.remove("active"));
            link.classList.add("active");
          }
        });

        ticking = false;
      });
      ticking = true;
    }
  });

  /* =========================
     Owl Carousel – Hero
     ========================= */
  $(".owl-banner").length && $(".owl-banner").owlCarousel({
    items: 1,
    loop: true,
    dots: true,
    autoplay: true,
    autoplayTimeout: 5000,
    smartSpeed: 800
  });

  /* =========================
     Owl Carousel – Portfolio
     ========================= */
  $(".owl-portfolio").length && $(".owl-portfolio").owlCarousel({
    loop: true,
    dots: true,
    nav: true,
    autoplay: true,
    margin: 30,
    responsive: {
      0: { items: 1 },
      700: { items: 2 },
      1000: { items: 3 },
      1600: { items: 4 }
    }
  });

  /* =========================
     Mobile Menu Toggle
     ========================= */
  $(".menu-trigger").on("click", function () {
    $(this).toggleClass("active");
    $(".header-area .nav").stop(true, true).slideToggle(200);
  });

  /* =========================
     Smooth Anchor Scroll (NATIVE)
     ========================= */
  $(".scroll-to-section a[href^='#']").on("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (!target) return;

    e.preventDefault();

    if (window.innerWidth < 991) {
      $(".menu-trigger").removeClass("active");
      $(".header-area .nav").slideUp(200);
    }

    target.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });

  /* =========================
     Preloader
     ========================= */
  $(window).on("load", function () {
    $("#js-preloader").addClass("loaded");
  });

})(window.jQuery);
