/**
 * Tiếng Anh 8 Global Success – Ôn tập Học kì 2 (SGK & Bài tập)
 * 1. Từ vựng trọng tâm Học kì 2 dựa trên Glossary trang 139, 140, 141 (PDF tr. 139–141 / trang in 137–139: Units 6–10):
 *    - Phần 1 (vocab_meaning): Hiểu nghĩa của từ, từ loại, định nghĩa Anh–Việt, phân biệt từ dễ nhầm.
 *    - Phần 2 (vocab_usage): Vận dụng từ trong câu, cụm từ cố định, từ loại (Review 3 & Review 4 SGK).
 * 2. Ngữ pháp & Cụm từ ngữ pháp cần nhớ xuyên suốt Units 6–10:
 *    - Phần 3 (grammar_phrases): Các cụm từ ngữ pháp học sinh bắt buộc nhớ từ Unit 6 đến Unit 10 + Sổ tay tương tác.
 *    - Phần 4 (grammar_practice): Bài tập vận dụng tổng hợp & sửa lỗi sai ngữ pháp Units 6–10.
 */

const HK2_VOCAB_REFERENCE_CARD = `<div class="rounded-xl bg-teal-50/70 border border-teal-200 p-3.5 text-xs sm:text-sm leading-relaxed space-y-1.5">
  <div class="font-extrabold text-teal-800 text-xs uppercase tracking-wider">Glossary Học kì 2 • Sách giáo khoa trang 139, 140, 141 (PDF)</div>
  <p class="text-slate-700">Hệ thống từ vựng cốt lõi từ <strong>Unit 6 đến Unit 10</strong> giúp em nắm chắc cả <strong>nghĩa của từ</strong> lẫn <strong>cách vận dụng đúng ngữ cảnh &amp; từ loại</strong>.</p>
</div>`;

const HK2_GRAMMAR_OVERVIEW_CARD = `<div class="rounded-xl bg-indigo-50/70 border border-indigo-200 p-3.5 text-xs sm:text-sm leading-relaxed space-y-1.5">
  <div class="font-extrabold text-indigo-800 text-xs uppercase tracking-wider">Trọng tâm Ngữ pháp Học kì 2 • Units 6–10</div>
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700">
    <div><strong>• Unit 6:</strong> Tương lai đơn (<em>will / won’t</em>) &amp; Câu điều kiện loại 1 (<em>If / Unless</em>)</div>
    <div><strong>• Unit 7:</strong> Câu phức với mệnh đề trạng ngữ chỉ thời gian (<em>when, while, before, after, until, as soon as</em>)</div>
    <div><strong>• Unit 8:</strong> Trạng từ tần suất &amp; Hiện tại đơn mang nghĩa tương lai (lịch trình, thời gian biểu)</div>
    <div><strong>• Unit 9:</strong> Thì quá khứ tiếp diễn (<em>was/were + V-ing</em>) kết hợp <em>when / while</em></div>
    <div class="sm:col-span-2"><strong>• Unit 10:</strong> Giới từ chỉ nơi chốn &amp; thời gian (<em>at, in, on, for, by, opposite, under, in front of</em>) &amp; Đại từ sở hữu (<em>of mine / hers / theirs...</em>)</div>
  </div>
</div>`;

window.ENGLISH_HK2_SGK_DATABASE = [
  // =========================================================================
  // PHẦN 1: TỪ VỰNG – HIỂU NGHĨA CỦA TỪ (GLOSSARY TRANG 139–141: UNITS 6–10)
  // =========================================================================
  {
    id: 'en_hk2_vm_1',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 139–141)',
    sourcePages: [139],
    questionText: 'In Unit 6 (Glossary p. 139 PDF), distinguish the meanings of <strong>“maintain”</strong> (/meɪnˈteɪn/) and <strong>“revive”</strong> (/rɪˈvaɪv/).',
    readingContext: HK2_VOCAB_REFERENCE_CARD,
    options: [
      { text: 'maintain (v): duy trì, gìn giữ | revive (v): làm sống lại, hồi sinh', isCorrect: true },
      { text: 'maintain (v): hồi sinh | revive (v): phục vụ thức ăn', isCorrect: false },
      { text: 'maintain (v): tương tác | revive (v): chào hỏi', isCorrect: false },
      { text: 'maintain (v): phá hủy | revive (v): cảnh báo', isCorrect: false }
    ],
    explanation: 'Glossary Unit 6 (tr. 139 PDF): <strong>maintain (v)</strong> = duy trì, gìn giữ (<em>maintain traditional lifestyles</em>); <strong>revive (v)</strong> = làm sống lại, hồi sinh.'
  },
  {
    id: 'en_hk2_vm_2',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 139–141)',
    sourcePages: [139],
    questionText: 'Match the Unit 6 words (Glossary p. 139 PDF) with their exact meanings:<br>(1) <strong>dogsled (n)</strong> • (2) <strong>musher (n)</strong> • (3) <strong>igloo (n)</strong> • (4) <strong>nomadic (adj)</strong>.',
    options: [
      { text: '(1) xe trượt tuyết chó kéo – (2) người điều khiển xe trượt tuyết chó kéo – (3) lều tuyết – (4) du mục', isCorrect: true },
      { text: '(1) lều tuyết – (2) du mục – (3) xe trượt tuyết chó kéo – (4) người điều khiển xe trượt tuyết', isCorrect: false },
      { text: '(1) xe trượt tuyết chó kéo – (2) thành bộ lạc – (3) thức ăn đường phố – (4) cơ bản, chủ yếu', isCorrect: false },
      { text: '(1) làm hàng thủ công – (2) người điều khiển – (3) lều tuyết – (4) trực tuyến', isCorrect: false }
    ],
    explanation: 'Glossary Unit 6: <em>dogsled</em> = xe trượt tuyết chó kéo; <em>musher</em> = người điều khiển xe trượt tuyết chó kéo; <em>igloo</em> = lều tuyết; <em>nomadic</em> = du mục.'
  },
  {
    id: 'en_hk2_vm_3',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 139–141)',
    sourcePages: [139],
    questionText: 'In Unit 6 (Glossary p. 139 PDF), what do <strong>“staple (adj)”</strong>, <strong>“tribal (adj)”</strong>, <strong>“impact (n)”</strong>, and <strong>“independent (adj)”</strong> mean?',
    options: [
      { text: 'staple: cơ bản, chủ yếu | tribal: thuộc bộ tộc/bộ lạc | impact: sự ảnh hưởng | independent: độc lập', isCorrect: true },
      { text: 'staple: trực tiếp | tribal: du mục | impact: thói quen | independent: vội vàng', isCorrect: false },
      { text: 'staple: thuộc bộ lạc | tribal: cơ bản | impact: trải nghiệm | independent: tương tác', isCorrect: false },
      { text: 'staple: thức ăn đường phố | tribal: truyền thống | impact: lời chào | independent: phụ thuộc', isCorrect: false }
    ],
    explanation: '<strong>staple (adj)</strong> /ˈsteɪpl/ = cơ bản, chủ yếu (ví dụ: <em>staple food</em>); <strong>tribal (adj)</strong> = thuộc bộ tộc, thành bộ lạc; <strong>impact (n)</strong> = sự ảnh hưởng; <strong>independent (adj)</strong> = độc lập.'
  },
  {
    id: 'en_hk2_vm_4',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 139–141)',
    sourcePages: [139],
    questionText: 'Distinguish the two Unit 6 expressions (Glossary p. 139 PDF): <strong>“in the habit of”</strong> vs <strong>“in a hurry”</strong>.',
    options: [
      { text: 'in the habit of: có thói quen làm gì | in a hurry: đang vội, vội vàng', isCorrect: true },
      { text: 'in the habit of: đang vội | in a hurry: có thói quen làm gì', isCorrect: false },
      { text: 'in the habit of: trực tiếp | in a hurry: trực tuyến', isCorrect: false },
      { text: 'in the habit of: làm hàng thủ công | in a hurry: giữ liên lạc', isCorrect: false }
    ],
    explanation: 'Unit 6 tr. 139 PDF: <strong>in the habit of (+ V-ing)</strong> = có thói quen làm gì; <strong>in a hurry</strong> = đang vội.'
  },
  {
    id: 'en_hk2_vm_5',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 139–141)',
    sourcePages: [139],
    questionText: 'What is the difference between <strong>“interact (v)”</strong>, <strong>“interaction (n)”</strong>, and <strong>“offline / online (adj, adv)”</strong> in Unit 6 (p. 139 PDF)?',
    options: [
      { text: 'interact: tương tác | interaction: sự tương tác | offline: trực tiếp (ngoại tuyến) | online: trực tuyến', isCorrect: true },
      { text: 'interact: phục vụ | interaction: kinh nghiệm | offline: trực tuyến | online: trực tiếp', isCorrect: false },
      { text: 'interact: chào hỏi | interaction: lối sống | offline: du mục | online: bộ lạc', isCorrect: false },
      { text: 'interact: duy trì | interaction: sự ảnh hưởng | offline: miễn phí | online: trả phí', isCorrect: false }
    ],
    explanation: '<strong>interact (v)</strong> = tương tác; <strong>interaction (n)</strong> = sự tương tác; <strong>offline</strong> = trực tiếp (không qua mạng); <strong>online</strong> = trực tuyến.'
  },
  {
    id: 'en_hk2_vm_6',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 139–141)',
    sourcePages: [139, 140],
    questionText: 'In Unit 7 (Glossary pp. 139–140 PDF), which noun refers to <strong>“the amount of carbon dioxide produced by the activities of a person or organization”</strong> (dấu chân các-bon)?',
    options: [
      { text: 'carbon footprint (n)', isCorrect: true },
      { text: 'carbon dioxide (n)', isCorrect: false },
      { text: 'ecosystem (n)', isCorrect: false },
      { text: 'oxygen (n)', isCorrect: false }
    ],
    explanation: '<strong>carbon footprint (n)</strong> /ˌkɑːbən ˈfʊtprɪnt/ = <em>dấu chân cacbon</em> (lượng khí thải CO₂ phát sinh từ hoạt động của con người/tổ chức).'
  },
  {
    id: 'en_hk2_vm_7',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 139–141)',
    sourcePages: [140],
    questionText: 'Match the Unit 7 environmental terms (Glossary p. 140 PDF):<br>(1) <strong>ecosystem (n)</strong> • (2) <strong>habitat (n)</strong> • (3) <strong>endangered species</strong> • (4) <strong>extinction (n)</strong>.',
    options: [
      { text: '(1) hệ sinh thái – (2) môi trường sống – (3) loài có nguy cơ tuyệt chủng – (4) sự tuyệt chủng, tuyệt diệt', isCorrect: true },
      { text: '(1) môi trường sống – (2) hệ sinh thái – (3) chất độc hại – (4) sự thải ra', isCorrect: false },
      { text: '(1) san hô – (2) con cá cúi – (3) hệ sinh thái – (4) sản phẩm', isCorrect: false },
      { text: '(1) hệ sinh thái – (2) cư dân – (3) sự tuyệt chủng – (4) loài vật', isCorrect: false }
    ],
    explanation: 'Glossary Unit 7 (tr. 140 PDF): <em>ecosystem</em> = hệ sinh thái; <em>habitat</em> = môi trường sống; <em>endangered species</em> = các loài động thực vật có nguy cơ bị tuyệt chủng; <em>extinction</em> = sự tuyệt chủng, tuyệt diệt.'
  },
  {
    id: 'en_hk2_vm_8',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 139–141)',
    sourcePages: [140],
    questionText: 'Which Unit 7 adjectives (Glossary p. 140 PDF) mean <strong>“made to be used once only and then thrown away”</strong> and <strong>“containing poison; very harmful”</strong>?',
    options: [
      { text: 'single-use (adj) – toxic (adj)', isCorrect: true },
      { text: 'home-grown (adj) – home-made (adj)', isCorrect: false },
      { text: 'volcanic (adj) – advanced (adj)', isCorrect: false },
      { text: 'live (adj) – nomadic (adj)', isCorrect: false }
    ],
    explanation: '<strong>single-use (adj)</strong> /ˌsɪŋɡl ˈjuːs/ = để sử dụng một lần; <strong>toxic (adj)</strong> /ˈtɒksɪk/ = độc hại.'
  },
  {
    id: 'en_hk2_vm_9',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 139–141)',
    sourcePages: [140],
    questionText: 'In Unit 7 (Glossary p. 140 PDF), match the nouns & verbs: <strong>(1) dugong</strong>, <strong>(2) coral</strong>, <strong>(3) substance</strong>, <strong>(4) release</strong>, <strong>(5) participate</strong>.',
    options: [
      { text: '(1) con cá cúi, bò biển – (2) san hô – (3) chất – (4) thải ra, làm thoát ra – (5) tham gia', isCorrect: true },
      { text: '(1) san hô – (2) cá cúi – (3) sản phẩm – (4) bảo vệ – (5) cư dân', isCorrect: false },
      { text: '(1) bồ câu đưa thư – (2) san hô – (3) chất lỏng – (4) cảnh báo – (5) tương tác', isCorrect: false },
      { text: '(1) bò biển – (2) loài – (3) khí ô-xi – (4) tham gia – (5) thải ra', isCorrect: false }
    ],
    explanation: 'Glossary Unit 7 (tr. 140 PDF): <em>dugong</em> = con cá cúi, bò biển; <em>coral</em> = san hô; <em>substance</em> = chất; <em>release</em> = thải ra, làm thoát ra; <em>participate (in)</em> = tham gia.'
  },
  {
    id: 'en_hk2_vm_10',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 139–141)',
    sourcePages: [140],
    questionText: 'In Unit 8 (Glossary p. 140 PDF), which word means <strong>“to discuss prices with a seller in order to get a lower price”</strong> (mặc cả)?',
    options: [
      { text: 'bargain (v)', isCorrect: true },
      { text: 'display (v)', isCorrect: false },
      { text: 'transmit (v)', isCorrect: false },
      { text: 'charge (v)', isCorrect: false }
    ],
    explanation: '<strong>bargain (v)</strong> /ˈbɑːɡən/ = mặc cả, trả giá. Các từ khác: <em>display</em> = trưng bày, bày biện; <em>transmit</em> = truyền; <em>charge</em> = nạp, sạc pin.'
  },
  {
    id: 'en_hk2_vm_11',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 139–141)',
    sourcePages: [140],
    questionText: 'Match the Unit 8 types of shops/markets (Glossary p. 140 PDF):<br>(1) <strong>open-air market</strong> • (2) <strong>farmers’ market</strong> • (3) <strong>convenience store</strong> • (4) <strong>discount shop</strong> • (5) <strong>speciality shop</strong>.',
    options: [
      { text: '(1) chợ họp ngoài trời – (2) chợ nông sản – (3) cửa hàng tiện ích – (4) cửa hàng hạ giá – (5) cửa hàng bán đồ chuyên dụng', isCorrect: true },
      { text: '(1) chợ nông sản – (2) chợ ngoài trời – (3) cửa hàng đồng giá – (4) trung tâm mua sắm – (5) cửa hàng tiện ích', isCorrect: false },
      { text: '(1) hội chợ – (2) chợ ngoài trời – (3) cửa hàng tiện ích – (4) cửa hàng chuyên dụng – (5) cửa hàng hạ giá', isCorrect: false },
      { text: '(1) chợ ngoài trời – (2) siêu thị – (3) cửa hàng hạ giá – (4) cửa hàng đồng giá – (5) danh sách mua sắm', isCorrect: false }
    ],
    explanation: 'Glossary Unit 8 (tr. 140 PDF): <em>open-air market</em> = chợ họp ngoài trời; <em>farmers’ market</em> = chợ nông sản; <em>convenience store</em> = cửa hàng tiện ích; <em>discount shop</em> = cửa hàng hạ giá; <em>speciality shop</em> = cửa hàng bán đồ chuyên dụng.'
  },
  {
    id: 'en_hk2_vm_12',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 139–141)',
    sourcePages: [140],
    questionText: 'Distinguish <strong>“shopaholic (n)”</strong>, <strong>“addicted (adj) (to)”</strong>, and <strong>“on sale”</strong> in Unit 8 (Glossary p. 140 PDF):',
    options: [
      { text: 'shopaholic: người nghiện mua sắm | addicted (to): say mê, nghiện | on sale: đang (được bán) hạ giá', isCorrect: true },
      { text: 'shopaholic: khách hàng | addicted (to): quen với | on sale: hết hàng', isCorrect: false },
      { text: 'shopaholic: người bán hàng | addicted (to): có thói quen | on sale: giá niêm yết', isCorrect: false },
      { text: 'shopaholic: người nghiện mua sắm | addicted (to): vội vàng | on sale: mua trực tuyến', isCorrect: false }
    ],
    explanation: '<strong>shopaholic (n)</strong> /ˌʃɒpəˈhɒlɪk/ = người nghiện mua sắm; <strong>addicted (adj) to</strong> = say mê, nghiện; <strong>on sale</strong> = đang được bán hạ giá.'
  },
  {
    id: 'en_hk2_vm_13',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 139–141)',
    sourcePages: [140],
    questionText: 'Match these Unit 8 nouns/adjectives (Glossary p. 140 PDF):<br>(1) <strong>price tag</strong> • (2) <strong>complaint</strong> • (3) <strong>schedule</strong> • (4) <strong>home-grown</strong> • (5) <strong>home-made</strong>.',
    options: [
      { text: '(1) nhãn ghi giá – (2) lời phàn nàn / khiếu nại – (3) lịch trình, thời gian biểu – (4) tự trồng – (5) tự làm', isCorrect: true },
      { text: '(1) danh sách mua – (2) quảng cáo – (3) hội chợ – (4) tự làm – (5) tự trồng', isCorrect: false },
      { text: '(1) nhãn ghi giá – (2) hàng hóa – (3) món hàng – (4) sản phẩm – (5) đặc sản', isCorrect: false },
      { text: '(1) cửa hàng đồng giá – (2) lời phàn nàn – (3) nguồn truy cập – (4) tự trồng – (5) độc hại', isCorrect: false }
    ],
    explanation: 'Glossary Unit 8 (tr. 140 PDF): <em>price tag</em> = nhãn ghi giá; <em>complaint</em> = lời phàn nàn, khiếu nại; <em>schedule</em> = lịch trình, thời gian biểu; <em>home-grown</em> = tự trồng; <em>home-made</em> = tự làm.'
  },
  {
    id: 'en_hk2_vm_14',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 139–141)',
    sourcePages: [140],
    questionText: 'In Unit 8 (Glossary p. 140 PDF), what do <strong>“access (n)”</strong>, <strong>“advertisement (n)”</strong>, <strong>“dollar store (n)”</strong>, and <strong>“goods (n)”</strong> mean?',
    options: [
      { text: 'access: nguồn để tiếp cận, truy cập | advertisement: quảng cáo | dollar store: cửa hàng đồng giá (1 đô la) | goods: hàng hóa', isCorrect: true },
      { text: 'access: tài khoản | advertisement: thông báo | dollar store: cửa hàng hạ giá | goods: đồ ăn đường phố', isCorrect: false },
      { text: 'access: kết nối mạng | advertisement: khiếu nại | dollar store: cửa hàng tiện ích | goods: sản phẩm nông nghiệp', isCorrect: false },
      { text: 'access: trưng bày | advertisement: lịch trình | dollar store: siêu thị | goods: tài sản', isCorrect: false }
    ],
    explanation: '<strong>access (n)</strong> /ˈækses/ = nguồn để tiếp cận, truy cập vào (<em>Internet access</em>); <strong>advertisement (n)</strong> = quảng cáo; <strong>dollar store</strong> = cửa hàng đồng giá (một đô la); <strong>goods (n)</strong> = hàng hóa.'
  },
  {
    id: 'en_hk2_vm_15',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 139–141)',
    sourcePages: [140],
    questionText: 'In Unit 9 (Glossary p. 140 PDF), match the natural disasters with their Vietnamese meanings:<br>(1) <strong>earthquake</strong> • (2) <strong>landslide</strong> • (3) <strong>tornado</strong> • (4) <strong>tsunami</strong>.',
    options: [
      { text: '(1) trận động đất – (2) vụ sạt lở – (3) lốc xoáy – (4) trận sóng thần', isCorrect: true },
      { text: '(1) vụ sạt lở – (2) trận động đất – (3) trận sóng thần – (4) lốc xoáy', isCorrect: false },
      { text: '(1) núi lửa phun – (2) bão – (3) lốc xoáy – (4) lũ lụt', isCorrect: false },
      { text: '(1) trận động đất – (2) cái phễu – (3) bão – (4) thảm họa', isCorrect: false }
    ],
    explanation: 'Glossary Unit 9 (tr. 140 PDF): <em>earthquake</em> = trận động đất; <em>landslide</em> = vụ sạt lở; <em>tornado</em> = lốc xoáy; <em>tsunami</em> = trận sóng thần.'
  },
  {
    id: 'en_hk2_vm_16',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 139–141)',
    sourcePages: [140],
    questionText: 'In Unit 9 (Glossary p. 140 PDF), what do <strong>“emergency kit”</strong>, <strong>“rescue worker”</strong>, <strong>“victim”</strong>, and <strong>“property”</strong> mean?',
    options: [
      { text: 'emergency kit: bộ dụng cụ dùng trong trường hợp khẩn cấp | rescue worker: nhân viên cứu hộ | victim: nạn nhân | property: của cải, nhà cửa', isCorrect: true },
      { text: 'emergency kit: còi cứu hộ | rescue worker: chính quyền | victim: cư dân | property: thảm họa', isCorrect: false },
      { text: 'emergency kit: bộ dụng cụ khẩn cấp | rescue worker: nạn nhân | victim: nhân viên cứu hộ | property: hàng hóa', isCorrect: false },
      { text: 'emergency kit: máy dịch | rescue worker: người điều khiển | victim: khách hàng | property: thiên tai', isCorrect: false }
    ],
    explanation: 'Unit 9 tr. 140 PDF: <em>emergency kit</em> = bộ dụng cụ khẩn cấp; <em>rescue worker</em> = nhân viên cứu hộ; <em>victim</em> = nạn nhân; <em>property</em> = của cải, nhà cửa.'
  },
  {
    id: 'en_hk2_vm_17',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 139–141)',
    sourcePages: [140],
    questionText: 'Match the Unit 9 verbs (Glossary p. 140 PDF):<br>(1) <strong>erupt</strong> • (2) <strong>predict</strong> • (3) <strong>tremble</strong> • (4) <strong>pull up</strong> • (5) <strong>warn</strong>.',
    options: [
      { text: '(1) phun trào – (2) dự đoán – (3) rung lắc – (4) kéo lên, nhổ lên, lôi lên – (5) cảnh báo', isCorrect: true },
      { text: '(1) phá hủy – (2) cảnh báo – (3) rung lắc – (4) thả ra – (5) dự đoán', isCorrect: false },
      { text: '(1) phun trào – (2) gây tổn hại – (3) rung chuyển – (4) truyền tải – (5) mặc cả', isCorrect: false },
      { text: '(1) rung lắc – (2) dự đoán – (3) phun trào – (4) kéo lên – (5) bảo vệ', isCorrect: false }
    ],
    explanation: 'Glossary Unit 9 (tr. 140 PDF): <em>erupt</em> = phun trào; <em>predict</em> = dự đoán; <em>tremble</em> = rung lắc; <em>pull up</em> = kéo lên, nhổ lên, lôi lên (cây cối); <em>warn</em> = cảnh báo.'
  },
  {
    id: 'en_hk2_vm_18',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 139–141)',
    sourcePages: [140],
    questionText: 'What do <strong>“authority (n)”</strong>, <strong>“funnel (n)”</strong>, <strong>“Richter scale (n)”</strong>, and <strong>“liquid (n)”</strong> mean in Unit 9 (p. 140 PDF)?',
    options: [
      { text: 'authority: chính quyền | funnel: cái phễu | Richter scale: độ rích te (đo độ mạnh động đất) | liquid: chất lỏng', isCorrect: true },
      { text: 'authority: nạn nhân | funnel: độ F | Richter scale: nhiệt độ | liquid: chất khí', isCorrect: false },
      { text: 'authority: nhân viên cứu hộ | funnel: lốc xoáy | Richter scale: bão | liquid: chất độc hại', isCorrect: false },
      { text: 'authority: chính quyền | funnel: bộ đồ nghề | Richter scale: lịch trình | liquid: đá lỏng', isCorrect: false }
    ],
    explanation: '<strong>authority</strong> = chính quyền; <strong>funnel</strong> = cái phễu (<em>a big funnel of wind</em>); <strong>Richter scale</strong> = độ rích te (đo độ mạnh của động đất); <strong>liquid</strong> = chất lỏng.'
  },
  {
    id: 'en_hk2_vm_19',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 139–141)',
    sourcePages: [140, 141],
    questionText: 'In Unit 10 (Glossary p. 141 PDF), distinguish <strong>“holography (n)”</strong> (/hɒˈlɒɡrəfi/) and <strong>“telepathy (n)”</strong> (/təˈlepəθi/).',
    options: [
      { text: 'holography: hình thức giao tiếp bằng ảnh không gian ba chiều | telepathy: hình thức giao tiếp bằng ý nghĩ, thần giao cách cảm', isCorrect: true },
      { text: 'holography: giao tiếp bằng ý nghĩ | telepathy: giao tiếp bằng ảnh ba chiều', isCorrect: false },
      { text: 'holography: cuộc họp trực tuyến | telepathy: tin nhắn thoại', isCorrect: false },
      { text: 'holography: máy dịch thuật | telepathy: biểu tượng cảm xúc', isCorrect: false }
    ],
    explanation: 'Glossary Unit 10 (tr. 141 PDF): <strong>holography</strong> = hình thức giao tiếp bằng ảnh không gian ba chiều (3D); <strong>telepathy</strong> = hình thức giao tiếp bằng ý nghĩ, thần giao cách cảm.'
  },
  {
    id: 'en_hk2_vm_20',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 139–141)',
    sourcePages: [140, 141],
    questionText: 'Match the Unit 10 communication terms (Glossary pp. 140–141 PDF):<br>(1) <strong>carrier pigeon</strong> • (2) <strong>emoji</strong> • (3) <strong>language barrier</strong> • (4) <strong>translation machine</strong>.',
    options: [
      { text: '(1) bồ câu đưa thư – (2) biểu tượng cảm xúc – (3) rào cản ngôn ngữ – (4) máy dịch thuật', isCorrect: true },
      { text: '(1) bồ câu đưa thư – (2) mạng xã hội – (3) kết nối mạng – (4) máy tính bảng', isCorrect: false },
      { text: '(1) tin nhắn thoại – (2) biểu tượng cảm xúc – (3) ý nghĩ – (4) thiết bị ghi hình', isCorrect: false },
      { text: '(1) bồ câu đưa thư – (2) tài khoản – (3) rào cản ngôn ngữ – (4) cuộc họp trực tuyến', isCorrect: false }
    ],
    explanation: 'Glossary Unit 10: <em>carrier pigeon</em> = bồ câu đưa thư; <em>emoji</em> = biểu tượng cảm xúc; <em>language barrier</em> = rào cản ngôn ngữ; <em>translation machine</em> = máy dịch thuật.'
  },
  {
    id: 'en_hk2_vm_21',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 139–141)',
    sourcePages: [140, 141],
    questionText: 'Match these Unit 10 verbs & adverbs (Glossary pp. 140–141 PDF):<br>(1) <strong>charge (v)</strong> • (2) <strong>transmit (v)</strong> • (3) <strong>zoom in / out (v)</strong> • (4) <strong>instantly (adv)</strong>.',
    options: [
      { text: '(1) nạp, sạc (pin) – (2) truyền, chuyển giao – (3) phóng (to), thu (nhỏ) – (4) ngay lập tức', isCorrect: true },
      { text: '(1) nhắn tin – (2) nạp pin – (3) truyền tải – (4) đột nhiên', isCorrect: false },
      { text: '(1) sạc pin – (2) giao tiếp – (3) mở rộng – (4) trực tiếp', isCorrect: false },
      { text: '(1) phàn nàn – (2) truyền, chuyển giao – (3) phóng to, thu nhỏ – (4) khá là', isCorrect: false }
    ],
    explanation: 'Glossary Unit 10: <em>charge (v)</em> = nạp, sạc (pin); <em>transmit (v)</em> = truyền, chuyển giao; <em>zoom (in/out) (v)</em> = phóng (to), thu (nhỏ); <em>instantly (adv)</em> = ngay lập tức.'
  },
  {
    id: 'en_hk2_vm_22',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 139–141)',
    sourcePages: [140, 141],
    questionText: 'In Unit 10 (Glossary pp. 140–141 PDF), what is the meaning of <strong>“advanced (adj)”</strong>, <strong>“live (adj)”</strong>, <strong>“webcam (n)”</strong>, and <strong>“voice message (n)”</strong>?',
    options: [
      { text: 'advanced: tiên tiến | live: (phát sóng, truyền hình) trực tiếp | webcam: thiết bị ghi/truyền hình ảnh | voice message: tin nhắn thoại', isCorrect: true },
      { text: 'advanced: cơ bản | live: sống còn | webcam: màn hình máy tính | voice message: tin nhắn văn bản', isCorrect: false },
      { text: 'advanced: tiên tiến | live: trực tuyến | webcam: máy tính bảng | voice message: cuộc gọi nhóm', isCorrect: false },
      { text: 'advanced: vội vàng | live: trực tiếp | webcam: mạng xã hội | voice message: ý nghĩ', isCorrect: false }
    ],
    explanation: 'Glossary Unit 10: <strong>advanced (adj)</strong> = tiên tiến; <strong>live (adj)</strong> /laɪv/ = (phát sóng, truyền hình) trực tiếp; <strong>webcam (n)</strong> = thiết bị ghi/truyền hình ảnh; <strong>voice message (n)</strong> = tin nhắn thoại.'
  },
  {
    id: 'en_hk2_vm_23',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 139–141)',
    sourcePages: [140, 141],
    questionText: 'Be careful with two adverbs in Units 9–10 (Glossary pp. 140–141 PDF): <strong>“pretty (adv)”</strong> vs <strong>“suddenly (adv)”</strong> vs <strong>“instantly (adv)”</strong>.',
    options: [
      { text: 'pretty (adv): khá là | suddenly (adv): đột nhiên, bỗng nhiên | instantly (adv): ngay lập tức', isCorrect: true },
      { text: 'pretty (adv): xinh đẹp | suddenly (adv): ngay lập tức | instantly (adv): đột nhiên', isCorrect: false },
      { text: 'pretty (adv): khá là | suddenly (adv): liên tục | instantly (adv): từ từ', isCorrect: false },
      { text: 'pretty (adv): hoàn toàn | suddenly (adv): bình thường | instantly (adv): trễ', isCorrect: false }
    ],
    explanation: 'Trong Unit 9 (tr. 140 PDF): <strong>pretty (adv)</strong> = <em>khá là</em> (ví dụ: <em>You look pretty sad, Mi.</em>); <strong>suddenly (adv)</strong> = <em>đột nhiên, bỗng nhiên</em>; trong Unit 10 (tr. 141 PDF): <strong>instantly (adv)</strong> = <em>ngay lập tức</em>.'
  },
  {
    id: 'en_hk2_vm_24',
    exKey: 'vocab_meaning',
    exTitle: 'Từ vựng • Hiểu nghĩa (tr. 139–141)',
    sourcePages: [140, 141],
    questionText: 'In Unit 10 (Glossary pp. 140–141 PDF), distinguish <strong>“account (n)”</strong>, <strong>“social network (n)”</strong>, <strong>“video conference (n)”</strong>, and <strong>“thought (n)”</strong>.',
    options: [
      { text: 'account: tài khoản (ngân hàng, mạng xã hội...) | social network: mạng xã hội | video conference: cuộc họp trực tuyến | thought: ý nghĩ', isCorrect: true },
      { text: 'account: lịch trình | social network: kết nối mạng | video conference: tin nhắn thoại | thought: lời cảnh báo', isCorrect: false },
      { text: 'account: tài khoản | social network: cửa hàng trực tuyến | video conference: hội chợ | thought: cảm xúc', isCorrect: false },
      { text: 'account: văn bản | social network: diễn đàn | video conference: webcam | thought: sự tương tác', isCorrect: false }
    ],
    explanation: 'Glossary Unit 10 (tr. 140–141 PDF): <em>account</em> = tài khoản; <em>social network</em> = mạng xã hội; <em>video conference</em> = cuộc họp trực tuyến; <em>thought</em> = ý nghĩ.'
  },

  // =========================================================================
  // PHẦN 2: TỪ VỰNG – VẬN DỤNG TỪ TRONG CÂU (UNITS 6–10 & REVIEW 3–4)
  // =========================================================================
  {
    id: 'en_hk2_vu_1',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu (U6–U10)',
    sourcePages: [139, 64],
    questionText: '[Unit 6] Choose the best word/phrase to complete the sentence:<br><em>“Many adults in big cities are ________ having a quick breakfast on the street because they are always ________.”</em>',
    options: [
      { text: 'in the habit of / in a hurry', isCorrect: true },
      { text: 'in a hurry / in the habit of', isCorrect: false },
      { text: 'addicted to / on sale', isCorrect: false },
      { text: 'nomadic / tribal', isCorrect: false }
    ],
    explanation: '<em>be in the habit of + V-ing</em> (có thói quen ăn sáng ngoài đường) vì luôn <em>in a hurry</em> (vội vàng).'
  },
  {
    id: 'en_hk2_vu_2',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu (U6–U10)',
    sourcePages: [139, 68],
    questionText: '[Unit 6] Complete the sentences with words from Glossary p. 139 PDF:<br>(1) <em>“Rice is the ________ food of most Vietnamese people.”</em><br>(2) <em>“Online lessons give us convenience, but there is no real ________ with classmates.”</em>',
    options: [
      { text: '(1) staple — (2) interaction', isCorrect: true },
      { text: '(1) nomadic — (2) dogsled', isCorrect: false },
      { text: '(1) offline — (2) musher', isCorrect: false },
      { text: '(1) tribal — (2) habit', isCorrect: false }
    ],
    explanation: '(1) <em>staple food</em> = lương thực/thức ăn chủ yếu; (2) <em>real interaction</em> = sự tương tác trực tiếp/thực sự.'
  },
  {
    id: 'en_hk2_vu_3',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu (U6–U10)',
    sourcePages: [139, 64],
    questionText: '[Unit 6] Choose the right verbs to complete the sentences:<br>(1) <em>“It is difficult for some remote villages to ________ their traditional lifestyle.”</em><br>(2) <em>“In Thailand, younger people ________ their elders by saying ‘sawadee’.”</em>',
    options: [
      { text: '(1) maintain — (2) greet', isCorrect: true },
      { text: '(1) revive — (2) serve', isCorrect: false },
      { text: '(1) interact — (2) experience', isCorrect: false },
      { text: '(1) hurry — (2) make craft', isCorrect: false }
    ],
    explanation: '(1) <em>maintain their traditional lifestyle</em> (duy trì lối sống truyền thống); (2) <em>greet their elders</em> (chào hỏi người lớn tuổi).'
  },
  {
    id: 'en_hk2_vu_4',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu (U6–U10)',
    sourcePages: [140, 76],
    questionText: '[Unit 7] Complete with Unit 7 Glossary words (p. 140 PDF):<br><em>“To reduce our ________, we should stop using ________ plastic bags and plant more trees because trees absorb carbon dioxide and ________ oxygen.”</em>',
    options: [
      { text: 'carbon footprint / single-use / release', isCorrect: true },
      { text: 'ecosystem / toxic / participate', isCorrect: false },
      { text: 'habitat / endangered / destroy', isCorrect: false },
      { text: 'extinction / single-use / protect', isCorrect: false }
    ],
    explanation: '<em>reduce our carbon footprint</em> (giảm dấu chân các-bon); <em>single-use plastic bags</em> (túi nhựa dùng một lần); <em>release oxygen</em> (thải ra khí ô-xi).'
  },
  {
    id: 'en_hk2_vu_5',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu (U6–U10)',
    sourcePages: [140, 104],
    questionText: '[Unit 7 • Review 3 SGK] Complete sentences 1 & 3 from Review 3 (p. 102):<br>(1) <em>“We should recycle various ________ products instead of throwing them away.”</em><br>(2) <em>“Population growth is causing destruction of wildlife ________ throughout the world.”</em>',
    options: [
      { text: '(1) single-use — (2) habitats', isCorrect: true },
      { text: '(1) toxic — (2) substances', isCorrect: false },
      { text: '(1) home-grown — (2) residents', isCorrect: false },
      { text: '(1) online — (2) species', isCorrect: false }
    ],
    explanation: 'Nguyên văn Review 3 Ex 2 tr. 102 SGK: (1) <em>single-use products</em> (sản phẩm dùng một lần); (2) <em>wildlife habitats</em> (môi trường sống động vật hoang dã).'
  },
  {
    id: 'en_hk2_vu_6',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu (U6–U10)',
    sourcePages: [140, 104],
    questionText: '[Unit 7 • Word Form Review 3] Use the correct form of the word in brackets (Review 3 Ex 3.3):<br><em>“Endangered species are animals in the wild that face a high risk of ________.”</em> (<strong>extinct</strong>)',
    options: [
      { text: 'extinction', isCorrect: true },
      { text: 'extinctive', isCorrect: false },
      { text: 'extinctly', isCorrect: false },
      { text: 'extincting', isCorrect: false }
    ],
    explanation: 'Sau giới từ <em>of</em> cần một danh từ → <strong>extinction</strong> (<em>face a high risk of extinction</em> = đối mặt nguy cơ tuyệt chủng cao).'
  },
  {
    id: 'en_hk2_vu_7',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu (U6–U10)',
    sourcePages: [140, 78],
    questionText: '[Unit 7] Choose the best option:<br><em>“Factories must never dump ________ substances into rivers; instead, local ________ should ________ in clean-up campaigns.”</em>',
    options: [
      { text: 'toxic / residents / participate', isCorrect: true },
      { text: 'single-use / species / release', isCorrect: false },
      { text: 'endangered / dugongs / protect', isCorrect: false },
      { text: 'carbon / ecosystems / predict', isCorrect: false }
    ],
    explanation: '<em>toxic substances</em> (chất độc hại); <em>local residents</em> (cư dân địa phương); <em>participate in</em> (tham gia vào).'
  },
  {
    id: 'en_hk2_vu_8',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu (U6–U10)',
    sourcePages: [140, 86],
    questionText: '[Unit 8] Complete with Unit 8 Glossary words (p. 140 PDF):<br><em>“Wait! These sneakers have no ________, and my sister is a ________ who is ________ shopping online every evening.”</em>',
    options: [
      { text: 'price tag / shopaholic / addicted to', isCorrect: true },
      { text: 'shopping list / customer / on sale', isCorrect: false },
      { text: 'complaint / speciality / home-made', isCorrect: false },
      { text: 'schedule / fair / home-grown', isCorrect: false }
    ],
    explanation: '<em>no price tag</em> (không có nhãn giá); <em>a shopaholic</em> (người nghiện mua sắm); <em>be addicted to + V-ing</em> (nghiện làm gì).'
  },
  {
    id: 'en_hk2_vu_9',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu (U6–U10)',
    sourcePages: [140, 104],
    questionText: '[Unit 8 • Review 3 SGK] Complete sentences 2 & 5 from Review 3 (p. 102):<br>(1) <em>“Shopping centres attract a lot of ________ during the sales season.”</em><br>(2) <em>“Generally, you can’t ________ over prices of goods in supermarkets.”</em>',
    options: [
      { text: '(1) customers — (2) bargain', isCorrect: true },
      { text: '(1) advertisements — (2) display', isCorrect: false },
      { text: '(1) shopaholics — (2) complain', isCorrect: false },
      { text: '(1) goods — (2) access', isCorrect: false }
    ],
    explanation: 'Nguyên văn Review 3 Ex 2 tr. 102 SGK: (1) <em>attract a lot of customers</em> (thu hút nhiều khách hàng); (2) <em>bargain over prices</em> (mặc cả giá cả).'
  },
  {
    id: 'en_hk2_vu_10',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu (U6–U10)',
    sourcePages: [140, 104],
    questionText: '[Unit 8 • Word Form Review 3] Use the correct forms of the words in brackets (Review 3 Ex 3.2 & 3.4):<br>(1) <em>“One ________ of shopping online is that you do not know exactly what you will get.”</em> (<strong>advantage</strong>)<br>(2) <em>“________ shopping is a form of behaviour that makes shoppers buy many items they don’t need.”</em> (<strong>Addict</strong>)',
    options: [
      { text: '(1) disadvantage — (2) Addictive', isCorrect: true },
      { text: '(1) advantage — (2) Addicted', isCorrect: false },
      { text: '(1) advantageous — (2) Addiction', isCorrect: false },
      { text: '(1) disadvantage — (2) Addict', isCorrect: false }
    ],
    explanation: 'Review 3 Ex 3 tr. 102 SGK: (1) Không biết chính xác món đồ mình nhận là <strong>nhược điểm</strong> → <strong>disadvantage</strong>; (2) Trước danh từ <em>shopping</em> cần tính từ chỉ tính chất → <strong>Addictive shopping</strong> (mua sắm gây nghiện).'
  },
  {
    id: 'en_hk2_vu_11',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu (U6–U10)',
    sourcePages: [140, 92],
    questionText: '[Unit 8] Choose the right words:<br><em>“Look! Winter coats are 40% ________ today, and at the weekend ________ my aunt sells fresh ________ vegetables from her garden.”</em>',
    options: [
      { text: 'on sale / farmers’ market / home-grown', isCorrect: true },
      { text: 'in a hurry / dollar store / home-made', isCorrect: false },
      { text: 'online / discount shop / single-use', isCorrect: false },
      { text: 'for sale / speciality shop / toxic', isCorrect: false }
    ],
    explanation: '<em>on sale</em> (đang hạ giá); <em>farmers’ market</em> (chợ nông sản); <em>home-grown vegetables</em> (rau tự trồng).'
  },
  {
    id: 'en_hk2_vu_12',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu (U6–U10)',
    sourcePages: [140, 96],
    questionText: '[Unit 9] Choose the best words to complete the disaster report:<br><em>“A strong volcano ________ violently and caused a ________; local ________ quickly sent ________ to help the victims.”</em>',
    options: [
      { text: 'erupted / tsunami / authorities / rescue workers', isCorrect: true },
      { text: 'trembled / funnel / residents / mushers', isCorrect: false },
      { text: 'predicted / landslide / customers / victims', isCorrect: false },
      { text: 'warned / earthquake / shopaholics / goods', isCorrect: false }
    ],
    explanation: '<em>erupted violently</em> (phun trào dữ dội); <em>caused a tsunami</em> (gây sóng thần); <em>local authorities</em> (chính quyền địa phương); <em>rescue workers</em> (nhân viên cứu hộ).'
  },
  {
    id: 'en_hk2_vu_13',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu (U6–U10)',
    sourcePages: [140, 104],
    questionText: '[Unit 9 • Word Form Review 3] Use the correct forms of the words in brackets (Review 3 Ex 3.1 & 3.5):<br>(1) <em>“The tsunami in Tonga was very ________; hundreds of houses were swept away.”</em> (<strong>destroy</strong>)<br>(2) <em>“When a natural disaster happens, we must listen to ________ from local authorities.”</em> (<strong>instruct</strong>)',
    options: [
      { text: '(1) destructive — (2) instructions', isCorrect: true },
      { text: '(1) destruction — (2) instructing', isCorrect: false },
      { text: '(1) destroyed — (2) instructive', isCorrect: false },
      { text: '(1) destroying — (2) instructor', isCorrect: false }
    ],
    explanation: 'Review 3 Ex 3 tr. 102 SGK: (1) Sau <em>was very</em> cần tính từ → <strong>destructive</strong> (có tính tàn phá); (2) Sau <em>listen to</em> cần danh từ số nhiều → <strong>instructions</strong> (những chỉ dẫn).'
  },
  {
    id: 'en_hk2_vu_14',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu (U6–U10)',
    sourcePages: [140, 96],
    questionText: '[Unit 9] Complete the safety advice:<br><em>“Before a storm, prepare an ________ with water and a flashlight; remember we still cannot ________ exactly when earthquakes will strike or stop them from damaging ________.”</em>',
    options: [
      { text: 'emergency kit / predict / property', isCorrect: true },
      { text: 'Richter scale / warn / victims', isCorrect: false },
      { text: 'funnel / tremble / authorities', isCorrect: false },
      { text: 'liquid / pull up / complaints', isCorrect: false }
    ],
    explanation: '<em>prepare an emergency kit</em> (chuẩn bị bộ dụng cụ khẩn cấp); <em>predict when...</em> (dự đoán khi nào); <em>damaging property</em> (phá hoại tài sản/nhà cửa).'
  },
  {
    id: 'en_hk2_vu_15',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu (U6–U10)',
    sourcePages: [141, 136],
    questionText: '[Unit 10 • Review 4 SGK] Fill in the blanks with the correct forms of the words in brackets (Review 4 Ex 3.4 & 3.5):<br>(1) <em>“The Internet ________ is slow here, so we can’t get in the chat room.”</em> (<strong>connect</strong>)<br>(2) <em>“Do you think this ________ machine will be cheaper in the future?”</em> (<strong>translate</strong>)',
    options: [
      { text: '(1) connection — (2) translation', isCorrect: true },
      { text: '(1) connecting — (2) translator', isCorrect: false },
      { text: '(1) connective — (2) translating', isCorrect: false },
      { text: '(1) connector — (2) translated', isCorrect: false }
    ],
    explanation: 'Nguyên văn Review 4 Ex 3 tr. 134 SGK: (1) <em>Internet <strong>connection</strong></em> (kết nối mạng); (2) <em><strong>translation</strong> machine</em> (máy dịch thuật).'
  },
  {
    id: 'en_hk2_vu_16',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu (U6–U10)',
    sourcePages: [141, 136],
    questionText: '[Unit 10 • Review 4 SGK] Complete sentences 1–2 from Review 4 Ex 2 (p. 134):<br>(1) <em>“A(n) ________ is a small digital image used on social media to express emotions.”</em><br>(2) <em>“We had a ________ with students from different countries yesterday.”</em>',
    options: [
      { text: '(1) emoji — (2) video conference', isCorrect: true },
      { text: '(1) symbol — (2) video group', isCorrect: false },
      { text: '(1) picture — (2) private message', isCorrect: false },
      { text: '(1) webcam — (2) voice message', isCorrect: false }
    ],
    explanation: 'Nguyên văn Review 4 Ex 2 tr. 134 SGK: (1) <strong>emoji</strong> (biểu tượng cảm xúc); (2) <strong>video conference</strong> (cuộc họp/hội thảo trực tuyến).'
  },
  {
    id: 'en_hk2_vu_17',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu (U6–U10)',
    sourcePages: [141, 108],
    questionText: '[Unit 10] Complete the paragraph:<br><em>“Don’t worry about the ________ when travelling abroad. Automatic translation apps will ________ your speech into local languages ________, and smartwatches will let you ________ your battery via solar power.”</em>',
    options: [
      { text: 'language barrier / translate / instantly / charge', isCorrect: true },
      { text: 'Internet connection / transmit / suddenly / zoom in', isCorrect: false },
      { text: 'social network / text / pretty / bargain', isCorrect: false },
      { text: 'voice message / warn / live / maintain', isCorrect: false }
    ],
    explanation: '<em>overcome the language barrier</em> (vượt qua rào cản ngôn ngữ); <em>translate ... instantly</em> (dịch ngay lập tức); <em>charge your battery</em> (sạc pin).'
  },
  {
    id: 'en_hk2_vu_18',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu (U6–U10)',
    sourcePages: [141, 106],
    questionText: '[Unit 10] Choose the best words for the video call setup:<br><em>“Adjust the ________ so it focuses on your face, click here to ________ on the slide, and send me a ________ if you are too busy to type.”</em>',
    options: [
      { text: 'webcam / zoom in / voice message', isCorrect: true },
      { text: 'tablet / log on / carrier pigeon', isCorrect: false },
      { text: 'smartphone / pull up / thought', isCorrect: false },
      { text: 'account / transmit / telepathy', isCorrect: false }
    ],
    explanation: '<em>adjust the webcam</em> (chỉnh webcam); <em>zoom in on</em> (phóng to vào); <em>send a voice message</em> (gửi tin nhắn thoại).'
  },
  {
    id: 'en_hk2_vu_19',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Vận dụng trong câu (U6–U10)',
    sourcePages: [140, 141],
    questionText: 'Choose the right word forms for BOTH sentences:<br>(1) <em>“Social robots will reply to messages in any language ________.”</em> (<strong>instant</strong>)<br>(2) <em>“Before our 18-day trip to Ha Long Bay, we checked the tour ________ carefully.”</em> (<strong>schedule</strong> / noun)',
    options: [
      { text: '(1) instantly — (2) schedule', isCorrect: true },
      { text: '(1) instant — (2) scheduled', isCorrect: false },
      { text: '(1) instance — (2) schedules', isCorrect: false },
      { text: '(1) instantly — (2) scheduling', isCorrect: false }
    ],
    explanation: '(1) Bổ nghĩa cho động từ <em>reply</em> cần trạng từ → <strong>instantly</strong>.<br>(2) Sau cụm danh từ <em>the tour</em> cần danh từ → <strong>schedule</strong> (lịch trình chuyến đi).'
  },
  {
    id: 'en_hk2_vu_20',
    exKey: 'vocab_usage',
    exTitle: 'Từ vựng • Tổng hợp cụm cố định HK2 (U6–U10)',
    sourcePages: [139, 140, 141],
    type: 'keypoint_checklist',
    totalPoints: 2,
    questionText: 'Kiểm tra vận dụng cụm từ cố định Học kì 2 (Units 6–10): Chọn từ đúng điền vào 8 cụm từ kinh điển hay gặp trong đề thi.',
    keypoints: [
      {
        pointNum: 1,
        title: 'Units 6–8 • Lối sống, Môi trường & Mua sắm',
        template: 'be in the {s1} of + V-ing | participate {s2} tree-planting | reduce carbon {s3} | buy items {s4} sale',
        slots: [
          { id: 's1', expected: 'habit', options: ['habit', 'hurry', 'practice', 'impact'] },
          { id: 's2', expected: 'in', options: ['in', 'on', 'at', 'for'] },
          { id: 's3', expected: 'footprint', options: ['footprint', 'dioxide', 'substance', 'species'] },
          { id: 's4', expected: 'on', options: ['on', 'in', 'at', 'by'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Units 9–10 • Thiên tai & Giao tiếp tương lai',
        template: 'cause serious {s5} to property | {s6} up trees | overcome the language {s7} | communicate in {s8} time',
        slots: [
          { id: 's5', expected: 'damage', options: ['damage', 'warning', 'predict', 'victim'] },
          { id: 's6', expected: 'pull', options: ['pull', 'erupt', 'shake', 'warn'] },
          { id: 's7', expected: 'barrier', options: ['barrier', 'connection', 'account', 'screen'] },
          { id: 's8', expected: 'real', options: ['real', 'live', 'advanced', 'instant'] }
        ]
      }
    ],
    fullSolution: `<div class="space-y-1 text-xs leading-relaxed">
      <div><strong>• Unit 6–8:</strong> <em>be in the <strong>habit</strong> of + V-ing</em>; <em>participate <strong>in</strong></em>; <em>carbon <strong>footprint</strong></em>; <em><strong>on</strong> sale</em>.</div>
      <div><strong>• Unit 9–10:</strong> <em>cause <strong>damage</strong> to</em>; <em><strong>pull</strong> up trees</em>; <em>language <strong>barrier</strong></em>; <em>in <strong>real</strong> time</em>.</div>
    </div>`
  },

  // =========================================================================
  // PHẦN 3: NGỮ PHÁP – CÁC CỤM TỪ & CẤU TRÚC CẦN NHỚ (UNITS 6–10)
  // =========================================================================
  {
    id: 'en_hk2_gp_1',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U6–U10)',
    sourcePages: [65, 66],
    questionText: '[Unit 6 • Câu điều kiện loại 1] Which formula correctly summarizes the <strong>First Conditional</strong> and its transformation with <strong>Unless</strong>?',
    readingContext: HK2_GRAMMAR_OVERVIEW_CARD,
    options: [
      { text: 'If + S + V(present simple), S + will / won’t + V(bare)  |  Unless + S + V(affirmative) = If + S + don’t/doesn’t + V', isCorrect: true },
      { text: 'If + S + will + V, S + will + V  |  Unless + S + don’t + V = If + S + V', isCorrect: false },
      { text: 'If + S + V(past simple), S + will + V  |  Unless always goes with a negative verb', isCorrect: false },
      { text: 'If + S + V-ing, S + would + V  |  Unless means “even if”', isCorrect: false }
    ],
    explanation: '<strong>Quy tắc vàng Unit 6:</strong><br>• Mệnh đề <em>If / Unless</em> trong câu điều kiện loại 1 <strong>luôn chia thì hiện tại đơn</strong> (KHÔNG dùng <em>will</em>).<br>• <strong>Unless</strong> = <em>If ... not</em> (nếu không...), nên động từ theo sau <em>Unless</em> chia ở dạng khẳng định!'
  },
  {
    id: 'en_hk2_gp_2',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U6–U10)',
    sourcePages: [66, 70],
    questionText: '[Unit 6 • Cụm từ giao tiếp & thói quen] Which expression is used to <strong>express certainty</strong> (Unit 6), and which structure follows <em>“in the habit of”</em>?',
    options: [
      { text: 'Certainty: “Sure.” / “Yes, certainly.”  |  be in the habit of + V-ing / Noun', isCorrect: true },
      { text: 'Certainty: “I’m sorry to hear that.”  |  be in the habit of + to V', isCorrect: false },
      { text: 'Certainty: “Hold on.”  |  be in the habit of + V(bare)', isCorrect: false },
      { text: 'Certainty: “What do you mean by...?”  |  be in the habit of + V-ed', isCorrect: false }
    ],
    explanation: 'Unit 6 Communication: Đáp lại chắc chắn dùng <strong>Sure. / Yes, certainly.</strong>; cụm thói quen <strong>be in the habit of + V-ing</strong> (tương tự <em>be interested in / keen on + V-ing</em>).'
  },
  {
    id: 'en_hk2_gp_3',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U6–U10)',
    sourcePages: [77, 78],
    questionText: '[Unit 7 • Mệnh đề thời gian] Which tense rule applies to <strong>adverbial clauses of time</strong> (<em>when, while, before, after, until, as soon as</em>) when talking about the FUTURE?',
    options: [
      { text: 'Use Present Simple (NOT “will”) in the time clause, and Future Simple (will) in the main clause — e.g. “I’ll call you as soon as I arrive.”', isCorrect: true },
      { text: 'Use Future Simple (will) in BOTH clauses — e.g. “I’ll call you as soon as I will arrive.”', isCorrect: false },
      { text: 'Use Past Simple in the time clause and Present Simple in the main clause.', isCorrect: false },
      { text: 'Always put a comma after the main clause even when the time clause comes second.', isCorrect: false }
    ],
    explanation: '<strong>Bẫy kinh điển Unit 7:</strong> Sau các liên từ thời gian <em>when, while, before, after, until, till, as soon as</em> nói về tương lai, <strong>KHÔNG BAO GIỜ dùng “will”</strong> mà chia <strong>hiện tại đơn</strong>!'
  },
  {
    id: 'en_hk2_gp_4',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U6–U10)',
    sourcePages: [77, 78],
    questionText: '[Unit 7 • Nghĩa liên từ thời gian] Match each time conjunction with its exact usage:<br>(1) <strong>as soon as</strong> • (2) <strong>until</strong> • (3) <strong>while</strong> • (4) <strong>before</strong>.',
    options: [
      { text: '(1) ngay khi – (2) cho đến khi – (3) trong khi – (4) trước khi', isCorrect: true },
      { text: '(1) trước khi – (2) sau khi – (3) bởi vì – (4) cho đến khi', isCorrect: false },
      { text: '(1) ngay khi – (2) trong khi – (3) cho đến khi – (4) sau khi', isCorrect: false },
      { text: '(1) miễn là – (2) cho đến khi – (3) khi – (4) trừ khi', isCorrect: false }
    ],
    explanation: 'Cụm liên từ Unit 7 cần thuộc: <em>as soon as</em> (ngay khi), <em>until / till</em> (cho đến khi), <em>while</em> (trong khi — hai việc song song), <em>before</em> (trước khi), <em>after</em> (sau khi), <em>when</em> (khi).'
  },
  {
    id: 'en_hk2_gp_5',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U6–U10)',
    sourcePages: [87, 88],
    questionText: '[Unit 8 • Trạng từ tần suất] Where do <strong>adverbs of frequency</strong> (<em>always, usually, often, sometimes, rarely, never</em>) normally stand in a sentence?',
    options: [
      { text: 'BEFORE ordinary verbs (“She rarely misses a market.”) and AFTER “be” / modal verbs (“These brands are rarely on sale.”)', isCorrect: true },
      { text: 'AFTER ordinary verbs (“She misses rarely a market.”) and BEFORE “be” (“These brands rarely are on sale.”)', isCorrect: false },
      { text: 'Only at the very end of every English sentence.', isCorrect: false },
      { text: 'Never used with the present simple tense.', isCorrect: false }
    ],
    explanation: '<strong>Vị trí trạng từ tần suất (Unit 8):</strong> Đứng <strong>trước động từ thường</strong> (<em>always shops</em>), đứng <strong>sau động từ to be</strong> (<em>are rarely on sale</em>) và <strong>sau trợ/khuyết thiếu</strong> (<em>can never bargain, don’t often go</em>).'
  },
  {
    id: 'en_hk2_gp_6',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U6–U10)',
    sourcePages: [87, 88],
    questionText: '[Unit 8 • Hiện tại đơn mang nghĩa tương lai] When do we use the <strong>Present Simple</strong> instead of <em>will</em> to talk about a future event?',
    options: [
      { text: 'For timetables, schedules, opening hours, and fixed programmes (e.g. “The train leaves at 4:30.” / “The sale starts next Friday.”)', isCorrect: true },
      { text: 'For sudden, unplanned decisions made at the moment of speaking (e.g. “Don’t worry, I’ll make a list.”)', isCorrect: false },
      { text: 'For personal hopes and predictions with “I think” or “probably”.', isCorrect: false },
      { text: 'Only for past habits that have already ended.', isCorrect: false }
    ],
    explanation: '<strong>Phân biệt Unit 8:</strong><br>• <strong>Hiện tại đơn</strong>: lịch trình tàu xe, giờ mở cửa, thời khóa biểu, lịch quảng cáo/hội chợ cố định (<em>The train leaves / The supermarket opens / The sale lasts...</em>).<br>• <strong>Will / Won’t</strong>: quyết định tức thì lúc nói hoặc dự định chưa lên lịch sẵn.'
  },
  {
    id: 'en_hk2_gp_7',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U6–U10)',
    sourcePages: [97, 98],
    questionText: '[Unit 9 • Quá khứ tiếp diễn vs Quá khứ đơn] Which rule about <strong>when</strong> and <strong>while</strong> with Past Continuous & Past Simple is highlighted in the <em>Remember!</em> box (p. 95)?',
    options: [
      { text: 'We can use “when” OR “while” before Past Continuous; we can ONLY use “when” before Past Simple.', isCorrect: true },
      { text: 'We can only use “while” before Past Simple and “when” before Past Continuous.', isCorrect: false },
      { text: 'Both actions in an interruption sentence must be in Past Continuous.', isCorrect: false },
      { text: 'Past Continuous is formed with “am/is/are + V-ing”.', isCorrect: false }
    ],
    explanation: '<strong>Ghi nhớ nguyên văn hộp Remember! Unit 9 (tr. 95 SGK):</strong><br>• Dùng <strong>when</strong> hoặc <strong>while</strong> trước thì Quá khứ tiếp diễn (hành động đang diễn ra).<br>• <strong>Chỉ dùng when</strong> trước thì Quá khứ đơn (hành động bất ngờ xen vào: <em>...when the tornado came</em>).'
  },
  {
    id: 'en_hk2_gp_8',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U6–U10)',
    sourcePages: [97, 98],
    questionText: '[Unit 9 • Dấu hiệu Quá khứ tiếp diễn] Choose the pair of time markers that triggers the <strong>Past Continuous</strong> (<em>was/were + V-ing</em>) vs the <strong>Past Simple</strong> (<em>V-ed/V2</em>):',
    options: [
      { text: 'Past Continuous: at 9 o’clock yesterday morning / at that time yesterday  |  Past Simple: last month / two days ago / finished sequence', isCorrect: true },
      { text: 'Past Continuous: next Friday / in 2035  |  Past Simple: at 8 p.m. last night', isCorrect: false },
      { text: 'Past Continuous: every weekend  |  Past Simple: tomorrow morning', isCorrect: false },
      { text: 'Past Continuous: by 10 a.m.  |  Past Simple: for 10 minutes in the future', isCorrect: false }
    ],
    explanation: 'Quá khứ tiếp diễn diễn tả hành động đang xảy ra tại <strong>một giờ/thời điểm xác định trong quá khứ</strong> (<em>at 9 o’clock yesterday morning, at 10 o’clock last night</em>) hoặc hành động nền bị xen vào.'
  },
  {
    id: 'en_hk2_gp_9',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U6–U10)',
    sourcePages: [109],
    questionText: '[Unit 10 • Giới từ thời gian] Match <strong>in</strong>, <strong>for</strong>, and <strong>by</strong> with their exact meanings taught in Unit 10 (<em>Remember!</em> box p. 107):',
    options: [
      { text: 'in + length of time (tương lai: trong ... nữa) | for + length of time (kéo dài bao lâu) | by + specific time (trước/không muộn hơn mốc đó)', isCorrect: true },
      { text: 'in + specific time (không muộn hơn) | for + future years | by + duration', isCorrect: false },
      { text: 'in + days of the week | for + clock time | by + months', isCorrect: false },
      { text: 'All three prepositions mean “during a past week”.', isCorrect: false }
    ],
    explanation: '<strong>Bảng giới từ thời gian Unit 10 (tr. 107 SGK):</strong><br>• <strong>in + khoảng thời gian</strong>: mang nghĩa tương lai (“trong ... nữa”, vd: <em>in 10 years, in two years</em>)<br>• <strong>for + khoảng thời gian</strong>: kéo dài bao lâu (<em>for three hours, for two weeks</em>)<br>• <strong>by + mốc thời gian</strong>: không muộn hơn lúc đó (<em>by 6 p.m., by 2035</em>).'
  },
  {
    id: 'en_hk2_gp_10',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U6–U10)',
    sourcePages: [109, 114],
    questionText: '[Unit 10 • Cụm giới từ cố định] Choose the option with ALL correct prepositions from Unit 10:<br><em>_____ the end of the street • walk _____ the pavement • _____ television • _____ the phone • _____ the Internet</em>',
    options: [
      { text: 'at – on – on – on – on', isCorrect: true },
      { text: 'in – in – at – by – in', isCorrect: false },
      { text: 'at – in – at – on – in', isCorrect: false },
      { text: 'on – on – in – at – on', isCorrect: false }
    ],
    explanation: '<strong>Cụm giới từ bắt buộc nhớ (Unit 10):</strong><br>• <em><strong>at</strong> the end of the street</em> (cuối đường) | <em><strong>in</strong> the street</em> (dưới lòng đường) | <em><strong>on</strong> the pavement</em> (trên vỉa hè)<br>• <em><strong>on</strong> television</em> | <em><strong>on</strong> the phone</em> | <em><strong>on</strong> the Internet</em> | <em><strong>at</strong> home</em> | <em><strong>in</strong> the near future</em>.'
  },
  {
    id: 'en_hk2_gp_11',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U6–U10)',
    sourcePages: [110, 114],
    questionText: '[Unit 10 • Đại từ sở hữu sau “of”] How do we rewrite <strong>“one of + possessive adjective + plural noun”</strong> using a <strong>possessive pronoun</strong> (<em>Remember!</em> box p. 108)?',
    options: [
      { text: 'a/an + singular noun + of + possessive pronoun (mine, yours, his, hers, ours, theirs) — e.g. “Mi is a friend of mine.”', isCorrect: true },
      { text: 'a/an + singular noun + of + possessive adjective (my, your, her, our, their) — e.g. “Mi is a friend of my.”', isCorrect: false },
      { text: 'a/an + singular noun + of + object pronoun (me, him, them) — e.g. “Mi is a friend of me.”', isCorrect: false },
      { text: 'plural noun + of + mine — e.g. “friends of my”.', isCorrect: false }
    ],
    explanation: '<strong>Cấu trúc sở hữu kép Unit 10 (tr. 108 SGK):</strong><br>• <em>one of my friends</em> → <strong>a friend of mine</strong><br>• <em>one of her cousins</em> → <strong>a cousin of hers</strong><br>• <em>two of our classmates</em> → <strong>two classmates of ours</strong><br>(Nhớ: Sau <strong>of</strong> dùng <strong>đại từ sở hữu</strong>: <em>mine, yours, his, hers, ours, theirs</em>; trước danh từ mới dùng tính từ sở hữu: <em>three of <strong>our</strong> cousins</em>).'
  },
  {
    id: 'en_hk2_gp_12',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U6–U10)',
    sourcePages: [78, 88, 98, 110],
    questionText: '[Units 6–10 • Mẫu câu Everyday English cần nhớ] Match the 4 communication functions across Units 7–10:<br>(1) Asking for clarification (U7) • (2) Making complaints (U8) • (3) Responding to bad news (U9) • (4) Interrupting politely (U10).',
    options: [
      { text: '(1) What do you mean by…? | (2) I’m calling to make a complaint about… / I’m not happy with… | (3) I’m sorry to hear that. / That’s awful. | (4) Sorry for interrupting, but… / Hold on.', isCorrect: true },
      { text: '(1) Sure. Certainly. | (2) Hold on. | (3) What do you mean by…? | (4) I’m not happy with…', isCorrect: false },
      { text: '(1) I’m sorry to hear that. | (2) What do you mean by…? | (3) Sorry for interrupting, but… | (4) I’m calling to make a complaint…', isCorrect: false },
      { text: '(1) Hold on. | (2) That’s awful. | (3) I’m not happy with… | (4) Yes, certainly.', isCorrect: false }
    ],
    explanation: 'Tổng hợp 5 mẫu câu giao tiếp Everyday English Học kì 2:<br>• U6 (Chắc chắn): <em>Sure. / Yes, certainly.</em><br>• U7 (Làm rõ nghĩa): <em>What do you mean by…? / Do you mean…?</em><br>• U8 (Phàn nàn): <em>I’m calling to make a complaint about… / I’m not happy with…</em><br>• U9 (Tin xấu): <em>I’m sorry to hear that. / That’s awful.</em><br>• U10 (Ngắt lời lịch sự): <em>Sorry for interrupting, but… / Hold on.</em>'
  },
  {
    id: 'en_hk2_gphrase_ck1',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U6–U10)',
    sourcePages: [65, 77, 87],
    type: 'keypoint_checklist',
    totalPoints: 3,
    questionText: 'Sổ tay Các cụm từ Ngữ pháp cần nhớ (Units 6–8): Hoàn thành các quy tắc cốt lõi cho bài kiểm tra Học kì 2.',
    keypoints: [
      {
        pointNum: 1,
        title: 'Unit 6 • Câu điều kiện loại 1 & Unless',
        template: 'Mệnh đề If/Unless luôn chia thì {s1}; mẫu câu chuyển đổi: If you don’t hurry = {s2} you hurry (không thêm “not” sau Unless). Cụm thói quen: be in the habit {s3} + V-ing.',
        slots: [
          { id: 's1', expected: 'hiện tại đơn', options: ['hiện tại đơn', 'tương lai đơn (will)', 'quá khứ tiếp diễn', 'hiện tại hoàn thành'] },
          { id: 's2', expected: 'Unless', options: ['Unless', 'Because', 'Until', 'While'] },
          { id: 's3', expected: 'of', options: ['of', 'in', 'on', 'with'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Unit 7 • Mệnh đề trạng ngữ chỉ thời gian',
        template: 'Với ý nghĩa tương lai, sau {s4} (ngay khi), until (cho đến khi), before, after, when luôn chia thì {s5} (tuyệt đối không dùng {s6} trong mệnh đề thời gian).',
        slots: [
          { id: 's4', expected: 'as soon as', options: ['as soon as', 'unless', 'however', 'opposite'] },
          { id: 's5', expected: 'hiện tại đơn', options: ['hiện tại đơn', 'tương lai đơn', 'quá khứ đơn', 'tương lai tiếp diễn'] },
          { id: 's6', expected: 'will', options: ['will', 'do', 'am', 'is'] }
        ]
      },
      {
        pointNum: 3,
        title: 'Unit 8 • Trạng từ tần suất & Lịch trình tương lai',
        template: 'Trạng từ tần suất (always, rarely, never) đứng {s7} động từ thường và {s8} động từ “to be”. Nói về lịch trình tàu xe, giờ mở cửa cố định trong tương lai dùng thì {s9}.',
        slots: [
          { id: 's7', expected: 'trước', options: ['trước', 'sau', 'cuối câu sau', 'chỉ trước'] },
          { id: 's8', expected: 'sau', options: ['sau', 'trước', 'giữa hai', 'tách rời'] },
          { id: 's9', expected: 'hiện tại đơn', options: ['hiện tại đơn', 'will + V', 'quá khứ đơn', 'quá khứ tiếp diễn'] }
        ]
      }
    ],
    fullSolution: `<div class="space-y-1.5 text-xs leading-relaxed">
      <div><strong>• Unit 6:</strong> <em>If/Unless + S + V(hiện tại đơn), S + will/won’t + V</em>; <em>Unless + khẳng định = If + phủ định</em>; <em>in the habit <strong>of</strong> + V-ing</em>.</div>
      <div><strong>• Unit 7:</strong> Sau <em>when, while, before, after, until, as soon as</em> nói về tương lai → chia <strong>hiện tại đơn</strong> (không dùng <em>will</em>).</div>
      <div><strong>• Unit 8:</strong> Trạng từ tần suất đứng <strong>trước</strong> V thường, <strong>sau</strong> <em>be</em>; lịch trình cố định dùng <strong>hiện tại đơn</strong>.</div>
    </div>`
  },
  {
    id: 'en_hk2_gphrase_ck2',
    exKey: 'grammar_phrases',
    exTitle: 'Ngữ pháp • Cụm từ & Cấu trúc cần nhớ (U6–U10)',
    sourcePages: [97, 109, 110],
    type: 'keypoint_checklist',
    totalPoints: 2,
    questionText: 'Sổ tay Các cụm từ Ngữ pháp cần nhớ (Units 9–10): Hoàn thành quy tắc Quá khứ tiếp diễn, Giới từ & Đại từ sở hữu.',
    keypoints: [
      {
        pointNum: 1,
        title: 'Unit 9 • Quá khứ tiếp diễn & When / While',
        template: 'Cấu trúc: S + {s1} + V-ing. Trước hành động bất ngờ xen vào chia Quá khứ đơn, ta chỉ dùng {s2} (không dùng {s3}).',
        slots: [
          { id: 's1', expected: 'was / were', options: ['was / were', 'am / is / are', 'did / didn’t', 'will / won’t'] },
          { id: 's2', expected: 'when', options: ['when', 'while', 'until', 'for'] },
          { id: 's3', expected: 'while', options: ['while', 'when', 'and', 'then'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Unit 10 • Giới từ thời gian/nơi chốn & Đại từ sở hữu',
        template: '“Trong 20 năm nữa” dùng {s4} 20 years; “không muộn hơn 6 giờ” dùng {s5} 6 p.m.; “trên truyền hình/điện thoại” dùng {s6}. Sau giới từ “of” dùng đại từ sở hữu: a friend of {s7} (không dùng “my”).',
        slots: [
          { id: 's4', expected: 'in', options: ['in', 'on', 'at', 'by'] },
          { id: 's5', expected: 'by', options: ['by', 'for', 'in', 'opposite'] },
          { id: 's6', expected: 'on', options: ['on', 'at', 'in', 'by'] },
          { id: 's7', expected: 'mine', options: ['mine', 'my', 'me', 'I'] }
        ]
      }
    ],
    fullSolution: `<div class="space-y-1.5 text-xs leading-relaxed">
      <div><strong>• Unit 9:</strong> <em>was/were + V-ing</em>; hành động đang diễn ra dùng <em>when/while + QKTD</em>, hành động xen vào dùng <em><strong>when</strong> + QKĐ</em>.</div>
      <div><strong>• Unit 10:</strong> <em><strong>in</strong> 20 years</em> (tương lai), <em><strong>for</strong> 3 hours</em> (khoảng thời gian), <em><strong>by</strong> 6 p.m.</em> (trước 6h); <em><strong>on</strong> TV / the phone / the Internet / the pavement</em>; <em>a friend of <strong>mine / hers / theirs / ours / yours</strong></em>.</div>
    </div>`
  },

  // =========================================================================
  // PHẦN 4: NGỮ PHÁP – VẬN DỤNG & SỬA LỖI TỔNG HỢP (UNITS 6–10)
  // =========================================================================
  {
    id: 'en_hk2_gp_prac_1',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U6–U10)',
    sourcePages: [65, 70],
    questionText: '[Unit 6] Choose the correct verb forms:<br><em>“If I ________ free to choose a topic next week, I ________ a presentation on traditional lifestyles in Alaska.”</em>',
    options: [
      { text: 'am / will give', isCorrect: true },
      { text: 'will be / give', isCorrect: false },
      { text: 'am / give', isCorrect: false },
      { text: 'were / will give', isCorrect: false }
    ],
    explanation: 'Câu điều kiện loại 1 (Review 2 Ex 5.4): Mệnh đề <em>If</em> chia hiện tại đơn (<strong>am</strong>), mệnh đề chính chia tương lai đơn (<strong>will give</strong>).'
  },
  {
    id: 'en_hk2_gp_prac_2',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U6–U10)',
    sourcePages: [66, 70],
    questionText: '[Unit 6] Rewrite the sentence using <strong>Unless</strong> without changing its meaning:<br><em>“If you don’t manage your screen time well, online learning will harm your eyes.”</em>',
    options: [
      { text: 'Unless you manage your screen time well, online learning will harm your eyes.', isCorrect: true },
      { text: 'Unless you don’t manage your screen time well, online learning will harm your eyes.', isCorrect: false },
      { text: 'Unless you manage your screen time well, online learning won’t harm your eyes.', isCorrect: false },
      { text: 'Unless you will manage your screen time well, online learning harms your eyes.', isCorrect: false }
    ],
    explanation: '<em>If you don’t manage...</em> = <strong>Unless you manage...</strong> (bỏ <em>don’t</em>, giữ nguyên động từ khẳng định ở hiện tại đơn và vế chính giữ nguyên).'
  },
  {
    id: 'en_hk2_gp_prac_3',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U6–U10)',
    sourcePages: [65, 70],
    questionText: '[Unit 6] Complete the sentences with the correct form of the verbs:<br>(1) <em>“If you have a chance to travel on a dogsled, you (never forget) ________ it.”</em><br>(2) <em>“Unless she (try) ________ harder, she won’t pass the test.”</em>',
    options: [
      { text: '(1) will never forget — (2) tries', isCorrect: true },
      { text: '(1) never forget — (2) will try', isCorrect: false },
      { text: '(1) will never forget — (2) doesn’t try', isCorrect: false },
      { text: '(1) won’t never forget — (2) try', isCorrect: false }
    ],
    explanation: '(1) Mệnh đề chính ĐK loại 1 → <strong>will never forget</strong>; (2) Sau <em>Unless</em> với chủ ngữ ngôi thứ ba số ít <em>she</em> chia hiện tại đơn khẳng định → <strong>tries</strong>.'
  },
  {
    id: 'en_hk2_gp_prac_4',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U6–U10)',
    sourcePages: [77, 78],
    questionText: '[Unit 7] Choose the correct option:<br><em>“As soon as the train ________ at the station tomorrow morning, we ________ you up.”</em>',
    options: [
      { text: 'arrives / will pick', isCorrect: true },
      { text: 'will arrive / pick', isCorrect: false },
      { text: 'will arrive / will pick', isCorrect: false },
      { text: 'arrived / will pick', isCorrect: false }
    ],
    explanation: 'Trong mệnh đề thời gian bắt đầu bằng <em>As soon as</em> nói về ngày mai, động từ chia <strong>hiện tại đơn</strong> (<strong>arrives</strong>), mệnh đề chính chia tương lai đơn (<strong>will pick</strong>).'
  },
  {
    id: 'en_hk2_gp_prac_5',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U6–U10)',
    sourcePages: [77, 78],
    questionText: '[Unit 7] Complete with the right time conjunctions:<br>(1) <em>“Don’t do the clean-up ________ the storm is completely over.”</em><br>(2) <em>“We called the forest guard unit ________ we saw the bush fire.”</em>',
    options: [
      { text: '(1) until — (2) as soon as / when', isCorrect: true },
      { text: '(1) while — (2) before', isCorrect: false },
      { text: '(1) after — (2) until', isCorrect: false },
      { text: '(1) as soon as — (2) while', isCorrect: false }
    ],
    explanation: '(1) <em>Don’t ... until...</em> = Đừng dọn dẹp <strong>cho đến khi</strong> bão tan hẳn (Review 3 Reading tr. 103); (2) gọi kiểm lâm <strong>ngay khi</strong> thấy cháy rừng → <em>as soon as / when</em>.'
  },
  {
    id: 'en_hk2_gp_prac_6',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U6–U10)',
    sourcePages: [77, 78],
    questionText: '[Unit 7] Find and correct the mistake in the complex sentence:<br><em>“Before (A) we will leave (B) the campsite, we must pick up (C) all the rubbish (D).”</em>',
    options: [
      { text: 'B: will leave → leave', isCorrect: true },
      { text: 'A: Before → Until', isCorrect: false },
      { text: 'C: must pick up → will picking up', isCorrect: false },
      { text: 'D: rubbish → rubbishes', isCorrect: false }
    ],
    explanation: 'Trong mệnh đề thời gian sau <em>Before</em> KHÔNG dùng <em>will</em> → sửa <em>will leave</em> thành thì hiện tại đơn <strong>leave</strong>.'
  },
  {
    id: 'en_hk2_gp_prac_7',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U6–U10)',
    sourcePages: [87, 92, 104],
    questionText: '[Unit 8 • Review 3 SGK] Use the correct tense of the verbs in brackets (Review 3 Ex 4.2 & 4.3):<br>(1) <em>“Sam is studying hard. He (have) ________ his exam this Friday.”</em><br>(2) <em>“This brochure says that the big sale (start) ________ next Friday.”</em>',
    options: [
      { text: '(1) has — (2) starts', isCorrect: true },
      { text: '(1) will having — (2) will starting', isCorrect: false },
      { text: '(1) had — (2) started', isCorrect: false },
      { text: '(1) has — (2) is start', isCorrect: false }
    ],
    explanation: 'Review 3 Ex 4 tr. 102 SGK: Lịch thi cố định thứ Sáu này và lịch giảm giá trên tờ rơi quảng cáo đều dùng <strong>thì hiện tại đơn mang nghĩa tương lai</strong> → <strong>has / starts</strong>.'
  },
  {
    id: 'en_hk2_gp_prac_8',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U6–U10)',
    sourcePages: [87, 92],
    questionText: '[Unit 8] Distinguish a fixed schedule from an unplanned action:<br>(1) <em>“The shuttle bus to Aeon Mall ________ at 10:05 every day.”</em><br>(2) <em>“You forgot your wallet? Don’t worry, I ________ for your coffee.”</em>',
    options: [
      { text: '(1) leaves — (2) will pay', isCorrect: true },
      { text: '(1) will leave — (2) pay', isCorrect: false },
      { text: '(1) is leaving — (2) am pay', isCorrect: false },
      { text: '(1) leaves — (2) pays', isCorrect: false }
    ],
    explanation: '(1) Giờ xe chạy cố định → hiện tại đơn <strong>leaves</strong>; (2) Quyết định tức thì lúc nói (“Đừng lo, mình sẽ trả”) → tương lai đơn <strong>will pay</strong>.'
  },
  {
    id: 'en_hk2_gp_prac_9',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U6–U10)',
    sourcePages: [87, 92],
    questionText: '[Unit 8] Choose the sentence with the <strong>CORRECT</strong> adverb of frequency and position:',
    options: [
      { text: 'My father never goes to a dollar store; items there are rarely on sale.', isCorrect: true },
      { text: 'My father goes never to a dollar store; items there rarely are on sale.', isCorrect: false },
      { text: 'My father never go to a dollar store; items there are never on sale because they are cheap.', isCorrect: false },
      { text: 'You always can bargain at a supermarket because prices are fixed.', isCorrect: false }
    ],
    explanation: '<em>never</em> đứng trước động từ thường <em>goes</em> (<em>never goes</em>); <em>rarely</em> đứng sau động từ <em>are</em> (<em>are rarely</em>).'
  },
  {
    id: 'en_hk2_gp_prac_10',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U6–U10)',
    sourcePages: [97, 102, 104],
    questionText: '[Unit 9 • Review 3 SGK] Put the verbs in brackets into the correct tense (Review 3 Ex 4.1, 4.4, 4.5):<br>(1) <em>“While I (clean) ________ out my cupboards, I found these photos.”</em><br>(2) <em>“________ the flood victims still (wait) ________ when the rescuers came?”</em><br>(3) <em>“I just (fall) ________ asleep last night when I (hear) ________ a knock at the door.”</em>',
    options: [
      { text: '(1) was cleaning — (2) Were / waiting — (3) was just falling / heard', isCorrect: true },
      { text: '(1) cleaned — (2) Did / wait — (3) just fell / was hearing', isCorrect: false },
      { text: '(1) was cleaning — (2) Was / waiting — (3) was just falling / was hearing', isCorrect: false },
      { text: '(1) am cleaning — (2) Were / waited — (3) fell / heard', isCorrect: false }
    ],
    explanation: 'Nguyên văn Review 3 Ex 4 tr. 102 SGK: Hành động đang diễn ra (<em>was cleaning, Were ... waiting, was just falling asleep</em>) bị hành động khác xen vào ở quá khứ đơn (<em>found, came, heard</em>).'
  },
  {
    id: 'en_hk2_gp_prac_11',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U6–U10)',
    sourcePages: [97, 102],
    questionText: '[Unit 9] Choose the correct tenses:<br>(1) <em>“After Tom ________ out of his house, he ________ quickly to a safer place.”</em><br>(2) <em>“What ________ you ________ at 8 o’clock yesterday morning?”</em>',
    options: [
      { text: '(1) ran / moved — (2) were / doing', isCorrect: true },
      { text: '(1) was running / was moving — (2) did / do', isCorrect: false },
      { text: '(1) ran / was moving — (2) was / doing', isCorrect: false },
      { text: '(1) was running / moved — (2) were / did', isCorrect: false }
    ],
    explanation: '(1) Hai hành động nối tiếp nhau liên hoàn (chạy ra rồi di chuyển) → cả hai chia <strong>quá khứ đơn</strong> (<em>ran / moved</em>).<br>(2) Giờ cụ thể trong quá khứ (<em>at 8 o’clock yesterday morning</em>) → <strong>quá khứ tiếp diễn</strong> (<em>were you doing</em>).'
  },
  {
    id: 'en_hk2_gp_prac_12',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U6–U10)',
    sourcePages: [97],
    questionText: '[Unit 9] Find and correct the mistake:<br><em>“While (A) the tornado came (B) suddenly, Ms Ha was watching (C) TV in (D) her living room.”</em>',
    options: [
      { text: 'A: While → When (or rewrite “While Ms Ha was watching TV, the tornado came suddenly.”)', isCorrect: true },
      { text: 'B: came → was coming', isCorrect: false },
      { text: 'C: was watching → watched', isCorrect: false },
      { text: 'D: in → at', isCorrect: false }
    ],
    explanation: 'Theo quy tắc Unit 9 (tr. 95 SGK): <strong>Chỉ dùng “when”</strong> trước thì Quá khứ đơn (hành động bất ngờ ập đến), KHÔNG dùng <em>while</em> trước <em>the tornado came</em>!'
  },
  {
    id: 'en_hk2_gp_prac_13',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U6–U10)',
    sourcePages: [109, 114],
    questionText: '[Unit 10] Complete the sentences with the right prepositions of place & time:<br>(1) <em>“Players always sit ________ each other in a chess game.”</em><br>(2) <em>“Let’s get ready ________ 10 a.m. We are meeting Dr Saito ________ 10:15.”</em><br>(3) <em>“Don’t walk ________ the street; walk ________ the pavement.”</em>',
    options: [
      { text: '(1) opposite — (2) by / at — (3) in / on', isCorrect: true },
      { text: '(1) under — (2) for / on — (3) on / in', isCorrect: false },
      { text: '(1) opposite — (2) in / at — (3) at / on', isCorrect: false },
      { text: '(1) in front — (2) by / in — (3) in / at', isCorrect: false }
    ],
    explanation: '1. <em>opposite each other</em> (đối diện nhau); 2. <em>by 10 a.m.</em> (trước 10h) và <em>at 10:15</em> (đúng giờ); 3. <em>in the street</em> (dưới lòng đường) / <em>on the pavement</em> (trên vỉa hè).'
  },
  {
    id: 'en_hk2_gp_prac_14',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U6–U10)',
    sourcePages: [109, 136],
    questionText: '[Unit 10 • Review 4 SGK] Find and correct the mistakes in prepositions (Review 4 Ex 4.1, 4.2, 4.5):<br>(1) <em>“The scientists did an experiment <u>on</u> three hours yesterday.”</em><br>(2) <em>“Do you think robot teachers will replace human teachers <u>by</u> 20 years?”</em><br>(3) <em>“You should be at school <u>for</u> 7:00 a.m., so hurry up.”</em>',
    options: [
      { text: '(1) on → for — (2) by → in — (3) for → by', isCorrect: true },
      { text: '(1) on → in — (2) by → for — (3) for → in', isCorrect: false },
      { text: '(1) on → at — (2) by → on — (3) for → on', isCorrect: false },
      { text: '(1) on → by — (2) by → at — (3) for → for', isCorrect: false }
    ],
    explanation: 'Nguyên văn Review 4 Ex 4 tr. 134 SGK:<br>(1) khoảng thời gian kéo dài 3 tiếng → <strong>for</strong> three hours;<br>(2) trong 20 năm nữa (tương lai) → <strong>in</strong> 20 years;<br>(3) trước/không muộn hơn 7:00 sáng → <strong>by</strong> 7:00 a.m.'
  },
  {
    id: 'en_hk2_gp_prac_15',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U6–U10)',
    sourcePages: [110, 136],
    questionText: '[Unit 10 • Review 4 SGK] Find and correct the mistakes in possessive pronouns & prepositions (Review 4 Ex 4.3 & 4.4):<br>(1) <em>“These contact lenses are mine; they aren’t <u>your</u>.”</em><br>(2) <em>“This is Ann, a friend <u>in</u> mine from the UK.”</em>',
    options: [
      { text: '(1) your → yours — (2) in → of', isCorrect: true },
      { text: '(1) mine → my — (2) from → at', isCorrect: false },
      { text: '(1) your → you — (2) mine → me', isCorrect: false },
      { text: '(1) your → yours — (2) mine → my', isCorrect: false }
    ],
    explanation: 'Nguyên văn Review 4 Ex 4 tr. 134 SGK: (1) Không có danh từ theo sau → dùng đại từ sở hữu <strong>yours</strong>; (2) Cụm sở hữu kép chuẩn: <em>a friend <strong>of</strong> mine</em>.'
  },
  {
    id: 'en_hk2_gp_prac_16',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U6–U10)',
    sourcePages: [110, 114],
    questionText: '[Unit 10] Rewrite the sentences using possessive pronouns or possessive adjectives:<br>(1) <em>“Jack is one of her cousins.”</em> → Jack is a ________.<br>(2) <em>“Can I borrow a pencil of yours?”</em> → Can I borrow ________?',
    options: [
      { text: '(1) cousin of hers — (2) your pencil', isCorrect: true },
      { text: '(1) cousin of her — (2) yours pencil', isCorrect: false },
      { text: '(1) cousin of she — (2) mine pencil', isCorrect: false },
      { text: '(1) cousins of hers — (2) you pencil', isCorrect: false }
    ],
    explanation: '(1) Sau <em>of</em> dùng đại từ sở hữu → <strong>a cousin of hers</strong>; (2) Trước danh từ <em>pencil</em> dùng tính từ sở hữu → <strong>your pencil</strong>.'
  },
  {
    id: 'en_hk2_gp_prac_17',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U6–U10)',
    sourcePages: [114],
    questionText: '[Unit 10 • Looking Back Ex 4] Find and correct BOTH mistakes:<br><em>“Three of <u>ours</u> (1) cousins are studying in the same class, and I want to buy a new car <u>on</u> (2) two years.”</em>',
    options: [
      { text: '(1) ours → our — (2) on → in', isCorrect: true },
      { text: '(1) ours → us — (2) on → at', isCorrect: false },
      { text: '(1) cousins → cousin — (2) on → by', isCorrect: false },
      { text: '(1) ours → mine — (2) on → for', isCorrect: false }
    ],
    explanation: '(1) Trước danh từ <em>cousins</em> phải dùng tính từ sở hữu <strong>our</strong> (<em>three of our cousins</em>); (2) “trong 2 năm nữa” ở tương lai dùng <strong>in</strong> two years.'
  },
  {
    id: 'en_hk2_gp_prac_18',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U6–U10)',
    sourcePages: [109, 114],
    questionText: '[Unit 10] Complete the short text using <strong>in, on, at, for, by</strong> ONLY ONCE each (Unit 10 Ex 3):<br><em>“Smartphones will change a lot (1) ________ the near future. (2) ________ 2035, we might roll a phone like paper. They will charge automatically when we are (3) ________ home and check news (4) ________ the Internet, so we won’t wait (5) ________ a long time.”</em>',
    options: [
      { text: '(1) in — (2) by — (3) at — (4) on — (5) for', isCorrect: true },
      { text: '(1) on — (2) in — (3) at — (4) by — (5) for', isCorrect: false },
      { text: '(1) in — (2) for — (3) in — (4) on — (5) by', isCorrect: false },
      { text: '(1) at — (2) by — (3) on — (4) in — (5) for', isCorrect: false }
    ],
    explanation: 'Đáp án chuẩn Unit 10 A Closer Look 2 Ex 3: <em>in the near future</em>; <em>by 2035</em>; <em>at home</em>; <em>on the Internet</em>; <em>for a long time</em>.'
  },
  {
    id: 'en_hk2_gp_prac_19',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U6–U10)',
    sourcePages: [65, 77, 87, 97, 109],
    questionText: '[Mixed Review U6–U10] Identify the ONLY grammatically <strong>CORRECT</strong> sentence among the four options below:',
    options: [
      { text: 'While we were watching the news at 7 p.m. yesterday, the lights suddenly went out.', isCorrect: true },
      { text: 'As soon as the volcano will erupt, rescue workers will warn the residents.', isCorrect: false },
      { text: 'Unless you don’t take an emergency kit, you won’t be prepared for a flood.', isCorrect: false },
      { text: 'Trang and Linda will be at television on Thursday to talk with a friend of my.', isCorrect: false }
    ],
    explanation: '• Câu B sai: sau <em>As soon as</em> không dùng <em>will erupt</em> (phải là <em>erupts</em>).<br>• Câu C sai: không dùng <em>don’t</em> sau <em>Unless</em>.<br>• Câu D sai: <em>on television</em> (không dùng <em>at</em>) và <em>a friend of mine</em> (không dùng <em>my</em>).<br>• Câu A chuẩn 100% ngữ pháp Quá khứ tiếp diễn + Quá khứ đơn!'
  },
  {
    id: 'en_hk2_gp_prac_20',
    exKey: 'grammar_practice',
    exTitle: 'Ngữ pháp • Vận dụng & Sửa lỗi (U6–U10)',
    sourcePages: [65, 77, 87, 97, 109],
    questionText: '[Mixed Review U6–U10] Choose the option that corrects ALL errors in this passage:<br><em>“The museum (1) <u>will open</u> at 8:00 tomorrow according to the timetable, so let’s meet (2) <u>in</u> 7:45 a.m. (3) <u>If</u> you arrive late, we won’t wait—unless you (4) <u>don’t text</u> me before we go inside.”</em>',
    options: [
      { text: '(1) opens — (2) by / at — (3) Keep “If” (correct) — (4) text (remove “don’t” after unless)', isCorrect: true },
      { text: '(1) is opening — (2) for — (3) Unless — (4) won’t text', isCorrect: false },
      { text: '(1) opened — (2) on — (3) Until — (4) texting', isCorrect: false },
      { text: '(1) will open — (2) in — (3) While — (4) don’t will text', isCorrect: false }
    ],
    explanation: '(1) Giờ mở cửa theo lịch trình → hiện tại đơn <strong>opens</strong>; (2) Trước/đúng giờ → <strong>by / at 7:45 a.m.</strong>; (4) Sau <em>unless</em> bỏ phủ định <em>don’t</em> → <strong>text</strong>.'
  }
];
