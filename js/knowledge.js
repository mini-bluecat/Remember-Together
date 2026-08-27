// knowledge.js — a short, easy knowledge test for caregivers.
// 8 multiple-choice questions with friendly feedback. Result saved to rt.knowledgeTest.
(function (global) {
  'use strict';

  var KEY = 'rt.knowledgeTest';

  var QUESTIONS = [
    { q: { en: 'What is dementia?', zh: '什麼是失智症？' },
      o: [
        { en: 'A normal part of getting older', zh: '正常老化的一部分' },
        { en: 'A group of symptoms that affect memory and thinking', zh: '一組影響記憶和思考的症狀' },
        { en: 'An infection you can catch', zh: '一種會傳染的感染' }
      ], a: 1 },
    { q: { en: 'When someone repeats a question many times, you should…', zh: '當有人重複問同一問題很多次，你應該…' },
      o: [
        { en: 'Answer patiently each time', zh: '每次都耐心回答' },
        { en: 'Ignore them', zh: '不理會他們' },
        { en: 'Get annoyed', zh: '感到不耐煩' }
      ], a: 0 },
    { q: { en: 'Which helps a person feel calm?', zh: '什麼能讓一個人感到平靜？' },
      o: [
        { en: 'A steady daily routine', zh: '規律的日常生活' },
        { en: 'Lots of noise and change', zh: '很多噪音和變化' },
        { en: 'Moving rooms often', zh: '經常更換房間' }
      ], a: 0 },
    { q: { en: 'If someone is confused about where they are, you should…', zh: '如果有人不知道自己身在何處，你應該…' },
      o: [
        { en: 'Argue with them', zh: '與他們爭辯' },
        { en: 'Gently reassure them', zh: '溫柔地安撫他們' },
        { en: 'Shout to get their attention', zh: '大聲叫他們' }
      ], a: 1 },
    { q: { en: 'The best way to talk with someone who has dementia is…', zh: '與失智症患者交談的最好方式是…' },
      o: [
        { en: 'Short, simple sentences', zh: '簡短、簡單的句子' },
        { en: 'Long, complicated sentences', zh: '冗長複雜的句子' },
        { en: 'Speaking very fast', zh: '說得很快' }
      ], a: 0 },
    { q: { en: 'A caregiver should also…', zh: '照顧者也應該…' },
      o: [
        { en: 'Never rest', zh: '從不休息' },
        { en: 'Do everything alone', zh: '凡事親力親為' },
        { en: 'Take regular breaks', zh: '定時休息' }
      ], a: 2 },
    { q: { en: 'Sundowning usually means…', zh: '黃昏症候群通常指…' },
      o: [
        { en: 'Being restless in the evening', zh: '傍晚時分煩躁不安' },
        { en: 'Feeling hungry at noon', zh: '中午感到肚餓' },
        { en: 'Sleeping too much in the morning', zh: '早上睡太多' }
      ], a: 0 },
    { q: { en: 'If someone wanders and gets lost, you should…', zh: '如果有人四處遊走並迷路，你應該…' },
      o: [
        { en: 'Wait and do nothing', zh: '什麼也不做地等待' },
        { en: 'Call your local emergency number', zh: '致電當地的緊急電話' },
        { en: 'Hope they come back', zh: '希望他們自己回來' }
      ], a: 1 }
  ];

  var chosen = {};
  var result = null;

  function lang() { return RTStorage.get('rt.lang', 'en'); }
  function L(bi) { return bi[lang()] || bi.en; }
  function t(k) {
    var l = lang();
    return (RTTranslations[l] && RTTranslations[l][k]) || RTTranslations.en[k] || k;
  }
  function el(id) { return global.document.getElementById(id); }

  function render() {
    var wrap = el('test-list');
    if (!wrap) return;
    wrap.innerHTML = '';

    QUESTIONS.forEach(function (q, qi) {
      var box = global.document.createElement('div');
      box.className = 'q';

      var p = global.document.createElement('p');
      p.textContent = (qi + 1) + '. ' + L(q.q);
      box.appendChild(p);

      var opts = global.document.createElement('div');
      opts.className = 'options';

      q.o.forEach(function (o, oi) {
        var lab = global.document.createElement('label');
        lab.className = 'option' + (chosen[qi] !== undefined && String(chosen[qi]) === String(oi) ? ' is-selected' : '');

        var radio = global.document.createElement('input');
        radio.type = 'radio';
        radio.name = 'tq-' + qi;
        radio.value = String(oi);
        if (chosen[qi] !== undefined && String(chosen[qi]) === String(oi)) radio.checked = true;
        radio.addEventListener('change', function () {
          chosen[qi] = oi;
          opts.querySelectorAll('.option').forEach(function (l) { l.classList.remove('is-selected'); });
          lab.classList.add('is-selected');
        });

        var span = global.document.createElement('span');
        span.textContent = L(o);

        lab.appendChild(radio);
        lab.appendChild(span);
        opts.appendChild(lab);
      });

      box.appendChild(opts);
      wrap.appendChild(box);
    });
  }

  function mark() {
    var boxes = el('test-list').querySelectorAll('.q');
    QUESTIONS.forEach(function (q, qi) {
      var labs = boxes[qi].querySelectorAll('.option');
      labs.forEach(function (lab, oi) {
        lab.classList.remove('is-correct', 'is-wrong');
        var radio = lab.querySelector('input');
        radio.disabled = true;
        if (oi === q.a) lab.classList.add('is-correct');
        else if (chosen[qi] === oi) lab.classList.add('is-wrong');
      });
    });
  }

  function renderResult() {
    var out = el('test-result');
    if (!out) return;
    out.innerHTML = '';
    if (!result) return;

    var box = global.document.createElement('div');
    box.className = 'result';

    var score = global.document.createElement('p');
    score.className = 'score';
    score.textContent = result.correct + ' / ' + result.total;
    box.appendChild(score);

    var msg = global.document.createElement('p');
    if (result.correct >= 7) msg.textContent = t('test.msg.high');
    else if (result.correct >= 5) msg.textContent = t('test.msg.mid');
    else msg.textContent = t('test.msg.low');
    box.appendChild(msg);

    out.appendChild(box);
  }

  function submit() {
    var answered = 0, correct = 0;
    QUESTIONS.forEach(function (q, qi) {
      if (chosen[qi] === undefined) return;
      answered++;
      if (chosen[qi] === q.a) correct++;
    });

    if (answered < QUESTIONS.length) {
      el('test-msg').textContent = t('test.answer.all');
      return;
    }
    el('test-msg').textContent = '';

    result = { correct: correct, total: QUESTIONS.length };
    RTStorage.set(KEY, result);
    mark();
    renderResult();
  }

  function reset() {
    chosen = {};
    result = null;
    RTStorage.set(KEY, null);
    el('test-msg').textContent = '';
    el('test-result').innerHTML = '';
    render();
  }

  function init() {
    var saved = RTStorage.get(KEY, null);
    if (saved && saved.total) {
      // Restore a previously-saved score summary only.
      result = { correct: saved.correct, total: saved.total };
    }
    render();
    if (result) renderResult();

    var submitBtn = el('test-submit');
    var resetBtn = el('test-reset');
    if (submitBtn) submitBtn.addEventListener('click', submit);
    if (resetBtn) resetBtn.addEventListener('click', reset);
  }

  global.document.addEventListener('rt:langchange', function () {
    render();
    if (result) { mark(); renderResult(); }
  });

  if (global.document.readyState === 'loading') {
    global.document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
