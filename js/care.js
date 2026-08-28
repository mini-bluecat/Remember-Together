// care.js — caregiver tools: a blank daily checklist the caregiver fills in,
// medication reminders with time-of-day checkboxes, and a searchable
// "what to do when…" guide. Saved under rt.checklist / rt.meds.
(function (global) {
  'use strict';

  var CHECK_KEY = 'rt.checklist';
  var MEDS_KEY = 'rt.meds';

  var TIME_SLOTS = [
    ['morning', 'care.meds.morning'],
    ['noon', 'care.meds.noon'],
    ['afternoon', 'care.meds.afternoon'],
    ['night', 'care.meds.night']
  ];

  var SITUATIONS = [
    { t: 'care.when.1.t', p: 'care.when.1.p' },
    { t: 'care.when.2.t', p: 'care.when.2.p' },
    { t: 'care.when.3.t', p: 'care.when.3.p' },
    { t: 'care.when.4.t', p: 'care.when.4.p' },
    { t: 'care.when.5.t', p: 'care.when.5.p' }
  ];

  function lang() { return RTStorage.get('rt.lang', 'en'); }
  function t(k) {
    var l = lang();
    return (RTTranslations[l] && RTTranslations[l][k]) || RTTranslations.en[k] || k;
  }
  function el(id) { return global.document.getElementById(id); }

  function loadChecks() { return RTStorage.get(CHECK_KEY, []); }
  function saveChecks(list) { RTStorage.set(CHECK_KEY, list); }

  function loadMeds() { return RTStorage.get(MEDS_KEY, []); }
  function saveMeds(list) { RTStorage.set(MEDS_KEY, list); }

  // ---- Daily checklist (starts empty; the caregiver adds their own tasks) ----
  function renderChecks() {
    var host = el('checklist');
    if (!host) return;
    var list = loadChecks();
    host.innerHTML = '';

    if (!list.length) {
      var p = global.document.createElement('p');
      p.className = 'empty';
      p.textContent = t('care.checklist.empty');
      host.appendChild(p);
      return;
    }

    list.forEach(function (item) {
      var row = global.document.createElement('div');
      row.className = 'check-item' + (item.done ? ' done' : '');

      var cb = global.document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = !!item.done;
      cb.addEventListener('change', function () {
        item.done = cb.checked;
        saveChecks(list);
        renderChecks();
      });

      var label = global.document.createElement('label');
      label.textContent = item.text;

      var rm = global.document.createElement('button');
      rm.type = 'button';
      rm.className = 'remove';
      rm.textContent = '✕';
      rm.setAttribute('aria-label', t('care.meds.delete'));
      rm.addEventListener('click', function () {
        var idx = list.indexOf(item);
        if (idx > -1) list.splice(idx, 1);
        saveChecks(list);
        renderChecks();
      });

      row.appendChild(cb);
      row.appendChild(label);
      row.appendChild(rm);
      host.appendChild(row);
    });
  }

  function initChecklist() {
    var add = el('checklist-add');
    var input = el('checklist-input');
    if (add && input) {
      add.addEventListener('click', function () {
        var val = input.value.trim();
        if (!val) return;
        var list = loadChecks();
        list.push({ id: 'x' + Date.now(), text: val, done: false });
        saveChecks(list);
        input.value = '';
        renderChecks();
      });
    }
    renderChecks();
  }

  // ---- Medication reminders ----
  function renderMeds() {
    var host = el('meds-list');
    if (!host) return;
    var list = loadMeds();
    host.innerHTML = '';

    if (!list.length) {
      var p = global.document.createElement('p');
      p.className = 'empty';
      p.textContent = t('care.meds.empty');
      host.appendChild(p);
      return;
    }

    list.forEach(function (m) {
      var row = global.document.createElement('div');
      row.className = 'med-item';

      var info = global.document.createElement('div');
      info.className = 'med-info';

      var name = global.document.createElement('div');
      name.className = 'med-name';
      name.textContent = m.name;
      info.appendChild(name);

      if (m.times && m.times.length) {
        var chips = global.document.createElement('div');
        chips.className = 'chips';
        TIME_SLOTS.forEach(function (slot) {
          if (m.times.indexOf(slot[0]) === -1) return;
          var c = global.document.createElement('span');
          c.className = 'chip';
          c.textContent = t(slot[1]);
          chips.appendChild(c);
        });
        info.appendChild(chips);
      }

      var rm = global.document.createElement('button');
      rm.type = 'button';
      rm.className = 'btn btn-ghost btn-sm';
      rm.textContent = t('care.meds.delete');
      rm.addEventListener('click', function () {
        var idx = list.indexOf(m);
        if (idx > -1) list.splice(idx, 1);
        saveMeds(list);
        renderMeds();
      });

      row.appendChild(info);
      row.appendChild(rm);
      host.appendChild(row);
    });
  }

  function initMeds() {
    var add = el('meds-add');
    var name = el('meds-name');
    if (!add || !name) return;

    function readTimes() {
      var sel = [];
      TIME_SLOTS.forEach(function (slot) {
        var box = el('meds-time-' + slot[0]);
        if (box && box.checked) sel.push(slot[0]);
      });
      return sel;
    }

    add.addEventListener('click', function () {
      var n = name.value.trim();
      if (!n) return;
      var list = loadMeds();
      list.push({ id: 'm' + Date.now(), name: n, times: readTimes() });
      saveMeds(list);
      name.value = '';
      TIME_SLOTS.forEach(function (slot) {
        var box = el('meds-time-' + slot[0]);
        if (box) box.checked = false;
      });
      renderMeds();
    });

    renderMeds();
  }

  // ---- What to do when… ----
  function renderSituations(filter) {
    var host = el('when-list');
    if (!host) return;
    host.innerHTML = '';
    var q = (filter || '').toLowerCase();
    var shown = 0;

    SITUATIONS.forEach(function (s) {
      var title = t(s.t);
      var body = t(s.p);
      if (q && (title + ' ' + body).toLowerCase().indexOf(q) === -1) return;
      shown++;

      var box = global.document.createElement('div');
      box.className = 'situation';
      var h = global.document.createElement('h3');
      h.textContent = title;
      var p = global.document.createElement('p');
      p.textContent = body;
      box.appendChild(h);
      box.appendChild(p);
      host.appendChild(box);
    });

    if (!shown) {
      var none = global.document.createElement('p');
      none.className = 'empty';
      none.textContent = t('care.when.none');
      host.appendChild(none);
    }
  }

  function initWhen() {
    var search = el('when-search');
    if (search) search.addEventListener('input', function () { renderSituations(search.value); });
    renderSituations('');
  }

  function init() {
    initChecklist();
    initMeds();
    initWhen();
  }

  global.document.addEventListener('rt:langchange', function () {
    renderChecks();
    renderMeds();
    renderSituations(el('when-search') ? el('when-search').value : '');
  });

  if (global.document.readyState === 'loading') {
    global.document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
