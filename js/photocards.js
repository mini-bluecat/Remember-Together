// photocards.js — custom photo memory cards: upload a photo of a loved one,
// add their name and relationship. Photos are compressed and saved to rt.photos.
(function (global) {
  'use strict';

  var KEY = 'rt.photos';
  var MAX_DIM = 400;

  function lang() { return RTStorage.get('rt.lang', 'en'); }
  function t(k) {
    var l = lang();
    return (RTTranslations[l] && RTTranslations[l][k]) || RTTranslations.en[k] || k;
  }
  function el(id) { return global.document.getElementById(id); }
  function load() { return RTStorage.get(KEY, []) || []; }
  function save(list) { RTStorage.set(KEY, list); }

  function render() {
    var grid = el('photo-grid');
    var empty = el('photo-empty');
    var items = load();
    if (!grid) return;
    grid.innerHTML = '';
    empty.hidden = items.length > 0;

    items.forEach(function (c) {
      var card = global.document.createElement('div');
      card.className = 'photo-card';

      var img = global.document.createElement('img');
      img.src = c.img;
      img.alt = c.name;
      card.appendChild(img);

      var body = global.document.createElement('div');
      body.className = 'photo-body';

      var name = global.document.createElement('div');
      name.className = 'photo-name';
      name.textContent = c.name;
      body.appendChild(name);

      if (c.relationship) {
        var rel = global.document.createElement('div');
        rel.className = 'photo-rel';
        rel.textContent = c.relationship;
        body.appendChild(rel);
      }

      var rm = global.document.createElement('button');
      rm.type = 'button';
      rm.className = 'rm';
      rm.textContent = t('common.delete');
      rm.addEventListener('click', function () {
        var idx = items.indexOf(c);
        if (idx !== -1) items.splice(idx, 1);
        save(items);
        render();
      });
      body.appendChild(rm);

      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  function add() {
    var fileInput = el('photo-file');
    var name = (el('photo-name').value || '').trim();
    if (!fileInput.files || !fileInput.files.length) return;
    if (!name) return;

    RTStorage.compressImage(fileInput.files[0], MAX_DIM, function (dataUrl) {
      if (!dataUrl) return;
      var items = load();
      items.push({
        id: 'p' + Date.now(),
        img: dataUrl,
        name: name,
        relationship: (el('photo-rel').value || '').trim()
      });
      save(items);
      fileInput.value = '';
      el('photo-name').value = '';
      el('photo-rel').value = '';
      render();
    });
  }

  function init() {
    var btn = el('photo-add');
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
