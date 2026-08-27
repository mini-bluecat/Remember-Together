// today.js — the "Today" board: a live clock, today's date, and a simple
// weather picker the person or caregiver can set. Weather saved to rt.weather.
(function (global) {
  'use strict';

  var KEY = 'rt.weather';

  var WEATHER = [
    { v: 'sunny', e: '☀️', label: { en: 'Sunny', zh: '晴朗' } },
    { v: 'cloudy', e: '☁️', label: { en: 'Cloudy', zh: '多雲' } },
    { v: 'rainy', e: '🌧️', label: { en: 'Rainy', zh: '下雨' } },
    { v: 'snow', e: '❄️', label: { en: 'Snowy', zh: '下雪' } }
  ];

  function lang() { return RTStorage.get('rt.lang', 'en'); }
  function L(bi) { return bi[lang()] || bi.en; }
  function el(id) { return global.document.getElementById(id); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function tick() {
    var clock = el('today-clock');
    if (!clock) return;
    var d = new Date();
    var h = d.getHours();
    var hh = h % 12;
    if (hh === 0) hh = 12;
    var ampm = h >= 12 ? 'PM' : 'AM';
    clock.innerHTML = hh + ':' + pad(d.getMinutes()) + ' <span class="ampm">' + ampm + '</span>';
  }

  function renderDate() {
    var dateEl = el('today-date');
    if (!dateEl) return;
    var d = new Date();
    var loc = lang() === 'zh' ? 'zh-Hant' : 'en-GB';
    dateEl.textContent = d.toLocaleDateString(loc, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  }

  function renderWeather() {
    var row = el('weather-row');
    var saved = RTStorage.get(KEY, 'sunny');
    if (!row) return;
    row.innerHTML = '';

    WEATHER.forEach(function (w) {
      var b = global.document.createElement('button');
      b.type = 'button';
      b.className = 'weather-btn' + (w.v === saved ? ' is-selected' : '');
      b.setAttribute('aria-pressed', w.v === saved ? 'true' : 'false');

      var em = global.document.createElement('span');
      em.className = 'em';
      em.textContent = w.e;
      var txt = global.document.createElement('span');
      txt.textContent = L(w.label);

      b.appendChild(em);
      b.appendChild(txt);
      b.addEventListener('click', function () {
        RTStorage.set(KEY, w.v);
        renderWeather();
      });
      row.appendChild(b);
    });
  }

  function init() {
    tick();
    global.setInterval(tick, 1000);
    renderDate();
    renderWeather();
  }

  global.document.addEventListener('rt:langchange', function () {
    renderDate();
    renderWeather();
  });
  if (global.document.readyState === 'loading') {
    global.document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
