// whatwhen.js — "What to do when…" search. Type a keyword to filter a
// small library of common situations and gentle advice (bilingual).
(function (global) {
  'use strict';

  var ENTRIES = [
    { title: { en: 'Wandering or getting lost', zh: '四處遊走或迷路' },
      text: { en: 'Keep a regular routine, secure outside doors, and carry ID with contact details.', zh: '保持規律作息，鎖好對外門，並隨身攜帶身份證明和聯絡資料。' } },
    { title: { en: 'Refusing a bath', zh: '拒絕洗澡' },
      text: { en: 'Keep it gentle, stick to a familiar routine, and keep the bathroom warm and calm.', zh: '動作溫柔，沿用熟悉流程，並保持浴室溫暖、安靜。' } },
    { title: { en: 'Agitation or anger', zh: '煩躁或發怒' },
      text: { en: 'Stay calm, look for the cause (hunger, pain, noise, tiredness), and gently change the subject.', zh: '保持冷靜，找出原因（肚餓、痛楚、噪音、疲倦），並溫和地轉換話題。' } },
    { title: { en: 'Sundowning (restless in the evening)', zh: '黃昏症候群（傍晚煩躁）' },
      text: { en: 'Keep lights on in the late afternoon, reduce noise and visitors, and keep a calm evening routine.', zh: '傍晚保持燈光充足，減少噪音和訪客，並維持平靜的晚間作息。' } },
    { title: { en: 'Repeating questions', zh: '重複提問' },
      text: { en: 'Answer patiently, even if it is the tenth time, then gently change the topic or offer an activity.', zh: '耐心回答，即使已是第十次，然後溫和地轉換話題或安排活動。' } },
    { title: { en: 'Not eating well', zh: '胃口不佳' },
      text: { en: 'Offer smaller portions, eat together, and try finger foods if cutlery is hard.', zh: '提供較小份量，一起進餐，若使用餐具困難可嘗試手抓食物。' } },
    { title: { en: 'Trouble sleeping at night', zh: '夜間失眠' },
      text: { en: 'Keep a calm evening routine, dim the lights before bed, and avoid caffeine in the evening.', zh: '維持平靜晚間作息，睡前調暗燈光，並避免晚間攝取咖啡因。' } },
    { title: { en: 'Dressing difficulties', zh: '穿衣困難' },
      text: { en: 'Lay clothes out in order and offer simple choices (two options, not ten).', zh: '按順序放好衣服，並提供簡單選擇（兩個，而不是十個）。' } }
  ];

  function lang() { return RTStorage.get('rt.lang', 'en'); }
  function L(bi) { return bi[lang()] || bi.en; }
  function t(k) {
    var l = lang();
    return (RTTranslations[l] && RTTranslations[l][k]) || RTTranslations.en[k] || k;
  }
  function el(id) { return global.document.getElementById(id); }

  function render() {
    var input = el('ww-input');
    var out = el('ww-results');
    if (!input || !out) return;

    var q = (input.value || '').trim().toLowerCase();
    out.innerHTML = '';
    if (!q) return;

    var matches = ENTRIES.filter(function (e) {
      var hay = (e.title.en + ' ' + e.title.zh + ' ' + e.text.en + ' ' + e.text.zh).toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    if (!matches.length) {
      var empty = global.document.createElement('p');
      empty.className = 'empty';
      empty.textContent = t('whatwhen.empty');
      out.appendChild(empty);
      return;
    }

    matches.forEach(function (e) {
      var card = global.document.createElement('div');
      card.className = 'ww-card';
      var h = global.document.createElement('h3');
      h.textContent = L(e.title);
      var p = global.document.createElement('p');
      p.textContent = L(e.text);
      card.appendChild(h);
      card.appendChild(p);
      out.appendChild(card);
    });
  }

  function init() {
    var input = el('ww-input');
    if (input) input.addEventListener('input', render);
    render();
  }

  global.document.addEventListener('rt:langchange', render);
  if (global.document.readyState === 'loading') {
    global.document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
