/* Mira Sokolova — monochrome portfolio: interactions + bilingual copy
   English is the default; the choice is remembered. */

(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const rows = Array.from(document.querySelectorAll(".work-row"));
  const dialog = document.getElementById("projectDialog");
  const header = document.getElementById("header");
  const toggle = document.querySelector(".menu-toggle");
  const mobileNav = document.getElementById("mobileNav");

  /* ---------------------------------------------------------
     Copy
     --------------------------------------------------------- */
  const I18N = {
    en: {
      "meta.title": "Mira Sokolova — Art Director",
      "meta.desc": "Mira Sokolova is an independent art director and image-maker in Berlin. Identities, campaigns and editorial for brands that want to be felt.",
      "lang.label": "Language",
      "nav.work": "Work",
      "nav.about": "About",
      "nav.contact": "Contact",
      "header.cta": "Say hello",

      "hero.eyebrow": "Mira Sokolova — art director",
      "hero.t1": "Design",
      "hero.t2": "that",
      "hero.t3": "feels",
      "hero.lead": "Identities, images and type for brands that would rather be felt than understood.",
      "hero.ctaWork": "See the work",
      "hero.ctaAbout": "About me",
      "hero.metaCity": "Berlin",
      "hero.metaSince": "Independent since 2019",
      "hero.metaAvailable": "Available",

      "caption.portrait": "Portrait — 2026",
      "caption.name": "Mira Sokolova",
      "caption.studio": "Studio — Berlin",
      "caption.plate": "Plate 02",
      "alt.portrait": "Black and white portrait of Mira Sokolova, art director.",
      "alt.about": "Close black and white portrait of Mira Sokolova looking down and away.",

      "marquee.1": "Art direction",
      "marquee.2": "Image making",
      "marquee.3": "Type & motion",
      "marquee.4": "Brand identity",

      "work.eyebrow": "Selected work",
      "work.t1": "Things I made",
      "work.t2": "feel something.",
      "work.note1": "Selected projects, 2024—2026",
      "work.note2": "Open one to read the story.",
      "work.1.cat": "Identity & packaging",
      "work.1.meta": "Identity & packaging — 2025",
      "work.1.desc": "A bitter aperitivo with a sweet tooth. Faceted glass, one hard light and a wordmark that leans back. Bottles, menus, coasters and a launch film for a drinks house that refuses to look like everyone else.",
      "work.2.cat": "Campaign",
      "work.2.meta": "Campaign — 2025",
      "work.2.desc": "A winter tailoring campaign shot in a single afternoon with a single light. The brief was three words: the last song of the night. We kept the shadows, the grain and the silence.",
      "work.3.cat": "Digital brand system",
      "work.3.meta": "Digital brand system — 2024",
      "work.3.desc": "A chrome ribbon, a variable typeface and a system that scales from a favicon to a billboard without losing its nerve. Built with the product team over eleven months.",
      "work.4.cat": "Editorial",
      "work.4.meta": "Editorial — 2024",
      "work.4.desc": "A ninety-six page food annual about patience. Three pears, one linen cloth, a lot of white space, and recipes set in a typeface that tastes like butter.",

      "about.eyebrow": "About",
      "about.title": "I’d rather make you feel it than explain it.",
      "about.p1": "I’m Mira, an independent art director and image-maker in Berlin. I build identities, campaigns and editorial with founders, photographers and type designers who care about the last five percent.",
      "about.p2": "My work starts with one strong idea and one light. Everything after that — the paper, the wordmark, the way a page breathes — is there to make the idea land before you have time to argue with it.",
      "about.s1": "Art direction",
      "about.s2": "Brand identity",
      "about.s3": "Image making",
      "about.s4": "Type & motion",
      "about.clients": "Selected clients — Aesop, Kite, Nocturne, Orchard, Studio D, Verlag Nord",

      "contact.eyebrow": "Contact",
      "contact.t1": "Let’s make",
      "contact.t2": "something felt.",
      "contact.note": "Currently booking for spring 2027. Collaborations, commissions and long conversations all welcome.",
      "contact.place1": "Berlin, DE — 52.5200° N",
      "contact.place2": "Usually replies within a day",

      "footer.note": "Art direction & image making — Berlin",
      "footer.top": "Back to top",

      "dialog.label": "Project details",
      "dialog.close": "Close",
      "dialog.closeLabel": "Close project",
      "dialog.cta": "Start something similar",

      "menu.open": "Open menu",
      "menu.close": "Close menu",
    },

    zh: {
      "meta.title": "Mira Sokolova — 艺术指导",
      "meta.desc": "Mira Sokolova，常驻柏林的艺术指导与影像创作者，为希望被感受的品牌做识别、广告与编辑设计。",
      "lang.label": "语言",
      "nav.work": "作品",
      "nav.about": "关于",
      "nav.contact": "联系",
      "header.cta": "打个招呼",

      "hero.eyebrow": "Mira Sokolova — 艺术指导",
      "hero.t1": "做让人",
      "hero.t2": "有感觉",
      "hero.t3": "的设计",
      "hero.lead": "为那些更愿意被感受、而不只是被理解的品牌，做识别、影像与字体。",
      "hero.ctaWork": "查看作品",
      "hero.ctaAbout": "关于我",
      "hero.metaCity": "柏林",
      "hero.metaSince": "2019 年起独立执业",
      "hero.metaAvailable": "可接新项目",

      "caption.portrait": "肖像 — 2026",
      "caption.name": "Mira Sokolova",
      "caption.studio": "工作室 — 柏林",
      "caption.plate": "图版 02",
      "alt.portrait": "Mira Sokolova 的黑白肖像，艺术指导。",
      "alt.about": "Mira Sokolova 的黑白近景肖像。",

      "marquee.1": "艺术指导",
      "marquee.2": "影像创作",
      "marquee.3": "字体与动态",
      "marquee.4": "品牌识别",

      "work.eyebrow": "精选作品",
      "work.t1": "让人有感觉的",
      "work.t2": "作品。",
      "work.note1": "2024—2026 精选项目",
      "work.note2": "点开一个，读读背后的故事。",
      "work.1.cat": "品牌识别与包装",
      "work.1.meta": "品牌识别与包装 — 2025",
      "work.1.desc": "一款带点甜味的苦味开胃酒。多切面玻璃、一束硬光，以及一个向后微微倾的字标。为一家拒绝长得像别人的酒厂做了瓶身、菜单、杯垫和一支发布短片。",
      "work.2.cat": "广告大片",
      "work.2.meta": "广告大片 — 2025",
      "work.2.desc": "一支冬季剪裁系列广告，一个下午、一盏灯拍完。brief 只有一句：深夜里的最后一首歌。我们留下了阴影、颗粒和安静。",
      "work.3.cat": "数字品牌系统",
      "work.3.meta": "数字品牌系统 — 2024",
      "work.3.desc": "一条铬色缎带、一套可变字体，以及一个从网站小图标到户外大牌都不失锋芒的系统。和产品团队一起做了十一个月。",
      "work.4.cat": "编辑设计",
      "work.4.meta": "编辑设计 — 2024",
      "work.4.desc": "一本关于耐心的 96 页食物年刊。三只梨、一块亚麻布、大量留白，以及一套尝起来像黄油的字体。",

      "about.eyebrow": "关于",
      "about.title": "比起解释，我更想让你先感受到。",
      "about.p1": "我是 Mira，常驻柏林的艺术指导与影像创作者。我和创始人、摄影师、字体设计师一起做识别、广告与编辑设计——那些在意最后 5% 的人。",
      "about.p2": "我的工作从一个清晰的想法和一束光开始。之后的纸张、字标、页面呼吸的方式，都是为了让这个想法在你来得及反驳之前，先落进你心里。",
      "about.s1": "艺术指导",
      "about.s2": "品牌识别",
      "about.s3": "影像创作",
      "about.s4": "字体与动态",
      "about.clients": "合作客户 — Aesop、Kite、Nocturne、Orchard、Studio D、Verlag Nord",

      "contact.eyebrow": "联系",
      "contact.t1": "一起做点",
      "contact.t2": "有感觉的事。",
      "contact.note": "目前开放 2027 年春季档期。合作、委托，或者一次长谈，都欢迎。",
      "contact.place1": "柏林，德国 — 北纬 52.5200°",
      "contact.place2": "通常一天内回复",

      "footer.note": "艺术指导与影像创作 — 柏林",
      "footer.top": "回到顶部",

      "dialog.label": "项目详情",
      "dialog.close": "关闭",
      "dialog.closeLabel": "关闭项目",
      "dialog.cta": "做点类似的",

      "menu.open": "打开菜单",
      "menu.close": "关闭菜单",
    },
  };

  let lang = "en";

  function storedLang() {
    try {
      return localStorage.getItem("mira-lang") === "zh" ? "zh" : "en";
    } catch (err) {
      return "en";
    }
  }

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || "";
  }

  function applyLang(next, persist) {
    lang = next === "zh" ? "zh" : "en";
    const dict = I18N[lang];

    document.documentElement.lang = lang === "zh" ? "zh-Hans" : "en";
    document.documentElement.dataset.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = dict[el.dataset.i18n];
      if (value) el.textContent = value;
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const value = dict[el.dataset.i18nAlt];
      if (value) el.setAttribute("alt", value);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const value = dict[el.dataset.i18nAria];
      if (value) el.setAttribute("aria-label", value);
    });

    document.title = dict["meta.title"];
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", dict["meta.desc"]);

    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.setLang === lang));
    });

    if (toggle) {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-label", t(open ? "menu.close" : "menu.open"));
    }

    if (persist) {
      try {
        localStorage.setItem("mira-lang", lang);
      } catch (err) {
        /* private mode: the choice just won't persist */
      }
    }
  }

  /* ---------------------------------------------------------
     Selected work — open a project
     --------------------------------------------------------- */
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
        dialogImg.alt = row.dataset.title;
        dialogTitle.textContent = row.dataset.title;
        dialogMeta.textContent = t(row.dataset.metaKey);
        dialogDesc.textContent = t(row.dataset.descKey);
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
     Language
     --------------------------------------------------------- */
  document.querySelectorAll("[data-set-lang]").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.setLang, true));
  });
  applyLang(storedLang(), false);

  /* ---------------------------------------------------------
     Chrome
     --------------------------------------------------------- */
  const onScroll = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  function closeMenu() {
    if (!toggle || !mobileNav) return;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", t("menu.open"));
    mobileNav.hidden = true;
  }

  if (toggle && mobileNav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.setAttribute("aria-label", t(open ? "menu.open" : "menu.close"));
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
