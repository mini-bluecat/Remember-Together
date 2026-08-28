// app.js — shared shell: builds the header (brand, language + large-text
// toggles, navigation) and footer, and applies language / large-text settings.
// Feature scripts listen for the "rt:langchange" event to re-render their text.
(function (global) {
  'use strict';

  var LANG_KEY = 'rt.lang';
  var LARGE_KEY = 'rt.largetext';

  function lang() { return RTStorage.get(LANG_KEY, 'en'); }
  function setLang(l) {
    RTStorage.set(LANG_KEY, l);
    applyLang();
    global.document.dispatchEvent(new global.CustomEvent('rt:langchange'));
  }

  function t(k) {
    var l = lang();
    return (RTTranslations[l] && RTTranslations[l][k]) || RTTranslations.en[k] || k;
  }

  function applyLang() {
    var l = lang();
    global.document.documentElement.lang = l === 'zh' ? 'zh-Hant' : 'en';

    var nodes = global.document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].textContent = t(nodes[i].getAttribute('data-i18n'));
    }

    var ph = global.document.querySelectorAll('[data-i18n-placeholder]');
    for (var j = 0; j < ph.length; j++) {
      ph[j].setAttribute('placeholder', t(ph[j].getAttribute('data-i18n-placeholder')));
    }

    var lb = global.document.getElementById('lang-toggle');
    if (lb) lb.textContent = l === 'en' ? '中文' : 'English';
  }

  function applyLarge() {
    var on = !!RTStorage.get(LARGE_KEY, false);
    global.document.documentElement.classList.toggle('large-text', on);
    var btn = global.document.getElementById('large-toggle');
    if (btn) btn.textContent = t(on ? 'ui.largetext.off' : 'ui.largetext.on');
  }

  var NAV = [
    ['index.html', 'nav.home'],
    ['learn.html', 'nav.learn'],
    ['care.html', 'nav.care'],
    ['quiz.html', 'nav.quiz'],
    ['activities.html', 'nav.activities'],
    ['emergency.html', 'nav.emergency']
  ];

  function buildHeader() {
    var host = global.document.querySelector('[data-header]');
    if (!host) return;

    // Brand
    var brand = global.document.createElement('a');
    brand.className = 'brand';
    brand.href = 'index.html';
    brand.setAttribute('data-i18n', 'site.title');
    brand.textContent = t('site.title');
    host.appendChild(brand);

    // Controls (language + large text)
    var controls = global.document.createElement('div');
    controls.className = 'header-controls';

    var lb = global.document.createElement('button');
    lb.type = 'button';
    lb.id = 'lang-toggle';
    lb.className = 'btn btn-ghost btn-sm';
    lb.setAttribute('aria-label', 'Language');
    lb.textContent = lang() === 'en' ? '中文' : 'English';
    lb.addEventListener('click', function () { setLang(lang() === 'en' ? 'zh' : 'en'); });

    var lt = global.document.createElement('button');
    lt.type = 'button';
    lt.id = 'large-toggle';
    lt.className = 'btn btn-ghost btn-sm';
    lt.setAttribute('aria-label', 'Text size');
    lt.textContent = t('ui.largetext.on');
    lt.addEventListener('click', function () {
      RTStorage.set(LARGE_KEY, !RTStorage.get(LARGE_KEY, false));
      applyLarge();
    });

    controls.appendChild(lb);
    controls.appendChild(lt);
    host.appendChild(controls);

    // Navigation
    var nav = global.document.createElement('nav');
    nav.className = 'site-nav';
    nav.setAttribute('aria-label', t('ui.menu'));
    var current = global.location.pathname.split('/').pop() || 'index.html';
    NAV.forEach(function (pair) {
      var a = global.document.createElement('a');
      a.href = pair[0];
      a.setAttribute('data-i18n', pair[1]);
      a.textContent = t(pair[1]);
      if (pair[0] === current) a.setAttribute('aria-current', 'page');
      nav.appendChild(a);
    });
    host.appendChild(nav);
  }

  function buildFooter() {
    var host = global.document.querySelector('[data-footer]');
    if (!host) return;

    var p = global.document.createElement('p');
    p.className = 'disclaimer';
    p.setAttribute('data-i18n', 'footer.disclaimer');
    p.textContent = t('footer.disclaimer');
    host.appendChild(p);

    var small = global.document.createElement('p');
    small.className = 'foot-note';
    small.setAttribute('data-i18n', 'footer.school');
    small.textContent = t('footer.school');
    host.appendChild(small);
  }

  function init() {
    buildHeader();
    buildFooter();
    applyLang();
    applyLarge();
  }

  if (global.document.readyState === 'loading') {
    global.document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
