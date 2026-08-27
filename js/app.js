// app.js — shared shell for every page: header/nav injection, and the three
// global controls (language, device/screen mode, large text). Preferences are
// remembered in localStorage via RTStorage.
(function (global) {
  'use strict';

  var LANG_KEY = 'rt.lang';
  var MODE_KEY = 'rt.mode';
  var LARGE_KEY = 'rt.largetext';

  function currentLang() { return RTStorage.get(LANG_KEY, 'en'); }
  function currentMode() { return RTStorage.get(MODE_KEY, 'computer'); }
  function currentLarge() { return RTStorage.get(LARGE_KEY, false); }

  // Swap every [data-i18n] element to the chosen language.
  function applyLanguage(lang) {
    var t = RTTranslations[lang] || RTTranslations.en;
    global.document.documentElement.setAttribute('lang', lang === 'zh' ? 'zh-Hant' : 'en');

    global.document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (t[key] != null) el.textContent = t[key];
    });
    global.document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (t[key] != null) el.setAttribute('placeholder', t[key]);
    });

    // The language button shows the language you can switch *to*.
    global.document.querySelectorAll('[data-lang-toggle]').forEach(function (btn) {
      btn.textContent = t['toggle.language'];
    });

    // Let feature scripts re-render dynamic (JS-built) content in the new language.
    global.document.dispatchEvent(new global.CustomEvent('rt:langchange', { detail: { lang: lang } }));
  }

  // Apply the chosen screen mode (Computer / Tablet / Phone).
  function applyMode(mode) {
    var body = global.document.body;
    body.classList.remove('mode-computer', 'mode-tablet', 'mode-phone');
    body.classList.add('mode-' + mode);

    global.document.querySelectorAll('[data-device]').forEach(function (btn) {
      var active = btn.getAttribute('data-device') === mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  // Toggle larger text on/off.
  function applyLarge(on) {
    global.document.documentElement.classList.toggle('large-text', on);

    global.document.querySelectorAll('[data-large-toggle]').forEach(function (btn) {
      var t = RTTranslations[currentLang()] || RTTranslations.en;
      btn.textContent = on ? t['toggle.largeText.on'] : t['toggle.largeText.off'];
    });
  }

  // Which page is this, for marking the active nav link.
  function currentPage() {
    var seg = global.location.pathname.split('/').pop();
    if (!seg || seg.indexOf('.html') === -1) return 'index.html';
    return seg;
  }

  function navLink(href, key, label) {
    var current = href === currentPage() ? ' aria-current="page"' : '';
    return '<a href="' + href + '"' + current + ' data-i18n="' + key + '">' + label + '</a>';
  }

  function headerHTML() {
    return '' +
      '<div class="header-bar">' +
      '  <a class="brand" href="index.html"><span data-i18n="brand.name">Remember Together</span></a>' +
      '  <nav class="site-nav" aria-label="Main navigation">' +
      navLink('index.html', 'nav.home', 'Home') +
      navLink('learn.html', 'nav.learn', 'Learn') +
      navLink('care.html', 'nav.care', 'Care tools') +
      navLink('quiz.html', 'nav.quiz', 'Quiz & Tests') +
      navLink('memory.html', 'nav.memory', 'Memory') +
      navLink('activities.html', 'nav.activities', 'Activities') +
      navLink('emergency.html', 'nav.emergency', 'Emergency') +
      '  </nav>' +
      '  <div class="controls">' +
      '    <button class="btn btn-ghost" type="button" data-large-toggle data-i18n="toggle.largeText.off">Larger text: Off</button>' +
      '    <button class="btn btn-ghost" type="button" data-lang-toggle>中文</button>' +
      '    <span class="device-label" data-i18n="device.label">Screen:</span>' +
      '    <button class="device-btn" type="button" data-device="computer" data-i18n="device.computer">Computer</button>' +
      '    <button class="device-btn" type="button" data-device="tablet" data-i18n="device.tablet">Tablet</button>' +
      '    <button class="device-btn" type="button" data-device="phone" data-i18n="device.phone">Phone</button>' +
      '  </div>' +
      '</div>';
  }

  function footerHTML() {
    return '' +
      '<p class="disclaimer-title" data-i18n="footer.disclaimer.title">Please note</p>' +
      '<p class="disclaimer" data-i18n="footer.disclaimer">This website gives general information. It is not medical advice. Always talk to a doctor or nurse about health decisions.</p>';
  }

  // Put the shared header/footer into each page's placeholders.
  function mountShared() {
    var headerEl = global.document.querySelector('[data-header]');
    var footerEl = global.document.querySelector('[data-footer]');
    if (headerEl) headerEl.innerHTML = headerHTML();
    if (footerEl) footerEl.innerHTML = footerHTML();
  }

  function bindControls() {
    global.document.querySelectorAll('[data-lang-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = currentLang() === 'en' ? 'zh' : 'en';
        RTStorage.set(LANG_KEY, next);
        applyLanguage(next);
        applyLarge(currentLarge()); // refresh the large-text label into the new language
      });
    });

    global.document.querySelectorAll('[data-device]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var mode = btn.getAttribute('data-device');
        RTStorage.set(MODE_KEY, mode);
        applyMode(mode);
      });
    });

    global.document.querySelectorAll('[data-large-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var on = !currentLarge();
        RTStorage.set(LARGE_KEY, on);
        applyLarge(on);
      });
    });
  }

  function init() {
    mountShared();
    applyLanguage(currentLang());
    applyMode(currentMode());
    applyLarge(currentLarge());
    bindControls();
  }

  if (global.document.readyState === 'loading') {
    global.document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
