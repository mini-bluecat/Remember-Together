// meds.js — a simple medication reminder list (name, time, note).
// Saved to rt.meds. It is a reminder list, not a medical device.
(function (global) {
  'use strict';

  var KEY = 'rt.meds';

  function lang() { return RTStorage.get('rt.lang', 'en'); }
  function t(k) {
    var l = lang();
    return (RTTranslations[l] && RTTranslations[l][k]) || RTTranslations.en[k] || k;
  }
  function el(id) { return global.document.getElementById(id); }

  function load() { return RTStorage.get(KEY, []) || []; }
  function save(list) { RTStorage.set(KEY, list); }

  function render() {
    var listEl = el('meds-list');
    var items = load();
    if (!listEl) return;
    listEl.innerHTML = '';

    if (!items.length) {
      var empty = global.document.createElement('p');
      empty.className = 'empty';
      empty.textContent = t('meds.empty');
      listEl.appendChild(empty);
      return;
    }

    items.forEach(function (m) {
      var li = global.document.createElement('li');
      li.className = 'med-item';

      var info = global.document.createElement('div');
      info.className = 'med-info';

      var name = global.document.createElement('div');
      name.className = 'med-name';
      name.textContent = m.name;
      info.appendChild(name);

      if (m.note) {
        var note = global.document.createElement('div');
        note.className = 'med-meta';
        note.textContent = m.note;
        info.appendChild(note);
      }

      var time = global.document.createElement('span');
      time.className = 'med-time';
      time.textContent = m.time;

      var rm = global.document.createElement('button');
      rm.type = 'button';
      rm.className = 'rm';
      rm.textContent = t('common.delete');
      rm.addEventListener('click', function () {
        var idx = items.indexOf(m);
        if (idx !== -1) items.splice(idx, 1);
        save(items);
        render();
      });

      li.appendChild(info);
      li.appendChild(time);
      li.appendChild(rm);
      listEl.appendChild(li);
    });
  }

  function add() {
    var name = (el('med-name').value || '').trim();
    var time = (el('med-time').value || '').trim();
    var note = (el('med-note').value || '').trim();
    if (!name || !time) return;

    var items = load();
    items.push({ id: 'm' + Date.now(), name: name, time: time, note: note });
    save(items);

    el('med-name').value = '';
    el('med-time').value = '';
    el('med-note').value = '';
    render();
  }

  function init() {
    var btn = el('meds-add');
    if (btn) btn.addEventListener('click', add);
    render();
  }

  global.document.addEventListener('rt:langchange', render);
  if (global.document.readyState === 'loading') {
    global.document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
