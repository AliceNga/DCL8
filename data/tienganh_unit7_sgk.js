/**
 * Tiếng Anh 8 Global Success – Unit 7: Environmental Protection
 * Nội dung ôn SGK, đối chiếu trực tiếp từng trang sách học sinh:
 * PDF trang 74–83 (tương ứng trang in trong sách 72–81).
 * Đầy đủ hình ảnh và đoạn văn cho tất cả các bài có ảnh / đoạn đọc trong SGK.
 */

const U7_GETTING_STARTED_DIALOGUE = `<div class="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm leading-relaxed space-y-1.5">
  <div class="font-extrabold text-emerald-700 text-xs uppercase tracking-wider mb-1">Getting Started • Dialogue: At the Go Green Club</div>
  <div><strong>Club leader:</strong> Hello. Welcome back. Today we’re discussing environmental problems and environmental protection. What are our serious environmental problems now?</div>
  <div><strong>Nam:</strong> Pollution and habitat loss, I think.</div>
  <div><strong>Ann:</strong> I agree. The air and water quality are getting worse and worse.</div>
  <div><strong>Club leader:</strong> Any others?</div>
  <div><strong>Ann:</strong> Yes, I can think of some like global warming, endangered species loss, …</div>
  <div><strong>Nam:</strong> So what should we do to help protect our environment?</div>
  <div><strong>Club leader:</strong> We can reduce our carbon footprint even in our homes.</div>
  <div><strong>Ann:</strong> What do you mean by ‘carbon footprint’?</div>
  <div><strong>Club leader:</strong> It’s the amount of carbon dioxide we release into the environment.</div>
  <div><strong>Ann:</strong> I see. So we can do things like turning off devices when we’re not using them.</div>
  <div><strong>Club leader:</strong> Right … And there is much more we can do, like practising the 3Rs.</div>
  <div><strong>Nam:</strong> We can plant more trees in our neighbourhood too.</div>
  <div><strong>Ann:</strong> And try to avoid using single-use products, like plastic bags, and stop littering.</div>
  <div><strong>Club leader:</strong> Yeah. And we can volunteer at some local environment programmes to save endangered species.</div>
</div>`;

const U7_COMM_CLARIFICATION_DIALOGUE = `<div class="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm leading-relaxed space-y-1.5">
  <div class="font-extrabold text-indigo-700 text-xs uppercase tracking-wider mb-1">Communication (Ex 1) • Asking for clarification</div>
  <div><strong>Mi:</strong> Hey, Linda. <mark class="bg-amber-200 px-1 rounded font-semibold">What does ‘endangered species’ mean?</mark></div>
  <div><strong>Linda:</strong> Endangered species are animals in the wild that face a high risk of extinction.</div>
  <div><strong>Mi:</strong> <mark class="bg-amber-200 px-1 rounded font-semibold">And what do you mean by ‘in the wild’?</mark></div>
  <div><strong>Linda:</strong> That means animals that live in their natural habitats, not in zoos.</div>
  <div><strong>Mi:</strong> Oh, I get it now. Thanks, Linda.</div>
</div>`;

const U7_EARTH_DAY_CONTEXT = `<div class="rounded-xl bg-sky-50/80 border border-sky-200 p-4 text-sm leading-relaxed">
  <div class="font-extrabold text-sky-800 text-xs uppercase tracking-wider mb-1.5">Communication (Ex 3–4) • Earth Day</div>
  Every year on April 22nd, more than 190 countries celebrate Earth Day to protect the planet. The first Earth Day started in 1970 in America. Today more than 1 billion people participate in Earth Day activities each year, making it one of the largest movements. By taking part in activities like picking up litter and planting trees, you can help protect nature and the environment. You can also do things like buying green products and practising reduce, reuse and recycle. We can celebrate Earth Day and protect the earth at the same time. Moreover, we should continue doing things to save the earth every day of the year.
</div>`;

const U7_CON_DAO_READING_CONTEXT = `<div class="rounded-xl bg-violet-50/60 border border-violet-200 p-4 text-sm leading-relaxed space-y-2">
  <div class="font-extrabold text-violet-800 text-xs uppercase tracking-wider">Skills 1 Reading (Ex 2–3) • Con Dao National Park</div>
  <p>Today, there are national parks all over the world, and the number is rising all the time. A national park is a special area for the protection of the environment and wildlife.</p>
  <p>In Viet Nam, there are now 34 national parks. Con Dao National Park is one of them. It became a national park in 1993. The park is in Con Dao District, Ba Ria-Vung Tau Province. It contains 16 small islands covering 20,000 hectares. The ecosystem here is very diverse with thousands of species, including marine animals. Many species of corals as well as sea turtles, dolphins, and endangered dugongs live here as well. The park is also home to a lot of valuable kinds of woods and medicinal plants. Three ancient trees in the park were named “Vietnamese Heritage Trees”.</p>
  <p>Con Dao National Park, like other national parks, plays a key role in saving endangered species as well as protecting the environment and natural resources. It also helps raise the awareness of local residents about the importance of nature.</p>
</div>`;

const U7_NOTICE_EXAMPLE_CONTEXT = `<div class="rounded-xl bg-rose-50/60 border border-rose-200 p-4 text-xs sm:text-sm leading-relaxed space-y-2">
  <div class="text-center font-bold text-slate-900">
    <div>(1) ABS Lower Secondary School</div>
    <div class="tracking-widest uppercase">NOTICE</div>
    <div class="font-normal">(2) 10 March, 20…</div>
    <div class="mt-1">School Writing Contest</div>
  </div>
  <p><strong>(3)</strong> Our school is organising a writing contest about the environment. Students from all the classes will participate. Interested students should contact the school by 20 March, 20…</p>
  <div class="pl-3 space-y-0.5 text-slate-700">
    <div><em>Contest details:</em></div>
    <div><strong>Time:</strong> 2 p.m. – 4 p.m., 5 April</div>
    <div><strong>Place:</strong> School Grand Hall</div>
    <div><strong>Topic:</strong> Environmental protection</div>
  </div>
  <p><strong>(4)</strong> If you have any questions, please contact us at 031-823-1231 or email abs@fmail.com.</p>
  <div class="text-slate-800">
    <div><strong>(5)</strong> Head Teacher</div>
    <div>Dr. Adam Sanders</div>
    <div class="italic">(signed)</div>
  </div>
</div>`;

window.ENGLISH_UNIT7_SGK_DATABASE = [
  // ==========================================================
  // GETTING STARTED (Book pp. 72–73 / PDF pp. 74–75)
  // ==========================================================
  {
    id: 'en_u7_vocab_1', exKey: 'vocabulary', exTitle: 'Từ vựng • Bảo vệ môi trường', sourcePages: [74, 75],
    questionText: 'Read the Getting Started conversation and match the two halves (Ex 2): “To protect the environment, we should: 1. reduce, 2. turn off, 3. plant, 4. avoid, 5. stop”.',
    readingContext: U7_GETTING_STARTED_DIALOGUE,
    options: [
      { text: '1-c (our carbon footprint), 2-d (devices when we’re not using them), 3-e (more trees in our neighbourhood), 4-a (using single-use products), 5-b (littering)', isCorrect: true },
      { text: '1-a, 2-d, 3-e, 4-c, 5-b', isCorrect: false },
      { text: '1-c, 2-b, 3-e, 4-a, 5-d', isCorrect: false },
      { text: '1-e, 2-d, 3-c, 4-b, 5-a', isCorrect: false }
    ],
    explanation: 'Theo hội thoại trang 72 SGK: 1-c (giảm dấu chân cacbon), 2-d (tắt thiết bị khi không dùng), 3-e (trồng thêm cây quanh khu phố), 4-a (tránh đồ dùng một lần), 5-b (ngừng xả rác).'
  },
  {
    id: 'en_u7_vocab_2', exKey: 'vocabulary', exTitle: 'Từ vựng • Bảo vệ môi trường', sourcePages: [75],
    questionText: 'Complete the sentences from Getting Started (Ex 3.1–3): (1) “________ is a serious problem everywhere.” / (2) “We should avoid dumping waste into lakes and rivers to ________ water pollution.” / (3) “We shouldn’t throw away ________ products but recycle them.”',
    options: [
      { text: 'Pollution; reduce; single-use', isCorrect: true },
      { text: 'Carbon footprint; increase; single-use', isCorrect: false },
      { text: 'Pollution; throw; natural', isCorrect: false },
      { text: 'Environment programme; reduce; plastic', isCorrect: false }
    ],
    explanation: '1. <em>Pollution</em> (ô nhiễm); 2. <em>reduce water pollution</em> (giảm ô nhiễm nước); 3. <em>single-use products</em> (sản phẩm dùng một lần).'
  },
  {
    id: 'en_u7_vocab_3', exKey: 'vocabulary', exTitle: 'Từ vựng • Bảo vệ môi trường', sourcePages: [75],
    questionText: 'Complete the sentences from Getting Started (Ex 3.4–5): (4) “________ is the amount of carbon dioxide we release into the environment.” / (5) “We hope a lot more people join our ________.”',
    options: [
      { text: 'Carbon footprint; environment programme', isCorrect: true },
      { text: 'Pollution; single-use', isCorrect: false },
      { text: 'Habitat loss; environment programme', isCorrect: false },
      { text: 'Carbon footprint; recycling bin', isCorrect: false }
    ],
    explanation: '4. <em>Carbon footprint</em> (dấu chân cacbon — lượng CO₂ thải ra môi trường); 5. <em>environment programme</em> (chương trình môi trường).'
  },
  {
    id: 'en_u7_vocab_4', exKey: 'vocabulary', exTitle: 'Từ vựng • Bảo vệ môi trường', sourcePages: [75],
    questionText: 'Look at pictures 1–5 in Getting Started (Ex 4). Match each picture with the correct phrase: <em>plastic rubbish, single-use products, endangered species, water pollution, 3Rs</em>.',
    visualComponent: `<div class="rounded-xl bg-slate-50 border border-slate-200 p-3">
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u7/u7_gs_1.png" alt="1" class="w-full h-24 object-contain rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u7/u7_gs_1.png';" /><div class="text-xs font-extrabold text-emerald-700 mt-1">1</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u7/u7_gs_2.png" alt="2" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u7/u7_gs_2.png';" /><div class="text-xs font-extrabold text-emerald-700 mt-1">2</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u7/u7_gs_3.png" alt="3" class="w-full h-24 object-contain rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u7/u7_gs_3.png';" /><div class="text-xs font-extrabold text-emerald-700 mt-1">3</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u7/u7_gs_4.png" alt="4" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u7/u7_gs_4.png';" /><div class="text-xs font-extrabold text-emerald-700 mt-1">4</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u7/u7_gs_5.png" alt="5" class="w-full h-24 object-contain rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u7/u7_gs_5.png';" /><div class="text-xs font-extrabold text-emerald-700 mt-1">5</div></div>
      </div>
    </div>`,
    options: [
      { text: '1. 3Rs, 2. water pollution, 3. endangered species, 4. plastic rubbish, 5. single-use products', isCorrect: true },
      { text: '1. 3Rs, 2. plastic rubbish, 3. endangered species, 4. water pollution, 5. single-use products', isCorrect: false },
      { text: '1. single-use products, 2. water pollution, 3. 3Rs, 4. plastic rubbish, 5. endangered species', isCorrect: false },
      { text: '1. 3Rs, 2. water pollution, 3. single-use products, 4. endangered species, 5. plastic rubbish', isCorrect: false }
    ],
    explanation: 'Ex 4 trang 73 SGK: 1. <em>3Rs</em> (Reduce – Reuse – Recycle), 2. <em>water pollution</em> (ô nhiễm nước), 3. <em>endangered species</em> (loài có nguy cơ tuyệt chủng), 4. <em>plastic rubbish</em> (rác thải nhựa), 5. <em>single-use products</em> (sản phẩm dùng một lần).'
  },
  {
    id: 'en_u7_vocab_5', exKey: 'vocabulary', exTitle: 'Từ vựng • Bảo vệ môi trường', sourcePages: [75],
    questionText: 'Environment Quiz (Getting Started Ex 5.1–5): (1) Greenest transport? (2) Renewable source? (3) Causes the most pollution? (4) Surroundings in which we live? (5) Reduces carbon footprint?',
    options: [
      { text: '1. Bicycle — 2. Wind — 3. Factories — 4. environment — 5. Recycling paper products', isCorrect: true },
      { text: '1. Bus — 2. Oil — 3. Hospitals — 4. habitat — 5. Cutting down a lot of trees', isCorrect: false },
      { text: '1. Bicycle — 2. Coal — 3. Factories — 4. place — 5. Leaving the TV on all night', isCorrect: false },
      { text: '1. Motorbike — 2. Wind — 3. Animals — 4. environment — 5. Recycling paper products', isCorrect: false }
    ],
    explanation: 'Ex 5 trang 73 SGK: (1) Xe đạp (<em>Bicycle</em>); (2) Năng lượng tái tạo: Gió (<em>Wind</em>); (3) Nhà máy (<em>Factories</em>); (4) Môi trường xung quanh chúng ta sống (<em>environment</em>); (5) Tái chế sản phẩm giấy giúp giảm dấu chân cacbon.'
  },

  // ==========================================================
  // A CLOSER LOOK 1: VOCABULARY & PRONUNCIATION (Book p. 74 / PDF p. 76)
  // ==========================================================
  {
    id: 'en_u7_vocab_6', exKey: 'vocabulary', exTitle: 'Từ vựng • Hệ sinh thái & Hành động xanh', sourcePages: [76],
    questionText: 'Look at pictures 1–5 in A Closer Look 1 (Ex 1). Match them with the phrases (a–e) and identify which actions protect the environment.',
    visualComponent: `<div class="rounded-xl bg-slate-50 border border-slate-200 p-3">
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u7/u7_acl1_1.png" alt="1" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u7/u7_acl1_1.png';" /><div class="text-xs font-extrabold text-emerald-700 mt-1">1</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u7/u7_acl1_2.png" alt="2" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u7/u7_acl1_2.png';" /><div class="text-xs font-extrabold text-emerald-700 mt-1">2</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u7/u7_acl1_3.png" alt="3" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u7/u7_acl1_3.png';" /><div class="text-xs font-extrabold text-emerald-700 mt-1">3</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u7/u7_acl1_4.png" alt="4" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u7/u7_acl1_4.png';" /><div class="text-xs font-extrabold text-emerald-700 mt-1">4</div></div>
        <div class="bg-white p-1.5 rounded-lg border border-slate-200 text-center"><img src="assets/sgk_u7/u7_acl1_5.png" alt="5" class="w-full h-24 object-cover rounded" onerror="this.onerror=null; this.src='public/assets/sgk_u7/u7_acl1_5.png';" /><div class="text-xs font-extrabold text-emerald-700 mt-1">5</div></div>
      </div>
    </div>`,
    options: [
      { text: '1-c (picking up rubbish), 2-d (protecting endangered species), 3-b (cutting down trees), 4-e (saving water), 5-a (building a campfire) | Protect: 1, 2, 4', isCorrect: true },
      { text: '1-c, 2-d, 3-a, 4-e, 5-b | Protect: 1, 3, 5', isCorrect: false },
      { text: '1-e, 2-d, 3-b, 4-c, 5-a | Protect: 2, 3, 4', isCorrect: false },
      { text: '1-c, 2-b, 3-d, 4-e, 5-a | Protect: 1, 4, 5', isCorrect: false }
    ],
    explanation: 'Ex 1 trang 74 SGK: 1-c (nhặt rác), 2-d (bảo vệ động vật quý hiếm), 3-b (chặt phá cây), 4-e (tiết kiệm nước), 5-a (đốt lửa trại). Các hành động bảo vệ môi trường là 1, 2, 4.'
  },
  {
    id: 'en_u7_vocab_7', exKey: 'vocabulary', exTitle: 'Từ vựng • Hệ sinh thái & Hành động xanh', sourcePages: [76],
    questionText: 'Match each term in column A with its definition in column B (A Closer Look 1 Ex 2): 1. ecosystem, 2. pollution, 3. habitat, 4. environmental protection, 5. endangered species.',
    options: [
      { text: '1-c, 2-a, 3-e, 4-b, 5-d', isCorrect: true },
      { text: '1-e, 2-a, 3-c, 4-b, 5-d', isCorrect: false },
      { text: '1-c, 2-b, 3-e, 4-a, 5-d', isCorrect: false },
      { text: '1-d, 2-a, 3-e, 4-b, 5-c', isCorrect: false }
    ],
    explanation: 'Ex 2 trang 74 SGK: 1-c (<em>ecosystem</em>: mối quan hệ giữa sinh vật và vật vô sinh trong khu vực); 2-a (<em>pollution</em>: làm bẩn nước/không khí/đất); 3-e (<em>habitat</em>: nơi sinh sống của động thực vật); 4-b (<em>environmental protection</em>: thực hành bảo vệ tự nhiên); 5-d (<em>endangered species</em>: loài đối mặt nguy cơ tuyệt chủng cao).'
  },
  {
    id: 'en_u7_vocab_8', exKey: 'vocabulary', exTitle: 'Từ vựng • Hệ sinh thái & Hành động xanh', sourcePages: [76],
    questionText: 'Complete the sentences (A Closer Look 1 Ex 3.1–3): (1) “People in my neighbourhood are doing a lot to save ________.” / (2) “Con Dao National Park provides a rich ________ for marine life.” / (3) “Forests help release oxygen and absorb ________; they also provide homes for many species.”',
    options: [
      { text: 'endangered species; habitat; carbon dioxide', isCorrect: true },
      { text: 'ecosystem; carbon dioxide; habitat', isCorrect: false },
      { text: 'endangered species; ecosystem; cutting down trees', isCorrect: false },
      { text: 'carbon dioxide; habitat; endangered species', isCorrect: false }
    ],
    explanation: '1. <em>save endangered species</em> (cứu các loài có nguy cơ tuyệt chủng); 2. <em>rich habitat</em> (môi trường sống phong phú); 3. <em>absorb carbon dioxide</em> (hấp thụ khí CO₂).'
  },
  {
    id: 'en_u7_vocab_9', exKey: 'vocabulary', exTitle: 'Từ vựng • Hệ sinh thái & Hành động xanh', sourcePages: [76],
    questionText: 'Complete the sentences (A Closer Look 1 Ex 3.4–5): (4) “________ is a serious environmental concern as it harms natural habitats.” / (5) “An ________ may be a whole forest, or a small pond, and it can be of any size.”',
    options: [
      { text: 'Cutting down trees; ecosystem', isCorrect: true },
      { text: 'Ecosystem; habitat', isCorrect: false },
      { text: 'Carbon dioxide; ecosystem', isCorrect: false },
      { text: 'Cutting down trees; endangered species', isCorrect: false }
    ],
    explanation: '4. <em>Cutting down trees</em> (việc chặt phá cây cối); 5. <em>An ecosystem</em> (một hệ sinh thái — có thể là cả khu rừng hoặc một cái ao nhỏ).'
  },
  {
    id: 'en_u7_phonetics_1', exKey: 'phonetics', exTitle: 'Phát âm • /bl/ và /kl/', sourcePages: [76],
    isAudioQuiz: true,
    questionText: 'Choose the word that contains the consonant blend <strong>/kl/</strong> (different from the /bl/ words in A Closer Look 1 Ex 4):',
    options: [
      { text: '<u>cl</u>ean', raw: 'clean', isCorrect: true },
      { text: '<u>bl</u>ock', raw: 'block', isCorrect: false },
      { text: '<u>bl</u>anket', raw: 'blanket', isCorrect: false },
      { text: 'pro<u>bl</u>em', raw: 'problem', isCorrect: false }
    ],
    explanation: '<strong>clean</strong> /kliːn/ có âm <strong>/kl/</strong>; <em>block, blanket, problem</em> có âm <strong>/bl/</strong>.'
  },
  {
    id: 'en_u7_phonetics_2', exKey: 'phonetics', exTitle: 'Phát âm • /bl/ và /kl/', sourcePages: [76],
    isAudioQuiz: true,
    questionText: 'Choose the word that contains the consonant blend <strong>/bl/</strong> (different from the /kl/ words in A Closer Look 1 Ex 4):',
    options: [
      { text: '<u>bl</u>ast', raw: 'blast', isCorrect: true },
      { text: '<u>cl</u>own', raw: 'clown', isCorrect: false },
      { text: '<u>cl</u>ub', raw: 'club', isCorrect: false },
      { text: '<u>cl</u>ear', raw: 'clear', isCorrect: false }
    ],
    explanation: '<strong>blast</strong> /blɑːst/ có âm <strong>/bl/</strong>; <em>clown, club, clear</em> có âm <strong>/kl/</strong>.'
  },
  {
    id: 'en_u7_phonetics_3', exKey: 'phonetics', exTitle: 'Phát âm • /bl/ và /kl/', sourcePages: [76],
    isAudioQuiz: true,
    questionText: 'In A Closer Look 1 (Ex 5.1–2): “Look! There are black clouds all over!” & “A truck blocked the way to the club.” Identify the /bl/ and /kl/ words in order.',
    options: [
      { text: '/bl/: black, blocked — /kl/: clouds, club', raw: 'black blocked clouds club', isCorrect: true },
      { text: '/bl/: clouds, club — /kl/: black, blocked', raw: 'clouds club black blocked', isCorrect: false },
      { text: '/bl/: black, club — /kl/: clouds, blocked', raw: 'black club', isCorrect: false },
      { text: 'All four words contain /kl/', raw: 'clouds', isCorrect: false }
    ],
    explanation: '<strong>black, blocked</strong> chứa âm <strong>/bl/</strong>; <strong>clouds, club</strong> chứa âm <strong>/kl/</strong>.'
  },
  {
    id: 'en_u7_phonetics_4', exKey: 'phonetics', exTitle: 'Phát âm • /bl/ và /kl/', sourcePages: [76],
    isAudioQuiz: true,
    questionText: 'In A Closer Look 1 (Ex 5.3–5): “The students painted the classroom blue.” / “The wind blew the clock down.” / “We cleaned up the environment after the blast.” Which words contain <strong>/bl/</strong>?',
    options: [
      { text: 'blue, blew, blast', raw: 'blue blew blast', isCorrect: true },
      { text: 'classroom, clock, cleaned', raw: 'classroom clock cleaned', isCorrect: false },
      { text: 'blue, clock, blast', raw: 'blue clock blast', isCorrect: false },
      { text: 'classroom, blew, cleaned', raw: 'classroom blew cleaned', isCorrect: false }
    ],
    explanation: '<em><strong>bl</strong>ue, <strong>bl</strong>ew, <strong>bl</strong>ast</em> chứa âm <strong>/bl/</strong>; <em><strong>cl</strong>assroom, <strong>cl</strong>ock, <strong>cl</strong>eaned</em> chứa âm <strong>/kl/</strong>.'
  },

  // ==========================================================
  // A CLOSER LOOK 2: GRAMMAR (Book pp. 75–76 / PDF pp. 77–78)
  // ==========================================================
  {
    id: 'en_u7_grammar_1', exKey: 'grammar', exTitle: 'Ngữ pháp • Câu phức & Mệnh đề thời gian', sourcePages: [77],
    questionText: 'Identify whether the underlined clause is an <strong>I.C</strong> (Independent Clause) or <strong>D.C</strong> (Dependent Clause) (A Closer Look 2 Ex 1.1–3):<br>(1) <u>I’ll wait for you here</u> until you get back.<br>(2) Make sure you lock the door <u>when you go out</u>.<br>(3) <u>You must get a permit</u> before you build a campfire at a national park.',
    options: [
      { text: '1-I.C, 2-D.C, 3-I.C', isCorrect: true },
      { text: '1-D.C, 2-I.C, 3-D.C', isCorrect: false },
      { text: '1-I.C, 2-I.C, 3-D.C', isCorrect: false },
      { text: '1-D.C, 2-D.C, 3-I.C', isCorrect: false }
    ],
    explanation: 'Mệnh đề trạng ngữ chỉ thời gian bắt đầu bằng liên từ (<em>when, before, until, while, as soon as...</em>) là mệnh đề phụ thuộc (<strong>D.C</strong>); mệnh đề còn lại đứng độc lập có nghĩa hoàn chỉnh là mệnh đề độc lập (<strong>I.C</strong>).'
  },
  {
    id: 'en_u7_grammar_2', exKey: 'grammar', exTitle: 'Ngữ pháp • Câu phức & Mệnh đề thời gian', sourcePages: [77],
    questionText: 'Identify I.C or D.C for the underlined clauses (A Closer Look 2 Ex 1.4–5):<br>(4) Don’t use too much water <u>while you are having a shower</u>.<br>(5) <u>As soon as my friends come</u>, we will pick up rubbish on the beach.',
    options: [
      { text: '4-D.C, 5-D.C', isCorrect: true },
      { text: '4-I.C, 5-I.C', isCorrect: false },
      { text: '4-D.C, 5-I.C', isCorrect: false },
      { text: '4-I.C, 5-D.C', isCorrect: false }
    ],
    explanation: 'Cả hai phần gạch chân đều bắt đầu bằng liên từ thời gian (<em>while</em> và <em>as soon as</em>) → đều là mệnh đề phụ thuộc (<strong>D.C</strong>).'
  },
  {
    id: 'en_u7_grammar_3', exKey: 'grammar', exTitle: 'Ngữ pháp • Câu phức & Mệnh đề thời gian', sourcePages: [77],
    questionText: 'Choose the correct time connector (A Closer Look 2 Ex 2.1–3):<br>(1) “I was not at home ________ he came to see me yesterday.”<br>(2) “We called the forest guard unit ________ we saw the bush fire.”<br>(3) “I went straight to the gym ________ I left home.”',
    options: [
      { text: '(1) when — (2) as soon as — (3) after', isCorrect: true },
      { text: '(1) until — (2) while — (3) before', isCorrect: false },
      { text: '(1) as soon as — (2) until — (3) while', isCorrect: false },
      { text: '(1) when — (2) until — (3) after', isCorrect: false }
    ],
    explanation: '(1) <em>when</em> (khi anh ấy đến); (2) <em>as soon as</em> (ngay khi thấy cháy rừng); (3) <em>after</em> (sau khi rời nhà).'
  },
  {
    id: 'en_u7_grammar_4', exKey: 'grammar', exTitle: 'Ngữ pháp • Câu phức & Mệnh đề thời gian', sourcePages: [77],
    questionText: 'Choose the correct time connector (A Closer Look 2 Ex 2.4–5):<br>(4) “You can stay with us ________ you find a suitable place to stay.”<br>(5) “We cleaned up everything at the campsite ________ we left.”',
    options: [
      { text: '(4) until — (5) before', isCorrect: true },
      { text: '(4) before — (5) until', isCorrect: false },
      { text: '(4) as soon as — (5) while', isCorrect: false },
      { text: '(4) until — (5) while', isCorrect: false }
    ],
    explanation: '(4) <em>until</em> (cho đến khi bạn tìm được chỗ ở phù hợp); (5) <em>before</em> (trước khi rời khu cắm trại).'
  },
  {
    id: 'en_u7_grammar_5', exKey: 'grammar', exTitle: 'Ngữ pháp • Câu phức & Mệnh đề thời gian', sourcePages: [77],
    questionText: 'Match the clauses to form complex sentences (A Closer Look 2 Ex 3.1–5): 1. We will clean up the beach | 2. Don’t forget to turn off the lights | 3. You have to show your ticket | 4. Can you help me lay the table | 5. Thomas Edison kept trying.',
    options: [
      { text: '1-b (as soon as it stops raining), 2-d (before you go out), 3-e (when you get on the train), 4-c (while I’m cooking the soup), 5-a (until he made a successful light bulb)', isCorrect: true },
      { text: '1-d, 2-b, 3-e, 4-c, 5-a', isCorrect: false },
      { text: '1-b, 2-e, 3-d, 4-c, 5-a', isCorrect: false },
      { text: '1-b, 2-d, 3-c, 4-e, 5-a', isCorrect: false }
    ],
    explanation: 'Ex 3 trang 75 SGK: 1-b, 2-d, 3-e, 4-c, 5-a.'
  },
  {
    id: 'en_u7_grammar_6', exKey: 'grammar', exTitle: 'Ngữ pháp • Ghép câu mệnh đề thời gian', sourcePages: [78],
    questionText: 'Combine each pair of sentences using the conjunction in brackets (A Closer Look 2 Ex 4.1–3):<br>(1) <em>I arrive at the station. I will call you right after.</em> (as soon as)<br>(2) <em>Many Vietnamese women wear conical hats. They work in the field.</em> (when)<br>(3) <em>My father taught me how to use the computer. Then he bought one for me.</em> (before)',
    options: [
      { text: '(1) I will call you as soon as I arrive at the station. | (2) Many Vietnamese women wear conical hats when they work in the field. | (3) My father taught me how to use the computer before he bought one for me.', isCorrect: true },
      { text: '(1) As soon as I will arrive, I call you. | (2) When many women wear conical hats, they work. | (3) Before my father taught me, he bought one for me.', isCorrect: false },
      { text: '(1) I arrive at the station as soon as I will call you. | (2) Many women wear conical hats, they work when. | (3) My father bought one before he taught me.', isCorrect: false },
      { text: '(1) I will call you right after as soon as I arrive. | (2) Many women work when wearing conical hats. | (3) My father taught me after he bought one.', isCorrect: false }
    ],
    explanation: 'Lưu ý: Trong mệnh đề trạng ngữ chỉ thời gian tương lai (sau <em>as soon as, when, before, until</em>), động từ chia <strong>hiện tại đơn</strong> (<em>as soon as I arrive</em>, không dùng <em>will arrive</em>).'
  },
  {
    id: 'en_u7_grammar_7', exKey: 'grammar', exTitle: 'Ngữ pháp • Ghép câu mệnh đề thời gian', sourcePages: [78],
    questionText: 'Combine each pair of sentences using the conjunction in brackets (A Closer Look 2 Ex 4.4–5):<br>(4) <em>Nick is reading a novel. Jack is reading a cartoon.</em> (while)<br>(5) <em>The tornado hit. There were only a few houses left standing.</em> (After)',
    options: [
      { text: '(4) Nick is reading a novel while Jack is reading a cartoon. | (5) After the tornado hit, there were only a few houses left standing.', isCorrect: true },
      { text: '(4) While Nick reads a novel, Jack is reading a cartoon. | (5) After there were only a few houses left standing, the tornado hit.', isCorrect: false },
      { text: '(4) Nick is reading a novel while Jack reads a cartoon. | (5) Before the tornado hit, only a few houses left standing.', isCorrect: false },
      { text: '(4) Nick reads while Jack reads. | (5) After the tornado hits, there were a few houses.', isCorrect: false }
    ],
    explanation: '(4) Hai hành động diễn ra song song ở hiện tại tiếp diễn → nối bằng <em>while</em>; (5) Bão quét qua trước, hậu quả xảy ra sau → <em>After the tornado hit, ...</em>'
  },

  // ==========================================================
  // COMMUNICATION (Book pp. 76–77 / PDF pp. 78–79)
  // ==========================================================
  {
    id: 'en_u7_comm_1', exKey: 'communication', exTitle: 'Giao tiếp • Hỏi làm rõ nghĩa (Clarification)', sourcePages: [78],
    questionText: 'In Everyday English (Communication Ex 1), which two questions does Mi use to ask Linda for clarification?',
    readingContext: U7_COMM_CLARIFICATION_DIALOGUE,
    options: [
      { text: '“What does ‘...’ mean?” and “And what do you mean by ‘...’?”', isCorrect: true },
      { text: '“Could you repeat that?” and “Do you agree with me?”', isCorrect: false },
      { text: '“How do you spell that?” and “Can I help you?”', isCorrect: false },
      { text: '“Why don’t we...?” and “In my opinion, ...”', isCorrect: false }
    ],
    explanation: 'Hai mẫu câu hỏi làm rõ nghĩa chuẩn Unit 7: <strong>What does ‘X’ mean?</strong> và <strong>What do you mean by ‘X’?</strong>'
  },
  {
    id: 'en_u7_comm_2', exKey: 'communication', exTitle: 'Giao tiếp • Ngày Trái Đất (Earth Day)', sourcePages: [78, 79],
    questionText: 'Read the Earth Day passage (Communication Ex 3). Which activities (1–5) do people do on Earth Day according to the passage: 1. picking up litter, 2. protecting endangered species, 3. planting trees, 4. buying green products, 5. helping neighbours?',
    readingContext: U7_EARTH_DAY_CONTEXT,
    options: [
      { text: '1, 2, 3, and 4 (NOT 5. helping neighbours)', isCorrect: true },
      { text: '1, 3, and 4 only', isCorrect: false },
      { text: 'All 1, 2, 3, 4, and 5', isCorrect: false },
      { text: '2, 4, and 5 only', isCorrect: false }
    ],
    explanation: 'Trong đoạn văn Earth Day trang 76 SGK có nhắc đến nhặt rác (1), bảo vệ thiên nhiên/động vật (2), trồng cây (3), mua sản phẩm xanh (4); không nhắc đến việc giúp hàng xóm (5).'
  },
  {
    id: 'en_u7_comm_3', exKey: 'communication', exTitle: 'Giao tiếp • Ngày Trái Đất (Earth Day)', sourcePages: [79],
    questionText: 'Match the Earth Day activities with their results (Communication Ex 4): 1. planting trees, 2. buying green products, 3. picking up litter, 4. turning off the lights.',
    readingContext: U7_EARTH_DAY_CONTEXT,
    options: [
      { text: '1-b (reducing global warming, protecting animal habitats), 2-d (improving our health, reducing pollution), 3-a (making our environment clean, reducing pollution), 4-c (saving electricity to save natural resources)', isCorrect: true },
      { text: '1-a, 2-d, 3-b, 4-c', isCorrect: false },
      { text: '1-b, 2-c, 3-a, 4-d', isCorrect: false },
      { text: '1-d, 2-b, 3-a, 4-c', isCorrect: false }
    ],
    explanation: 'Ex 4 trang 77 SGK: 1-b (trồng cây giảm nóng lên toàn cầu & bảo vệ môi trường sống), 2-d (mua đồ xanh tốt cho sức khỏe & giảm ô nhiễm), 3-a (nhặt rác làm sạch môi trường), 4-c (tắt đèn tiết kiệm điện).'
  },

  // ==========================================================
  // SKILLS 1: READING & SPEAKING (Book pp. 77–78 / PDF pp. 79–80)
  // ==========================================================
  {
    id: 'en_u7_reading_1', exKey: 'reading', exTitle: 'Đọc hiểu • Vườn quốc gia Côn Đảo', sourcePages: [79, 80],
    questionText: 'Look at the photo in Skills 1 (Ex 1), read the passage about Con Dao National Park, and choose the correct words (Ex 2.1–4): (1) 34 <em>national parks / nations’ parks</em>; (2) diverse <em>conservation / ecosystem</em>; (3) dugong is a(n) <em>dangerous / endangered</em> animal; (4) saving the <em>environment / small islands</em>.',
    readingContext: U7_CON_DAO_READING_CONTEXT,
    imageSrc: 'assets/sgk_u7/u7_s1_turtle.png',
    options: [
      { text: '1. national parks — 2. ecosystem — 3. endangered — 4. environment', isCorrect: true },
      { text: '1. nations’ parks — 2. conservation — 3. dangerous — 4. small islands', isCorrect: false },
      { text: '1. national parks — 2. ecosystem — 3. dangerous — 4. environment', isCorrect: false },
      { text: '1. national parks — 2. conservation — 3. endangered — 4. small islands', isCorrect: false }
    ],
    explanation: 'Ex 2 trang 78 SGK: 1. <em>national parks</em> (vườn quốc gia); 2. <em>ecosystem</em> (hệ sinh thái); 3. <em>endangered</em> (bị đe dọa tuyệt chủng — cá cúi/bò biển dugong); 4. <em>environment</em> (môi trường).'
  },
  {
    id: 'en_u7_reading_2', exKey: 'reading', exTitle: 'Đọc hiểu • Vườn quốc gia Côn Đảo', sourcePages: [79, 80],
    questionText: 'Read the passage again and choose A, B, or C (Skills 1 Ex 3.1–2): (1) Best title for the passage? (2) National parks are areas for ________.',
    readingContext: U7_CON_DAO_READING_CONTEXT,
    imageSrc: 'assets/sgk_u7/u7_s1_turtle.png',
    options: [
      { text: '(1) B. Con Dao National Park — (2) A. the protection of the environment', isCorrect: true },
      { text: '(1) A. National Parks in Viet Nam — (2) B. the management of marine life', isCorrect: false },
      { text: '(1) B. Con Dao National Park — (2) C. the sale of animal products', isCorrect: false },
      { text: '(1) C. The Protection of Wildlife — (2) A. the protection of the environment', isCorrect: false }
    ],
    explanation: '(1) Bài đọc tập trung giới thiệu VQG Côn Đảo → B; (2) Câu 2 đoạn 1: <em>“for the protection of the environment and wildlife”</em> → A.'
  },
  {
    id: 'en_u7_reading_3', exKey: 'reading', exTitle: 'Đọc hiểu • Vườn quốc gia Côn Đảo', sourcePages: [79, 80],
    questionText: 'Read the passage again (Skills 1 Ex 3.3–5): (3) Area of Con Dao National Park? (4) Con Dao National Park has many kinds of ________. (5) Which statement is NOT true?',
    readingContext: U7_CON_DAO_READING_CONTEXT,
    options: [
      { text: '(3) C. 20,000 hectares — (4) A. valuable plants — (5) C. Con Dao National Park’s mission is to help other national parks.', isCorrect: true },
      { text: '(3) A. 34 hectares — (4) B. ancient trees — (5) A. There are more and more national parks in the world.', isCorrect: false },
      { text: '(3) B. 16 hectares — (4) C. natural values — (5) B. Con Dao National Park is rich in animal species.', isCorrect: false },
      { text: '(3) C. 20,000 hectares — (4) B. ancient trees — (5) A. There are more and more national parks in the world.', isCorrect: false }
    ],
    explanation: '(3) Diện tích 20.000 ha (<em>20,000 hectares</em>); (4) Có nhiều loài gỗ quý và cây dược liệu (<em>valuable plants</em>; chỉ có 3 cây cổ thụ được gọi là Cây Di sản); (5) Sai là C vì nhiệm vụ của VQG là cứu loài quý hiếm và bảo vệ môi trường, không phải giúp các VQG khác.'
  },
  {
    id: 'en_u7_comm_4', exKey: 'communication', exTitle: 'Giao tiếp • Vườn quốc gia Vũ Quang', sourcePages: [80],
    questionText: 'Look at the fact box and photo of Vu Quang National Park (Skills 1 Speaking Ex 4). Which summary is completely accurate?',
    imageSrc: 'assets/sgk_u7/u7_s1_vu_quang.png',
    options: [
      { text: 'Located in Vu Quang District, Ha Tinh Province; opened in 2002; covers about 55,000 hectares; home to saolas, “black deer”, woods, and medicinal plants.', isCorrect: true },
      { text: 'Located in Ba Ria-Vung Tau; opened in 1993; covers 20,000 hectares; home to dugongs and sea turtles.', isCorrect: false },
      { text: 'Located in Ninh Binh Province; opened in 2002; covers 16,000 hectares; famous for pine trees.', isCorrect: false },
      { text: 'Located in Ha Tinh Province; opened in 1993; covers 55,000 square kilometres; home to polar bears.', isCorrect: false }
    ],
    explanation: 'Theo hộp thông tin trang 78 SGK: VQG Vũ Quang thuộc huyện Vũ Quang, Hà Tĩnh; thành lập năm 2002; diện tích khoảng 55.000 ha; có sao la, hươu đen, gỗ quý và cây dược liệu.'
  },

  // ==========================================================
  // SKILLS 2 WRITING, LOOKING BACK & PROJECT (Book pp. 79–81 / PDF pp. 81–83)
  // ==========================================================
  {
    id: 'en_u7_writing_1', exKey: 'writing', exTitle: 'Viết • Thông báo (Writing a Notice)', sourcePages: [81],
    questionText: 'Read the school notice (Skills 2 Ex 4) and match the headings (a–e) with numbers (1–5).',
    readingContext: U7_NOTICE_EXAMPLE_CONTEXT,
    options: [
      { text: '1-a (Name of institution), 2-c (Date of writing), 3-b (Body), 4-e (Contact details), 5-d (Author’s name and signature)', isCorrect: true },
      { text: '1-c, 2-a, 3-b, 4-d, 5-e', isCorrect: false },
      { text: '1-a, 2-b, 3-c, 4-e, 5-d', isCorrect: false },
      { text: '1-d, 2-c, 3-b, 4-e, 5-a', isCorrect: false }
    ],
    explanation: 'Bố cục chuẩn của một thông báo (Notice) trang 79 SGK: (1) Tên tổ chức/trường; (2) Ngày viết thông báo; (3) Nội dung chính (thời gian, địa điểm, chủ đề); (4) Thông tin liên hệ; (5) Chức danh, tên và chữ ký người viết.'
  },
  {
    id: 'en_u7_writing_2', exKey: 'writing', exTitle: 'Viết • Thông báo (Writing a Notice)', sourcePages: [82],
    questionText: 'Write a notice for the Go Green Club leader to invite students to a lecture on water pollution (Skills 2 Ex 5: Time: 2 p.m. – 4 p.m., 6 March; Place: School Grand Hall; Topic: Water pollution).',
    type: 'keypoint_checklist', totalPoints: 3,
    keypoints: [
      { pointNum: 1, title: 'Header & Purpose', template: 'Go Green Club — NOTICE — 12 January, 20... — {title}: {purpose}.', slots: [
        { id: 'title', expected: 'Lecture on Water Pollution', options: ['Lecture on Water Pollution', 'School Writing Contest', 'Annual Sports Day'] },
        { id: 'purpose', expected: 'Our club is organising a lecture on water pollution for all students to raise environmental awareness', options: ['Our club is organising a lecture on water pollution for all students to raise environmental awareness', 'Students must submit an essay by May', 'Everyone can bring pets to the school hall'] }
      ] },
      { pointNum: 2, title: 'Event Details', template: 'Time: {time} | Place: {place} | Topic: Water pollution.', slots: [
        { id: 'time', expected: '2 p.m. – 4 p.m., 6 March', options: ['2 p.m. – 4 p.m., 6 March', '8 a.m., 5 April', '7 p.m. – 9 p.m., 10 May'] },
        { id: 'place', expected: 'School Grand Hall', options: ['School Grand Hall', 'City Museum', 'Con Dao Island'] }
      ] },
      { pointNum: 3, title: 'Contact & Sign-off', template: 'If you have any questions, contact us at gogreen@school.vn — {author}.', slots: [{ id: 'author', expected: 'Club Leader, Nguyen Hong Mai', options: ['Club Leader, Nguyen Hong Mai', 'Head Teacher, Dr. Adam Sanders', 'Tour Guide, Minh Anh'] }] }
    ],
    fullSolution: '<strong>Thông báo mẫu chuẩn SGK:</strong><br><em>Go Green Club<br><strong>NOTICE</strong><br>12 January, 20…<br><strong>Lecture on Water Pollution</strong><br>Our club is organising a lecture on water pollution to help students understand its causes and how to reduce it. All students are invited to attend.<br><strong>Lecture details:</strong><br>Time: 2 p.m. – 4 p.m., 6 March<br>Place: School Grand Hall<br>Topic: Water pollution<br>If you have any questions, please contact us at 024-3855-1234 or email gogreenclub@school.edu.vn.<br>Club Leader<br>Nguyen Hong Mai</em>'
  },
  {
    id: 'en_u7_vocab_10', exKey: 'vocabulary', exTitle: 'Từ vựng • Ôn tập Looking Back', sourcePages: [82],
    questionText: 'Choose A, B, or C (Looking Back Ex 1.1–5): (1) Panda’s natural ________ is the bamboo forest. (2) Hundreds of ________ of plants and animals. (3) ________ the environment is everyone’s job. (4) ________ the consumption of single-use products. (5) ________ trees destroys wildlife habitats.',
    options: [
      { text: '1. A (habitat) — 2. C (species) — 3. B (Protecting) — 4. A (reduce) — 5. C (Cutting down)', isCorrect: true },
      { text: '1. B (ecosystem) — 2. A (styles) — 3. C (Keeping) — 4. B (encourage) — 5. B (Cleaning up)', isCorrect: false },
      { text: '1. A (habitat) — 2. B (classes) — 3. B (Protecting) — 4. C (raise) — 5. C (Cutting down)', isCorrect: false },
      { text: '1. C (area) — 2. C (species) — 3. A (Caring) — 4. A (reduce) — 5. A (Watering)', isCorrect: false }
    ],
    explanation: 'Looking Back Ex 1 trang 80 SGK: 1. <em>natural habitat</em>; 2. <em>species of plants and animals</em>; 3. <em>Protecting the environment</em>; 4. <em>reduce the consumption</em>; 5. <em>Cutting down trees</em>.'
  },
  {
    id: 'en_u7_vocab_11', exKey: 'vocabulary', exTitle: 'Từ vựng • Ôn tập Looking Back', sourcePages: [82],
    questionText: 'Complete the sentences (Looking Back Ex 2.1–5): (1) ________ can cause pollution. (2) Walk or cycle to reduce your ________. (3) By planting trees and ________, we improve our environment. (4) Humans are harming the ________ of bees. (5) Saolas and dugongs are ________.',
    options: [
      { text: 'littering; carbon footprint; picking up rubbish; habitat; endangered species', isCorrect: true },
      { text: 'picking up rubbish; habitat; littering; carbon footprint; endangered species', isCorrect: false },
      { text: 'littering; habitat; carbon footprint; endangered species; picking up rubbish', isCorrect: false },
      { text: 'endangered species; carbon footprint; picking up rubbish; littering; habitat', isCorrect: false }
    ],
    explanation: 'Looking Back Ex 2 trang 80 SGK: 1. <em>littering</em>, 2. <em>carbon footprint</em>, 3. <em>picking up rubbish</em>, 4. <em>habitat</em>, 5. <em>endangered species</em>.'
  },
  {
    id: 'en_u7_grammar_8', exKey: 'grammar', exTitle: 'Ngữ pháp • Sửa lỗi Looking Back', sourcePages: [83],
    questionText: 'Identify the underlined part (A, B, or C) that needs correction (Looking Back Ex 4.1–3):<br>(1) <u>As soon as</u> (A) it rains, I <u>go to</u> (B) school <u>by bus</u> (C).<br>(2) I learned <u>a lot</u> (A) about wildlife <u>until</u> (B) I visited Cuc Phuong National Park <u>last week</u> (C).<br>(3) You can’t <u>go out</u> (A) to play <u>before</u> (B) you <u>will finish</u> (C) your homework.',
    options: [
      { text: '1-A (As soon as → When / Whenever); 2-B (until → when); 3-C (will finish → finish)', isCorrect: true },
      { text: '1-B (go to → will go to); 2-A (a lot → many); 3-B (before → after)', isCorrect: false },
      { text: '1-C (by bus → by the bus); 2-C (last week → next week); 3-A (go out → going out)', isCorrect: false },
      { text: '1-A (As soon as → Until); 2-B (until → before); 3-C (will finish → finished)', isCorrect: false }
    ],
    explanation: '1. Thói quen lặp lại khi trời mưa dùng <em>When / Whenever</em> (không dùng <em>As soon as</em>); 2. Kể sự việc xảy ra lúc thăm VQG dùng <em>when</em>; 3. Trong mệnh đề thời gian sau <em>before</em> không dùng <em>will</em> → chia hiện tại đơn <em>finish</em>.'
  },
  {
    id: 'en_u7_grammar_9', exKey: 'grammar', exTitle: 'Ngữ pháp • Sửa lỗi Looking Back', sourcePages: [83],
    questionText: 'Identify the underlined part (A, B, or C) that needs correction (Looking Back Ex 4.4–5):<br>(4) Instead of <u>riding</u> (A) a motorbike, <u>walk</u> (B) or cycle <u>while</u> (C) you can.<br>(5) <u>How much</u> (A) power <u>do</u> (B) we <u>save</u> (C) this year for Earth Hour?',
    options: [
      { text: '4-C (while → when / whenever); 5-C (or B+C: do ... save → will ... save / are ... going to save)', isCorrect: true },
      { text: '4-A (riding → to ride); 5-A (How much → How many)', isCorrect: false },
      { text: '4-B (walk → walking); 5-B (do → did)', isCorrect: false },
      { text: '4-C (while → until); 5-A (How much → How often)', isCorrect: false }
    ],
    explanation: '4. Không dùng <em>while</em> với khả năng chung → đổi thành <em>when / whenever</em>. 5. <em>this year</em> (sự kiện Giờ Trái Đất sắp tới trong năm) → dùng tương lai <em>will ... save</em>.'
  },
  {
    id: 'en_u7_writing_3', exKey: 'writing', exTitle: 'Viết • Dự án Ô nhiễm địa phương', sourcePages: [83],
    questionText: 'Plan your Unit 7 Project “A serious pollution problem in my area” (Book p. 81).',
    type: 'keypoint_checklist', totalPoints: 3,
    keypoints: [
      { pointNum: 1, title: 'Problem Identification', template: 'Choose one local pollution issue and describe it: {issue}.', slots: [{ id: 'issue', expected: 'Air, water, or plastic pollution in our neighbourhood and its main causes (factories, traffic, littering)', options: ['Air, water, or plastic pollution in our neighbourhood and its main causes (factories, traffic, littering)', 'Popular tourist attractions in Alaska', 'Traditional food at Vietnamese weddings'] }] },
      { pointNum: 2, title: 'Impacts on Life', template: 'Explain the harmful effects: {effects}.', slots: [{ id: 'effects', expected: 'How it harms human health, wildlife habitats, and local ecosystems', options: ['How it harms human health, wildlife habitats, and local ecosystems', 'How many shops are in a shopping mall', 'What time the school bus leaves'] }] },
      { pointNum: 3, title: 'Practical Solutions', template: 'Suggest concrete actions for the poster: {solutions}.', slots: [{ id: 'solutions', expected: 'Practise the 3Rs, plant trees, stop littering, reduce single-use plastic, and save electricity', options: ['Practise the 3Rs, plant trees, stop littering, reduce single-use plastic, and save electricity', 'Buy more single-use plastic bottles every day', 'Leave lights on all night'] }] }
    ],
    fullSolution: 'Theo Project trang 81 SGK (PDF tr. 83), poster cần chọn 1 vấn đề ô nhiễm nghiêm trọng tại địa phương (không khí, nước, tiếng ồn, rác thải nhựa...), phân tích nguyên nhân – tác hại và đề xuất giải pháp cụ thể kèm hình ảnh minh họa.'
  }
];
