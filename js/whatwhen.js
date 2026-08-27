// whatwhen.js — "What to do when…" search. Type a keyword to filter a
// small library of common situations and gentle advice (bilingual).
(function (global) {
  'use strict';

  var ENTRIES = [
    { title: { en: 'Wandering or getting lost', zh: '四處遊走或迷路' },
      text: { en: 'Keep a regular routine, secure outside doors, and carry ID with contact details.', zh: '保持規律作息，鎖好對外門，並隨身攜帶身份證明和聯絡資料。' },
      kw: { en: ['wandering', 'lost', 'wander', 'leaving', 'escape', 'go out', 'missing'], zh: ['遊走', '迷路', '走失', '亂走', '出走', '離開', '出去', '不見'] } },
    { title: { en: 'Refusing a bath', zh: '拒絕洗澡' },
      text: { en: 'Keep it gentle, stick to a familiar routine, and keep the bathroom warm and calm.', zh: '動作溫柔，沿用熟悉流程，並保持浴室溫暖、安靜。' },
      kw: { en: ['bath', 'wash', 'shower', 'bathing', 'clean', 'hygiene', 'refusing'], zh: ['洗澡', '沖涼', '沐浴', '清洗', '梳洗', '乾淨', '拒絕'] } },
    { title: { en: 'Agitation or anger', zh: '煩躁或發怒' },
      text: { en: 'Stay calm, look for the cause (hunger, pain, noise, tiredness), and gently change the subject.', zh: '保持冷靜，找出原因（肚餓、痛楚、噪音、疲倦），並溫和地轉換話題。' },
      kw: { en: ['angry', 'anger', 'agitated', 'agitation', 'shouting', 'yelling', 'mad', 'upset', 'irritable', 'aggressive', 'hitting'], zh: ['生氣', '發怒', '煩躁', '易怒', '發脾氣', '罵人', '大叫', '打人', '激動', '不安'] } },
    { title: { en: 'Sundowning (restless in the evening)', zh: '黃昏症候群（傍晚煩躁）' },
      text: { en: 'Keep lights on in the late afternoon, reduce noise and visitors, and keep a calm evening routine.', zh: '傍晚保持燈光充足，減少噪音和訪客，並維持平靜的晚間作息。' },
      kw: { en: ['sundowning', 'evening', 'restless', 'night', 'late afternoon', 'sunset'], zh: ['黃昏', '傍晚', '夜間', '煩躁', '晚上', '日落'] } },
    { title: { en: 'Repeating questions', zh: '重複提問' },
      text: { en: 'Answer patiently, even if it is the tenth time, then gently change the topic or offer an activity.', zh: '耐心回答，即使已是第十次，然後溫和地轉換話題或安排活動。' },
      kw: { en: ['repeating', 'repeat', 'repetition', 'asking again', 'same question', 'over and over'], zh: ['重複', '重覆', '不斷問', '再問', '同一問題', '重複提問'] } },
    { title: { en: 'Not eating well', zh: '胃口不佳' },
      text: { en: 'Offer smaller portions, eat together, and try finger foods if cutlery is hard.', zh: '提供較小份量，一起進餐，若使用餐具困難可嘗試手抓食物。' },
      kw: { en: ['eating', 'food', 'appetite', 'not eating', 'refusing food', 'hungry', 'meal', 'wont eat'], zh: ['吃', '食慾', '胃口', '不吃', '進食', '吃飯', '餓', '拒食'] } },
    { title: { en: 'Trouble sleeping at night', zh: '夜間失眠' },
      text: { en: 'Keep a calm evening routine, dim the lights before bed, and avoid caffeine in the evening.', zh: '維持平靜晚間作息，睡前調暗燈光，並避免晚間攝取咖啡因。' },
      kw: { en: ['sleep', 'sleeping', 'insomnia', 'awake', 'wake', 'night', 'bedtime', 'restless night'], zh: ['睡', '失眠', '睡不著', '醒', '夜間', '睡眠', '上床'] } },
    { title: { en: 'Dressing difficulties', zh: '穿衣困難' },
      text: { en: 'Lay clothes out in order and offer simple choices (two options, not ten).', zh: '按順序放好衣服，並提供簡單選擇（兩個，而不是十個）。' },
      kw: { en: ['dressing', 'clothes', 'dress', 'clothing', 'getting dressed', 'undress'], zh: ['穿衣', '衣服', '換衣服', '穿', '著衫', '脫衣'] } },
    { title: { en: 'Refusing medicine', zh: '拒絕服藥' },
      text: { en: 'Stay calm, try again later, and ask the doctor about other forms such as liquid or a patch.', zh: '保持冷靜，稍後再試，並向醫生查詢藥水或藥貼等其他劑型。' },
      kw: { en: ['medicine', 'medication', 'pills', 'tablets', 'drugs', 'refusing pills', 'wont take'], zh: ['藥', '藥物', '藥丸', '吃藥', '服藥', '藥水', '拒絕吃藥'] } },
    { title: { en: 'Toilet accidents', zh: '如廁失禁' },
      text: { en: 'Set a regular toilet routine, keep the bathroom easy to reach and well lit, and stay calm and reassuring.', zh: '定時提醒如廁，保持廁所方便到達、光線充足，並保持冷靜、安撫對方。' },
      kw: { en: ['toilet', 'bathroom', 'accident', 'incontinence', 'wetting', 'pee', 'urine'], zh: ['廁所', '如廁', '失禁', '尿', '小便', '弄濕', '去廁所'] } },
    { title: { en: 'Pain or discomfort', zh: '痛楚或不適' },
      text: { en: 'Look for the cause, offer comfort, and call a doctor if pain is new, strong, or does not go away.', zh: '找出原因，給予安慰；若疼痛是新出現、劇烈或持續不退，應聯絡醫生。' },
      kw: { en: ['pain', 'hurt', 'sore', 'discomfort', 'ache', 'groaning'], zh: ['痛', '疼痛', '不適', '痛楚', '不舒服'] } },
    { title: { en: 'Crying or sadness', zh: '哭泣或難過' },
      text: { en: 'Sit with them, offer a warm smile and gentle touch, and listen. A favourite song or photo may comfort them.', zh: '陪在身旁，給予溫暖的笑容和輕柔的觸碰，並聆聽。喜歡的歌或相片也許能安慰他們。' },
      kw: { en: ['crying', 'sad', 'depressed', 'depression', 'tears', 'upset', 'down', 'low'], zh: ['哭', '哭泣', '難過', '傷心', '情緒低落', '抑鬱', '眼淚'] } },
    { title: { en: 'Anxiety or nervousness', zh: '焦慮或緊張' },
      text: { en: 'Speak slowly and calmly, keep a steady routine, and reassure them they are safe. Gentle touch can help.', zh: '放慢語速、語氣平靜，維持穩定作息，並向他們保證他們很安全。輕柔觸碰也有幫助。' },
      kw: { en: ['anxious', 'anxiety', 'nervous', 'worried', 'worry', 'fear', 'scared', 'afraid', 'panic'], zh: ['焦慮', '緊張', '擔心', '害怕', '恐懼', '不安', '驚慌'] } },
    { title: { en: 'Hallucinations', zh: '幻覺' },
      text: { en: 'Stay calm, do not argue, comfort them, and gently change the activity. Tell the doctor if it happens often.', zh: '保持冷靜，不要爭辯，給予安慰，並溫和地轉換活動。若經常發生，應告知醫生。' },
      kw: { en: ['hallucination', 'seeing things', 'visions', 'hearing voices', 'imagining'], zh: ['幻覺', '幻聽', '看到東西', '聽到聲音', '想像'] } },
    { title: { en: 'Wanting to go home', zh: '想回家' },
      text: { en: 'Do not argue. Reassure them they are safe, talk about home in a warm way, and gently change the subject.', zh: '不要爭辯。向他們保證他們很安全，用溫暖的語氣談談家，並溫和地轉換話題。' },
      kw: { en: ['home', 'go home', 'want to leave', 'leave', 'go out', 'my house'], zh: ['回家', '想家', '離開', '出去', '我的家'] } }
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

    // Split the query into words and match if any word appears in the entry's
    // title, text, or keywords (English or Chinese). This way "angry" finds
    // "anger", "pills" finds "medicine", and short Chinese words still work.
    var tokens = q.split(/\s+/).filter(function (tok) { return tok !== ''; });

    var matches = ENTRIES.filter(function (e) {
      var hay = [e.title.en, e.title.zh, e.text.en, e.text.zh]
        .concat(e.kw.en, e.kw.zh)
        .join(' ')
        .toLowerCase();
      return tokens.some(function (tok) { return hay.indexOf(tok) !== -1; });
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
