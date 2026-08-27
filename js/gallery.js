// gallery.js — a reminiscence gallery: upload photos of favourite places and
// memories with a short note. Photos are compressed and saved to rt.gallery.
(function (global) {
  'use strict';

  var KEY = 'rt.gallery';
  var MAX_DIM = 500;

  function lang() { return RTStorage.get('rt.lang', 'en'); }
  function t(k) {
    var l = lang();
    return (RTTranslations[l] && RTTranslations[l][k]) || RTTranslations.en[k] || k;
  }
  function el(id) { return global.document.getElementById(id); }
  function load() { return RTStorage.get(KEY, []) || []; }
  function save(list) { RTStorage.set(KEY, list); }

  function render() {
    var grid = el('gallery-grid');
    var empty = el('gallery-empty');
    var items = load();
    if (!grid) return;
    grid.innerHTML = '';
    empty.hidden = items.length > 0;

    items.forEach(function (g) {
      var item = global.document.createElement('div');
      item.className = 'gallery-item';

      var img = global.document.createElement('img');
      img.src = g.img;
      img.alt = g.caption || '';
      item.appendChild(img);

      if (g.caption) {
        var cap = global.document.createElement('div');
        cap.className = 'gallery-caption';
        cap.textContent = g.caption;
        item.appendChild(cap);
      }

      var rm = global.document.createElement('button');
      rm.type = 'button';
      rm.className = 'rm';
      rm.textContent = t('common.delete');
      rm.addEventListener('click', function () {
        var idx = items.indexOf(g);
        if (idx !== -1) items.splice(idx, 1);
        save(items);
        render();
      });
      item.appendChild(rm);

      grid.appendChild(item);
    });
  }

  function add() {
    var fileInput = el('gallery-file');
    if (!fileInput.files || !fileInput.files.length) return;

    RTStorage.compressImage(fileInput.files[0], MAX_DIM, function (dataUrl) {
      if (!dataUrl) return;
      var items = load();
      items.push({
        id: 'g' + Date.now(),
        img: dataUrl,
        caption: (el('gallery-caption-input').value || '').trim()
      });
      save(items);
      fileInput.value = '';
      el('gallery-caption-input').value = '';
      render();
    });
  }

  function init() {
    var btn = el('gallery-add');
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
