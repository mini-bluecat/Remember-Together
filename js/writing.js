// writing.js — gentle writing practice: copy a short sentence, then write your
// name and today's date. No saving; it is practice, with soft praise on finish.
(function (global) {
  'use strict';

  var SENTENCES = [
    { en: 'Today is a good day.', zh: '今天是美好的一天。' },
    { en: 'I am safe and loved.', zh: '我很安全，也被愛著。' },
    { en: 'The sun is warm and bright.', zh: '太陽溫暖又明亮。' },
    { en: 'My family is with me.', zh: '我的家人與我同在。' },
    { en: 'I like to drink tea.', zh: '我喜歡喝茶。' }
  ];

  var index = 0;

  function lang() { return RTStorage.get('rt.lang', 'en'); }
  function L(bi) { return bi[lang()] || bi.en; }
  function el(id) { return global.document.getElementById(id); }

  function renderSentence() {
    var box = el('writing-sentence');
    if (box) box.textContent = L(SENTENCES[index]);
  }

  function next() {
    index = (index + 1) % SENTENCES.length;
    renderSentence();
  }

  function clear() {
    el('writing-sentence-input').value = '';
    el('writing-name').value = '';
    el('writing-date').value = '';
    el('writing-done').hidden = true;
  }

  function finish() {
    el('writing-done').hidden = false;
  }

  function init() {
    renderSentence();
    var nextBtn = el('writing-next');
    var clearBtn = el('writing-clear');
    var doneBtn = el('writing-done-btn');
    if (nextBtn) nextBtn.addEventListener('click', next);
    if (clearBtn) clearBtn.addEventListener('click', clear);
    if (doneBtn) doneBtn.addEventListener('click', finish);
  }

  global.document.addEventListener('rt:langchange', renderSentence);
  if (global.document.readyState === 'loading') {
    global.document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
