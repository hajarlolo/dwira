/* DWIIRA i18n: load js/lang/*.js first, then this file. */
(function () {
  var DEFAULT = "ar", RTL = ["ar"], KEY = "dwiira-lang";
  var dict = window.I18N || {};

  function detect() {
    try { var s = localStorage.getItem(KEY); if (s && dict[s]) return s; } catch (e) {}
    var list = navigator.languages || [navigator.language || ""];
    for (var i = 0; i < list.length; i++) {
      var c = String(list[i]).slice(0, 2).toLowerCase();
      if (dict[c]) return c;
    }
    return DEFAULT;
  }
  var lang = detect();

  function has(k) { return dict[lang] && dict[lang][k] !== undefined; }
  function t(k) {
    if (has(k)) return dict[lang][k];
    if (dict.en && dict.en[k] !== undefined) return dict.en[k];
    return k;
  }

  function apply(root) {
    root = root || document;
    root.querySelectorAll("[data-i18n]").forEach(function (el) {
      if (has(el.dataset.i18n)) el.textContent = t(el.dataset.i18n);
    });
    root.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      if (has(el.dataset.i18nAria)) el.setAttribute("aria-label", t(el.dataset.i18nAria));
    });
    root.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      if (has(el.dataset.i18nAlt)) el.setAttribute("alt", t(el.dataset.i18nAlt));
    });
    root.querySelectorAll(".cmp input").forEach(function (inp) {
      inp.setAttribute("aria-valuetext", t("slider.visible").replace("{n}", 100 - inp.value));
    });
  }

  function set(l) {
    if (!dict[l]) return;
    lang = l;
    try { localStorage.setItem(KEY, l); } catch (e) {}
    var h = document.documentElement;
    h.lang = l;
    h.dir = RTL.indexOf(l) > -1 ? "rtl" : "ltr";
    document.title = t("meta.title");
    apply();
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.lang === l);
    });
    document.dispatchEvent(new CustomEvent("langchange", { detail: l }));
  }

  window.t = t;
  window.setLang = set;
  window.applyI18n = apply;   // call after injecting new markup
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () { set(b.dataset.lang); });
  });
  set(lang);
})();
