/* Mira Sokolova — a black and white site you develop with the cursor */

(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------------------------------------------------------
     Colour lens — the monochrome image develops where you point
     --------------------------------------------------------- */
  document.querySelectorAll("[data-lens]").forEach((lens) => {
    const setPoint = (e) => {
      const rect = lens.getBoundingClientRect();
      lens.style.setProperty("--lx", `${e.clientX - rect.left}px`);
      lens.style.setProperty("--ly", `${e.clientY - rect.top}px`);
    };

    const label = lens.querySelector("[data-lens-label]");
    if (label && !finePointer) label.textContent = "Tap to develop";

    if (finePointer) {
      lens.addEventListener("pointerenter", (e) => {
        setPoint(e);
        lens.classList.add("is-active");
      });
      lens.addEventListener("pointermove", setPoint);
      lens.addEventListener("pointerleave", () => lens.classList.remove("is-active"));
    } else {
      lens.addEventListener("click", () => lens.classList.toggle("is-active"));
    }
  });

  /* ---------------------------------------------------------
     Selected work — preview, then open the project
     --------------------------------------------------------- */
  const rows = Array.from(document.querySelectorAll(".work-row"));
  const preview = document.getElementById("workPreview");
  const previewImg = preview ? preview.querySelector("img") : null;
  const dialog = document.getElementById("projectDialog");

  // warm the project images so the first hover and dialog are instant
  rows.forEach((row) => {
    const warm = new Image();
    warm.src = row.dataset.img;
  });

  if (preview && previewImg && finePointer) {
    rows.forEach((row) => {
      row.addEventListener("pointerenter", (e) => {
        previewImg.src = row.dataset.img;
        preview.style.left = `${e.clientX}px`;
        preview.style.top = `${e.clientY}px`;
        preview.classList.add("is-on");
      });
      row.addEventListener("pointermove", (e) => {
        preview.style.left = `${e.clientX}px`;
        preview.style.top = `${e.clientY}px`;
      });
      row.addEventListener("pointerleave", () => preview.classList.remove("is-on"));
      row.addEventListener("blur", () => preview.classList.remove("is-on"));
    });

    window.addEventListener("scroll", () => preview.classList.remove("is-on"), { passive: true });
  }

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
        if (preview) preview.classList.remove("is-on");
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
     Custom cursor
     --------------------------------------------------------- */
  const cursor = document.getElementById("cursor");
  if (cursor && finePointer && !reduceMotion) {
    document.body.classList.add("has-cursor");

    let x = -100;
    let y = -100;
    let frame = 0;

    const paint = () => {
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      frame = 0;
    };

    window.addEventListener(
      "pointermove",
      (e) => {
        x = e.clientX;
        y = e.clientY;
        if (!frame) frame = requestAnimationFrame(paint);
      },
      { passive: true }
    );

    const grow = "a, button, [data-lens]";
    document.addEventListener("pointerover", (e) => {
      if (e.target instanceof Element && e.target.closest(grow)) cursor.classList.add("is-hover");
    });
    document.addEventListener("pointerout", (e) => {
      if (e.target instanceof Element && e.target.closest(grow)) cursor.classList.remove("is-hover");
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

  const glow = document.querySelector(".cursor-glow");
  if (glow && finePointer && !reduceMotion) {
    window.addEventListener(
      "pointermove",
      (e) => {
        glow.style.setProperty("--x", `${e.clientX}px`);
        glow.style.setProperty("--y", `${e.clientY}px`);
      },
      { passive: true }
    );
  }
})();
