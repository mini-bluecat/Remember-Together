// music.js — "Music & memory": a gentle list of song suggestions by mood.
// Familiar songs can comfort and spark happy memories. No audio embeds.
(function (global) {
  'use strict';

  var GROUPS = [
    {
      label: { en: 'Calming', zh: '平靜舒緩' },
      hint: { en: 'Soft songs to help settle and relax.', zh: '柔和的歌曲，幫助安定和放鬆。' },
      songs: [
        { title: { en: '“Amazing Grace”', zh: '《奇異恩典》' }, note: { en: 'A gentle, familiar hymn.', zh: '一首溫柔熟悉的聖詩。' } },
        { title: { en: '“Moon River”', zh: '《月河》' }, note: { en: 'A soft, soothing melody.', zh: '旋律柔和舒緩。' } },
        { title: { en: '“Edelweiss”', zh: '《小白花》' }, note: { en: 'Calm and easy to hum.', zh: '平靜易哼。' } }
      ]
    },
    {
      label: { en: 'Familiar favourites', zh: '熟悉的經典' },
      hint: { en: 'Old songs they grew up with.', zh: '伴隨他們成長的老歌。' },
      songs: [
        { title: { en: '“You Are My Sunshine”', zh: '《你是我的陽光》' }, note: { en: 'Loved by many generations.', zh: '深受幾代人喜愛。' } },
        { title: { en: '“Somewhere Over the Rainbow”', zh: '《彩虹之上》' }, note: { en: 'Warm and full of hope.', zh: '溫暖而充滿希望。' } },
        { title: { en: '“Jasmine Flower” (茉莉花)', zh: '《茉莉花》' }, note: { en: 'A beloved Chinese folk song.', zh: '深受喜愛的中國民謠。' } }
      ]
    },
    {
      label: { en: 'Sing-along', zh: '一起唱' },
      hint: { en: 'Songs with easy words to join in.', zh: '歌詞簡單、可以一起唱的歌曲。' },
      songs: [
        { title: { en: '“Happy Birthday”', zh: '《生日快樂》' }, note: { en: 'Everyone knows the words.', zh: '人人都熟悉的歌詞。' } },
        { title: { en: '“Twinkle Twinkle Little Star”', zh: '《一閃一閃亮晶晶》' }, note: { en: 'Simple and cheerful.', zh: '簡單又歡快。' } },
        { title: { en: '“The Moon Represents My Heart” (月亮代表我的心)', zh: '《月亮代表我的心》' }, note: { en: 'A classic loved across generations.', zh: '跨越世代的經典。' } }
      ]
    }
  ];

  function lang() { return RTStorage.get('rt.lang', 'en'); }
  function L(bi) { return bi[lang()] || bi.en; }
  function el(id) { return global.document.getElementById(id); }

  function render() {
    var wrap = el('music-list');
    if (!wrap) return;
    wrap.innerHTML = '';

    GROUPS.forEach(function (g) {
      var group = global.document.createElement('div');
      group.className = 'music-group';

      var h = global.document.createElement('h3');
      h.textContent = L(g.label);
      group.appendChild(h);

      var hint = global.document.createElement('p');
      hint.className = 'music-hint';
      hint.textContent = L(g.hint);
      group.appendChild(hint);

      var list = global.document.createElement('ul');
      list.className = 'song-list';

      g.songs.forEach(function (s) {
        var li = global.document.createElement('li');
        li.className = 'song';

        var title = global.document.createElement('span');
        title.className = 'song-title';
        title.textContent = L(s.title);
        var note = global.document.createElement('span');
        note.className = 'song-note';
        note.textContent = L(s.note);

        li.appendChild(title);
        li.appendChild(note);
        list.appendChild(li);
      });

      group.appendChild(list);
      wrap.appendChild(group);
    });
  }

  function init() { render(); }

  global.document.addEventListener('rt:langchange', render);
  if (global.document.readyState === 'loading') {
    global.document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
