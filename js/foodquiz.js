// foodquiz.js — a food favourites quiz: go through common foods one at a time
// and mark Love / OK / Don't like / Not sure. The result shows a suggested meal
// plan (breakfast / lunch / dinner / snack), matching recipes with clear steps,
// a "Watch on YouTube" link, and a printable summary. Saved to rt.foods.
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
    { id: 'milk', emoji: '🥛', label: { en: 'Milk', zh: '牛奶' } },
    { id: 'mango', emoji: '🥭', label: { en: 'Mango', zh: '芒果' } },
    { id: 'pear', emoji: '🍐', label: { en: 'Pear', zh: '梨' } },
    { id: 'papaya', emoji: '🍈', label: { en: 'Papaya', zh: '木瓜' } },
    { id: 'watermelon', emoji: '🍉', label: { en: 'Watermelon', zh: '西瓜' } },
    { id: 'grapes', emoji: '🍇', label: { en: 'Grapes', zh: '葡萄' } },
    { id: 'pumpkin', emoji: '🎃', label: { en: 'Pumpkin', zh: '南瓜' } },
    { id: 'sweetpotato', emoji: '🍠', label: { en: 'Sweet potato', zh: '番薯' } },
    { id: 'spinach', emoji: '🥬', label: { en: 'Spinach', zh: '菠菜' } },
    { id: 'corn', emoji: '🌽', label: { en: 'Corn', zh: '粟米' } },
    { id: 'potato', emoji: '🥔', label: { en: 'Potato', zh: '馬鈴薯' } },
    { id: 'tofu', emoji: '🍥', label: { en: 'Tofu', zh: '豆腐' } },
    { id: 'pork', emoji: '🥩', label: { en: 'Pork', zh: '豬肉' } },
    { id: 'prawn', emoji: '🍤', label: { en: 'Prawn', zh: '蝦' } },
    { id: 'pasta', emoji: '🍝', label: { en: 'Pasta', zh: '意粉' } },
    { id: 'oats', emoji: '🌾', label: { en: 'Oats', zh: '燕麥' } },
    { id: 'dumpling', emoji: '🥟', label: { en: 'Dumplings', zh: '餃子' } },
    { id: 'honey', emoji: '🍯', label: { en: 'Honey', zh: '蜂蜜' } },
    { id: 'custard', emoji: '🍮', label: { en: 'Egg custard', zh: '燉蛋' } },
    { id: 'yogurt', emoji: '🍦', label: { en: 'Yogurt', zh: '乳酪' } },
    { id: 'cheese', emoji: '🧀', label: { en: 'Cheese', zh: '芝士' } }
  ];

  // Recipes matched to the foods they like. Each recipe lists the food ids
  // (from FOODS) it is built around, plus a meal slot for the meal plan.
  // recommend() scores them against ratings.
  var RECIPES = [
    { meal: 'breakfast', name: { en: 'Chicken congee', zh: '雞肉粥' }, uses: ['congee', 'chicken'], hint: { en: 'Soft, warming and easy to eat.', zh: '軟滑、暖胃，容易進食。' }, time: { en: '30-40 min', zh: '30-40 分鐘' }, steps: [
      { en: 'Rinse half a cup of rice, then cook with 4 cups of water.', zh: '洗半杯米，加入 4 杯水煮。' },
      { en: 'Add the chicken pieces and simmer gently for 30 minutes until soft.', zh: '加入雞肉，慢火煮 30 分鐘至軟滑。' },
      { en: 'Serve warm in a bowl.', zh: '盛入碗中，趁暖享用。' }
    ] },
    { meal: 'lunch', name: { en: 'Tender fish on rice', zh: '魚片拌飯' }, uses: ['fish', 'rice'], hint: { en: 'Soft fish over warm rice.', zh: '軟嫩的魚配暖飯。' }, time: { en: '15 min', zh: '15 分鐘' }, steps: [
      { en: 'Steam the fish for 10-12 minutes until it flakes easily.', zh: '將魚蒸 10-12 分鐘至魚肉容易散開。' },
      { en: 'Flake the fish and carefully remove all bones.', zh: '拆碎魚肉，仔細挑走所有魚骨。' },
      { en: 'Serve over a bowl of warm rice.', zh: '鋪在暖飯上即可。' }
    ] },
    { meal: 'lunch', name: { en: 'Tomato egg noodles', zh: '番茄雞蛋麵' }, uses: ['tomato', 'egg', 'noodles'], hint: { en: 'A mild, familiar noodle dish.', zh: '溫和熟悉的麵食。' }, time: { en: '15 min', zh: '15 分鐘' }, steps: [
      { en: 'Boil the noodles for 8-10 minutes until soft, then drain.', zh: '將麵條煮 8-10 分鐘至軟，然後瀝乾。' },
      { en: 'Scramble the egg and stir-fry with the chopped tomato for 3 minutes.', zh: '打散雞蛋，與切碎的番茄一起炒 3 分鐘。' },
      { en: 'Mix with the noodles and serve warm.', zh: '與麵條拌勻，趁暖享用。' }
    ] },
    { meal: 'breakfast', name: { en: 'Steamed egg custard', zh: '蒸水蛋' }, uses: ['egg'], hint: { en: 'Silky and gentle on the stomach.', zh: '滑嫩，容易消化。' }, time: { en: '15 min', zh: '15 分鐘' }, steps: [
      { en: 'Beat 2 eggs with 1 cup of warm water.', zh: '將 2 隻雞蛋與 1 杯暖水打勻。' },
      { en: 'Steam gently for 12-15 minutes until just set and silky.', zh: '小火蒸 12-15 分鐘至剛凝固、滑嫩。' }
    ] },
    { meal: 'lunch', name: { en: 'Chicken noodle soup', zh: '雞湯麵' }, uses: ['chicken', 'noodles', 'soup'], hint: { en: 'Warm soup with soft noodles.', zh: '暖湯配軟麵。' }, time: { en: '30 min', zh: '30 分鐘' }, steps: [
      { en: 'Simmer the chicken in water for 20 minutes to make a light broth.', zh: '將雞肉加水煮 20 分鐘成清湯。' },
      { en: 'Add the noodles and boil for 8 minutes until soft.', zh: '加入麵條煮 8 分鐘至軟。' },
      { en: 'Serve warm in a bowl.', zh: '盛入碗中趁暖享用。' }
    ] },
    { meal: 'snack', name: { en: 'Milk bread pudding', zh: '牛奶麵包布丁' }, uses: ['milk', 'bread'], hint: { en: 'Soft, sweet and comforting.', zh: '柔軟、香甜又窩心。' }, time: { en: '5 min', zh: '5 分鐘' }, steps: [
      { en: 'Tear the bread into small pieces in a dish.', zh: '將麵包撕成小塊，放入碟中。' },
      { en: 'Pour warm milk over and soak for 5 minutes until soft.', zh: '倒入暖牛奶，浸泡 5 分鐘至軟。' },
      { en: 'Serve warm and soft.', zh: '趁暖享用，口感柔軟。' }
    ] },
    { meal: 'breakfast', name: { en: 'Banana congee', zh: '香蕉粥' }, uses: ['banana', 'congee'], hint: { en: 'Naturally sweet and soft.', zh: '天然香甜又軟滑。' }, time: { en: '20 min', zh: '20 分鐘' }, steps: [
      { en: 'Cook the congee until soft, about 20 minutes.', zh: '將粥煮約 20 分鐘至軟滑。' },
      { en: 'Mash a banana and stir it in.', zh: '將香蕉壓成泥，拌入粥中。' },
      { en: 'Serve warm and naturally sweet.', zh: '趁暖享用，天然香甜。' }
    ] },
    { meal: 'lunch', name: { en: 'Carrot & broccoli rice', zh: '胡蘿蔔西蘭花飯' }, uses: ['carrot', 'broccoli', 'rice'], hint: { en: 'Soft vegetables with rice.', zh: '軟蔬菜配米飯。' }, time: { en: '15 min', zh: '15 分鐘' }, steps: [
      { en: 'Boil the carrot for 8 minutes and the broccoli for 5 minutes until soft.', zh: '紅蘿蔔煮 8 分鐘，西蘭花煮 5 分鐘至軟。' },
      { en: 'Chop them into small pieces.', zh: '切成小塊。' },
      { en: 'Mix into warm rice.', zh: '拌入暖飯中。' }
    ] },
    { meal: 'dinner', name: { en: 'Nourishing fish soup', zh: '滋補魚湯' }, uses: ['fish', 'soup'], hint: { en: 'Light and nourishing.', zh: '清淡又滋補。' }, time: { en: '40 min', zh: '40 分鐘' }, steps: [
      { en: 'Simmer the fish in water for 30 minutes to make a light soup.', zh: '將魚加水慢煮 30 分鐘成清湯。' },
      { en: 'Strain and carefully remove all bones.', zh: '隔渣並仔細挑走魚骨。' },
      { en: 'Serve the warm, clear soup.', zh: '趁暖享用清湯。' }
    ] },
    { meal: 'snack', name: { en: 'Biscuits with warm milk', zh: '餅乾配暖牛奶' }, uses: ['biscuit', 'milk'], hint: { en: 'A gentle, easy snack.', zh: '溫和簡單的小食。' }, time: { en: '5 min', zh: '5 分鐘' }, steps: [
      { en: 'Warm the milk for 1-2 minutes, not too hot.', zh: '將牛奶加熱 1-2 分鐘，不要太燙。' },
      { en: 'Dip soft biscuits in it for a few seconds and enjoy.', zh: '用軟餅乾蘸數秒後享用。' }
    ] },
    { meal: 'snack', name: { en: 'Stewed apple with tea', zh: '燉蘋果配茶' }, uses: ['apple', 'tea'], hint: { en: 'Soft apple and a warm drink.', zh: '軟蘋果配暖飲。' }, time: { en: '15 min', zh: '15 分鐘' }, steps: [
      { en: 'Peel and chop the apple, then soften in a little water for 10 minutes.', zh: '蘋果去皮切塊，加少許水煮 10 分鐘至軟。' },
      { en: 'Serve with a warm cup of tea.', zh: '配一杯暖茶享用。' }
    ] },
    { meal: 'breakfast', name: { en: 'Soft egg sandwich', zh: '軟蛋三明治' }, uses: ['egg', 'bread'], hint: { en: 'Soft egg in soft bread.', zh: '軟蛋夾在軟麵包中。' }, time: { en: '10 min', zh: '10 分鐘' }, steps: [
      { en: 'Softly scramble the egg for 2-3 minutes.', zh: '將蛋炒 2-3 分鐘至軟滑。' },
      { en: 'Place between soft bread and cut into small pieces.', zh: '夾在軟麵包中，切成小塊。' }
    ] },
    { meal: 'snack', name: { en: 'Fresh orange pieces', zh: '新鮮橙瓣' }, uses: ['orange'], hint: { en: 'Soft, juicy and easy to chew.', zh: '柔軟多汁，容易咀嚼。' }, time: { en: '5 min', zh: '5 分鐘' }, steps: [
      { en: 'Peel the orange and remove the seeds.', zh: '將橙去皮，並去掉籽。' },
      { en: 'Break into soft, bite-sized pieces.', zh: '分成一口大小的小瓣。' }
    ] },
    { meal: 'breakfast', name: { en: 'Pumpkin congee', zh: '南瓜粥' }, uses: ['pumpkin', 'congee'], hint: { en: 'Sweet and warming.', zh: '香甜又暖胃。' }, time: { en: '25 min', zh: '25 分鐘' }, steps: [
      { en: 'Peel and dice the pumpkin.', zh: '南瓜去皮切粒。' },
      { en: 'Cook with rice and water for 25 minutes until soft.', zh: '與米和水一起煮 25 分鐘至軟滑。' }
    ] },
    { meal: 'breakfast', name: { en: 'Oat porridge with honey', zh: '蜂蜜燕麥粥' }, uses: ['oats', 'milk', 'honey'], hint: { en: 'Creamy, warm and gentle.', zh: '綿滑、暖和又溫和。' }, time: { en: '10 min', zh: '10 分鐘' }, steps: [
      { en: 'Stir the oats into milk and simmer gently for 5 minutes.', zh: '將燕麥拌入牛奶，慢煮 5 分鐘。' },
      { en: 'Drizzle a little honey on top.', zh: '淋上少許蜂蜜。' }
    ] },
    { meal: 'breakfast', name: { en: 'Sweet potato porridge', zh: '番薯粥' }, uses: ['sweetpotato', 'congee'], hint: { en: 'Naturally sweet and filling.', zh: '天然香甜又飽肚。' }, time: { en: '25 min', zh: '25 分鐘' }, steps: [
      { en: 'Peel and dice the sweet potato.', zh: '番薯去皮切粒。' },
      { en: 'Cook with rice and water for 25 minutes until soft.', zh: '與米和水一起煮 25 分鐘至軟滑。' }
    ] },
    { meal: 'lunch', name: { en: 'Pork & spinach noodles', zh: '豬肉菠菜麵' }, uses: ['pork', 'spinach', 'noodles'], hint: { en: 'Savoury with soft greens.', zh: '鹹香配軟蔬菜。' }, time: { en: '20 min', zh: '20 分鐘' }, steps: [
      { en: 'Boil the noodles for 8-10 minutes until soft, then drain.', zh: '麵條煮 8-10 分鐘至軟，然後瀝乾。' },
      { en: 'Cook the minced pork for 5 minutes, then wilt the spinach for 2 minutes.', zh: '豬肉碎煮 5 分鐘，加入菠菜煮 2 分鐘至軟。' },
      { en: 'Mix together and serve warm.', zh: '拌勻趁暖享用。' }
    ] },
    { meal: 'lunch', name: { en: 'Prawn fried rice', zh: '蝦仁炒飯' }, uses: ['prawn', 'rice', 'egg'], hint: { en: 'Mild, soft and satisfying.', zh: '溫和、軟嫩又滿足。' }, time: { en: '15 min', zh: '15 分鐘' }, steps: [
      { en: 'Scramble the egg for 2 minutes.', zh: '將蛋炒 2 分鐘。' },
      { en: 'Add the prawns and cooked rice, and stir-fry for 4 minutes.', zh: '加入蝦和熟飯，炒 4 分鐘。' },
      { en: 'Serve warm.', zh: '趁暖享用。' }
    ] },
    { meal: 'lunch', name: { en: 'Tofu & tomato soup', zh: '豆腐番茄湯' }, uses: ['tofu', 'tomato', 'soup'], hint: { en: 'Light soup with soft tofu.', zh: '清湯配軟豆腐。' }, time: { en: '15 min', zh: '15 分鐘' }, steps: [
      { en: 'Simmer the tomato in water for 8 minutes.', zh: '番茄加水煮 8 分鐘。' },
      { en: 'Add soft tofu and warm through for 3 minutes.', zh: '加入軟豆腐再煮 3 分鐘。' }
    ] },
    { meal: 'lunch', name: { en: 'Potato & carrot mash', zh: '馬鈴薯紅蘿蔔泥' }, uses: ['potato', 'carrot', 'milk'], hint: { en: 'Smooth, soft and easy to eat.', zh: '順滑、軟綿容易進食。' }, time: { en: '20 min', zh: '20 分鐘' }, steps: [
      { en: 'Boil the potato for 15 minutes and the carrot for 10 minutes until soft.', zh: '馬鈴薯煮 15 分鐘，紅蘿蔔煮 10 分鐘至軟。' },
      { en: 'Mash together with a little warm milk.', zh: '加少許暖牛奶一起壓成泥。' }
    ] },
    { meal: 'dinner', name: { en: 'Pasta with soft vegetables', zh: '軟蔬菜意粉' }, uses: ['pasta', 'tomato', 'broccoli'], hint: { en: 'Filling with soft vegetables.', zh: '飽肚配軟蔬菜。' }, time: { en: '20 min', zh: '20 分鐘' }, steps: [
      { en: 'Boil the pasta for 10 minutes until soft, then drain.', zh: '意粉煮 10 分鐘至軟，然後瀝乾。' },
      { en: 'Simmer the chopped tomato for 5 minutes and the broccoli for 4 minutes.', zh: '番茄煮 5 分鐘，西蘭花煮 4 分鐘。' },
      { en: 'Mix together and serve warm.', zh: '拌勻趁暖享用。' }
    ] },
    { meal: 'dinner', name: { en: 'Steamed fish with pumpkin', zh: '南瓜蒸魚' }, uses: ['fish', 'pumpkin'], hint: { en: 'Soft fish and sweet pumpkin.', zh: '軟魚配香甜南瓜。' }, time: { en: '20 min', zh: '20 分鐘' }, steps: [
      { en: 'Steam the fish and diced pumpkin for 15 minutes until soft.', zh: '魚與南瓜粒蒸 15 分鐘至軟。' },
      { en: 'Remove all bones and serve.', zh: '挑走魚骨後享用。' }
    ] },
    { meal: 'dinner', name: { en: 'Chicken & potato soup', zh: '雞肉馬鈴薯湯' }, uses: ['chicken', 'potato', 'soup'], hint: { en: 'Hearty and warming.', zh: '豐富又暖胃。' }, time: { en: '30 min', zh: '30 分鐘' }, steps: [
      { en: 'Simmer the chicken and diced potato in water for 25 minutes.', zh: '雞肉與馬鈴薯粒加水煮 25 分鐘。' },
      { en: 'Serve warm.', zh: '趁暖享用。' }
    ] },
    { meal: 'dinner', name: { en: 'Spinach egg drop soup', zh: '菠菜蛋花湯' }, uses: ['spinach', 'egg', 'soup'], hint: { en: 'Light and soothing.', zh: '清淡又舒服。' }, time: { en: '10 min', zh: '10 分鐘' }, steps: [
      { en: 'Simmer chopped spinach in water for 3 minutes.', zh: '菠菜加水煮 3 分鐘。' },
      { en: 'Pour in beaten egg and stir gently for 2 minutes.', zh: '倒入蛋液輕輕攪拌 2 分鐘。' }
    ] },
    { meal: 'snack', name: { en: 'Steamed custard with mango', zh: '芒果燉蛋' }, uses: ['custard', 'egg', 'mango'], hint: { en: 'Silky with fresh fruit.', zh: '滑嫩配新鮮水果。' }, time: { en: '15 min', zh: '15 分鐘' }, steps: [
      { en: 'Steam the egg custard for 12 minutes until set.', zh: '燉蛋蒸 12 分鐘至凝固。' },
      { en: 'Top with diced mango.', zh: '放上芒果粒。' }
    ] },
    { meal: 'snack', name: { en: 'Watermelon & grapes cup', zh: '西瓜葡萄杯' }, uses: ['watermelon', 'grapes'], hint: { en: 'Cool, fresh and refreshing.', zh: '清涼新鮮又解渴。' }, time: { en: '5 min', zh: '5 分鐘' }, steps: [
      { en: 'Cut the watermelon into small, seedless pieces.', zh: '西瓜切成無籽小塊。' },
      { en: 'Add grapes cut in half.', zh: '加入切半的葡萄。' }
    ] },
    { meal: 'snack', name: { en: 'Yogurt with pear & honey', zh: '梨子蜂蜜乳酪' }, uses: ['yogurt', 'pear', 'honey'], hint: { en: 'Creamy and lightly sweet.', zh: '香滑微甜。' }, time: { en: '5 min', zh: '5 分鐘' }, steps: [
      { en: 'Dice a soft, ripe pear.', zh: '將熟梨切粒。' },
      { en: 'Spoon yogurt over and drizzle with honey.', zh: '舀上乳酪，淋上蜂蜜。' }
    ] },
    { meal: 'snack', name: { en: 'Cheesy mashed sweet potato', zh: '芝士番薯泥' }, uses: ['sweetpotato', 'cheese'], hint: { en: 'Soft, savoury-sweet and warming.', zh: '軟綿鹹甜又暖胃。' }, time: { en: '20 min', zh: '20 分鐘' }, steps: [
      { en: 'Steam the sweet potato for 15 minutes until soft.', zh: '番薯蒸 15 分鐘至軟。' },
      { en: 'Mash with a little cheese until soft.', zh: '加少許芝士壓成軟泥。' }
    ] }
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

  function youtubeUrl(r) {
    var q = L(r.name) + (lang() === 'zh' ? ' 食譜' : ' recipe');
    return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
  }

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

    [['like', 'food.like', '❤️'], ['ok', 'food.ok', '🙂'], ['no', 'food.no', '✋'], ['idk', 'food.idk', '🤔']].forEach(function (s) {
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

    var skip = global.document.createElement('button');
    skip.type = 'button';
    skip.className = 'btn btn-ghost';
    skip.textContent = t('food.skip');
    skip.addEventListener('click', function () {
      index = FOODS.length;
      showResult();
    });
    card.appendChild(skip);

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

  function foodById(id) {
    for (var i = 0; i < FOODS.length; i++) if (FOODS[i].id === id) return FOODS[i];
    return null;
  }

  // Score each recipe against the person's ratings. A recipe is dropped if it
  // uses any food they dislike; the rest are ranked by how many loved foods
  // (then "okay" foods) they contain.
  function recommend() {
    return RECIPES
      .map(function (r) {
        var liked = [];
        var oks = 0;
        var hasNo = false;
        r.uses.forEach(function (id) {
          var v = ratings[id];
          if (v === 'like') liked.push(foodById(id));
          else if (v === 'ok') oks++;
          else if (v === 'no') hasNo = true;
        });
        return { r: r, liked: liked, oks: oks, hasNo: hasNo };
      })
      .filter(function (x) { return !x.hasNo; })
      .sort(function (a, b) { return (b.liked.length - a.liked.length) || (b.oks - a.oks); });
  }

  function renderMealPlan(recs, likes) {
    var wrap = global.document.createElement('div');
    wrap.className = 'meal-plan';

    var h = global.document.createElement('h3');
    h.textContent = t('food.mealplan.h');
    wrap.appendChild(h);

    var grid = global.document.createElement('div');
    grid.className = 'meal-grid';

    ['breakfast', 'lunch', 'dinner', 'snack'].forEach(function (slot) {
      var match = null;
      for (var i = 0; i < recs.length; i++) {
        if (recs[i].r.meal === slot) { match = recs[i]; break; }
      }

      var cell = global.document.createElement('div');
      cell.className = 'meal-slot';

      var sh = global.document.createElement('h4');
      sh.className = 'meal-slot-h';
      sh.textContent = t('food.meal.' + slot);
      cell.appendChild(sh);

      if (match) {
        var nm = global.document.createElement('div');
        nm.className = 'meal-slot-name';
        nm.textContent = L(match.r.name);
        cell.appendChild(nm);

        var meta = global.document.createElement('div');
        meta.className = 'meal-slot-meta';
        meta.textContent = '⏱ ' + t('food.recipes.time') + ': ' + L(match.r.time);
        cell.appendChild(meta);
      } else {
        var none = global.document.createElement('p');
        none.className = 'empty';
        none.textContent = t('food.mealplan.none');
        cell.appendChild(none);

        if (likes.length) {
          var chips = global.document.createElement('div');
          chips.className = 'chips';
          likes.slice(0, 2).forEach(function (f) {
            var c = global.document.createElement('span');
            c.className = 'chip';
            c.textContent = f.emoji + ' ' + L(f.label);
            chips.appendChild(c);
          });
          cell.appendChild(chips);
        }
      }

      grid.appendChild(cell);
    });

    wrap.appendChild(grid);
    return wrap;
  }

  function showResult() {
    var startWrap = el('food-start-wrap');
    var card = el('food-card');
    var result = el('food-result');
    if (startWrap) startWrap.hidden = true;
    if (card) card.hidden = true;
    if (!result) return;
    result.innerHTML = '';

    var likes = [], oks = [], nos = [], idks = [];
    FOODS.forEach(function (f) {
      var r = ratings[f.id];
      if (r === 'like') likes.push(f);
      else if (r === 'ok') oks.push(f);
      else if (r === 'no') nos.push(f);
      else if (r === 'idk') idks.push(f);
    });

    var box = global.document.createElement('div');
    box.className = 'result';

    var tip = global.document.createElement('p');
    tip.textContent = t('food.result.tip');
    box.appendChild(tip);

    var recs = recommend();
    if (recs.length) {
      box.appendChild(renderMealPlan(recs, likes));
    }

    // Recipes generated from what they like (and don't like).
    var recH = global.document.createElement('h3');
    recH.textContent = t('food.recipes.h');
    box.appendChild(recH);

    if (!recs.length) {
      var none = global.document.createElement('p');
      none.className = 'empty';
      none.textContent = t('food.recipes.none');
      box.appendChild(none);
    } else {
      var recipeList = global.document.createElement('div');
      recipeList.className = 'recipe-list';
      recs.slice(0, 6).forEach(function (x) {
        var item = global.document.createElement('div');
        item.className = 'recipe';

        var rname = global.document.createElement('div');
        rname.className = 'recipe-name';
        rname.textContent = L(x.r.name);
        item.appendChild(rname);

        var rhint = global.document.createElement('div');
        rhint.className = 'recipe-hint';
        rhint.textContent = L(x.r.hint);
        item.appendChild(rhint);

        var rtime = global.document.createElement('div');
        rtime.className = 'recipe-time';
        rtime.textContent = '⏱ ' + t('food.recipes.time') + ': ' + L(x.r.time);
        item.appendChild(rtime);

        if (x.liked.length) {
          var rchips = global.document.createElement('div');
          rchips.className = 'chips';
          x.liked.forEach(function (f) {
            var c = global.document.createElement('span');
            c.className = 'chip';
            c.textContent = f.emoji + ' ' + L(f.label);
            rchips.appendChild(c);
          });
          item.appendChild(rchips);
        }

        var howto = global.document.createElement('button');
        howto.type = 'button';
        howto.className = 'btn btn-soft recipe-howto';
        howto.textContent = t('food.recipes.howto');
        var stepsBox = global.document.createElement('ol');
        stepsBox.className = 'recipe-steps';
        stepsBox.hidden = true;
        x.r.steps.forEach(function (s) {
          var li = global.document.createElement('li');
          li.className = 'recipe-step';
          li.textContent = L(s);
          stepsBox.appendChild(li);
        });
        howto.addEventListener('click', function () {
          var open = stepsBox.hidden;
          stepsBox.hidden = !open;
          howto.textContent = t(open ? 'food.recipes.howto.hide' : 'food.recipes.howto');
        });
        item.appendChild(howto);
        item.appendChild(stepsBox);

        var watch = global.document.createElement('a');
        watch.className = 'watch-link';
        watch.href = youtubeUrl(x.r);
        watch.target = '_blank';
        watch.rel = 'noopener';
        watch.textContent = '▶ ' + t('food.watch');
        item.appendChild(watch);

        recipeList.appendChild(item);
      });
      box.appendChild(recipeList);
    }

    [['food.done.h', likes], ['food.done.okay', oks], ['food.done.no', nos], ['food.done.idk', idks]].forEach(function (g) {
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

    var actions = global.document.createElement('div');
    actions.className = 'actions';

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
    actions.appendChild(restart);

    var printBtn = global.document.createElement('button');
    printBtn.type = 'button';
    printBtn.className = 'btn btn-primary';
    printBtn.textContent = t('food.print');
    printBtn.addEventListener('click', function () { global.window.print(); });
    actions.appendChild(printBtn);

    box.appendChild(actions);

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
