// translations.js — every piece of text on the site, in English and 中文 (Traditional).
// Each UI string has a key; HTML elements reference it with data-i18n="key".
(function (global) {
  'use strict';

  var TRANSLATIONS = {
    en: {
      'brand.name': 'Remember Together',

      'nav.home': 'Home',
      'nav.learn': 'Learn',
      'nav.care': 'Care tools',
      'nav.memory': 'Memory',
      'nav.activities': 'Activities',
      'nav.emergency': 'Emergency',

      'toggle.language': '中文',
      'toggle.largeText.on': 'Larger text: On',
      'toggle.largeText.off': 'Larger text: Off',

      'device.label': 'Screen:',
      'device.computer': 'Computer',
      'device.tablet': 'Tablet',
      'device.phone': 'Phone',

      'home.hello': 'Welcome',
      'home.intro': 'A gentle website to help families living with dementia — for caregivers and the person you care for.',
      'home.pick': 'Choose where you would like to start:',

      'home.card.learn': 'Learn about dementia',
      'home.card.learn.desc': 'What is dementia, its stages, and how to communicate.',
      'home.card.care': 'Caregiver tools',
      'home.card.care.desc': 'Daily plans, checklists, and guides to help you care.',
      'home.card.memory': 'Memory & photos',
      'home.card.memory.desc': 'A today board, photo cards, and memory games.',
      'home.card.activities': 'Activities',
      'home.card.activities.desc': 'Mood check, writing practice, games and music.',
      'home.card.emergency': 'Emergency',
      'home.card.emergency.desc': 'Who to call and what to have ready.',

      'footer.disclaimer.title': 'Please note',
      'footer.disclaimer': 'This website gives general information. It is not medical advice. Always talk to a doctor or nurse about health decisions.',

      'comingsoon': 'This section is coming soon.'
    },

    zh: {
      'brand.name': '記憶與我',

      'nav.home': '首頁',
      'nav.learn': '認識失智症',
      'nav.care': '照顧工具',
      'nav.memory': '記憶',
      'nav.activities': '活動',
      'nav.emergency': '緊急',

      'toggle.language': 'English',
      'toggle.largeText.on': '放大字體：開',
      'toggle.largeText.off': '放大字體：關',

      'device.label': '螢幕：',
      'device.computer': '電腦',
      'device.tablet': '平板',
      'device.phone': '手機',

      'home.hello': '歡迎',
      'home.intro': '這是一個溫柔的網站，幫助受失智症影響的家庭——為照顧者和您所照顧的人而設。',
      'home.pick': '請選擇您想開始的地方：',

      'home.card.learn': '認識失智症',
      'home.card.learn.desc': '什麼是失智症、其階段，以及如何溝通。',
      'home.card.care': '照顧工具',
      'home.card.care.desc': '每日計劃、清單和指南，助您照顧。',
      'home.card.memory': '記憶與相片',
      'home.card.memory.desc': '今日看板、相片卡片和記憶遊戲。',
      'home.card.activities': '活動',
      'home.card.activities.desc': '心情檢查、書寫練習、遊戲和音樂。',
      'home.card.emergency': '緊急情況',
      'home.card.emergency.desc': '應該聯絡誰，以及需要準備什麼。',

      'footer.disclaimer.title': '請注意',
      'footer.disclaimer': '本網站只提供一般資訊，並非醫療建議。關於健康決定，請務必諮詢醫生或護士。',

      'comingsoon': '此部分即將推出。'
    }
  };

  global.RTTranslations = TRANSLATIONS;
})(window);
