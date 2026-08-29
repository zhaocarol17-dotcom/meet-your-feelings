// Language provider: EN / ZH switch via <html> class + localStorage.
// Visible-text switching is handled purely by CSS (.en / .zh spans),
// so content stays in the HTML and the page is readable even without JS.
(function () {
  'use strict';

  var STORAGE_KEY = 'feelings-language';
  var DEFAULT = 'zh';

  function syncAttributes(lang) {
    document.querySelectorAll('[data-label-en][data-label-zh]').forEach(function (el) {
      el.setAttribute('aria-label', lang === 'en' ? el.dataset.labelEn : el.dataset.labelZh);
    });
    document.querySelectorAll('[data-alt-en][data-alt-zh]').forEach(function (el) {
      el.setAttribute('alt', lang === 'en' ? el.dataset.altEn : el.dataset.altZh);
    });
    document.querySelectorAll('[data-placeholder-en][data-placeholder-zh]').forEach(function (el) {
      el.setAttribute('placeholder', lang === 'en' ? el.dataset.placeholderEn : el.dataset.placeholderZh);
    });
  }

  function apply(lang) {
    var html = document.documentElement;
    html.classList.remove('lang-en', 'lang-zh');
    html.classList.add('lang-' + lang);
    html.setAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en');
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      var active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    syncAttributes(lang);
    document.dispatchEvent(new CustomEvent('languagechange', { detail: { lang: lang } }));
  }

  function getInitial() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'zh') return saved;
    } catch (e) {}
    return DEFAULT;
  }

  function setLanguage(lang) {
    apply(lang);
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
  }

  function init() {
    apply(getInitial());
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLanguage(btn.getAttribute('data-lang'));
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
