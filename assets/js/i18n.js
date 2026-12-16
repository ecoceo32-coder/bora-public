/* BORA 공공조달 도입 안내 — 다국어 전환
   - 한국어 원문은 index.html에 그대로 두고, data-i18n 키에 해당하는 문장만 사전으로 바꾼다.
   - 사전: assets/i18n/{en,ja,zh,vi,id}.json
   - 선택 상태: ?lang= 파라미터 → localStorage(bora-lang) → 기본 한국어 */
(function () {
  "use strict";
  var LANGS = ["ko", "en", "ja", "zh", "vi", "id"];
  var DEFAULT = "ko";
  var STORE_KEY = "bora-lang";
  var BASE = "assets/i18n/";
  var BUILD = "20261216d";

  var cache = {};
  var textNodes = [];
  var attrNodes = [];
  var originalTitle = document.title;
  var descEl = document.querySelector('meta[name="description"]');
  var originalDesc = descEl ? descEl.getAttribute("content") : "";
  var select = document.getElementById("lang-select");
  var current = DEFAULT;
  var seq = 0;

  function collect() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function (el) {
      textNodes.push({ el: el, key: el.getAttribute("data-i18n"), html: el.innerHTML });
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-alt]"), function (el) {
      attrNodes.push({ el: el, attr: "alt", key: el.getAttribute("data-i18n-alt"), value: el.getAttribute("alt") || "" });
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-ph]"), function (el) {
      attrNodes.push({ el: el, attr: "placeholder", key: el.getAttribute("data-i18n-ph"), value: el.getAttribute("placeholder") || "" });
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-aria]"), function (el) {
      attrNodes.push({ el: el, attr: "aria-label", key: el.getAttribute("data-i18n-aria"), value: el.getAttribute("aria-label") || "" });
    });
  }

  function apply(dict) {
    var i;
    for (i = 0; i < textNodes.length; i++) {
      var t = textNodes[i];
      var v = dict && dict[t.key];
      var next = typeof v === "string" ? v : t.html;
      if (t.el.innerHTML !== next) t.el.innerHTML = next;
    }
    for (i = 0; i < attrNodes.length; i++) {
      var a = attrNodes[i];
      var av = dict && dict[a.key];
      a.el.setAttribute(a.attr, typeof av === "string" ? av : a.value);
    }
    var title = dict && dict.__title;
    document.title = typeof title === "string" ? title : originalTitle;
    if (descEl) {
      var desc = dict && dict.__desc;
      descEl.setAttribute("content", typeof desc === "string" ? desc : originalDesc);
    }
  }

  function readParam() {
    try {
      var v = new URLSearchParams(window.location.search).get("lang");
      return v && LANGS.indexOf(v) !== -1 ? v : null;
    } catch (e) { return null; }
  }
  function readStore() {
    try {
      var v = window.localStorage.getItem(STORE_KEY);
      return v && LANGS.indexOf(v) !== -1 ? v : null;
    } catch (e) { return null; }
  }
  function writeStore(lang) {
    try { window.localStorage.setItem(STORE_KEY, lang); } catch (e) {}
  }
  function writeParam(lang) {
    try {
      var url = new URL(window.location.href);
      if (lang === DEFAULT) url.searchParams.delete("lang");
      else url.searchParams.set("lang", lang);
      history.replaceState(null, "", url.toString());
    } catch (e) {}
  }

  function load(lang) {
    if (cache[lang]) return Promise.resolve(cache[lang]);
    if (lang === DEFAULT) return Promise.resolve(null);
    return fetch(BASE + lang + ".json?v=" + BUILD, { cache: "no-cache" })
      .then(function (r) {
        if (!r.ok) throw new Error("i18n " + r.status);
        return r.json();
      })
      .then(function (d) { cache[lang] = d; return d; });
  }

  function setLang(lang, opts) {
    opts = opts || {};
    var mine = ++seq;
    if (LANGS.indexOf(lang) === -1) lang = DEFAULT;
    return load(lang)
      .then(function (dict) {
        if (mine !== seq) return; // 더 최근 요청이 있으면 무시
        current = lang;
        apply(dict);
        document.documentElement.lang = lang;
        if (select) select.value = lang;
        if (!opts.silent) { writeStore(lang); writeParam(lang); }
        document.dispatchEvent(new CustomEvent("bora:langchange", { detail: { lang: lang } }));
      })
      .catch(function () {
        if (mine !== seq) return;
        // 사전을 못 불러오면 한국어를 유지한다.
        current = DEFAULT;
        apply(null);
        document.documentElement.lang = DEFAULT;
        if (select) select.value = DEFAULT;
      });
  }

  function start() {
    collect();
    var initial = readParam() || readStore() || DEFAULT;
    if (select) {
      select.value = initial;
      select.addEventListener("change", function () { setLang(select.value); });
    }
    if (initial !== DEFAULT) setLang(initial, { silent: true });
    else document.documentElement.lang = DEFAULT;
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();

  window.BORA_I18N = {
    setLang: setLang,
    get lang() { return current; }
  };
})();
