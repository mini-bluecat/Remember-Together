// mood.js — "How do you feel today?": a gentle, one-tap mood board for the
// person living with dementia. Five big faces. Saved to rt.feelings.
(function (global) {
  'use strict';

  var KEY = 'rt.feelings';

  var MOODS = [
    { v: 'happy', e: '😊', label: { en: 'Happy', zh: '開心' } },
    { v: 'calm', e: '😌', label: { en: 'Calm', zh: '平靜' } },
    { v: 'tired', e: '😴', label: { en: 'Tired', zh: '疲倦' } },
    { v: 'sad', e: '😢', label: { en: 'Sad', zh: '難過' } },
    { v: 'worried', e: '😟', label: { en: 'Worried', zh: '擔心' } }
  ];

  var today = '';
  var chosen = null;

  function lang() { return RTStorage.get('rt.lang', 'en'); }
  function L(bi) { return bi[lang()] || bi.en; }
  function t(k) {
    var l = lang();
    return (RTTranslations[l] && RTTranslations[l][k]) || RTTranslations.en[k] || k;
  }
  function el(id) { return global.document.getElementById(id); }
  function load() { return RTStorage.get(KEY, []) || []; }
  function save(list) { RTStorage.set(KEY, list); }
  function moodOf(v) {
    for (var i = 0; i < MOODS.length; i++) if (MOODS[i].v === v) return MOODS[i];
    return MOODS[0];
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function todayStr() {
    var d = new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  function render() {
    var wrap = el('mood-opts');
    if (!wrap) return;
    wrap.innerHTML = '';

    MOODS.forEach(function (m) {
      var b = global.document.createElement('button');
      b.type = 'button';
      b.className = 'bigopt' + (m.v === chosen ? ' is-selected' : '');
      b.setAttribute('aria-pressed', m.v === chosen ? 'true' : 'false');

      var em = global.document.createElement('span');
      em.className = 'em';
      em.textContent = m.e;
      var txt = global.document.createElement('span');
      txt.textContent = L(m.label);

      b.appendChild(em);
      b.appendChild(txt);
      b.addEventListener('click', function () {
        chosen = m.v;
        var list = load().filter(function (e) { return e.date !== today; });
        list.push({ date: today, mood: m.v });
        save(list);
        render();
        renderHistory();
      });
      wrap.appendChild(b);
    });

    el('mood-done').hidden = !chosen;
    el('mood-again').hidden = !chosen;
  }

  function renderHistory() {
    var ul = el('mood-history');
    if (!ul) return;
    ul.innerHTML = '';
    var list = load().slice().reverse();

    if (!list.length) {
      var empty = global.document.createElement('li');
      empty.className = 'empty';
      empty.textContent = t('mood.history.empty');
      ul.appendChild(empty);
      return;
    }

    list.slice(0, 7).forEach(function (entry) {
      var li = global.document.createElement('li');
      var m = moodOf(entry.mood);

      var date = global.document.createElement('span');
      date.className = 'date';
      date.textContent = entry.date;
      var em = global.document.createElement('span');
      em.className = 'em';
      em.textContent = m.e;
      var lab = global.document.createElement('span');
      lab.textContent = L(m.label);

      li.appendChild(date);
      li.appendChild(em);
      li.appendChild(lab);
      ul.appendChild(li);
    });
  }

  function init() {
    today = todayStr();
    var entry = null;
    load().forEach(function (e) { if (e.date === today) entry = e; });
    chosen = entry ? entry.mood : null;
    render();
    renderHistory();
  }

  global.document.addEventListener('rt:langchange', function () {
    render();
    renderHistory();
  });
  if (global.document.readyState === 'loading') {
    global.document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
