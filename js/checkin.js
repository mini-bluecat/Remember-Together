// checkin.js — a gentle daily check-in for the person living with dementia.
// Four simple questions with big tappable answers. Saved to rt.checkin.
(function (global) {
  'use strict';

  var KEY = 'rt.checkin';

  var MOODS = [
    { v: 'great', e: '😊', label: { en: 'Great', zh: '很好' } },
    { v: 'okay', e: '🙂', label: { en: 'Okay', zh: '還好' } },
    { v: 'tired', e: '😴', label: { en: 'Tired', zh: '疲倦' } },
    { v: 'notgood', e: '☹️', label: { en: 'Not good', zh: '不太好' } }
  ];

  var QUESTIONS = [
    { id: 'mood', label: { en: 'How are you feeling today?', zh: '你今天感覺如何？' },
      options: MOODS },
    { id: 'sleep', label: { en: 'How did you sleep last night?', zh: '昨晚睡得好嗎？' },
      options: [
        { v: 'well', e: '😊', label: { en: 'Well', zh: '睡得好' } },
        { v: 'okay', e: '🙂', label: { en: 'Okay', zh: '普通' } },
        { v: 'bad', e: '😴', label: { en: 'Not well', zh: '睡得不好' } }
      ] },
    { id: 'appetite', label: { en: 'How is your appetite today?', zh: '今天的胃口如何？' },
      options: [
        { v: 'good', e: '🍽️', label: { en: 'Good', zh: '很好' } },
        { v: 'little', e: '🥄', label: { en: 'A little', zh: '一點點' } },
        { v: 'none', e: '🙁', label: { en: 'Not much', zh: '沒什麼胃口' } }
      ] },
    { id: 'smile', label: { en: 'Did anything make you smile today?', zh: '今天有什麼讓你微笑嗎？' },
      options: [
        { v: 'yes', e: '😊', label: { en: 'Yes', zh: '有' } },
        { v: 'no', e: '🙂', label: { en: 'No', zh: '沒有' } },
        { v: 'notsure', e: '🤔', label: { en: 'Not sure', zh: '不確定' } }
      ] }
  ];

  var today = '';
  var answers = {};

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

  function renderDate() {
    var dateEl = el('checkin-date');
    if (!dateEl) return;
    var d = new Date();
    var loc = lang() === 'zh' ? 'zh-Hant' : 'en-GB';
    dateEl.textContent = d.toLocaleDateString(loc, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  }

  function render() {
    renderDate();
    var wrap = el('checkin-qs');
    if (!wrap) return;
    wrap.innerHTML = '';

    QUESTIONS.forEach(function (q) {
      var label = global.document.createElement('p');
      label.className = 'q-label';
      label.textContent = L(q.label);
      wrap.appendChild(label);

      var opts = global.document.createElement('div');
      opts.className = 'bigopts';
      q.options.forEach(function (o) {
        var b = global.document.createElement('button');
        b.type = 'button';
        b.className = 'bigopt' + (answers[q.id] === o.v ? ' is-selected' : '');

        var em = global.document.createElement('span');
        em.className = 'em';
        em.textContent = o.e;
        var txt = global.document.createElement('span');
        txt.textContent = L(o.label);

        b.appendChild(em);
        b.appendChild(txt);
        b.addEventListener('click', function () {
          answers[q.id] = o.v;
          render();
        });
        opts.appendChild(b);
      });
      wrap.appendChild(opts);
    });

    var has = load().some(function (e) { return e.date === today; });
    el('checkin-again').hidden = !has;
    el('checkin-done').hidden = true;
  }

  function renderHistory() {
    var ul = el('checkin-history');
    if (!ul) return;
    ul.innerHTML = '';
    var list = load().slice().reverse();

    if (!list.length) {
      var empty = global.document.createElement('li');
      empty.className = 'empty';
      empty.textContent = t('checkin.history.empty');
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

  function submit() {
    var all = QUESTIONS.every(function (q) { return answers[q.id] !== undefined; });
    if (!all) {
      el('checkin-msg').textContent = t('checkin.answer.all');
      return;
    }
    el('checkin-msg').textContent = '';

    var list = load().filter(function (e) { return e.date !== today; });
    list.push({ date: today, mood: answers.mood, sleep: answers.sleep, appetite: answers.appetite, smile: answers.smile });
    save(list);

    el('checkin-done').hidden = false;
    el('checkin-again').hidden = false;
    renderHistory();
  }

  function init() {
    today = todayStr();
    var entry = null;
    load().forEach(function (e) { if (e.date === today) entry = e; });
    answers = entry ? { mood: entry.mood, sleep: entry.sleep, appetite: entry.appetite, smile: entry.smile } : {};

    el('checkin-submit').addEventListener('click', submit);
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
