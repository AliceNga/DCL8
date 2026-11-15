/**
 * Tiếng Anh 8 Global Success – Unit 10: Communication in the Future
 * Nội dung ôn SGK, đối chiếu trực tiếp từng trang sách học sinh:
 * PDF trang 106–115 (tương ứng trang in trong sách 104–113).
 * Đầy đủ hình ảnh và đoạn văn cho tất cả các bài có ảnh / đoạn đọc trong SGK.
 */

const U10_GETTING_STARTED_DIALOGUE = `<div class="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm leading-relaxed space-y-1.5">
  <div class="font-extrabold text-indigo-700 text-xs uppercase tracking-wider mb-1">Getting Started (Ex 1) • Dialogue: At the technology club</div>
  <div><strong>Trang:</strong> Mark, we’re having a video conference with Tech Savvy next Thursday, but …</div>
  <div><strong>Mark:</strong> Hold on. Is that the technology club at the Japanese school?</div>
  <div><strong>Trang:</strong> Exactly. But I’m a bit worried. I’ve never had a video conference call.</div>
  <div><strong>Mark:</strong> <mark class="bg-amber-200 px-1 rounded font-semibold">You’re kidding!</mark> Who doesn’t know how to make a video call? Alright, let’s do a practice call now.</div>
  <div><strong>Trang:</strong> Hmm, what do I need to do first?</div>
  <div><strong>Mark:</strong> It’s <mark class="bg-amber-200 px-1 rounded font-semibold">a piece of cake</mark>, Trang. Now, you sit in front of the computer. I’ll connect with you via one of my tablets and …</div>
  <div><strong>Trang:</strong> Sorry, but how can I adjust this webcam? It’s focusing on my forehead.</div>
  <div><strong>Mark:</strong> Use this button to move it up or down, and this to <mark class="bg-amber-200 px-1 rounded font-semibold">zoom in</mark> or out.</div>
  <div><strong>Trang:</strong> Thanks. And can you see me clearly on your tablet?</div>
  <div><strong>Mark:</strong> Yes, of course. We have a <mark class="bg-amber-200 px-1 rounded font-semibold">high-speed</mark> Internet connection here.</div>
  <div><strong>Trang:</strong> I hope the conference goes smoothly.</div>
  <div><strong>Mark:</strong> I’m sure it will. We should hold more video conferences like this in the future.</div>
  <div><strong>Trang:</strong> <mark class="bg-amber-200 px-1 rounded font-semibold">That’s exactly how I feel.</mark></div>
</div>`;

const U10_COMM_INTERRUPTING_DIALOGUES = `<div class="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm leading-relaxed space-y-2.5">
  <div class="font-extrabold text-indigo-700 text-xs uppercase tracking-wider">Communication (Ex 1) • Everyday English: Interrupting politely</div>
  <div class="p-2.5 rounded-lg bg-white border border-sky-200 space-y-1">
    <div><strong>(1) Mark:</strong> Now, about the video conference … Everyone must be here at 9:30 a.m., and …</div>
    <div><strong>Trang:</strong> <mark class="bg-amber-200 px-1 rounded font-semibold">Sorry for interrupting, but</mark> I think we should meet at 9:00 a.m. We need to test the devices.</div>
  </div>
  <div class="p-2.5 rounded-lg bg-white border border-amber-200 space-y-1">
    <div><strong>(2) Nick:</strong> This webcam is easy to handle. You click these buttons to move it up or down and these to …</div>
    <div><strong>Lan:</strong> <mark class="bg-amber-200 px-1 rounded font-semibold">Hold on.</mark> Can you repeat that, please?</div>
  </div>
</div>`;

const U10_MARK_EMOJIS_CONTEXT = `<div class="rounded-xl bg-emerald-50/70 border border-emerald-200 p-4 text-sm leading-relaxed space-y-1.5">
  <div class="font-extrabold text-emerald-900 text-xs uppercase tracking-wider">Communication (Ex 3) • The future of language</div>
  <p><strong>Mark:</strong> In 20 years, people of all ages will be using emojis even more than now. Emojis help people communicate their emotions effectively regardless of the language they speak. For example, a smiley face expresses the same meaning everywhere. An emoji can replace words to a certain extent. One day, we might receive an email that contains only emojis!</p>
</div>`;

const U10_TELEPATHY_READING_CONTEXT = `<div class="rounded-xl bg-cyan-50/70 border border-cyan-200 p-4 text-sm leading-relaxed space-y-1.5">
  <div class="font-extrabold text-cyan-900 text-xs uppercase tracking-wider mb-1">Skills 1 Reading (Ex 2–3) • TELEPATHY</div>
  <div><strong>MC:</strong> Hi everyone. Today, I’ll ask some members of the Technology Club to predict how people will communicate in the future. Let’s meet Minh and Tom.</div>
  <div><strong>Minh &amp; Tom:</strong> Hi everyone.</div>
  <div><strong>MC:</strong> Minh and Tom, how do you and your friends keep in contact?</div>
  <div><strong>Minh:</strong> Well, we mostly text each other. We also send voice messages.</div>
  <div><strong>Tom:</strong> I often see my friends in person, but sometimes we call via the Internet.</div>
  <div><strong>MC:</strong> Do you think these ways of communication will still be popular in 50 years?</div>
  <div><strong>Tom:</strong> Not really. We’ll use more advanced ways, like telepathy. We’ll pass our thoughts to another person without talking and …</div>
  <div><strong>MC:</strong> Hold on. I think only a very few people may have this ability.</div>
  <div><strong>Minh:</strong> Yes, but in the future, everyone will be able to use telepathy. We’ll wear a tiny device to catch our thoughts and send them to other people.</div>
  <div><strong>MC:</strong> Cool! But will there be any problems with telepathy?</div>
  <div><strong>Tom:</strong> Hmm, telepathy devices can “read” one’s mind, so bad people might take advantage of it to control someone else.</div>
  <div><strong>MC:</strong> Besides that, some people will be too lazy to even talk anymore.</div>
</div>`;

window.ENGLISH_UNIT10_SGK_DATABASE = [
  // ==========================================================
  // GETTING STARTED (Book pp. 104–105 / PDF pp. 106–107)
  // ==========================================================
  {
    id: 'en_u10_vocab_1', exKey: 'vocabulary', exTitle: 'Từ vựng • Công nghệ giao tiếp (Ex 2)', sourcePages: [106, 107],
    questionText: 'Read the Getting Started conversation and choose the correct answer A, B, or C (Ex 2):<br>(1) What are Trang and Mark doing?<br>(2) What device does Trang need help with?<br>(3) Mark says that they should ________ in the future.',
    readingContext: U10_GETTING_STARTED_DIALOGUE,
    options: [
      { text: '1. A (Practising a video call) — 2. C (The webcam) — 3. A (have more video conferences)', isCorrect: true },
      { text: '1. B (Making a call with Tech Savvy) — 2. A (The tablet) — 3. B (do more practice calls)', isCorrect: false },
      { text: '1. C (Learning how to use a tablet) — 2. B (The computer) — 3. C (have a high-speed Internet connection)', isCorrect: false },
      { text: '1. A (Practising a video call) — 2. B (The computer) — 3. B (do more practice calls)', isCorrect: false }
    ],
    explanation: 'Đối chiếu hội thoại trang 104 SGK: (1) Họ đang tập gọi thử (<em>Practising a video call</em>); (2) Trang hỏi <em>how can I adjust this webcam</em>; (3) Mark nói <em>We should hold more video conferences like this in the future</em>.'
  },
  {
    id: 'en_u10_vocab_2', exKey: 'vocabulary', exTitle: 'Từ vựng • Thiết bị & Kết nối (Ex 3)', sourcePages: [107],
    questionText: 'Match the words and phrases (1–5) with their pictures (a–e) in Getting Started (Ex 3): 1. <em>tablet</em>, 2. <em>webcam</em>, 3. <em>zoom in</em>, 4. <em>video conference</em>, 5. <em>Internet connection</em>.',
    visualComponent: `<div class="rounded-xl bg-slate-50 border border-slate-200 p-3">
      <div class="grid grid-cols-2 sm:grid-cols-5 gap-2">
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u10/u10_gs_a.png" alt="Picture a" class="w-full h-20 object-contain rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u10/u10_gs_a.png';" /><div class="text-xs font-extrabold text-sky-600 mt-1">a</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u10/u10_gs_b.png" alt="Picture b" class="w-full h-20 object-contain rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u10/u10_gs_b.png';" /><div class="text-xs font-extrabold text-sky-600 mt-1">b</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u10/u10_gs_c.png" alt="Picture c" class="w-full h-20 object-contain rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u10/u10_gs_c.png';" /><div class="text-xs font-extrabold text-sky-600 mt-1">c</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u10/u10_gs_d.png" alt="Picture d" class="w-full h-20 object-contain rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u10/u10_gs_d.png';" /><div class="text-xs font-extrabold text-sky-600 mt-1">d</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u10/u10_gs_e.png" alt="Picture e" class="w-full h-20 object-contain rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u10/u10_gs_e.png';" /><div class="text-xs font-extrabold text-sky-600 mt-1">e</div></div>
      </div>
    </div>`,
    options: [
      { text: '1-d (tablet), 2-a (webcam), 3-b (zoom in), 4-e (video conference), 5-c (Internet connection)', isCorrect: true },
      { text: '1-a, 2-d, 3-b, 4-e, 5-c', isCorrect: false },
      { text: '1-d, 2-a, 3-c, 4-e, 5-b', isCorrect: false },
      { text: '1-e, 2-b, 3-a, 4-d, 5-c', isCorrect: false }
    ],
    explanation: 'Getting Started Ex 3 tr. 105 SGK: 1-d (máy tính bảng), 2-a (webcam), 3-b (phóng to <em>zoom in</em>), 4-e (hội nghị truyền hình), 5-c (biểu tượng Wi-Fi kết nối Internet).'
  },
  {
    id: 'en_u10_vocab_3', exKey: 'vocabulary', exTitle: 'Từ vựng • Thành ngữ giao tiếp (Ex 4)', sourcePages: [107],
    questionText: 'Choose the words/phrases CLOSEST in meaning to the underlined parts (Getting Started Ex 4):<br>(1) Our English exam was <u>a piece of cake</u>. (A. easy / B. difficult)<br>(2) You’re <u>kidding</u>! I can’t believe Ms Mai and you are sisters. (A. serious / B. joking)<br>(3) Can you <u>zoom in on</u> it? (A. make it bigger / B. make it smaller)<br>(4) We need a <u>high-speed</u> Internet connection. (A. fast / B. slow)<br>(5) <u>That’s exactly how I feel</u>. (A. I don’t think so / B. You are absolutely right)',
    options: [
      { text: '1-A (easy), 2-B (joking), 3-A (make it bigger), 4-A (fast), 5-B (You are absolutely right)', isCorrect: true },
      { text: '1-B, 2-A, 3-B, 4-A, 5-A', isCorrect: false },
      { text: '1-A, 2-B, 3-B, 4-B, 5-B', isCorrect: false },
      { text: '1-A, 2-A, 3-A, 4-B, 5-A', isCorrect: false }
    ],
    explanation: '1. <em>a piece of cake</em> = dễ ợt (<em>easy</em>); 2. <em>kidding</em> = đùa thôi (<em>joking</em>); 3. <em>zoom in on</em> = phóng to lên (<em>make it bigger</em>); 4. <em>high-speed</em> = tốc độ cao (<em>fast</em>); 5. <em>That’s exactly how I feel</em> = đồng tình hoàn toàn (<em>You are absolutely right</em>).'
  },
  {
    id: 'en_u10_vocab_4', exKey: 'vocabulary', exTitle: 'Từ vựng • Lịch sử công nghệ giao tiếp (Ex 5)', sourcePages: [107],
    questionText: 'Look at the diagram of the history of communication technology in Getting Started (Ex 5) and complete blanks (1)–(4) from the box: <em>carrier pigeon, telephone, mobile phone, social network</em>.',
    imageSrc: 'assets/sgk_u10/u10_gs_timeline.png',
    options: [
      { text: '(1) 5th century: carrier pigeon — (2) 19th century: telephone — (3) 1973: First mobile phone — (4) 1997: First social network', isCorrect: true },
      { text: '(1) telephone — (2) carrier pigeon — (3) social network — (4) mobile phone', isCorrect: false },
      { text: '(1) carrier pigeon — (2) mobile phone — (3) telephone — (4) social network', isCorrect: false },
      { text: '(1) social network — (2) telephone — (3) carrier pigeon — (4) mobile phone', isCorrect: false }
    ],
    explanation: 'Biểu đồ Ex 5 tr. 105 SGK: Thế kỷ V: bồ câu đưa thư (<em>carrier pigeon</em>) → Thế kỷ XV: báo in → Thế kỷ XIX: điện thoại bàn (<em>telephone</em>) → 1973: điện thoại di động đầu tiên (<em>mobile phone</em>) → 1997: mạng xã hội đầu tiên (<em>social network</em>).'
  },

  // ==========================================================
  // A CLOSER LOOK 1: VOCABULARY & PRONUNCIATION (Book pp. 106–107 / PDF pp. 108–109)
  // ==========================================================
  {
    id: 'en_u10_vocab_5', exKey: 'vocabulary', exTitle: 'Từ vựng • Hình thức giao tiếp hiện đại (ACL1 Ex 1)', sourcePages: [108],
    questionText: 'Look at pictures 1–6 in A Closer Look 1 (Ex 1) and match each with the correct word or phrase: <em>voice message, social network, group call, smartphone, emojis, holography</em>.',
    visualComponent: `<div class="rounded-xl bg-slate-50 border border-slate-200 p-3">
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u10/u10_acl1_1.png" alt="Picture 1" class="w-full h-24 object-contain rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u10/u10_acl1_1.png';" /><div class="text-xs font-extrabold text-indigo-600 mt-1">1</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u10/u10_acl1_2.png" alt="Picture 2" class="w-full h-24 object-contain rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u10/u10_acl1_2.png';" /><div class="text-xs font-extrabold text-indigo-600 mt-1">2</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u10/u10_acl1_3.png" alt="Picture 3" class="w-full h-24 object-contain rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u10/u10_acl1_3.png';" /><div class="text-xs font-extrabold text-indigo-600 mt-1">3</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u10/u10_acl1_4.png" alt="Picture 4" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u10/u10_acl1_4.png';" /><div class="text-xs font-extrabold text-indigo-600 mt-1">4</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u10/u10_acl1_5.png" alt="Picture 5" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u10/u10_acl1_5.png';" /><div class="text-xs font-extrabold text-indigo-600 mt-1">5</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u10/u10_acl1_6.png" alt="Picture 6" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u10/u10_acl1_6.png';" /><div class="text-xs font-extrabold text-indigo-600 mt-1">6</div></div>
      </div>
    </div>`,
    options: [
      { text: '1. smartphone, 2. emojis, 3. voice message, 4. holography, 5. social network, 6. group call', isCorrect: true },
      { text: '1. emojis, 2. smartphone, 3. group call, 4. voice message, 5. holography, 6. social network', isCorrect: false },
      { text: '1. smartphone, 2. emojis, 3. social network, 4. holography, 5. voice message, 6. group call', isCorrect: false },
      { text: '1. voice message, 2. emojis, 3. smartphone, 4. group call, 5. social network, 6. holography', isCorrect: false }
    ],
    explanation: 'A Closer Look 1 Ex 1 tr. 106 SGK: 1. <em>smartphone</em> (điện thoại thông minh), 2. <em>emojis</em> (biểu tượng cảm xúc), 3. <em>voice message</em> (tin nhắn thoại), 4. <em>holography</em> (ảnh ba chiều 3D), 5. <em>social network</em> (mạng xã hội), 6. <em>group call</em> (cuộc gọi nhóm).'
  },
  {
    id: 'en_u10_vocab_6', exKey: 'vocabulary', exTitle: 'Từ vựng • Giao tiếp tương lai (ACL1 Ex 2)', sourcePages: [108],
    questionText: 'Choose the correct answer A, B, or C (A Closer Look 1 Ex 2.1–5):<br>(1) Many people add ________ to their text messages to express their feelings.<br>(2) I send ________ messages when I don’t feel like typing.<br>(3) Many teenagers like to meet on social ________ rather than face to face.<br>(4) In a ________, people in different places can join the conversation.<br>(5) By using ________, you can attend a meeting with your 3D image instead of being there in person.',
    options: [
      { text: '1. A (emojis) — 2. C (voice) — 3. B (networks) — 4. B (group call) — 5. A (holography)', isCorrect: true },
      { text: '1. B (words) — 2. B (text) — 3. A (television) — 4. A (voice message) — 5. B (voice messages)', isCorrect: false },
      { text: '1. A (emojis) — 2. A (group) — 3. B (networks) — 4. C (system of emojis) — 5. A (holography)', isCorrect: false },
      { text: '1. C (letters) — 2. C (voice) — 3. C (projects) — 4. B (group call) — 5. C (social networks)', isCorrect: false }
    ],
    explanation: '1. <em>emojis</em> (biểu đạt cảm xúc); 2. <em>voice messages</em> (khi không muốn gõ chữ); 3. <em>social networks</em> (mạng xã hội); 4. <em>group call</em> (cuộc gọi nhóm nhiều nơi); 5. <em>holography</em> (dự họp bằng hình ảnh 3D).'
  },
  {
    id: 'en_u10_vocab_7', exKey: 'vocabulary', exTitle: 'Từ vựng • Điền từ công nghệ (ACL1 Ex 3)', sourcePages: [108],
    questionText: 'Complete the sentences with words from the box (<em>translation, real, language, instantly, private</em>) (A Closer Look 1 Ex 3):<br>(1) Do you often send ________ messages to your friends?<br>(2) Can learning English help you overcome the ________ barrier when living abroad?<br>(3) Telephone helps you communicate in ________ time.<br>(4) Do you think translators will lose their jobs when ________ machines become popular?<br>(5) Many people reply to messages ________, but others take a long time to respond.',
    options: [
      { text: '1. private — 2. language — 3. real — 4. translation — 5. instantly', isCorrect: true },
      { text: '1. real — 2. translation — 3. private — 4. language — 5. instantly', isCorrect: false },
      { text: '1. private — 2. language — 3. instantly — 4. translation — 5. real', isCorrect: false },
      { text: '1. translation — 2. private — 3. real — 4. language — 5. instantly', isCorrect: false }
    ],
    explanation: '1. <em>private messages</em> (tin nhắn riêng tư); 2. <em>language barrier</em> (rào cản ngôn ngữ); 3. <em>in real time</em> (theo thời gian thực); 4. <em>translation machines</em> (máy dịch tự động); 5. <em>instantly</em> (ngay lập tức).'
  },
  {
    id: 'en_u10_phonetics_1', exKey: 'phonetics', exTitle: 'Phát âm • Trọng âm đuôi -ese và -ee (Ex 4)', sourcePages: [108],
    isAudioQuiz: true,
    questionText: 'According to the <em>Remember!</em> box in A Closer Look 1 (Ex 4), where does the main stress fall on words ending in <strong>-ese</strong> or <strong>-ee</strong> (e.g. <em>Vietnamese, guarantee</em>)?',
    options: [
      { text: 'On the final syllable (e.g. Vietna’mese, guaran’tee)', raw: 'Vietnamese', isCorrect: true },
      { text: 'On the first syllable (e.g. ’Vietnamese, ’guarantee)', raw: 'guarantee', isCorrect: false },
      { text: 'On the second-to-last syllable (e.g. Viet’namese)', raw: 'Japanese', isCorrect: false },
      { text: 'Stress never falls on suffixes -ese and -ee', raw: 'agree', isCorrect: false }
    ],
    explanation: 'Theo quy tắc trang 106 SGK: <strong>Từ tận cùng bằng -ese hoặc -ee thường có trọng âm rơi vào âm tiết cuối cùng</strong> (chính âm tiết chứa -ese / -ee), ví dụ: <em>Vietna’mese, Japa’nese, guaran’tee, a’gree, intervie’wee</em>.'
  },
  {
    id: 'en_u10_phonetics_2', exKey: 'phonetics', exTitle: 'Phát âm • Trọng âm đuôi -ese và -ee (Ex 4–5)', sourcePages: [108, 109],
    isAudioQuiz: true,
    questionText: 'Choose the word whose primary stress falls on a DIFFERENT syllable from the -<em>ese</em> / -<em>ee</em> words in Ex 4–5:',
    options: [
      { text: '’coffee (exception)', raw: 'coffee', isCorrect: true },
      { text: 'Taiwa’nese', raw: 'Taiwanese', isCorrect: false },
      { text: 'awar’dee', raw: 'awardee', isCorrect: false },
      { text: 'absen’tees', raw: 'absentees', isCorrect: false }
    ],
    explanation: '<em>Taiwa’nese, awar’dee, absen’tees, intervie’wee, Bhuta’nese, de’gree</em> đều nhấn ở âm tiết cuối; riêng ngoại lệ quen thuộc <strong>’coffee</strong> /ˈkɒfi/ (và <em>com’mittee</em>) không nhấn vào <em>-ee</em>.'
  },
  {
    id: 'en_u10_phonetics_3', exKey: 'phonetics', exTitle: 'Phát âm • Trọng âm câu Ex 5 (1–3)', sourcePages: [109],
    isAudioQuiz: true,
    questionText: 'Mark the primary stress in the underlined words in A Closer Look 1 (Ex 5.1–3): “The <u>interviewees</u> said that they were <u>Taiwanese</u>.” / “Joe <u>agrees</u> with me that learning <u>Chinese</u> is difficult.” / “She obtained a bachelor’s <u>degree</u> in <u>Japanese</u>.”',
    options: [
      { text: 'intervie’wees — Taiwa’nese — a’grees — Chi’nese — de’gree — Japa’nese', raw: 'interviewees Taiwanese agrees Chinese degree Japanese', isCorrect: true },
      { text: '’interviewees — ’Taiwanese — ’agrees — ’Chinese — ’degree — ’Japanese', raw: 'interviewees', isCorrect: false },
      { text: 'in’terviewees — Tai’wanese — ’agrees — Chi’nese — ’degree — Ja’panese', raw: 'Japanese', isCorrect: false },
      { text: 'inter’viewees — Taiwa’nese — a’grees — ’Chinese — de’gree — ’Japanese', raw: 'Taiwanese', isCorrect: false }
    ],
    explanation: 'Tất cả các từ tận cùng bằng <em>-ee</em> và <em>-ese</em> trong Ex 5 (1–3) đều có trọng âm rơi vào âm tiết cuối: <em>intervie’wees, Taiwa’nese, a’grees, Chi’nese, de’gree, Japa’nese</em>.'
  },
  {
    id: 'en_u10_phonetics_4', exKey: 'phonetics', exTitle: 'Phát âm • Trọng âm câu Ex 5 (4–5)', sourcePages: [109],
    isAudioQuiz: true,
    questionText: 'Mark the primary stress in the underlined words in A Closer Look 1 (Ex 5.4–5): “The <u>Taiwanese</u> company gave each <u>awardee</u> a smartphone.” / “The <u>Japanese</u> teacher sent a video to the <u>absentees</u> on Monday.”',
    options: [
      { text: 'Taiwa’nese — awar’dee — Japa’nese — absen’tees', raw: 'Taiwanese awardee Japanese absentees', isCorrect: true },
      { text: '’Taiwanese — ’awardee — ’Japanese — ’absentees', raw: 'awardee', isCorrect: false },
      { text: 'Tai’wanese — a’wardee — Ja’panese — ab’sentees', raw: 'absentees', isCorrect: false },
      { text: 'Taiwa’nese — a’wardee — Japa’nese — ’absentees', raw: 'Japanese', isCorrect: false }
    ],
    explanation: 'Cả 4 từ kết thúc bằng <em>-ese / -ee</em> trong câu 4–5 đều nhấn âm tiết cuối: <em>Taiwa’nese, awar’dee, Japa’nese, absen’tees</em>.'
  },

  // ==========================================================
  // A CLOSER LOOK 2: GRAMMAR (Book pp. 107–108 / PDF pp. 109–110)
  // ==========================================================
  {
    id: 'en_u10_grammar_1', exKey: 'grammar', exTitle: 'Ngữ pháp • Giới từ chỉ nơi chốn (Ex 1)', sourcePages: [109],
    questionText: 'Look at the school bus line photo and complete sentences 1–5 with <em>at, in, in front of, on, opposite, under</em> (A Closer Look 2 Ex 1):<br>(1) Lily’s house is ________ the end of this street.<br>(2) Players always sit ________ each other in a chess game.<br>(3) She looked ________ the table and finally found her smartwatch.<br>(4) Don’t walk ________ the street. Walk ________ the pavement.<br>(5) Ann stood ________ me in a line to get on the bus.',
    imageSrc: 'assets/sgk_u10/u10_acl2_bus.png',
    options: [
      { text: '1. at — 2. opposite — 3. under — 4. in / on — 5. in front of', isCorrect: true },
      { text: '1. on — 2. under — 3. opposite — 4. on / in — 5. at', isCorrect: false },
      { text: '1. at — 2. in front of — 3. under — 4. at / on — 5. opposite', isCorrect: false },
      { text: '1. in — 2. opposite — 3. on — 4. in / at — 5. in front of', isCorrect: false }
    ],
    explanation: '1. <em>at the end of</em> (ở cuối con đường); 2. <em>sit opposite each other</em> (ngồi đối diện nhau); 3. <em>under the table</em> (dưới gầm bàn); 4. <em>in the street</em> (dưới lòng đường) / <em>on the pavement</em> (trên vỉa hè); 5. <em>in front of me in a line</em> (đứng trước tôi trong hàng).'
  },
  {
    id: 'en_u10_grammar_2', exKey: 'grammar', exTitle: 'Ngữ pháp • Giới từ chỉ thời gian (Ex 2)', sourcePages: [109],
    questionText: 'Choose the correct preposition of time in each sentence (A Closer Look 2 Ex 2):<br>(1) Let’s get ready <em>by / on / for</em> 10 a.m. We are meeting Dr Saito at 10:15.<br>(2) The first camera phone appeared <em>on / at / in</em> May 1999 in Japan.<br>(3) We will be away <em>on / for / by</em> two weeks.<br>(4) In the UK, supermarkets always close early <em>in / by / on</em> Sundays.<br>(5) I think language barriers will disappear <em>in / for / by</em> 30 years.',
    options: [
      { text: '1. by — 2. in — 3. for — 4. on — 5. in', isCorrect: true },
      { text: '1. for — 2. on — 3. by — 4. in — 5. for', isCorrect: false },
      { text: '1. on — 2. in — 3. for — 4. at — 5. by', isCorrect: false },
      { text: '1. by — 2. at — 3. on — 4. on — 5. in', isCorrect: false }
    ],
    explanation: '1. <em>by 10 a.m.</em> (trước/không muộn hơn 10 giờ sáng); 2. <em>in May 1999</em> (tháng + năm); 3. <em>for two weeks</em> (khoảng thời gian kéo dài); 4. <em>on Sundays</em> (thứ/ngày); 5. <em>in 30 years</em> (trong 30 năm nữa ở tương lai).'
  },
  {
    id: 'en_u10_grammar_3', exKey: 'grammar', exTitle: 'Ngữ pháp • Giới từ in, on, at, for, by (Ex 3)', sourcePages: [109],
    questionText: 'Complete the text using <strong>in, on, at, for, by</strong> ONLY ONCE each (A Closer Look 2 Ex 3):<br>“I think smartphones will change a lot (1) ________ the near future. They will be much thinner. (2) ________ 2035, we might be able to roll a phone like a sheet of paper. They will become much smarter, too. They will be able to charge their battery automatically when we are (3) ________ home. They might check the latest news (4) ________ the Internet. We won’t have to wait (5) ________ a long time for these super smartphones.”',
    options: [
      { text: '1. in — 2. by — 3. at — 4. on — 5. for', isCorrect: true },
      { text: '1. on — 2. in — 3. at — 4. by — 5. for', isCorrect: false },
      { text: '1. in — 2. for — 3. in — 4. on — 5. by', isCorrect: false },
      { text: '1. at — 2. by — 3. on — 4. in — 5. for', isCorrect: false }
    ],
    explanation: 'Mỗi giới từ dùng 1 lần chuẩn cụm từ: (1) <em>in the near future</em>; (2) <em>by 2035</em> (trước năm 2035); (3) <em>at home</em>; (4) <em>on the Internet</em>; (5) <em>for a long time</em>.'
  },
  {
    id: 'en_u10_grammar_4', exKey: 'grammar', exTitle: 'Ngữ pháp • Đại từ sở hữu (Ex 5)', sourcePages: [110],
    questionText: 'Look at the video call picture and rewrite sentences 1–5 with the same meaning (using possessive pronouns after <em>of</em> or possessive adjectives) (A Closer Look 2 Ex 5):<br>(1) Jack is one of her cousins. → Jack is a ________.<br>(2) Is this one of his tablets? → Is this a ________?<br>(3) Can I borrow a pencil of yours? → Can I borrow ________?<br>(4) You look like Nick and Peter. Are you one of their relatives? → Are you ________?<br>(5) Last year, two of our classmates won scholarships to the US. → Last year, ________ won scholarships to the US.',
    imageSrc: 'assets/sgk_u10/u10_acl2_call.png',
    options: [
      { text: '1. cousin of hers — 2. tablet of his — 3. your pencil — 4. a relative of theirs — 5. two classmates of ours', isCorrect: true },
      { text: '1. cousin of she — 2. tablet of him — 3. mine pencil — 4. relative of their — 5. two classmates of us', isCorrect: false },
      { text: '1. cousin of her — 2. tablet of his — 3. your pencil — 4. a relative of them — 5. two classmates of our', isCorrect: false },
      { text: '1. cousin of hers — 2. tablet of he — 3. yours pencil — 4. a relative of theirs — 5. two classmate of ours', isCorrect: false }
    ],
    explanation: 'Cấu trúc <strong>a/an/two + danh từ + of + đại từ sở hữu (mine, yours, his, hers, ours, theirs)</strong>: 1. <em>a cousin of hers</em>; 2. <em>a tablet of his</em>; 3. đảo ngược lại → <em>your pencil</em>; 4. <em>a relative of theirs</em>; 5. <em>two classmates of ours</em>.'
  },

  // ==========================================================
  // COMMUNICATION (Book pp. 108–109 / PDF pp. 110–111)
  // ==========================================================
  {
    id: 'en_u10_comm_1', exKey: 'communication', exTitle: 'Giao tiếp • Ngắt lời lịch sự (Ex 1–2)', sourcePages: [110],
    questionText: 'Read the Everyday English dialogues (Communication Ex 1). Which two expressions do Trang and Lan use to <strong>interrupt politely</strong>?',
    readingContext: U10_COMM_INTERRUPTING_DIALOGUES,
    options: [
      { text: '“Sorry for interrupting, but…” and “Hold on.”', isCorrect: true },
      { text: '“I’m calling to make a complaint…” and “That’s awful.”', isCorrect: false },
      { text: '“Sure. You’re welcome.” and “Yes, certainly.”', isCorrect: false },
      { text: '“You’re kidding!” and “It’s a piece of cake.”', isCorrect: false }
    ],
    explanation: 'Mục Everyday English tr. 108 SGK giới thiệu hai cách ngắt lời lịch sự khi giao tiếp: <strong>“Sorry for interrupting, but…”</strong> (Xin lỗi vì đã ngắt lời, nhưng...) và <strong>“Hold on.”</strong> (Khoan đã / Chờ chút).'
  },
  {
    id: 'en_u10_comm_2', exKey: 'communication', exTitle: 'Giao tiếp • Tương lai của ngôn ngữ (Ex 3–4)', sourcePages: [110, 111],
    questionText: 'Read Mark’s prediction about emojis (Communication Ex 3) and answer questions 1–5:<br>(1) What means of communication is Mark talking about?<br>(2) When will emojis become more commonly used?<br>(3) Who will be using them?<br>(4) How will they help in communication?<br>(5) Why will they become more popular?',
    readingContext: U10_MARK_EMOJIS_CONTEXT,
    options: [
      { text: '(1) Emojis — (2) In 20 years — (3) People of all ages — (4) Help people communicate emotions effectively regardless of language — (5) A smiley face has the same meaning everywhere & can replace words', isCorrect: true },
      { text: '(1) Telepathy — (2) In 50 years — (3) Only teenagers — (4) Translate textbooks — (5) They are free', isCorrect: false },
      { text: '(1) Voice messages — (2) Tomorrow — (3) Business partners only — (4) Save travel time — (5) No Internet is needed', isCorrect: false },
      { text: '(1) Carrier pigeons — (2) Next month — (3) Teachers — (4) Send parcels — (5) Faster than smartphones', isCorrect: false }
    ],
    explanation: 'Theo đoạn dự đoán của Mark tr. 108 SGK: (1) <em>Emojis</em>; (2) <em>In 20 years</em>; (3) <em>People of all ages</em>; (4) Giúp biểu đạt cảm xúc hiệu quả bất kể ngôn ngữ đang nói; (5) Vì một mặt cười biểu đạt cùng một ý nghĩa ở mọi nơi và có thể thay thế phần nào từ ngữ.'
  },

  // ==========================================================
  // SKILLS 1: READING & SPEAKING (Book pp. 109–110 / PDF pp. 111–112)
  // ==========================================================
  {
    id: 'en_u10_reading_1', exKey: 'reading', exTitle: 'Đọc hiểu • Phỏng vấn Telepathy (Ex 2)', sourcePages: [111, 112],
    questionText: 'Read the interview “TELEPATHY” (Skills 1 Ex 2) and identify who says each statement (1–5) — <strong>Minh</strong> or <strong>Tom</strong>:<br>1. he sends voice messages to friends<br>2. he calls his friends by using the Internet<br>3. everyone will be able to use telepathy in the future<br>4. people need a small device to send their thoughts to others<br>5. bad people can make use of telepathy to harm others',
    readingContext: U10_TELEPATHY_READING_CONTEXT,
    options: [
      { text: '1. Minh — 2. Tom — 3. Minh — 4. Minh — 5. Tom', isCorrect: true },
      { text: '1. Tom — 2. Minh — 3. Tom — 4. Minh — 5. Minh', isCorrect: false },
      { text: '1. Minh — 2. Minh — 3. Tom — 4. Tom — 5. Minh', isCorrect: false },
      { text: '1. Minh — 2. Tom — 3. Tom — 4. Minh — 5. Tom', isCorrect: false }
    ],
    explanation: 'Đối chiếu bài phỏng vấn tr. 109 SGK: Minh nói <em>We also send voice messages</em> (1), <em>everyone will be able to use telepathy</em> (3), <em>wear a tiny device</em> (4). Tom nói <em>call via the Internet</em> (2) và <em>bad people might take advantage of it</em> (5).'
  },
  {
    id: 'en_u10_reading_2', exKey: 'reading', exTitle: 'Đọc hiểu • Bài đọc Telepathy (Ex 3.1–3)', sourcePages: [111, 112],
    questionText: 'Read the interview again and answer questions 1–3 (Skills 1 Ex 3):<br>(1) What is the interview mainly about?<br>(2) Which way of communication below is NOT mentioned in the interview?<br>(3) According to Tom, telepathy means ________.',
    readingContext: U10_TELEPATHY_READING_CONTEXT,
    options: [
      { text: '(1) A. One way of future communication — (2) B. Writing an email — (3) C. communicating by thoughts', isCorrect: true },
      { text: '(1) B. Voice chats and online calls — (2) A. Meeting face to face — (3) A. making phone calls via the Internet', isCorrect: false },
      { text: '(1) C. Problems of telepathy — (2) C. Telepathy — (3) B. talking on tiny devices', isCorrect: false },
      { text: '(1) A. One way of future communication — (2) A. Meeting face to face — (3) C. communicating by thoughts', isCorrect: false }
    ],
    explanation: '(1) Chủ đề chính về một cách giao tiếp trong tương lai (<em>telepathy</em>) → <strong>A</strong>.<br>(2) Trong bài có gặp mặt trực tiếp (<em>in person</em>) và <em>telepathy</em>, KHÔNG nhắc viết email → <strong>B</strong>.<br>(3) Tom định nghĩa: <em>pass our thoughts to another person without talking</em> → <strong>C</strong>.'
  },
  {
    id: 'en_u10_reading_3', exKey: 'reading', exTitle: 'Đọc hiểu • Bài đọc Telepathy (Ex 3.4–5)', sourcePages: [111, 112],
    questionText: 'Read the interview again and answer questions 4–5 (Skills 1 Ex 3):<br>(4) The MC says that ________.<br>(5) What does the MC think may be a problem with telepathy?',
    readingContext: U10_TELEPATHY_READING_CONTEXT,
    options: [
      { text: '(4) B. not all people can do telepathy — (5) C. Some people won’t want to talk anymore.', isCorrect: true },
      { text: '(4) A. telepathy is perfect — (5) A. People won’t want to meet each other.', isCorrect: false },
      { text: '(4) C. she disagrees with Minh’s opinion — (5) B. Telepathy devices can be expensive.', isCorrect: false },
      { text: '(4) B. not all people can do telepathy — (5) B. Telepathy devices can be expensive.', isCorrect: false }
    ],
    explanation: '(4) MC nói: <em>“only a very few people may have this ability”</em> → <strong>B</strong>.<br>(5) MC nói ở câu cuối: <em>“some people will be too lazy to even talk anymore”</em> → <strong>C</strong>.'
  },
  {
    id: 'en_u10_comm_3', exKey: 'communication', exTitle: 'Nói • Ưu & nhược điểm gọi trực tuyến (Ex 4)', sourcePages: [112],
    questionText: 'Put the ideas (a–f) about <strong>online calls</strong> into Advantages and Disadvantages (Skills 1 Speaking Ex 4):<br><em>a. They’re cheap or even free. | b. There must be an Internet connection. | c. You can talk to people from distant places. | d. You may receive unwanted calls. | e. You can make group calls. | f. You need a smart device.</em>',
    options: [
      { text: 'Advantages: a, c, e — Disadvantages: b, d, f', isCorrect: true },
      { text: 'Advantages: a, b, c — Disadvantages: d, e, f', isCorrect: false },
      { text: 'Advantages: c, d, e — Disadvantages: a, b, f', isCorrect: false },
      { text: 'Advantages: a, e, f — Disadvantages: b, c, d', isCorrect: false }
    ],
    explanation: 'Ưu điểm gọi trực tuyến: rẻ/miễn phí (a), nói chuyện với người ở xa (c), gọi nhóm nhiều người (e). Nhược điểm/điều kiện bất lợi: bắt buộc phải có mạng Internet (b), có thể bị làm phiền bởi cuộc gọi không mong muốn (d), cần thiết bị thông minh (f).'
  },

  // ==========================================================
  // SKILLS 2 & LOOKING BACK & PROJECT (Book pp. 110–113 / PDF pp. 112–115)
  // ==========================================================
  {
    id: 'en_u10_vocab_8', exKey: 'vocabulary', exTitle: 'Từ vựng • Phương tiện liên lạc (Skills 2 Ex 1)', sourcePages: [112],
    questionText: 'Look at the four pictures in Skills 2 (Ex 1) and complete the word or phrase for each picture:<br>1. <em>c______ pigeon</em> | 2. <em>s_________</em> | 3. <em>t__________ machine</em> | 4. <em>h_________</em>.',
    visualComponent: `<div class="rounded-xl bg-slate-50 border border-slate-200 p-3">
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u10/u10_s2_1.png" alt="1. c... pigeon" class="w-full h-24 object-contain rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u10/u10_s2_1.png';" /><div class="text-xs font-extrabold text-indigo-600 mt-1">1. c______ pigeon</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u10/u10_s2_2.png" alt="2. s..." class="w-full h-24 object-contain rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u10/u10_s2_2.png';" /><div class="text-xs font-extrabold text-indigo-600 mt-1">2. s_________</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u10/u10_s2_3.png" alt="3. t... machine" class="w-full h-24 object-contain rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u10/u10_s2_3.png';" /><div class="text-xs font-extrabold text-indigo-600 mt-1">3. t_______ machine</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u10/u10_s2_4.png" alt="4. h..." class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u10/u10_s2_4.png';" /><div class="text-xs font-extrabold text-indigo-600 mt-1">4. h_________</div></div>
      </div>
    </div>`,
    options: [
      { text: '1. carrier pigeon — 2. smartwatch — 3. translation machine — 4. holography', isCorrect: true },
      { text: '1. carrier pigeon — 2. smartphone — 3. telephone machine — 4. telepathy', isCorrect: false },
      { text: '1. city pigeon — 2. smartwatch — 3. translation machine — 4. group call', isCorrect: false },
      { text: '1. carrier pigeon — 2. screen — 3. text machine — 4. holography', isCorrect: false }
    ],
    explanation: 'Skills 2 Ex 1 tr. 110 SGK: 1. <em>carrier pigeon</em> (bồ câu đưa thư), 2. <em>smartwatch</em> (đồng hồ thông minh), 3. <em>translation machine</em> (máy dịch), 4. <em>holography</em> (công nghệ chiếu ảnh 3D).'
  },
  {
    id: 'en_u10_writing_1', exKey: 'writing', exTitle: 'Viết • Dàn ý bài viết Video Call (Skills 2 Ex 4)', sourcePages: [113],
    questionText: 'Match the ideas (a–h) with the 4 parts of an outline for a paragraph about a <strong>video call</strong> (Skills 2 Writing Ex 4):<br><em>a. a phone call using Internet connection | b. needs a high-speed Internet access | c. saves time because people needn’t travel to meet | d. transmits live images of the speakers with a webcam or camera on smart devices | e. may spend too much time chatting with each other | f. can be useful for family members and business partners | g. will still be a common tool of communication | h. can see and hear each other in real time</em>',
    options: [
      { text: '1 (What is it?): a, d — 2 (Advantages): c, f, h — 3 (Disadvantages): b, e — 4 (Future use?): g', isCorrect: true },
      { text: '1: a, b — 2: c, d, f — 3: e, h — 4: g', isCorrect: false },
      { text: '1: d, h — 2: a, c, e — 3: b, f — 4: g', isCorrect: false },
      { text: '1: a, d — 2: b, c, h — 3: e, f — 4: g', isCorrect: false }
    ],
    explanation: '1. Định nghĩa: a, d; 2. Ưu điểm: c (tiết kiệm thời gian), f (hữu ích cho gia đình và đối tác), h (nghe nhìn theo thời gian thực); 3. Nhược điểm: b (cần mạng tốc độ cao), e (dễ tốn quá nhiều thời gian trò chuyện); 4. Tương lai: g.'
  },
  {
    id: 'en_u10_writing_2', exKey: 'writing', exTitle: 'Viết • Mô tả phương tiện giao tiếp hiện đại (Ex 5)', sourcePages: [113],
    questionText: 'Plan an 80–100 word paragraph to describe a way of modern communication (e.g. a video call, emojis, or voice messages) (Skills 2 Ex 5).',
    type: 'keypoint_checklist', totalPoints: 3,
    keypoints: [
      { pointNum: 1, title: 'Definition', template: 'Define the communication method: {def}.', slots: [{ id: 'def', expected: 'A video call is a phone call using an Internet connection to transmit live images and sound in real time.', options: ['A video call is a phone call using an Internet connection to transmit live images and sound in real time.', 'A volcanic eruption sends ash and gas into the air.', 'Bac Ha Fair is an open-air market in Lao Cai.'] }] },
      { pointNum: 2, title: 'Advantages & Disadvantages', template: 'Contrast its pros and cons: {proscons}.', slots: [{ id: 'proscons', expected: 'It saves time and helps people see and hear each other from afar, though it needs high-speed Internet access.', options: ['It saves time and helps people see and hear each other from afar, though it needs high-speed Internet access.', 'Shoppers bargain over home-grown fruit every morning.', 'The shuttle bus leaves every 15 minutes.'] }] },
      { pointNum: 3, title: 'Future Prediction', template: 'State whether people will use it in the future: {future}.', slots: [{ id: 'future', expected: 'In the future, video calls will still be a very common tool of communication around the world.', options: ['In the future, video calls will still be a very common tool of communication around the world.', 'Therefore, earthquakes are measured on the Richter scale.', 'That is why people in Alaska love dog sledding.'] }] }
    ],
    fullSolution: '<strong>Đoạn văn mẫu tham khảo (90 từ – Video call):</strong><br><em>A video call is a convenient way of modern communication that uses an Internet connection to transmit live images and voices through a camera or webcam. It offers several great advantages. First, it saves time and money because people do not need to travel to meet. Second, family members and business partners can see and hear each other in real time. However, it requires high-speed Internet access, and people may spend too much time chatting. Nevertheless, I believe video calls will remain a common communication tool in the future.</em>'
  },
  {
    id: 'en_u10_vocab_9', exKey: 'vocabulary', exTitle: 'Từ vựng • Ôn tập Looking Back (Ex 1)', sourcePages: [114],
    questionText: 'Choose the correct option in each sentence (Looking Back Ex 1):<br>(1) My classmates connect with each other on a(n) <em>social network / emoji</em> called Friends-connect.<br>(2) <em>Holography / Telepathy</em> helps people communicate by thoughts.<br>(3) Sending <em>voice messages / text messages</em> is convenient because you don’t have to type.<br>(4) In the future, everyone can carry a <em>human translator / translation machine</em> with them whenever they go abroad.<br>(5) If you have a high-speed Internet connection, <em>making a group call / meeting face to face</em> is a piece of cake.',
    options: [
      { text: '1. social network — 2. Telepathy — 3. voice messages — 4. translation machine — 5. making a group call', isCorrect: true },
      { text: '1. emoji — 2. Holography — 3. text messages — 4. human translator — 5. meeting face to face', isCorrect: false },
      { text: '1. social network — 2. Holography — 3. voice messages — 4. translation machine — 5. making a group call', isCorrect: false },
      { text: '1. social network — 2. Telepathy — 3. text messages — 4. human translator — 5. meeting face to face', isCorrect: false }
    ],
    explanation: 'Looking Back Ex 1 tr. 112 SGK: 1. <em>social network</em>; 2. <em>Telepathy</em> (truyền ý nghĩ); 3. <em>voice messages</em> (không cần gõ); 4. <em>translation machine</em> (mang theo khi ra nước ngoài); 5. <em>making a group call</em> (cần mạng tốc độ cao).'
  },
  {
    id: 'en_u10_vocab_10', exKey: 'vocabulary', exTitle: 'Từ vựng • Đoạn văn Robot xã hội (Looking Back Ex 2)', sourcePages: [114],
    questionText: 'Fill in each gap with a word from the box (<em>text, instantly, language, real, social</em>) to complete the passage (Looking Back Ex 2):<br>“In 30 years, social robots will become popular. For example, it can send a (1) ________ message to its owner to remind them of dinner time. Some social robots may even have (2) ________ network accounts and interact with other users in (3) ________ time. For these robots, (4) ________ barriers are not a problem, so they can (5) ________ reply to comments or messages in any language.”',
    options: [
      { text: '1. text — 2. social — 3. real — 4. language — 5. instantly', isCorrect: true },
      { text: '1. social — 2. text — 3. language — 4. real — 5. instantly', isCorrect: false },
      { text: '1. text — 2. real — 3. social — 4. language — 5. instantly', isCorrect: false },
      { text: '1. language — 2. social — 3. real — 4. text — 5. instantly', isCorrect: false }
    ],
    explanation: 'Looking Back Ex 2 tr. 112 SGK: 1. <em>text message</em>; 2. <em>social network accounts</em>; 3. <em>in real time</em>; 4. <em>language barriers</em>; 5. <em>instantly reply</em>.'
  },
  {
    id: 'en_u10_grammar_5', exKey: 'grammar', exTitle: 'Ngữ pháp • Giới từ thời gian & nơi chốn (Looking Back Ex 3)', sourcePages: [114],
    questionText: 'Complete sentences 1–5 with prepositions from the box (<em>in, on, for, by, opposite</em>) and identify which sentences contain <strong>prepositions of time</strong> (Looking Back Ex 3):<br>(1) I talk to my mum ________ the phone every weekend.<br>(2) Maria texted me that she would be home ________ 10 minutes.<br>(3) Phong waited ________ an hour. Then he called Ann and said that he had to leave.<br>(4) Where’s Ms Lan? – She’s in the ________ room. She’s having a video conference.<br>(5) Telepathy might be the most popular way to communicate ________ 2050.',
    options: [
      { text: '1. on — 2. in (✓ time) — 3. for (✓ time) — 4. opposite — 5. in/by (✓ time)', isCorrect: true },
      { text: '1. in (✓ time) — 2. on — 3. by (✓ time) — 4. opposite — 5. for', isCorrect: false },
      { text: '1. on (✓ time) — 2. in — 3. for — 4. in (✓ time) — 5. by', isCorrect: false },
      { text: '1. at — 2. for (✓ time) — 3. in (✓ time) — 4. on — 5. in', isCorrect: false }
    ],
    explanation: '1. <em>on the phone</em> (phương tiện/nơi chốn); 2. <em>in 10 minutes</em> (✓ giới từ thời gian); 3. <em>for an hour</em> (✓ giới từ thời gian); 4. <em>in the opposite room</em> (nơi chốn); 5. <em>in / by 2050</em> (✓ giới từ thời gian).'
  },
  {
    id: 'en_u10_grammar_6', exKey: 'grammar', exTitle: 'Ngữ pháp • Tìm & sửa lỗi sai (Looking Back Ex 4)', sourcePages: [114],
    questionText: 'Identify and correct the incorrect underlined part in sentences 1–5 (Looking Back Ex 4):<br>(1) <u>A</u> (A) friend of <u>my</u> (B) cannot connect her phone <u>to</u> (C) the Internet.<br>(2) Trang and Linda will be <u>at</u> (A) television <u>this</u> (B) evening to talk <u>about</u> (C) future communication.<br>(3) Three of <u>ours</u> (A) cousins <u>are</u> (B) studying <u>in</u> (C) the same class.<br>(4) I’m putting <u>aside</u> (A) some money <u>because</u> (B) I want to buy a new car <u>on</u> (C) two years.<br>(5) Please send the homework <u>to</u> (A) your teacher <u>via</u> (B) email <u>in</u> (C) Thursday.',
    options: [
      { text: '1. B (my → mine) | 2. A (at → on) | 3. A (ours → our) | 4. C (on → in) | 5. C (in → on)', isCorrect: true },
      { text: '1. A → The | 2. C → on | 3. C → at | 4. B → so | 5. A → for', isCorrect: false },
      { text: '1. B (my → me) | 2. A (at → in) | 3. A (ours → us) | 4. C (on → at) | 5. B (via → by)', isCorrect: false },
      { text: '1. C → with | 2. B → that | 3. B → is | 4. A → away | 5. C (in → at)', isCorrect: false }
    ],
    explanation: 'Looking Back Ex 4 tr. 112 SGK:<br>1. B: <em>a friend of <strong>mine</strong></em> (đại từ sở hữu sau <em>of</em>);<br>2. A: <em><strong>on</strong> television</em> (trên truyền hình);<br>3. A: <em>three of <strong>our</strong> cousins</em> (trước danh từ dùng tính từ sở hữu);<br>4. C: <em><strong>in</strong> two years</em> (trong 2 năm nữa);<br>5. C: <em><strong>on</strong> Thursday</em> (trước thứ dùng <em>on</em>).'
  },
  {
    id: 'en_u10_writing_3', exKey: 'writing', exTitle: 'Viết • Dự án Communication in the Future', sourcePages: [115],
    questionText: 'Plan your Unit 10 Project “Communication in the Future” (Book p. 113): imagine a means of communication in 2050 and design a poster or model for class presentation.',
    type: 'keypoint_checklist', totalPoints: 3,
    keypoints: [
      { pointNum: 1, title: 'What It Is & How It Works', template: 'Introduce the 2050 device/method and how it helps communicate: {how}.', slots: [{ id: 'how', expected: 'Its name (e.g. Hologram Watch or Smart Glasses) and how it transmits instant 3D messages or real-time translations', options: ['Its name (e.g. Hologram Watch or Smart Glasses) and how it transmits instant 3D messages or real-time translations', 'How people planted trees on terraced fields', 'Where to buy expired cans of fish'] }] },
      { pointNum: 2, title: 'Advantages', template: 'Highlight its main benefits in 2050: {adv}.', slots: [{ id: 'adv', expected: 'Removes language barriers, works instantly anywhere without keyboards, and saves travel time', options: ['Removes language barriers, works instantly anywhere without keyboards, and saves travel time', 'Causes serious damage and floods properties', 'Always opens from 9:00 to 21:00'] }] },
      { pointNum: 3, title: 'Possible Disadvantages', template: 'Consider any drawbacks or risks: {disadv}.', slots: [{ id: 'disadv', expected: 'High cost, privacy risks, or making users less active in face-to-face meetings', options: ['High cost, privacy risks, or making users less active in face-to-face meetings', 'Five days of heavy rain caused it', 'Using past continuous with when and while'] }] }
    ],
    fullSolution: 'Theo Project trang 113 SGK, bài thuyết trình về một phương tiện giao tiếp năm 2050 cần trả lời 4 câu hỏi gợi ý: (1) <em>What is it?</em>; (2) <em>How will it help you communicate?</em>; (3) <em>What advantages might it have?</em>; (4) <em>Will it have any disadvantages? If yes, what are they?</em>'
  }
];
