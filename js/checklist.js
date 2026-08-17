// checklist.js — editable home safety checklist. Default items are translated;
// the caregiver can add and delete their own items. Saved to rt.checklist.
(function (global) {
  'use strict';

  var KEY = 'rt.checklist';

  var DEFAULTS = [
    { en: 'Clear paths of clutter and loose wires', zh: '清理通道上的雜物和鬆散電線' },
    { en: 'Remove or tape down loose rugs', zh: '移除或固定鬆散的地毯' },
    { en: 'Add night lights in the hall and bathroom', zh: '在走廊和浴室加裝夜燈' },
    { en: 'Keep medicines and cleaning items locked away', zh: '將藥物和清潔用品鎖好' },
    { en: 'Mark hot and cold taps clearly', zh: '清楚標示冷熱水龍頭' },
    { en: 'Install grab bars in the bathroom', zh: '在浴室安裝扶手' },
    { en: 'Keep floors dry and non-slip', zh: '保持地面乾爽防滑' },
    { en: 'Keep a list of emergency numbers by the phone', zh: '在電話旁放一張緊急電話清單' }
  ];

  function lang() { return RTStorage.get('rt.lang', 'en'); }
  function L(bi) { return bi[lang()] || bi.en; }
  function t(k) {
    var l = lang();
    return (RTTranslations[l] && RTTranslations[l][k]) || RTTranslations.en[k] || k;
  }
  function el(id) { return global.document.getElementById(id); }

  function load() {
    var data = RTStorage.get(KEY, null);
    if (data && Array.isArray(data)) return data;
    return DEFAULTS.map(function (d, i) {
      return { id: 'd' + i, key: i, done: false, custom: false };
    });
  }

  function save(list) { RTStorage.set(KEY, list); }

  function itemText(item) {
    return item.custom ? item.text : L(DEFAULTS[item.key]);
  }

  function render() {
    var listEl = el('checklist-list');
    var items = load();
    if (!listEl) return;
    listEl.innerHTML = '';

    items.forEach(function (item) {
      var li = global.document.createElement('li');
      li.className = 'check-item' + (item.done ? ' done' : '');

      var box = global.document.createElement('input');
      box.type = 'checkbox';
      box.checked = !!item.done;
      box.addEventListener('change', function () {
        item.done = box.checked;
        li.classList.toggle('done', item.done);
        save(items);
      });

      var label = global.document.createElement('label');
      label.textContent = itemText(item);

      var rm = global.document.createElement('button');
      rm.type = 'button';
      rm.className = 'rm';
      rm.textContent = t('common.delete');
      rm.addEventListener('click', function () {
        var idx = items.indexOf(item);
        if (idx !== -1) items.splice(idx, 1);
        save(items);
        render();
      });

      li.appendChild(box);
      li.appendChild(label);
      li.appendChild(rm);
      listEl.appendChild(li);
    });
  }

  function add() {
    var input = el('checklist-input');
    var val = (input.value || '').trim();
    if (!val) return;
    var items = load();
    items.push({ id: 'c' + Date.now(), text: val, done: false, custom: true });
    save(items);
    input.value = '';
    render();
  }

  function init() {
    var btn = el('checklist-add');
    var input = el('checklist-input');
    if (btn) btn.addEventListener('click', add);
    if (input) input.addEventListener('keydown', function (e) { if (e.key === 'Enter') add(); });
    render();
  }

  global.document.addEventListener('rt:langchange', render);
  if (global.document.readyState === 'loading') {
    global.document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
