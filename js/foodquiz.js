// foodquiz.js — a food favourites quiz: go through common foods one at a time
// and mark Love / OK / Don't like. The result helps plan meals. Saved to rt.foods.
(function (global) {
  'use strict';

  var KEY = 'rt.foods';

  var FOODS = [
    { id: 'apple', emoji: '🍎', label: { en: 'Apple', zh: '蘋果' } },
    { id: 'banana', emoji: '🍌', label: { en: 'Banana', zh: '香蕉' } },
    { id: 'orange', emoji: '🍊', label: { en: 'Orange', zh: '橙' } },
    { id: 'carrot', emoji: '🥕', label: { en: 'Carrot', zh: '紅蘿蔔' } },
    { id: 'broccoli', emoji: '🥦', label: { en: 'Broccoli', zh: '西蘭花' } },
    { id: 'tomato', emoji: '🍅', label: { en: 'Tomato', zh: '番茄' } },
    { id: 'rice', emoji: '🍚', label: { en: 'Rice', zh: '米飯' } },
    { id: 'noodles', emoji: '🍜', label: { en: 'Noodles', zh: '麵條' } },
    { id: 'soup', emoji: '🍲', label: { en: 'Soup', zh: '湯' } },
    { id: 'congee', emoji: '🥣', label: { en: 'Congee (rice porridge)', zh: '粥' } },
    { id: 'fish', emoji: '🐟', label: { en: 'Fish', zh: '魚' } },
    { id: 'chicken', emoji: '🍗', label: { en: 'Chicken', zh: '雞肉' } },
    { id: 'egg', emoji: '🥚', label: { en: 'Egg', zh: '蛋' } },
    { id: 'biscuit', emoji: '🍪', label: { en: 'Biscuits', zh: '餅乾' } },
    { id: 'bread', emoji: '🍞', label: { en: 'Bread', zh: '麵包' } },
    { id: 'tea', emoji: '🍵', label: { en: 'Tea', zh: '茶' } },
    { id: 'milk', emoji: '🥛', label: { en: 'Milk', zh: '牛奶' } }
  ];

  var ratings = {};
  var index = 0;

  function lang() { return RTStorage.get('rt.lang', 'en'); }
  function L(bi) { return bi[lang()] || bi.en; }
  function t(k) {
    var l = lang();
    return (RTTranslations[l] && RTTranslations[l][k]) || RTTranslations.en[k] || k;
  }
  function el(id) { return global.document.getElementById(id); }
  function load() { return RTStorage.get(KEY, null); }
  function save() { RTStorage.set(KEY, ratings); }

  function showCard() {
    var startWrap = el('food-start-wrap');
    var card = el('food-card');
    var result = el('food-result');
    if (startWrap) startWrap.hidden = true;
    if (result) result.innerHTML = '';
    if (!card) return;

    if (index >= FOODS.length) {
      card.hidden = true;
      showResult();
      return;
    }

    card.hidden = false;
    card.innerHTML = '';
    var f = FOODS[index];

    var emoji = global.document.createElement('div');
    emoji.className = 'food-emoji';
    emoji.textContent = f.emoji;
    var name = global.document.createElement('div');
    name.className = 'food-name';
    name.textContent = L(f.label);
    var prog = global.document.createElement('p');
    prog.className = 'progress';
    prog.textContent = (index + 1) + ' / ' + FOODS.length;

    var btns = global.document.createElement('div');
    btns.className = 'ratebtns';

    card.appendChild(emoji);
    card.appendChild(name);
    card.appendChild(prog);

    [['like', 'food.like', '❤️'], ['ok', 'food.ok', '🙂'], ['no', 'food.no', '✋']].forEach(function (s) {
      var b = global.document.createElement('button');
      b.type = 'button';
      b.className = 'ratebtn ratebtn--' + s[0];
      b.textContent = s[2] + ' ' + t(s[1]);
      b.addEventListener('click', function () {
        ratings[f.id] = s[0];
        index++;
        showCard();
      });
      btns.appendChild(b);
    });
    card.appendChild(btns);

    if (index > 0) {
      var back = global.document.createElement('button');
      back.type = 'button';
      back.className = 'btn btn-ghost';
      back.textContent = t('food.back');
      back.addEventListener('click', function () {
        index--;
        showCard();
      });
      card.appendChild(back);
    }
  }

  function showResult() {
    var startWrap = el('food-start-wrap');
    var card = el('food-card');
    var result = el('food-result');
    if (startWrap) startWrap.hidden = true;
    if (card) card.hidden = true;
    if (!result) return;
    result.innerHTML = '';

    var likes = [], oks = [], nos = [];
    FOODS.forEach(function (f) {
      var r = ratings[f.id];
      if (r === 'like') likes.push(f);
      else if (r === 'ok') oks.push(f);
      else if (r === 'no') nos.push(f);
    });

    var box = global.document.createElement('div');
    box.className = 'result';

    var tip = global.document.createElement('p');
    tip.textContent = t('food.result.tip');
    box.appendChild(tip);

    [['food.done.h', likes], ['food.done.okay', oks], ['food.done.no', nos]].forEach(function (g) {
      if (!g[1].length) return;
      var block = global.document.createElement('div');
      block.className = 'food-group';

      var h = global.document.createElement('h4');
      h.textContent = t(g[0]);
      block.appendChild(h);

      var chips = global.document.createElement('div');
      chips.className = 'chips';
      g[1].forEach(function (f) {
        var c = global.document.createElement('span');
        c.className = 'chip';
        c.textContent = f.emoji + ' ' + L(f.label);
        chips.appendChild(c);
      });
      block.appendChild(chips);
      box.appendChild(block);
    });

    var restart = global.document.createElement('button');
    restart.type = 'button';
    restart.className = 'btn btn-ghost';
    restart.textContent = t('food.restart');
    restart.addEventListener('click', function () {
      ratings = {};
      save();
      index = 0;
      el('food-start-wrap').hidden = false;
      result.innerHTML = '';
    });
    box.appendChild(restart);

    result.appendChild(box);
  }

  function init() {
    var saved = load();
    if (saved) ratings = saved;

    var start = el('food-start');
    if (start) start.addEventListener('click', function () { index = 0; showCard(); });

    var hasRatings = saved && Object.keys(saved).length > 0;
    if (hasRatings) {
      showResult();
    } else {
      el('food-start-wrap').hidden = false;
      el('food-card').hidden = true;
    }
  }

  global.document.addEventListener('rt:langchange', function () {
    var card = el('food-card');
    if (card && !card.hidden) showCard();
    else if (el('food-result').innerHTML) showResult();
  });

  if (global.document.readyState === 'loading') {
    global.document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
