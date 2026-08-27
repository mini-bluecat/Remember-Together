// questionnaire.js — 15 questions about the person's preferences and needs,
// which build a suggested daily plan. Answers saved to rt.questionnaire and
// the generated plan to rt.plan.
(function (global) {
  'use strict';

  var QKEY = 'rt.questionnaire';
  var PKEY = 'rt.plan';

  var YES_NO = [{ en: 'Yes', zh: '是' }, { en: 'No', zh: '否' }];

  var QUESTIONS = [
    { id: 'q1', type: 'choice',
      text: { en: 'When do they usually wake up?', zh: '他們通常什麼時候起床？' },
      options: [
        { en: 'Early (before 7am)', zh: '很早（早上 7 點前）' },
        { en: 'Mid-morning (7–9am)', zh: '上午（7 至 9 點）' },
        { en: 'Late (after 9am)', zh: '較晚（9 點後）' }
      ] },
    { id: 'q2', type: 'yesno',
      text: { en: 'Do they like a slow, quiet morning?', zh: '他們喜歡緩慢、安靜的早晨嗎？' } },
    { id: 'q3', type: 'yesno',
      text: { en: 'Do they usually eat three meals a day?', zh: '他們通常每天吃三餐嗎？' } },
    { id: 'q4', type: 'yesno',
      text: { en: 'Do they enjoy going outside for a walk?', zh: '他們喜歡到外面散步嗎？' } },
    { id: 'q5', type: 'yesno',
      text: { en: 'Do they enjoy music?', zh: '他們喜歡音樂嗎？' } },
    { id: 'q6', type: 'yesno',
      text: { en: 'Do they enjoy simple games or puzzles?', zh: '他們喜歡簡單的遊戲或拼圖嗎？' } },
    { id: 'q7', type: 'yesno',
      text: { en: 'Do they get restless in the afternoon?', zh: '他們下午會煩躁不安嗎？' } },
    { id: 'q8', type: 'yesno',
      text: { en: 'Do they nap in the afternoon?', zh: '他們下午會小睡嗎？' } },
    { id: 'q9', type: 'yesno',
      text: { en: 'Do they like helping with simple chores?', zh: '他們喜歡幫忙做簡單的家務嗎？' } },
    { id: 'q10', type: 'yesno',
      text: { en: 'Do they enjoy looking at old photos?', zh: '他們喜歡看舊照片嗎？' } },
    { id: 'q11', type: 'yesno',
      text: { en: 'Do they get more confused in the evening?', zh: '他們晚上會比較混亂嗎？' } },
    { id: 'q12', type: 'choice',
      text: { en: 'Which is their favourite meal?', zh: '他們最喜歡哪一餐？' },
      options: [
        { en: 'Breakfast', zh: '早餐' },
        { en: 'Lunch', zh: '午餐' },
        { en: 'Dinner', zh: '晚餐' }
      ] },
    { id: 'q13', type: 'yesno',
      text: { en: 'Do they need help bathing or dressing?', zh: '他們洗澡或穿衣需要幫忙嗎？' } },
    { id: 'q14', type: 'yesno',
      text: { en: 'Do they enjoy having visitors?', zh: '他們喜歡有人來訪嗎？' } },
    { id: 'q15', type: 'yesno',
      text: { en: 'Do they sleep well at night?', zh: '他們晚上睡得好嗎？' } }
  ];

  var answers = {};

  function lang() { return RTStorage.get('rt.lang', 'en'); }
  function L(bi) { return bi[lang()] || bi.en; }
  function t(k) {
    var l = lang();
    return (RTTranslations[l] && RTTranslations[l][k]) || RTTranslations.en[k] || k;
  }
  function el(id) { return global.document.getElementById(id); }

  function render() {
    var wrap = el('q-list');
    if (!wrap) return;
    wrap.innerHTML = '';

    QUESTIONS.forEach(function (q) {
      var box = global.document.createElement('div');
      box.className = 'q';

      var p = global.document.createElement('p');
      p.textContent = L(q.text);
      box.appendChild(p);

      var opts = global.document.createElement('div');
      opts.className = 'options';

      var choices = q.type === 'yesno' ? YES_NO : q.options;
      choices.forEach(function (c, i) {
        var val = q.type === 'yesno' ? (i === 0 ? 'yes' : 'no') : i;
        var lab = global.document.createElement('label');
        lab.className = 'option' + (answers[q.id] !== undefined && String(answers[q.id]) === String(val) ? ' is-selected' : '');

        var radio = global.document.createElement('input');
        radio.type = 'radio';
        radio.name = 'q-' + q.id;
        radio.value = String(val);
        if (answers[q.id] !== undefined && String(answers[q.id]) === String(val)) radio.checked = true;
        radio.addEventListener('change', function () {
          answers[q.id] = val;
          RTStorage.set(QKEY, answers);
          opts.querySelectorAll('.option').forEach(function (l) { l.classList.remove('is-selected'); });
          lab.classList.add('is-selected');
        });

        var span = global.document.createElement('span');
        span.textContent = L(c);

        lab.appendChild(radio);
        lab.appendChild(span);
        opts.appendChild(lab);
      });

      box.appendChild(opts);
      wrap.appendChild(box);
    });
  }

  function generate(a) {
    var morning = [], afternoon = [], evening = [], tips = [];

    // Morning
    if (a.q1 === 0) morning.push({ en: 'Wake at the same early time each day.', zh: '每天在相近的較早時間起床。' });
    else if (a.q1 === 1) morning.push({ en: 'Wake at a steady mid-morning time.', zh: '在固定的上午時間起床。' });
    else morning.push({ en: 'Let the morning begin gently and a little later.', zh: '讓早晨慢慢開始，稍晚起床。' });

    if (a.q2 === 'yes') morning.push({ en: 'Keep the morning slow and quiet — no rush.', zh: '讓早晨保持緩慢、安靜——不要催促。' });
    else morning.push({ en: 'Offer a calm but steady start to the day.', zh: '以平靜而穩定的方式開始一天。' });

    if (a.q3 === 'yes') morning.push({ en: 'Serve breakfast at the same time each day.', zh: '每天在相同時間供應早餐。' });
    else {
      morning.push({ en: 'Offer a light breakfast, even if they are not hungry.', zh: '即使不餓，也提供少量早餐。' });
      tips.push({ en: 'If they eat less, offer small snacks through the day.', zh: '如果進食較少，可在日間提供小食。' });
    }

    if (a.q12 === 0) morning.push({ en: 'Make breakfast special — it is their favourite meal.', zh: '讓早餐特別一點——這是他們最喜歡的一餐。' });
    if (a.q13 === 'yes') morning.push({ en: 'Give gentle, unhurried help with bathing and dressing.', zh: '溫柔而從容地協助洗澡和穿衣。' });
    else morning.push({ en: 'Let them bathe and dress as independently as they can.', zh: '讓他們盡可能獨立地洗澡和穿衣。' });

    // Afternoon
    if (a.q4 === 'yes') afternoon.push({ en: 'Take a short walk outside together.', zh: '一起到外面散一小段步。' });
    if (a.q6 === 'yes') afternoon.push({ en: 'Play a simple game or puzzle together.', zh: '一起玩簡單的遊戲或拼圖。' });
    if (a.q10 === 'yes') afternoon.push({ en: 'Spend quiet time looking at old photos together.', zh: '一起安靜地看看舊照片。' });
    if (a.q9 === 'yes') afternoon.push({ en: 'Invite them to help with a simple chore, like folding or watering plants.', zh: '邀請他們幫忙做簡單家務，例如摺衣服或澆花。' });
    if (a.q8 === 'yes') afternoon.push({ en: 'Allow a short afternoon nap if they are tired.', zh: '若感到疲倦，可安排短暫的午睡。' });
    if (a.q7 === 'yes') afternoon.push({ en: 'Plan a calm activity if the afternoon feels restless.', zh: '若下午感到煩躁，安排一個平靜的活動。' });
    if (a.q12 === 1) afternoon.push({ en: 'Make lunch the special meal of the day — it is their favourite.', zh: '讓午餐成為一天中最特別的一餐——這是他們最喜歡的。' });

    // Evening
    if (a.q11 === 'yes') {
      evening.push({ en: 'Keep lights bright in the late afternoon and reduce noise.', zh: '傍晚保持燈光明亮，並減少噪音。' });
      evening.push({ en: 'Keep the evening calm and familiar.', zh: '讓晚上保持平靜而熟悉。' });
    } else {
      evening.push({ en: 'Keep a calm, regular evening routine.', zh: '維持平靜規律的晚間作息。' });
    }

    if (a.q12 === 2) evening.push({ en: 'Make dinner the special meal of the day — it is their favourite.', zh: '讓晚餐成為一天中最特別的一餐——這是他們最喜歡的。' });
    if (a.q5 === 'yes') evening.push({ en: 'Play some of their favourite music to relax.', zh: '播放他們喜歡的音樂來放鬆。' });
    if (a.q15 === 'no') {
      evening.push({ en: 'Dim the lights and avoid caffeine before bed.', zh: '睡前調暗燈光並避免咖啡因。' });
      tips.push({ en: 'If sleep is often hard, keep bedtime the same each night.', zh: '若經常難以入睡，每晚保持相同的就寢時間。' });
    } else {
      evening.push({ en: 'Keep the same gentle bedtime each night.', zh: '每晚保持相同的溫和就寢時間。' });
    }

    // Tips
    if (a.q14 === 'yes') tips.push({ en: 'They enjoy company — invite a friend or relative over now and then.', zh: '他們喜歡有人陪伴——偶爾邀請朋友或親戚來訪。' });
    else tips.push({ en: 'They may prefer quiet — keep visits short and calm.', zh: '他們可能喜歡安靜——讓探訪保持短暫而平靜。' });
    tips.push({ en: 'A steady routine helps them feel safe and calm.', zh: '規律的作息能讓他們感到安心和平靜。' });

    return { morning: morning, afternoon: afternoon, evening: evening, tips: tips };
  }

  function renderPlan(plan) {
    var out = el('q-result');
    if (!out) return;
    out.innerHTML = '';

    var box = global.document.createElement('div');
    box.className = 'result';

    var h = global.document.createElement('h3');
    h.textContent = t('q.result.h');
    box.appendChild(h);

    var tip = global.document.createElement('p');
    tip.textContent = t('q.result.tip');
    box.appendChild(tip);

    var groups = [
      ['morning', 'q.plan.morning'],
      ['afternoon', 'q.plan.afternoon'],
      ['evening', 'q.plan.evening'],
      ['tips', 'q.plan.tips']
    ];

    groups.forEach(function (pair) {
      if (!plan[pair[0]].length) return;
      var block = global.document.createElement('div');
      block.className = 'plan-block';

      var hh = global.document.createElement('h4');
      hh.textContent = t(pair[1]);
      block.appendChild(hh);

      var ul = global.document.createElement('ul');
      plan[pair[0]].forEach(function (line) {
        var li = global.document.createElement('li');
        li.textContent = L(line);
        ul.appendChild(li);
      });
      block.appendChild(ul);
      box.appendChild(block);
    });

    out.appendChild(box);
  }

  function submit() {
    var all = QUESTIONS.every(function (q) { return answers[q.id] !== undefined; });
    if (!all) {
      el('q-msg').textContent = t('q.answer.all');
      return;
    }
    el('q-msg').textContent = '';
    var plan = generate(answers);
    RTStorage.set(PKEY, plan);
    renderPlan(plan);
  }

  function reset() {
    answers = {};
    RTStorage.set(QKEY, answers);
    RTStorage.set(PKEY, null);
    el('q-msg').textContent = '';
    el('q-result').innerHTML = '';
    render();
  }

  function init() {
    answers = RTStorage.get(QKEY, {}) || {};
    var plan = RTStorage.get(PKEY, null);
    if (plan) renderPlan(plan);
    render();

    var submitBtn = el('q-submit');
    var resetBtn = el('q-reset');
    if (submitBtn) submitBtn.addEventListener('click', submit);
    if (resetBtn) resetBtn.addEventListener('click', reset);
  }

  global.document.addEventListener('rt:langchange', function () {
    render();
    var plan = RTStorage.get(PKEY, null);
    if (plan) renderPlan(plan);
    else el('q-result').innerHTML = '';
  });

  if (global.document.readyState === 'loading') {
    global.document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
