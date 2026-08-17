// planner.js — a simple daily routine planner split into morning, afternoon
// and evening. Activities are saved to rt.planner.
(function (global) {
  'use strict';

  var KEY = 'rt.planner';
  var SECTIONS = ['morning', 'afternoon', 'evening'];

  function lang() { return RTStorage.get('rt.lang', 'en'); }
  function t(k) {
    var l = lang();
    return (RTTranslations[l] && RTTranslations[l][k]) || RTTranslations.en[k] || k;
  }
  function el(id) { return global.document.getElementById(id); }

  function load() {
    var d = RTStorage.get(KEY, null);
    if (d && d.morning && d.afternoon && d.evening) return d;
    return { morning: [], afternoon: [], evening: [] };
  }
  function save(d) { RTStorage.set(KEY, d); }

  function renderSection(section) {
    var listEl = el('planner-' + section);
    if (!listEl) return;
    var data = load();
    listEl.innerHTML = '';

    data[section].forEach(function (text) {
      var li = global.document.createElement('li');

      var span = global.document.createElement('span');
      span.textContent = text;

      var rm = global.document.createElement('button');
      rm.type = 'button';
      rm.className = 'rm';
      rm.textContent = t('common.delete');
      rm.addEventListener('click', function () {
        var d = load();
        var idx = d[section].indexOf(text);
        if (idx !== -1) d[section].splice(idx, 1);
        save(d);
        renderSection(section);
      });

      li.appendChild(span);
      li.appendChild(rm);
      listEl.appendChild(li);
    });
  }

  function render() { SECTIONS.forEach(renderSection); }

  function add(section) {
    var input = el('planner-input-' + section);
    var val = (input.value || '').trim();
    if (!val) return;
    var d = load();
    d[section].push(val);
    save(d);
    input.value = '';
    renderSection(section);
  }

  function init() {
    SECTIONS.forEach(function (section) {
      var btn = global.document.querySelector('[data-add="' + section + '"]');
      var input = el('planner-input-' + section);
      if (btn) btn.addEventListener('click', function () { add(section); });
      if (input) input.addEventListener('keydown', function (e) { if (e.key === 'Enter') add(section); });
    });
    render();
  }

  global.document.addEventListener('rt:langchange', render);
  if (global.document.readyState === 'loading') {
    global.document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
