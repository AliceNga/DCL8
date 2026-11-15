/**
 * Tiếng Anh 8 Global Success – Ôn tập Học kì 1 (SGK & Bài tập)
 * 1. Từ vựng trọng tâm Học kì 1 dựa trên Glossary trang 138–139 (PDF tr. 138–139 / trang in 136–137: Units 1–6):
 *    - Phần 1 (vocab_meaning): Hiểu nghĩa của từ, định nghĩa Anh–Việt, phân biệt từ gần nghĩa / trái nghĩa.
 *    - Phần 2 (vocab_usage): Vận dụng từ trong câu, cụm từ cố định (collocations), giới từ đi kèm và từ loại.
 * 2. Ngữ pháp & Cụm từ ngữ pháp cần nhớ xuyên suốt Units 1–6:
 *    - Phần 3 (grammar_phrases): Các cụm từ ngữ pháp học sinh bắt buộc nhớ từ Unit 1 đến Unit 6 + Sổ tay tương tác.
 *    - Phần 4 (grammar_practice): Bài tập vận dụng tổng hợp & sửa lỗi sai ngữ pháp Units 1–6.
 * 3. Review 2 (Units 4 – 5 – 6, PDF tr. 72–73 / SGK tr. 70–71):
 *    - Phần 5 (review2_language): Pronunciation, Vocabulary & Grammar tr. 72 PDF.
 *    - Phần 6 (review2_skills): Reading (Spring Fair), Speaking, Listening (Track 39) & Writing (Respect for elders) tr. 73 PDF.
 */

const HK1_VOCAB_REFERENCE_CARD = `<div class="rounded-xl bg-emerald-50/70 border border-emerald-200 p-3.5 text-xs sm:text-sm leading-relaxed space-y-1.5">
  <div class="font-extrabold text-emerald-800 text-xs uppercase tracking-wider">Glossary Học kì 1 • Sách giáo khoa trang 138–139 (PDF)</div>
  <p class="text-slate-700">Hệ thống từ vựng cốt lõi từ <strong>Unit 1 đến Unit 6</strong> giúp em nắm chắc cả <strong>nghĩa của từ</strong> lẫn <strong>cách vận dụng vào ngữ cảnh thực tế</strong>.</p>
</div>`;

const HK1_GRAMMAR_OVERVIEW_CARD = `<div class="rounded-xl bg-indigo-50/70 border border-indigo-200 p-3.5 text-xs sm:text-sm leading-relaxed space-y-1.5">
  <div class="font-extrabold text-indigo-800 text-xs uppercase tracking-wider">Trọng tâm Ngữ pháp Học kì 1 • Units 1–6</div>
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700">
    <div><strong>• Unit 1:</strong> Động từ / cụm yêu ghét + <em>V-ing / to V</em></div>
    <div><strong>• Unit 2:</strong> So sánh hơn của trạng từ (<em>adv-er / more adv + than</em>)</div>
    <div><strong>• Unit 3:</strong> Câu đơn &amp; Câu ghép (<em>, FANBOYS</em> &amp; <em>; however/therefore/otherwise,</em>)</div>
    <div><strong>• Unit 4:</strong> Câu hỏi <em>Yes/No &amp; Wh-</em>; Danh từ đếm được / không đếm được &amp; Lượng từ</div>
    <div><strong>• Unit 5:</strong> Mạo từ <em>a / an / the / Ø (zero article)</em> &amp; Cụm từ phong tục, truyền thống</div>
    <div><strong>• Unit 6:</strong> Tương lai đơn (<em>will / won’t</em>), Câu điều kiện loại 1 (<em>If / Unless</em>) &amp; <em>Sure. / Yes, certainly.</em></div>
  </div>
</div>`;

const REV2_LANG_EX2_TABLE = `<div class="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-xs sm:text-sm">
  <div class="font-extrabold text-indigo-700 text-xs uppercase tracking-wider mb-2">Review 2 • Language Ex 2 (tr. 70 SGK / tr. 72 PDF): Match A with B</div>
  <div class="grid grid-cols-2 gap-2">
    <div class="rounded-lg bg-white border border-orange-200 p-2.5 space-y-1">
      <div class="font-extrabold text-orange-700 text-center border-b border-orange-100 pb-1">A</div>
      <div>1. weave</div>
      <div>2. chase away</div>
      <div>3. harvest</div>
      <div>4. overlook</div>
      <div>5. make</div>
    </div>
    <div class="rounded-lg bg-white border border-orange-200 p-2.5 space-y-1">
      <div class="font-extrabold text-orange-700 text-center border-b border-orange-100 pb-1">B</div>
      <div>a. terraced fields</div>
      <div>b. crops</div>
      <div>c. crafts</div>
      <div>d. clothing</div>
      <div>e. bad spirits</div>
    </div>
  </div>
</div>`;

const REV2_SPRING_FAIR_CONTEXT = `<div class="rounded-xl bg-emerald-50/60 border border-emerald-200 p-4 text-xs sm:text-sm leading-relaxed space-y-2.5">
  <div class="font-extrabold text-emerald-800 text-xs uppercase tracking-wider">Review 2 • Skills Reading Ex 1 (tr. 71 SGK / tr. 73 PDF)</div>
  <div class="font-black text-emerald-700 text-base">SPRING FAIR (January 16 – 25)</div>
  <div><strong>Location:</strong> Viet Nam National Village for Ethnic Culture and Tourism</div>
  <p class="text-slate-700">The fair offers opportunities for tourists to learn about the life of ethnic people in Viet Nam.</p>
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
    <div class="rounded-lg bg-white border border-emerald-200 p-2.5">
      <div class="font-bold text-slate-900">Ethnic Markets <span class="text-xs font-normal text-emerald-700">(January 16 – 25)</span></div>
      <p class="text-xs text-slate-600 mt-0.5">Exhibition of specialities of many ethnic groups featuring vegetables, flowers, crafts, and more.</p>
    </div>
    <div class="rounded-lg bg-white border border-emerald-200 p-2.5">
      <div class="font-bold text-slate-900">Photo Exhibition <span class="text-xs font-normal text-emerald-700">(January 16 – 25)</span></div>
      <p class="text-xs text-slate-600 mt-0.5">Photos showing the daily activities of ethnic people in their villages.</p>
    </div>
    <div class="rounded-lg bg-white border border-emerald-200 p-2.5">
      <div class="font-bold text-slate-900">Performances <span class="text-xs font-normal text-emerald-700">(January 17 and 24)</span></div>
      <p class="text-xs text-slate-600 mt-0.5">More than 20 performances demonstrating various traditional songs and dances.</p>
    </div>
    <div class="rounded-lg bg-white border border-emerald-200 p-2.5">
      <div class="font-bold text-slate-900">Childhood Fun <span class="text-xs font-normal text-emerald-700">(January 17 – 18 and 24 – 25)</span></div>
      <p class="text-xs text-slate-600 mt-0.5">A great day out for the family. Children can have fun taking part in traditional folk games and make handicrafts with the help of local artisans.</p>
    </div>
    <div class="rounded-lg bg-white border border-emerald-200 p-2.5 sm:col-span-2">
      <div class="font-bold text-slate-900">A Pottery Village <span class="text-xs font-normal text-emerald-700">(January 17 – 18 and 24 – 25)</span></div>
      <p class="text-xs text-slate-600 mt-0.5">An introduction to pottery making by artisans from Bau Truc pottery village.</p>
    </div>
  </div>
</div>`;

const REV2_LISTENING_CONTEXT = `<div class="rounded-xl bg-amber-50/70 border border-amber-200 p-3.5 text-xs sm:text-sm leading-relaxed space-y-1.5">
  <div class="font-extrabold text-amber-800 text-xs uppercase tracking-wider">Review 2 • Skills Listening Ex 3 (tr. 71 SGK / tr. 73 PDF • Track 39)</div>
  <p class="text-slate-700 italic">Listen to Phong talking about life in the countryside and complete each sentence with ONE word:</p>
  <ol class="list-decimal pl-5 space-y-1 text-slate-800">
    <li>Phong always spends his summer ________ with his grandparents.</li>
    <li>He likes the ________ games the children play.</li>
    <li>The villagers sell their home-grown ________.</li>
    <li>They buy food and other ________ things.</li>
    <li>At the market, the villagers ________ and talk.</li>
  </ol>
</div>`;

const REV2_WRITING_CLUES_CONTEXT = `<div class="rounded-xl bg-sky-50/70 border border-sky-200 p-3.5 text-xs sm:text-sm leading-relaxed space-y-1.5">
  <div class="font-extrabold text-sky-800 text-xs uppercase tracking-wider">Review 2 • Skills Writing Ex 4 (tr. 71 SGK / tr. 73 PDF) • Respect for elders</div>
  <ol class="list-decimal pl-5 space-y-1 text-slate-800 font-medium">
    <li>Many / Vietnamese families / teach / children / respect elders.</li>
    <li>There / many ways / show / respects.</li>
    <li>You / give up seat / or offer / carry something heavy / elders.</li>
    <li>You / listen / not talk back / elders / speak.</li>
    <li>At mealtimes / children should not / start eat / before / elders do.</li>
  </ol>
</div>`;

window.ENGLISH_HK1_SGK_DATABASE = [
  // =========================================================================
  // PHẦN 1: TỪ VỰNG – HIỂU NGHĨA CỦA TỪ (GLOSSARY TRANG 138–139: UNITS 1–5)
  // =========================================================================
  {
    id: 'en_hk1_vm_1',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 138–139)',
    sourcePages: [138],
    questionText: 'In Unit 1 (Glossary p. 138), what does the verb <strong>“detest”</strong> (/dɪˈtest/) mean?',
    readingContext: HK1_VOCAB_REFERENCE_CARD,
    options: [
      { text: 'To hate something very much (căm ghét)', isCorrect: true },
      { text: 'To like or enjoy something very much (mến, thích)', isCorrect: false },
      { text: 'To keep in good physical condition (giữ dáng)', isCorrect: false },
      { text: 'To bend something like paper (gấp, gập)', isCorrect: false }
    ],
    explanation: 'Trong Glossary Unit 1 (tr. 138): <strong>detest (v)</strong> /dɪˈtest/ = <em>căm ghét</em> (trái nghĩa với <em>fancy / adore / be fond of</em>).'
  },
  {
    id: 'en_hk1_vm_2',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 138–139)',
    sourcePages: [138],
    questionText: 'Which word in Unit 1 (Glossary p. 138) means <strong>“causing pain or suffering intentionally; unkind”</strong> (độc ác)?',
    options: [
      { text: 'cruel (adj)', isCorrect: true },
      { text: 'crazy (adj)', isCorrect: false },
      { text: 'keen (adj)', isCorrect: false },
      { text: 'fond (adj)', isCorrect: false }
    ],
    explanation: '<strong>cruel (adj)</strong> /ˈkruːəl/ = <em>độc ác</em>. Các từ còn lại: <em>crazy</em> (rất thích, quá say mê), <em>keen</em> (say mê, ham thích), <em>fond</em> (mến, thích).'
  },
  {
    id: 'en_hk1_vm_3',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 138–139)',
    sourcePages: [138],
    questionText: 'Match the Unit 1 Glossary words with their Vietnamese meanings: <strong>(1) balance</strong>, <strong>(2) bracelet</strong>, <strong>(3) muscle</strong>, <strong>(4) kit</strong>.',
    options: [
      { text: '(1) sự thăng bằng – (2) vòng đeo tay – (3) cơ bắp – (4) bộ đồ nghề', isCorrect: true },
      { text: '(1) bộ đồ nghề – (2) cơ bắp – (3) vòng đeo tay – (4) sự thăng bằng', isCorrect: false },
      { text: '(1) sự thăng bằng – (2) câu đố – (3) cơ bắp – (4) khu nghỉ dưỡng', isCorrect: false },
      { text: '(1) thời gian rảnh – (2) vòng đeo tay – (3) nghệ thuật gấp giấy – (4) bộ đồ nghề', isCorrect: false }
    ],
    explanation: 'Glossary Unit 1 (tr. 138): <em>balance (n)</em> = sự thăng bằng/cân bằng; <em>bracelet (n)</em> = vòng đeo tay; <em>muscle (n)</em> = cơ bắp; <em>kit (n)</em> = bộ đồ nghề.'
  },
  {
    id: 'en_hk1_vm_4',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 138–139)',
    sourcePages: [138],
    questionText: 'What is the Japanese art of paper folding called in Unit 1 (Glossary p. 138), and which verb describes bending the paper?',
    options: [
      { text: 'origami (n) – fold (v)', isCorrect: true },
      { text: 'DIY (n) – message (v)', isCorrect: false },
      { text: 'puzzle (n) – prefer (v)', isCorrect: false },
      { text: 'snowboarding (n) – fancy (v)', isCorrect: false }
    ],
    explanation: '<strong>origami (n)</strong> /ˌɒrɪˈɡɑːmi/ = <em>nghệ thuật gấp giấy Nhật Bản</em>; <strong>fold (v)</strong> /fəʊld/ = <em>gấp, gập</em>.'
  },
  {
    id: 'en_hk1_vm_5',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 138–139)',
    sourcePages: [138],
    questionText: 'In Unit 1 (Glossary p. 138), which expression means <strong>“to continue communicating with someone”</strong> (giữ liên lạc với ai), and which means <strong>“to keep fit and healthy”</strong> (giữ dáng)?',
    options: [
      { text: 'keep in touch – stay in shape', isCorrect: true },
      { text: 'stay in shape – keep in touch', isCorrect: false },
      { text: 'do DIY – hang out', isCorrect: false },
      { text: 'be fond of – be keen on', isCorrect: false }
    ],
    explanation: '<strong>keep in touch</strong> /kiːp ɪn tʌtʃ/ = <em>giữ liên lạc (với ai)</em>; <strong>stay in shape</strong> /steɪ ɪn ʃeɪp/ = <em>giữ dáng</em>.'
  },
  {
    id: 'en_hk1_vm_6',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 138–139)',
    sourcePages: [138],
    questionText: 'In Unit 2 (Glossary p. 138), what is a <strong>“combine harvester”</strong> (/ˈkɒmbaɪn ˈhɑːvɪstə/)?',
    options: [
      { text: 'A large farm machine that cuts and collects crops (máy gặt đập liên hợp)', isCorrect: true },
      { text: 'A boat that carries people and vehicles across a river (phà)', isCorrect: false },
      { text: 'A tall tower with a bright light for ships at sea (ngọn hải đăng)', isCorrect: false },
      { text: 'An area of land where fruit trees grow (vườn cây ăn quả)', isCorrect: false }
    ],
    explanation: '<strong>combine harvester</strong> = <em>máy gặt đập liên hợp</em>. Các từ còn lại: <em>ferry (n)</em> = phà; <em>lighthouse (n)</em> = đèn biển/hải đăng; <em>orchard (n)</em> = vườn cây ăn quả.'
  },
  {
    id: 'en_hk1_vm_7',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 138–139)',
    sourcePages: [138],
    questionText: 'Which pair of Unit 2 verbs (Glossary p. 138) are opposites: putting goods onto a vehicle vs taking goods off a vehicle?',
    options: [
      { text: 'load (v) vs unload (v)', isCorrect: true },
      { text: 'plough (v) vs cultivate (v)', isCorrect: false },
      { text: 'herd (v) vs feed (v)', isCorrect: false },
      { text: 'catch (v) vs stretch (v)', isCorrect: false }
    ],
    explanation: '<strong>load (v)</strong> /ləʊd/ = <em>chất, chở</em>; <strong>unload (v)</strong> /ˌʌnˈləʊd/ = <em>dỡ hàng</em>.'
  },
  {
    id: 'en_hk1_vm_8',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 138–139)',
    sourcePages: [138],
    questionText: 'In Unit 2 (Glossary p. 138), match the adjectives with their meanings: <strong>(1) hospitable</strong>, <strong>(2) picturesque</strong>, <strong>(3) vast</strong>, <strong>(4) well-trained</strong>.',
    options: [
      { text: '(1) mến khách – (2) đẹp, hấp dẫn (phong cảnh) – (3) rộng lớn, mênh mông – (4) lành nghề, có tay nghề', isCorrect: true },
      { text: '(1) rộng lớn – (2) mến khách – (3) lành nghề – (4) đẹp, hấp dẫn', isCorrect: false },
      { text: '(1) mến khách – (2) có tay nghề – (3) đẹp như tranh – (4) mênh mông', isCorrect: false },
      { text: '(1) thân thiện – (2) trưởng thành – (3) tập trung – (4) thú vị', isCorrect: false }
    ],
    explanation: 'Glossary Unit 2 (tr. 138): <em>hospitable</em> = mến khách, hiếu khách; <em>picturesque</em> = đẹp, hấp dẫn (phong cảnh); <em>vast</em> = rộng lớn, mênh mông, bao la; <em>well-trained</em> = lành nghề, có tay nghề.'
  },
  {
    id: 'en_hk1_vm_9',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 138–139)',
    sourcePages: [138],
    questionText: 'Which Unit 2 noun (Glossary p. 138) means <strong>“a flooded field where rice is grown”</strong>, and which means <strong>“a local food or product that a place is famous for”</strong>?',
    options: [
      { text: 'paddy field (n) – speciality (n)', isCorrect: true },
      { text: 'orchard (n) – cattle (n)', isCorrect: false },
      { text: 'crop (n) – harvest (n)', isCorrect: false },
      { text: 'ferry (n) – lighthouse (n)', isCorrect: false }
    ],
    explanation: '<strong>paddy field (n)</strong> /ˈpædi fiːld/ = <em>ruộng lúa</em>; <strong>speciality (n)</strong> /ˌspeʃiˈæləti/ = <em>đặc sản</em>.'
  },
  {
    id: 'en_hk1_vm_10',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 138–139)',
    sourcePages: [138],
    questionText: 'In Unit 2 (Glossary p. 138), what do the farm verbs <strong>cultivate, herd, plough, dry, milk</strong> mean respectively?',
    options: [
      { text: 'trồng trọt – chăn giữ vật nuôi – cày – phơi/sấy khô – vắt sữa', isCorrect: true },
      { text: 'thu hoạch – cho ăn – kéo dài – câu cá – chất hàng', isCorrect: false },
      { text: 'chăn giữ vật nuôi – trồng trọt – phơi khô – cày – dỡ hàng', isCorrect: false },
      { text: 'cày – vắt sữa – trồng trọt – chăn giữ – phơi khô', isCorrect: false }
    ],
    explanation: '<strong>cultivate</strong> = trồng trọt; <strong>herd</strong> = chăn giữ vật nuôi; <strong>plough</strong> = cày (thửa ruộng); <strong>dry</strong> = phơi khô, sấy khô; <strong>milk</strong> = vắt sữa.'
  },
  {
    id: 'en_hk1_vm_11',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 138–139)',
    sourcePages: [138, 139],
    questionText: 'In Unit 3 (Glossary p. 138–139), what is the meaning of <strong>“browse”</strong> (/braʊz/) and <strong>“log (on to)”</strong> (/lɒɡ ɒn tə/)?',
    options: [
      { text: 'browse: đọc lướt, tìm (trên mạng) | log (on to): đăng nhập', isCorrect: true },
      { text: 'browse: tải lên | log (on to): kết nối', isCorrect: false },
      { text: 'browse: đăng nhập | log (on to): bắt nạt', isCorrect: false },
      { text: 'browse: tập trung | log (on to): thông báo', isCorrect: false }
    ],
    explanation: 'Glossary Unit 3: <strong>browse (v)</strong> = đọc lướt, tìm (trên mạng); <strong>log (on to) (v)</strong> = đăng nhập; <strong>upload (v)</strong> = tải lên.'
  },
  {
    id: 'en_hk1_vm_12',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 138–139)',
    sourcePages: [138, 139],
    questionText: 'Which Unit 3 adjective (Glossary p. 139) means <strong>“easy for ordinary people to use and understand”</strong> (thân thiện với người dùng, dễ dùng)?',
    options: [
      { text: 'user-friendly (adj)', isCorrect: true },
      { text: 'enjoyable (adj)', isCorrect: false },
      { text: 'mature (adj)', isCorrect: false },
      { text: 'focused (adj)', isCorrect: false }
    ],
    explanation: '<strong>user-friendly (adj)</strong> /ˌjuːzə ˈfrendli/ (tr. 139) = <em>thân thiện với người dùng, dễ dùng</em>.'
  },
  {
    id: 'en_hk1_vm_13',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 138–139)',
    sourcePages: [138],
    questionText: 'In Unit 3 (Glossary p. 138), which word means <strong>“a person of the same age or status as you”</strong> (người ngang hàng, bạn đồng lứa)?',
    options: [
      { text: 'peer (n)', isCorrect: true },
      { text: 'forum (n)', isCorrect: false },
      { text: 'session (n)', isCorrect: false },
      { text: 'account (n)', isCorrect: false }
    ],
    explanation: '<strong>peer (n)</strong> /pɪə/ = <em>người ngang hàng, bạn đồng lứa</em> (thường gặp trong cụm <em>peer pressure</em> = áp lực đồng trang lứa).'
  },
  {
    id: 'en_hk1_vm_14',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 138–139)',
    sourcePages: [138],
    questionText: 'Match the Unit 3 words (Glossary p. 138): <strong>(1) expectation</strong>, <strong>(2) notification</strong>, <strong>(3) schoolwork</strong>, <strong>(4) session</strong>.',
    options: [
      { text: '(1) sự mong chờ, kì vọng – (2) sự thông báo – (3) bài làm trên lớp – (4) tiết học', isCorrect: true },
      { text: '(1) áp lực – (2) diễn đàn – (3) tiết học – (4) bài làm trên lớp', isCorrect: false },
      { text: '(1) sự thông báo – (2) sự mong chờ – (3) tài khoản – (4) giữa kì', isCorrect: false },
      { text: '(1) sự bắt nạt – (2) sự thông báo – (3) phương tiện truyền thông – (4) tiết học', isCorrect: false }
    ],
    explanation: 'Glossary Unit 3 (tr. 138): <em>expectation</em> = sự mong chờ, kì vọng; <em>notification</em> = sự thông báo; <em>schoolwork</em> = bài làm trên lớp; <em>session</em> = tiết học.'
  },
  {
    id: 'en_hk1_vm_15',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 138–139)',
    sourcePages: [138],
    questionText: 'In Unit 3 (Glossary p. 138), what is the difference in part of speech and meaning between <strong>“bully”</strong>, <strong>“bullying”</strong>, and <strong>“mature”</strong>?',
    options: [
      { text: 'bully (v): bắt nạt | bullying (n): sự bắt nạt | mature (adj): chín chắn, trưởng thành', isCorrect: true },
      { text: 'bully (n): sự bắt nạt | bullying (adj): trưởng thành | mature (v): bắt nạt', isCorrect: false },
      { text: 'bully (adj): căng thẳng | bullying (v): kết nối | mature (adj): giữa kì', isCorrect: false },
      { text: 'bully (v): tập trung | bullying (n): áp lực | mature (adj): thú vị', isCorrect: false }
    ],
    explanation: '<strong>bully (v)</strong> = bắt nạt; <strong>bullying (n)</strong> = sự bắt nạt; <strong>mature (adj)</strong> /məˈtʃʊə/ = chín chắn, trưởng thành.'
  },
  {
    id: 'en_hk1_vm_16',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 138–139)',
    sourcePages: [139],
    questionText: 'In Unit 4 (Glossary p. 139), distinguish <strong>“communal house”</strong> (/kəˈmjuːnl haʊs/) from <strong>“stilt house”</strong> (/stɪlt haʊs/).',
    options: [
      { text: 'communal house: nhà rông, nhà sinh hoạt cộng đồng | stilt house: nhà sàn', isCorrect: true },
      { text: 'communal house: nhà sàn | stilt house: nhà rông, nhà sinh hoạt cộng đồng', isCorrect: false },
      { text: 'communal house: cầu thang bộ | stilt house: cột nhà bằng gỗ', isCorrect: false },
      { text: 'communal house: vùng cao nguyên | stilt house: ruộng bậc thang', isCorrect: false }
    ],
    explanation: 'Glossary Unit 4 (tr. 139): <strong>communal house</strong> = <em>nhà rông, nhà sinh hoạt cộng đồng</em>; <strong>stilt house</strong> = <em>nhà sàn</em>.'
  },
  {
    id: 'en_hk1_vm_17',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 138–139)',
    sourcePages: [139],
    questionText: 'In Unit 4 (Glossary p. 139), what do <strong>post (n)</strong>, <strong>staircase (n)</strong>, <strong>wooden (adj)</strong>, and <strong>overlook (v)</strong> mean?',
    options: [
      { text: 'post: cột – staircase: cầu thang bộ – wooden: bằng gỗ – overlook: nhìn ra, đối diện', isCorrect: true },
      { text: 'post: tượng – staircase: cột – wooden: có hình bậc thang – overlook: dệt, đan', isCorrect: false },
      { text: 'post: đất trồng – staircase: cầu thang bộ – wooden: dân gian – overlook: chăn nuôi', isCorrect: false },
      { text: 'post: cột – staircase: đặc điểm – wooden: bằng gỗ – overlook: tôn kính', isCorrect: false }
    ],
    explanation: 'Glossary Unit 4 (tr. 139): <em>post (n)</em> = cột; <em>staircase (n)</em> = cầu thang bộ; <em>wooden (adj)</em> = bằng gỗ; <em>overlook (v)</em> = nhìn ra, đối diện.'
  },
  {
    id: 'en_hk1_vm_18',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 138–139)',
    sourcePages: [139],
    questionText: 'Which Unit 4 words (Glossary p. 139) mean <strong>“farm animals”</strong> (gia súc), <strong>“to look after animals until they grow up”</strong> (chăn nuôi), and <strong>“earth in which plants grow”</strong> (đất trồng)?',
    options: [
      { text: 'livestock (n) – raise (v) – soil (n)', isCorrect: true },
      { text: 'crop (n) – weave (v) – highland (n)', isCorrect: false },
      { text: 'minority (n) – harvest (n) – feature (n)', isCorrect: false },
      { text: 'cattle (n) – overlook (v) – statue (n)', isCorrect: false }
    ],
    explanation: 'Glossary Unit 4 (tr. 139): <strong>livestock (n)</strong> = gia súc; <strong>raise (v)</strong> = chăn nuôi; <strong>soil (n)</strong> = đất trồng.'
  },
  {
    id: 'en_hk1_vm_19',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 138–139)',
    sourcePages: [139],
    questionText: 'In Unit 4 (Glossary p. 139), match: <strong>(1) flute</strong>, <strong>(2) gong</strong>, <strong>(3) costume</strong>, <strong>(4) folk (adj)</strong>.',
    options: [
      { text: '(1) cái sáo – (2) cái cồng/chiêng – (3) trang phục – (4) thuộc về dân gian, truyền thống', isCorrect: true },
      { text: '(1) cái cồng/chiêng – (2) cái sáo – (3) tượng – (4) có hình bậc thang', isCorrect: false },
      { text: '(1) cái sáo – (2) đèn lồng – (3) trang phục – (4) dân tộc thiểu số', isCorrect: false },
      { text: '(1) tượng – (2) cái cồng/chiêng – (3) nét đặc điểm – (4) truyền thống', isCorrect: false }
    ],
    explanation: 'Glossary Unit 4 (tr. 139): <em>flute</em> = cái sáo (nhạc cụ); <em>gong</em> = cái cồng, cái chiêng; <em>costume</em> = trang phục; <em>folk (adj)</em> = thuộc về dân gian, truyền thống.'
  },
  {
    id: 'en_hk1_vm_20',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 138–139)',
    sourcePages: [139],
    questionText: 'In Unit 4 (Glossary p. 139), what do <strong>terraced (adj)</strong>, <strong>weave (v)</strong>, <strong>ethnic group</strong>, and <strong>minority (n)</strong> mean?',
    options: [
      { text: 'terraced: có hình bậc thang | weave: dệt, đan, kết lại | ethnic group: nhóm dân tộc | minority: dân tộc thiểu số', isCorrect: true },
      { text: 'terraced: vùng cao nguyên | weave: chăn nuôi | ethnic group: đặc điểm | minority: gia súc', isCorrect: false },
      { text: 'terraced: bằng gỗ | weave: gấp giấy | ethnic group: nhóm dân tộc | minority: duyên hải', isCorrect: false },
      { text: 'terraced: có hình bậc thang | weave: nhìn ra | ethnic group: nghi lễ | minority: dân tộc thiểu số', isCorrect: false }
    ],
    explanation: 'Glossary Unit 4 (tr. 139): <strong>terraced (adj)</strong> = có hình bậc thang; <strong>weave (v)</strong> = dệt, đan, kết lại; <strong>ethnic (adj) (group)</strong> = (nhóm) dân tộc; <strong>minority (n)</strong> = dân tộc thiểu số.'
  },
  {
    id: 'en_hk1_vm_21',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 138–139)',
    sourcePages: [139],
    questionText: 'In Unit 5 (Glossary p. 139), match the festive items: <strong>(1) bamboo pole</strong>, <strong>(2) ornamental tree</strong>, <strong>(3) lantern</strong>, <strong>(4) decorative (adj)</strong>.',
    options: [
      { text: '(1) cây nêu – (2) cây cảnh – (3) đèn lồng – (4) có tính trang trí, để trang trí', isCorrect: true },
      { text: '(1) cây cảnh – (2) cây nêu – (3) đồ thờ cúng – (4) thuộc miền ven biển', isCorrect: false },
      { text: '(1) cây nêu – (2) cốm – (3) đèn lồng – (4) nghi thức, nghi lễ', isCorrect: false },
      { text: '(1) con cá chép – (2) cây cảnh – (3) đèn biển – (4) trang trí', isCorrect: false }
    ],
    explanation: 'Glossary Unit 5 (tr. 139): <em>bamboo pole</em> = cây nêu; <em>ornamental tree</em> = cây cảnh; <em>lantern</em> = đèn lồng; <em>decorative (adj)</em> = có tính trang trí, để trang trí.'
  },
  {
    id: 'en_hk1_vm_22',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 138–139)',
    sourcePages: [139],
    questionText: 'In Unit 5 (Glossary p. 139), which set correctly defines <strong>ceremony, offering, worship, pray, monk</strong>?',
    options: [
      { text: 'nghi thức/nghi lễ – đồ thờ cúng – thờ phụng/tôn kính – cầu nguyện/lễ bái – nhà sư', isCorrect: true },
      { text: 'cuộc sum họp – đồ thờ cúng – ngưỡng mộ – thả – thí sinh', isCorrect: false },
      { text: 'nghi thức/nghi lễ – cốm – cầu nguyện – thờ phụng – người đi xem lễ hội', isCorrect: false },
      { text: 'phép tắc ăn uống – đồ thờ cúng – xua đuổi – cầu nguyện – nhà sư', isCorrect: false }
    ],
    explanation: 'Glossary Unit 5 (tr. 139): <em>ceremony (n)</em> = nghi thức, nghi lễ; <em>offering (n)</em> = đồ thờ cúng; <em>worship (v)</em> = thờ phụng, tôn kính, tôn sùng; <em>pray (v)</em> = cầu nguyện, lễ bái; <em>monk (n)</em> = nhà sư.'
  },
  {
    id: 'en_hk1_vm_23',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 138–139)',
    sourcePages: [139],
    questionText: 'In Unit 5 (Glossary p. 139), what do <strong>chase away</strong>, <strong>bad spirit</strong>, <strong>carp (n)</strong>, <strong>release (v)</strong>, and <strong>young rice</strong> mean?',
    options: [
      { text: 'xua đuổi – điều xấu xa/tà ma – con cá chép – thả – cốm', isCorrect: true },
      { text: 'giữ liên lạc – điều xấu xa – con cá chép – phơi khô – gạo nếp', isCorrect: false },
      { text: 'xua đuổi – tà ma – nhà sư – cầu nguyện – cốm', isCorrect: false },
      { text: 'bắt nạt – tà ma – cây nêu – thả – đặc sản', isCorrect: false }
    ],
    explanation: 'Glossary Unit 5 (tr. 139): <em>chase away</em> = xua đuổi; <em>bad spirit</em> = điều xấu xa, tà ma; <em>carp (n)</em> = con cá chép; <em>release (v)</em> = thả; <em>young rice</em> = cốm.'
  },
  {
    id: 'en_hk1_vm_24',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 138–139)',
    sourcePages: [139],
    questionText: 'Which Unit 5 Glossary words (p. 139) mean <strong>“long life”</strong> (sự sống lâu, tuổi thọ) and <strong>“the polite way of eating at a table”</strong> (phép tắc ăn uống)?',
    options: [
      { text: 'longevity (n) – table manners (n)', isCorrect: true },
      { text: 'family bonding – family reunion', isCorrect: false },
      { text: 'ceremony (n) – offering (n)', isCorrect: false },
      { text: 'martial arts (n) – acrobatics (n)', isCorrect: false }
    ],
    explanation: '<strong>longevity (n)</strong> /lɒnˈdʒevəti/ = <em>sự sống lâu, tuổi thọ</em>; <strong>table manners (n)</strong> /ˈteɪbl ˌmænəz/ = <em>phép tắc ăn uống</em>.'
  },
  {
    id: 'en_hk1_vm_25',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 138–139)',
    sourcePages: [139],
    questionText: 'In Unit 5 (Glossary p. 139), match: <strong>(1) acrobatics</strong>, <strong>(2) martial arts</strong>, <strong>(3) admire</strong>, <strong>(4) contestant</strong>, <strong>(5) coastal</strong>.',
    options: [
      { text: '(1) xiếc/nhào lộn – (2) võ thuật – (3) khâm phục/ngưỡng mộ – (4) thí sinh – (5) thuộc miền ven biển/duyên hải', isCorrect: true },
      { text: '(1) võ thuật – (2) xiếc/nhào lộn – (3) thờ phụng – (4) người đi xem lễ hội – (5) vùng cao nguyên', isCorrect: false },
      { text: '(1) xiếc/nhào lộn – (2) dân gian – (3) khâm phục – (4) bạn đồng lứa – (5) duyên hải', isCorrect: false },
      { text: '(1) nghi lễ – (2) võ thuật – (3) cầu nguyện – (4) thí sinh – (5) bằng gỗ', isCorrect: false }
    ],
    explanation: 'Glossary Unit 5 (tr. 139): <em>acrobatics</em> = xiếc, các động tác nhào lộn; <em>martial arts</em> = võ thuật; <em>admire</em> = khâm phục, ngưỡng mộ; <em>contestant</em> = thí sinh, người thi đấu; <em>coastal</em> = thuộc miền ven biển, duyên hải.'
  },
  {
    id: 'en_hk1_vm_26',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 138–139)',
    sourcePages: [139],
    questionText: 'In Unit 6 (Glossary p. 139 PDF), match the arctic/nomadic lifestyle words: <strong>(1) dogsled</strong>, <strong>(2) musher</strong>, <strong>(3) igloo</strong>, <strong>(4) nomadic</strong>.',
    options: [
      { text: '(1) xe trượt tuyết chó kéo – (2) người điều khiển xe trượt tuyết chó kéo – (3) lều tuyết – (4) du mục', isCorrect: true },
      { text: '(1) lều tuyết – (2) người đi xem lễ hội – (3) xe trượt tuyết chó kéo – (4) ven biển', isCorrect: false },
      { text: '(1) xe trượt tuyết chó kéo – (2) thủ công mỹ nghệ – (3) nhà sàn – (4) thành bộ lạc', isCorrect: false },
      { text: '(1) nhà rông – (2) người điều khiển – (3) lều tuyết – (4) trực tuyến', isCorrect: false }
    ],
    explanation: 'Glossary Unit 6 (tr. 139 PDF): <strong>dogsled (n)</strong> = xe trượt tuyết chó kéo; <strong>musher (n)</strong> = người điều khiển xe trượt tuyết chó kéo; <strong>igloo (n)</strong> = lều tuyết; <strong>nomadic (adj)</strong> = du mục.'
  },
  {
    id: 'en_hk1_vm_27',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 138–139)',
    sourcePages: [139],
    questionText: 'In Unit 6 (Glossary p. 139 PDF), distinguish the verbs <strong>“maintain”</strong> (/meɪnˈteɪn/) and <strong>“revive”</strong> (/rɪˈvaɪv/).',
    options: [
      { text: 'maintain: duy trì, gìn giữ | revive: làm sống lại, hồi sinh', isCorrect: true },
      { text: 'maintain: hồi sinh | revive: chào hỏi', isCorrect: false },
      { text: 'maintain: tương tác | revive: phục vụ đồ ăn', isCorrect: false },
      { text: 'maintain: dệt vải | revive: xua đuổi tà ma', isCorrect: false }
    ],
    explanation: 'Glossary Unit 6 (tr. 139 PDF): <strong>maintain (v)</strong> = duy trì, gìn giữ; <strong>revive (v)</strong> = làm sống lại, hồi sinh.'
  },
  {
    id: 'en_hk1_vm_28',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 138–139)',
    sourcePages: [139],
    questionText: 'In Unit 6 (Glossary p. 139 PDF), what is the exact meaning of the two expressions <strong>“in the habit of”</strong> and <strong>“in a hurry”</strong>?',
    options: [
      { text: 'in the habit of: có thói quen làm gì | in a hurry: đang vội, vội vàng', isCorrect: true },
      { text: 'in the habit of: đang vội | in a hurry: có thói quen làm gì', isCorrect: false },
      { text: 'in the habit of: trực tiếp | in a hurry: trực tuyến', isCorrect: false },
      { text: 'in the habit of: giữ liên lạc | in a hurry: giữ dáng', isCorrect: false }
    ],
    explanation: 'Glossary Unit 6 (tr. 139 PDF): <strong>in the habit of</strong> /ɪn ðə ˈhæbɪt əv/ = có thói quen làm gì; <strong>in a hurry</strong> /ɪn ə ˈhʌri/ = đang vội.'
  },
  {
    id: 'en_hk1_vm_29',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 138–139)',
    sourcePages: [139],
    questionText: 'Match the Unit 6 technology & communication words (Glossary p. 139 PDF): <strong>(1) interact</strong>, <strong>(2) interaction</strong>, <strong>(3) offline</strong>, <strong>(4) online learning</strong>.',
    options: [
      { text: '(1) tương tác – (2) sự tương tác – (3) trực tiếp (không qua mạng) – (4) việc học trực tuyến', isCorrect: true },
      { text: '(1) chào hỏi – (2) lối sống – (3) trực tuyến – (4) bài làm trên lớp', isCorrect: false },
      { text: '(1) phục vụ – (2) sự ảnh hưởng – (3) trực tiếp – (4) diễn đàn lớp', isCorrect: false },
      { text: '(1) tương tác – (2) trải nghiệm – (3) vội vàng – (4) việc học trực tiếp', isCorrect: false }
    ],
    explanation: 'Glossary Unit 6 (tr. 139 PDF): <em>interact (v)</em> = tương tác; <em>interaction (n)</em> = sự tương tác; <em>offline (adj, adv)</em> = trực tiếp; <em>online learning (n)</em> = việc học trực tuyến.'
  },
  {
    id: 'en_hk1_vm_30',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 138–139)',
    sourcePages: [139],
    questionText: 'In Unit 6 (Glossary p. 139 PDF), match: <strong>(1) staple (adj)</strong>, <strong>(2) tribal (adj)</strong>, <strong>(3) impact (n)</strong>, <strong>(4) independent (adj)</strong>, <strong>(5) serve (v)</strong>.',
    options: [
      { text: '(1) cơ bản/chủ yếu – (2) thuộc bộ tộc/bộ lạc – (3) sự ảnh hưởng – (4) độc lập – (5) phục vụ', isCorrect: true },
      { text: '(1) thuộc bộ lạc – (2) cơ bản – (3) lời chào – (4) du mục – (5) trải nghiệm', isCorrect: false },
      { text: '(1) thức ăn đường phố – (2) truyền thống – (3) thói quen – (4) trưởng thành – (5) duy trì', isCorrect: false },
      { text: '(1) cơ bản – (2) dân gian – (3) sự ảnh hưởng – (4) trực tuyến – (5) hồi sinh', isCorrect: false }
    ],
    explanation: 'Glossary Unit 6 (tr. 139 PDF): <strong>staple</strong> = cơ bản, chủ yếu; <strong>tribal</strong> = thuộc bộ tộc, thành bộ lạc; <strong>impact</strong> = sự ảnh hưởng; <strong>independent</strong> = độc lập; <strong>serve</strong> = phục vụ.'
  },

  // =========================================================================
  // PHẦN 2: TỪ VỰNG – VẬN DỤNG TRONG CÂU, CỤM TỪ & TỪ LOẠI (TR. 138–139)
  // =========================================================================
  {
    id: 'en_hk1_vu_1',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu & Cụm từ',
    sourcePages: [138],
    questionText: 'Complete the sentence with a suitable Unit 1 phrase: <em>“Although my cousin moved to another city, we still ________ by messaging each other every weekend.”</em>',
    options: [
      { text: 'keep in touch', isCorrect: true },
      { text: 'stay in shape', isCorrect: false },
      { text: 'chase away', isCorrect: false },
      { text: 'log on to', isCorrect: false }
    ],
    explanation: '<strong>keep in touch (with sb)</strong> = giữ liên lạc. Nghĩa câu: <em>“Dù anh họ tôi đã chuyển sang thành phố khác, chúng tôi vẫn giữ liên lạc bằng cách nhắn tin mỗi cuối tuần.”</em>'
  },
  {
    id: 'en_hk1_vu_2',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu & Cụm từ',
    sourcePages: [138],
    questionText: 'Choose the best word to complete the sentence: <em>“Doing snowboarding every winter not only helps Eric stay in shape, but also improves his overall ________.”</em>',
    options: [
      { text: 'balance', isCorrect: true },
      { text: 'bracelet', isCorrect: false },
      { text: 'puzzle', isCorrect: false },
      { text: 'kit', isCorrect: false }
    ],
    explanation: '<strong>improve overall balance</strong> = cải thiện khả năng giữ thăng bằng tổng thể (trích ý bài Communication Unit 1 về Eric).'
  },
  {
    id: 'en_hk1_vu_3',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu & Cụm từ',
    sourcePages: [138],
    questionText: 'Choose the correct word to complete both sentences:<br>(1) <em>“First, ________ the square sheet of paper in half to make an origami crane.”</em><br>(2) <em>“I ________ hurting animals, so I think hunting is very ________.”</em>',
    options: [
      { text: '(1) fold — (2) detest / cruel', isCorrect: true },
      { text: '(1) fancy — (2) prefer / crazy', isCorrect: false },
      { text: '(1) message — (2) adore / keen', isCorrect: false },
      { text: '(1) weave — (2) admire / hospitable', isCorrect: false }
    ],
    explanation: '<strong>fold paper in half</strong> = gấp đôi tờ giấy; <strong>detest (v)</strong> = căm ghét; <strong>cruel (adj)</strong> = độc ác.'
  },
  {
    id: 'en_hk1_vu_4',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu & Cụm từ',
    sourcePages: [138],
    questionText: 'Choose the right preposition and word: <em>“My sister is very fond ________ doing DIY; she bought a new knitting ________ yesterday to make a scarf.”</em>',
    options: [
      { text: 'of / kit', isCorrect: true },
      { text: 'on / resort', isCorrect: false },
      { text: 'in / muscle', isCorrect: false },
      { text: 'about / outdoors', isCorrect: false }
    ],
    explanation: 'Cụm cố định: <strong>be fond of + V-ing/N</strong> (thích làm gì) và <strong>knitting kit</strong> (bộ đồ nghề đan len).'
  },
  {
    id: 'en_hk1_vu_5',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu & Cụm từ',
    sourcePages: [138],
    questionText: 'Complete the sentence with Unit 2 vocabulary: <em>“During harvest time, farmers use a ________ to cut the rice quickly, and then they ________ the bags of rice onto trucks.”</em>',
    options: [
      { text: 'combine harvester / load', isCorrect: true },
      { text: 'ferry / unload', isCorrect: false },
      { text: 'lighthouse / dry', isCorrect: false },
      { text: 'paddy field / milk', isCorrect: false }
    ],
    explanation: '<strong>combine harvester</strong> = máy gặt đập liên hợp; <strong>load ... onto ...</strong> = chất/xếp ... lên (xe tải).'
  },
  {
    id: 'en_hk1_vu_6',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu & Cụm từ',
    sourcePages: [138],
    questionText: 'Choose the best collocation from Unit 2 to fill the blanks: <em>“When I visited my uncle’s farm, I helped him ________ the cows, ________ the pigs, and ________ the buffaloes in the pasture.”</em>',
    options: [
      { text: 'milk / feed / herd', isCorrect: true },
      { text: 'plough / dry / catch', isCorrect: false },
      { text: 'cultivate / unload / stretch', isCorrect: false },
      { text: 'herd / milk / cultivate', isCorrect: false }
    ],
    explanation: 'Các cụm động từ chuẩn Unit 2: <strong>milk cows</strong> (vắt sữa bò), <strong>feed pigs</strong> (cho lợn ăn), <strong>herd buffaloes/cattle</strong> (chăn trâu/gia súc).'
  },
  {
    id: 'en_hk1_vu_7',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu & Cụm từ',
    sourcePages: [138],
    questionText: 'Choose the best adjectives for the context: <em>“The villagers were so ________ that they invited us to stay for dinner and try their local ________.”</em>',
    options: [
      { text: 'hospitable / speciality', isCorrect: true },
      { text: 'vast / orchard', isCorrect: false },
      { text: 'picturesque / cattle', isCorrect: false },
      { text: 'well-trained / ferry', isCorrect: false }
    ],
    explanation: '<strong>hospitable (adj)</strong> = mến khách, hiếu khách; <strong>local speciality (n)</strong> = đặc sản địa phương.'
  },
  {
    id: 'en_hk1_vu_8',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu & Cụm từ',
    sourcePages: [138],
    questionText: 'Complete the description of the countryside: <em>“Standing on the hill, we could see ________ green paddy fields that ________ as far as the eye could see—truly a ________ landscape!”</em>',
    options: [
      { text: 'vast / stretched / picturesque', isCorrect: true },
      { text: 'cruel / unloaded / coastal', isCorrect: false },
      { text: 'mature / cultivated / stressful', isCorrect: false },
      { text: 'wooden / ploughed / user-friendly', isCorrect: false }
    ],
    explanation: '<strong>vast</strong> (bao la), <strong>stretch</strong> (trải dài), <strong>picturesque</strong> (đẹp như tranh) thường đi cùng miêu tả phong cảnh đồng quê.'
  },
  {
    id: 'en_hk1_vu_9',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu & Cụm từ',
    sourcePages: [138, 139],
    questionText: 'Complete the sentence with Unit 3 words: <em>“Students need to ________ their school ________ to ________ homework files onto the class ________.”</em>',
    options: [
      { text: 'log on to / account / upload / forum', isCorrect: true },
      { text: 'browse / notification / connect / peer', isCorrect: false },
      { text: 'concentrate / session / bully / craft', isCorrect: false },
      { text: 'upload / media / log on to / pressure', isCorrect: false }
    ],
    explanation: '<strong>log on to an account</strong> (đăng nhập tài khoản), <strong>upload files onto the forum</strong> (tải tệp lên diễn đàn).'
  },
  {
    id: 'en_hk1_vu_10',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu & Cụm từ',
    sourcePages: [138, 139],
    questionText: 'Choose the correct word form: <em>“Before the ________ exams, many teens feel ________ because of high parental ________.”</em>',
    options: [
      { text: 'midterm / stressed / expectations', isCorrect: true },
      { text: 'stressful / midterm / notifications', isCorrect: false },
      { text: 'focused / enjoyable / sessions', isCorrect: false },
      { text: 'user-friendly / mature / crafts', isCorrect: false }
    ],
    explanation: '<strong>midterm exams</strong> (thi giữa kì), <strong>feel stressed</strong> (cảm thấy căng thẳng — tính từ đuôi -ed chỉ cảm xúc người), <strong>parental expectations</strong> (kì vọng của cha mẹ).'
  },
  {
    id: 'en_hk1_vu_11',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu & Cụm từ',
    sourcePages: [138, 139],
    questionText: 'Choose the best option: <em>“Turn off phone ________ so you can stay ________ and ________ on your schoolwork during the study ________.”</em>',
    options: [
      { text: 'notifications / focused / concentrate / session', isCorrect: true },
      { text: 'websites / mature / browse / forum', isCorrect: false },
      { text: 'expectations / stressful / connect / pressure', isCorrect: false },
      { text: 'accounts / enjoyable / upload / media', isCorrect: false }
    ],
    explanation: '<strong>turn off notifications</strong> (tắt thông báo), <strong>stay focused</strong> (giữ sự tập trung), <strong>concentrate on</strong> (tập trung vào), <strong>study session</strong> (buổi/tiết học).'
  },
  {
    id: 'en_hk1_vu_12',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu & Cụm từ',
    sourcePages: [138, 139],
    questionText: 'Distinguish <strong>stress (n)</strong> vs <strong>stressful (adj)</strong> & <strong>bully (v)</strong> vs <strong>bullying (n)</strong>: <em>“School ________ is a ________ problem that causes a lot of ________ for teenagers.”</em>',
    options: [
      { text: 'bullying / stressful / stress', isCorrect: true },
      { text: 'bully / stress / stressful', isCorrect: false },
      { text: 'bullying / stress / stressful', isCorrect: false },
      { text: 'bully / stressful / stress', isCorrect: false }
    ],
    explanation: 'Chủ ngữ cần danh từ <strong>bullying</strong> (nạn/sự bắt nạt); trước danh từ <em>problem</em> cần tính từ <strong>stressful</strong> (gây căng thẳng); sau <em>a lot of</em> cần danh từ <strong>stress</strong> (sự căng thẳng).'
  },
  {
    id: 'en_hk1_vu_13',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu & Cụm từ',
    sourcePages: [139],
    questionText: 'Complete the sentence about ethnic groups (Unit 4): <em>“A traditional ________ house stands on strong ________ posts and ________ the valley or terraced fields.”</em>',
    options: [
      { text: 'stilt / wooden / overlooks', isCorrect: true },
      { text: 'communal / terraced / raises', isCorrect: false },
      { text: 'highland / folk / weaves', isCorrect: false },
      { text: 'bamboo / decorative / worships', isCorrect: false }
    ],
    explanation: '<strong>stilt house</strong> (nhà sàn), <strong>wooden posts</strong> (cột gỗ), <strong>overlook + N</strong> (nhìn ra thung lũng / ruộng bậc thang).'
  },
  {
    id: 'en_hk1_vu_14',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu & Cụm từ',
    sourcePages: [139],
    questionText: 'Choose the right verbs for Unit 4 nouns: <em>“In the mountainous areas, ethnic minority people ________ crops on terraced fields, ________ livestock, and ________ colourful cloth.”</em>',
    options: [
      { text: 'grow / raise / weave', isCorrect: true },
      { text: 'raise / weave / overlook', isCorrect: false },
      { text: 'weave / grow / pray', isCorrect: false },
      { text: 'harvest / admire / release', isCorrect: false }
    ],
    explanation: 'Collocations chuẩn Unit 4: <strong>grow/cultivate crops</strong> (trồng hoa màu), <strong>raise livestock</strong> (chăn nuôi gia súc), <strong>weave cloth/clothing</strong> (dệt vải/trang phục).'
  },
  {
    id: 'en_hk1_vu_15',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu & Cụm từ',
    sourcePages: [139],
    questionText: 'Complete the sentence (Unit 4): <em>“The ________ house is the largest building in a Bahnar village, where villagers hold festivals, play ________ dances, and listen to the sound of ________.”</em>',
    options: [
      { text: 'communal / folk / gongs', isCorrect: true },
      { text: 'wooden / ethnic / statues', isCorrect: false },
      { text: 'stilt / terraced / soils', isCorrect: false },
      { text: 'minority / highland / staircases', isCorrect: false }
    ],
    explanation: '<strong>communal house</strong> (nhà rông), <strong>folk dances</strong> (điệu múa dân gian), <strong>gongs</strong> (cồng chiêng).'
  },
  {
    id: 'en_hk1_vu_16',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu & Cụm từ',
    sourcePages: [139],
    questionText: 'Choose the right words for the sentence: <em>“Traditional ________ with hand-embroidered patterns and bamboo ________ music are unique cultural ________ of this minority group.”</em>',
    options: [
      { text: 'costumes / flute / features', isCorrect: true },
      { text: 'crops / post / highlands', isCorrect: false },
      { text: 'livestock / soil / statues', isCorrect: false },
      { text: 'harvests / staircase / orchards', isCorrect: false }
    ],
    explanation: '<strong>traditional costumes</strong> (trang phục truyền thống), <strong>bamboo flute</strong> (sáo trúc), <strong>cultural features</strong> (nét đặc trưng văn hóa).'
  },
  {
    id: 'en_hk1_vu_17',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu & Cụm từ',
    sourcePages: [139],
    questionText: 'Complete the Unit 5 sentence: <em>“At Tet, Vietnamese people put up a tall ________ in front of the house and hang ________ items on it to ________ bad spirits.”</em>',
    options: [
      { text: 'bamboo pole / decorative / chase away', isCorrect: true },
      { text: 'ornamental tree / coastal / admire', isCorrect: false },
      { text: 'lantern / traditional / release', isCorrect: false },
      { text: 'communal house / wooden / overlook', isCorrect: false }
    ],
    explanation: '<strong>bamboo pole</strong> (cây nêu), <strong>decorative items</strong> (đồ trang trí), <strong>chase away bad spirits</strong> (xua đuổi tà ma/điều xấu xa).'
  },
  {
    id: 'en_hk1_vu_18',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu & Cụm từ',
    sourcePages: [139],
    questionText: 'Choose the correct words for Vietnamese customs (Unit 5): <em>“On the 23rd of the twelfth lunar month, families prepare ________ to ________ the Kitchen Gods and ________ live ________ into rivers.”</em>',
    options: [
      { text: 'offerings / worship / release / carp', isCorrect: true },
      { text: 'lanterns / admire / chase / monks', isCorrect: false },
      { text: 'acrobatics / pray / herd / livestock', isCorrect: false },
      { text: 'young rice / cultivate / load / ferries', isCorrect: false }
    ],
    explanation: '<strong>prepare offerings</strong> (chuẩn bị lễ vật), <strong>worship the Kitchen Gods</strong> (thờ cúng ông Công ông Táo), <strong>release live carp</strong> (thả cá chép sống).'
  },
  {
    id: 'en_hk1_vu_19',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu & Cụm từ',
    sourcePages: [139],
    questionText: 'Complete the sentence with Unit 5 collocations: <em>“Holding a ________ at Tet strengthens ________, and younger members wish their grandparents health and ________.”</em>',
    options: [
      { text: 'family reunion / family bonding / longevity', isCorrect: true },
      { text: 'ceremony / table manners / acrobatics', isCorrect: false },
      { text: 'martial arts / ornamental tree / young rice', isCorrect: false },
      { text: 'contestant / festival goer / bamboo pole', isCorrect: false }
    ],
    explanation: '<strong>family reunion</strong> (cuộc sum họp gia đình), <strong>family bonding</strong> (sự gắn kết tình cảm gia đình), <strong>wish sb longevity</strong> (chúc ai sống lâu/trường thọ).'
  },
  {
    id: 'en_hk1_vu_20',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu & Cụm từ',
    sourcePages: [139],
    questionText: 'Choose the best words for the festival scene: <em>“Thousands of ________ gathered in the ________ village to watch the boat race, cheer for the ________, and ________ the dancers’ amazing ________.”</em>',
    options: [
      { text: 'festival goers / coastal / contestants / admire / acrobatics', isCorrect: true },
      { text: 'monks / wooden / peers / detest / expectations', isCorrect: false },
      { text: 'contestants / terraced / bullies / release / offerings', isCorrect: false },
      { text: 'visitors / highland / livestock / worship / carp', isCorrect: false }
    ],
    explanation: '<strong>festival goers</strong> (người đi xem lễ hội), <strong>coastal village</strong> (làng ven biển), <strong>contestants</strong> (thí sinh), <strong>admire acrobatics</strong> (ngưỡng mộ các động tác nhào lộn).'
  },
  {
    id: 'en_hk1_vu_21',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu & Cụm từ',
    sourcePages: [139],
    questionText: 'Choose the correct word form: <em>“The lion dance performers showed incredible ________ skills, and the villagers prepared ________ cakes made from ________ for the autumn ________.”</em>',
    options: [
      { text: 'martial arts / traditional / young rice / ceremony', isCorrect: true },
      { text: 'table manners / decorative / carp / longevity', isCorrect: false },
      { text: 'acrobatics / coastal / offerings / contestant', isCorrect: false },
      { text: 'monk / wooden / lantern / bonding', isCorrect: false }
    ],
    explanation: '<strong>martial arts</strong> (võ thuật), <strong>traditional cakes</strong> (bánh truyền thống), <strong>young rice</strong> (cốm), <strong>ceremony</strong> (nghi lễ).'
  },
  {
    id: 'en_hk1_vu_22',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu & Cụm từ',
    sourcePages: [139],
    questionText: 'Complete the sentence about etiquette (Unit 5): <em>“Good ________ in Viet Nam include waiting for elders to start eating first and not talking with your mouth full; children also learn to ________ elders.”</em>',
    options: [
      { text: 'table manners / respect', isCorrect: true },
      { text: 'bad spirits / release', isCorrect: false },
      { text: 'decorative items / chase away', isCorrect: false },
      { text: 'ornamental trees / admire', isCorrect: false }
    ],
    explanation: '<strong>table manners</strong> (phép tắc ăn uống) và <strong>respect elders</strong> (kính trọng người lớn tuổi).'
  },
  {
    id: 'en_hk1_vu_23',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu & Cụm từ',
    sourcePages: [139],
    questionText: 'Complete the Unit 6 sentence: <em>“In my city, many adults are ________ having breakfast outside and buying ________ before going to work.”</em>',
    options: [
      { text: 'in the habit of / street food', isCorrect: true },
      { text: 'in a hurry / online learning', isCorrect: false },
      { text: 'fond to / dogsled', isCorrect: false },
      { text: 'keen on / igloo', isCorrect: false }
    ],
    explanation: 'Cụm từ Unit 6 (tr. 62, 139 PDF): <strong>be in the habit of + V-ing</strong> (có thói quen làm gì) và <strong>street food</strong> (thức ăn đường phố).'
  },
  {
    id: 'en_hk1_vu_24',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu & Cụm từ',
    sourcePages: [139],
    questionText: 'Choose the best words for Unit 6 lifestyle context: <em>“Native peoples in Alaska ________ their traditions by performing ________ dances, carving wood, and ________ crafts.”</em>',
    options: [
      { text: 'maintain / tribal / making', isCorrect: true },
      { text: 'greet / staple / serving', isCorrect: false },
      { text: 'interact / offline / hurrying', isCorrect: false },
      { text: 'revive / nomadic / bowing', isCorrect: false }
    ],
    explanation: 'Collocations Unit 6: <strong>maintain traditions</strong> (duy trì truyền thống), <strong>tribal dances</strong> (điệu múa bộ lạc), <strong>make crafts</strong> (làm hàng thủ công).'
  },
  {
    id: 'en_hk1_vu_25',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu & Cụm từ',
    sourcePages: [139],
    questionText: 'Choose the correct word form (<strong>interact / interaction / independent</strong>): <em>“Studying online helps teens become more ________, yet some students miss face-to-face ________ with teachers.”</em>',
    options: [
      { text: 'independent / interaction', isCorrect: true },
      { text: 'nomadic / interact', isCorrect: false },
      { text: 'tribal / greeting', isCorrect: false },
      { text: 'staple / experience', isCorrect: false }
    ],
    explanation: 'Sau <em>become more</em> cần tính từ <strong>independent</strong> (tự lập); sau <em>face-to-face</em> cần danh từ <strong>interaction</strong> (sự tương tác).'
  },
  {
    id: 'en_hk1_vu_26',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu & Cụm từ',
    sourcePages: [139],
    questionText: 'Complete the sentence with Unit 6 words: <em>“Waiters ________ dishes warmly after they ________ guests at the entrance, while rice remains a ________ food across Viet Nam.”</em>',
    options: [
      { text: 'serve / greet / staple', isCorrect: true },
      { text: 'greet / serve / tribal', isCorrect: false },
      { text: 'revive / maintain / nomadic', isCorrect: false },
      { text: 'experience / hurry / offline', isCorrect: false }
    ],
    explanation: '<strong>serve dishes</strong> (phục vụ món ăn), <strong>greet guests</strong> (chào đón khách), <strong>staple food</strong> (lương thực/món ăn chủ yếu).'
  },
  {
    id: 'en_hk1_vu_27',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu & Cụm từ',
    sourcePages: [139],
    questionText: 'Choose the best option: <em>“Modern technology has a strong ________ on young people’s ________, changing both ________ learning and ________ activities.”</em>',
    options: [
      { text: 'impact / lifestyle / online / offline', isCorrect: true },
      { text: 'greeting / habit / tribal / staple', isCorrect: false },
      { text: 'hurry / musher / nomadic / independent', isCorrect: false },
      { text: 'igloo / dogsled / street food / craft', isCorrect: false }
    ],
    explanation: '<strong>have an impact on</strong> (có ảnh hưởng tới), <strong>lifestyle</strong> (lối sống), <strong>online learning</strong> (học trực tuyến) đối lập với <strong>offline activities</strong> (hoạt động trực tiếp).'
  },
  {
    id: 'en_hk1_vocab_ck1',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu & Cụm từ',
    sourcePages: [138, 139],
    type: 'keypoint_checklist',
    totalPoints: 6,
    questionText: 'Tổng hợp vận dụng từ vựng Học kì 1 (Glossary tr. 138–139): Chọn từ/cụm từ chính xác để hoàn thành 6 câu vận dụng tiêu biểu của Units 1–6.',
    keypoints: [
      {
        pointNum: 1,
        title: 'Unit 1 • Leisure Time',
        template: 'Doing origami helps me relax, and snowboarding improves my {s1}; on weekends I message friends to {s2} with them.',
        slots: [
          { id: 's1', expected: 'balance', options: ['balance', 'bracelet', 'cruelty', 'harvest'] },
          { id: 's2', expected: 'keep in touch', options: ['keep in touch', 'chase away', 'log on to', 'herd'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Unit 2 • Life in the Countryside',
        template: 'Farmers wake up early to {s3} cattle in the pasture and use a {s4} to gather the rice crop quickly.',
        slots: [
          { id: 's3', expected: 'herd', options: ['herd', 'weave', 'browse', 'worship'] },
          { id: 's4', expected: 'combine harvester', options: ['combine harvester', 'bamboo pole', 'communal house', 'knitting kit'] }
        ]
      },
      {
        pointNum: 3,
        title: 'Unit 3 • Teenagers',
        template: 'To reduce exam {s5}, teens should turn off phone {s6} so they can stay focused.',
        slots: [
          { id: 's5', expected: 'stress', options: ['stress', 'stressful', 'lantern', 'speciality'] },
          { id: 's6', expected: 'notifications', options: ['notifications', 'offerings', 'staircases', 'puzzles'] }
        ]
      },
      {
        pointNum: 4,
        title: 'Unit 4 • Ethnic Groups',
        template: 'Ethnic minorities grow crops on {s7} fields, {s8} livestock, and play traditional gongs at the communal house.',
        slots: [
          { id: 's7', expected: 'terraced', options: ['terraced', 'coastal', 'user-friendly', 'picturesque'] },
          { id: 's8', expected: 'raise', options: ['raise', 'release', 'fold', 'unload'] }
        ]
      },
      {
        pointNum: 5,
        title: 'Unit 5 • Customs & Traditions',
        template: 'People put up a {s9} to chase away bad spirits and wish their grandparents health and {s10}.',
        slots: [
          { id: 's9', expected: 'bamboo pole', options: ['bamboo pole', 'paddy field', 'stilt house', 'ski resort'] },
          { id: 's10', expected: 'longevity', options: ['longevity', 'bullying', 'schoolwork', 'livestock'] }
        ]
      },
      {
        pointNum: 6,
        title: 'Unit 6 • Lifestyles',
        template: 'Many local groups work hard to {s11} their traditional lifestyle, while young people are in the {s12} of taking online lessons.',
        slots: [
          { id: 's11', expected: 'maintain', options: ['maintain', 'hurry', 'serve', 'bully'] },
          { id: 's12', expected: 'habit', options: ['habit', 'igloo', 'dogsled', 'musher'] }
        ]
      }
    ],
    fullSolution: `<div class="space-y-1.5 text-xs leading-relaxed">
      <div><strong>1. Unit 1:</strong> improve <strong>balance</strong> (cải thiện thăng bằng) • <strong>keep in touch</strong> (giữ liên lạc)</div>
      <div><strong>2. Unit 2:</strong> <strong>herd</strong> cattle (chăn gia súc) • <strong>combine harvester</strong> (máy gặt đập liên hợp)</div>
      <div><strong>3. Unit 3:</strong> reduce exam <strong>stress</strong> (giảm căng thẳng thi cử) • turn off <strong>notifications</strong> (tắt thông báo)</div>
      <div><strong>4. Unit 4:</strong> <strong>terraced</strong> fields (ruộng bậc thang) • <strong>raise</strong> livestock (chăn nuôi gia súc)</div>
      <div><strong>5. Unit 5:</strong> <strong>bamboo pole</strong> (cây nêu) • wish for <strong>longevity</strong> (chúc sống lâu/trường thọ)</div>
      <div><strong>6. Unit 6:</strong> <strong>maintain</strong> traditional lifestyle (duy trì lối sống truyền thống) • in the <strong>habit</strong> of (có thói quen)</div>
    </div>`
  },

  // =========================================================================
  // PHẦN 3: NGỮ PHÁP – CÁC CỤM TỪ & CẤU TRÚC HỌC SINH CẦN NHỚ (UNITS 1–5)
  // =========================================================================
  {
    id: 'en_hk1_gp_1',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U1–U6)',
    sourcePages: [13, 14],
    questionText: '[Unit 1 • Cụm từ cần nhớ] Which group of verbs can be followed <strong>ONLY by V-ing (gerunds)</strong> in Grade 8 Unit 1?',
    readingContext: HK1_GRAMMAR_OVERVIEW_CARD,
    options: [
      { text: 'enjoy, fancy, adore, detest, dislike (+ V-ing)', isCorrect: true },
      { text: 'love, like, hate, prefer (+ V-ing only)', isCorrect: false },
      { text: 'decide, hope, plan, want (+ V-ing)', isCorrect: false },
      { text: 'would like, need, expect (+ V-ing)', isCorrect: false }
    ],
    explanation: '<strong>Ghi nhớ Unit 1:</strong><br>• Nhóm <strong>chỉ đi với V-ing</strong>: <em>enjoy, fancy, adore, detest, dislike, mind</em>.<br>• Nhóm <strong>đi được với cả V-ing hoặc to V</strong>: <em>love, like, hate, prefer</em>.'
  },
  {
    id: 'en_hk1_gp_2',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U1–U6)',
    sourcePages: [12, 18],
    questionText: '[Unit 1 • Cụm từ cần nhớ] Choose the set with ALL correct prepositions for expressing likes/interests (+ V-ing / Noun):',
    options: [
      { text: 'be fond OF • be keen ON • be interested IN • be crazy ABOUT • be hooked ON • be into', isCorrect: true },
      { text: 'be fond ON • be keen OF • be interested ABOUT • be crazy IN • be hooked AT', isCorrect: false },
      { text: 'be fond IN • be keen AT • be interested ON • be crazy OF • be hooked FOR', isCorrect: false },
      { text: 'be fond FOR • be keen ABOUT • be interested OF • be crazy ON • be hooked IN', isCorrect: false }
    ],
    explanation: '<strong>6 cụm tính từ yêu thích bắt buộc nhớ (Unit 1):</strong><br>1. <em>be fond <strong>of</strong></em><br>2. <em>be keen <strong>on</strong></em><br>3. <em>be interested <strong>in</strong></em><br>4. <em>be crazy <strong>about</strong></em><br>5. <em>be hooked <strong>on</strong></em><br>6. <em>be <strong>into</strong></em><br>Tất cả các cụm này đều cộng <strong>V-ing</strong> hoặc <strong>Danh từ</strong>!'
  },
  {
    id: 'en_hk1_gp_3',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U1–U6)',
    sourcePages: [14],
    questionText: '[Unit 1 • Giao tiếp & Cấu trúc mời] Complete the invitation and polite refusal:<br><em>A: “________ to the cinema with us this Sunday?” — B: “________, I have to visit my grandparents.”</em>',
    options: [
      { text: 'Would you like to go / I’d love to, but I’m sorry I can’t', isCorrect: true },
      { text: 'Do you fancy to go / Yes, I wouldn’t', isCorrect: false },
      { text: 'Would you like going / I’m afraid not to', isCorrect: false },
      { text: 'Are you keen on go / Sure, I hate it', isCorrect: false }
    ],
    explanation: 'Mẫu câu mời chuẩn Unit 1: <strong>Would you like to + V...?</strong> (chú ý sau <em>would like</em> là <strong>to V</strong>). Đáp lại đồng ý: <em>I’d love to.</em>; từ chối lịch sự: <em>I’d love to, but I’m sorry I can’t.</em>'
  },
  {
    id: 'en_hk1_gp_4',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U1–U6)',
    sourcePages: [21, 26],
    questionText: '[Unit 2 • So sánh hơn của trạng từ] Which row contains ONLY <strong>correct</strong> comparative adverb forms?',
    options: [
      { text: 'fast → faster • hard → harder • early → earlier • well → better • badly → worse • carefully → more carefully', isCorrect: true },
      { text: 'fast → more fast • hard → more hardly • early → more early • well → weller', isCorrect: false },
      { text: 'quick → quicklier • high → more highly • late → more lately • badly → badder', isCorrect: false },
      { text: 'early → the earlier • fluently → fluentlier • much → mucher • little → littler', isCorrect: false }
    ],
    explanation: '<strong>Quy tắc cần nhớ Unit 2:</strong><br>• Trạng từ ngắn (1 âm tiết + <em>early</em>): thêm <strong>-er</strong> → <em>faster, harder, higher, later, earlier</em> (tuyệt đối KHÔNG dùng <em>more hardly, more highly, the earlier</em>).<br>• Trạng từ đuôi <em>-ly</em> (trừ <em>early</em>): <strong>more + adv</strong> → <em>more quickly, more carefully, more fluently</em>.<br>• Bất quy tắc: <em>well → better, badly → worse, much → more, little → less</em>.'
  },
  {
    id: 'en_hk1_gp_5',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U1–U6)',
    sourcePages: [21, 26],
    questionText: '[Unit 2 • Cấu trúc so sánh] Which sentence structure is grammatically <strong>CORRECT</strong> when comparing actions?',
    options: [
      { text: 'S + V + comparative adverb + than + S (+ auxiliary verb) — e.g. “He runs faster than I do.”', isCorrect: true },
      { text: 'S + V + comparative adverb + as + S — e.g. “He runs faster as I do.”', isCorrect: false },
      { text: 'S + V + the + comparative adverb + than + S — e.g. “He runs the faster than me.”', isCorrect: false },
      { text: 'S + be + comparative adverb + than + S — e.g. “He is faster than runs me.”', isCorrect: false }
    ],
    explanation: 'So sánh hơn của trạng từ luôn đi với động từ thường và từ nối <strong>than</strong> (không dùng <em>as</em>, không thêm <em>the</em> trước trạng từ so sánh hơn).'
  },
  {
    id: 'en_hk1_gp_6',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U1–U6)',
    sourcePages: [31, 36],
    questionText: '[Unit 3 • Dấu câu Câu ghép] What is the punctuation rule distinguishing coordinating conjunctions (<em>for, and, but, or, so</em>) from conjunctive adverbs (<em>however, therefore, otherwise</em>)?',
    options: [
      { text: 'Clause 1, + for/and/but/or/so + Clause 2  |  Clause 1; + however/therefore/otherwise, + Clause 2', isCorrect: true },
      { text: 'Clause 1; + and/but/so, + Clause 2  |  Clause 1, + however/therefore + Clause 2', isCorrect: false },
      { text: 'Neither group uses commas or semicolons between two independent clauses.', isCorrect: false },
      { text: 'Both groups always follow “;” and have a comma after them.', isCorrect: false }
    ],
    explanation: '<strong>Quy tắc vàng Unit 3:</strong><br>• Liên từ kết hợp (<strong>for, and, but, or, so</strong>): đứng sau <strong>dấu phẩy (,)</strong>.<br>• Trạng từ liên kết (<strong>however, therefore, otherwise</strong>): đứng sau <strong>dấu chấm phẩy (;)</strong> (hoặc đầu câu mới) và trước <strong>dấu phẩy (,)</strong>.'
  },
  {
    id: 'en_hk1_gp_7',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U1–U6)',
    sourcePages: [31, 36],
    questionText: '[Unit 3 • Ý nghĩa liên từ câu ghép] Match each linker with its exact function:<br>(1) <strong>otherwise</strong> • (2) <strong>therefore</strong> • (3) <strong>however</strong> • (4) <strong>for</strong>.',
    options: [
      { text: '(1) nếu không thì – (2) do đó, vì vậy – (3) tuy nhiên – (4) bởi vì', isCorrect: true },
      { text: '(1) bởi vì – (2) tuy nhiên – (3) nếu không thì – (4) do đó', isCorrect: false },
      { text: '(1) tuy nhiên – (2) nếu không thì – (3) bởi vì – (4) và', isCorrect: false },
      { text: '(1) nếu không thì – (2) nhưng – (3) do đó – (4) hoặc là', isCorrect: false }
    ],
    explanation: '<strong>Cần nhớ ý nghĩa 8 từ nối Unit 3:</strong><br>• <em>for</em> = bởi vì (nguyên nhân) | <em>so / therefore</em> = vì vậy, do đó (kết quả)<br>• <em>but / however</em> = nhưng / tuy nhiên (tương phản)<br>• <em>or / otherwise</em> = hoặc / nếu không thì (lựa chọn / hệ quả nếu không làm)<br>• <em>and</em> = và (bổ sung).'
  },
  {
    id: 'en_hk1_gp_8',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U1–U6)',
    sourcePages: [30, 34],
    questionText: '[Unit 3 • Cụm động từ & giới từ] Choose the correct prepositions for ALL four expressions:<br><em>concentrate _____ • connect _____ • put pressure _____ • deal _____ stress</em>',
    options: [
      { text: 'on – with – on – with', isCorrect: true },
      { text: 'in – to – at – for', isCorrect: false },
      { text: 'on – for – in – about', isCorrect: false },
      { text: 'at – with – on – of', isCorrect: false }
    ],
    explanation: '<strong>Cụm từ Unit 3 bắt buộc nhớ:</strong><br>• <em>concentrate / focus <strong>on</strong></em> (tập trung vào)<br>• <em>connect <strong>with</strong></em> (kết nối với)<br>• <em>put pressure <strong>on</strong> sb</em> / <em>under pressure</em> (gây áp lực / chịu áp lực)<br>• <em>deal <strong>with</strong> stress</em> (giải quyết căng thẳng).'
  },
  {
    id: 'en_hk1_gp_9',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U1–U6)',
    sourcePages: [43, 48],
    questionText: '[Unit 4 • Câu hỏi Wh-] Choose the right question phrase for each answer:<br>(1) <em>“About 5–6 metres tall.”</em> → ________<br>(2) <em>“54 ethnic groups.”</em> → ________<br>(3) <em>“In spring.”</em> → ________',
    options: [
      { text: '(1) How tall — (2) How many — (3) When', isCorrect: true },
      { text: '(1) How high — (2) How much — (3) Where', isCorrect: false },
      { text: '(1) What height — (2) Which — (3) How often', isCorrect: false },
      { text: '(1) How tall — (2) How much — (3) Why', isCorrect: false }
    ],
    explanation: '<strong>Cụm từ hỏi cần nhớ Unit 4:</strong><br>• Hỏi chiều cao công trình/người: <strong>How tall is...?</strong><br>• Hỏi số lượng (đếm được số nhiều): <strong>How many + N(s/es)...?</strong><br>• Hỏi thời gian/mùa: <strong>When...?</strong><br>• Hỏi lựa chọn giữa nhóm xác định: <strong>Which + N...?</strong>'
  },
  {
    id: 'en_hk1_gp_10',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U1–U6)',
    sourcePages: [43, 48],
    questionText: '[Unit 4 • Danh từ & Lượng từ] Which group contains ONLY <strong>uncountable nouns</strong> (always singular, used with <em>much / a little</em>, NEVER take “-s” or “a/an”)?',
    options: [
      { text: 'information, housework, water, land, rice, wood, livestock', isCorrect: true },
      { text: 'stilt house, waterwheel, festival, leaf, post', isCorrect: false },
      { text: 'ethnic group, costume, flute, gong, village', isCorrect: false },
      { text: 'crop, orchard, staircase, statue, minority', isCorrect: false }
    ],
    explanation: '<strong>Lưu ý bẫy thi HK1 (Unit 4):</strong> Các danh từ <em>information, housework, water, land, rice, wood, livestock, clothing, advice</em> là <strong>không đếm được</strong> → KHÔNG thêm <em>-s</em> (sai: <em>houseworks, informations</em>), đi với <strong>much / a little / some</strong> (không dùng <em>many / a few / a</em>).'
  },
  {
    id: 'en_hk1_gp_11',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U1–U6)',
    sourcePages: [43, 48],
    questionText: '[Unit 4 • Phân biệt lượng từ] Which pair shows the correct usage of <strong>many / a few</strong> vs <strong>much / a little</strong>?',
    options: [
      { text: 'many / a few + Plural Countable Noun  |  much / a little + Uncountable Noun', isCorrect: true },
      { text: 'many / a little + Plural Countable Noun  |  much / a few + Uncountable Noun', isCorrect: false },
      { text: 'a few / a little + Singular Countable Noun  |  many / much + Verb', isCorrect: false },
      { text: 'much / many can only be used in affirmative sentences, never in questions.', isCorrect: false }
    ],
    explanation: '<strong>Công thức lượng từ Unit 4:</strong><br>• Đếm được số nhiều: <strong>many</strong> (nhiều), <strong>a few</strong> (một vài)<br>• Không đếm được: <strong>much</strong> (nhiều), <strong>a little</strong> (một chút)<br>• Cả hai loại: <em>some, any, a lot of / lots of</em>.'
  },
  {
    id: 'en_hk1_gp_12',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U1–U6)',
    sourcePages: [44, 54],
    questionText: '[Unit 4 & 5 • Giao tiếp cần nhớ] Match the two Everyday English functions:<br>(1) Expressing an opinion (Unit 4) • (2) Giving advice (Unit 5).',
    options: [
      { text: '(1) In my opinion, ... / I think that ...  |  (2) Why don’t you ...? / You should ... / It’s a good idea to ...', isCorrect: true },
      { text: '(1) Would you like to ...?  |  (2) What a nice costume!', isCorrect: false },
      { text: '(1) Could you tell me ...?  |  (2) It’s very nice of you to say so.', isCorrect: false },
      { text: '(1) You should ...  |  (2) In my opinion, ...', isCorrect: false }
    ],
    explanation: 'Tổng hợp mẫu câu giao tiếp Units 1–5:<br>• Unit 1 (Mời): <em>Would you like to...?</em><br>• Unit 2 (Khen & đáp): <em>What a nice...! — It’s very nice of you to say so.</em><br>• Unit 3 (Nhờ vả lịch sự): <em>Can/Could you tell me...?</em><br>• Unit 4 (Nêu quan điểm): <em>In my opinion, ... / I think that ...</em><br>• Unit 5 (Khuyên): <em>Why don’t you...? / You should... / It’s a good idea to...</em>'
  },
  {
    id: 'en_hk1_gp_13',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U1–U6)',
    sourcePages: [53, 58],
    questionText: '[Unit 5 • Mạo từ a/an] Why do we write <strong>“an hour”</strong> but <strong>“a university / a uniform”</strong>?',
    options: [
      { text: 'Because a/an depends on the SOUND: “hour” starts with vowel sound /aʊ/, while “university” starts with consonant sound /j/.', isCorrect: true },
      { text: 'Because “hour” is a plural noun and “university” is an uncountable noun.', isCorrect: false },
      { text: 'Because “an” is used before any word starting with “h”, and “a” before “u”.', isCorrect: false },
      { text: 'Because “hour” is unique like “the Sun”.', isCorrect: false }
    ],
    explanation: '<strong>Quy tắc chọn a/an (Unit 5):</strong> Dựa vào <strong>âm đầu tiên khi phát âm</strong>, không dựa vào mặt chữ:<br>• <strong>an hour</strong> (/ˈaʊə/, âm “h” câm → bắt đầu bằng nguyên âm /aʊ/)<br>• <strong>a university / a uniform / a useful custom</strong> (bắt đầu bằng phụ âm /j/).'
  },
  {
    id: 'en_hk1_gp_14',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U1–U6)',
    sourcePages: [53, 58],
    questionText: '[Unit 5 • Zero Article (Ø)] In which set do ALL four phrases take <strong>NO article (Ø)</strong>?',
    options: [
      { text: 'in October • have breakfast • by air / by bus • in Viet Nam', isCorrect: true },
      { text: 'the Sun • play the piano • the UK • the first time', isCorrect: false },
      { text: 'an hour • a custom • the Kinh people • the Moon', isCorrect: false },
      { text: 'have a breakfast • in the October • by the air • in the Viet Nam', isCorrect: false }
    ],
    explanation: '<strong>Zero article (Ø) bắt buộc nhớ (Unit 5):</strong><br>• Bữa ăn nói chung: <em>have breakfast / lunch / dinner</em><br>• Tháng / ngày / dịp lễ: <em>in October, at Tet</em><br>• Phương tiện sau <em>by</em>: <em>by air, by bus, by bike</em><br>• Tên quốc gia thông thường: <em>in Viet Nam, in Japan</em> (trừ <em>the UK, the USA</em>)<br>• Danh từ trừu tượng / số nhiều / không đếm được nói chung: <em>Worshipping Kitchen Gods, paper clothes, flowers</em>.'
  },
  {
    id: 'en_hk1_gp_15',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U1–U6)',
    sourcePages: [52, 58],
    questionText: '[Unit 5 • Cụm từ cố định về phong tục] Choose the correct verbs/words in these Unit 5 fixed expressions:<br>(1) <em>________ with tradition</em> (phá bỏ truyền thống)<br>(2) <em>It is a ________ for people to + V</em><br>(3) <em>________ our ancestors</em>',
    options: [
      { text: '(1) break — (2) custom / tradition — (3) worship', isCorrect: true },
      { text: '(1) crash — (2) habit — (3) herd', isCorrect: false },
      { text: '(1) cut — (2) manner — (3) weave', isCorrect: false },
      { text: '(1) leave — (2) offering — (3) release', isCorrect: false }
    ],
    explanation: '<strong>Các cụm từ phong tục Unit 5 cần nhớ:</strong><br>• <strong>break with tradition</strong> (phá vỡ truyền thống) ↔ <strong>keep / follow a tradition</strong> (giữ/theo truyền thống)<br>• <strong>have a tradition / custom of + V-ing</strong> hoặc <strong>It is a custom for sb to + V</strong><br>• <strong>worship ancestors / the Kitchen Gods</strong> (thờ cúng tổ tiên / Táo quân).'
  },
  {
    id: 'en_hk1_gp_16',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U1–U6)',
    sourcePages: [65],
    questionText: '[Unit 6 • Thì Tương lai đơn] When do we use <strong>will / won’t + V(nguyên thể)</strong> in Unit 6, and which time signals go with it?',
    options: [
      { text: 'To describe future possibilities/predictions (soon, next year, tomorrow, I think/hope...)', isCorrect: true },
      { text: 'To describe completed actions at a specific past time (yesterday, ago)', isCorrect: false },
      { text: 'Always inside the “If” or “Unless” clause of a First Conditional', isCorrect: false },
      { text: 'To state fixed past habits that no longer happen now', isCorrect: false }
    ],
    explanation: '<strong>Thì Tương lai đơn (Unit 6):</strong> <em>S + will / won’t + V</em> diễn tả dự đoán, khả năng hoặc điều kiện ở tương lai (dấu hiệu: <em>soon, next week/year, tomorrow, Do you think...?</em>).'
  },
  {
    id: 'en_hk1_gp_17',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U1–U6)',
    sourcePages: [66],
    questionText: '[Unit 6 • Câu điều kiện loại 1] Which formula represents the <strong>First Conditional</strong> accurately?',
    options: [
      { text: 'If + S + V(Present Simple), S + will / won’t + V(bare infinitive)', isCorrect: true },
      { text: 'If + S + will + V, S + V(Present Simple)', isCorrect: false },
      { text: 'If + S + V(Past Simple), S + will + V', isCorrect: false },
      { text: 'If + S + V-ing, S + would + V', isCorrect: false }
    ],
    explanation: '<strong>Quy tắc vàng Unit 6:</strong> Mệnh đề <em>If</em> chia <strong>Hiện tại đơn</strong> (tuyệt đối KHÔNG dùng <em>will</em> trong mệnh đề <em>If</em>); mệnh đề chính dùng <strong>will / won’t + V</strong>.'
  },
  {
    id: 'en_hk1_gp_18',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U1–U6)',
    sourcePages: [66, 70],
    questionText: '[Unit 6 • Cấu trúc Unless] Which rule about <strong>“unless”</strong> is <strong>100% CORRECT</strong>?',
    options: [
      { text: 'Unless = If ... not (never put “not / don’t / doesn’t” after “unless”)', isCorrect: true },
      { text: 'Unless = If ... so (always followed by “don’t / doesn’t”)', isCorrect: false },
      { text: 'Unless must always be followed by “will + V” in the condition clause', isCorrect: false },
      { text: 'Unless can only stand at the end of a question, never at the start', isCorrect: false }
    ],
    explanation: '<strong>Unless = If ... not</strong> (“nếu ... không / trừ phi”). Ví dụ: <em>Unless you hurry up</em> = <em>If you don’t hurry up</em> (động từ sau <em>unless</em> chia khẳng định ở thì Hiện tại đơn).'
  },
  {
    id: 'en_hk1_gp_19',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U1–U6)',
    sourcePages: [62, 66],
    questionText: '[Unit 6 • Cụm từ thói quen & Chắc chắn] Choose the set with ALL correct Unit 6 expressions:<br>(1) Có thói quen làm gì • (2) Đang vội • (3) Bày tỏ sự chắc chắn (Everyday English)',
    options: [
      { text: '(1) be in the habit of + V-ing • (2) be in a hurry • (3) Sure. / Yes, certainly.', isCorrect: true },
      { text: '(1) be in the habit to + V • (2) be on a hurry • (3) I’m sorry I can’t.', isCorrect: false },
      { text: '(1) make a habit to + V • (2) be at hurry • (3) What a nice dogsled!', isCorrect: false },
      { text: '(1) break with habit • (2) in hurry • (3) In my opinion, no.', isCorrect: false }
    ],
    explanation: '<strong>Cụm từ Unit 6 cần nhớ:</strong><br>• <em>be <strong>in the habit of</strong> + V-ing</em> (có thói quen làm gì)<br>• <em>be <strong>in a hurry</strong></em> (đang vội vàng)<br>• <em>common practice</em> (thông lệ phổ biến)<br>• Bày tỏ sự chắc chắn: <strong>Sure. / Yes, certainly.</strong>'
  },
  {
    id: 'en_hk1_gphrase_ck1',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U1–U6)',
    sourcePages: [12, 13, 21, 31],
    type: 'keypoint_checklist',
    totalPoints: 3,
    questionText: 'Sổ tay Các cụm từ Ngữ pháp cần nhớ (Units 1–3): Hoàn thành các cấu trúc cốt lõi học sinh lớp 8 phải thuộc lòng trước kì thi Học kì 1.',
    keypoints: [
      {
        pointNum: 1,
        title: 'Unit 1 • Động từ & Cụm tính từ + V-ing',
        template: 'Nhóm chỉ + V-ing gồm enjoy, fancy, adore, {s1}, dislike; các cụm tính từ bắt buộc nhớ là be fond {s2}, be keen {s3}, be interested in, be crazy {s4} + V-ing.',
        slots: [
          { id: 's1', expected: 'detest', options: ['detest', 'want', 'decide', 'would like'] },
          { id: 's2', expected: 'of', options: ['of', 'on', 'in', 'about'] },
          { id: 's3', expected: 'on', options: ['on', 'of', 'at', 'with'] },
          { id: 's4', expected: 'about', options: ['about', 'in', 'on', 'for'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Unit 2 • So sánh hơn của trạng từ',
        template: 'Trạng từ ngắn thêm -er như hard → {s5}, early → earlier; trạng từ dài thêm {s6}; bất quy tắc well → {s7}; và luôn dùng từ nối {s8} (không dùng “as”).',
        slots: [
          { id: 's5', expected: 'harder', options: ['harder', 'more hardly', 'hardlier', 'the harder'] },
          { id: 's6', expected: 'more + adv', options: ['more + adv', 'the most + adv', 'adv + -lyer', 'as + adv'] },
          { id: 's7', expected: 'better', options: ['better', 'weller', 'more well', 'best'] },
          { id: 's8', expected: 'than', options: ['than', 'as', 'that', 'the'] }
        ]
      },
      {
        pointNum: 3,
        title: 'Unit 3 • Liên từ & Cụm động từ tuổi teen',
        template: 'Các từ nối for, and, but, or, so đứng sau dấu {s9}; còn {s10}, therefore, otherwise đứng giữa “;” và “,”. Cụm giới từ cần nhớ: concentrate {s11} và connect {s12}.',
        slots: [
          { id: 's9', expected: 'phẩy (,)', options: ['phẩy (,)', 'chấm phẩy (;)', 'hai chấm (:)', 'hỏi (?)'] },
          { id: 's10', expected: 'however', options: ['however', 'because', 'although', 'so'] },
          { id: 's11', expected: 'on', options: ['on', 'with', 'at', 'of'] },
          { id: 's12', expected: 'with', options: ['with', 'on', 'from', 'about'] }
        ]
      }
    ],
    fullSolution: `<div class="space-y-1.5 text-xs leading-relaxed">
      <div><strong>• Unit 1:</strong> <em>enjoy/fancy/adore/detest/dislike + V-ing</em>; <em>be fond <strong>of</strong>, keen <strong>on</strong>, interested <strong>in</strong>, crazy <strong>about</strong>, hooked <strong>on</strong>, <strong>into</strong> + V-ing</em>.</div>
      <div><strong>• Unit 2:</strong> <em>hard → <strong>harder</strong>, early → <strong>earlier</strong>, quickly → <strong>more quickly</strong>, well → <strong>better</strong>, badly → <strong>worse</strong> + <strong>than</strong></em>.</div>
      <div><strong>• Unit 3:</strong> <em>, for/and/but/or/so</em> vs <em>; <strong>however / therefore / otherwise</strong>,</em>; cụm từ: <em>concentrate <strong>on</strong>, connect <strong>with</strong>, put pressure <strong>on</strong></em>.</div>
    </div>`
  },
  {
    id: 'en_hk1_gphrase_ck2',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U1–U6)',
    sourcePages: [43, 52, 53, 65, 66],
    type: 'keypoint_checklist',
    totalPoints: 3,
    questionText: 'Sổ tay Các cụm từ Ngữ pháp cần nhớ (Units 4–6): Hoàn thành các quy tắc lượng từ, mạo từ, tương lai đơn, câu điều kiện loại 1 và cụm từ cố định.',
    keypoints: [
      {
        pointNum: 1,
        title: 'Unit 4 • Câu hỏi & Lượng từ',
        template: 'Với danh từ đếm được số nhiều, ta dùng How {s1} và {s2} (một vài). Với danh từ không đếm được (như information, housework, water), ta dùng How {s3} và {s4} (một chút).',
        slots: [
          { id: 's1', expected: 'many', options: ['many', 'much', 'little', 'tall'] },
          { id: 's2', expected: 'a few', options: ['a few', 'a little', 'much', 'an'] },
          { id: 's3', expected: 'much', options: ['much', 'many', 'few', 'which'] },
          { id: 's4', expected: 'a little', options: ['a little', 'a few', 'many', 'several'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Unit 5 • Mạo từ (a / an / the / Ø) & Cụm phong tục',
        template: 'Ta viết {s5} hour (âm h câm), play {s6} piano (nhạc cụ), nhưng dùng Ø (không mạo từ) trong by air, have breakfast, in October và in {s7}. Cụm từ cần nhớ: {s8} with tradition (phá bỏ truyền thống).',
        slots: [
          { id: 's5', expected: 'an', options: ['an', 'a', 'the', 'Ø'] },
          { id: 's6', expected: 'the', options: ['the', 'a', 'an', 'Ø'] },
          { id: 's7', expected: 'Viet Nam', options: ['Viet Nam', 'the Viet Nam', 'a Viet Nam', 'an Viet Nam'] },
          { id: 's8', expected: 'break', options: ['break', 'make', 'do', 'take'] }
        ]
      },
      {
        pointNum: 3,
        title: 'Unit 6 • Câu điều kiện loại 1, Unless & Thói quen',
        template: 'Trong câu điều kiện loại 1, mệnh đề If chia thì {s9}, còn mệnh đề chính dùng {s10} + V. Từ {s11} mang nghĩa “if ... not” (không thêm not phía sau). Cụm thói quen: in the habit {s12} + V-ing.',
        slots: [
          { id: 's9', expected: 'Hiện tại đơn', options: ['Hiện tại đơn', 'Tương lai đơn', 'Quá khứ đơn', 'Hiện tại hoàn thành'] },
          { id: 's10', expected: 'will / won’t', options: ['will / won’t', 'did / didn’t', 'would / wouldn’t', 'were'] },
          { id: 's11', expected: 'unless', options: ['unless', 'otherwise', 'however', 'therefore'] },
          { id: 's12', expected: 'of', options: ['of', 'to', 'on', 'for'] }
        ]
      }
    ],
    fullSolution: `<div class="space-y-1.5 text-xs leading-relaxed">
      <div><strong>• Unit 4:</strong> <em>How <strong>many</strong> / <strong>a few</strong> + N(số nhiều)</em> vs <em>How <strong>much</strong> / <strong>a little</strong> + N(không đếm được)</em>. Nêu quan điểm: <em>In my opinion, ... / I think that ...</em>.</div>
      <div><strong>• Unit 5:</strong> <em><strong>an</strong> hour</em>, <em>play <strong>the</strong> piano / dan tinh</em>, <em><strong>the</strong> Sun</em>, <em><strong>Ø</strong> by air / have breakfast / in October / in Viet Nam</em>; cụm từ: <em><strong>break</strong> with tradition, <strong>keep</strong> traditions alive, It is a <strong>custom</strong> for sb to V</em>.</div>
      <div><strong>• Unit 6:</strong> <em>If + S + V(Hiện tại đơn), S + <strong>will/won’t</strong> + V</em>; <em><strong>Unless</strong> = If ... not</em>; <em>be in the habit <strong>of</strong> + V-ing</em>; <em>be in a hurry</em>; <em>Sure. / Yes, certainly.</em></div>
    </div>`
  },

  // =========================================================================
  // PHẦN 4: NGỮ PHÁP – VẬN DỤNG & SỬA LỖI TỔNG HỢP (UNITS 1–5)
  // =========================================================================
  {
    id: 'en_hk1_gp_prac_1',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U1–U6)',
    sourcePages: [13, 38],
    questionText: '[Unit 1] Choose the correct option: <em>“Nam is keen on ________ origami, and he doesn’t mind ________ his younger sister how to fold a paper crane.”</em>',
    options: [
      { text: 'doing / showing', isCorrect: true },
      { text: 'to do / showing', isCorrect: false },
      { text: 'doing / to show', isCorrect: false },
      { text: 'do / show', isCorrect: false }
    ],
    explanation: 'Sau cụm tính từ + giới từ <em>be keen on</em> và động từ <em>mind</em> đều dùng <strong>V-ing</strong> → <strong>doing / showing</strong>.'
  },
  {
    id: 'en_hk1_gp_prac_2',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U1–U6)',
    sourcePages: [13, 18],
    questionText: '[Unit 1] Which verb form fits BOTH sentences?<br>(1) <em>“I detest ________ up early on cold winter Sundays.”</em><br>(2) <em>“We prefer ________ time outdoors rather than staying inside.”</em>',
    options: [
      { text: '(1) getting — (2) spending / to spend', isCorrect: true },
      { text: '(1) to get — (2) spend', isCorrect: false },
      { text: '(1) get — (2) spending', isCorrect: false },
      { text: '(1) getting — (2) spend', isCorrect: false }
    ],
    explanation: '<em>detest</em> <strong>chỉ</strong> đi với <em>V-ing</em> (<strong>getting</strong>); còn <em>prefer</em> đi được với cả <strong>V-ing hoặc to V</strong> (<strong>spending / to spend</strong>).'
  },
  {
    id: 'en_hk1_gp_prac_3',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U1–U6)',
    sourcePages: [14, 18],
    questionText: '[Unit 1] Find and correct the mistake: <em>“My cousin is crazy in collecting stamps, and she fancies to exchange them with pen friends.”</em>',
    options: [
      { text: 'crazy in → crazy about; to exchange → exchanging', isCorrect: true },
      { text: 'collecting → to collect; pen friends → pen friend', isCorrect: false },
      { text: 'is → are; fancies → fancy', isCorrect: false },
      { text: 'crazy in → crazy on; fancies → enjoys to', isCorrect: false }
    ],
    explanation: 'Cụm đúng là <strong>be crazy about</strong> (không dùng <em>in</em>) và sau <strong>fancy</strong> chỉ dùng <strong>V-ing</strong> (<strong>exchanging</strong>).'
  },
  {
    id: 'en_hk1_gp_prac_4',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U1–U6)',
    sourcePages: [21, 38],
    questionText: '[Unit 2] Complete the sentence with comparative adverbs: <em>“Nick solved the puzzle ________ than I did, because he thought ________ and checked every clue.”</em>',
    options: [
      { text: 'faster / more carefully', isCorrect: true },
      { text: 'more fast / carefullier', isCorrect: false },
      { text: 'faster / careful', isCorrect: false },
      { text: 'the faster / more carefully', isCorrect: false }
    ],
    explanation: 'Trạng từ ngắn <em>fast → <strong>faster</strong></em>; trạng từ dài đuôi -ly <em>carefully → <strong>more carefully</strong></em>.'
  },
  {
    id: 'en_hk1_gp_prac_5',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U1–U6)',
    sourcePages: [21, 38],
    questionText: '[Unit 2] Choose the correct comparative forms: <em>“During harvest time, farmers work ________ and get up ________ than usual, so they sleep ________ at night.”</em>',
    options: [
      { text: 'harder / earlier / more soundly', isCorrect: true },
      { text: 'more hardly / more early / soundlier', isCorrect: false },
      { text: 'harder / the earlier / more sound', isCorrect: false },
      { text: 'more hard / earlier / soundly', isCorrect: false }
    ],
    explanation: '<em>hard → <strong>harder</strong></em> (chú ý <em>hardly</em> mang nghĩa “hầu như không”); <em>early → <strong>earlier</strong></em>; <em>soundly → <strong>more soundly</strong></em>.'
  },
  {
    id: 'en_hk1_gp_prac_6',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U1–U6)',
    sourcePages: [26],
    questionText: '[Unit 2] Find the mistake in each sentence and pick the right correction:<br>(1) <em>“Hoa speaks English more fluent than last year.”</em><br>(2) <em>“The swallow flies more highly than the sparrow.”</em>',
    options: [
      { text: '(1) more fluent → more fluently; (2) more highly → higher', isCorrect: true },
      { text: '(1) more fluent → fluentlier; (2) than → as', isCorrect: false },
      { text: '(1) speaks → talks; (2) more highly → more high', isCorrect: false },
      { text: '(1) than → as; (2) flies → fly', isCorrect: false }
    ],
    explanation: '(1) Bổ nghĩa cho động từ <em>speaks</em> cần trạng từ → <strong>more fluently</strong>.<br>(2) Trạng từ chỉ độ cao là <em>high</em> (1 âm tiết) → so sánh hơn là <strong>higher</strong> (<em>highly</em> mang nghĩa trừu tượng “rất cao/hết sức”).'
  },
  {
    id: 'en_hk1_gp_prac_7',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U1–U6)',
    sourcePages: [21],
    questionText: '[Unit 2] Rewrite the situation using a comparative adverb: <em>“Mai’s test score was 9.5, while Minh’s score was 8.0.”</em>',
    options: [
      { text: 'Mai did better on the test than Minh did.', isCorrect: true },
      { text: 'Mai did weller on the test than Minh did.', isCorrect: false },
      { text: 'Mai did better on the test as Minh did.', isCorrect: false },
      { text: 'Mai did the better on the test than Minh.', isCorrect: false }
    ],
    explanation: 'Trạng từ <em>well</em> chuyển sang so sánh hơn bất quy tắc là <strong>better ... than</strong>.'
  },
  {
    id: 'en_hk1_gp_prac_8',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U1–U6)',
    sourcePages: [31, 36],
    questionText: '[Unit 3] Identify the sentence type: <em>“My classmates and I often discuss schoolwork and share notes on our class forum.”</em>',
    options: [
      { text: 'A simple sentence (one subject “My classmates and I” + compound verb “discuss ... and share”)', isCorrect: true },
      { text: 'A compound sentence (because it contains the word “and”)', isCorrect: false },
      { text: 'A compound sentence joined by a conjunctive adverb', isCorrect: false },
      { text: 'A complex sentence with a relative clause', isCorrect: false }
    ],
    explanation: 'Câu đơn (<strong>simple sentence</strong>) có thể có chủ ngữ ghép hoặc động từ ghép nối bằng <em>and</em>, miễn là chỉ có <strong>1 mệnh đề độc lập</strong> (S + V), không tách thành 2 mệnh đề S+V độc lập.'
  },
  {
    id: 'en_hk1_gp_prac_9',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U1–U6)',
    sourcePages: [31, 38],
    questionText: '[Unit 3] Pay attention to BOTH meaning and punctuation:<br><em>“Phong wants to join the badminton club; ________, he has an extra maths class on Tuesday afternoons.”</em>',
    options: [
      { text: 'however', isCorrect: true },
      { text: 'but', isCorrect: false },
      { text: 'therefore', isCorrect: false },
      { text: 'otherwise', isCorrect: false }
    ],
    explanation: 'Có dấu chấm phẩy <strong>(;)</strong> phía trước và dấu phẩy <strong>(,)</strong> phía sau → loại <em>but</em>. Hai vế tương phản (muốn tham gia nhưng lại trùng lịch học thêm) → chọn <strong>however</strong>.'
  },
  {
    id: 'en_hk1_gp_prac_10',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U1–U6)',
    sourcePages: [31, 38],
    questionText: '[Unit 3] Choose the best linker:<br><em>“We must turn off the notifications while studying; ________, we won’t be able to concentrate on the lesson.”</em>',
    options: [
      { text: 'otherwise', isCorrect: true },
      { text: 'therefore', isCorrect: false },
      { text: 'however', isCorrect: false },
      { text: 'so', isCorrect: false }
    ],
    explanation: '<strong>otherwise</strong> (= nếu không thì) nằm giữa <em>;</em> và <em>,</em> diễn tả hậu quả nếu không tắt thông báo.'
  },
  {
    id: 'en_hk1_gp_prac_11',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U1–U6)',
    sourcePages: [31, 36],
    questionText: '[Unit 3] Choose the correct option:<br><em>“Parents shouldn’t put too much pressure on teens, ________ they may feel stressed and lose confidence.”</em>',
    options: [
      { text: 'for (or “or”)', isCorrect: false },
      { text: 'so', isCorrect: false },
      { text: 'or', isCorrect: true },
      { text: 'therefore', isCorrect: false }
    ],
    explanation: 'Sau dấu phẩy (,), chọn liên từ kết hợp. Câu khuyên “Cha mẹ không nên gây áp lực quá nhiều cho con, <strong>kẻo / nếu không thì (or)</strong> các con có thể bị căng thẳng”. (Không dùng <em>therefore</em> sau dấu phẩy đơn).'
  },
  {
    id: 'en_hk1_gp_prac_12',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U1–U6)',
    sourcePages: [31, 36],
    questionText: '[Unit 3] Combine the two sentences using the word in brackets correctly:<br><em>“Mai practised speaking English every day. She won first prize in the contest.”</em> (therefore)',
    options: [
      { text: 'Mai practised speaking English every day; therefore, she won first prize in the contest.', isCorrect: true },
      { text: 'Mai practised speaking English every day, therefore she won first prize in the contest.', isCorrect: false },
      { text: 'Mai practised speaking English every day; therefore she won first prize in the contest.', isCorrect: false },
      { text: 'Mai therefore practised speaking English every day, she won first prize.', isCorrect: false }
    ],
    explanation: 'Khi nối 2 mệnh đề bằng <strong>therefore</strong>, phải dùng <strong>dấu chấm phẩy (;)</strong> trước <em>therefore</em> và <strong>dấu phẩy (,)</strong> ngay sau nó.'
  },
  {
    id: 'en_hk1_gp_prac_13',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U1–U6)',
    sourcePages: [43, 48],
    questionText: '[Unit 4] Change this past-simple sentence into a Yes / No question:<br><em>“The villagers built this communal house fifty years ago.”</em>',
    options: [
      { text: 'Did the villagers build this communal house fifty years ago?', isCorrect: true },
      { text: 'Did the villagers built this communal house fifty years ago?', isCorrect: false },
      { text: 'Were the villagers build this communal house fifty years ago?', isCorrect: false },
      { text: 'Do the villagers built this communal house fifty years ago?', isCorrect: false }
    ],
    explanation: 'Thì quá khứ đơn với động từ thường <em>built</em>: mượn trợ động từ <strong>Did + S + V(nguyên thể)</strong> → <em>Did the villagers <strong>build</strong>...?</em>'
  },
  {
    id: 'en_hk1_gp_prac_14',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U1–U6)',
    sourcePages: [43, 48],
    questionText: '[Unit 4] Make a Wh-question for the underlined phrase:<br><em>“The Ede people hold the Elephant Race Festival <u>in Dak Lak</u>.”</em>',
    options: [
      { text: 'Where do the Ede people hold the Elephant Race Festival?', isCorrect: true },
      { text: 'Where are the Ede people hold the Elephant Race Festival?', isCorrect: false },
      { text: 'When do the Ede people hold the Elephant Race Festival?', isCorrect: false },
      { text: 'Where the Ede people hold the Elephant Race Festival?', isCorrect: false }
    ],
    explanation: 'Cụm gạch chân chỉ địa điểm → dùng <strong>Where</strong> + trợ động từ thì hiện tại đơn <strong>do</strong> + S + V(nguyên thể).'
  },
  {
    id: 'en_hk1_gp_prac_15',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U1–U6)',
    sourcePages: [43, 70],
    questionText: '[Unit 4] Choose the right quantifiers: <em>“There are only ________ stilt houses left in this area, and we don’t have ________ information about their builders.”</em>',
    options: [
      { text: 'a few / much', isCorrect: true },
      { text: 'a little / many', isCorrect: false },
      { text: 'a few / many', isCorrect: false },
      { text: 'much / a little', isCorrect: false }
    ],
    explanation: '<em>stilt houses</em> là danh từ đếm được số nhiều → dùng <strong>a few</strong>; <em>information</em> là danh từ không đếm được (trong câu phủ định) → dùng <strong>much</strong>.'
  },
  {
    id: 'en_hk1_gp_prac_16',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U1–U6)',
    sourcePages: [48],
    questionText: '[Unit 4] Find and correct the TWO errors in the sentence:<br><em>“Much minority children help their parents do houseworks after school.”</em>',
    options: [
      { text: 'Much → Many; houseworks → housework', isCorrect: true },
      { text: 'children → childs; after → before', isCorrect: false },
      { text: 'Much → A little; parents → parent', isCorrect: false },
      { text: 'help → helps; houseworks → a housework', isCorrect: false }
    ],
    explanation: '<em>children</em> là danh từ số nhiều đếm được → phải dùng <strong>Many</strong>; <em>housework</em> là danh từ không đếm được → không thêm <em>-s</em> (<strong>housework</strong>).'
  },
  {
    id: 'en_hk1_gp_prac_17',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U1–U6)',
    sourcePages: [53, 58, 70],
    questionText: '[Unit 5] Complete the sentences with <strong>a, an, the,</strong> or <strong>Ø</strong>:<br>(1) <em>“It takes about ________ hour to travel from Ha Noi to Bat Trang pottery village.”</em><br>(2) <em>“The village is famous for ________ traditional craft of pottery making.”</em>',
    options: [
      { text: '(1) an — (2) the', isCorrect: true },
      { text: '(1) a — (2) Ø', isCorrect: false },
      { text: '(1) an — (2) a', isCorrect: false },
      { text: '(1) the — (2) Ø', isCorrect: false }
    ],
    explanation: '(1) <em>hour</em> đọc là /ˈaʊə/ (âm h câm) → <strong>an hour</strong>.<br>(2) Câu Review 2 SGK: nghề làm gốm được xác định cụ thể bằng cụm “of pottery making” → <strong>the</strong> traditional craft.'
  },
  {
    id: 'en_hk1_gp_prac_18',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U1–U6)',
    sourcePages: [53, 58, 70],
    questionText: '[Unit 5] Complete the sentences with <strong>a, an, the,</strong> or <strong>Ø</strong>:<br>(1) <em>“Tet is coming. I see ________ flowers and ornamental trees everywhere.”</em><br>(2) <em>“My grandparents live in ________ Viet Nam and always have ________ breakfast at 6 a.m.”</em>',
    options: [
      { text: '(1) Ø — (2) Ø / Ø', isCorrect: true },
      { text: '(1) the — (2) the / a', isCorrect: false },
      { text: '(1) a — (2) Ø / the', isCorrect: false },
      { text: '(1) Ø — (2) the / Ø', isCorrect: false }
    ],
    explanation: 'Áp dụng Zero article (<strong>Ø</strong>):<br>• <em>flowers</em> (danh từ số nhiều nói chung) → <strong>Ø</strong><br>• <em>Viet Nam</em> (tên quốc gia thông thường) → <strong>Ø</strong><br>• <em>have breakfast</em> (bữa ăn nói chung) → <strong>Ø</strong>.'
  },
  {
    id: 'en_hk1_gp_prac_19',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U1–U6)',
    sourcePages: [53, 58],
    questionText: '[Unit 5] Find and correct the mistake in the sentence:<br><em>“Worshipping (A) the Kitchen Gods is (B) a long-standing tradition (C) in the Viet Nam (D).”</em>',
    options: [
      { text: 'D: omit “the” → in Viet Nam', isCorrect: true },
      { text: 'A: Worshipping → The worshipping', isCorrect: false },
      { text: 'B: is → are', isCorrect: false },
      { text: 'C: a → an', isCorrect: false }
    ],
    explanation: 'Không dùng mạo từ <em>the</em> trước tên quốc gia thông thường như <strong>Viet Nam</strong> → sửa thành <strong>in Viet Nam</strong> (chú ý: <em>the Kitchen Gods</em> đúng vì Táo quân là đối tượng cụ thể/duy nhất trong tín ngưỡng).'
  },
  {
    id: 'en_hk1_gp_prac_20',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U1–U6)',
    sourcePages: [53, 58],
    questionText: '[Unit 5] Find and correct the mistake in the sentence:<br><em>“It’s (A) an custom for (B) Vietnamese families to visit (C) pagodas on (D) New Year’s Day.”</em>',
    options: [
      { text: 'A: an → a (“a custom”)', isCorrect: true },
      { text: 'B: for → of', isCorrect: false },
      { text: 'C: pagodas → the pagodas', isCorrect: false },
      { text: 'D: on → in', isCorrect: false }
    ],
    explanation: '<em>custom</em> (/ˈkʌstəm/) bắt đầu bằng phụ âm /k/ → dùng <strong>a custom</strong> (không dùng <em>an</em>).'
  },
  {
    id: 'en_hk1_gp_prac_21',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U1–U6)',
    sourcePages: [65, 70],
    questionText: '[Unit 6] Complete the sentences with the correct verb forms:<br>(1) <em>“If she (maintain) ________ her daily exercise habit, she (stay) ________ in shape.”</em><br>(2) <em>“Do you think online learning (replace) ________ traditional classes soon?”</em>',
    options: [
      { text: '(1) maintains / will stay — (2) will replace', isCorrect: true },
      { text: '(1) will maintain / stays — (2) replaces', isCorrect: false },
      { text: '(1) maintain / will stay — (2) replaced', isCorrect: false },
      { text: '(1) maintains / stays — (2) is replacing', isCorrect: false }
    ],
    explanation: '(1) Câu điều kiện loại 1: mệnh đề <em>If</em> chia hiện tại đơn với chủ ngữ số ít <em>she → <strong>maintains</strong></em>; mệnh đề chính dùng <strong>will stay</strong>.<br>(2) Dự đoán tương lai với <em>Do you think... soon?</em> → <strong>will replace</strong>.'
  },
  {
    id: 'en_hk1_gp_prac_22',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U1–U6)',
    sourcePages: [66, 70],
    questionText: '[Unit 6] Rewrite the sentence using <strong>“Unless”</strong> without changing its meaning:<br><em>“If Nam doesn’t hurry up, he will miss the early ferry.”</em>',
    options: [
      { text: 'Unless Nam hurries up, he will miss the early ferry.', isCorrect: true },
      { text: 'Unless Nam doesn’t hurry up, he will miss the early ferry.', isCorrect: false },
      { text: 'Unless Nam hurries up, he won’t miss the early ferry.', isCorrect: false },
      { text: 'Unless Nam will hurry up, he misses the early ferry.', isCorrect: false }
    ],
    explanation: '<em>If Nam doesn’t hurry up</em> = <strong>Unless Nam hurries up</strong> (chú ý bỏ <em>doesn’t</em> và chia <em>hurry → hurries</em> với chủ ngữ số ít <em>Nam</em>).'
  },
  {
    id: 'en_hk1_gp_prac_23',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U1–U6)',
    sourcePages: [66, 70],
    questionText: '[Unit 6] Rewrite using <strong>“If”</strong>:<br><em>“Don’t look at the computer screen for too long, or your eyes will get tired.”</em>',
    options: [
      { text: 'If you look at the computer screen for too long, your eyes will get tired.', isCorrect: true },
      { text: 'If you don’t look at the computer screen for too long, your eyes will get tired.', isCorrect: false },
      { text: 'Unless you look at the computer screen for too long, your eyes will get tired.', isCorrect: false },
      { text: 'If you will look at the computer screen for too long, your eyes get tired.', isCorrect: false }
    ],
    explanation: 'Câu mệnh lệnh phủ định + <em>or</em> (“Đừng nhìn màn hình quá lâu, kẻo mắt sẽ mỏi”) tương đương với: <strong>If you look at the computer screen for too long, your eyes will get tired.</strong>'
  },
  {
    id: 'en_hk1_gp_prac_24',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U1–U6)',
    sourcePages: [66],
    questionText: '[Unit 6] Find and correct the TWO errors in the sentences:<br>(1) <em>“If it will rain this afternoon, we won’t go to the outdoor festival.”</em><br>(2) <em>“Unless you don’t practise regularly, you won’t win the prize.”</em>',
    options: [
      { text: '(1) will rain → rains; (2) don’t practise → practise', isCorrect: true },
      { text: '(1) won’t go → don’t go; (2) won’t win → don’t win', isCorrect: false },
      { text: '(1) will rain → rained; (2) Unless → If not', isCorrect: false },
      { text: '(1) to → in; (2) regularly → regular', isCorrect: false }
    ],
    explanation: 'Hai lỗi sai kinh điển ở Unit 6:<br>(1) Không dùng <em>will</em> trong mệnh đề <em>If</em> → <strong>rains</strong>.<br>(2) Không dùng phủ định sau <em>Unless</em> → <strong>practise</strong>.'
  },
  {
    id: 'en_hk1_gp_prac_25',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U1–U6)',
    sourcePages: [62, 66],
    questionText: '[Unit 6] Find and correct the mistake:<br><em>“My brother (A) is in the habit (B) to drink coffee when he (C) is not in a hurry (D).”</em>',
    options: [
      { text: 'B: to drink → of drinking (“in the habit of + V-ing”)', isCorrect: true },
      { text: 'A: is → are', isCorrect: false },
      { text: 'C: is not → won’t be', isCorrect: false },
      { text: 'D: in a hurry → on a hurry', isCorrect: false }
    ],
    explanation: 'Cụm cố định Unit 6 là <strong>be in the habit of + V-ing</strong> (có thói quen làm gì) → sửa <em>to drink</em> thành <strong>of drinking</strong>.'
  },

  // =========================================================================
  // PHẦN 5: REVIEW 2 (UNITS 4 – 5 – 6) – LANGUAGE (TR. 70 SGK / TR. 72 PDF)
  // =========================================================================
  {
    id: 'en_hk1_rev2_lang_1',
    exKey: 'review2_language',
    exTitle: 'Review 2 • Language (tr. 72 PDF)',
    sourcePages: [72],
    isAudioQuiz: true,
    questionText: '[Review 2 • Pronunciation Ex 1.1, Track 38] Circle the word which has the underlined part pronounced differently:',
    options: [
      { text: 'A. <u>c</u>ulture', raw: 'culture', isCorrect: false },
      { text: 'B. <u>c</u>ommunity', raw: 'community', isCorrect: false },
      { text: 'C. <u>c</u>ircle', raw: 'circle', isCorrect: true },
      { text: 'D. <u>c</u>ustom', raw: 'custom', isCorrect: false }
    ],
    explanation: 'Chữ cái <strong>c</strong> trong <em>circle</em> (/ˈsɜːkl/) phát âm là <strong>/s/</strong>; trong <em>culture</em> (/ˈkʌltʃə/), <em>community</em> (/kəˈmjuːnəti/) và <em>custom</em> (/ˈkʌstəm/) đều phát âm là <strong>/k/</strong>.'
  },
  {
    id: 'en_hk1_rev2_lang_2',
    exKey: 'review2_language',
    exTitle: 'Review 2 • Language (tr. 72 PDF)',
    sourcePages: [72],
    isAudioQuiz: true,
    questionText: '[Review 2 • Pronunciation Ex 1.2, Track 38] Circle the word which has the underlined part pronounced differently:',
    options: [
      { text: 'A. ide<u>n</u>tify', raw: 'identify', isCorrect: false },
      { text: 'B. tha<u>n</u>k', raw: 'thank', isCorrect: true },
      { text: 'C. da<u>n</u>ce', raw: 'dance', isCorrect: false },
      { text: 'D. pla<u>n</u>', raw: 'plan', isCorrect: false }
    ],
    explanation: 'Chữ cái <strong>n</strong> trong <em>thank</em> (/θæŋk/) phát âm là <strong>/ŋ/</strong> (đứng trước âm /k/); trong <em>identify</em> (/aɪˈdentɪfaɪ/), <em>dance</em> (/dɑːns/) và <em>plan</em> (/plæn/) phát âm là <strong>/n/</strong>.'
  },
  {
    id: 'en_hk1_rev2_lang_3',
    exKey: 'review2_language',
    exTitle: 'Review 2 • Language (tr. 72 PDF)',
    sourcePages: [72],
    isAudioQuiz: true,
    questionText: '[Review 2 • Pronunciation Ex 1.3, Track 38] Circle the word which has the underlined part pronounced differently:',
    options: [
      { text: 'A. bri<u>ng</u>', raw: 'bring', isCorrect: false },
      { text: 'B. si<u>ng</u>', raw: 'sing', isCorrect: false },
      { text: 'C. spri<u>ng</u>', raw: 'spring', isCorrect: false },
      { text: 'D. lo<u>ng</u>evity', raw: 'longevity', isCorrect: true }
    ],
    explanation: 'Cụm <strong>ng</strong> trong <em>bring</em> (/brɪŋ/), <em>sing</em> (/sɪŋ/), <em>spring</em> (/sprɪŋ/) phát âm là <strong>/ŋ/</strong>; còn trong <em>longevity</em> (/lɒnˈdʒevəti/) phát âm là <strong>/ndʒ/</strong>.'
  },
  {
    id: 'en_hk1_rev2_lang_4',
    exKey: 'review2_language',
    exTitle: 'Review 2 • Language (tr. 72 PDF)',
    sourcePages: [72],
    isAudioQuiz: true,
    questionText: '[Review 2 • Pronunciation Ex 1.4, Track 38] Circle the word which has the underlined part pronounced differently:',
    options: [
      { text: 'A. fi<u>g</u>ure', raw: 'figure', isCorrect: true },
      { text: 'B. dan<u>g</u>er', raw: 'danger', isCorrect: false },
      { text: 'C. en<u>g</u>ine', raw: 'engine', isCorrect: false },
      { text: 'D. chan<u>g</u>e', raw: 'change', isCorrect: false }
    ],
    explanation: 'Chữ cái <strong>g</strong> trong <em>figure</em> (/ˈfɪɡə/) phát âm là <strong>/ɡ/</strong>; còn trong <em>danger</em> (/ˈdeɪndʒə/), <em>engine</em> (/ˈendʒɪn/) và <em>change</em> (/tʃeɪndʒ/) đều phát âm là <strong>/dʒ/</strong>.'
  },
  {
    id: 'en_hk1_rev2_lang_5',
    exKey: 'review2_language',
    exTitle: 'Review 2 • Language (tr. 72 PDF)',
    sourcePages: [72],
    isAudioQuiz: true,
    questionText: '[Review 2 • Pronunciation Ex 1.5, Track 38] Circle the word which has the underlined part pronounced differently:',
    options: [
      { text: 'A. <u>g</u>rowth', raw: 'growth', isCorrect: false },
      { text: 'B. <u>g</u>lobe', raw: 'globe', isCorrect: false },
      { text: 'C. <u>g</u>round', raw: 'ground', isCorrect: false },
      { text: 'D. <u>g</u>ender', raw: 'gender', isCorrect: true }
    ],
    explanation: 'Chữ cái <strong>g</strong> trong <em>gender</em> (/ˈdʒendə/) phát âm là <strong>/dʒ/</strong>; còn trong <em>growth</em> (/ɡrəʊθ/), <em>globe</em> (/ɡləʊb/) và <em>ground</em> (/ɡraʊnd/) đều phát âm là <strong>/ɡ/</strong>.'
  },
  {
    id: 'en_hk1_rev2_lang_6',
    exKey: 'review2_language',
    exTitle: 'Review 2 • Language (tr. 72 PDF)',
    sourcePages: [64, 72],
    isAudioQuiz: true,
    questionText: '[Ôn tập phát âm U4–U6 • /br/ vs /pr/] Choose the word whose consonant cluster is pronounced differently from the others:',
    options: [
      { text: 'A. <u>br</u>ave', raw: 'brave', isCorrect: false },
      { text: 'B. <u>br</u>other', raw: 'brother', isCorrect: false },
      { text: 'C. <u>br</u>ead', raw: 'bread', isCorrect: false },
      { text: 'D. <u>pr</u>actice', raw: 'practice', isCorrect: true }
    ],
    explanation: '<em>practice</em> (/ˈpræktɪs/) bắt đầu bằng cụm phụ âm <strong>/pr/</strong> (như <em>prize, protect</em>); <em>brave, brother, bread</em> bắt đầu bằng <strong>/br/</strong>. <em>(Lưu ý đối chiếu: SGK Review 2 Ex 1 tr. 72 PDF gồm 5 câu gốc trên cặp âm c /k/–/s/, n/ng /n/–/ŋ/–/ndʒ/, g /ɡ/–/dʒ/; cụm /br/–/pr/ được củng cố thêm từ Unit 6).'
  },
  {
    id: 'en_hk1_rev2_lang_7',
    exKey: 'review2_language',
    exTitle: 'Review 2 • Language (tr. 72 PDF)',
    sourcePages: [72],
    questionText: '[Review 2 • Vocabulary Ex 2] Match each verb or verb phrase in column A with a noun or noun phrase in column B:',
    readingContext: REV2_LANG_EX2_TABLE,
    options: [
      { text: '1-d (weave clothing) • 2-e (chase away bad spirits) • 3-b (harvest crops) • 4-a (overlook terraced fields) • 5-c (make crafts)', isCorrect: true },
      { text: '1-c (weave crafts) • 2-e (chase away bad spirits) • 3-a (harvest terraced fields) • 4-b (overlook crops) • 5-d (make clothing)', isCorrect: false },
      { text: '1-d (weave clothing) • 2-a (chase away terraced fields) • 3-b (harvest crops) • 4-e (overlook bad spirits) • 5-c (make crafts)', isCorrect: false },
      { text: '1-b (weave crops) • 2-e (chase away bad spirits) • 3-d (harvest clothing) • 4-a (overlook terraced fields) • 5-c (make crafts)', isCorrect: false }
    ],
    explanation: 'Đáp án chuẩn Ex 2 trang 70 SGK (tr. 72 PDF):<br>1-d: <em>weave clothing</em> (dệt quần áo) • 2-e: <em>chase away bad spirits</em> (xua đuổi tà ma) • 3-b: <em>harvest crops</em> (thu hoạch mùa màng) • 4-a: <em>overlook terraced fields</em> (nhìn ra ruộng bậc thang) • 5-c: <em>make crafts</em> (làm hàng thủ công).'
  },
  {
    id: 'en_hk1_rev2_lang_8',
    exKey: 'review2_language',
    exTitle: 'Review 2 • Language (tr. 72 PDF)',
    sourcePages: [72],
    type: 'keypoint_checklist',
    totalPoints: 5,
    questionText: '[Review 2 • Vocabulary Ex 3] Complete the 5 sentences with the exact words and phrases from the box: <em>habit, lifestyle, minority group, festivals, decorative items</em>.',
    keypoints: [
      {
        pointNum: 1,
        title: 'Sentence 1',
        template: 'Ethnic minority girls wear a lot of beautiful {s1} on special occasions.',
        slots: [{ id: 's1', expected: 'decorative items', options: ['decorative items', 'festivals', 'lifestyle', 'habit', 'minority group'] }]
      },
      {
        pointNum: 2,
        title: 'Sentence 2',
        template: 'I love attending local {s2} in my area because they are unique.',
        slots: [{ id: 's2', expected: 'festivals', options: ['festivals', 'decorative items', 'habit', 'lifestyle', 'minority group'] }]
      },
      {
        pointNum: 3,
        title: 'Sentence 3',
        template: 'It was a big change in {s3} when my family moved from the city to the countryside.',
        slots: [{ id: 's3', expected: 'lifestyle', options: ['lifestyle', 'minority group', 'festivals', 'habit', 'decorative items'] }]
      },
      {
        pointNum: 4,
        title: 'Sentence 4',
        template: 'I’d prefer you not to make a {s4} of going to bed late.',
        slots: [{ id: 's4', expected: 'habit', options: ['habit', 'lifestyle', 'festivals', 'minority group', 'decorative items'] }]
      },
      {
        pointNum: 5,
        title: 'Sentence 5',
        template: 'The Bahnar is a large ethnic {s5} in the Central Highlands.',
        slots: [{ id: 's5', expected: 'minority group', options: ['minority group', 'decorative items', 'festivals', 'lifestyle', 'habit'] }]
      }
    ],
    fullSolution: `<div class="space-y-1 text-xs leading-relaxed">
      <div><strong>1. decorative items</strong> (đồ trang trí / phụ kiện trang trí)</div>
      <div><strong>2. festivals</strong> (lễ hội địa phương)</div>
      <div><strong>3. lifestyle</strong> (thay đổi lối sống)</div>
      <div><strong>4. habit</strong> (<em>make a habit of + V-ing</em>: tạo thành thói quen)</div>
      <div><strong>5. minority group</strong> (nhóm dân tộc thiểu số)</div>
    </div>`
  },
  {
    id: 'en_hk1_rev2_lang_9',
    exKey: 'review2_language',
    exTitle: 'Review 2 • Language (tr. 72 PDF)',
    sourcePages: [72],
    questionText: '[Review 2 • Grammar Ex 4.1] Choose the correct answer A, B, or C:<br><em>“Tet is coming. I see ________ flowers and ornamental trees everywhere.”</em>',
    options: [
      { text: 'A. a', isCorrect: false },
      { text: 'B. the', isCorrect: false },
      { text: 'C. Ø', isCorrect: true }
    ],
    explanation: '<em>flowers and ornamental trees</em> là danh từ số nhiều mang nghĩa chung chung → không dùng mạo từ (<strong>C. Ø</strong>).'
  },
  {
    id: 'en_hk1_rev2_lang_10',
    exKey: 'review2_language',
    exTitle: 'Review 2 • Language (tr. 72 PDF)',
    sourcePages: [72],
    questionText: '[Review 2 • Grammar Ex 4.2] Choose the correct answer A, B, or C:<br><em>“Bat Trang Village is famous for ________ traditional craft of pottery making.”</em>',
    options: [
      { text: 'A. a', isCorrect: false },
      { text: 'B. the', isCorrect: true },
      { text: 'C. Ø', isCorrect: false }
    ],
    explanation: '<em>traditional craft</em> được xác định cụ thể bởi cụm “of pottery making” phía sau → dùng mạo từ xác định <strong>B. the</strong>.'
  },
  {
    id: 'en_hk1_rev2_lang_11',
    exKey: 'review2_language',
    exTitle: 'Review 2 • Language (tr. 72 PDF)',
    sourcePages: [72],
    questionText: '[Review 2 • Grammar Ex 4.3] Choose the correct answer A, B, or C:<br><em>– Hi, Trang. ________ are things in Hue?<br>– Everything’s great. The weather’s fantastic, and the food’s delicious.</em>',
    options: [
      { text: 'A. How', isCorrect: true },
      { text: 'B. What', isCorrect: false },
      { text: 'C. Where', isCorrect: false }
    ],
    explanation: 'Câu hỏi thăm tình hình quen thuộc: <strong>How are things in...?</strong> (Mọi việc ở Huế thế nào?).'
  },
  {
    id: 'en_hk1_rev2_lang_12',
    exKey: 'review2_language',
    exTitle: 'Review 2 • Language (tr. 72 PDF)',
    sourcePages: [72],
    questionText: '[Review 2 • Grammar Ex 4.4] Choose the correct answer A, B, or C:<br><em>“________ street food in Viet Nam is most popular among foreign visitors?”</em>',
    options: [
      { text: 'A. How', isCorrect: false },
      { text: 'B. What', isCorrect: true },
      { text: 'C. Why', isCorrect: false }
    ],
    explanation: 'Hỏi “Món ăn đường phố nào / cái gì phổ biến nhất?” → dùng <strong>B. What</strong> (<em>What street food...</em>).'
  },
  {
    id: 'en_hk1_rev2_lang_13',
    exKey: 'review2_language',
    exTitle: 'Review 2 • Language (tr. 72 PDF)',
    sourcePages: [72],
    questionText: '[Review 2 • Grammar Ex 4.5] Choose the correct answer A, B, or C:<br><em>“I’m searching for ________ information about the lifestyle of the Van Kieu in central Viet Nam.”</em>',
    options: [
      { text: 'A. some', isCorrect: true },
      { text: 'B. many', isCorrect: false },
      { text: 'C. an', isCorrect: false }
    ],
    explanation: '<em>information</em> là danh từ không đếm được → không dùng <em>many</em> hay <em>an</em>, chọn <strong>A. some</strong>.'
  },
  {
    id: 'en_hk1_rev2_lang_14',
    exKey: 'review2_language',
    exTitle: 'Review 2 • Language (tr. 72 PDF)',
    sourcePages: [72],
    questionText: '[Review 2 • Grammar Ex 5 (1–3)] Use the correct forms of the verbs in brackets:<br>1. Next year we (build) ________ a house overlooking the lake.<br>2. Spring is coming, so we (celebrate) ________ the Ban Flower Festival soon.<br>3. If you have a chance to travel on a dogsled, you (never forget) ________ it.',
    options: [
      { text: '1. will build — 2. will celebrate — 3. will never forget', isCorrect: true },
      { text: '1. build — 2. celebrated — 3. never forget', isCorrect: false },
      { text: '1. will build — 2. celebrate — 3. never will forget', isCorrect: false },
      { text: '1. built — 2. will celebrate — 3. won’t never forget', isCorrect: false }
    ],
    explanation: '1 &amp; 2 có <em>Next year / soon</em> → chia tương lai đơn <strong>will build</strong>, <strong>will celebrate</strong>.<br>3 là câu điều kiện loại 1 (<em>If you have...</em>) → <strong>will never forget</strong>.'
  },
  {
    id: 'en_hk1_rev2_lang_15',
    exKey: 'review2_language',
    exTitle: 'Review 2 • Language (tr. 72 PDF)',
    sourcePages: [72],
    imageSrc: 'assets/sgk_rev2/rev2_football.png',
    questionText: '[Review 2 • Grammar Ex 5 (4–5)] Look at the photo and complete the First Conditional sentences with the correct verb forms:<br>4. If I (be) ________ free to choose a topic, I will give a presentation on Alaska.<br>5. Unless you try, you (never know) ________ if you can play football.',
    options: [
      { text: '4. am — 5. will never know', isCorrect: true },
      { text: '4. will be — 5. never know', isCorrect: false },
      { text: '4. am — 5. won’t never know', isCorrect: false },
      { text: '4. be — 5. will never know', isCorrect: false }
    ],
    explanation: '4. Mệnh đề <em>If</em> chia hiện tại đơn với chủ ngữ <em>I → <strong>am</strong></em>.<br>5. Mệnh đề chính sau <em>Unless you try</em> chia tương lai đơn → <strong>will never know</strong>.'
  },

  // =========================================================================
  // PHẦN 6: REVIEW 2 (UNITS 4 – 5 – 6) – SKILLS (TR. 71 SGK / TR. 73 PDF)
  // =========================================================================
  {
    id: 'en_hk1_rev2_sk_1',
    exKey: 'review2_skills',
    exTitle: 'Review 2 • Skills (tr. 73 PDF)',
    sourcePages: [73],
    type: 'keypoint_checklist',
    totalPoints: 5,
    readingContext: REV2_SPRING_FAIR_CONTEXT,
    questionText: '[Review 2 • Reading Ex 1] Read the schedule of the <strong>Spring Fair (January 16 – 25)</strong> and select the exact event that each person wants to attend:',
    keypoints: [
      {
        pointNum: 1,
        title: '1. Ann',
        template: 'Ann wants to take her children out to play folk games → {s1}',
        slots: [{ id: 's1', expected: 'Childhood Fun', options: ['Childhood Fun', 'A Pottery Village', 'Performances', 'Ethnic Markets', 'Photo Exhibition'] }]
      },
      {
        pointNum: 2,
        title: '2. Tom',
        template: 'Tom wants to learn about making pottery → {s2}',
        slots: [{ id: 's2', expected: 'A Pottery Village', options: ['A Pottery Village', 'Childhood Fun', 'Performances', 'Ethnic Markets', 'Photo Exhibition'] }]
      },
      {
        pointNum: 3,
        title: '3. Alice',
        template: 'Alice wants to see ethnic dance performances → {s3}',
        slots: [{ id: 's3', expected: 'Performances', options: ['Performances', 'Childhood Fun', 'A Pottery Village', 'Ethnic Markets', 'Photo Exhibition'] }]
      },
      {
        pointNum: 4,
        title: '4. Mai',
        template: 'Mai wants to learn more about farm products → {s4}',
        slots: [{ id: 's4', expected: 'Ethnic Markets', options: ['Ethnic Markets', 'Photo Exhibition', 'Performances', 'Childhood Fun', 'A Pottery Village'] }]
      },
      {
        pointNum: 5,
        title: '5. Mark',
        template: 'Mark wants to see a collection of ethnic people’s daily activities → {s5}',
        slots: [{ id: 's5', expected: 'Photo Exhibition', options: ['Photo Exhibition', 'Ethnic Markets', 'Performances', 'Childhood Fun', 'A Pottery Village'] }]
      }
    ],
    fullSolution: `<div class="space-y-1 text-xs leading-relaxed">
      <div><strong>1. Ann: Childhood Fun</strong> (<em>taking part in traditional folk games and make handicrafts</em>)</div>
      <div><strong>2. Tom: A Pottery Village</strong> (<em>pottery making by artisans from Bau Truc pottery village</em>)</div>
      <div><strong>3. Alice: Performances</strong> (<em>more than 20 performances demonstrating various traditional songs and dances</em>)</div>
      <div><strong>4. Mai: Ethnic Markets</strong> (<em>specialities ... featuring vegetables, flowers, crafts...</em>)</div>
      <div><strong>5. Mark: Photo Exhibition</strong> (<em>Photos showing the daily activities of ethnic people in their villages</em>)</div>
    </div>`
  },
  {
    id: 'en_hk1_rev2_sk_2',
    exKey: 'review2_skills',
    exTitle: 'Review 2 • Skills (tr. 73 PDF)',
    sourcePages: [73],
    readingContext: REV2_SPRING_FAIR_CONTEXT,
    questionText: '[Review 2 • Reading Comprehension] According to the Spring Fair schedule, where does the fair take place, and which TWO events are open on <strong>January 19</strong>?',
    options: [
      { text: 'At Viet Nam National Village for Ethnic Culture and Tourism; Ethnic Markets & Photo Exhibition', isCorrect: true },
      { text: 'At Bau Truc Pottery Village; Childhood Fun & A Pottery Village', isCorrect: false },
      { text: 'At Viet Nam National Village for Ethnic Culture and Tourism; Performances & Childhood Fun', isCorrect: false },
      { text: 'At a local high school; all five events are open on January 19', isCorrect: false }
    ],
    explanation: 'Địa điểm: <em>Viet Nam National Village for Ethnic Culture and Tourism</em>. Ngày 19/1 chỉ có <strong>Ethnic Markets</strong> và <strong>Photo Exhibition</strong> mở xuyên suốt (January 16–25), còn các sự kiện khác chỉ diễn ra vào các ngày 17–18 và 24–25.'
  },
  {
    id: 'en_hk1_rev2_sk_3',
    exKey: 'review2_skills',
    exTitle: 'Review 2 • Skills (tr. 73 PDF)',
    sourcePages: [73],
    questionText: '[Review 2 • Speaking Ex 2] Look at the 5 items from the textbook list of reasons for people moving from the countryside to the city. Which item is <strong>NOT</strong> a sensible reason to tick (✓)?<br><em>1. To look for well-paid jobs • 2. To look for better services • 3. To enjoy crowded and noisy areas • 4. To have better educational opportunities • 5. To experience different types of food and entertainment</em>',
    options: [
      { text: '3. To enjoy crowded and noisy areas (không phải lý do hợp lý)', isCorrect: true },
      { text: '1. To look for well-paid jobs', isCorrect: false },
      { text: '2. To look for better services', isCorrect: false },
      { text: '4. To have better educational opportunities', isCorrect: false }
    ],
    explanation: 'Khi nói về lý do người dân chuyển từ nông thôn lên thành phố (Ex 2 tr. 73 PDF), các lý do chính là tìm việc làm lương cao (1), dịch vụ tốt hơn (2), cơ hội học tập tốt hơn (4) và trải nghiệm ẩm thực/giải trí (5). Không ai chuyển lên phố chỉ để “tận hưởng cảnh đông đúc ồn ào” (3).<br><strong>Gợi ý nói:</strong> <em>“In my opinion, people move to the city mainly to look for well-paid jobs, better services, and better educational opportunities.”</em>'
  },
  {
    id: 'en_hk1_rev2_sk_4',
    exKey: 'review2_skills',
    exTitle: 'Review 2 • Skills (tr. 73 PDF)',
    sourcePages: [73],
    type: 'keypoint_checklist',
    totalPoints: 5,
    readingContext: REV2_LISTENING_CONTEXT,
    questionText: '[Review 2 • Listening Ex 3 (Track 39)] Dựa vào cấu trúc 5 câu nghe về bạn Phong ở nông thôn, hãy xác định đúng từ loại / từ khóa phù hợp nhất để điền MỘT từ vào mỗi chỗ trống khi nghe:',
    keypoints: [
      {
        pointNum: 1,
        title: 'Blank 1: summer _____',
        template: 'Phong always spends his summer {s1} (danh từ chỉ kỳ nghỉ) with his grandparents.',
        slots: [{ id: 's1', expected: 'holidays / vacation', options: ['holidays / vacation', 'home-grown', 'traditional', 'gather'] }]
      },
      {
        pointNum: 2,
        title: 'Blank 2: _____ games',
        template: 'He likes the {s2} (tính từ chỉ trò chơi dân gian/truyền thống) games the children play.',
        slots: [{ id: 's2', expected: 'traditional / folk', options: ['traditional / folk', 'holidays', 'vegetables', 'meet'] }]
      },
      {
        pointNum: 3,
        title: 'Blank 3: home-grown _____',
        template: 'The villagers sell their home-grown {s3} (danh từ chỉ nông sản/rau củ).',
        slots: [{ id: 's3', expected: 'vegetables / products', options: ['vegetables / products', 'traditional', 'necessary', 'talk'] }]
      },
      {
        pointNum: 4,
        title: 'Blank 4: other _____ things',
        template: 'They buy food and other {s4} (tính từ chỉ sự cần thiết) things.',
        slots: [{ id: 's4', expected: 'necessary', options: ['necessary', 'holidays', 'meet', 'vegetables'] }]
      },
      {
        pointNum: 5,
        title: 'Blank 5: villagers _____ and talk',
        template: 'At the market, the villagers {s5} (động từ nguyên thể) and talk.',
        slots: [{ id: 's5', expected: 'meet / gather', options: ['meet / gather', 'necessary', 'traditional', 'holidays'] }]
      }
    ],
    fullSolution: `<div class="space-y-1 text-xs leading-relaxed">
      <div><strong>Chiến lược làm Listening Ex 3 (Track 39, tr. 73 PDF):</strong></div>
      <div>1. <em>his summer + <strong>N</strong></em> → danh từ chỉ kỳ nghỉ (<em>holidays / vacation</em>).</div>
      <div>2. <em>the + <strong>Adj</strong> + games</em> → tính từ miêu tả trò chơi (<em>traditional / folk</em>).</div>
      <div>3. <em>home-grown + <strong>N</strong></em> → danh từ chỉ nông sản tự trồng (<em>vegetables / products</em>).</div>
      <div>4. <em>other + <strong>Adj</strong> + things</em> → tính từ miêu tả đồ dùng (<em>necessary</em>).</div>
      <div>5. <em>the villagers + <strong>V</strong> + and talk</em> → động từ song song với <em>talk</em> (<em>meet / gather</em>).</div>
    </div>`
  },
  {
    id: 'en_hk1_rev2_sk_5',
    exKey: 'review2_skills',
    exTitle: 'Review 2 • Skills (tr. 73 PDF)',
    sourcePages: [73],
    type: 'keypoint_checklist',
    totalPoints: 5,
    readingContext: REV2_WRITING_CLUES_CONTEXT,
    questionText: '[Review 2 • Writing Ex 4: Respect for elders] Dựa vào 5 gợi ý từ khóa SGK tr. 71 (tr. 73 PDF), hãy ghép thành 5 câu hoàn chỉnh về truyền thống tôn kính người lớn tuổi trong gia đình Việt Nam:',
    keypoints: [
      {
        pointNum: 1,
        title: 'Clue 1',
        template: 'Many Vietnamese families teach their children {s1} elders.',
        slots: [{ id: 's1', expected: 'to respect', options: ['to respect', 'respecting', 'respected', 'respects'] }]
      },
      {
        pointNum: 2,
        title: 'Clue 2',
        template: 'There {s2} many ways to show respects.',
        slots: [{ id: 's2', expected: 'are', options: ['are', 'is', 'have', 'was'] }]
      },
      {
        pointNum: 3,
        title: 'Clue 3',
        template: 'You can give up your seat or offer {s3} something heavy for elders.',
        slots: [{ id: 's3', expected: 'to carry', options: ['to carry', 'carrying', 'carry', 'carried'] }]
      },
      {
        pointNum: 4,
        title: 'Clue 4',
        template: 'You should listen and not talk back {s4} elders speak.',
        slots: [{ id: 's4', expected: 'when', options: ['when', 'where', 'unless', 'however'] }]
      },
      {
        pointNum: 5,
        title: 'Clue 5',
        template: 'At mealtimes, children should not start {s5} before elders do.',
        slots: [{ id: 's5', expected: 'eating / to eat', options: ['eating / to eat', 'eat', 'ate', 'eaten'] }]
      }
    ],
    fullSolution: `<div class="space-y-2 text-xs leading-relaxed">
      <div><strong>5 câu hoàn chỉnh theo gợi ý Ex 4 (tr. 73 PDF):</strong><br>
      1. Many Vietnamese families teach their children <strong>to respect</strong> elders.<br>
      2. There <strong>are</strong> many ways to show respects.<br>
      3. You can/should give up a seat or offer <strong>to carry</strong> something heavy for elders.<br>
      4. You should listen and not talk back <strong>when</strong> elders speak.<br>
      5. At mealtimes, children should not start <strong>eating</strong> before elders do.</div>
      <div class="p-2.5 rounded-lg bg-sky-50 border border-sky-200">
        <strong>Đoạn văn mẫu hoàn chỉnh (~80 từ) về truyền thống tôn kính người già:</strong><br>
        <em>Many Vietnamese families teach their children to respect elders from a very young age. There are many simple ways to show respect in daily life. For example, on a bus or in public, you should give up your seat or offer to carry something heavy for elderly people. Moreover, when elders speak, you should listen carefully and never talk back. At mealtimes, children should not start eating before elders do. Keeping these good manners strengthens family bonding and preserves our precious tradition.</em>
      </div>
    </div>`
  },
  {
    id: 'en_hk1_rev2_sk_6',
    exKey: 'review2_skills',
    exTitle: 'Review 2 • Skills (tr. 73 PDF)',
    sourcePages: [73],
    readingContext: REV2_WRITING_CLUES_CONTEXT,
    questionText: '[Review 2 • Writing Practice] Which sentence accurately expands Clue 3 &amp; Clue 4 from “Respect for elders”?',
    options: [
      { text: 'You should give up your seat or offer to carry something heavy for elders, and listen without talking back when they speak.', isCorrect: true },
      { text: 'You give up seat or offer carrying something heavy to elders, and not talk back unless elders speak.', isCorrect: false },
      { text: 'You should to give up your seat or offer carry something heavy for elders when they speaking.', isCorrect: false },
      { text: 'There is many ways to show respects, such as start eat before elders do.', isCorrect: false }
    ],
    explanation: 'Chú ý cấu trúc viết câu chuẩn: <strong>should + V(nguyên thể)</strong> (<em>give up</em>), <strong>offer + to V</strong> (<em>offer to carry</em>), <strong>when + S + V</strong> (<em>when elders speak</em>), <strong>There are + N(số nhiều)</strong> (<em>There are many ways</em>).'
  }
];
