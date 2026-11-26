/* Mira Sokolova — monochrome portfolio interactions */

(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------
     Selected work — open a project
     --------------------------------------------------------- */
  const rows = Array.from(document.querySelectorAll(".work-row"));
  const dialog = document.getElementById("projectDialog");

  // warm the project images so the first dialog opens instantly
  rows.forEach((row) => {
    const warm = new Image();
    warm.src = row.dataset.img;
  });

  if (dialog && rows.length) {
    const dialogImg = document.getElementById("dialogImg");
    const dialogTitle = document.getElementById("dialogTitle");
    const dialogMeta = document.getElementById("dialogMeta");
    const dialogDesc = document.getElementById("dialogDesc");
    const dialogClose = dialog.querySelector(".dialog-close");
    const dialogCta = dialog.querySelector(".dialog-cta");

    rows.forEach((row) => {
      row.addEventListener("click", () => {
        dialogImg.src = row.dataset.img;
        dialogImg.alt = `${row.dataset.title} — project image`;
        dialogTitle.textContent = row.dataset.title;
        dialogMeta.textContent = row.dataset.meta;
        dialogDesc.textContent = row.dataset.desc;
        dialog.showModal();
        document.body.classList.add("dialog-open");
        dialogClose.focus({ preventScroll: true });
      });
    });

    dialogClose.addEventListener("click", () => dialog.close());
    if (dialogCta) dialogCta.addEventListener("click", () => dialog.close());
    dialog.addEventListener("close", () => document.body.classList.remove("dialog-open"));
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
  }

  /* ---------------------------------------------------------
     Chrome
     --------------------------------------------------------- */
  const header = document.getElementById("header");
  const onScroll = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const toggle = document.querySelector(".menu-toggle");
  const mobileNav = document.getElementById("mobileNav");

  function closeMenu() {
    if (!toggle || !mobileNav) return;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    mobileNav.hidden = true;
  }

  if (toggle && mobileNav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
      mobileNav.hidden = open;
    });
    mobileNav.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 980) closeMenu();
    });
  }

  const revealEls = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  }
})();
