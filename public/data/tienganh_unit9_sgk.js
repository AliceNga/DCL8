/**
 * Tiếng Anh 8 Global Success – Unit 9: Natural Disasters
 * Nội dung ôn SGK, đối chiếu trực tiếp từng trang sách học sinh:
 * PDF trang 94–103 (tương ứng trang in trong sách 92–101).
 * Đầy đủ hình ảnh và đoạn văn cho tất cả các bài có ảnh / đoạn đọc trong SGK.
 */

const U9_GETTING_STARTED_DIALOGUE = `<div class="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm leading-relaxed space-y-1.5">
  <div class="font-extrabold text-indigo-700 text-xs uppercase tracking-wider mb-1">Getting Started (Ex 1) • Dialogue: We are all safe!</div>
  <div><strong>Tom:</strong> You look pretty sad, Mi. What’s the matter?</div>
  <div><strong>Mi:</strong> My uncle called us this morning. Our home town has been affected by a flood. It’s the second time this year.</div>
  <div><strong>Tom:</strong> <mark class="bg-amber-200 px-1 rounded font-semibold">I’m sorry to hear that.</mark> How are things there now?</div>
  <div><strong>Mi:</strong> My uncle, his wife, and his children are all safe. They moved everything to the second floor of their house last night. Are there natural disasters in your home town in the US?</div>
  <div><strong>Tom:</strong> Yes, we sometimes have tornadoes.</div>
  <div><strong>Mi:</strong> Tornadoes? Sounds strange. What’s a tornado?</div>
  <div><strong>Tom:</strong> It’s a violent storm that moves in a circle with very strong winds. I still remember the tornado we had last year.</div>
  <div><strong>Mi:</strong> What happened?</div>
  <div><strong>Tom:</strong> One evening my parents and I were having dinner. Suddenly, we heard a very loud noise. When we looked out of the window, we saw a big funnel of wind moving towards us.</div>
  <div><strong>Mi:</strong> Did it cause any damage?</div>
  <div><strong>Tom:</strong> Yes, a lot. It damaged the roof of our house and pulled up some trees in our yard. Fortunately, no one was hurt.</div>
</div>`;

const U9_COMM_BAD_NEWS_DIALOGUE = `<div class="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm leading-relaxed space-y-1.5">
  <div class="font-extrabold text-indigo-700 text-xs uppercase tracking-wider">Communication (Ex 1) • Everyday English: Giving and responding to bad news</div>
  <div class="p-3 rounded-lg bg-white border border-rose-200 space-y-1">
    <div><strong>Mark:</strong> Phong, why are you so sad?</div>
    <div><strong>Phong:</strong> My grandparents called this morning. <mark class="bg-amber-200 px-1 rounded font-semibold">A flood destroyed their house.</mark></div>
    <div><strong>Mark:</strong> <mark class="bg-amber-200 px-1 rounded font-semibold">I’m sorry to hear that.</mark></div>
    <div><strong>Phong:</strong> <mark class="bg-amber-200 px-1 rounded font-semibold">It also damaged all of their crops.</mark></div>
    <div><strong>Mark:</strong> <mark class="bg-amber-200 px-1 rounded font-semibold">That’s awful.</mark> I hope your grandparents are safe.</div>
  </div>
</div>`;

const U9_COMM_SHORT_PASSAGES = `<div class="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm leading-relaxed space-y-2.5">
  <div class="font-extrabold text-indigo-700 text-xs uppercase tracking-wider">Communication (Ex 3) • Natural disaster descriptions</div>
  <div class="p-2.5 rounded-lg bg-amber-50 border border-amber-200"><strong>Nam:</strong> We were travelling on the road near a mountain. Suddenly, a lot of rocks and mud came down the mountain.</div>
  <div class="p-2.5 rounded-lg bg-purple-50 border border-purple-200"><strong>Ann:</strong> While I was working in the garden, I saw a big funnel of wind moving towards us very quickly.</div>
  <div class="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200"><strong>Tom:</strong> Suddenly, everything in our living room began to shake. My sister and I quickly hid under the table.</div>
</div>`;

const U9_NEWS_ARTICLES_CONTEXT = `<div class="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm leading-relaxed space-y-3">
  <div class="font-extrabold text-indigo-700 text-xs uppercase tracking-wider">Skills 1 Reading (Ex 2–3) • Two News Articles</div>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
    <div class="rounded-lg bg-sky-50 border border-sky-200 p-3 space-y-2">
      <img src="assets/sgk_u9/u9_s1_volcano.png" alt="Tonga volcanic eruption" class="w-full h-36 object-cover rounded-lg border border-sky-200" onerror="this.onerror=null; this.src='public/assets/sgk_u9/u9_s1_volcano.png';" />
      <p class="text-xs sm:text-sm">A volcano in the South Pacific erupted <mark class="bg-amber-200 px-1 rounded font-semibold">violently</mark> last Saturday. It hit Tonga, an island country in the area. The eruption sent a cloud of ash and gas into the air. People could see this cloud from 20 kilometres away. The eruption also caused a <mark class="bg-amber-200 px-1 rounded font-semibold">tsunami</mark> which flooded properties in Tonga’s capital. Besides, it destroyed hundreds of homes on some small islands. More than twenty people on these islands are still <mark class="bg-amber-200 px-1 rounded font-semibold">missing</mark>. New Zealand sent two big ships to Tonga to help the victims yesterday.</p>
    </div>
    <div class="rounded-lg bg-rose-50 border border-rose-200 p-3 space-y-2">
      <img src="assets/sgk_u9/u9_s1_quake.png" alt="Ha Noi slight shaking earthquake" class="w-full h-36 object-cover rounded-lg border border-rose-200" onerror="this.onerror=null; this.src='public/assets/sgk_u9/u9_s1_quake.png';" />
      <p class="text-xs sm:text-sm">Residents in tall buildings in Ha Noi were frightened when they felt a slight shaking for about 30 seconds last night. “I was watching TV when my building started <mark class="bg-amber-200 px-1 rounded font-semibold">trembling</mark>. Books, lights, and other things also moved”. Ms Nguyen Ha, a resident in the Sunshine Building, shared. Many people living in the building ran out of their homes in <mark class="bg-amber-200 px-1 rounded font-semibold">fear</mark>. According to scientists, a strong earthquake in China caused this shaking. Luckily, there was no damage.</p>
    </div>
  </div>
</div>`;

window.ENGLISH_UNIT9_SGK_DATABASE = [
  // ==========================================================
  // GETTING STARTED (Book pp. 92–93 / PDF pp. 94–95)
  // ==========================================================
  {
    id: 'en_u9_vocab_1', exKey: 'vocabulary', exTitle: 'Từ vựng • Thiên tai (Getting Started Ex 2)', sourcePages: [94, 95],
    questionText: 'Read the Getting Started conversation (Ex 2) and complete each sentence with NO MORE THAN TWO WORDS:<br>(1) There is a ________ in Mi’s home town.<br>(2) Her uncle’s family had to move everything to the ________ last night.<br>(3) A tornado is an example of a ________.<br>(4) Tom’s family ________ dinner when the tornado came.<br>(5) The tornado damaged their roof and ________ up some trees in their yard.',
    readingContext: U9_GETTING_STARTED_DIALOGUE,
    options: [
      { text: '1. flood — 2. second floor — 3. natural disaster — 4. were having — 5. pulled', isCorrect: true },
      { text: '1. tornado — 2. first floor — 3. violent storm — 4. had — 5. blew', isCorrect: false },
      { text: '1. flood — 2. roof — 3. natural disaster — 4. were eating — 5. pushed', isCorrect: false },
      { text: '1. storm — 2. second floor — 3. weather — 4. were having — 5. cut', isCorrect: false }
    ],
    explanation: 'Đối chiếu hội thoại trang 92 SGK: (1) <em>flood</em> (lũ lụt); (2) <em>second floor</em> (tầng hai); (3) <em>natural disaster</em> (thiên tai); (4) <em>were having</em> (đang ăn tối); (5) <em>pulled</em> (<em>pulled up some trees</em> – bật gốc cây).'
  },
  {
    id: 'en_u9_vocab_2', exKey: 'vocabulary', exTitle: 'Từ vựng • Các loại thiên tai (Getting Started Ex 3)', sourcePages: [95],
    questionText: 'Look at pictures 1–6 in Getting Started (Ex 3) and match each picture with the correct natural disaster: <em>volcanic eruption, earthquake, landslide, storm, tornado, flood</em>.',
    visualComponent: `<div class="rounded-xl bg-slate-50 border border-slate-200 p-3">
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u9/u9_gs_1.png" alt="Disaster 1" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u9/u9_gs_1.png';" /><div class="text-xs font-extrabold text-indigo-600 mt-1">1</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u9/u9_gs_2.png" alt="Disaster 2" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u9/u9_gs_2.png';" /><div class="text-xs font-extrabold text-indigo-600 mt-1">2</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u9/u9_gs_3.png" alt="Disaster 3" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u9/u9_gs_3.png';" /><div class="text-xs font-extrabold text-indigo-600 mt-1">3</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u9/u9_gs_4.png" alt="Disaster 4" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u9/u9_gs_4.png';" /><div class="text-xs font-extrabold text-indigo-600 mt-1">4</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u9/u9_gs_5.png" alt="Disaster 5" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u9/u9_gs_5.png';" /><div class="text-xs font-extrabold text-indigo-600 mt-1">5</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u9/u9_gs_6.png" alt="Disaster 6" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u9/u9_gs_6.png';" /><div class="text-xs font-extrabold text-indigo-600 mt-1">6</div></div>
      </div>
    </div>`,
    options: [
      { text: '1. flood, 2. tornado, 3. volcanic eruption, 4. storm, 5. landslide, 6. earthquake', isCorrect: true },
      { text: '1. storm, 2. tornado, 3. volcanic eruption, 4. flood, 5. earthquake, 6. landslide', isCorrect: false },
      { text: '1. flood, 2. storm, 3. earthquake, 4. tornado, 5. landslide, 6. volcanic eruption', isCorrect: false },
      { text: '1. landslide, 2. flood, 3. volcanic eruption, 4. storm, 5. tornado, 6. earthquake', isCorrect: false }
    ],
    explanation: 'Getting Started Ex 3 trang 93 SGK: 1. <em>flood</em> (lũ lụt), 2. <em>tornado</em> (lốc xoáy), 3. <em>volcanic eruption</em> (núi lửa phun trào), 4. <em>storm</em> (bão), 5. <em>landslide</em> (sạt lở đất), 6. <em>earthquake</em> (động đất).'
  },
  {
    id: 'en_u9_vocab_3', exKey: 'vocabulary', exTitle: 'Từ vựng • Nhận biết thiên tai (Getting Started Ex 4)', sourcePages: [95],
    questionText: 'Choose the correct option to complete sentences 1–5 (Getting Started Ex 4):<br>(1) When there is a(n) <em>earthquake / volcanic eruption</em>, hot gases and liquid rock pour out from a mountain.<br>(2) Oh, the house is shaking! I think we’re having a(n) <em>earthquake / flood</em>.<br>(3) We wanted to travel to Ha Giang, but there was a <em>tornado / landslide</em>. Some big rocks and mud came down the mountains.<br>(4) Every year more than ten <em>floods / storms</em> with strong winds and rain cause damage in our country.<br>(5) A <em>tornado / storm</em> looks like a huge funnel and causes a lot of damage. Its strong winds can reach 480 km per hour.',
    options: [
      { text: '1. volcanic eruption — 2. earthquake — 3. landslide — 4. storms — 5. tornado', isCorrect: true },
      { text: '1. earthquake — 2. flood — 3. tornado — 4. floods — 5. storm', isCorrect: false },
      { text: '1. volcanic eruption — 2. earthquake — 3. tornado — 4. storms — 5. storm', isCorrect: false },
      { text: '1. landslide — 2. flood — 3. landslide — 4. floods — 5. tornado', isCorrect: false }
    ],
    explanation: '(1) Khí nóng và đá lỏng phun ra từ núi → <em>volcanic eruption</em>; (2) Nhà rung lắc → <em>earthquake</em>; (3) Đá lớn và bùn sạt xuống núi → <em>landslide</em>; (4) Gió mạnh và mưa → <em>storms</em>; (5) Phễu gió khổng lồ tới 480 km/h → <em>tornado</em>.'
  },

  // ==========================================================
  // A CLOSER LOOK 1: VOCABULARY & PRONUNCIATION (Book p. 94 / PDF p. 96)
  // ==========================================================
  {
    id: 'en_u9_vocab_4', exKey: 'vocabulary', exTitle: 'Từ vựng • Danh từ từ động từ (A Closer Look 1 Ex 1)', sourcePages: [96],
    questionText: 'In A Closer Look 1 (Ex 1), write the noun forms of the verbs: 1. <em>destroy</em>, 2. <em>erupt</em>, 3. <em>warn</em>, 4. <em>predict</em>, 5. <em>damage</em>.',
    options: [
      { text: '1. destruction, 2. eruption, 3. warning, 4. prediction, 5. damage', isCorrect: true },
      { text: '1. destroyment, 2. erupting, 3. warnment, 4. predictment, 5. damagement', isCorrect: false },
      { text: '1. destruction, 2. eruption, 3. warn, 4. predictation, 5. damaging', isCorrect: false },
      { text: '1. destroyer, 2. eruption, 3. warning, 4. prediction, 5. damager', isCorrect: false }
    ],
    explanation: 'Bảng chuyển đổi động từ → danh từ trang 94 SGK:<br>1. <em>destroy</em> → <strong>destruction</strong> (sự tàn phá); 2. <em>erupt</em> → <strong>eruption</strong> (sự phun trào); 3. <em>warn</em> → <strong>warning</strong> (lời cảnh báo); 4. <em>predict</em> → <strong>prediction</strong> (sự dự đoán); 5. <em>damage</em> → <strong>damage</strong> (thiệt hại).'
  },
  {
    id: 'en_u9_vocab_5', exKey: 'vocabulary', exTitle: 'Từ vựng • Từ chỉ thiên tai & cứu hộ (Ex 2)', sourcePages: [96],
    questionText: 'Look at pictures 1–5 in A Closer Look 1 (Ex 2) and match each picture with the correct word or phrase: <em>emergency kit, rescue worker, whistle, victim, property</em>.',
    visualComponent: `<div class="rounded-xl bg-slate-50 border border-slate-200 p-3">
      <div class="grid grid-cols-2 sm:grid-cols-5 gap-2">
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u9/u9_acl1_1.png" alt="Picture 1" class="w-full h-24 object-contain rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u9/u9_acl1_1.png';" /><div class="text-xs font-extrabold text-indigo-600 mt-1">1</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u9/u9_acl1_2.png" alt="Picture 2" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u9/u9_acl1_2.png';" /><div class="text-xs font-extrabold text-indigo-600 mt-1">2</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u9/u9_acl1_3.png" alt="Picture 3" class="w-full h-24 object-contain rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u9/u9_acl1_3.png';" /><div class="text-xs font-extrabold text-indigo-600 mt-1">3</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u9/u9_acl1_4.png" alt="Picture 4" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u9/u9_acl1_4.png';" /><div class="text-xs font-extrabold text-indigo-600 mt-1">4</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u9/u9_acl1_5.png" alt="Picture 5" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u9/u9_acl1_5.png';" /><div class="text-xs font-extrabold text-indigo-600 mt-1">5</div></div>
      </div>
    </div>`,
    options: [
      { text: '1. whistle, 2. property, 3. emergency kit, 4. victim, 5. rescue worker', isCorrect: true },
      { text: '1. emergency kit, 2. victim, 3. whistle, 4. property, 5. rescue worker', isCorrect: false },
      { text: '1. whistle, 2. emergency kit, 3. property, 4. rescue worker, 5. victim', isCorrect: false },
      { text: '1. property, 2. whistle, 3. victim, 4. emergency kit, 5. rescue worker', isCorrect: false }
    ],
    explanation: 'A Closer Look 1 Ex 2 trang 94 SGK: 1. <em>whistle</em> (cái còi), 2. <em>property</em> (tài sản, nhà cửa), 3. <em>emergency kit</em> (bộ dụng cụ khẩn cấp), 4. <em>victim</em> (nạn nhân), 5. <em>rescue worker</em> (nhân viên cứu hộ).'
  },
  {
    id: 'en_u9_vocab_6', exKey: 'vocabulary', exTitle: 'Từ vựng • Điền từ mô tả thiên tai (Ex 3)', sourcePages: [96],
    questionText: 'Fill in each blank with a word or phrase from the box (<em>warning, damage, predict, emergency kit, property</em>) (A Closer Look 1 Ex 3):<br>(1) Natural disasters can cause serious ________ to human life.<br>(2) Local authorities gave a flood ________ yesterday, so today people are moving to safer places.<br>(3) To prepare for a natural disaster, we should make a(n) ________.<br>(4) It’s hard to believe that we cannot ________ when earthquakes will happen.<br>(5) They lost all of their ________ because of the volcanic eruption.',
    options: [
      { text: '1. damage — 2. warning — 3. emergency kit — 4. predict — 5. property', isCorrect: true },
      { text: '1. warning — 2. damage — 3. predict — 4. property — 5. emergency kit', isCorrect: false },
      { text: '1. property — 2. warning — 3. emergency kit — 4. damage — 5. predict', isCorrect: false },
      { text: '1. damage — 2. predict — 3. property — 4. warning — 5. emergency kit', isCorrect: false }
    ],
    explanation: '1. <em>cause serious damage</em> (gây thiệt hại nghiêm trọng); 2. <em>flood warning</em> (cảnh báo lũ); 3. <em>make an emergency kit</em> (chuẩn bị túi khẩn cấp); 4. <em>predict when...</em> (dự đoán khi nào...); 5. <em>lost all of their property</em> (mất toàn bộ tài sản).'
  },
  {
    id: 'en_u9_phonetics_1', exKey: 'phonetics', exTitle: 'Phát âm • Trọng âm đuôi -al và -ous (Ex 4)', sourcePages: [96],
    isAudioQuiz: true,
    questionText: 'Listen to the -<em>al</em> and -<em>ous</em> words from A Closer Look 1 (Ex 4). Which syllable is stressed in <strong>musical, national, personal, practical</strong>?',
    options: [
      { text: 'The 1st syllable (e.g. ’musical, ’national, ’personal, ’practical)', raw: 'musical', isCorrect: true },
      { text: 'The 2nd syllable (e.g. mu’sical, na’tional, per’sonal)', raw: 'national', isCorrect: false },
      { text: 'The 3rd syllable (-al: musi’cal, natio’nal)', raw: 'personal', isCorrect: false },
      { text: 'Only the suffix -al carries primary stress', raw: 'practical', isCorrect: false }
    ],
    explanation: 'Các tính từ ba âm tiết kết thúc bằng <strong>-al</strong> như <em>’musical, ’national, ’personal, ’practical, ’tropical, ’natural</em> có trọng âm rơi vào âm tiết <strong>thứ nhất</strong> (trước âm tiết chứa hậu tố).'
  },
  {
    id: 'en_u9_phonetics_2', exKey: 'phonetics', exTitle: 'Phát âm • Trọng âm đuôi -ous (Ex 4)', sourcePages: [96],
    isAudioQuiz: true,
    questionText: 'Choose the word whose main stress pattern is DIFFERENT from the -<em>ous</em> words in A Closer Look 1 Ex 4 (<em>’dangerous, ’marvellous, ’humorous, ’poisonous</em>):',
    options: [
      { text: 'dis’astrous', raw: 'disastrous', isCorrect: true },
      { text: '’dangerous', raw: 'dangerous', isCorrect: false },
      { text: '’humorous', raw: 'humorous', isCorrect: false },
      { text: '’poisonous', raw: 'poisonous', isCorrect: false }
    ],
    explanation: '<em>’dangerous, ’humorous, ’poisonous, ’marvellous</em> nhấn âm tiết <strong>1</strong>; riêng <em>dis’astrous</em> /dɪˈzɑːstrəs/ nhấn âm tiết <strong>2</strong> (vì trọng âm thường rơi ngay trước đuôi <em>-ous</em> khi âm tiết áp chót mạnh).'
  },
  {
    id: 'en_u9_phonetics_3', exKey: 'phonetics', exTitle: 'Phát âm • Trọng âm câu Ex 5 (1–3)', sourcePages: [96],
    isAudioQuiz: true,
    questionText: 'Mark the stress in the underlined words in A Closer Look 1 (Ex 5.1–3): “The flood victims are collecting their <u>personal</u> property.” / “Avoid <u>dangerous</u> places…” / “There are <u>numerous</u> <u>tropical</u> storms…”',
    options: [
      { text: '’personal — ’dangerous — ’numerous — ’tropical', raw: 'personal dangerous numerous tropical', isCorrect: true },
      { text: 'per’sonal — dan’gerous — nu’merous — tro’pical', raw: 'personal', isCorrect: false },
      { text: 'perso’nal — dange’rous — nume’rous — tropi’cal', raw: 'dangerous', isCorrect: false },
      { text: '’personal — dan’gerous — nu’merous — ’tropical', raw: 'tropical', isCorrect: false }
    ],
    explanation: 'Cả 4 từ đều mang trọng âm ở âm tiết đầu tiên: <strong>’personal</strong> /ˈpɜːsənl/, <strong>’dangerous</strong> /ˈdeɪndʒərəs/, <strong>’numerous</strong> /ˈnjuːmərəs/, <strong>’tropical</strong> /ˈtrɒpɪkl/.'
  },
  {
    id: 'en_u9_phonetics_4', exKey: 'phonetics', exTitle: 'Phát âm • Trọng âm câu Ex 5 (4–5)', sourcePages: [96],
    isAudioQuiz: true,
    questionText: 'Mark the stress in the underlined words in A Closer Look 1 (Ex 5.4–5): “Some <u>natural</u> disasters, such as landslides, usually happen in <u>mountainous</u> areas.” / “She gave us <u>practical</u> tips about treating <u>poisonous</u> wastes.”',
    options: [
      { text: '’natural — ’mountainous — ’practical — ’poisonous', raw: 'natural mountainous practical poisonous', isCorrect: true },
      { text: 'na’tural — moun’tainous — prac’tical — poi’sonous', raw: 'mountainous', isCorrect: false },
      { text: '’natural — moun’tainous — ’practical — poi’sonous', raw: 'natural', isCorrect: false },
      { text: 'natu’ral — mountai’nous — practi’cal — poiso’nous', raw: 'poisonous', isCorrect: false }
    ],
    explanation: 'Tất cả các từ gạch chân trong Ex 5 (4–5) đều nhấn âm tiết thứ nhất: <strong>’natural</strong> /ˈnætʃrəl/, <strong>’mountainous</strong> /ˈmaʊntənəs/, <strong>’practical</strong> /ˈpræktɪkl/, <strong>’poisonous</strong> /ˈpɔɪzənəs/.'
  },

  // ==========================================================
  // A CLOSER LOOK 2: GRAMMAR – PAST CONTINUOUS (Book pp. 95–96 / PDF pp. 97–98)
  // ==========================================================
  {
    id: 'en_u9_grammar_1', exKey: 'grammar', exTitle: 'Ngữ pháp • Thì quá khứ tiếp diễn (Ex 1.1–3)', sourcePages: [97],
    questionText: 'Put the verbs in brackets into the <strong>past continuous</strong> (A Closer Look 2 Ex 1.1–3):<br>(1) They (help) ________ the flood victims at 10 o’clock last night.<br>(2) It (not snow) ________ when I left home this afternoon.<br>(3) While she (work) ________ in the field, the tornado came.',
    options: [
      { text: 'were helping; wasn’t snowing; was working', isCorrect: true },
      { text: 'helped; didn’t snow; worked', isCorrect: false },
      { text: 'was helping; weren’t snowing; were working', isCorrect: false },
      { text: 'are helping; isn’t snowing; is working', isCorrect: false }
    ],
    explanation: 'Công thức Quá khứ tiếp diễn: <strong>S + was/were (+ not) + V-ing</strong>.<br>(1) Chủ ngữ số nhiều <em>They</em> → <em>were helping</em>; (2) Chủ ngữ số ít <em>It</em> → <em>wasn’t snowing</em>; (3) Sau <em>while</em> + hành động đang diễn ra → <em>was working</em>.'
  },
  {
    id: 'en_u9_grammar_2', exKey: 'grammar', exTitle: 'Ngữ pháp • Thì quá khứ tiếp diễn (Ex 1.4–5)', sourcePages: [97],
    questionText: 'Put the verbs in brackets into the <strong>past continuous</strong> (A Closer Look 2 Ex 1.4–5):<br>(4) – What ________ you (do) ________ at 9 o’clock yesterday morning? – I (watch) ________ the news about a volcanic eruption.<br>(5) – ________ you (cry) ________ when I saw you two days ago? – No, I wasn’t.',
    options: [
      { text: 'were / doing — was watching; Were / crying', isCorrect: true },
      { text: 'did / do — watched; Did / cry', isCorrect: false },
      { text: 'was / doing — were watching; Was / crying', isCorrect: false },
      { text: 'are / doing — am watching; Were / cry', isCorrect: false }
    ],
    explanation: '(4) Hỏi đang làm gì tại 9 giờ sáng qua: <em>What <strong>were</strong> you <strong>doing</strong>...?</em> – <em>I <strong>was watching</strong>...</em>.<br>(5) Câu trả lời <em>No, I wasn’t</em> xác nhận câu hỏi dùng <em><strong>Were</strong> you <strong>crying</strong>...?</em>.'
  },
  {
    id: 'en_u9_grammar_3', exKey: 'grammar', exTitle: 'Ngữ pháp • Quá khứ đơn vs Quá khứ tiếp diễn (Ex 2)', sourcePages: [97],
    questionText: 'Choose the correct answer in each sentence (A Closer Look 2 Ex 2.1–3):<br>(1) We <em>donated / were donating</em> money to help the earthquake victims last month.<br>(2) – What <em>did you do / were you doing</em> when the volcano erupted? – I <em>slept / was sleeping</em> in my bed.<br>(3) While they <em>camped / were camping</em> near the river, the flood <em>was coming / came</em> suddenly.',
    options: [
      { text: '(1) donated — (2) were you doing / was sleeping — (3) were camping / came', isCorrect: true },
      { text: '(1) were donating — (2) did you do / slept — (3) camped / was coming', isCorrect: false },
      { text: '(1) donated — (2) did you do / was sleeping — (3) were camping / was coming', isCorrect: false },
      { text: '(1) were donating — (2) were you doing / slept — (3) camped / came', isCorrect: false }
    ],
    explanation: '(1) Sự việc đã kết thúc hẳn tháng trước → QKĐ <em>donated</em>.<br>(2) Hành động đang diễn ra (<em>were you doing / was sleeping</em>) khi núi lửa bất ngờ phun trào.<br>(3) Sau <em>While</em> → đang cắm trại (<em>were camping</em>), hành động bất ngờ ập đến → QKĐ (<em>came</em>).'
  },
  {
    id: 'en_u9_grammar_4', exKey: 'grammar', exTitle: 'Ngữ pháp • Quá khứ đơn vs Quá khứ tiếp diễn (Ex 2.4–5)', sourcePages: [97],
    questionText: 'Choose the correct answer (A Closer Look 2 Ex 2.4–5):<br>(4) After Tom <em>ran / was running</em> out of his house, he <em>moved / was moving</em> quickly to a safer place.<br>(5) I <em>didn’t read / wasn’t reading</em> a newspaper at 9 a.m. yesterday, but I <em>watched / was watching</em> the news about the tornado.',
    options: [
      { text: '(4) ran / moved — (5) wasn’t reading / was watching', isCorrect: true },
      { text: '(4) was running / was moving — (5) didn’t read / watched', isCorrect: false },
      { text: '(4) ran / was moving — (5) wasn’t reading / watched', isCorrect: false },
      { text: '(4) was running / moved — (5) didn’t read / was watching', isCorrect: false }
    ],
    explanation: '(4) Chuỗi hành động nối tiếp nhau trong quá khứ (chạy ra khỏi nhà rồi di chuyển nhanh đến nơi an toàn) → cả hai chia <strong>quá khứ đơn</strong> (<em>ran / moved</em>).<br>(5) Có mốc thời gian cụ thể trong quá khứ (<em>at 9 a.m. yesterday</em>) → cả hai chia <strong>quá khứ tiếp diễn</strong> (<em>wasn’t reading / was watching</em>).'
  },
  {
    id: 'en_u9_grammar_5', exKey: 'grammar', exTitle: 'Ngữ pháp • Gia đình Lan lúc động đất (Ex 3)', sourcePages: [97],
    questionText: 'Look at the picture in A Closer Look 2 (Ex 3) and describe what each person in Lan’s family was doing when the earthquake happened (use: <em>watch TV, read a book, talk on the phone, draw, drink tea</em>):',
    imageSrc: 'assets/sgk_u9/u9_acl2_family.png',
    options: [
      { text: 'Lan was talking on the phone; her brother was drawing; her parents were reading a book & drinking tea; her grandparents were watching TV.', isCorrect: true },
      { text: 'Lan was watching TV; her brother was drinking tea; her mother was drawing; her grandparents were talking on the phone.', isCorrect: false },
      { text: 'Lan was drawing; her brother was talking on the phone; her father was watching TV; her grandparents were reading a book.', isCorrect: false },
      { text: 'Everyone in Lan’s family was sleeping when the earthquake happened.', isCorrect: false }
    ],
    explanation: 'Quan sát tranh Ex 3 trang 95 SGK: Lan (áo vàng) đang gọi điện (<em>talking on the phone</em>); em trai ngồi bàn đang vẽ (<em>drawing</em>); mẹ đang đọc sách (<em>reading a book</em>); bố đang uống trà (<em>drinking tea</em>); ông bà đang xem TV (<em>watching TV</em>).'
  },
  {
    id: 'en_u9_grammar_6', exKey: 'grammar', exTitle: 'Ngữ pháp • Thử thách trí nhớ Ex 4–5', sourcePages: [98],
    questionText: 'Look at the Memory Challenge classroom picture (Ex 5) and form a correct Past Continuous question from Ex 4 (“you / have dinner / 7 o’clock yesterday evening?”):',
    imageSrc: 'assets/sgk_u9/u9_acl2_memory.png',
    options: [
      { text: 'Were you having dinner at 7 o’clock yesterday evening? | In the picture: Ann and Lan were singing; Phong and Nick were playing chess; Mai was reading a book.', isCorrect: true },
      { text: 'Did you having dinner at 7 o’clock yesterday evening? | In the picture: Ann and Lan were playing chess; Phong and Nick were singing.', isCorrect: false },
      { text: 'Were you have dinner at 7 o’clock yesterday evening? | In the picture: Mai was drawing; Phong was sleeping.', isCorrect: false },
      { text: 'Are you having dinner at 7 o’clock yesterday evening? | In the picture: Ann and Lan were reading a book.', isCorrect: false }
    ],
    explanation: 'Câu hỏi Ex 4: <em><strong>Were you having dinner</strong> at 7 o’clock yesterday evening?</em>. Trong tranh Memory Challenge Ex 5 trang 96 SGK: Ann và Lan đang hát (có nốt nhạc), Phong và Nick đang chơi cờ vua, Mai đang đọc sách.'
  },

  // ==========================================================
  // COMMUNICATION (Book pp. 96–97 / PDF pp. 98–99)
  // ==========================================================
  {
    id: 'en_u9_comm_1', exKey: 'communication', exTitle: 'Giao tiếp • Chia buồn tin xấu (Ex 1–2)', sourcePages: [98],
    questionText: 'Read the Everyday English conversation (Communication Ex 1). Which expressions does Mark use to respond to Phong’s bad news about the flood?',
    readingContext: U9_COMM_BAD_NEWS_DIALOGUE,
    options: [
      { text: '“I’m sorry to hear that.” and “That’s awful.”', isCorrect: true },
      { text: '“Congratulations!” and “Have a great time!”', isCorrect: false },
      { text: '“It’s a piece of cake.” and “You’re kidding!”', isCorrect: false },
      { text: '“I’m calling to make a complaint.” and “Hold on.”', isCorrect: false }
    ],
    explanation: 'Khi nghe tin buồn/tin xấu về thiên tai (Ex 1–2 tr. 96 SGK), ta đáp lại bằng sự cảm thông: <strong>“I’m sorry to hear that.”</strong> (Mình rất tiếc khi nghe tin đó) hoặc <strong>“That’s awful.”</strong> (Thật khủng khiếp/đáng tiếc).'
  },
  {
    id: 'en_u9_comm_2', exKey: 'communication', exTitle: 'Giao tiếp • Nhận diện thiên tai (Ex 3)', sourcePages: [98],
    questionText: 'Read the three short passages by Nam, Ann, and Tom (Communication Ex 3). Which natural disaster is each person talking about?',
    readingContext: U9_COMM_SHORT_PASSAGES,
    options: [
      { text: 'Nam: landslide — Ann: tornado — Tom: earthquake', isCorrect: true },
      { text: 'Nam: earthquake — Ann: storm — Tom: flood', isCorrect: false },
      { text: 'Nam: volcanic eruption — Ann: landslide — Tom: tornado', isCorrect: false },
      { text: 'Nam: landslide — Ann: flood — Tom: volcanic eruption', isCorrect: false }
    ],
    explanation: 'Nam: <em>rocks and mud came down the mountain</em> → <strong>landslide</strong> (sạt lở đất); Ann: <em>big funnel of wind moving towards us</em> → <strong>tornado</strong> (lốc xoáy); Tom: <em>everything began to shake ... hid under the table</em> → <strong>earthquake</strong> (động đất).'
  },
  {
    id: 'en_u9_comm_3', exKey: 'communication', exTitle: 'Kiến thức • Trắc nghiệm thiên tai (Ex 4 Q1–3)', sourcePages: [99, 103],
    questionText: 'Answer Questionnaire questions 1–3 (Communication Ex 4):<br>Q1. Which of these may cause landslides? (A. Heavy rain / B. Wind / C. Lightning)<br>Q2. Which of these activities may cause landslides? (A. Littering / B. Cutting down trees / C. Polluting the air)<br>Q3. What scale is used for measuring earthquakes? (A. Fahrenheit scale / B. Celsius scale / C. Richter scale)',
    options: [
      { text: 'Q1: A (Heavy rain) — Q2: B (Cutting down trees) — Q3: C (Richter scale)', isCorrect: true },
      { text: 'Q1: B (Wind) — Q2: A (Littering) — Q3: A (Fahrenheit scale)', isCorrect: false },
      { text: 'Q1: C (Lightning) — Q2: C (Polluting the air) — Q3: B (Celsius scale)', isCorrect: false },
      { text: 'Q1: A (Heavy rain) — Q2: C (Polluting the air) — Q3: C (Richter scale)', isCorrect: false }
    ],
    explanation: 'Theo đáp án trang 101 SGK (PDF tr. 103): Q1-A (mưa lớn gây sạt lở đất), Q2-B (chặt phá rừng làm mất độ giữ đất), Q3-C (thang độ Richter đo cường độ động đất).'
  },
  {
    id: 'en_u9_comm_4', exKey: 'communication', exTitle: 'Kiến thức • Trắc nghiệm thiên tai (Ex 4 Q4–6)', sourcePages: [99, 103],
    questionText: 'Answer Questionnaire questions 4–6 (Communication Ex 4):<br>Q4. What natural disaster can an earthquake cause? (A. A flood / B. A landslide / C. A tornado)<br>Q5. What do tornadoes form from? (A. An earthquake / B. A flood / C. A thunderstorm)<br>Q6. Where do tornadoes mostly happen? (A. In the USA / B. In the UK / C. In Viet Nam)',
    options: [
      { text: 'Q4: B (A landslide) — Q5: C (A thunderstorm) — Q6: A (In the USA)', isCorrect: true },
      { text: 'Q4: C (A tornado) — Q5: A (An earthquake) — Q6: B (In the UK)', isCorrect: false },
      { text: 'Q4: A (A flood) — Q5: B (A flood) — Q6: C (In Viet Nam)', isCorrect: false },
      { text: 'Q4: B (A landslide) — Q5: A (An earthquake) — Q6: A (In the USA)', isCorrect: false }
    ],
    explanation: 'Theo đáp án trang 101 SGK: Q4-B (động đất có thể gây ra sạt lở đất), Q5-C (lốc xoáy hình thành từ bão dông có sấm sét), Q6-A (lốc xoáy xảy ra nhiều nhất ở Mỹ).'
  },

  // ==========================================================
  // SKILLS 1: READING & SPEAKING (Book pp. 97–98 / PDF pp. 99–100)
  // ==========================================================
  {
    id: 'en_u9_reading_1', exKey: 'reading', exTitle: 'Đọc hiểu • Hai bản tin thiên tai (Ex 1 & 2)', sourcePages: [99, 100],
    questionText: 'Read the two news articles (Skills 1 Ex 1–2), match headlines (1. “30 seconds of a slight shaking in Ha Noi”, 2. “A thick layer of ash covers Tonga”), and match the highlighted words: <em>1. violently, 2. tsunami, 3. missing, 4. trembling, 5. fear</em>.',
    readingContext: U9_NEWS_ARTICLES_CONTEXT,
    options: [
      { text: 'Headlines: 1-earthquake, 2-volcanic eruption | Words: 1-d (very strongly), 2-e (very large waves in the sea), 3-a (not yet found), 4-b (slightly shaking), 5-c (bad feeling when frightened)', isCorrect: true },
      { text: 'Headlines: 1-volcanic eruption, 2-earthquake | Words: 1-b, 2-e, 3-a, 4-d, 5-c', isCorrect: false },
      { text: 'Headlines: 1-earthquake, 2-volcanic eruption | Words: 1-d, 2-a, 3-e, 4-b, 5-c', isCorrect: false },
      { text: 'Headlines: 1-landslide, 2-tornado | Words: 1-c, 2-e, 3-a, 4-b, 5-d', isCorrect: false }
    ],
    explanation: 'Skills 1 Ex 1–2 tr. 97–98 SGK: Tiêu đề 1 → <em>earthquake</em>, Tiêu đề 2 → <em>volcanic eruption</em>. Nghĩa từ vựng: <em>violently</em> (dữ dội), <em>tsunami</em> (sóng thần), <em>missing</em> (mất tích), <em>trembling</em> (rung chuyển), <em>fear</em> (nỗi sợ hãi).'
  },
  {
    id: 'en_u9_reading_2', exKey: 'reading', exTitle: 'Đọc hiểu • Chi tiết bản tin Tonga (Ex 3.1–3)', sourcePages: [100],
    questionText: 'Read the first news article again and answer questions 1–3 (Skills 1 Ex 3):<br>(1) Where and when did the eruption happen?<br>(2) What did the eruption cause?<br>(3) What were the other effects of the eruption?',
    readingContext: U9_NEWS_ARTICLES_CONTEXT,
    options: [
      { text: '(1) In Tonga (South Pacific) last Saturday. | (2) It caused a tsunami. | (3) It flooded properties, destroyed hundreds of homes, and left over 20 people missing.', isCorrect: true },
      { text: '(1) In New Zealand yesterday. | (2) It caused an earthquake. | (3) Luckily, there was no damage.', isCorrect: false },
      { text: '(1) In Ha Noi last night. | (2) It caused a slight shaking. | (3) It damaged trees in the yard.', isCorrect: false },
      { text: '(1) In Tonga last month. | (2) It caused a storm. | (3) Two ships sank in the sea.', isCorrect: false }
    ],
    explanation: 'Bản tin 1 nêu: (1) Ở Tonga (Nam Thái Bình Dương) vào thứ Bảy tuần trước; (2) Gây ra sóng thần (<em>tsunami</em>); (3) Làm ngập tài sản ở thủ đô, phá hủy hàng trăm ngôi nhà và hơn 20 người mất tích.'
  },
  {
    id: 'en_u9_reading_3', exKey: 'reading', exTitle: 'Đọc hiểu • Chi tiết bản tin Hà Nội (Ex 3.4–5)', sourcePages: [100],
    questionText: 'Read the second news article again and answer questions 4–5 (Skills 1 Ex 3):<br>(4) How long did the buildings shake?<br>(5) What caused the shaking?',
    readingContext: U9_NEWS_ARTICLES_CONTEXT,
    options: [
      { text: '(4) For about 30 seconds. — (5) A strong earthquake in China caused it.', isCorrect: true },
      { text: '(4) For 30 minutes. — (5) A volcanic eruption in Tonga caused it.', isCorrect: false },
      { text: '(4) For two hours. — (5) A violent tornado caused it.', isCorrect: false },
      { text: '(4) For 10 seconds. — (5) Heavy rain caused a landslide.', isCorrect: false }
    ],
    explanation: 'Bản tin 2 nêu: <em>“felt a slight shaking for about 30 seconds last night”</em> và <em>“According to scientists, a strong earthquake in China caused this shaking.”</em>'
  },
  {
    id: 'en_u9_comm_5', exKey: 'communication', exTitle: 'Nói • Tin tức lũ lụt Phú Yên (Skills 1 Ex 4–5)', sourcePages: [100],
    questionText: 'Look at the flood photo and match the Speaking questions (1–5) with the answers (a–e) about the natural disaster in Phu Yen (Skills 1 Ex 4):<br>1. What kind of natural disaster was it? | 2. When and where did it happen? | 3. What caused it? | 4. What were its effects? | 5. How did people help the victims?',
    imageSrc: 'assets/sgk_u9/u9_s1_flood.png',
    options: [
      { text: '1-c (serious flood), 2-e (Phu Yen last week), 3-a (five days of heavy rain), 4-b (houses flooded, 2 died, 5 missing), 5-d (rescue workers & volunteers helped)', isCorrect: true },
      { text: '1-a, 2-e, 3-c, 4-b, 5-d', isCorrect: false },
      { text: '1-c, 2-b, 3-a, 4-e, 5-d', isCorrect: false },
      { text: '1-c, 2-e, 3-d, 4-b, 5-a', isCorrect: false }
    ],
    explanation: 'Skills 1 Speaking Ex 4 tr. 98 SGK: 1-c, 2-e, 3-a, 4-b, 5-d. Từ bảng hỏi đáp này, học sinh tường thuật bản tin ngắn (Ex 5).'
  },

  // ==========================================================
  // SKILLS 2 & LOOKING BACK & PROJECT (Book pp. 99–101 / PDF pp. 101–103)
  // ==========================================================
  {
    id: 'en_u9_vocab_7', exKey: 'vocabulary', exTitle: 'Từ vựng • Bộ dụng cụ khẩn cấp (Skills 2 Ex 1)', sourcePages: [101],
    questionText: 'Look at the emergency kit picture in Skills 2 (Ex 1). Which items are shown, and when do we need them?',
    imageSrc: 'assets/sgk_u9/u9_s2_kit.png',
    options: [
      { text: 'Flashlight, mask, lantern, whistle, matches, medicine/first-aid kit, bottled water, radio, plasters, candle, pocket knife, batteries, blanket — needed during a natural disaster.', isCorrect: true },
      { text: 'Laptop, webcam, smartphone, sunglasses, and football — needed for online shopping.', isCorrect: false },
      { text: 'Cookbook, piano, surfboard, and passport — needed for a summer holiday.', isCorrect: false },
      { text: 'Only food and television — needed after school every Friday.', isCorrect: false }
    ],
    explanation: 'Skills 2 Ex 1 tr. 99 SGK minh họa một bộ <em>emergency kit</em> đầy đủ (đèn pin, khẩu trang, còi, diêm, thuốc/sơ cứu, nước đóng chai, đài radio chạy pin, băng cá nhân, nến, dao đa năng, pin dự phòng, chăn) để sử dụng trước và trong khi xảy ra thiên tai.'
  },
  {
    id: 'en_u9_writing_1', exKey: 'writing', exTitle: 'Viết • Hướng dẫn ứng phó lũ lụt (Skills 2 Ex 4–5)', sourcePages: [101],
    questionText: 'Plan your 80–100 word instructions about things to do <strong>before, during, and after a flood</strong> (Skills 2 Ex 4–5).',
    type: 'keypoint_checklist', totalPoints: 3,
    keypoints: [
      { pointNum: 1, title: 'Before a Flood', template: 'Write preparation steps: {before}.', slots: [{ id: 'before', expected: 'Prepare an emergency kit, strengthen the house, and listen to warnings from local authorities.', options: ['Prepare an emergency kit, strengthen the house, and listen to warnings from local authorities.', 'Go swimming in the flooded river with friends.', 'Buy expensive video games online.'] }] },
      { pointNum: 2, title: 'During a Flood', template: 'Give safety instructions during the flood: {during}.', slots: [{ id: 'during', expected: 'Stay inside a safe and high place, turn off electricity, and keep away from dangerous areas.', options: ['Stay inside a safe and high place, turn off electricity, and keep away from dangerous areas.', 'Stand near tall glass windows during strong winds.', 'Walk outside to watch lightning.'] }] },
      { pointNum: 3, title: 'After a Flood', template: 'List recovery steps after the flood: {after}.', slots: [{ id: 'after', expected: 'Avoid moving water, wait for official safety news before returning home, and check for damage.', options: ['Avoid moving water, wait for official safety news before returning home, and check for damage.', 'Drink dirty flood water immediately.', 'Ignore rescue workers’ instructions.'] }] }
    ],
    fullSolution: '<strong>Bài hướng dẫn mẫu tham khảo (89 từ):</strong><br><em>Here are the things you should do before, during, and after a flood.<br>Before:<br>– Prepare an emergency kit with food, water, medicine, and a flashlight.<br>– Follow weather warnings from local authorities.<br>During:<br>– Stay inside a safe and high place and never play in flood water.<br>– Turn off electricity and gas to prevent accidents.<br>After:<br>– Avoid moving water and fallen power lines outside.<br>– Listen to local news and only return home when authorities say it is safe.</em>'
  },
  {
    id: 'en_u9_vocab_8', exKey: 'vocabulary', exTitle: 'Từ vựng • Ôn tập thiên tai (Looking Back Ex 1)', sourcePages: [102],
    questionText: 'Look at the five photos in Looking Back (Ex 1) and match each clue (1–5) with the correct natural disaster:',
    visualComponent: `<div class="rounded-xl bg-slate-50 border border-slate-200 p-3">
      <div class="grid grid-cols-2 sm:grid-cols-5 gap-2">
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u9/u9_lb_1.png" alt="1. a lot of water" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u9/u9_lb_1.png';" /><div class="text-[11px] font-bold text-slate-700 mt-1">1. a lot of water</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u9/u9_lb_2.png" alt="2. heavy rain & winds" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u9/u9_lb_2.png';" /><div class="text-[11px] font-bold text-slate-700 mt-1">2. heavy rain &amp; winds</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u9/u9_lb_3.png" alt="3. earth trembling" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u9/u9_lb_3.png';" /><div class="text-[11px] font-bold text-slate-700 mt-1">3. earth trembling</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u9/u9_lb_4.png" alt="4. ash and gas" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u9/u9_lb_4.png';" /><div class="text-[11px] font-bold text-slate-700 mt-1">4. ash and gas</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u9/u9_lb_5.png" alt="5. rocks and mud" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u9/u9_lb_5.png';" /><div class="text-[11px] font-bold text-slate-700 mt-1">5. rocks &amp; mud</div></div>
      </div>
    </div>`,
    options: [
      { text: '1. flood, 2. storm, 3. earthquake, 4. volcanic eruption, 5. landslide', isCorrect: true },
      { text: '1. storm, 2. flood, 3. landslide, 4. volcanic eruption, 5. earthquake', isCorrect: false },
      { text: '1. flood, 2. tornado, 3. earthquake, 4. storm, 5. landslide', isCorrect: false },
      { text: '1. earthquake, 2. storm, 3. flood, 4. volcanic eruption, 5. tornado', isCorrect: false }
    ],
    explanation: 'Looking Back Ex 1 tr. 100 SGK: 1. nhiều nước ngập → <em>flood</em>; 2. mưa to gió lớn → <em>storm</em>; 3. mặt đất rung chuyển → <em>earthquake</em>; 4. tro bụi và khí → <em>volcanic eruption</em>; 5. đất đá trượt xuống đồi núi → <em>landslide</em>.'
  },
  {
    id: 'en_u9_vocab_9', exKey: 'vocabulary', exTitle: 'Từ vựng • Từ loại (Looking Back Ex 2)', sourcePages: [102],
    questionText: 'Fill in each blank with the correct form of the word in brackets (Looking Back Ex 2):<br>(1) The tsunami brought ________ to cities and towns near the sea. (<em>destroy</em>)<br>(2) The government has developed some systems to help make ________ about natural disasters. (<em>predict</em>)<br>(3) We are donating money and food to help the ________ of the landslide. (<em>victim</em>)<br>(4) The local authorities ________ the villagers about a landslide yesterday. (<em>warning</em>)<br>(5) Rescue ________ are trying hard to save people in the flooded area. (<em>work</em>)',
    options: [
      { text: '1. destruction — 2. predictions — 3. victims — 4. warned — 5. workers', isCorrect: true },
      { text: '1. destroy — 2. predicting — 3. victim — 4. warning — 5. work', isCorrect: false },
      { text: '1. destructive — 2. predict — 3. victims — 4. warns — 5. workings', isCorrect: false },
      { text: '1. destruction — 2. prediction — 3. victim — 4. warned — 5. work', isCorrect: false }
    ],
    explanation: '1. sau <em>brought</em> cần danh từ → <em>destruction</em>; 2. sau <em>make</em> cần danh từ số nhiều → <em>predictions</em>; 3. các nạn nhân → <em>victims</em>; 4. động từ quá khứ đơn (có <em>yesterday</em>) → <em>warned</em>; 5. <em>Rescue workers</em> (nhân viên cứu hộ).'
  },
  {
    id: 'en_u9_grammar_7', exKey: 'grammar', exTitle: 'Ngữ pháp • Quá khứ đơn vs Quá khứ tiếp diễn (Looking Back Ex 3)', sourcePages: [102],
    questionText: 'Put the verbs into the correct tense: <strong>past simple</strong> or <strong>past continuous</strong> (Looking Back Ex 3):<br>(1) What ________ you (do) ________ at 8 o’clock yesterday morning?<br>(2) Last year, earthquakes (destroy) ________ a lot of houses in Japan.<br>(3) He (water) ________ the flowers in his garden when the tornado (come) ________.<br>(4) While they (call) ________ for help, the rescue workers (appear) ________.<br>(5) ________ you (listen) ________ to music at 9 o’clock yesterday evening?',
    options: [
      { text: '1. were / doing — 2. destroyed — 3. was watering / came — 4. were calling / appeared — 5. Were / listening', isCorrect: true },
      { text: '1. did / do — 2. were destroying — 3. watered / was coming — 4. called / appeared — 5. Did / listen', isCorrect: false },
      { text: '1. were / doing — 2. destroyed — 3. watered / came — 4. were calling / were appearing — 5. Were / listen', isCorrect: false },
      { text: '1. was / doing — 2. destroy — 3. was watering / was coming — 4. called / appeared — 5. Was / listening', isCorrect: false }
    ],
    explanation: 'Looking Back Ex 3 tr. 100 SGK: (1) & (5) có giờ cụ thể trong quá khứ → QKTD (<em>were you doing / Were you listening</em>); (2) <em>Last year</em> → QKĐ (<em>destroyed</em>); (3) & (4) hành động đang xảy ra (<em>was watering / were calling</em>) thì hành động khác xen vào (<em>came / appeared</em>).'
  },
  {
    id: 'en_u9_writing_2', exKey: 'writing', exTitle: 'Viết • Dự án Poster Thiên tai (Project)', sourcePages: [103],
    questionText: 'Plan a poster & group presentation about a natural disaster (Unit 9 Project “What do we know about it?”, e.g. <em>Tornadoes</em> on p. 101).',
    imageSrc: 'assets/sgk_u9/u9_proj_tornado.png',
    type: 'keypoint_checklist', totalPoints: 3,
    keypoints: [
      { pointNum: 1, title: 'Causes, Time & Place', template: 'Explain what causes it and where/when it happens: {origin}.', slots: [{ id: 'origin', expected: 'How the disaster forms (e.g. from strong thunderstorms) and where/when it usually occurs', options: ['How the disaster forms (e.g. from strong thunderstorms) and where/when it usually occurs', 'What people wear at Bac Ha Fair', 'How many shops a mall has'] }] },
      { pointNum: 2, title: 'Effects & Damage', template: 'Describe the main impacts: {effects}.', slots: [{ id: 'effects', expected: 'Its destructive effects on houses, trees, vehicles, and human safety', options: ['Its destructive effects on houses, trees, vehicles, and human safety', 'Why emojis help online chatting', 'Where to buy home-grown vegetables'] }] },
      { pointNum: 3, title: 'Safety Instructions', template: 'List before/during/after safety rules: {safety}.', slots: [{ id: 'safety', expected: 'Clear advice on what people should do before, during, and after it happens (e.g. stay in a basement)', options: ['Clear advice on what people should do before, during, and after it happens (e.g. stay in a basement)', 'How to use possessive pronouns after of', 'When the chocolate factory tour starts'] }] }
    ],
    fullSolution: 'Theo Project trang 101 SGK (minh họa poster Tornadoes), bài poster nghiên cứu một thiên tai cần đủ 4 nội dung: (1) <em>What causes it?</em>; (2) <em>Where and when does it usually happen?</em>; (3) <em>What effects can it have?</em>; (4) <em>What should people do before, during, and after it happens?</em>'
  }
];
