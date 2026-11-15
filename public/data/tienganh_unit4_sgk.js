/**
 * Tiếng Anh 8 Global Success – Unit 4: Ethnic Groups of Viet Nam
 * Nội dung ôn SGK, đối chiếu trực tiếp từng trang sách học sinh:
 * PDF trang 42–51 (tương ứng trang in trong sách 40–49).
 * Không bao gồm bài nghe (audio tracks) hoặc hoạt động nói trên lớp.
 */
const U4_GETTING_STARTED_DIALOGUE = `<div class="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm leading-relaxed space-y-1.5">
  <div class="font-extrabold text-indigo-700 text-xs uppercase tracking-wider mb-1">Getting Started • Dialogue: I’m from the Tay ethnic group.</div>
  <div><strong>Tom:</strong> Hi, I’m Tom. You look new here.</div>
  <div><strong>Lai:</strong> I am. I’m Lai from Ha Giang.</div>
  <div><strong>Tom:</strong> Oh, I’ve heard about beautiful Ha Giang. Do you live in the mountains?</div>
  <div><strong>Lai:</strong> Yes, I do. I’m from the Tay ethnic group. We are the second largest ethnic group in Viet Nam, only after the Kinh.</div>
  <div><strong>Tom:</strong> Oh … I once saw a bamboo house on high posts in a travel brochure. Do you live in a home like that?</div>
  <div><strong>Lai:</strong> Yes, we call it a “stilt house”. Our house overlooks terraced fields.</div>
  <div><strong>Tom:</strong> Awesome. What is life in your village like?</div>
  <div><strong>Lai:</strong> It’s peaceful. There are 16 houses in my village. We live very close to nature.</div>
  <div><strong>Tom:</strong> I love it. Can you tell me something about your culture?</div>
  <div><strong>Lai:</strong> Certainly. We have our own culture. You can see it in our folk dances, musical instruments like the <em>dan tinh</em>, and our special five-colour sticky rice.</div>
  <div><strong>Tom:</strong> It sounds interesting. I hope to visit Ha Giang one day.</div>
</div>`;

const U4_COUNTABLE_PASSAGE = `<div class="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm leading-relaxed">
  Some minority <strong>(1) <u>groups</u></strong> are farmers. They do not have much <strong>(2) <u>land</u></strong> and they use simple farming techniques. After finding an <strong>(3) <u>area</u></strong> for a garden, the men cut the <strong>(4) <u>trees</u></strong> down and burn them. The <strong>(5) <u>ash</u></strong> they collect helps enrich the soil. They then grow a few <strong>(6) <u>crops</u></strong> like rice and corn.
</div>`;

const U4_COMM_OPINION_DIALOGUE = `<div class="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm leading-relaxed space-y-1.5">
  <div class="font-extrabold text-indigo-700 text-xs uppercase tracking-wider mb-1">Communication (Ex 1) • Giving opinions</div>
  <div><strong>Tom:</strong> What do you think about life in the mountains?</div>
  <div><strong>Trang:</strong> ________ it’s very interesting. People in the mountains live close to nature.</div>
  <div><strong>Tom:</strong> What about you, Mai? What do you think?</div>
  <div><strong>Mai:</strong> ________, there are better services in the city.</div>
</div>`;

const U4_JRAI_CONTEXT = `<div class="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm leading-relaxed">
  <strong>THE JRAI</strong><br>
  <strong>Population:</strong> 513,930 (2019), the largest minority group in the Central Highlands<br>
  <strong>Living place:</strong> mainly in Gia Lai<br>
  <strong>Houses:</strong> stilt houses<br>
  <strong>Economy:</strong> growing crops, weaving, planting industrial trees (coffee, cacao, rubber, …), raising buffalos, and elephants<br>
  <strong>Traditional culture:</strong><br>
  – Rich folk dances, songs, games, and musical instruments<br>
  – Dominant role in the family: women
</div>`;

const U4_STILT_HOUSES_CONTEXT = `<div class="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm leading-relaxed">
  <strong>Stilt houses</strong><br><br>
  Stilt houses are popular among different ethnic minority groups, from the Thai in the Northern Highlands to the Khmer in the Mekong Delta. The houses come in different sizes and styles, and show the traditional culture of their owners.<br><br>
  Stilt houses are made from natural materials like wood, bamboo, and leaves. They stand on strong posts, about two or three metres above the ground. This allows them to keep people safe from wild animals. People climb a seven- or nine-step staircase to enter the house. The most important place in the house is the kitchen. It has an open fire in the middle of the house. It is the place for family gatherings and receiving guests.<br><br>
  The stilt houses of the Tay and Nung usually overlook a field. The stilt houses of the Thai, however, face mountains or a forest. The Bahnar and Ede have a communal house (called a <em>Rong</em> house) as the heart of their village. These communal houses are the largest and tallest ones in the village.
</div>`;

window.ENGLISH_UNIT4_SGK_DATABASE = [
  // ==========================================================
  // GETTING STARTED (Book pp. 40–41 / PDF pp. 42–43)
  // ==========================================================
  {
    id: 'en_u4_vocab_1', exKey: 'vocabulary', exTitle: 'Từ vựng • Dân tộc Việt Nam', sourcePages: [42, 43],
    questionText: 'In the Getting Started dialogue (Ex 2.1), what are Tom and Lai talking about?',
    readingContext: U4_GETTING_STARTED_DIALOGUE,
    options: [
      { text: 'Life of the Tay people', isCorrect: true },
      { text: 'Minority groups in Viet Nam', isCorrect: false },
      { text: 'Ha Giang tourism festivals', isCorrect: false },
      { text: 'Costumes of the Hmong', isCorrect: false }
    ], explanation: 'Lai là người dân tộc Tày ở Hà Giang và kể cho Tom nghe về nhà sàn, làng quê và văn hóa của người Tày.'
  },
  {
    id: 'en_u4_vocab_2', exKey: 'vocabulary', exTitle: 'Từ vựng • Dân tộc Việt Nam', sourcePages: [42, 43],
    questionText: 'According to the Getting Started dialogue (Ex 2.2), a “stilt house” ________.',
    readingContext: U4_GETTING_STARTED_DIALOGUE,
    options: [
      { text: 'is on high posts', isCorrect: true },
      { text: 'is a multi-storey home', isCorrect: false },
      { text: 'always faces a field', isCorrect: false },
      { text: 'is made of brick and cement', isCorrect: false }
    ], explanation: 'Trong hội thoại, Tom miêu tả đó là <em>"a bamboo house on high posts"</em> (ngôi nhà tre trên những cây cột cao).'
  },
  {
    id: 'en_u4_vocab_3', exKey: 'vocabulary', exTitle: 'Từ vựng • Dân tộc Việt Nam', sourcePages: [42, 43],
    questionText: 'In Getting Started (Ex 2.3), Lai mentions ________ of the Tay people.',
    readingContext: U4_GETTING_STARTED_DIALOGUE,
    options: [
      { text: 'folk dances', isCorrect: true },
      { text: 'popular festivals', isCorrect: false },
      { text: 'costumes', isCorrect: false },
      { text: 'bamboo flutes', isCorrect: false }
    ], explanation: 'Lai nhắc đến văn hóa người Tày gồm: <em>folk dances</em> (múa dân gian), nhạc cụ <em>dan tinh</em> và <em>five-colour sticky rice</em>.'
  },
  {
    id: 'en_u4_vocab_4', exKey: 'vocabulary', exTitle: 'Từ vựng • Dân tộc Việt Nam', sourcePages: [42],
    questionText: 'In the Getting Started dialogue, what is the position of the Tay ethnic group by population in Viet Nam?',
    readingContext: U4_GETTING_STARTED_DIALOGUE,
    options: [
      { text: 'The second largest ethnic group, only after the Kinh', isCorrect: true },
      { text: 'The smallest ethnic group in the mountains', isCorrect: false },
      { text: 'The largest ethnic group in the Central Highlands', isCorrect: false },
      { text: 'The fifth largest ethnic group in Viet Nam', isCorrect: false }
    ], explanation: 'Lai nói: <em>"We are the second largest ethnic group in Viet Nam, only after the Kinh."</em>'
  },
  {
    id: 'en_u4_vocab_5', exKey: 'vocabulary', exTitle: 'Từ vựng • Dân tộc Việt Nam', sourcePages: [43],
    questionText: 'Look at pictures a–d in Getting Started (Ex 3). Match 1. stilt house, 2. terraced fields, 3. bamboo, 4. five-colour sticky rice with the correct pictures.',
    visualComponent: `<div class="rounded-xl bg-slate-50 border border-slate-200 p-3">
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u4/u4_gs_a.png" alt="Picture a" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u4/u4_gs_a.png';" /><div class="text-xs font-extrabold text-sky-600 mt-1">a</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u4/u4_gs_b.png" alt="Picture b" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u4/u4_gs_b.png';" /><div class="text-xs font-extrabold text-sky-600 mt-1">b</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u4/u4_gs_c.png" alt="Picture c" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u4/u4_gs_c.png';" /><div class="text-xs font-extrabold text-sky-600 mt-1">c</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u4/u4_gs_d.png" alt="Picture d" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u4/u4_gs_d.png';" /><div class="text-xs font-extrabold text-sky-600 mt-1">d</div></div>
      </div>
    </div>`,
    options: [
      { text: '1-c, 2-a, 3-d, 4-b', isCorrect: true },
      { text: '1-a, 2-c, 3-b, 4-d', isCorrect: false },
      { text: '1-c, 2-b, 3-d, 4-a', isCorrect: false },
      { text: '1-d, 2-a, 3-c, 4-b', isCorrect: false }
    ], explanation: 'Ex 3 trang 41 SGK (PDF tr. 43): 1. <em>stilt house</em> (nhà sàn – c), 2. <em>terraced fields</em> (ruộng bậc thang – a), 3. <em>bamboo</em> (tre – d), 4. <em>five-colour sticky rice</em> (xôi ngũ sắc – b).'
  },
  {
    id: 'en_u4_vocab_6', exKey: 'vocabulary', exTitle: 'Từ vựng • Dân tộc Việt Nam', sourcePages: [43],
    questionText: 'Complete the sentence (Getting Started Ex 4.1): I love <em>mua sap</em>, a popular ________ of the Thai people.',
    options: [
      { text: 'folk dance', isCorrect: true }, { text: 'musical instrument', isCorrect: false },
      { text: 'ethnic group', isCorrect: false }, { text: 'stilt house', isCorrect: false }
    ], explanation: 'Múa sạp là một điệu múa dân gian (<em>folk dance</em>) nổi tiếng của người Thái.'
  },
  {
    id: 'en_u4_vocab_7', exKey: 'vocabulary', exTitle: 'Từ vựng • Dân tộc Việt Nam', sourcePages: [43],
    questionText: 'Complete the sentence (Getting Started Ex 4.2): Their beautiful stilt house ________ a large rice field.',
    options: [
      { text: 'overlooks', isCorrect: true }, { text: 'raises', isCorrect: false },
      { text: 'weaves', isCorrect: false }, { text: 'harvests', isCorrect: false }
    ], explanation: '<em>Overlook</em> nghĩa là nhìn ra / hướng về phía (cánh đồng lúa rộng lớn).'
  },
  {
    id: 'en_u4_vocab_8', exKey: 'vocabulary', exTitle: 'Từ vựng • Dân tộc Việt Nam', sourcePages: [43],
    questionText: 'Complete the dialogue (Getting Started Ex 4.3): A: What is the name of a popular Tay’s ________? — B: It’s <em>dan tinh</em>.',
    options: [
      { text: 'musical instrument', isCorrect: true }, { text: 'folk dance', isCorrect: false },
      { text: 'ethnic group', isCorrect: false }, { text: 'traditional costume', isCorrect: false }
    ], explanation: 'Đàn tính (<em>dan tinh</em>) là một nhạc cụ truyền thống (<em>musical instrument</em>) của người Tày.'
  },
  {
    id: 'en_u4_vocab_9', exKey: 'vocabulary', exTitle: 'Từ vựng • Dân tộc Việt Nam', sourcePages: [43],
    questionText: 'Complete the sentence (Getting Started Ex 4.4): Every ethnic group has their own ________ culture.',
    options: [
      { text: 'traditional', isCorrect: true }, { text: 'overlooks', isCorrect: false },
      { text: 'musical', isCorrect: false }, { text: 'minority', isCorrect: false }
    ], explanation: '<em>Traditional culture</em>: nền văn hóa truyền thống.'
  },
  {
    id: 'en_u4_vocab_10', exKey: 'vocabulary', exTitle: 'Từ vựng • Dân tộc Việt Nam', sourcePages: [43],
    questionText: 'Complete the sentence (Getting Started Ex 4.5): Of the 54 ________ in Viet Nam, the Kinh is the largest.',
    options: [
      { text: 'ethnic groups', isCorrect: true }, { text: 'folk dances', isCorrect: false },
      { text: 'stilt houses', isCorrect: false }, { text: 'terraced fields', isCorrect: false }
    ], explanation: 'Việt Nam có 54 dân tộc (<em>54 ethnic groups</em>), người Kinh đông nhất.'
  },
  {
    id: 'en_u4_vocab_11', exKey: 'vocabulary', exTitle: 'Từ vựng • Dân tộc Việt Nam', sourcePages: [43],
    questionText: 'Look at the map in Getting Started (Ex 5). Which two ethnic groups from the box (Hmong, Ede, Khmer, Bahnar, Nung, Cham) live mainly in the Northern Highlands (labels 1 & 2)?',
    visualComponent: `<div class="flex flex-col items-center justify-center p-3 bg-white rounded-2xl border border-slate-200 max-w-md mx-auto">
      <img src="assets/sgk_u4/u4_gs_ex5_map.png" alt="Map of Viet Nam ethnic groups" class="max-h-96 object-contain rounded-xl" onerror="this.onerror=null; this.src='public/assets/sgk_u4/u4_gs_ex5_map.png';" />
    </div>`,
    options: [
      { text: 'Hmong and Nung', isCorrect: true },
      { text: 'Bahnar and Ede', isCorrect: false },
      { text: 'Khmer and Cham', isCorrect: false },
      { text: 'Ede and Khmer', isCorrect: false }
    ], explanation: 'Theo bản đồ trang 41 SGK: miền núi phía Bắc (số 1 & 2) là nơi sinh sống của người H’Mông và Nùng; Tây Nguyên (3 & 4) là Ba-na và Ê-đê; Nam Trung Bộ / ĐBSCL (5 & 6) là Chăm và Khmer.'
  },
  {
    id: 'en_u4_vocab_26', exKey: 'vocabulary', exTitle: 'Từ vựng • Dân tộc Việt Nam', sourcePages: [43],
    questionText: 'Look at the map in Getting Started (Ex 5). Match labels 3–4 (The Central Highlands) and 5–6 (Southern Viet Nam / The Mekong Delta) with the ethnic groups from the box.',
    visualComponent: `<div class="flex flex-col items-center justify-center p-3 bg-white rounded-2xl border border-slate-200 max-w-md mx-auto">
      <img src="assets/sgk_u4/u4_gs_ex5_map.png" alt="Map of Viet Nam ethnic groups" class="max-h-96 object-contain rounded-xl" onerror="this.onerror=null; this.src='public/assets/sgk_u4/u4_gs_ex5_map.png';" />
    </div>`,
    options: [
      { text: '3–4: Bahnar and Ede; 5–6: Cham and Khmer', isCorrect: true },
      { text: '3–4: Hmong and Nung; 5–6: Bahnar and Ede', isCorrect: false },
      { text: '3–4: Cham and Khmer; 5–6: Hmong and Nung', isCorrect: false },
      { text: '3–4: Tay and Thai; 5–6: Kinh and Muong', isCorrect: false }
    ], explanation: 'Theo bản đồ trang 41 SGK: 1–2 (miền núi phía Bắc): Hmong, Nung; 3–4 (Tây Nguyên): Bahnar, Ede; 5–6 (Nam Bộ & ĐBSCL): Cham, Khmer.'
  },

  // ==========================================================
  // A CLOSER LOOK 1: VOCABULARY & PRONUNCIATION (Book p. 42 / PDF p. 44)
  // ==========================================================
  {
    id: 'en_u4_vocab_12', exKey: 'vocabulary', exTitle: 'Từ vựng • Văn hóa & Đời sống', sourcePages: [44],
    questionText: 'Match the word/phrase with its meaning (A Closer Look 1 Ex 2.1): “a group smaller in size than other groups in the same country”.',
    options: [
      { text: 'minority group', isCorrect: true }, { text: 'communal house', isCorrect: false },
      { text: 'livestock', isCorrect: false }, { text: 'gong', isCorrect: false }
    ], explanation: '<em>Minority group</em>: nhóm dân tộc thiểu số (có số dân ít hơn các nhóm khác).'
  },
  {
    id: 'en_u4_vocab_13', exKey: 'vocabulary', exTitle: 'Từ vựng • Văn hóa & Đời sống', sourcePages: [44],
    questionText: 'Match the word with its meaning (A Closer Look 1 Ex 2.2): “the animals we keep on a farm like cows and sheep”.',
    options: [
      { text: 'livestock', isCorrect: true }, { text: 'gardening', isCorrect: false },
      { text: 'weaving', isCorrect: false }, { text: 'wooden statue', isCorrect: false }
    ], explanation: '<em>Livestock</em>: vật nuôi / gia súc (trâu, bò, cừu…).'
  },
  {
    id: 'en_u4_vocab_14', exKey: 'vocabulary', exTitle: 'Từ vựng • Văn hóa & Đời sống', sourcePages: [44],
    questionText: 'Match the word with its meaning (A Closer Look 1 Ex 2.3): “work like growing, watering, weeding, and harvesting”.',
    options: [
      { text: 'gardening', isCorrect: true }, { text: 'weaving', isCorrect: false },
      { text: 'fishing', isCorrect: false }, { text: 'livestock', isCorrect: false }
    ], explanation: '<em>Gardening</em>: việc làm vườn (trồng, tưới nước, nhổ cỏ, thu hoạch).'
  },
  {
    id: 'en_u4_vocab_15', exKey: 'vocabulary', exTitle: 'Từ vựng • Văn hóa & Đời sống', sourcePages: [44],
    questionText: 'Match the word with its meaning (A Closer Look 1 Ex 2.4–5): Which item is “a traditional musical instrument” and which is “a large room for community activities”?',
    options: [
      { text: 'gong; communal house', isCorrect: true },
      { text: 'bamboo flute; terraced fields', isCorrect: false },
      { text: 'wooden statue; stilt house', isCorrect: false },
      { text: 'dan tinh; open fire', isCorrect: false }
    ], explanation: 'Trong Ex 2 trang 42 SGK: <em>gong</em> là nhạc cụ truyền thống (cồng/chiêng); <em>communal house</em> là nhà sinh hoạt cộng đồng.'
  },
  {
    id: 'en_u4_vocab_16', exKey: 'vocabulary', exTitle: 'Từ vựng • Văn hóa & Đời sống', sourcePages: [44],
    questionText: 'Look at pictures 1–6 in A Closer Look 1 (Ex 1). Match them with the correct words/phrases in order.',
    visualComponent: `<div class="rounded-xl bg-slate-50 border border-slate-200 p-3">
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u4/u4_acl1_1.png" alt="Pic 1" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u4/u4_acl1_1.png';" /><div class="text-xs font-extrabold text-orange-600 mt-1">1</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u4/u4_acl1_2.png" alt="Pic 2" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u4/u4_acl1_2.png';" /><div class="text-xs font-extrabold text-orange-600 mt-1">2</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u4/u4_acl1_3.png" alt="Pic 3" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u4/u4_acl1_3.png';" /><div class="text-xs font-extrabold text-orange-600 mt-1">3</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u4/u4_acl1_4.png" alt="Pic 4" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u4/u4_acl1_4.png';" /><div class="text-xs font-extrabold text-orange-600 mt-1">4</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u4/u4_acl1_5.png" alt="Pic 5" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u4/u4_acl1_5.png';" /><div class="text-xs font-extrabold text-orange-600 mt-1">5</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u4/u4_acl1_6.png" alt="Pic 6" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u4/u4_acl1_6.png';" /><div class="text-xs font-extrabold text-orange-600 mt-1">6</div></div>
      </div>
    </div>`,
    options: [
      { text: '1. wooden statue, 2. Rong house, 3. weaving, 4. bamboo flute, 5. gong, 6. terraced fields', isCorrect: true },
      { text: '1. Rong house, 2. wooden statue, 3. bamboo flute, 4. weaving, 5. terraced fields, 6. gong', isCorrect: false },
      { text: '1. wooden statue, 2. stilt house, 3. fishing, 4. dan tinh, 5. gong, 6. terraced fields', isCorrect: false },
      { text: '1. gong, 2. Rong house, 3. weaving, 4. open fire, 5. staircase, 6. bamboo', isCorrect: false }
    ], explanation: '6 hình Ex 1 trang 42 SGK lần lượt là: <em>1. wooden statue, 2. Rong house, 3. weaving, 4. bamboo flute, 5. gong, 6. terraced fields</em>.'
  },
  {
    id: 'en_u4_vocab_17', exKey: 'vocabulary', exTitle: 'Từ vựng • Văn hóa & Đời sống', sourcePages: [44],
    questionText: 'Complete the sentence (A Closer Look 1 Ex 3.1): It’s interesting to learn about the ________ of an ethnic group’s traditional culture.',
    options: [
      { text: 'unique features', isCorrect: true }, { text: 'minority group', isCorrect: false },
      { text: 'communal house', isCorrect: false }, { text: 'livestock', isCorrect: false }
    ], explanation: '<em>Unique features</em>: những nét đặc trưng riêng biệt.'
  },
  {
    id: 'en_u4_vocab_18', exKey: 'vocabulary', exTitle: 'Từ vựng • Văn hóa & Đời sống', sourcePages: [44],
    questionText: 'Complete the sentence (A Closer Look 1 Ex 3.2): Most mountain girls know how to ________ clothing.',
    options: [
      { text: 'weave', isCorrect: true }, { text: 'raise', isCorrect: false },
      { text: 'overlook', isCorrect: false }, { text: 'harvest', isCorrect: false }
    ], explanation: '<em>Weave clothing</em>: dệt vải / dệt quần áo.'
  },
  {
    id: 'en_u4_vocab_19', exKey: 'vocabulary', exTitle: 'Từ vựng • Văn hóa & Đời sống', sourcePages: [44],
    questionText: 'Complete the sentence (A Closer Look 1 Ex 3.3): The Cham in Ninh Thuan ________ sheep and cows.',
    options: [
      { text: 'raise', isCorrect: true }, { text: 'weave', isCorrect: false },
      { text: 'grow', isCorrect: false }, { text: 'enrich', isCorrect: false }
    ], explanation: '<em>Raise sheep and cows</em>: chăn nuôi cừu và bò.'
  },
  {
    id: 'en_u4_vocab_20', exKey: 'vocabulary', exTitle: 'Từ vựng • Văn hóa & Đời sống', sourcePages: [44],
    questionText: 'Complete the sentence (A Closer Look 1 Ex 3.4): A ________ is for community meetings and events.',
    options: [
      { text: 'communal house', isCorrect: true }, { text: 'minority group', isCorrect: false },
      { text: 'wooden statue', isCorrect: false }, { text: 'unique feature', isCorrect: false }
    ], explanation: '<em>Communal house</em> (nhà rông/nhà cộng đồng) là nơi diễn ra các cuộc họp và sự kiện chung của buôn làng.'
  },
  {
    id: 'en_u4_vocab_21', exKey: 'vocabulary', exTitle: 'Từ vựng • Văn hóa & Đời sống', sourcePages: [44],
    questionText: 'Complete the sentence (A Closer Look 1 Ex 3.5–6): There are fewer Nung than Kinh, so they are an ethnic ________. Children help raise their family’s ________.',
    options: [
      { text: 'minority group; livestock', isCorrect: true },
      { text: 'unique features; communal house', isCorrect: false },
      { text: 'communal house; crops', isCorrect: false },
      { text: 'folk dance; gardening', isCorrect: false }
    ], explanation: 'Câu 5: <em>ethnic minority group</em> (dân tộc thiểu số); Câu 6: <em>raise their family’s livestock</em> (chăn nuôi gia súc của gia đình).'
  },

  // Pronunciation /k/ and /g/ (Book p. 42 / PDF p. 44). Every option has a speaker button.
  {
    id: 'en_u4_pron_1', exKey: 'phonetics', exTitle: 'Phát âm • /k/ và /g/', isAudioQuiz: true, sourcePages: [44],
    questionText: 'Which word has the sound /g/ (as in “gong”)? Click the speaker icon to listen.',
    options: [
      { text: 'cultural', raw: 'cultural', isCorrect: false }, { text: 'communal', raw: 'communal', isCorrect: false },
      { text: 'garden', raw: 'garden', isCorrect: true }, { text: 'musical', raw: 'musical', isCorrect: false }
    ], explanation: 'Ex 4 trang 42 SGK: <em>garden</em> phát âm âm /g/; <em>cultural, communal, musical</em> phát âm âm /k/.'
  },
  {
    id: 'en_u4_pron_2', exKey: 'phonetics', exTitle: 'Phát âm • /k/ và /g/', isAudioQuiz: true, sourcePages: [44],
    questionText: 'Which word has the sound /k/ (as in “folk”)? Click the speaker icon to listen.',
    options: [
      { text: 'overlook', raw: 'overlook', isCorrect: true }, { text: 'gathering', raw: 'gathering', isCorrect: false },
      { text: 'tiger', raw: 'tiger', isCorrect: false }, { text: 'pig', raw: 'pig', isCorrect: false }
    ], explanation: 'Ex 4 trang 42 SGK: <em>overlook</em> có âm /k/; <em>gathering, tiger, pig</em> có âm /g/.'
  },
  {
    id: 'en_u4_pron_3', exKey: 'phonetics', exTitle: 'Phát âm • /k/ và /g/', isAudioQuiz: true, sourcePages: [44],
    questionText: 'In the sentence “The kitchen is for family gatherings”, which word has the sound /k/? Click the speaker icon to listen.',
    options: [
      { text: 'kitchen', raw: 'kitchen', isCorrect: true }, { text: 'gatherings', raw: 'gatherings', isCorrect: false },
      { text: 'family', raw: 'family', isCorrect: false }, { text: 'for', raw: 'for', isCorrect: false }
    ], explanation: 'Ex 5 câu 1: <em>kitchen</em> /ˈkɪtʃɪn/ có âm /k/; <em>gatherings</em> /ˈɡæðərɪŋz/ có âm /g/.'
  },
  {
    id: 'en_u4_pron_4', exKey: 'phonetics', exTitle: 'Phát âm • /k/ và /g/', isAudioQuiz: true, sourcePages: [44],
    questionText: 'In the sentence “Tigers and monkeys live in the forest”, which underlined word has the sound /g/? Click the speaker icon to listen.',
    options: [
      { text: 'Tigers', raw: 'Tigers', isCorrect: true }, { text: 'monkeys', raw: 'monkeys', isCorrect: false },
      { text: 'forest', raw: 'forest', isCorrect: false }, { text: 'live', raw: 'live', isCorrect: false }
    ], explanation: 'Ex 5 câu 2: <em>Tigers</em> /ˈtaɪɡəz/ có âm /g/; <em>monkeys</em> /ˈmʌŋkiz/ có âm /k/.'
  },
  {
    id: 'en_u4_pron_5', exKey: 'phonetics', exTitle: 'Phát âm • /k/ và /g/', isAudioQuiz: true, sourcePages: [44],
    questionText: 'In the sentence “Yesterday, we harvested cucumbers from our garden”, which word has the sound /k/? Click the speaker icon to listen.',
    options: [
      { text: 'cucumbers', raw: 'cucumbers', isCorrect: true }, { text: 'garden', raw: 'garden', isCorrect: false },
      { text: 'harvested', raw: 'harvested', isCorrect: false }, { text: 'yesterday', raw: 'yesterday', isCorrect: false }
    ], explanation: 'Ex 5 câu 4: <em>cucumbers</em> /ˈkjuːkʌmbəz/ có âm /k/; <em>garden</em> /ˈɡɑːdn/ có âm /g/.'
  },
  {
    id: 'en_u4_pron_6', exKey: 'phonetics', exTitle: 'Phát âm • /k/ và /g/', isAudioQuiz: true, sourcePages: [44],
    questionText: 'In the sentences “I love five-colour sticky rice” and “Most girls know how to cook”, which word has the sound /g/? Click the speaker icon to listen.',
    options: [
      { text: 'girls', raw: 'girls', isCorrect: true }, { text: 'colour', raw: 'colour', isCorrect: false },
      { text: 'sticky', raw: 'sticky', isCorrect: false }, { text: 'cook', raw: 'cook', isCorrect: false }
    ], explanation: 'Ex 5 câu 3 & 5: <em>girls</em> /ɡɜːlz/ có âm /g/; <em>colour, sticky, cook</em> có âm /k/.'
  },

  // ==========================================================
  // A CLOSER LOOK 2: GRAMMAR (Book p. 43 / PDF p. 45)
  // ==========================================================
  {
    id: 'en_u4_grammar_1', exKey: 'grammar', exTitle: 'Ngữ pháp • Câu hỏi Yes/No & Wh-', sourcePages: [45],
    questionText: 'Change into a Yes / No question (Ex 1.1): “Women play an important role in a Jrai family.”',
    options: [
      { text: 'Do women play an important role in a Jrai family?', isCorrect: true },
      { text: 'Does women play an important role in a Jrai family?', isCorrect: false },
      { text: 'Are women play an important role in a Jrai family?', isCorrect: false },
      { text: 'Play women an important role in a Jrai family?', isCorrect: false }
    ], explanation: 'Chủ ngữ số nhiều <em>Women</em>, động từ thường <em>play</em> ở hiện tại đơn → mượn trợ động từ <em>Do</em>.'
  },
  {
    id: 'en_u4_grammar_2', exKey: 'grammar', exTitle: 'Ngữ pháp • Câu hỏi Yes/No & Wh-', sourcePages: [45],
    questionText: 'Change into a Yes / No question (Ex 1.2): “Mua sap is a popular folk dance of the Thai people.”',
    options: [
      { text: 'Is mua sap a popular folk dance of the Thai people?', isCorrect: true },
      { text: 'Does mua sap is a popular folk dance of the Thai people?', isCorrect: false },
      { text: 'Do mua sap be a popular folk dance of the Thai people?', isCorrect: false },
      { text: 'Are mua sap a popular folk dance of the Thai people?', isCorrect: false }
    ], explanation: 'Câu dùng động từ to be <em>is</em> → đảo <em>Is</em> lên đầu câu.'
  },
  {
    id: 'en_u4_grammar_3', exKey: 'grammar', exTitle: 'Ngữ pháp • Câu hỏi Yes/No & Wh-', sourcePages: [45],
    questionText: 'Change into a Yes / No question (Ex 1.3): “We didn’t have boarding schools for minority students in 1950.”',
    options: [
      { text: "Didn't we have / Did we not have boarding schools for minority students in 1950?", isCorrect: true },
      { text: 'Were we not have boarding schools for minority students in 1950?', isCorrect: false },
      { text: 'Did we had boarding schools for minority students in 1950?', isCorrect: false },
      { text: 'Do we have boarding schools for minority students in 1950?', isCorrect: false }
    ], explanation: 'Thì quá khứ đơn dạng phủ định → đảo <em>Didn’t we have…?</em> hoặc <em>Did we not have…?</em>'
  },
  {
    id: 'en_u4_grammar_4', exKey: 'grammar', exTitle: 'Ngữ pháp • Câu hỏi Yes/No & Wh-', sourcePages: [45],
    questionText: 'Change into a Yes / No question (Ex 1.4): “I attended the Ban Flower Festival in Dien Bien last year.”',
    options: [
      { text: 'Did you attend the Ban Flower Festival in Dien Bien last year?', isCorrect: true },
      { text: 'Did you attended the Ban Flower Festival in Dien Bien last year?', isCorrect: false },
      { text: 'Were you attend the Ban Flower Festival in Dien Bien last year?', isCorrect: false },
      { text: 'Do you attend the Ban Flower Festival in Dien Bien last year?', isCorrect: false }
    ], explanation: 'Quá khứ đơn với <em>attended</em> → dùng <em>Did + S + attend…?</em> (động từ đưa về nguyên mẫu).'
  },
  {
    id: 'en_u4_grammar_5', exKey: 'grammar', exTitle: 'Ngữ pháp • Câu hỏi Yes/No & Wh-', sourcePages: [45],
    questionText: 'Change into a Yes / No question (Ex 1.5): “We will watch a documentary about the Khmer.”',
    options: [
      { text: 'Will we / you watch a documentary about the Khmer?', isCorrect: true },
      { text: 'Do we will watch a documentary about the Khmer?', isCorrect: false },
      { text: 'Are we watch a documentary about the Khmer?', isCorrect: false },
      { text: 'Will we watching a documentary about the Khmer?', isCorrect: false }
    ], explanation: 'Thì tương lai đơn với <em>will</em> → đảo <em>Will</em> lên đầu câu.'
  },
  {
    id: 'en_u4_grammar_6', exKey: 'grammar', exTitle: 'Ngữ pháp • Câu hỏi Yes/No & Wh-', sourcePages: [45],
    questionText: 'Choose the correct question word (Ex 2.1): A: ________ do you like best about Sa Pa? — B: I like its local markets best.',
    options: [
      { text: 'What', isCorrect: true }, { text: 'Why', isCorrect: false },
      { text: 'Where', isCorrect: false }, { text: 'When', isCorrect: false }
    ], explanation: 'Câu trả lời nói về điều thích nhất (<em>its local markets</em>) → dùng <em>What</em>.'
  },
  {
    id: 'en_u4_grammar_7', exKey: 'grammar', exTitle: 'Ngữ pháp • Câu hỏi Yes/No & Wh-', sourcePages: [45],
    questionText: 'Choose the correct question word (Ex 2.2): A: ________ can we find the most beautiful terraced fields? — B: In Mu Cang Chai.',
    options: [
      { text: 'Where', isCorrect: true }, { text: 'When', isCorrect: false },
      { text: 'Why', isCorrect: false }, { text: 'Which', isCorrect: false }
    ], explanation: 'Câu trả lời chỉ địa điểm (<em>In Mu Cang Chai</em>) → dùng <em>Where</em>.'
  },
  {
    id: 'en_u4_grammar_8', exKey: 'grammar', exTitle: 'Ngữ pháp • Câu hỏi Yes/No & Wh-', sourcePages: [45],
    questionText: 'Choose the correct question word (Ex 2.3): A: ________ is the Ban Flower Festival? — B: It’s in spring.',
    options: [
      { text: 'When', isCorrect: true }, { text: 'Why', isCorrect: false },
      { text: 'Where', isCorrect: false }, { text: 'How', isCorrect: false }
    ], explanation: 'Câu trả lời chỉ thời gian (<em>in spring</em>) → dùng <em>When</em>.'
  },
  {
    id: 'en_u4_grammar_9', exKey: 'grammar', exTitle: 'Ngữ pháp • Câu hỏi Yes/No & Wh-', sourcePages: [45],
    questionText: 'Choose the correct question word (Ex 2.4): A: ________ tall is an average stilt house? — B: About 5 – 6 metres tall.',
    options: [
      { text: 'How', isCorrect: true }, { text: 'What', isCorrect: false },
      { text: 'Which', isCorrect: false }, { text: 'Where', isCorrect: false }
    ], explanation: 'Hỏi chiều cao dùng cấu trúc <em>How tall…?</em>'
  },
  {
    id: 'en_u4_grammar_10', exKey: 'grammar', exTitle: 'Ngữ pháp • Câu hỏi Yes/No & Wh-', sourcePages: [45],
    questionText: 'Choose the correct question word (Ex 2.5): A: ________ festival is more important for the Kinh: the Mid-Autumn or the Lunar New Year? — B: The Lunar New Year.',
    options: [
      { text: 'Which', isCorrect: true }, { text: 'What', isCorrect: false },
      { text: 'Who', isCorrect: false }, { text: 'How', isCorrect: false }
    ], explanation: 'Khi có lựa chọn cụ thể giữa 2 lễ hội → dùng <em>Which</em>.'
  },
  {
    id: 'en_u4_grammar_11', exKey: 'grammar', exTitle: 'Ngữ pháp • Danh từ & Lượng từ', sourcePages: [45],
    questionText: 'Classify the underlined nouns (1)–(6) in the passage as C (countable) or U (uncountable) (Ex 3).',
    readingContext: U4_COUNTABLE_PASSAGE,
    options: [
      { text: '(1) C, (2) U, (3) C, (4) C, (5) U, (6) C', isCorrect: true },
      { text: '(1) C, (2) C, (3) U, (4) C, (5) U, (6) U', isCorrect: false },
      { text: '(1) U, (2) U, (3) C, (4) U, (5) C, (6) C', isCorrect: false },
      { text: '(1) C, (2) U, (3) U, (4) C, (5) C, (6) C', isCorrect: false }
    ], explanation: '<em>groups, area, trees, crops</em> là danh từ đếm được (C); <em>land</em> (đất đai, đi với <em>much</em>) và <em>ash</em> (tro) là danh từ không đếm được (U).'
  },
  {
    id: 'en_u4_grammar_12', exKey: 'grammar', exTitle: 'Ngữ pháp • Danh từ & Lượng từ', sourcePages: [45],
    questionText: 'Fill in the blank (Ex 4.1): My uncle has ________ coffee plantation in Kon Tum.',
    options: [
      { text: 'a', isCorrect: true }, { text: 'much', isCorrect: false },
      { text: 'many', isCorrect: false }, { text: 'a few', isCorrect: false }
    ], explanation: '<em>Coffee plantation</em> là danh từ đếm được số ít → dùng mạo từ <em>a</em>.'
  },
  {
    id: 'en_u4_grammar_13', exKey: 'grammar', exTitle: 'Ngữ pháp • Danh từ & Lượng từ', sourcePages: [45],
    questionText: 'Fill in the blank (Ex 4.2): How ________ ethnic groups live on the Hoang Lien Son mountain range?',
    options: [
      { text: 'many', isCorrect: true }, { text: 'much', isCorrect: false },
      { text: 'a little', isCorrect: false }, { text: 'a', isCorrect: false }
    ], explanation: '<em>Ethnic groups</em> là danh từ đếm được số nhiều → dùng <em>How many</em>.'
  },
  {
    id: 'en_u4_grammar_14', exKey: 'grammar', exTitle: 'Ngữ pháp • Danh từ & Lượng từ', sourcePages: [45],
    questionText: 'Fill in the blank (Ex 4.3): There are only ________ waterwheels left in my village.',
    options: [
      { text: 'a few', isCorrect: true }, { text: 'a little', isCorrect: false },
      { text: 'much', isCorrect: false }, { text: 'a', isCorrect: false }
    ], explanation: '<em>Waterwheels</em> (guồng nước) là danh từ đếm được số nhiều → dùng <em>a few</em>.'
  },
  {
    id: 'en_u4_grammar_15', exKey: 'grammar', exTitle: 'Ngữ pháp • Danh từ & Lượng từ', sourcePages: [45],
    questionText: 'Fill in the blank (Ex 4.4–5): You should add ________ more water to your noodles. / How ________ information about the Van Kieu have you collected?',
    options: [
      { text: 'a little; much', isCorrect: true },
      { text: 'a few; many', isCorrect: false },
      { text: 'many; a little', isCorrect: false },
      { text: 'a; many', isCorrect: false }
    ], explanation: '<em>Water</em> và <em>information</em> đều là danh từ không đếm được → dùng <em>a little</em> và <em>much</em>.'
  },

  // ==========================================================
  // LOOKING BACK: GRAMMAR (Book p. 48 / PDF p. 50)
  // ==========================================================
  {
    id: 'en_u4_grammar_16', exKey: 'grammar', exTitle: 'Ngữ pháp • Đặt câu hỏi & Sửa lỗi', sourcePages: [50],
    questionText: 'Write the question from the cues (Looking Back Ex 3.1): “you / attend / the Khmer’s Moon Worship Festival / last year / ?”',
    options: [
      { text: "Did you attend the Khmer's Moon Worship Festival last year?", isCorrect: true },
      { text: "Do you attend the Khmer's Moon Worship Festival last year?", isCorrect: false },
      { text: "Were you attend the Khmer's Moon Worship Festival last year?", isCorrect: false },
      { text: "Did you attended the Khmer's Moon Worship Festival last year?", isCorrect: false }
    ], explanation: 'Có trạng ngữ quá khứ <em>last year</em> → câu hỏi Yes/No dùng <em>Did + S + V nguyên mẫu</em>.'
  },
  {
    id: 'en_u4_grammar_17', exKey: 'grammar', exTitle: 'Ngữ pháp • Đặt câu hỏi & Sửa lỗi', sourcePages: [50],
    questionText: 'Write the question from the cues (Looking Back Ex 3.2): “How many / ethnic minority groups / Viet Nam / ?”',
    options: [
      { text: 'How many ethnic minority groups are there in Viet Nam?', isCorrect: true },
      { text: 'How many ethnic minority groups is there in Viet Nam?', isCorrect: false },
      { text: 'How much ethnic minority groups are there in Viet Nam?', isCorrect: false },
      { text: 'How many ethnic minority groups there are in Viet Nam?', isCorrect: false }
    ], explanation: 'Hỏi số lượng nhóm dân tộc thiểu số: <em>How many ethnic minority groups are there in Viet Nam?</em> (có 53 nhóm thiểu số và nhóm Kinh).'
  },
  {
    id: 'en_u4_grammar_18', exKey: 'grammar', exTitle: 'Ngữ pháp • Đặt câu hỏi & Sửa lỗi', sourcePages: [50],
    questionText: 'Write the question from the cues (Looking Back Ex 3.3–4): “Where / the Hmong / live / ?” and “What / you / do / the Ede’s Harvest Festival / last October / ?”',
    options: [
      { text: "Where do the Hmong live? / What did you do at the Ede's Harvest Festival last October?", isCorrect: true },
      { text: "Where are the Hmong live? / What were you do at the Ede's Harvest Festival last October?", isCorrect: false },
      { text: "Where does the Hmong live? / What do you did at the Ede's Harvest Festival last October?", isCorrect: false },
      { text: "Where live the Hmong? / What did you at the Ede's Harvest Festival last October?", isCorrect: false }
    ], explanation: '<em>The Hmong</em> dùng như danh từ tập hợp số nhiều với <em>do</em>; câu sau hỏi về tháng 10 năm ngoái dùng quá khứ đơn <em>did you do at…</em>'
  },
  {
    id: 'en_u4_grammar_19', exKey: 'grammar', exTitle: 'Ngữ pháp • Đặt câu hỏi & Sửa lỗi', sourcePages: [50],
    questionText: 'Write the question from the cues (Looking Back Ex 3.5): “How old / minority children / when / they / start helping / the family / ?”',
    options: [
      { text: 'How old are minority children when they start helping the family?', isCorrect: true },
      { text: 'How old do minority children when they start helping the family?', isCorrect: false },
      { text: 'How old is minority children when they starting help the family?', isCorrect: false },
      { text: 'How many age are minority children when they start helping the family?', isCorrect: false }
    ], explanation: 'Hỏi tuổi số nhiều dùng <em>How old are minority children…?</em>'
  },
  {
    id: 'en_u4_grammar_20', exKey: 'grammar', exTitle: 'Ngữ pháp • Đặt câu hỏi & Sửa lỗi', sourcePages: [50],
    questionText: 'Correct the incorrect underlined word (Looking Back Ex 4.1–2): “A big stilt <u>houses</u> stands on high posts.” and “The Lahu build their houses from wood and wild banana <u>leave</u>.”',
    options: [
      { text: 'house; leaves', isCorrect: true },
      { text: 'houses; leafs', isCorrect: false },
      { text: 'housing; leaf', isCorrect: false },
      { text: 'house; leafes', isCorrect: false }
    ], explanation: 'Câu 1 có <em>A</em> và động từ số ít <em>stands</em> → sửa <em>houses</em> thành <em>house</em>. Câu 2 số nhiều của <em>leaf</em> → <em>leaves</em>.'
  },
  {
    id: 'en_u4_grammar_21', exKey: 'grammar', exTitle: 'Ngữ pháp • Đặt câu hỏi & Sửa lỗi', sourcePages: [50],
    questionText: 'Correct the incorrect underlined words (Looking Back Ex 4.3–5): “<u>Much</u> people…”, “…do <u>houseworks</u>.”, and “…not <u>many</u> land…”.',
    options: [
      { text: 'Many; housework; much', isCorrect: true },
      { text: 'A little; homework; a few', isCorrect: false },
      { text: 'Many; houseworking; few', isCorrect: false },
      { text: 'A lot; houseworks; much', isCorrect: false }
    ], explanation: '<em>People</em> (đếm được số nhiều) dùng <em>Many</em>; <em>housework</em> và <em>land</em> (không đếm được) không thêm “s” và đi với <em>much</em>.'
  },

  // ==========================================================
  // COMMUNICATION: EVERYDAY ENGLISH & QUIZ (Book p. 44 / PDF p. 46)
  // ==========================================================
  {
    id: 'en_u4_communication_1', exKey: 'communication', exTitle: 'Giao tiếp • Bày tỏ quan điểm', sourcePages: [46],
    questionText: 'In Communication (Ex 1), which opinion expressions do Trang and Mai use in the blanks?',
    readingContext: U4_COMM_OPINION_DIALOGUE,
    options: [
      { text: '“I think…” and “To my way of thinking,…”', isCorrect: true },
      { text: '“I’d love to…” and “That’s great…”', isCorrect: false },
      { text: '“Could you please…” and “Excuse me…”', isCorrect: false },
      { text: '“You should…” and “You shouldn’t…”', isCorrect: false }
    ], explanation: 'Hội thoại trang 44 SGK tô sáng hai cấu trúc nêu quan điểm: <em>I think…</em> và <em>To my way of thinking,…</em>'
  },
  {
    id: 'en_u4_communication_2', exKey: 'communication', exTitle: 'Giao tiếp • Hiểu biết 54 dân tộc', sourcePages: [46],
    questionText: 'Communication Quiz (Ex 3.1–2): How many ethnic groups are there in Viet Nam, and what percentage of the total population do ethnic minority groups form?',
    options: [
      { text: '54 ethnic groups; about 13%', isCorrect: true },
      { text: '63 ethnic groups; about 25%', isCorrect: false },
      { text: '45 ethnic groups; about 7%', isCorrect: false },
      { text: '54 ethnic groups; about 7%', isCorrect: false }
    ], explanation: 'Việt Nam có 54 dân tộc; các dân tộc thiểu số chiếm khoảng 13% tổng dân số cả nước.'
  },
  {
    id: 'en_u4_communication_3', exKey: 'communication', exTitle: 'Giao tiếp • Hiểu biết 54 dân tộc', sourcePages: [46],
    questionText: 'Communication Quiz (Ex 3.3): Where do ethnic minority groups mainly live?',
    options: [
      { text: 'In the mountains', isCorrect: true },
      { text: 'In the lowlands', isCorrect: false },
      { text: 'In the Mekong Delta', isCorrect: false },
      { text: 'In big coastal cities', isCorrect: false }
    ], explanation: 'Các dân tộc thiểu số chủ yếu sinh sống ở vùng núi (<em>in the mountains</em>).'
  },
  {
    id: 'en_u4_communication_4', exKey: 'communication', exTitle: 'Giao tiếp • Hiểu biết 54 dân tộc', sourcePages: [46],
    questionText: 'Communication Quiz (Ex 3.4): The Jrai decorate houses for the dead with a lot of ________.',
    options: [
      { text: 'wood statues', isCorrect: true },
      { text: 'flowers', isCorrect: false },
      { text: 'colourful pictures', isCorrect: false },
      { text: 'paper lanterns', isCorrect: false }
    ], explanation: 'Người Gia-rai trang trí nhà mồ (houses for the dead) bằng rất nhiều tượng gỗ (<em>wood statues</em>).'
  },
  {
    id: 'en_u4_communication_5', exKey: 'communication', exTitle: 'Giao tiếp • Hiểu biết 54 dân tộc', sourcePages: [46],
    questionText: 'Communication Quiz (Ex 3.5–6): The Khmer mostly earn their living from weaving and ________, and which picture (A, B, or C) shows a Thai woman’s costume?',
    visualComponent: `<div class="flex flex-col items-center justify-center p-3 bg-white rounded-2xl border border-slate-200 max-w-lg mx-auto">
      <img src="assets/sgk_u4/u4_comm_abc.png" alt="Pictures A, B, C ethnic costumes" class="max-h-56 object-contain rounded-xl" onerror="this.onerror=null; this.src='public/assets/sgk_u4/u4_comm_abc.png';" />
    </div>`,
    options: [
      { text: 'fishing; Picture C (ao com & khan pieu)', isCorrect: true },
      { text: 'farming; Picture A', isCorrect: false },
      { text: 'hunting; Picture B', isCorrect: false },
      { text: 'fishing; Picture A', isCorrect: false }
    ], explanation: 'Người Khmer sống chủ yếu bằng nghề dệt và đánh bắt cá (<em>fishing</em>); Hình C là trang phục phụ nữ Thái (áo cóm, khăn piêu).'
  },

  // ==========================================================
  // COMMUNICATION EX 4 (THE JRAI) & SKILLS 1 READING (Book pp. 44–46 / PDF pp. 46–48)
  // ==========================================================
  {
    id: 'en_u4_reading_1', exKey: 'reading', exTitle: 'Đọc hiểu • Người Gia-rai (The Jrai)', sourcePages: [46],
    questionText: 'Read the information card about The Jrai (Ex 4): Where do they mainly live, and what is their population?',
    readingContext: U4_JRAI_CONTEXT,
    options: [
      { text: 'Mainly in Gia Lai; 513,930 (2019), the largest minority group in the Central Highlands', isCorrect: true },
      { text: 'Mainly in Ha Giang; about 1.7 million', isCorrect: false },
      { text: 'Mainly in Ninh Thuan; about 800,000', isCorrect: false },
      { text: 'Mainly in the Mekong Delta; 513,930', isCorrect: false }
    ], explanation: 'Người Gia-rai sống chủ yếu ở Gia Lai, dân số 513.930 người (2019), đông nhất vùng Tây Nguyên.'
  },
  {
    id: 'en_u4_reading_2', exKey: 'reading', exTitle: 'Đọc hiểu • Người Gia-rai (The Jrai)', sourcePages: [46],
    questionText: 'According to the Jrai information card, what do they do for their economy, and who holds the dominant role in the family?',
    readingContext: U4_JRAI_CONTEXT,
    options: [
      { text: 'Growing crops, weaving, planting industrial trees, raising buffalos and elephants; women hold the dominant role', isCorrect: true },
      { text: 'Fishing and growing rice on terraced fields; men hold the dominant role', isCorrect: false },
      { text: 'Making pottery and raising sheep; elders hold the dominant role', isCorrect: false },
      { text: 'Working in offices and factories; children hold the dominant role', isCorrect: false }
    ], explanation: 'Kinh tế: trồng trọt, dệt vải, trồng cây công nghiệp (cà phê, ca cao, cao su…), nuôi trâu và voi; phụ nữ giữ vai trò chủ đạo trong gia đình (chế độ mẫu hệ).'
  },
  {
    id: 'en_u4_reading_3', exKey: 'reading', exTitle: 'Đọc hiểu • Nhà sàn (Stilt houses)', sourcePages: [47],
    questionText: 'Look at pictures 1, 2, and 3 in Skills 1 (Ex 1) and read the passage: which three parts of a stilt house are shown?',
    readingContext: U4_STILT_HOUSES_CONTEXT,
    visualComponent: `<div class="rounded-xl bg-slate-50 border border-slate-200 p-3">
      <div class="grid grid-cols-3 gap-2.5 max-w-lg mx-auto">
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u4/u4_s1_1.png" alt="Part 1" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u4/u4_s1_1.png';" /><div class="text-xs font-extrabold text-orange-600 mt-1">1</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u4/u4_s1_2.png" alt="Part 2" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u4/u4_s1_2.png';" /><div class="text-xs font-extrabold text-orange-600 mt-1">2</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u4/u4_s1_3.png" alt="Part 3" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u4/u4_s1_3.png';" /><div class="text-xs font-extrabold text-orange-600 mt-1">3</div></div>
      </div>
    </div>`,
    options: [
      { text: '1. staircase, 2. open fire, 3. posts', isCorrect: true },
      { text: '1. open fire, 2. posts, 3. staircase', isCorrect: false },
      { text: '1. roof, 2. kitchen, 3. balcony', isCorrect: false },
      { text: '1. bamboo flute, 2. gong, 3. Rong house', isCorrect: false }
    ], explanation: 'Ex 1 trang 45 SGK: Hình 1 là cầu thang (<em>staircase</em>), Hình 2 là bếp lửa (<em>open fire</em>), Hình 3 là các cột nhà (<em>posts</em>).'
  },
  {
    id: 'en_u4_reading_4', exKey: 'reading', exTitle: 'Đọc hiểu • Nhà sàn (Stilt houses)', sourcePages: [47],
    questionText: 'True or False (Skills 1 Ex 2.1): “Only a few minority groups live in stilt houses.”',
    readingContext: U4_STILT_HOUSES_CONTEXT,
    options: [
      { text: 'False (They are popular among different ethnic minority groups)', isCorrect: true },
      { text: 'True', isCorrect: false }
    ], explanation: 'Bài đọc ngay câu đầu viết: <em>"Stilt houses are popular among different ethnic minority groups..."</em> → Sai (False).'
  },
  {
    id: 'en_u4_reading_5', exKey: 'reading', exTitle: 'Đọc hiểu • Nhà sàn (Stilt houses)', sourcePages: [47],
    questionText: 'True or False (Skills 1 Ex 2.2): “All stilt houses look alike.”',
    readingContext: U4_STILT_HOUSES_CONTEXT,
    options: [
      { text: 'False (They come in different sizes and styles)', isCorrect: true },
      { text: 'True', isCorrect: false }
    ], explanation: 'Trong bài: <em>"The houses come in different sizes and styles..."</em> → Sai (False).'
  },
  {
    id: 'en_u4_reading_6', exKey: 'reading', exTitle: 'Đọc hiểu • Nhà sàn (Stilt houses)', sourcePages: [47],
    questionText: 'True or False (Skills 1 Ex 2.3–4): “Family gatherings take place by the open fire in the middle of the house.” and “The Rong house serves as the centre of an Ede village.”',
    readingContext: U4_STILT_HOUSES_CONTEXT,
    options: [
      { text: 'Both statements are True', isCorrect: true },
      { text: 'Both statements are False', isCorrect: false },
      { text: '3 is True, 4 is False', isCorrect: false },
      { text: '3 is False, 4 is True', isCorrect: false }
    ], explanation: 'Bếp lửa giữa nhà là nơi sum họp gia đình và tiếp khách (True); Nhà Rông là trái tim/trung tâm của buôn làng Ba-na và Ê-đê (True).'
  },
  {
    id: 'en_u4_reading_7', exKey: 'reading', exTitle: 'Đọc hiểu • Nhà sàn (Stilt houses)', sourcePages: [47],
    questionText: 'Why do stilt houses stand on strong posts about two or three metres above the ground?',
    readingContext: U4_STILT_HOUSES_CONTEXT,
    options: [
      { text: 'To keep people safe from wild animals', isCorrect: true },
      { text: 'To have space for modern toilets', isCorrect: false },
      { text: 'To make the roof look flat', isCorrect: false },
      { text: 'To grow industrial crops underneath', isCorrect: false }
    ], explanation: 'Bài đọc nêu: <em>"This allows them to keep people safe from wild animals."</em>'
  },
  {
    id: 'en_u4_reading_8', exKey: 'reading', exTitle: 'Đọc hiểu • Nhà sàn (Stilt houses)', sourcePages: [47],
    questionText: 'Fill in the blank with ONE word (Skills 1 Ex 3.1): A stilt house shows the ________ culture of the owner.',
    readingContext: U4_STILT_HOUSES_CONTEXT,
    options: [
      { text: 'traditional', isCorrect: true }, { text: 'modern', isCorrect: false },
      { text: 'natural', isCorrect: false }, { text: 'communal', isCorrect: false }
    ], explanation: 'Đoạn 1: <em>"...and show the traditional culture of their owners."</em>'
  },
  {
    id: 'en_u4_reading_9', exKey: 'reading', exTitle: 'Đọc hiểu • Nhà sàn (Stilt houses)', sourcePages: [47],
    questionText: 'Fill in the blanks (Skills 1 Ex 3.2–3): The Tay’s and Nung’s stilt houses overlook a ________. The Thai’s stilt houses overlook ________ or a ________.',
    readingContext: U4_STILT_HOUSES_CONTEXT,
    options: [
      { text: 'field; mountains; forest', isCorrect: true },
      { text: 'river; lakes; sea', isCorrect: false },
      { text: 'garden; markets; road', isCorrect: false },
      { text: 'forest; cities; bridges', isCorrect: false }
    ], explanation: 'Đoạn 3: nhà sàn Tày, Nùng nhìn ra cánh đồng (<em>a field</em>); nhà sàn người Thái hướng ra núi hoặc rừng (<em>mountains or a forest</em>).'
  },
  {
    id: 'en_u4_reading_10', exKey: 'reading', exTitle: 'Đọc hiểu • Nhà sàn (Stilt houses)', sourcePages: [47],
    questionText: 'Fill in the blank with ONE word (Skills 1 Ex 3.4): The largest and tallest house in an Ede village is the ________ house.',
    readingContext: U4_STILT_HOUSES_CONTEXT,
    options: [
      { text: 'communal (or Rong)', isCorrect: true },
      { text: 'kitchen', isCorrect: false },
      { text: 'bamboo', isCorrect: false },
      { text: 'family', isCorrect: false }
    ], explanation: 'Câu cuối bài đọc: <em>"These communal houses are the largest and tallest ones in the village."</em> (gọi là <em>Rong house</em>).'
  },
  {
    id: 'en_u4_reading_11', exKey: 'reading', exTitle: 'Đọc hiểu • Nhà sàn (Stilt houses)', sourcePages: [48],
    questionText: 'Which features describe a traditional stilt house in Skills 1 (Ex 4)?',
    readingContext: U4_STILT_HOUSES_CONTEXT,
    options: [
      { text: 'Stands on big posts, is made from natural materials, and is close to nature', isCorrect: true },
      { text: 'Has a flat cement roof and is a flat in a big block', isCorrect: false },
      { text: 'Has a modern toilet and cement staircases', isCorrect: false },
      { text: 'Is built underground with metal walls', isCorrect: false }
    ], explanation: 'Ex 4 trang 46 SGK: Nhà sàn đứng trên cột lớn, làm từ vật liệu tự nhiên (gỗ, tre, lá) và gần gũi với thiên nhiên.'
  },

  // ==========================================================
  // LOOKING BACK VOCABULARY & SKILLS 2 / PROJECT WRITING
  // (Book pp. 47–49 / PDF pp. 49–51)
  // ==========================================================
  {
    id: 'en_u4_vocab_25', exKey: 'vocabulary', exTitle: 'Từ vựng • Ôn tập Skills 2 & Looking Back', sourcePages: [49],
    questionText: 'Look at pictures a, b, and c in Skills 2 (Ex 1). Match 1. catching fish, 2. weaving clothing, 3. growing crops with the correct pictures.',
    visualComponent: `<div class="rounded-xl bg-slate-50 border border-slate-200 p-3">
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 max-w-lg mx-auto">
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u4/u4_s2_a.png" alt="Picture a" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u4/u4_s2_a.png';" /><div class="text-xs font-extrabold text-sky-600 mt-1">a</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u4/u4_s2_b.png" alt="Picture b" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u4/u4_s2_b.png';" /><div class="text-xs font-extrabold text-sky-600 mt-1">b</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u4/u4_s2_c.png" alt="Picture c" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u4/u4_s2_c.png';" /><div class="text-xs font-extrabold text-sky-600 mt-1">c</div></div>
      </div>
    </div>`,
    options: [
      { text: '1-c, 2-a, 3-b', isCorrect: true },
      { text: '1-a, 2-b, 3-c', isCorrect: false },
      { text: '1-b, 2-c, 3-a', isCorrect: false },
      { text: '1-c, 2-b, 3-a', isCorrect: false }
    ], explanation: 'Skills 2 Ex 1 trang 47 SGK (PDF tr. 49): 1. <em>catching fish</em> (bắt cá – c), 2. <em>weaving clothing</em> (dệt vải – a), 3. <em>growing crops</em> (trồng trọt – b).'
  },
  {
    id: 'en_u4_vocab_22', exKey: 'vocabulary', exTitle: 'Từ vựng • Ôn tập Looking Back', sourcePages: [50],
    questionText: 'Look at pictures a–e in Looking Back (Ex 1). Match 1. weaving, 2. folk dance, 3. open fire, 4. fishing, 5. minority group with the correct pictures.',
    visualComponent: `<div class="rounded-xl bg-slate-50 border border-slate-200 p-3">
      <div class="grid grid-cols-2 sm:grid-cols-5 gap-2">
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u4/u4_lb_a.png" alt="Picture a" class="w-full h-20 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u4/u4_lb_a.png';" /><div class="text-xs font-extrabold text-sky-600 mt-1">a</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u4/u4_lb_b.png" alt="Picture b" class="w-full h-20 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u4/u4_lb_b.png';" /><div class="text-xs font-extrabold text-sky-600 mt-1">b</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u4/u4_lb_c.png" alt="Picture c" class="w-full h-20 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u4/u4_lb_c.png';" /><div class="text-xs font-extrabold text-sky-600 mt-1">c</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u4/u4_lb_d.png" alt="Picture d" class="w-full h-20 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u4/u4_lb_d.png';" /><div class="text-xs font-extrabold text-sky-600 mt-1">d</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u4/u4_lb_e.png" alt="Picture e" class="w-full h-20 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u4/u4_lb_e.png';" /><div class="text-xs font-extrabold text-sky-600 mt-1">e</div></div>
      </div>
    </div>`,
    options: [
      { text: '1-c, 2-a, 3-e, 4-b, 5-d', isCorrect: true },
      { text: '1-a, 2-c, 3-e, 4-d, 5-b', isCorrect: false },
      { text: '1-c, 2-d, 3-b, 4-e, 5-a', isCorrect: false },
      { text: '1-e, 2-a, 3-c, 4-b, 5-d', isCorrect: false }
    ], explanation: 'Ex 1 trang 48 SGK (PDF tr. 50): 1. <em>weaving</em> (c), 2. <em>folk dance</em> (a), 3. <em>open fire</em> (e), 4. <em>fishing</em> (b), 5. <em>minority group</em> (d).'
  },
  {
    id: 'en_u4_vocab_23', exKey: 'vocabulary', exTitle: 'Từ vựng • Ôn tập Looking Back', sourcePages: [50],
    questionText: 'Complete the sentences (Looking Back Ex 2.1–2): Minority groups have their own ________ like the <em>dan tinh</em>, gong, <em>t’rung</em>. / The Kinh use ________ to make <em>banh chung</em> and <em>banh tet</em>.',
    options: [
      { text: 'musical instruments; sticky rice', isCorrect: true },
      { text: 'folk songs; communal house', isCorrect: false },
      { text: 'staircase; musical instruments', isCorrect: false },
      { text: 'sticky rice; folk songs', isCorrect: false }
    ], explanation: 'Đàn tính, cồng, đàn T’rưng là <em>musical instruments</em>; bánh chưng và bánh tét làm từ gạo nếp (<em>sticky rice</em>).'
  },
  {
    id: 'en_u4_vocab_24', exKey: 'vocabulary', exTitle: 'Từ vựng • Ôn tập Looking Back', sourcePages: [50],
    questionText: 'Complete the sentences (Looking Back Ex 2.3–5): For most minority groups like the Bahnar and Ede, the ________ is the heart of the village. / My grandmother taught me to sing many ________. / The ________ of a Muong’s stilt house has an odd number of steps: 5, 7, or 9.',
    options: [
      { text: 'communal house; folk songs; staircase', isCorrect: true },
      { text: 'sticky rice; musical instruments; open fire', isCorrect: false },
      { text: 'folk songs; communal house; posts', isCorrect: false },
      { text: 'staircase; sticky rice; weaving', isCorrect: false }
    ], explanation: 'Câu 3: <em>communal house</em> (nhà rông); Câu 4: <em>folk songs</em> (dân ca); Câu 5: <em>staircase</em> (cầu thang có số bậc lẻ 5, 7, hoặc 9).'
  },
  {
    id: 'en_u4_writing_1', exKey: 'writing', exTitle: 'Viết • Giúp đỡ gia đình', sourcePages: [49],
    questionText: 'What does Skills 2 Writing (Ex 4 & 5, Book p. 47) ask you to write an 80–100 word paragraph about?',
    options: [
      { text: 'The things you do to help your family', isCorrect: true },
      { text: 'A normal day of an ethnic minority child', isCorrect: false },
      { text: 'How to build a bamboo stilt house', isCorrect: false },
      { text: 'Your favourite festival in Ha Giang', isCorrect: false }
    ], explanation: 'Ex 4 & 5 trang 47 SGK (PDF tr. 49) yêu cầu liệt kê 5 việc em làm giúp gia đình (ví dụ: <em>cook meals</em>) rồi viết đoạn văn 80–100 từ về chủ đề đó.'
  },
  {
    id: 'en_u4_writing_2', exKey: 'writing', exTitle: 'Viết • Giúp đỡ gia đình', sourcePages: [49],
    questionText: 'Plan an 80–100 word paragraph about the things you do to help your family (Skills 2 Ex 4–5). Choose the key elements.',
    type: 'keypoint_checklist', totalPoints: 3,
    keypoints: [
      { pointNum: 1, title: 'Topic sentence', template: 'Introduce that you share housework: {topic}.', slots: [{ id: 'topic', expected: 'I often do several chores to help my family every day.', options: ['I often do several chores to help my family every day.', 'The Bahnar live in the Central Highlands.', 'Here is how to weave a basket.'] }] },
      { pointNum: 2, title: 'Supporting chores', template: 'List specific tasks you do, such as {tasks}.', slots: [{ id: 'tasks', expected: 'cooking meals, cleaning the house, washing the dishes, and taking care of pets/plants', options: ['cooking meals, cleaning the house, washing the dishes, and taking care of pets/plants', 'memorising 54 province capitals', 'building a Rong house at school'] }] },
      { pointNum: 3, title: 'Concluding sentence', template: 'Share your feeling: {feeling}.', slots: [{ id: 'feeling', expected: 'Helping my family makes me feel happy and closer to my parents.', options: ['Helping my family makes me feel happy and closer to my parents.', 'The festival takes place in spring.', 'Thank you for reading my timetable.'] }] }
    ],
    fullSolution: '<strong>Bài mẫu tham khảo (89 từ):</strong><br><em>I am always happy to do things to help my family. Every day after school, I help my mother prepare ingredients and cook dinner. After meals, I wash the dishes and clean the dining table. On weekends, I sweep and mop the floor, do the laundry, and water the plants in our small garden. Sometimes I also help my father feed our chickens or look after my younger sister. Although these chores take some time, I enjoy doing them because they make our home tidy and bring our family closer together.</em>'
  },
  {
    id: 'en_u4_writing_3', exKey: 'writing', exTitle: 'Viết • Dự án Our Ethnic Groups', sourcePages: [51],
    questionText: 'In the Unit 4 Project “Our Ethnic Groups” (Book p. 49), which three aspects must your group research for the poster?',
    type: 'keypoint_checklist', totalPoints: 3,
    keypoints: [
      { pointNum: 1, title: 'Aspect 1: Location & housing', template: 'Research the group’s {place}.', slots: [{ id: 'place', expected: 'living place (homes or villages)', options: ['living place (homes or villages)', 'favourite football team', 'school exam schedule'] }] },
      { pointNum: 2, title: 'Aspect 2: Livelihood', template: 'Research the group’s {economy}.', slots: [{ id: 'economy', expected: 'economy (farming, weaving, raising livestock, etc.)', options: ['economy (farming, weaving, raising livestock, etc.)', 'smartphone prices', 'weather forecast'] }] },
      { pointNum: 3, title: 'Aspect 3: Heritage', template: 'Research the group’s {culture}.', slots: [{ id: 'culture', expected: 'traditional culture (dances, costumes, festivals, instruments)', options: ['traditional culture (dances, costumes, festivals, instruments)', 'online video games', 'city traffic rules'] }] }
    ],
    fullSolution: 'Theo Project trang 49 SGK (PDF tr. 51), poster giới thiệu một dân tộc Việt Nam cần đủ 3 mảng thông tin: (1) <em>living place (homes or villages)</em>, (2) <em>economy</em>, và (3) <em>traditional culture</em> kèm hình ảnh minh họa.'
  }
];
