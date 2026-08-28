// games.js — two gentle games: a memory match (find the emoji pairs) and a
// "What is this?" word game. No scoring pressure, just soft praise.
(function (global) {
  'use strict';

  function lang() { return RTStorage.get('rt.lang', 'en'); }
  function L(bi) { return bi[lang()] || bi.en; }
  function t(k) {
    var l = lang();
    return (RTTranslations[l] && RTTranslations[l][k]) || RTTranslations.en[k] || k;
  }
  function el(id) { return global.document.getElementById(id); }

  // ----- Memory match -----
  var PAIRS = [
    { e: '🐶', label: { en: 'Dog', zh: '狗' } },
    { e: '🐱', label: { en: 'Cat', zh: '貓' } },
    { e: '🌼', label: { en: 'Flower', zh: '花' } },
    { e: '🍎', label: { en: 'Apple', zh: '蘋果' } },
    { e: '⭐', label: { en: 'Star', zh: '星星' } },
    { e: '🌳', label: { en: 'Tree', zh: '樹' } }
  ];

  var deck = [];
  var first = null;
  var lock = false;
  var matched = 0;
  var moves = 0;

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function buildDeck() {
    var cards = [];
    PAIRS.forEach(function (p, i) {
      cards.push({ key: i, e: p.e });
      cards.push({ key: i, e: p.e });
    });
    deck = shuffle(cards);
    first = null;
    lock = false;
    matched = 0;
    moves = 0;
  }

  function renderMatch() {
    var grid = el('match-grid');
    var movesEl = el('match-moves');
    var doneEl = el('match-done');
    if (!grid) return;
    grid.innerHTML = '';
    movesEl.textContent = moves;
    doneEl.hidden = matched < PAIRS.length;

    deck.forEach(function (c, i) {
      var b = global.document.createElement('button');
      b.type = 'button';
      b.className = 'match-card' +
        (c.matched ? ' is-matched' : '') +
        (c.flipped ? ' is-flipped' : '');
      b.setAttribute('aria-label', 'Card ' + (i + 1));

      var back = global.document.createElement('span');
      back.className = 'match-back';
      back.textContent = '?';
      var face = global.document.createElement('span');
      face.className = 'match-face';
      face.textContent = c.e;

      b.appendChild(back);
      b.appendChild(face);

      b.addEventListener('click', function () { flip(b, i); });
      grid.appendChild(b);
    });
  }

  function flip(btn, i) {
    if (lock || matched >= PAIRS.length) return;
    var c = deck[i];
    if (c.matched || c.flipped) return;

    c.flipped = true;
    btn.classList.add('is-flipped');

    if (first === null) {
      first = { btn: btn, i: i };
      return;
    }

    moves++;
    el('match-moves').textContent = moves;

    var a = deck[first.i];
    var b = deck[i];

    if (a.key === b.key) {
      a.matched = b.matched = true;
      matched++;
      first.btn.classList.remove('is-flipped');
      first.btn.classList.add('is-matched');
      btn.classList.remove('is-flipped');
      btn.classList.add('is-matched');
      first = null;
      if (matched >= PAIRS.length) el('match-done').hidden = false;
      return;
    }

    // Not a match: flip both back after a short pause.
    lock = true;
    var f = first;
    global.setTimeout(function () {
      a.flipped = false;
      b.flipped = false;
      f.btn.classList.remove('is-flipped');
      btn.classList.remove('is-flipped');
      first = null;
      lock = false;
    }, 900);
  }

  function newMatch() {
    buildDeck();
    renderMatch();
  }

  // ----- Word game -----
  var WORDS = [
    { e: '🐶', word: { en: 'Dog', zh: '狗' }, wrong: [{ en: 'Cat', zh: '貓' }, { en: 'Bird', zh: '鳥' }] },
    { e: '🍎', word: { en: 'Apple', zh: '蘋果' }, wrong: [{ en: 'Banana', zh: '香蕉' }, { en: 'Carrot', zh: '紅蘿蔔' }] },
    { e: '🌧️', word: { en: 'Rain', zh: '下雨' }, wrong: [{ en: 'Snow', zh: '下雪' }, { en: 'Wind', zh: '風' }] },
    { e: '🌞', word: { en: 'Sun', zh: '太陽' }, wrong: [{ en: 'Moon', zh: '月亮' }, { en: 'Star', zh: '星星' }] },
    { e: '🏠', word: { en: 'House', zh: '房子' }, wrong: [{ en: 'Tree', zh: '樹' }, { en: 'Car', zh: '車' }] },
    { e: '🚗', word: { en: 'Car', zh: '車' }, wrong: [{ en: 'Bus', zh: '巴士' }, { en: 'Boat', zh: '船' }] }
  ];

  var wIndex = 0;
  var wOrder = [];

  function buildWordOrder() {
    wOrder = shuffle(WORDS.map(function (_, i) { return i; }));
    wIndex = 0;
  }

  function renderWord() {
    var wrap = el('word-card');
    var msg = el('word-msg');
    if (!wrap) return;
    wrap.innerHTML = '';
    if (msg) { msg.textContent = ''; msg.classList.remove('is-good'); }

    var w = WORDS[wOrder[wIndex]];
    var choices = shuffle([w.word].concat(w.wrong));

    var em = global.document.createElement('div');
    em.className = 'word-emoji';
    em.textContent = w.e;
    wrap.appendChild(em);

    var opts = global.document.createElement('div');
    opts.className = 'bigopts';

    choices.forEach(function (c) {
      var b = global.document.createElement('button');
      b.type = 'button';
      b.className = 'bigopt';
      b.textContent = L(c);
      b.addEventListener('click', function () {
        if (c === w.word) {
          if (msg) { msg.textContent = t('games.word.correct'); msg.classList.add('is-good'); }
          global.setTimeout(function () { nextWord(); }, 900);
        } else {
          if (msg) msg.textContent = t('games.word.try');
        }
      });
      opts.appendChild(b);
    });
    wrap.appendChild(opts);
  }

  function nextWord() {
    wIndex = (wIndex + 1) % wOrder.length;
    renderWord();
  }

  function init() {
    buildDeck();
    renderMatch();
    var newBtn = el('match-new');
    if (newBtn) newBtn.addEventListener('click', newMatch);

    buildWordOrder();
    renderWord();
  }

  global.document.addEventListener('rt:langchange', function () {
    renderMatch();
    renderWord();
  });

  if (global.document.readyState === 'loading') {
    global.document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
