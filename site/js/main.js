/* Site behaviour: language switching, navigation, favourites grid, contact form.
   No external libraries. Works on every page; page id comes from <body data-page>. */
(function () {
  "use strict";

  var LANGS = ["kk", "ru", "en"];
  var DEFAULT_LANG = "kk";
  var STORE_KEY = "site-lang";

  /* ---------- storage helpers (may throw in private mode) ---------- */
  function readStoredLang() {
    try { return window.localStorage.getItem(STORE_KEY); } catch (e) { return null; }
  }
  function storeLang(lang) {
    try { window.localStorage.setItem(STORE_KEY, lang); } catch (e) { /* ignore */ }
  }

  /* Priority: ?lang= in URL > saved choice > browser language > Kazakh */
  function detectLang() {
    var fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (LANGS.indexOf(fromUrl) !== -1) { return fromUrl; }
    var saved = readStoredLang();
    if (LANGS.indexOf(saved) !== -1) { return saved; }
    var nav = (navigator.language || "").slice(0, 2).toLowerCase();
    if (LANGS.indexOf(nav) !== -1) { return nav; }
    return DEFAULT_LANG;
  }

  function t(lang, key) {
    var dict = window.I18N[lang] || {};
    if (Object.prototype.hasOwnProperty.call(dict, key)) { return dict[key]; }
    var fallback = window.I18N.en[key];
    return fallback !== undefined ? fallback : key;
  }

  /* ---------- apply a language to the whole page ---------- */
  function applyLang(lang) {
    var page = document.body.getAttribute("data-page") || "home";
    document.documentElement.lang = lang;

    var i, el;
    var textNodes = document.querySelectorAll("[data-i18n]");
    for (i = 0; i < textNodes.length; i++) {
      el = textNodes[i];
      el.textContent = t(lang, el.getAttribute("data-i18n"));
    }
    var attrs = ["alt", "aria-label", "placeholder", "title"];
    for (var a = 0; a < attrs.length; a++) {
      var sel = "[data-i18n-" + attrs[a] + "]";
      var nodes = document.querySelectorAll(sel);
      for (i = 0; i < nodes.length; i++) {
        nodes[i].setAttribute(attrs[a], t(lang, nodes[i].getAttribute("data-i18n-" + attrs[a])));
      }
    }

    document.title = t(lang, "meta." + page + ".title");
    var desc = document.querySelector('meta[name="description"]');
    if (desc) { desc.setAttribute("content", t(lang, "meta." + page + ".desc")); }

    var buttons = document.querySelectorAll(".lang-switch button");
    for (i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", buttons[i].getAttribute("data-lang") === lang ? "true" : "false");
    }

    /* keep the chosen language in internal links so it survives without localStorage */
    var links = document.querySelectorAll("a[data-internal]");
    for (i = 0; i < links.length; i++) {
      var base = links[i].getAttribute("href").split("?")[0].split("#");
      var hash = base[1] ? "#" + base[1] : "";
      links[i].setAttribute("href", base[0] + "?lang=" + lang + hash);
    }

    renderFavourites(lang);
    retranslateErrors();
    storeLang(lang);
  }

  /* ---------- favourites grid (life page) ---------- */
  function renderFavourites(lang) {
    var grid = document.getElementById("fav-grid");
    if (!grid || !window.FAVOURITES) { return; }
    var html = "";
    for (var i = 0; i < window.FAVOURITES.length; i++) {
      var f = window.FAVOURITES[i];
      var title = f[lang] || f.en;
      var meta = t(lang, f.type) + (f.year ? " · " + f.year : "");
      html += '<li class="fav card">' +
        '<span class="fav-art">' +
          '<img class="fav-poster" src="assets/img/posters/' + f.id + '.jpg" loading="lazy" width="300" height="420" alt="' +
            escapeHtml(title + " — " + t(lang, "poster.alt")) + '">' +
          '<span class="fav-fallback">' + window.Sprites.render(f.sprite, 5) + "</span>" +
        "</span>" +
        '<span class="fav-title">' + escapeHtml(title) + "</span>" +
        '<span class="fav-meta">' + escapeHtml(meta) + "</span>" +
        (f.credit ? '<span class="fav-credit">' + escapeHtml(f.credit) + "</span>" : "") +
        '<span class="fav-heart">' + window.Sprites.render("heart", 2) + "</span>" +
        "</li>";
    }
    grid.innerHTML = html;
    /* graceful failure: if a poster file is missing, show the pixel icon instead */
    var imgs = grid.querySelectorAll(".fav-poster");
    for (var k = 0; k < imgs.length; k++) {
      imgs[k].addEventListener("error", onPosterError);
      if (imgs[k].complete && imgs[k].naturalWidth === 0) { onPosterError.call(imgs[k]); }
    }
  }

  function onPosterError() {
    this.parentNode.classList.add("no-poster");
    this.remove();
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- mobile navigation ---------- */
  function initMenu() {
    var toggle = document.querySelector(".menu-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) { return; }
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", open ? "false" : "true");
      nav.classList.toggle("is-open", !open);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  /* ---------- contact form: client-side validation + mailto ---------- */
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setError(field, key) {
    var input = document.getElementById(field);
    var msg = document.getElementById(field + "-error");
    if (!input || !msg) { return; }
    if (key) {
      input.setAttribute("aria-invalid", "true");
      msg.setAttribute("data-err", key);
      msg.textContent = t(document.documentElement.lang, key);
    } else {
      input.removeAttribute("aria-invalid");
      msg.removeAttribute("data-err");
      msg.textContent = "";
    }
  }

  /* re-translate visible error messages after a language change */
  function retranslateErrors() {
    var msgs = document.querySelectorAll(".field-error[data-err]");
    for (var i = 0; i < msgs.length; i++) {
      /* re-translate visible errors when the language changes */
      msgs[i].textContent = t(document.documentElement.lang, msgs[i].getAttribute("data-err"));
    }
  }

  function initForm() {
    var form = document.getElementById("contact-form");
    if (!form) { return; }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var message = form.elements.message.value.trim();
      var firstBad = null;

      if (name.length < 2) { setError("name", "contact.err.name"); firstBad = firstBad || "name"; } else { setError("name", null); }
      if (!EMAIL_RE.test(email)) { setError("email", "contact.err.email"); firstBad = firstBad || "email"; } else { setError("email", null); }
      if (message.length < 10) { setError("message", "contact.err.message"); firstBad = firstBad || "message"; } else { setError("message", null); }

      var status = document.getElementById("form-status");
      if (firstBad) {
        status.textContent = "";
        document.getElementById(firstBad).focus();
        return;
      }
      var lang = document.documentElement.lang;
      var to = form.getAttribute("data-to");
      var body = message + "\n\n— " + name + " <" + email + ">";
      status.textContent = t(lang, "contact.ok");
      window.location.href = "mailto:" + to +
        "?subject=" + encodeURIComponent(t(lang, "contact.subject")) +
        "&body=" + encodeURIComponent(body);
    });
  }

  /* ---------- start ---------- */
  function init() {
    if (window.Sprites) { window.Sprites.paint(); }
    initMenu();
    initForm();

    var buttons = document.querySelectorAll(".lang-switch button");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        var lang = this.getAttribute("data-lang");
        applyLang(lang);
        /* keep URL shareable without reloading */
        try {
          var url = new URL(window.location.href);
          url.searchParams.set("lang", lang);
          window.history.replaceState(null, "", url.toString());
        } catch (e) { /* some browsers block this for local files; language still changes */ }
      });
    }
    applyLang(detectLang());
    document.documentElement.classList.add("js-ready");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
