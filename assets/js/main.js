(function () {
  "use strict";

  var SITE = window.SITE;
  var ICONS = window.ICONS;
  var lang = window.CURRENT_LANG || SITE.defaultLang;
  var dict = window.I18N[lang] || window.I18N.en;
  var root = document.documentElement;
  var body = document.body;
  var pageId = body.getAttribute("data-page") || "home";

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  function t(key, vars) {
    var s = Object.prototype.hasOwnProperty.call(dict, key) ? dict[key]
      : (window.I18N.en[key] !== undefined ? window.I18N.en[key] : key);
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split("{" + k + "}").join(vars[k]); });
    return s;
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function icon(name, cls) {
    return '<svg class="' + (cls || "icon") + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (ICONS[name] || "") + "</svg>";
  }

  function isActive(item) {
    if (item.id === pageId) return true;
    return (item.children || []).some(function (c) { return c.id === pageId; });
  }

  function socialLinks() {
    return SITE.social.map(function (s) {
      var ext = s.url.indexOf("mailto:") === 0 || s.url === "#" ? "" : ' target="_blank" rel="noopener noreferrer"';
      return '<li><a class="social__link" href="' + esc(s.url) + '" aria-label="' + esc(s.label) + '" title="' + esc(s.label) + '"' + ext + ">" + icon(s.icon) + "</a></li>";
    }).join("");
  }

  // Absolute path keeps the visitor on the current page, also on 404.html where a <base> tag is set.
  function langHref(code) {
    return window.location.pathname + "?lang=" + code + window.location.hash;
  }

  function renderHeader() {
    var bar = $("[data-chrome='header']");
    if (!bar) return;

    var nav = SITE.nav.map(function (item) {
      var kids = item.children && item.children.length;
      var html = '<li class="mainnav__item' + (kids ? " has-children" : "") + '">' +
        '<a class="mainnav__link' + (isActive(item) ? " is-active" : "") + '" href="' + item.href + '"' + (kids ? ' aria-haspopup="true"' : "") + ">" +
        esc(t(item.label)) + (kids ? '<span class="caret" aria-hidden="true"></span>' : "") + "</a>";
      if (kids) {
        html += '<ul class="submenu">' + item.children.map(function (c) {
          return '<li><a class="submenu__link' + (c.id === pageId ? " is-active" : "") + '" href="' + c.href + '">' + esc(t(c.label)) + "</a></li>";
        }).join("") + "</ul>";
      }
      return html + "</li>";
    }).join("");

    var langs = Object.keys(SITE.languages).map(function (code) {
      var m = SITE.languages[code];
      return '<li><a class="lang__item' + (code === lang ? " is-active" : "") + '" href="' + esc(langHref(code)) + '" hreflang="' + code + '" lang="' + code + '">' +
        '<span class="lang__code">' + m.short + '</span><span class="lang__label">' + esc(m.label) + "</span></a></li>";
    }).join("");

    bar.innerHTML =
      '<div class="container topbar__inner">' +
        '<a class="brand" href="index.html" aria-label="' + esc(SITE.name + " — " + t("nav.home")) + '">' +
          '<img class="brand__mark" src="assets/img/brand/atom-logo.webp" alt="" width="32" height="32">' +
          '<span class="brand__name">' + esc(SITE.name) + "</span>" +
        "</a>" +
        '<nav class="mainnav" id="mainnav" aria-label="Primary">' +
          '<button class="nav-close" type="button" data-nav-close aria-label="' + esc(t("general.close")) + '">' + icon("close") + "</button>" +
          '<ul class="mainnav__list">' + nav + "</ul>" +
        "</nav>" +
        '<div class="tools">' +
          '<div class="lang" data-lang>' +
            '<button class="lang__btn" type="button" data-lang-toggle aria-haspopup="true" aria-expanded="false" aria-label="' + esc(t("general.language")) + '">' +
              icon("globe", "icon icon--sm") + "<span>" + SITE.languages[lang].short + "</span></button>" +
            '<ul class="lang__menu">' + langs + "</ul>" +
          "</div>" +
          '<button class="theme-toggle" type="button" data-theme-toggle aria-label="' + esc(t("general.theme")) + '" title="' + esc(t("general.theme")) + '">' +
            icon("sun", "icon icon--sun") + icon("moon", "icon icon--moon") + "</button>" +
          '<button class="nav-toggle" type="button" data-nav-toggle aria-controls="mainnav" aria-expanded="false" aria-label="' + esc(t("general.menu")) + '">' + icon("menu") + "</button>" +
        "</div>" +
      "</div>";

    var backdrop = document.createElement("div");
    backdrop.className = "nav-backdrop";
    backdrop.setAttribute("data-nav-close", "");
    backdrop.setAttribute("aria-hidden", "true");
    bar.insertAdjacentElement("afterend", backdrop);
  }

  function renderFooter() {
    var foot = $("[data-chrome='footer']");
    if (!foot) return;
    var links = SITE.nav.map(function (item) {
      return '<li><a href="' + item.href + '">' + esc(t(item.label)) + "</a></li>";
    }).join("");

    foot.innerHTML =
      '<div class="container site-footer__grid">' +
        '<div class="site-footer__brand">' +
          '<p class="site-footer__name">' + esc(SITE.name) + "</p>" +
          '<p class="site-footer__tagline">' + esc(t("footer.tagline")) + "</p>" +
        "</div>" +
        '<nav class="site-footer__col" aria-label="Footer">' +
          '<h2 class="site-footer__heading">' + esc(t("footer.nav_title")) + "</h2><ul>" + links + "</ul>" +
        "</nav>" +
        '<div class="site-footer__col">' +
          '<h2 class="site-footer__heading">' + esc(t("footer.contact_title")) + "</h2>" +
          '<ul class="site-footer__contact">' +
            "<li>" + icon("pin", "icon icon--sm") + "<span>" + esc(t("footer.location")) + "</span></li>" +
            "<li>" + icon("mail", "icon icon--sm") + '<a href="mailto:' + esc(SITE.email) + '">' + esc(SITE.email) + "</a></li>" +
            "<li>" + icon("phone", "icon icon--sm") + '<a href="tel:' + esc(SITE.phoneHref) + '">' + esc(SITE.phone) + "</a></li>" +
          "</ul>" +
        "</div>" +
        '<div class="site-footer__col">' +
          '<h2 class="site-footer__heading">' + esc(t("footer.follow")) + '</h2><ul class="social">' + socialLinks() + "</ul>" +
        "</div>" +
      "</div>" +
      '<div class="site-footer__bottom"><div class="container site-footer__bottom-inner">' +
        "<p>" + esc(t("footer.copy", { year: new Date().getFullYear(), name: SITE.name })) + "</p>" +
      "</div></div>";

    var top = document.createElement("button");
    top.className = "to-top";
    top.id = "toTop";
    top.type = "button";
    top.setAttribute("aria-label", t("general.back_top"));
    top.title = t("general.back_top");
    top.innerHTML = icon("arrow-up");
    foot.insertAdjacentElement("afterend", top);
  }

  function applyContent() {
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    $$("[data-i18n-alt]").forEach(function (el) { el.setAttribute("alt", t(el.getAttribute("data-i18n-alt"))); });
    $$("[data-i18n-label]").forEach(function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-i18n-label"))); });
    $$("[data-site]").forEach(function (el) { el.textContent = SITE[el.getAttribute("data-site")]; });
    $$("[data-site-href]").forEach(function (el) {
      var k = el.getAttribute("data-site-href");
      el.setAttribute("href", (k === "email" ? "mailto:" + SITE.email : "tel:" + SITE.phoneHref));
    });
    $$("[data-social]").forEach(function (el) { el.innerHTML = socialLinks(); });
    $$("svg[data-icon]").forEach(function (el) {
      el.setAttribute("viewBox", "0 0 24 24");
      el.setAttribute("aria-hidden", "true");
      el.setAttribute("focusable", "false");
      el.innerHTML = ICONS[el.getAttribute("data-icon")] || "";
    });

    var titleKey = body.getAttribute("data-title");
    document.title = SITE.name + " — " + t(titleKey || "nav.home");
    var desc = $("meta[name='description']");
    if (desc) desc.setAttribute("content", SITE.name + " — " + t("meta.tagline"));
  }

  function initTheme() {
    var btn = $("[data-theme-toggle]");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  function initLangMenu() {
    var wrap = $("[data-lang]");
    if (!wrap) return;
    var btn = $("[data-lang-toggle]", wrap);
    function close() { wrap.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); }
    function open() { wrap.classList.add("is-open"); btn.setAttribute("aria-expanded", "true"); }
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (wrap.classList.contains("is-open")) close(); else open();
    });
    document.addEventListener("click", function (e) { if (!wrap.contains(e.target)) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }

  function initNav() {
    var openBtn = $("[data-nav-toggle]");
    var nav = $("#mainnav");
    if (!openBtn || !nav) return;
    var mobile = window.matchMedia("(max-width: 900px)");
    var touch = window.matchMedia("(hover: none)");
    var parents = $$(".mainnav .has-children");
    nav.setAttribute("tabindex", "-1");

    function isOpen() { return body.classList.contains("nav-open"); }
    function setOpen(state, restoreFocus) {
      body.classList.toggle("nav-open", state);
      root.classList.toggle("nav-lock", state);
      openBtn.setAttribute("aria-expanded", state ? "true" : "false");
      if (state) {
        nav.focus({ preventScroll: true });
      } else if (restoreFocus) {
        openBtn.focus({ preventScroll: true });
      }
    }
    function closeSubmenus(except) {
      parents.forEach(function (li) {
        if (li === except) return;
        li.classList.remove("is-open");
        $(".mainnav__link", li).setAttribute("aria-expanded", "false");
      });
    }

    openBtn.addEventListener("click", function () { setOpen(!isOpen()); });
    $$("[data-nav-close]").forEach(function (el) {
      el.addEventListener("click", function () { setOpen(false, true); });
    });
    $$(".mainnav a").forEach(function (a) {
      a.addEventListener("click", function () { if (isOpen()) setOpen(false); });
    });

    // Desktop-width touch screens (tablets) have no hover: first tap opens the submenu, second tap follows the link.
    parents.forEach(function (li) {
      var link = $(".mainnav__link", li);
      link.setAttribute("aria-expanded", "false");
      link.addEventListener("click", function (e) {
        if (mobile.matches || !touch.matches) return;
        if (!li.classList.contains("is-open")) {
          e.preventDefault();
          closeSubmenus(li);
          li.classList.add("is-open");
          link.setAttribute("aria-expanded", "true");
        }
      });
      li.addEventListener("mouseenter", function () { if (!mobile.matches) link.setAttribute("aria-expanded", "true"); });
      li.addEventListener("mouseleave", function () { if (!li.classList.contains("is-open")) link.setAttribute("aria-expanded", "false"); });
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest || !e.target.closest(".mainnav .has-children")) closeSubmenus();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      closeSubmenus();
      if (isOpen()) setOpen(false, true);
    });

    // Keep keyboard focus inside the open drawer.
    nav.addEventListener("keydown", function (e) {
      if (e.key !== "Tab" || !isOpen()) return;
      var f = $$("a, button", nav);
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });

    function onBreakpoint() { if (!mobile.matches && isOpen()) setOpen(false); closeSubmenus(); }
    if (mobile.addEventListener) mobile.addEventListener("change", onBreakpoint);
    else if (mobile.addListener) mobile.addListener(onBreakpoint);
  }

  function initScrollChrome() {
    var bar = $("#topbar");
    var toTop = $("#toTop");
    function onScroll() {
      var y = window.pageYOffset || root.scrollTop;
      if (bar) bar.classList.toggle("is-scrolled", y > 8);
      if (toTop) toTop.classList.toggle("is-visible", y > 400);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    if (toTop) toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  }

  function initReveal() {
    var items = $$(".reveal");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0 });
    items.forEach(function (el) { io.observe(el); });
  }

  // The two hero gears mesh, so both angles come from one clock: gear 2 turns 42/19 times
  // as fast as gear 1 (tooth counts) in the opposite direction.
  function initGears() {
    var g1 = $(".hero .gear--1"), g2 = $(".hero .gear--2");
    if (!g1 || !g2 || !window.requestAnimationFrame) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var T1 = 28000, RATIO = 42 / 19, OFFSET2 = -0.089;
    var running = true, frame = 0;
    function frac(x) { return x - Math.floor(x); }
    function draw(now) {
      g1.style.transform = "rotate(" + (360 * frac(now / T1)) + "deg)";
      g2.style.transform = "rotate(" + (OFFSET2 - 360 * frac(now * RATIO / T1)) + "deg)";
      frame = running ? window.requestAnimationFrame(draw) : 0;
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        running = entries[0].isIntersecting;
        if (running && !frame) frame = window.requestAnimationFrame(draw);
      }).observe($(".hero"));
    }
    frame = window.requestAnimationFrame(draw);
  }

  // Georgios's own pictures are stored as shuffled tiles (see README) and put back in order on a
  // canvas here. The numbers must match the script that prepares the files.
  function drawArt(img, canvas, seed) {
    var TILE = 144, BLEED = 8, CELL = TILE + 2 * BLEED;
    var w = canvas.width, h = canvas.height;
    var cols = Math.ceil(w / TILE), n = cols * Math.ceil(h / TILE);
    var s = seed, slots = [], i, j, tmp;
    for (i = 0; i < n; i++) slots.push(i);
    for (i = n - 1; i > 0; i--) {
      s = (s * 16807) % 2147483647;
      j = s % (i + 1);
      tmp = slots[i]; slots[i] = slots[j]; slots[j] = tmp;
    }
    var ctx = canvas.getContext("2d");
    for (i = 0; i < n; i++) {
      var x = (i % cols) * TILE, y = Math.floor(i / cols) * TILE;
      var tw = Math.min(TILE, w - x), th = Math.min(TILE, h - y);
      ctx.drawImage(img, (slots[i] % cols) * CELL + BLEED, Math.floor(slots[i] / cols) * CELL + BLEED, tw, th, x, y, tw, th);
    }
  }

  function loadImage(src) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = reject;
      img.src = src;
    });
  }

  function artSeed(canvas) { return Number(canvas.getAttribute("data-seed")); }

  // The big version of a picture, fetched once: in the background, or at once when it is opened.
  function loadFullArt(canvas) {
    if (!canvas.fullArt) {
      canvas.fullArt = loadImage(canvas.getAttribute("data-art"));
      canvas.fullArt.catch(function () { canvas.fullArt = null; });
    }
    return canvas.fullArt;
  }

  // The page shows small versions. Once they are all there, the big ones follow one by one.
  function initArt() {
    var items = $$("canvas[data-art]");
    if (!items.length) return;
    var small = items.map(function (canvas) {
      return loadImage(canvas.getAttribute("data-art").replace(/\.jpg$/, "-small.jpg")).then(function (img) {
        drawArt(img, canvas, artSeed(canvas));
        canvas.dispatchEvent(new Event("artready"));
      }).catch(function () {});
    });
    if (navigator.connection && navigator.connection.saveData) return;
    Promise.all(small).then(function () {
      items.reduce(function (queue, canvas) {
        return queue.then(function () { return loadFullArt(canvas); }).catch(function () {});
      }, Promise.resolve());
    });
  }

  function initLightbox() {
    var items = $$(".gallery__item");
    if (!items.length) return;

    var box = document.createElement("div");
    box.className = "lightbox";
    box.innerHTML =
      '<button class="lightbox__close" type="button" aria-label="' + esc(t("general.close")) + '">' + icon("close") + "</button>" +
      '<figure style="margin:0"><div class="lightbox__media"><img alt=""><canvas class="art" role="img" hidden></canvas></div><figcaption class="lightbox__cap"></figcaption></figure>';
    body.appendChild(box);
    var bImg = $("img", box), bArt = $("canvas", box), bCap = $(".lightbox__cap", box), bClose = $(".lightbox__close", box);
    var shown = null;

    function open(item) {
      var img = $("img", item);
      var art = $("canvas.art", item);
      var capEl = $(".gallery__cap", item);
      var src = item.getAttribute("data-full") || (img && img.getAttribute("src"));
      if (!src && !art) return;
      var cap = (capEl && capEl.textContent.trim()) || (img && img.alt) || "";
      bImg.hidden = !!art;
      bArt.hidden = !art;
      if (art) {
        var size = art.getAttribute("data-full").split("x");
        bArt.width = Number(size[0]);
        bArt.height = Number(size[1]);
        bArt.setAttribute("aria-label", art.getAttribute("aria-label"));
        shown = art;
        // The small version, enlarged, until the big one has arrived.
        var sharp = false;
        var preview = function () {
          if (shown === art && !sharp) bArt.getContext("2d").drawImage(art, 0, 0, bArt.width, bArt.height);
        };
        preview();
        art.addEventListener("artready", preview, { once: true });
        loadFullArt(art).then(function (img) {
          if (shown !== art) return;
          sharp = true;
          drawArt(img, bArt, artSeed(art));
        }).catch(function () {});
      } else {
        bImg.src = src;
        bImg.alt = cap;
      }
      bCap.textContent = cap;
      box.classList.add("is-open");
      body.style.overflow = "hidden";
      bClose.focus();
    }
    function close() { box.classList.remove("is-open"); shown = null; bImg.removeAttribute("src"); body.style.overflow = ""; }

    items.forEach(function (item) {
      if (!$("img, canvas.art", item)) return;
      item.setAttribute("role", "button");
      item.setAttribute("tabindex", "0");
      item.addEventListener("click", function () { open(item); });
      item.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(item); }
      });
    });
    bClose.addEventListener("click", close);
    box.addEventListener("click", function (e) { if (e.target === box) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }

  function initContactForm() {
    var form = $("[data-contact-form]");
    if (!form) return;
    var alertBox = $("[data-form-alert]");
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function setError(field, msg) {
      var wrap = field.closest(".field");
      wrap.classList.toggle("field--error", !!msg);
      $(".field__error", wrap).textContent = msg || "";
    }
    function showAlert(kind, msg) {
      alertBox.hidden = false;
      alertBox.className = "alert alert--" + kind;
      alertBox.textContent = msg;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements;
      var ok = true;
      ["name", "email", "subject", "message"].forEach(function (n) {
        var v = f[n].value.trim();
        var msg = "";
        if (!v) msg = t("contact.form_required");
        else if (n === "email" && !emailRe.test(v)) msg = t("contact.form_email_invalid");
        setError(f[n], msg);
        if (msg) ok = false;
      });
      if (!ok) { showAlert("err", t("contact.form_error")); return; }

      var bodyText = "Name: " + f.name.value.trim() + "\nEmail: " + f.email.value.trim() + "\n\n" + f.message.value.trim();
      window.location.href = "mailto:" + SITE.email +
        "?subject=" + encodeURIComponent("[Website] " + f.subject.value.trim()) +
        "&body=" + encodeURIComponent(bodyText);
      showAlert("ok", t("contact.form_success"));
      form.reset();
    });
  }

  function initDeterrents() {
    $$("img").forEach(function (im) {
      im.addEventListener("contextmenu", function (e) { e.preventDefault(); });
      im.addEventListener("dragstart", function (e) { e.preventDefault(); });
      im.setAttribute("draggable", "false");
    });
    // The whole frame, because the picture itself sits under a transparent cover (style.css).
    $$(".gallery__item, .lightbox__media").forEach(function (el) {
      el.addEventListener("contextmenu", function (e) { e.preventDefault(); });
      el.addEventListener("dragstart", function (e) { e.preventDefault(); });
    });
  }

  renderHeader();
  renderFooter();
  applyContent();
  initTheme();
  initLangMenu();
  initNav();
  initScrollChrome();
  initReveal();
  initGears();
  initArt();
  initLightbox();
  initContactForm();
  initDeterrents();
})();
