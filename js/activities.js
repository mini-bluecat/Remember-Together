// activities.js — gentle activities for the person living with dementia:
// a mood check (with a 3-day history), writing practice, simple games
// (memory match and "what is this?"), and music & memory.
(function (global) {
  'use strict';

  var MOOD_KEY = 'rt.mood';

  var MOODS = [
    ['great', '😊', 'mood.1'],
    ['good', '🙂', 'mood.2'],
    ['okay', '😐', 'mood.3'],
    ['low', '😟', 'mood.4'],
    ['sad', '😢', 'mood.5']
  ];

  var SENTENCES = [
    { en: 'Today is a good day.', zh: '今天是一個好日子。' },
    { en: 'I am safe and loved.', zh: '我是安全的，也是被愛的。' },
    { en: 'Thank you for being here.', zh: '謝謝你在這裡。' },
    { en: 'We take it one day at a time.', zh: '我們一天一天地過。' }
  ];

  var SONGS = [
    { en: 'Moon River', zh: '月河' },
    { en: 'What a Wonderful World', zh: '多麼美好的世界' },
    { en: 'Amazing Grace', zh: '奇異恩典' },
    { en: 'The Moon Represents My Heart', zh: '月亮代表我的心' },
    { en: 'Sweet as Honey', zh: '甜蜜蜜' },
    { en: 'Jasmine Flower', zh: '茉莉花' }
  ];

  var MATCH_EMOJIS = ['🍎', '🐶', '🌸', '⭐', '🐟', '🎵'];

  var WHATIS_ITEMS = [
    { emoji: '🍎', label: { en: 'Apple', zh: '蘋果' } },
    { emoji: '🐶', label: { en: 'Dog', zh: '狗' } },
    { emoji: '🌳', label: { en: 'Tree', zh: '樹' } },
    { emoji: '☕', label: { en: 'Cup of tea', zh: '茶杯' } },
    { emoji: '🚗', label: { en: 'Car', zh: '汽車' } },
    { emoji: '🏠', label: { en: 'House', zh: '房子' } },
    { emoji: '🌸', label: { en: 'Flower', zh: '花' } },
    { emoji: '🌙', label: { en: 'Moon', zh: '月亮' } },
    { emoji: '🐟', label: { en: 'Fish', zh: '魚' } },
    { emoji: '⚽', label: { en: 'Ball', zh: '球' } }
  ];

  var sentenceIndex = 0;
  var matchCards = [];
  var matchOpen = [];
  var matchMoves = 0;
  var matchLock = false;
  var matchPairs = 0;
  var whatisTarget = null;
  var whatisChoices = [];
  var whatisOrder = [];

  function lang() { return RTStorage.get('rt.lang', 'en'); }
  function t(k) {
    var l = lang();
    return (RTTranslations[l] && RTTranslations[l][k]) || RTTranslations.en[k] || k;
  }
  function L(bi) { return bi[lang()] || bi.en; }
  function el(id) { return global.document.getElementById(id); }

  function today() {
    var d = new Date();
    return dayKey(d);
  }
  function dayKey(d) {
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }
  function moodByKey(key) {
    for (var i = 0; i < MOODS.length; i++) if (MOODS[i][0] === key) return MOODS[i];
    return null;
  }
  function indices(n) {
    var a = [];
    for (var i = 0; i < n; i++) a.push(i);
    return a;
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  // ---- Mood check ----
  function renderMoodHistory() {
    var host = el('mood-history');
    if (!host) return;
    var saved = RTStorage.get(MOOD_KEY, {});

    var days = [];
    for (var i = 0; i < 3; i++) {
      var d = new Date();
      d.setDate(d.getDate() - i);
      days.push({ key: dayKey(d), rel: i });
    }

    var any = false;
    for (var k = 0; k < days.length; k++) if (saved[days[k].key]) any = true;

    if (!any) { host.hidden = true; host.innerHTML = ''; return; }
    host.hidden = false;
    host.innerHTML = '';

    var h = global.document.createElement('h3');
    h.textContent = t('mood.history.h');
    host.appendChild(h);

    var list = global.document.createElement('div');
    list.className = 'mood-history-list';

    days.forEach(function (d) {
      var mood = moodByKey(saved[d.key]);
      var relLabel = d.rel === 0 ? t('mood.history.today') : (d.rel === 1 ? t('mood.history.yesterday') : t('mood.history.before'));

      var item = global.document.createElement('div');
      item.className = 'mood-history-item';

      var rel = global.document.createElement('span');
      rel.className = 'rel';
      rel.textContent = relLabel;

      var face = global.document.createElement('span');
      face.className = 'face';
      face.textContent = mood ? mood[1] : '·';

      item.appendChild(rel);
      item.appendChild(face);
      list.appendChild(item);
    });

    host.appendChild(list);
  }

  function renderMood() {
    var host = el('mood-btns');
    if (!host) { renderMoodHistory(); return; }
    var saved = RTStorage.get(MOOD_KEY, {});
    var already = !!saved[today()];

    var msg = el('mood-msg');
    if (msg) msg.textContent = already ? t('mood.again') : '';

    host.innerHTML = '';
    MOODS.forEach(function (m) {
      var b = global.document.createElement('button');
      b.type = 'button';
      b.className = 'mood-btn';

      var emoji = global.document.createElement('span');
      emoji.textContent = m[1];
      var label = global.document.createElement('span');
      label.className = 'mood-label';
      label.textContent = t(m[2]);

      b.appendChild(emoji);
      b.appendChild(label);
      b.addEventListener('click', function () {
        var all = RTStorage.get(MOOD_KEY, {});
        all[today()] = m[0];
        RTStorage.set(MOOD_KEY, all);
        var done = el('mood-done');
        if (done) done.hidden = false;
        renderMood();
      });
      host.appendChild(b);
    });

    renderMoodHistory();
  }

  // ---- Writing practice ----
  function renderSentence() {
    var box = el('writing-sentence');
    if (box) box.textContent = L(SENTENCES[sentenceIndex % SENTENCES.length]);
  }

  function initWriting() {
    renderSentence();
    var next = el('writing-next');
    if (next) next.addEventListener('click', function () { sentenceIndex++; renderSentence(); });

    var clear = el('writing-clear');
    if (clear) clear.addEventListener('click', function () {
      el('writing-sentence-input').value = '';
      el('writing-name').value = '';
      el('writing-date').value = '';
    });

    var done = el('writing-done-btn');
    if (done) done.addEventListener('click', function () {
      var p = el('writing-done');
      if (p) p.hidden = false;
    });
  }

  // ---- Memory match ----
  function buildMatch() {
    var grid = el('match-grid');
    if (!grid) return;
    matchMoves = 0;
    matchPairs = 0;
    matchOpen = [];
    matchLock = false;

    var moves = el('match-moves');
    if (moves) moves.textContent = '0';
    var done = el('match-done');
    if (done) done.hidden = true;

    var deck = [];
    MATCH_EMOJIS.forEach(function (e) { deck.push(e, e); });
    deck = shuffle(deck);
    matchCards = deck;

    grid.innerHTML = '';
    deck.forEach(function (emoji, idx) {
      var c = global.document.createElement('button');
      c.type = 'button';
      c.className = 'match-card';
      c.textContent = '?';
      c.addEventListener('click', function () { flipMatch(idx, c); });
      grid.appendChild(c);
    });
  }

  function flipMatch(idx, card) {
    if (matchLock || card.classList.contains('matched') || matchOpen.indexOf(idx) > -1) return;
    card.textContent = matchCards[idx];
    card.classList.add('flipped');
    matchOpen.push(idx);

    if (matchOpen.length === 2) {
      matchMoves++;
      el('match-moves').textContent = matchMoves;
      var a = matchOpen[0];
      var b = matchOpen[1];
      var ca = el('match-grid').children[a];
      var cb = el('match-grid').children[b];

      if (matchCards[a] === matchCards[b]) {
        ca.classList.add('matched');
        cb.classList.add('matched');
        matchPairs++;
        matchOpen = [];
        if (matchPairs === MATCH_EMOJIS.length) {
          el('match-done').hidden = false;
        }
      } else {
        matchLock = true;
        global.setTimeout(function () {
          ca.textContent = '?';
          cb.textContent = '?';
          ca.classList.remove('flipped');
          cb.classList.remove('flipped');
          matchOpen = [];
          matchLock = false;
        }, 700);
      }
    }
  }

  // ---- What is this? ----
  function renderWhatIs() {
    var pic = el('whatis-pic');
    var choicesEl = el('whatis-choices');
    var msg = el('whatis-msg');
    var next = el('whatis-next');
    if (!pic || !choicesEl) return;

    if (!whatisTarget) { pic.textContent = ''; choicesEl.innerHTML = ''; return; }

    pic.textContent = whatisTarget.emoji;
    if (msg) msg.textContent = '';
    if (next) next.hidden = true;

    choicesEl.innerHTML = '';
    whatisChoices.forEach(function (idx) {
      var b = global.document.createElement('button');
      b.type = 'button';
      b.className = 'btn btn-ghost whatis-choice';
      b.textContent = L(WHATIS_ITEMS[idx].label);
      b.addEventListener('click', function () {
        if (WHATIS_ITEMS[idx] === whatisTarget) {
          if (msg) msg.textContent = '✅ ' + t('games.whatis.correct');
          if (next) next.hidden = false;
        } else {
          if (msg) msg.textContent = '🙂 ' + t('games.whatis.tryagain');
        }
      });
      choicesEl.appendChild(b);
    });
  }

  function nextWhatIs() {
    if (!whatisOrder.length) whatisOrder = shuffle(indices(WHATIS_ITEMS.length));
    var idx = whatisOrder.pop();
    whatisTarget = WHATIS_ITEMS[idx];

    var others = shuffle(indices(WHATIS_ITEMS.length))
      .filter(function (i) { return i !== idx; })
      .slice(0, 2);
    whatisChoices = shuffle([idx].concat(others));

    renderWhatIs();
  }

  function initWhatIs() {
    var next = el('whatis-next');
    if (next) next.addEventListener('click', nextWhatIs);
    nextWhatIs();
  }

  // ---- Music & memory ----
  function renderMusic() {
    var host = el('music-list');
    if (!host) return;
    host.innerHTML = '';

    var ul = global.document.createElement('ul');
    ul.className = 'song-list';
    SONGS.forEach(function (s) {
      var li = global.document.createElement('li');
      var a = global.document.createElement('a');
      var q = L(s) + (lang() === 'zh' ? ' 歌曲' : ' song');
      a.href = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = '🎵 ' + L(s);
      li.appendChild(a);
      ul.appendChild(li);
    });
    host.appendChild(ul);
  }

  function init() {
    renderMood();
    initWriting();
    var newGame = el('match-new');
    if (newGame) newGame.addEventListener('click', buildMatch);
    buildMatch();
    initWhatIs();
    renderMusic();
  }

  global.document.addEventListener('rt:langchange', function () {
    renderMood();
    renderSentence();
    renderWhatIs();
    renderMusic();
  });

  if (global.document.readyState === 'loading') {
    global.document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
