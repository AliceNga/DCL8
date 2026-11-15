/**
 * Tiếng Anh 8 Global Success – Unit 8: Shopping
 * Nội dung ôn SGK, đối chiếu trực tiếp từng trang sách học sinh:
 * PDF trang 84–93 (tương ứng trang in trong sách 82–91).
 * Đầy đủ hình ảnh và đoạn văn cho tất cả các bài có ảnh / đoạn đọc trong SGK.
 */

const U8_GETTING_STARTED_DIALOGUE = `<div class="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm leading-relaxed space-y-1.5">
  <div class="font-extrabold text-indigo-700 text-xs uppercase tracking-wider mb-1">Getting Started (Ex 1) • Dialogue: My favourite shopping place</div>
  <div class="flex flex-col md:flex-row gap-3 items-start">
    <div class="space-y-1 flex-1">
      <div><strong>Mai:</strong> How was your trip to Bac Ha, Alice?</div>
      <div><strong>Alice:</strong> It’s awesome. I like Bac Ha Fair most. It’s an <mark class="bg-amber-200 px-1 rounded font-semibold">open-air market</mark> in Lao Cai.</div>
      <div><strong>Mai:</strong> What do you like about it?</div>
      <div><strong>Alice:</strong> Many things. The people at the market were wearing really colourful costumes.</div>
      <div><strong>Mai:</strong> Yeah … They came from different minority groups.</div>
      <div><strong>Alice:</strong> I think so, and most of the products sold at the market were <mark class="bg-amber-200 px-1 rounded font-semibold">home-grown</mark> and <mark class="bg-amber-200 px-1 rounded font-semibold">home-made</mark>. I love it.</div>
      <div><strong>Mai:</strong> Do you have similar markets in New Zealand?</div>
      <div><strong>Alice:</strong> Yes, we do. Back in my city, Auckland, we have a <mark class="bg-amber-200 px-1 rounded font-semibold">farmers’ market</mark> every Saturday where farmers sell their products. My mother loves shopping there, and she rarely misses one.</div>
      <div><strong>Mai:</strong> I prefer shopping at the <mark class="bg-amber-200 px-1 rounded font-semibold">supermarket</mark>. I can find almost everything I need there, and I don’t have to <mark class="bg-amber-200 px-1 rounded font-semibold">bargain</mark>. All the items have fixed prices on their <mark class="bg-amber-200 px-1 rounded font-semibold">price tags</mark>.</div>
      <div><strong>Alice:</strong> Right. It’s more convenient.</div>
      <div><strong>Mai:</strong> Yeah … Oh, I’ve got to go. My art lesson starts at one o’clock, and I want to go to a <mark class="bg-amber-200 px-1 rounded font-semibold">convenience store</mark> on the way. See you later.</div>
      <div><strong>Alice:</strong> See you.</div>
    </div>
    <div class="w-full md:w-44 shrink-0 bg-white p-1.5 rounded-lg border border-slate-200 text-center">
      <img src="assets/sgk_u8/u8_gs_fair.png" alt="Bac Ha Open-Air Fair" class="w-full h-36 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u8/u8_gs_fair.png';" />
      <div class="text-[11px] font-bold text-slate-600 mt-1">Bac Ha Fair (open-air market)</div>
    </div>
  </div>
</div>`;

const U8_COMM_COMPLAINT_DIALOGUE = `<div class="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm leading-relaxed space-y-1.5">
  <div class="font-extrabold text-indigo-700 text-xs uppercase tracking-wider">Communication (Ex 1) • Everyday English: Making complaints</div>
  <div class="p-3 rounded-lg bg-white border border-sky-200 space-y-1">
    <div><strong>Tom:</strong> <mark class="bg-amber-200 px-1 rounded font-semibold">I’m calling to make a complaint about</mark> the SMART backpack I ordered from you last week. I got it this morning, and it’s smaller than the one you advertised online.</div>
    <div><strong>Trang:</strong> Well … Let me check it.</div>
    <div><strong>Tom:</strong> And <mark class="bg-amber-200 px-1 rounded font-semibold">I’m not happy with</mark> the colour, either. In your picture it’s dark brown, and this one is yellowish brown.</div>
    <div><strong>Trang:</strong> I’m sorry about that. I’ll send you another one.</div>
  </div>
</div>`;

const U8_SHOPPING_CENTRES_CONTEXT = `<div class="rounded-xl bg-sky-50/70 border border-sky-200 p-4 text-sm leading-relaxed space-y-2.5">
  <div class="font-extrabold text-sky-900 text-xs uppercase tracking-wider">Skills 1 Reading (Ex 2–3) • Why We Go to Shopping Centres</div>
  <p>Shopping centres attract a lot of customers, especially at the weekend, on holidays, or during sales. People go there to shop. Shopping centres offer a wide range of products to choose from. Customers can touch the products and try on clothes and shoes. This makes them feel more comfortable when they decide to buy something.</p>
  <p>However, people also go to shopping centres for many other reasons. Some people go there for entertainment. These centres often offer <mark class="bg-amber-200 px-1 rounded font-semibold">year-round</mark> free entertainment for customers of all ages such as live music and special performances. During holidays, shoppers can see decorations and join in the holiday excitement. It’s a good way to relax. Some people go there just to hang out with friends. They go browsing and chat while wandering through the shopping malls. Others visit shopping centres to get exercise. They enjoy walking for one or two hours in clean and well-lit areas. Some people even go there to avoid the heat or cold outside. Shopping centres offer free air conditioning and heating.</p>
</div>`;

window.ENGLISH_UNIT8_SGK_DATABASE = [
  // ==========================================================
  // GETTING STARTED (Book pp. 82–83 / PDF pp. 84–85)
  // ==========================================================
  {
    id: 'en_u8_vocab_1', exKey: 'vocabulary', exTitle: 'Từ vựng • Địa điểm mua sắm (Ex 1–2)', sourcePages: [84, 85],
    questionText: 'Read the Getting Started conversation (Ex 2). Mai and Alice mentioned four places where they can buy things: 1. <em>open-air market</em>, 2. ________, 3. ________, 4. ________. Which list correctly completes items 2–4?',
    readingContext: U8_GETTING_STARTED_DIALOGUE,
    options: [
      { text: '2. farmers’ market — 3. supermarket — 4. convenience store', isCorrect: true },
      { text: '2. discount shop — 3. online shop — 4. department store', isCorrect: false },
      { text: '2. florist’s — 3. clothes shop — 4. dollar store', isCorrect: false },
      { text: '2. shopping centre — 3. farmers’ market — 4. bakery', isCorrect: false }
    ],
    explanation: 'Trong hội thoại Getting Started trang 82 SGK, Mai và Alice nhắc tới 4 địa điểm mua sắm: 1. <em>open-air market</em> (Bac Ha Fair), 2. <em>farmers’ market</em> (chợ nông sản ở Auckland), 3. <em>supermarket</em> (siêu thị), 4. <em>convenience store</em> (cửa hàng tiện lợi).'
  },
  {
    id: 'en_u8_vocab_2', exKey: 'vocabulary', exTitle: 'Từ vựng • Đặc điểm chợ & siêu thị (Ex 3)', sourcePages: [85],
    questionText: 'Match the types of markets (1. <em>open-air market</em>, 2. <em>supermarket</em>) with their features (a–e) in Getting Started (Ex 3):<br><em>a. It’s outdoor. | b. Goods are displayed on shelves. | c. Shoppers can bargain. | d. All items have fixed prices. | e. The weather does not affect shopping.</em>',
    options: [
      { text: '1 (open-air market): a, c — 2 (supermarket): b, d, e', isCorrect: true },
      { text: '1 (open-air market): a, b, c — 2 (supermarket): d, e', isCorrect: false },
      { text: '1 (open-air market): c, d — 2 (supermarket): a, b, e', isCorrect: false },
      { text: '1 (open-air market): a, e — 2 (supermarket): b, c, d', isCorrect: false }
    ],
    explanation: 'Chợ ngoài trời (<em>open-air market</em>): ở ngoài trời (a) và người mua có thể trả giá/mặc cả (c). Siêu thị (<em>supermarket</em>): hàng hoá bày trên kệ (b), giá niêm yết cố định (d) và thời tiết không ảnh hưởng đến việc mua sắm (e).'
  },
  {
    id: 'en_u8_vocab_3', exKey: 'vocabulary', exTitle: 'Từ vựng • Mua sắm (Ex 4)', sourcePages: [85],
    questionText: 'Complete sentences 1–3 with words/phrases from Getting Started (Ex 4):<br>(1) – What is “________”? – It’s when buyers talk to the sellers to get a lower price.<br>(2) A ________ is a small shop and is usually open 24/7.<br>(3) This salad is made of ________ vegetables.',
    options: [
      { text: 'bargain; convenience store; home-grown', isCorrect: true },
      { text: 'price tag; supermarket; home-made', isCorrect: false },
      { text: 'bargain; speciality shop; home-made', isCorrect: false },
      { text: 'home-made; convenience store; bargain', isCorrect: false }
    ],
    explanation: '(1) <em>bargain</em> (trả giá, mặc cả); (2) <em>convenience store</em> (cửa hàng tiện lợi mở 24/7); (3) <em>home-grown</em> (tự trồng tại nhà/vườn).'
  },
  {
    id: 'en_u8_vocab_4', exKey: 'vocabulary', exTitle: 'Từ vựng • Mua sắm & Cửa hàng chuyên biệt (Ex 4–5)', sourcePages: [85],
    questionText: 'Complete sentences (4)–(5) in Ex 4 and name the two speciality shops shown in the pictures in Ex 5: “How much is this T-shirt? I cannot see the (4) ________.” / “Try our (5) ________ bread, Mai. My mother made it this morning.”',
    visualComponent: `<div class="rounded-xl bg-slate-50 border border-slate-200 p-3">
      <div class="grid grid-cols-2 gap-3 max-w-md mx-auto">
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u8/u8_gs_clothes.png" alt="Speciality shop A" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u8/u8_gs_clothes.png';" /><div class="text-xs font-extrabold text-indigo-600 mt-1">Pic A (Ex 5)</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u8/u8_gs_florist.png" alt="Speciality shop B" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u8/u8_gs_florist.png';" /><div class="text-xs font-extrabold text-indigo-600 mt-1">Pic B (Ex 5)</div></div>
      </div>
    </div>`,
    options: [
      { text: '(4) price tag; (5) home-made | Shops: clothes shop (A), florist’s (B)', isCorrect: true },
      { text: '(4) bargain; (5) home-grown | Shops: bakery (A), bookshop (B)', isCorrect: false },
      { text: '(4) price tag; (5) home-grown | Shops: clothes shop (A), butcher’s (B)', isCorrect: false },
      { text: '(4) shopaholic; (5) home-made | Shops: florist’s (A), clothes shop (B)', isCorrect: false }
    ],
    explanation: '(4) <em>price tag</em> (nhãn giá); (5) <em>home-made</em> (tự làm ở nhà). Hai cửa hàng chuyên biệt (<em>speciality shops</em>) trong hình Ex 5 là <em>clothes shop</em> (cửa hàng quần áo) và <em>florist’s</em> (tiệm hoa).'
  },

  // ==========================================================
  // A CLOSER LOOK 1: VOCABULARY & PRONUNCIATION (Book p. 84 / PDF p. 86)
  // ==========================================================
  {
    id: 'en_u8_vocab_5', exKey: 'vocabulary', exTitle: 'Từ vựng • Mua sắm (A Closer Look 1 Ex 1)', sourcePages: [86],
    questionText: 'Look at pictures 1–5 in A Closer Look 1 (Ex 1) and match each picture with the correct word or phrase from the box: <em>shopaholic, price tag, Internet access, browsing, on sale</em>.',
    visualComponent: `<div class="rounded-xl bg-slate-50 border border-slate-200 p-3">
      <div class="grid grid-cols-2 sm:grid-cols-5 gap-2">
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u8/u8_acl1_1.png" alt="Picture 1" class="w-full h-24 object-contain rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u8/u8_acl1_1.png';" /><div class="text-xs font-extrabold text-indigo-600 mt-1">1</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u8/u8_acl1_2.png" alt="Picture 2" class="w-full h-24 object-contain rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u8/u8_acl1_2.png';" /><div class="text-xs font-extrabold text-indigo-600 mt-1">2</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u8/u8_acl1_3.png" alt="Picture 3" class="w-full h-24 object-contain rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u8/u8_acl1_3.png';" /><div class="text-xs font-extrabold text-indigo-600 mt-1">3</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u8/u8_acl1_4.png" alt="Picture 4" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u8/u8_acl1_4.png';" /><div class="text-xs font-extrabold text-indigo-600 mt-1">4</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u8/u8_acl1_5.png" alt="Picture 5" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u8/u8_acl1_5.png';" /><div class="text-xs font-extrabold text-indigo-600 mt-1">5</div></div>
      </div>
    </div>`,
    options: [
      { text: '1. price tag, 2. shopaholic, 3. on sale, 4. browsing, 5. Internet access', isCorrect: true },
      { text: '1. on sale, 2. browsing, 3. price tag, 4. shopaholic, 5. Internet access', isCorrect: false },
      { text: '1. price tag, 2. browsing, 3. on sale, 4. shopaholic, 5. Internet access', isCorrect: false },
      { text: '1. Internet access, 2. shopaholic, 3. price tag, 4. on sale, 5. browsing', isCorrect: false }
    ],
    explanation: 'A Closer Look 1 Ex 1 trang 84 SGK: 1. <em>price tag</em> (nhãn giá $1.00), 2. <em>shopaholic</em> (người nghiện mua sắm), 3. <em>on sale</em> (đang giảm giá 50% off), 4. <em>browsing</em> (đi dạo xem đồ), 5. <em>Internet access</em> (truy cập Wi-Fi / Internet).'
  },
  {
    id: 'en_u8_vocab_6', exKey: 'vocabulary', exTitle: 'Từ vựng • Đặc điểm nơi mua sắm (Ex 2)', sourcePages: [86],
    questionText: 'Match the shopping places (1–5) with their characteristics (a–e) in A Closer Look 1 (Ex 2):<br>1. a speciality shop | 2. a discount shop | 3. a supermarket | 4. an online shop | 5. an open-air market<br><em>a. offers lower prices on all products | b. uses the Internet to sell goods and services | c. often outdoor and offers a wide range of goods; buyers can bargain | d. a large indoor shopping place with fixed prices | e. offers one or two specific kinds of goods</em>',
    options: [
      { text: '1-e, 2-a, 3-d, 4-b, 5-c', isCorrect: true },
      { text: '1-a, 2-e, 3-d, 4-b, 5-c', isCorrect: false },
      { text: '1-e, 2-a, 3-c, 4-b, 5-d', isCorrect: false },
      { text: '1-b, 2-a, 3-d, 4-e, 5-c', isCorrect: false }
    ],
    explanation: '1-e (cửa hàng chuyên biệt bán 1–2 loại hàng cụ thể); 2-a (cửa hàng giảm giá); 3-d (siêu thị lớn trong nhà giá cố định); 4-b (cửa hàng trực tuyến qua Internet); 5-c (chợ ngoài trời có thể mặc cả).'
  },
  {
    id: 'en_u8_vocab_7', exKey: 'vocabulary', exTitle: 'Từ vựng • Mua sắm (Ex 3.1–3)', sourcePages: [86],
    questionText: 'Complete sentences 1–3 from A Closer Look 1 (Ex 3):<br>(1) There are many ________ in a shopping centre.<br>(2) I spent the whole morning just ________ online for clothes, but I didn’t buy anything.<br>(3) Alice doesn’t know how to ________, so she paid too much for her T-shirt.',
    options: [
      { text: 'speciality shops; browsing; bargain', isCorrect: true },
      { text: 'range of products; bargain; browsing', isCorrect: false },
      { text: 'shopaholic; browsing; bargain', isCorrect: false },
      { text: 'speciality shops; shopping; sell', isCorrect: false }
    ],
    explanation: '(1) <em>speciality shops</em> (nhiều cửa hàng chuyên biệt); (2) <em>browsing online</em> (lướt xem hàng trực tuyến không mua); (3) <em>know how to bargain</em> (biết cách mặc cả).'
  },
  {
    id: 'en_u8_vocab_8', exKey: 'vocabulary', exTitle: 'Từ vựng • Mua sắm (Ex 3.4–5)', sourcePages: [86],
    questionText: 'Complete sentences 4–5 from A Closer Look 1 (Ex 3):<br>(4) Both online and offline supermarkets offer a wide ________.<br>(5) She’s a ________. She spends too much time and money shopping.',
    options: [
      { text: 'range of products; shopaholic', isCorrect: true },
      { text: 'price tag; shopaholic', isCorrect: false },
      { text: 'range of products; florist', isCorrect: false },
      { text: 'discount shop; speciality', isCorrect: false }
    ],
    explanation: '(4) <em>a wide range of products</em> (nhiều chủng loại hàng hóa đa dạng); (5) <em>shopaholic</em> (người nghiện mua sắm).'
  },
  {
    id: 'en_u8_phonetics_1', exKey: 'phonetics', exTitle: 'Phát âm • /sp/ và /st/ (Ex 4)', sourcePages: [86],
    isAudioQuiz: true,
    questionText: 'Choose the word that contains the consonant cluster <strong>/sp/</strong> (unlike the /st/ words in A Closer Look 1 Ex 4):',
    options: [
      { text: '<u>sp</u>eciality', raw: 'speciality', isCorrect: true },
      { text: '<u>st</u>all', raw: 'stall', isCorrect: false },
      { text: '<u>st</u>aff', raw: 'staff', isCorrect: false },
      { text: 'hone<u>st</u>', raw: 'honest', isCorrect: false }
    ],
    explanation: '<strong>speciality</strong> /ˌspeʃiˈæləti/ chứa âm <strong>/sp/</strong>; các từ <em>stall, staff, honest</em> chứa âm <strong>/st/</strong>.'
  },
  {
    id: 'en_u8_phonetics_2', exKey: 'phonetics', exTitle: 'Phát âm • /sp/ và /st/ (Ex 4)', sourcePages: [86],
    isAudioQuiz: true,
    questionText: 'Choose the word that contains the consonant cluster <strong>/st/</strong> (unlike the /sp/ words in A Closer Look 1 Ex 4):',
    options: [
      { text: 'out<u>st</u>and', raw: 'outstand', isCorrect: true },
      { text: '<u>sp</u>end', raw: 'spend', isCorrect: false },
      { text: 're<u>sp</u>ect', raw: 'respect', isCorrect: false },
      { text: 'cla<u>sp</u>', raw: 'clasp', isCorrect: false }
    ],
    explanation: '<strong>outstand</strong> /ˌaʊtˈstænd/ (cũng như <em>waste, stall, staff</em>) chứa âm <strong>/st/</strong>; <em>spend, respect, clasp, space</em> chứa âm <strong>/sp/</strong>.'
  },
  {
    id: 'en_u8_phonetics_3', exKey: 'phonetics', exTitle: 'Phát âm • /sp/ và /st/ (Ex 5.1–2)', sourcePages: [86],
    isAudioQuiz: true,
    questionText: 'In A Closer Look 1 (Ex 5.1–2): “There is a three-<u>storey</u> <u>sports</u> centre in my neighbourhood.” & “The <u>assistant</u> at her shop always gives us <u>special</u> attention.” Identify the two words with <strong>/sp/</strong>.',
    options: [
      { text: 'sports, special', raw: 'sports special', isCorrect: true },
      { text: 'storey, assistant', raw: 'storey assistant', isCorrect: false },
      { text: 'sports, assistant', raw: 'sports assistant', isCorrect: false },
      { text: 'storey, special', raw: 'storey special', isCorrect: false }
    ],
    explanation: '<em><strong>sp</strong>orts</em> và <em><strong>sp</strong>ecial</em> phát âm với cụm phụ âm <strong>/sp/</strong>; <em><strong>st</strong>orey</em> và <em>assi<strong>st</strong>ant</em> phát âm với âm <strong>/st/</strong>.'
  },
  {
    id: 'en_u8_phonetics_4', exKey: 'phonetics', exTitle: 'Phát âm • /sp/ và /st/ (Ex 5.3–4)', sourcePages: [86],
    isAudioQuiz: true,
    questionText: 'In A Closer Look 1 (Ex 5.3–4): “The shop owner treats his <u>customers</u> with a lot of <u>respect</u>.” & “The food at that <u>restaurant</u> is too <u>spicy</u> for me.” Which words contain <strong>/st/</strong>?',
    options: [
      { text: 'customers, restaurant', raw: 'customers restaurant', isCorrect: true },
      { text: 'respect, spicy', raw: 'respect spicy', isCorrect: false },
      { text: 'customers, spicy', raw: 'customers spicy', isCorrect: false },
      { text: 'respect, restaurant', raw: 'respect restaurant', isCorrect: false }
    ],
    explanation: '<em>cu<strong>st</strong>omers</em> và <em>re<strong>st</strong>aurant</em> chứa âm <strong>/st/</strong>; còn <em>re<strong>sp</strong>ect</em> và <em><strong>sp</strong>icy</em> chứa âm <strong>/sp/</strong>.'
  },
  {
    id: 'en_u8_phonetics_5', exKey: 'phonetics', exTitle: 'Phát âm • /sp/ và /st/ (Ex 5.5)', sourcePages: [86],
    isAudioQuiz: true,
    questionText: 'In A Closer Look 1 (Ex 5.5): “Tom <u>spent</u> half of his savings in that music <u>store</u>.” Identify the sounds in the two underlined words.',
    options: [
      { text: 'spent (/sp/) – store (/st/)', raw: 'spent store', isCorrect: true },
      { text: 'store (/sp/) – spent (/st/)', raw: 'store spent', isCorrect: false },
      { text: 'Both contain /sp/', raw: 'spent', isCorrect: false },
      { text: 'Both contain /st/', raw: 'store', isCorrect: false }
    ],
    explanation: '<strong>spent</strong> /spent/ chứa âm <strong>/sp/</strong>; <strong>store</strong> /stɔː(r)/ chứa âm <strong>/st/</strong>.'
  },

  // ==========================================================
  // A CLOSER LOOK 2: GRAMMAR (Book pp. 85–86 / PDF pp. 87–88)
  // ==========================================================
  {
    id: 'en_u8_grammar_1', exKey: 'grammar', exTitle: 'Ngữ pháp • Trạng từ tần suất (Ex 1.1–3)', sourcePages: [87],
    questionText: 'Complete sentences 1–3 with adverbs of frequency from the box (<em>always, often, sometimes, rarely, never</em>) (A Closer Look 2 Ex 1):<br>(1) My mother ________ shops at the supermarket. She never shops anywhere else.<br>(2) I ________ buy things online, just once or twice a year. I prefer to shop at the shopping mall.<br>(3) You can ________ bargain at a supermarket because the prices are fixed.',
    options: [
      { text: 'always; rarely; never', isCorrect: true },
      { text: 'usually; often; rarely', isCorrect: false },
      { text: 'always; sometimes; often', isCorrect: false },
      { text: 'often; rarely; always', isCorrect: false }
    ],
    explanation: '(1) Không mua ở đâu khác → <em>always</em> (luôn luôn).<br>(2) Chỉ 1–2 lần một năm → <em>rarely</em> (hiếm khi).<br>(3) Giá cố định ở siêu thị → <em>never</em> (không bao giờ trả giá được).'
  },
  {
    id: 'en_u8_grammar_2', exKey: 'grammar', exTitle: 'Ngữ pháp • Trạng từ tần suất (Ex 1.4–5)', sourcePages: [87],
    questionText: 'Complete sentences 4–5 from A Closer Look 2 (Ex 1):<br>(4) How ________ do you return things you buy online?<br>(5) I don’t often buy things at the dollar store. My mother only takes me there ________.',
    options: [
      { text: 'often; sometimes', isCorrect: true },
      { text: 'always; never', isCorrect: false },
      { text: 'rarely; always', isCorrect: false },
      { text: 'often; never', isCorrect: false }
    ],
    explanation: '(4) Cụm hỏi tần suất cố định: <em>How often...?</em> (có thường xuyên không).<br>(5) Không thường xuyên mua ở đó, mẹ chỉ thỉnh thoảng đưa đi → <em>sometimes</em>.'
  },
  {
    id: 'en_u8_grammar_3', exKey: 'grammar', exTitle: 'Ngữ pháp • Hiện tại đơn mang nghĩa tương lai (Ex 2)', sourcePages: [87],
    questionText: 'Read the schedule for the grade 8 students’ field trip tomorrow (A Closer Look 2 Ex 2). What tense are the verbs (<em>leaves, arrive, watch, starts, return</em>) and what do they express?',
    visualComponent: `<div class="rounded-xl bg-purple-50/70 border border-purple-200 p-3 text-xs sm:text-sm">
      <div class="font-extrabold text-purple-900 mb-1.5">Field trip to the Double Dragon Chocolate Factory (30 February)</div>
      <div class="grid grid-cols-1 gap-1 bg-white rounded-lg p-2.5 border border-purple-100">
        <div><strong>9:00</strong> – The bus <u>leaves</u>.</div>
        <div><strong>10:00</strong> – Students <u>arrive</u> at the factory.</div>
        <div><strong>10:10</strong> – Students <u>watch</u> a documentary introducing the factory.</div>
        <div><strong>10:30</strong> – The tour of the factory <u>starts</u>.</div>
        <div><strong>12:00</strong> – Students <u>return</u> to school to write the trip reports.</div>
      </div>
    </div>`,
    options: [
      { text: 'Present simple tense — expressing future activities in a fixed timetable / schedule', isCorrect: true },
      { text: 'Past simple tense — expressing finished habits yesterday', isCorrect: false },
      { text: 'Present continuous tense — expressing unplanned actions', isCorrect: false },
      { text: 'Present simple tense — expressing repeated daily habits only', isCorrect: false }
    ],
    explanation: 'Theo hộp <strong>Remember!</strong> trang 85 SGK: Ta dùng <strong>thì hiện tại đơn</strong> (<em>present simple</em>) mang nghĩa tương lai khi nói về <strong>thời gian biểu, lịch trình cố định</strong> (<em>timetables or schedules</em>).'
  },
  {
    id: 'en_u8_grammar_4', exKey: 'grammar', exTitle: 'Ngữ pháp • Lịch trình hay Hành động tự phát (Ex 3)', sourcePages: [87],
    questionText: 'Write <strong>A</strong> (timetable, schedule or plan) or <strong>B</strong> (unplanned future action) for sentences 1–5 (A Closer Look 2 Ex 3):<br>1. We’<u>ll go</u> to Costco to return this suitcase.<br>2. Look! We <u>have</u> a whole afternoon for shopping on the second day of our tour.<br>3. The summer sales <u>end</u> next Sunday.<br>4. Listen to the announcement. The train <u>doesn’t leave</u> till 12:00. Let’s get something to drink.<br>5. I’m too busy today, so we’<u>ll go</u> shopping on Tuesday.',
    options: [
      { text: '1-B, 2-A, 3-A, 4-A, 5-B', isCorrect: true },
      { text: '1-A, 2-B, 3-A, 4-A, 5-B', isCorrect: false },
      { text: '1-B, 2-A, 3-B, 4-A, 5-A', isCorrect: false },
      { text: '1-A, 2-A, 3-B, 4-B, 5-B', isCorrect: false }
    ],
    explanation: 'Các câu 2, 3, 4 dùng thì hiện tại đơn nói về lịch trình tour, đợt giảm giá mùa hè, giờ tàu chạy (<strong>A</strong>). Các câu 1, 5 dùng <em>will</em> diễn tả quyết định/hành động không theo lịch trình định sẵn (<strong>B</strong>).'
  },
  {
    id: 'en_u8_grammar_5', exKey: 'grammar', exTitle: 'Ngữ pháp • Hiện tại đơn vs Tương lai đơn (Ex 4)', sourcePages: [87],
    questionText: 'Choose the correct option to complete each sentence (A Closer Look 2 Ex 4.1–3):<br>(1) The supermarket in my neighbourhood <em>opens / will open</em> longer hours than the one in yours.<br>(2) Don’t worry. I <em>make / will make</em> a shopping list, and you just give it to the shop owner.<br>(3) We <em>don’t buy / won’t buy</em> a birthday cake this year. We can bake one at home instead.',
    options: [
      { text: 'opens; will make; won’t buy', isCorrect: true },
      { text: 'will open; make; don’t buy', isCorrect: false },
      { text: 'opens; make; won’t buy', isCorrect: false },
      { text: 'will open; will make; don’t buy', isCorrect: false }
    ],
    explanation: '(1) Giờ mở cửa cố định của siêu thị → hiện tại đơn <em>opens</em>.<br>(2) Lời hứa/quyết định ngay lúc nói (“Đừng lo, tôi sẽ làm...”) → <em>will make</em>.<br>(3) Quyết định năm nay sẽ không mua bánh kem → <em>won’t buy</em>.'
  },
  {
    id: 'en_u8_grammar_6', exKey: 'grammar', exTitle: 'Ngữ pháp • Hiện tại đơn cho lịch trình (Ex 4.4–5 & Ex 5)', sourcePages: [87, 88],
    questionText: 'Choose the correct option in Ex 4.4–5 AND answer using the Community Fair schedule (Ex 5):<br>(4) The bus schedule says that there <em>is / will be</em> a bus to Aeon at 10:05.<br>(5) Look at the advertisement. <em>Does / Will</em> the big sale start next Friday?<br>(Ex 5) “When do we hold the food competition at the Community Fair?”',
    visualComponent: `<div class="rounded-xl bg-teal-50/70 border border-teal-200 p-3 text-xs sm:text-sm">
      <div class="font-extrabold text-teal-900 mb-1.5">Community Fair (1 April) – Schedule (Ex 5)</div>
      <div class="grid grid-cols-1 gap-1 bg-white rounded-lg p-2.5 border border-teal-100">
        <div><strong>1 March:</strong> Preparing for the fair</div>
        <div><strong>3 March:</strong> Calling for volunteers</div>
        <div><strong>1 April:</strong> 8:30 Opening | 11:00 Holding food competition</div>
        <div><strong>2 April:</strong> Cleaning up by volunteers</div>
      </div>
    </div>`,
    options: [
      { text: '(4) is — (5) Does — (Ex 5) We hold it at 11:00 on the first of April.', isCorrect: true },
      { text: '(4) will be — (5) Will — (Ex 5) We hold it at 8:30 on the first of March.', isCorrect: false },
      { text: '(4) is — (5) Will — (Ex 5) We held it at 11:00 on the second of April.', isCorrect: false },
      { text: '(4) will be — (5) Does — (Ex 5) We will holding it on the third of March.', isCorrect: false }
    ],
    explanation: '(4) Theo lịch trình xe buýt (<em>bus schedule</em>) → <em>is</em>.<br>(5) Theo lịch quảng cáo khai trương đợt giảm giá (<em>advertisement</em>) → <em>Does</em>.<br>Theo bảng Community Fair Ex 5: <em>1 April – 11:00: Holding food competition</em> → dùng hiện tại đơn <em>We hold it at 11:00 on 1 April</em>.'
  },

  // ==========================================================
  // COMMUNICATION (Book p. 86 / PDF p. 88)
  // ==========================================================
  {
    id: 'en_u8_comm_1', exKey: 'communication', exTitle: 'Giao tiếp • Phàn nàn (Making complaints Ex 1)', sourcePages: [88],
    questionText: 'Read the Everyday English conversation (Communication Ex 1). Which two highlighted expressions does Tom use to make a complaint about his SMART backpack?',
    readingContext: U8_COMM_COMPLAINT_DIALOGUE,
    options: [
      { text: '“I’m calling to make a complaint about...” and “I’m not happy with...”', isCorrect: true },
      { text: '“Sorry for interrupting, but...” and “Hold on.”', isCorrect: false },
      { text: '“Sure. You’re welcome.” and “Yes, certainly.”', isCorrect: false },
      { text: '“How do you do?” and “That’s awesome!”', isCorrect: false }
    ],
    explanation: 'Hai mẫu câu phàn nàn lịch sự trong mục Everyday English trang 86 SGK: <strong>I’m calling to make a complaint about + N...</strong> và <strong>I’m not happy with + N...</strong>.'
  },
  {
    id: 'en_u8_comm_2', exKey: 'communication', exTitle: 'Giao tiếp • Tình huống phàn nàn (Ex 2)', sourcePages: [88],
    questionText: 'Practise making complaints for the two situations in Communication (Ex 2):<br>(1) <em>The cans of fish you bought at the shop expired five days ago.</em><br>(2) <em>An assistant at the shop was not very helpful.</em><br>Which response is the most polite and natural?',
    options: [
      { text: '(1) I’m calling to make a complaint about the cans of fish I bought yesterday—they expired five days ago. | (2) I’m not happy with the service at your shop because an assistant wasn’t very helpful.', isCorrect: true },
      { text: '(1) Why did you sell me fish? I hate your shop! | (2) Give me my money back immediately!', isCorrect: false },
      { text: '(1) Congratulations on your expired cans of fish! | (2) Thank you for having an unhelpful assistant.', isCorrect: false },
      { text: '(1) I’m happy with the expired cans of fish. | (2) The assistant helped me very well.', isCorrect: false }
    ],
    explanation: 'Áp dụng đúng hai cấu trúc trang 86 SGK để phàn nàn lịch sự, nêu rõ vấn đề gặp phải với hộp cá hết hạn (<em>expired five days ago</em>) và thái độ phục vụ của nhân viên (<em>not very helpful</em>).'
  },

  // ==========================================================
  // SKILLS 1: READING & SPEAKING (Book pp. 87–88 / PDF pp. 89–90)
  // ==========================================================
  {
    id: 'en_u8_reading_1', exKey: 'reading', exTitle: 'Đọc hiểu • Trung tâm mua sắm (Ex 2.1–2)', sourcePages: [89],
    questionText: 'Read “Why We Go to Shopping Centres” (Skills 1 Ex 2) and answer questions 1–2:<br>(1) People go to a shopping centre ________.<br>(2) At shopping centres, customers can ________.',
    readingContext: U8_SHOPPING_CENTRES_CONTEXT,
    options: [
      { text: '(1) C. for many reasons — (2) A. touch the products', isCorrect: true },
      { text: '(1) A. only for shopping — (2) B. bargain to get lower prices', isCorrect: false },
      { text: '(1) B. mainly to hang out — (2) C. pay to watch live performances', isCorrect: false },
      { text: '(1) C. for many reasons — (2) B. bargain to get lower prices', isCorrect: false }
    ],
    explanation: '(1) Đoạn 2 nêu: <em>“people also go to shopping centres for many other reasons”</em> → <strong>C</strong>.<br>(2) Đoạn 1 nêu: <em>“Customers can touch the products and try on clothes and shoes.”</em> → <strong>A</strong>.'
  },
  {
    id: 'en_u8_reading_2', exKey: 'reading', exTitle: 'Đọc hiểu • Trung tâm mua sắm (Ex 2.3–5)', sourcePages: [89],
    questionText: 'Read the passage again and answer questions 3–5 (Skills 1 Ex 2):<br>(3) A kind of entertainment at a shopping centre is ________.<br>(4) Some people exercise at a shopping centre because they like its ________.<br>(5) The word “<strong>year-round</strong>” in paragraph 2 is similar in meaning to ________.',
    readingContext: U8_SHOPPING_CENTRES_CONTEXT,
    options: [
      { text: '(3) B. live music — (4) B. well-lit areas — (5) A. always', isCorrect: true },
      { text: '(3) A. fashion contests — (4) A. crowds — (5) B. sometimes', isCorrect: false },
      { text: '(3) C. painting exhibitions — (4) C. shops — (5) C. rarely', isCorrect: false },
      { text: '(3) B. live music — (4) A. crowds — (5) C. rarely', isCorrect: false }
    ],
    explanation: '(3) <em>free entertainment ... such as live music and special performances</em> → <strong>B</strong>.<br>(4) <em>walking for one or two hours in clean and well-lit areas</em> → <strong>B</strong>.<br>(5) <em>year-round</em> (quanh năm, suốt cả năm) đồng nghĩa với <em>always</em> → <strong>A</strong>.'
  },
  {
    id: 'en_u8_reading_3', exKey: 'reading', exTitle: 'Đọc hiểu • Điền 1 từ vào chỗ trống (Ex 3)', sourcePages: [89],
    questionText: 'Fill in each blank with ONE word from the passage (Skills 1 Ex 3): Shopping centres…<br>1. attract a lot of customers during ________.<br>2. allow customers to ________ on clothes and shoes.<br>3. offer free ________ for customers of all ages.<br>4. are full of ________ during holidays.<br>5. offer ________ air conditioning and heating.',
    readingContext: U8_SHOPPING_CENTRES_CONTEXT,
    options: [
      { text: '1. sales — 2. try — 3. entertainment — 4. decorations — 5. free', isCorrect: true },
      { text: '1. shops — 2. touch — 3. music — 4. exercise — 5. cold', isCorrect: false },
      { text: '1. sales — 2. wear — 3. performances — 4. crowds — 5. warm', isCorrect: false },
      { text: '1. browsing — 2. try — 3. heat — 4. decorations — 5. cheap', isCorrect: false }
    ],
    explanation: 'Đối chiếu từng cụm nguyên văn trong bài đọc:<br>1. <em>during <strong>sales</strong></em>; 2. <em><strong>try</strong> on clothes and shoes</em>; 3. <em>free <strong>entertainment</strong> for customers of all ages</em>; 4. <em>see <strong>decorations</strong> (hoặc holiday excitement)</em>; 5. <em><strong>free</strong> air conditioning and heating</em>.'
  },
  {
    id: 'en_u8_comm_3', exKey: 'communication', exTitle: 'Nói • Hỏi đáp Northwood Shopping Centre (Ex 4)', sourcePages: [90, 93],
    questionText: 'Skills 1 Speaking (Ex 4): Use Card A (p. 88) and Card B (p. 91) to ask and answer 5 questions about <strong>Northwood Shopping Centre</strong>:<br>1. Where / it? | 2. How many / shops? | 3. What / kind of entertainment? | 4. What / opening hours? | 5. What date / open?',
    visualComponent: `<div class="rounded-xl bg-emerald-50/70 border border-emerald-200 p-3 flex flex-col sm:flex-row gap-3 items-center">
      <img src="assets/sgk_u8/u8_s1_mall.png" alt="Northwood Shopping Centre" class="w-full sm:w-44 h-28 object-cover rounded-lg border border-emerald-200 shrink-0" onerror="this.onerror=null; this.src='public/assets/sgk_u8/u8_s1_mall.png';" />
      <div class="text-xs sm:text-sm space-y-0.5 text-slate-700">
        <div class="font-extrabold text-emerald-800">CARD B – Northwood Shopping Centre (p. 91)</div>
        <div>• Opens next month: <strong>24 March</strong></div>
        <div>• Location: <strong>In Northwood, 8 kilometres from city centre</strong></div>
        <div>• Facilities: <strong>More than 60 shops, 4 restaurants, 2 cafes, a cinema, a playground for children</strong></div>
        <div>• Opening hours: <strong>9:00 – 21:00</strong></div>
      </div>
    </div>`,
    options: [
      { text: '1. In Northwood, 8 km from the city centre — 2. More than 60 shops — 3. A cinema and a children’s playground — 4. From 9:00 to 21:00 — 5. On 24 March', isCorrect: true },
      { text: '1. In the city centre — 2. 40 shops — 3. Live music only — 4. 8:00 to 20:00 — 5. On 1 April', isCorrect: false },
      { text: '1. In Northwood, 8 km from the city centre — 2. 4 restaurants — 3. A football stadium — 4. Open 24/7 — 5. On 24 May', isCorrect: false },
      { text: '1. Next to the airport — 2. More than 60 shops — 3. A cinema — 4. 9:00 to 17:00 — 5. On 30 February', isCorrect: false }
    ],
    explanation: 'Kết hợp Card A (tr. 88) và Card B (tr. 91): 1. Ở Northwood, cách trung tâm 8 km; 2. Hơn 60 cửa hàng; 3. Rạp chiếu phim và khu vui chơi trẻ em; 4. Mở từ 9:00 đến 21:00; 5. Khai trương ngày 24 tháng 3 (lưu ý dùng hiện tại đơn <em>It opens on 24 March</em>).'
  },
  {
    id: 'en_u8_comm_4', exKey: 'communication', exTitle: 'Nói • Địa điểm mua sắm quanh em (Ex 5)', sourcePages: [90],
    questionText: 'Look at the two shopping places shown in Skills 1 Speaking (Ex 5): an <strong>open-air market</strong> and a <strong>supermarket</strong>. Which description accurately compares them for your class report?',
    visualComponent: `<div class="rounded-xl bg-slate-50 border border-slate-200 p-3">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u8/u8_s1_openair.png" alt="Open-air market" class="w-full h-28 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u8/u8_s1_openair.png';" /><div class="text-xs font-bold text-slate-700 mt-1">Open-air market (Pic 1)</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u8/u8_s1_supermarket.png" alt="Supermarket" class="w-full h-28 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u8/u8_s1_supermarket.png';" /><div class="text-xs font-bold text-slate-700 mt-1">Supermarket (Pic 2)</div></div>
      </div>
    </div>`,
    options: [
      { text: 'Open-air markets offer fresh produce and allow bargaining, though bad weather affects shopping; supermarkets are indoors with fixed prices and air conditioning.', isCorrect: true },
      { text: 'Open-air markets always have air conditioning and fixed price tags; supermarkets are held outdoors only in good weather.', isCorrect: false },
      { text: 'Neither supermarkets nor open-air markets sell fruit and vegetables.', isCorrect: false },
      { text: 'At a supermarket you must bargain for every item on the shelf.', isCorrect: false }
    ],
    explanation: 'Khi thuyết trình Ex 5 (tr. 88 SGK), em nêu vị trí, cách đi lại, giờ mở cửa, hoạt động mua sắm và điểm thích/không thích của chợ ngoài trời (tươi ngon, mặc cả được, chịu ảnh hưởng thời tiết) so với siêu thị (trong nhà, giá cố định, có điều hoà).'
  },

  // ==========================================================
  // SKILLS 2 & LOOKING BACK & PROJECT (Book pp. 89–91 / PDF pp. 91–93)
  // ==========================================================
  {
    id: 'en_u8_writing_1', exKey: 'writing', exTitle: 'Viết • Mua sắm trực tuyến (Skills 2 Ex 1 & 4)', sourcePages: [91],
    questionText: 'Look at the picture in Skills 2 (Ex 1) and select the items related to <strong>online shopping</strong>, together with a correct Advantage & Disadvantage pair for Ex 4:',
    imageSrc: 'assets/sgk_u8/u8_s2_online.png',
    options: [
      { text: 'Related items: Internet access, smartphone/laptop, credit card | Advantage: convenient & saves time | Disadvantage: cannot try things on & risk of becoming a shopaholic', isCorrect: true },
      { text: 'Related items: travelling, bicycle, paper map | Advantage: bargaining in person | Disadvantage: heavy rain outdoor', isCorrect: false },
      { text: 'Related items: Internet access, travelling | Advantage: touching all products | Disadvantage: open only 2 hours a week', isCorrect: false },
      { text: 'Related items: convenience store, basket | Advantage: free air conditioning | Disadvantage: no websites exist', isCorrect: false }
    ],
    explanation: 'Ex 1 trang 89 SGK: Mua sắm trực tuyến liên quan đến <em>Internet access</em> (1), <em>a smartphone / a laptop</em> (3), <em>a credit card</em> (4) — KHÔNG liên quan đến <em>travelling</em> (2). Ưu điểm: tiện lợi, tiết kiệm thời gian; Nhược điểm: không thử/chạm trực tiếp sản phẩm, dễ tốn kém/nghiện mua sắm.'
  },
  {
    id: 'en_u8_writing_2', exKey: 'writing', exTitle: 'Viết • Đoạn văn Ưu/Nhược điểm mua sắm (Ex 5)', sourcePages: [91],
    questionText: 'Plan an 80–100 word paragraph about the advantages OR disadvantages of one type of shopping (online shopping, supermarket, or open-air market) (Skills 2 Ex 5).',
    imageSrc: 'assets/sgk_u8/u8_s2_online.png',
    type: 'keypoint_checklist', totalPoints: 3,
    keypoints: [
      { pointNum: 1, title: 'Topic Sentence', template: 'Introduce the shopping type and stance: {topic}.', slots: [{ id: 'topic', expected: 'Shopping online is becoming very popular because it brings several clear advantages (or disadvantages) to buyers.', options: ['Shopping online is becoming very popular because it brings several clear advantages (or disadvantages) to buyers.', 'Tornadoes are violent storms that move in a circle.', 'Alaska is famous for dog sledding in March.'] }] },
      { pointNum: 2, title: 'Listing Advantages / Disadvantages', template: 'Develop 2–3 reasons using Firstly, Secondly: {reasons}.', slots: [{ id: 'reasons', expected: 'Firstly, it is convenient and saves time since you can order anytime at home; secondly, you can easily compare prices across shops.', options: ['Firstly, it is convenient and saves time since you can order anytime at home; secondly, you can easily compare prices across shops.', 'Students go to the Chocolate Factory at 9:00 a.m.', 'The Tay live in stilt houses in the northern mountains.'] }] },
      { pointNum: 3, title: 'Concluding Sentence', template: 'Summarise your point: {conc}.', slots: [{ id: 'conc', expected: 'In short, online shopping is a helpful choice if we buy things wisely.', options: ['In short, online shopping is a helpful choice if we buy things wisely.', 'That is why open-air markets use telepathy.', 'Therefore, volcanoes erupt violently.'] }] }
    ],
    fullSolution: '<strong>Đoạn văn mẫu tham khảo (89 từ – Ưu điểm mua sắm trực tuyến):</strong><br><em>Shopping online is becoming increasingly popular because it offers many great advantages. Firstly, it is very convenient and saves us a lot of time. With Internet access and a smartphone or laptop, we can browse and order goods anytime without travelling to a shop. Secondly, online shops offer a wide range of products, and customers can easily compare prices or read reviews before buying. Moreover, many websites often put items on sale. In short, online shopping makes buying things faster and easier for busy people.</em>'
  },
  {
    id: 'en_u8_vocab_9', exKey: 'vocabulary', exTitle: 'Từ vựng • Ôn tập Looking Back (Ex 1)', sourcePages: [92],
    questionText: 'Match the words/phrases (1–5) with their meanings (a–e) in Looking Back (Ex 1):<br>1. during sales | 2. browsing | 3. online shopping | 4. wide range of products | 5. shopaholic',
    options: [
      { text: '1-b (lower prices than usual), 2-d (going round and looking at things on display), 3-a (using the Internet to order food/goods), 4-e (a great number of goods), 5-c (a person addicted to shopping)', isCorrect: true },
      { text: '1-a, 2-d, 3-b, 4-e, 5-c', isCorrect: false },
      { text: '1-b, 2-c, 3-a, 4-e, 5-d', isCorrect: false },
      { text: '1-e, 2-d, 3-a, 4-b, 5-c', isCorrect: false }
    ],
    explanation: 'Looking Back Ex 1 trang 90 SGK: 1-b, 2-d, 3-a, 4-e, 5-c.'
  },
  {
    id: 'en_u8_vocab_10', exKey: 'vocabulary', exTitle: 'Từ vựng • Ôn tập Looking Back (Ex 2)', sourcePages: [92],
    questionText: 'Look at the sale banner photo and complete the sentences in Looking Back (Ex 2):<br>(1) Look! These sports shoes are ________. They are 30% off.<br>(2) This item has a price tag, so you cannot ________.<br>(3) Do you have ________ here? I want to check my email.<br>(4) When you visit a farmers’ market, you will find a lot of ________ fruit and vegetables.<br>(5) My mother always shops ________. She never shops online.',
    imageSrc: 'assets/sgk_u8/u8_lb_sale.png',
    options: [
      { text: '1. on sale — 2. bargain — 3. Internet access — 4. home-grown — 5. offline', isCorrect: true },
      { text: '1. offline — 2. price tag — 3. browsing — 4. home-made — 5. on sale', isCorrect: false },
      { text: '1. on sale — 2. browse — 3. Internet access — 4. home-made — 5. online', isCorrect: false },
      { text: '1. home-grown — 2. bargain — 3. shopping — 4. on sale — 5. offline', isCorrect: false }
    ],
    explanation: 'Looking Back Ex 2 trang 90 SGK: 1. <em>on sale</em> (đang giảm giá 30%); 2. <em>bargain</em> (trả giá); 3. <em>Internet access</em>; 4. <em>home-grown</em> (rau quả tự trồng); 5. <em>offline</em> (mua trực tiếp, trái với <em>online</em>).'
  },
  {
    id: 'en_u8_grammar_7', exKey: 'grammar', exTitle: 'Ngữ pháp • Trạng từ tần suất (Looking Back Ex 3)', sourcePages: [92],
    questionText: 'Complete each sentence with a suitable adverb of frequency (Looking Back Ex 3):<br>(1) My sister ________ watches the Junior Master Chef programme. She never misses an episode.<br>(2) My mum ________ shops at the supermarket. But I don’t go there often.<br>(3) My father ________ goes to a dollar store. He says there’s nothing worth buying there.<br>(4) We don’t ________ go to the supermarket. It’s far from our home.<br>(5) These brands are ________ on sale, just once or twice a year.',
    options: [
      { text: '1. always — 2. usually / sometimes — 3. never — 4. often — 5. rarely / seldom', isCorrect: true },
      { text: '1. never — 2. always — 3. often — 4. rarely — 5. always', isCorrect: false },
      { text: '1. rarely — 2. never — 3. usually — 4. always — 5. often', isCorrect: false },
      { text: '1. always — 2. never — 3. rarely — 4. sometimes — 5. always', isCorrect: false }
    ],
    explanation: '(1) Chưa từng bỏ sót tập nào → <em>always</em>; (2) Mẹ thường/thỉnh thoảng đi → <em>usually / sometimes</em>; (3) Không có gì đáng mua → <em>never</em>; (4) Không thường đi vì xa nhà → <em>often</em>; (5) Chỉ giảm giá 1–2 lần/năm → <em>rarely / seldom</em>.'
  },
  {
    id: 'en_u8_grammar_8', exKey: 'grammar', exTitle: 'Ngữ pháp • Chia động từ lịch trình (Looking Back Ex 4)', sourcePages: [92],
    questionText: 'Use the correct tense and form of the verbs in brackets (Looking Back Ex 4):<br>(1) The shuttle bus (leave) ________ every 15 minutes to take customers to the parking lot.<br>(2) – Mum, what time (be) ________ the show tonight? – Let me check.<br>(3) We (can / use) ________ these vouchers for the next shopping.<br>(4) The announcement says that the sale (last) ________ for just two hours, from 17:00 to 19:00 tomorrow.<br>(5) We (not / have) ________ home economics next semester. We have music instead.',
    options: [
      { text: '1. leaves — 2. is — 3. can use — 4. lasts — 5. don’t have', isCorrect: true },
      { text: '1. will leave — 2. will be — 3. will use — 4. will last — 5. won’t have', isCorrect: false },
      { text: '1. leave — 2. are — 3. can using — 4. last — 5. doesn’t have', isCorrect: false },
      { text: '1. leaves — 2. was — 3. can to use — 4. lasted — 5. didn’t have', isCorrect: false }
    ],
    explanation: 'Tất cả 5 câu đều diễn tả lịch trình, giờ biểu, thông báo cố định hoặc kế hoạch học kỳ → dùng <strong>thì hiện tại đơn</strong> (và khuyết thiếu <em>can use</em>): 1. <em>leaves</em>; 2. <em>is</em>; 3. <em>can use</em>; 4. <em>lasts</em>; 5. <em>don’t have</em>.'
  },
  {
    id: 'en_u8_writing_3', exKey: 'writing', exTitle: 'Viết • Dự án Your Dream Shopping Place', sourcePages: [93],
    questionText: 'Plan your Unit 8 Project presentation “Your Dream Shopping Place” (Book p. 91) to describe a shopping place you would like to have in your neighbourhood.',
    type: 'keypoint_checklist', totalPoints: 3,
    keypoints: [
      { pointNum: 1, title: 'Name & Convenience', template: 'Introduce the shopping place and location: {intro}.', slots: [{ id: 'intro', expected: 'Its name, location in the neighbourhood, and why it is beautiful and convenient', options: ['Its name, location in the neighbourhood, and why it is beautiful and convenient', 'How many earthquakes happened last century', 'When students attend music class'] }] },
      { pointNum: 2, title: 'Products, Services & Entertainment', template: 'List what it offers to customers: {offers}.', slots: [{ id: 'offers', expected: 'The wide range of speciality shops, fixed prices, food court, cinema, and free entertainment', options: ['The wide range of speciality shops, fixed prices, food court, cinema, and free entertainment', 'How to write an essay about telepathy', 'How to plant rice on terraced fields'] }] },
      { pointNum: 3, title: 'Special Feature & Timetable', template: 'Highlight what is special and opening hours: {special}.', slots: [{ id: 'special', expected: 'Eco-friendly green space, weekend festivals, and daily opening hours (e.g. It opens from 9:00 to 21:00)', options: ['Eco-friendly green space, weekend festivals, and daily opening hours (e.g. It opens from 9:00 to 21:00)', 'Why people stopped using carrier pigeons', 'How to make five-colour sticky rice'] }] }
    ],
    fullSolution: 'Theo mục Project trang 91 SGK (PDF tr. 93), bài thuyết trình “Your Dream Shopping Place” gồm 4 ý chính: (1) tên địa điểm mua sắm; (2) vẻ đẹp & sự tiện lợi; (3) các mặt hàng/dịch vụ/giải trí cung cấp; (4) điểm đặc biệt & giờ mở cửa.'
  }
];
