// =========================================================================
// DATA: TIẾNG ANH 8 - ĐỀ THI TỔNG HỢP ÔN HỌC KÌ 1 (UNITS 1–5 GLOBAL SUCCESS)
// Tổng hợp 100% kiến thức từ 2 phiếu minh họa (Mini Test A Q1–20 & Q33–40)
// + Đề Thi Học Kì 1 THCS Nghĩa Tân 2025–2026 (40 câu đầy đủ từ Listening đến Reading)
// Tổng 73 câu: Phát âm (5) + Trọng âm (4) + Từ vựng & Ngữ pháp (19) + Giao tiếp (2)
// + Viết lại câu & Đồng nghĩa (8) + Viết câu từ gợi ý (9) + Nghe hiểu Unit 4 (8)
// + Đọc điền & Thông báo (6) + Sắp xếp & Kết đoạn (2) + Biển báo (2) + Đọc hiểu & Ghép câu (8)
// =========================================================================

window.ENGLISH_CK1_EXAM_DATABASE = [
  // =========================================================================
  // PART I: PHONETICS - PRONUNCIATION (3 CÂU - CÓ LOA PHÁT ÂM)
  // =========================================================================
  {
    id: 'en_ck1_exam_1',
    exKey: 'part1_phonetics',
    exTitle: 'Part I: Phát âm (5 câu)',
    isAudioQuiz: true,
    questionText: '1. Choose the word whose underlined part is pronounced differently from the others:',
    options: [
      { text: 'w<u>oo</u>d', raw: 'wood', isCorrect: false },
      { text: 'g<u>oo</u>d', raw: 'good', isCorrect: false },
      { text: 'c<u>oo</u>l', raw: 'cool', isCorrect: true },
      { text: 'l<u>oo</u>k', raw: 'look', isCorrect: false }
    ],
    explanation: '<strong>cool</strong> /kuːl/ có phần gạch chân phát âm là /uː/ (tương tự <em>pool</em>). Các từ còn lại phát âm là /ʊ/: wood /wʊd/, good /ɡʊd/, look /lʊk/.'
  },
  {
    id: 'en_ck1_exam_2',
    exKey: 'part1_phonetics',
    exTitle: 'Part I: Phát âm (5 câu)',
    isAudioQuiz: true,
    questionText: '2. Choose the word whose underlined part is pronounced differently from the others:',
    options: [
      { text: 'pi<u>n</u>k', raw: 'pink', isCorrect: false },
      { text: 'thi<u>n</u>k', raw: 'think', isCorrect: false },
      { text: 'u<u>n</u>cle', raw: 'uncle', isCorrect: false },
      { text: 'pla<u>n</u>et', raw: 'planet', isCorrect: true }
    ],
    explanation: '<strong>planet</strong> /ˈplænɪt/ có chữ "n" phát âm là /n/. Các từ pink /pɪŋk/, think /θɪŋk/, uncle /ˈʌŋkl/ có chữ "n" đứng trước âm /k/ phát âm là /ŋ/.'
  },
  {
    id: 'en_ck1_exam_3',
    exKey: 'part1_phonetics',
    exTitle: 'Part I: Phát âm (5 câu)',
    isAudioQuiz: true,
    questionText: '3. Choose the word whose underlined part is pronounced differently from the others:',
    options: [
      { text: 'vill<u>a</u>ge', raw: 'village', isCorrect: false },
      { text: 'cott<u>a</u>ge', raw: 'cottage', isCorrect: false },
      { text: 'bagg<u>a</u>ge', raw: 'baggage', isCorrect: false },
      { text: 'p<u>a</u>goda', raw: 'pagoda', isCorrect: true }
    ],
    explanation: '<strong>pagoda</strong> /pəˈɡəʊdə/ có chữ "a" đầu phát âm là /ə/. Các từ village /ˈvɪlɪdʒ/, cottage /ˈkɒtɪdʒ/, baggage /ˈbæɡɪdʒ/ có phần gạch chân phát âm là /ɪ/.'
  },

  // =========================================================================
  // PART II: WORD STRESS (2 CÂU - CÓ LOA PHÁT ÂM)
  // =========================================================================
  {
    id: 'en_ck1_exam_4',
    exKey: 'part2_stress',
    exTitle: 'Part II: Trọng âm (4 câu)',
    isAudioQuiz: true,
    questionText: '4. Choose the word with a different primary stress pattern:',
    options: [
      { text: 'collect', raw: 'collect', isCorrect: true },
      { text: 'orchard', raw: 'orchard', isCorrect: false },
      { text: 'village', raw: 'village', isCorrect: false },
      { text: 'custom', raw: 'custom', isCorrect: false }
    ],
    explanation: '<strong>collect</strong> /kəˈlekt/ có trọng âm rơi vào âm tiết thứ 2 (tương tự <em>prepare</em>). Các từ orchard /ˈɔːtʃəd/, village /ˈvɪlɪdʒ/, custom /ˈkʌstəm/ đều có trọng âm rơi vào âm tiết thứ 1.'
  },
  {
    id: 'en_ck1_exam_5',
    exKey: 'part2_stress',
    exTitle: 'Part II: Trọng âm (4 câu)',
    isAudioQuiz: true,
    questionText: '5. Choose the word with a different primary stress pattern:',
    options: [
      { text: 'recipe', raw: 'recipe', isCorrect: false },
      { text: 'delicious', raw: 'delicious', isCorrect: true },
      { text: 'scenery', raw: 'scenery', isCorrect: false },
      { text: 'festival', raw: 'festival', isCorrect: false }
    ],
    explanation: '<strong>delicious</strong> /dɪˈlɪʃəs/ có trọng âm rơi vào âm tiết thứ 2. Các từ recipe /ˈresəpi/, scenery /ˈsiːnəri/, festival /ˈfestɪvl/ có trọng âm rơi vào âm tiết thứ 1.'
  },

  // =========================================================================
  // PART III: VOCABULARY & GRAMMAR (14 CÂU - PHỦ ĐỦ CÁC CHUYÊN ĐỀ 2 ẢNH)
  // =========================================================================
  {
    id: 'en_ck1_exam_6',
    exKey: 'part3_grammar',
    exTitle: 'Part III: Từ vựng & Ngữ pháp (19 câu)',
    questionText: '6. My younger sister fancies ______ handmade birthday cards at weekends.',
    options: [
      { text: 'making', isCorrect: true },
      { text: 'make', isCorrect: false },
      { text: 'to make', isCorrect: false },
      { text: 'made', isCorrect: false }
    ],
    explanation: 'Động từ chỉ sở thích <strong>fancy + V-ing</strong> (thích làm gì). Đáp án đúng là <em>making</em>.'
  },
  {
    id: 'en_ck1_exam_7',
    exKey: 'part3_grammar',
    exTitle: 'Part III: Từ vựng & Ngữ pháp (19 câu)',
    questionText: '7. Wash and chop the fresh ______ carefully before adding them to the soup pot.',
    options: [
      { text: 'costumes', isCorrect: false },
      { text: 'tools', isCorrect: false },
      { text: 'recipes', isCorrect: false },
      { text: 'ingredients', isCorrect: true }
    ],
    explanation: '<strong>ingredients</strong> (nguyên liệu nấu ăn): Rửa sạch và thái nhỏ các nguyên liệu tươi trước khi cho vào nồi súp.'
  },
  {
    id: 'en_ck1_exam_8',
    exKey: 'part3_grammar',
    exTitle: 'Part III: Từ vựng & Ngữ pháp (19 câu)',
    questionText: '8. Many farmers in the Mekong Delta grow fruit trees in large ______.',
    options: [
      { text: 'canals', isCorrect: false },
      { text: 'ponds', isCorrect: false },
      { text: 'orchards', isCorrect: true },
      { text: 'pastures', isCorrect: false }
    ],
    explanation: '<strong>orchards</strong> (vườn cây ăn quả). Các từ khác: <em>canals</em> (kênh đào), <em>ponds</em> (ao), <em>pastures</em> (đồng cỏ).'
  },
  {
    id: 'en_ck1_exam_9',
    exKey: 'part3_grammar',
    exTitle: 'Part III: Từ vựng & Ngữ pháp (19 câu)',
    questionText: '9. My father drives his tractor ______ than his neighbour does.',
    options: [
      { text: 'carefully', isCorrect: false },
      { text: 'more carefully', isCorrect: true },
      { text: 'more careful', isCorrect: false },
      { text: 'careful', isCorrect: false }
    ],
    explanation: 'Bổ nghĩa cho động từ thường <em>drives</em> ở dạng so sánh hơn dùng trạng từ dài: <strong>more carefully than</strong>.'
  },
  {
    id: 'en_ck1_exam_10',
    exKey: 'part3_grammar',
    exTitle: 'Part III: Từ vựng & Ngữ pháp (19 câu)',
    questionText: '10. Playing chess regularly helps students ______ their attention on a difficult task.',
    options: [
      { text: 'concentrate', isCorrect: true },
      { text: 'connect', isCorrect: false },
      { text: 'compete', isCorrect: false },
      { text: 'complain', isCorrect: false }
    ],
    explanation: 'Cụm từ cố định: <strong>concentrate (one’s attention) on sth</strong> = tập trung sự chú ý vào việc gì.'
  },
  {
    id: 'en_ck1_exam_11',
    exKey: 'part3_grammar',
    exTitle: 'Part III: Từ vựng & Ngữ pháp (19 câu)',
    questionText: '11. You should manage your study time well; ______, you may miss the final deadline.',
    options: [
      { text: 'therefore', isCorrect: false },
      { text: 'moreover', isCorrect: false },
      { text: 'however', isCorrect: false },
      { text: 'otherwise', isCorrect: true }
    ],
    explanation: '<strong>otherwise</strong> (nếu không thì) diễn tả hậu quả có thể xảy ra nếu không làm theo vế trước: Bạn nên quản lí thời gian học tốt; nếu không thì có thể trễ hạn.'
  },
  {
    id: 'en_ck1_exam_12',
    exKey: 'part3_grammar',
    exTitle: 'Part III: Từ vựng & Ngữ pháp (19 câu)',
    questionText: '12. ______ bamboo do the local builders need to repair the communal roof?',
    options: [
      { text: 'How many', isCorrect: false },
      { text: 'How often', isCorrect: false },
      { text: 'How much', isCorrect: true },
      { text: 'How long', isCorrect: false }
    ],
    explanation: '<strong>bamboo</strong> khi dùng với nghĩa vật liệu làm mái nhà là danh từ không đếm được, do đó phải hỏi số lượng bằng <strong>How much</strong>.'
  },
  {
    id: 'en_ck1_exam_13',
    exKey: 'part3_grammar',
    exTitle: 'Part III: Từ vựng & Ngữ pháp (19 câu)',
    questionText: '13. The traditional stilt house stands firmly on strong wooden ______.',
    options: [
      { text: 'roofs', isCorrect: false },
      { text: 'posts', isCorrect: true },
      { text: 'stairs', isCorrect: false },
      { text: 'walls', isCorrect: false }
    ],
    explanation: '<strong>wooden posts</strong> = những cây cột gỗ chắc chắn đỡ lấy ngôi nhà sàn.'
  },
  {
    id: 'en_ck1_exam_14',
    exKey: 'part3_grammar',
    exTitle: 'Part III: Từ vựng & Ngữ pháp (19 câu)',
    questionText: '14. In our family, we usually have ______ dinner together around seven o’clock during Tet.',
    options: [
      { text: 'Ø (no article)', isCorrect: true },
      { text: 'a', isCorrect: false },
      { text: 'an', isCorrect: false },
      { text: 'the', isCorrect: false }
    ],
    explanation: 'Trước tên các bữa ăn hàng ngày nói chung (<em>have breakfast / lunch / dinner</em>) ta dùng <strong>mạo từ rỗng Ø</strong>.'
  },
  {
    id: 'en_ck1_exam_15',
    exKey: 'part3_grammar',
    exTitle: 'Part III: Từ vựng & Ngữ pháp (19 câu)',
    questionText: '15. Preparing and sharing a traditional meal can greatly strengthen family ______.',
    options: [
      { text: 'habits', isCorrect: false },
      { text: 'manners', isCorrect: false },
      { text: 'bonds', isCorrect: true },
      { text: 'rituals', isCorrect: false }
    ],
    explanation: 'Cụm từ chuẩn Unit 5: <strong>strengthen family bonds</strong> = thắt chặt tình cảm gắn bó gia đình.'
  },
  {
    id: 'en_ck1_exam_16',
    exKey: 'part3_grammar',
    exTitle: 'Part III: Từ vựng & Ngữ pháp (19 câu)',
    questionText: '16. Hoa is really interested ______ hanging out with her classmates after school.',
    options: [
      { text: 'in', isCorrect: true },
      { text: 'on', isCorrect: false },
      { text: 'at', isCorrect: false },
      { text: 'for', isCorrect: false }
    ],
    explanation: 'Cấu trúc đồng nghĩa với <em>enjoy + V-ing</em>: <strong>be interested in + V-ing</strong> (thích thú làm gì).'
  },
  {
    id: 'en_ck1_exam_17',
    exKey: 'part3_grammar',
    exTitle: 'Part III: Từ vựng & Ngữ pháp (19 câu)',
    questionText: '17. Minh was exhausted after football training, ______ he still helped his mother with the dishes.',
    options: [
      { text: 'but', isCorrect: true },
      { text: 'although', isCorrect: false },
      { text: 'however', isCorrect: false },
      { text: 'otherwise', isCorrect: false }
    ],
    explanation: 'Nối hai mệnh đề tương phản đứng ngay sau dấu phẩy (khác với <em>; however,</em> có dấu chấm phẩy) dùng liên từ kết hợp <strong>but</strong>.'
  },
  {
    id: 'en_ck1_exam_18',
    exKey: 'part3_grammar',
    exTitle: 'Part III: Từ vựng & Ngữ pháp (19 câu)',
    questionText: '18. According to Vietnamese table manners, you ______ hand rice bowls with both hands to elders.',
    options: [
      { text: 'should', isCorrect: true },
      { text: 'shouldn’t', isCorrect: false },
      { text: 'mustn’t', isCorrect: false },
      { text: 'aren’t', isCorrect: false }
    ],
    explanation: 'Khuyên nhủ hành động lịch sự nên làm (<em>It’s a good idea to...</em>): dùng động từ khuyết thiếu <strong>should + V nguyên thể</strong>.'
  },
  {
    id: 'en_ck1_exam_19',
    exKey: 'part3_grammar',
    exTitle: 'Part III: Từ vựng & Ngữ pháp (19 câu)',
    questionText: '19. On sunny afternoons, the village boy usually goes ______ buffaloes with his friends on the pasture.',
    options: [
      { text: 'herding', isCorrect: true },
      { text: 'herd', isCorrect: false },
      { text: 'to herd', isCorrect: false },
      { text: 'herded', isCorrect: false }
    ],
    explanation: 'Cụm hoạt động nông thôn Unit 2: <strong>go herding buffaloes</strong> (đi chăn trâu) theo mẫu <em>go + V-ing</em>.'
  },

  // =========================================================================
  // PART IV: EVERYDAY COMMUNICATION (1 CÂU)
  // =========================================================================
  {
    id: 'en_ck1_exam_20',
    exKey: 'part4_comm',
    exTitle: 'Part IV: Giao tiếp (2 câu)',
    questionText: '20. An: “Would you like to join our bike ride around West Lake this Sunday?” – Mai: “______”',
    options: [
      { text: 'Not at all.', isCorrect: false },
      { text: 'Never mind.', isCorrect: false },
      { text: 'That’s a pity.', isCorrect: false },
      { text: 'Yes, I’d love to.', isCorrect: true }
    ],
    explanation: 'Khi đáp lại lời mời lịch sự <em>“Would you like to...?”</em>, câu trả lời nhận lời tự nhiên và chuẩn xác nhất là <strong>“Yes, I’d love to.”</strong>'
  },

  // =========================================================================
  // PART V: SENTENCE REWRITING (6 CÂU - PHỦ ĐỦ CẢ 2 ẢNH)
  // =========================================================================
  {
    id: 'en_ck1_exam_21',
    exKey: 'part5_rewrite',
    exTitle: 'Part V: Viết lại câu & Đồng nghĩa (8 câu)',
    questionText: '21. Rewrite the sentence using the given word:<br><em>“I enjoy hanging out with my friends on Saturday evenings.”</em> <strong>(interested)</strong>',
    options: [
      { text: 'I am interested in hanging out with my friends on Saturday evenings.', isCorrect: true },
      { text: 'I am interested on hanging out with my friends on Saturday evenings.', isCorrect: false },
      { text: 'I am interested in hang out with my friends on Saturday evenings.', isCorrect: false },
      { text: 'I interested in hanging out with my friends on Saturday evenings.', isCorrect: false }
    ],
    explanation: 'Chuyển từ <em>enjoy + V-ing</em> sang <strong>be interested in + V-ing</strong>: <em>I am interested in hanging out with my friends on Saturday evenings.</em>'
  },
  {
    id: 'en_ck1_exam_22',
    exKey: 'part5_rewrite',
    exTitle: 'Part V: Viết lại câu & Đồng nghĩa (8 câu)',
    questionText: '22. Rewrite the sentence using the given word:<br><em>“Although Ann is very tired, she helps her mother with the housework.”</em> <strong>(but)</strong>',
    options: [
      { text: 'Ann is very tired, but she helps her mother with the housework.', isCorrect: true },
      { text: 'Although Ann is very tired, but she helps her mother with the housework.', isCorrect: false },
      { text: 'Ann is very tired; but, she helps her mother with the housework.', isCorrect: false },
      { text: 'Ann is very tired, but helping her mother with the housework.', isCorrect: false }
    ],
    explanation: 'Khi chuyển câu có <em>Although</em> sang dùng liên từ kết hợp <strong>but</strong>, phải bỏ <em>Although</em> đi: <em>Ann is very tired, but she helps her mother with the housework.</em>'
  },
  {
    id: 'en_ck1_exam_23',
    exKey: 'part5_rewrite',
    exTitle: 'Part V: Viết lại câu & Đồng nghĩa (8 câu)',
    questionText: '23. Rewrite the sentence using the given word:<br><em>“It’s a good idea to hand bowls with both hands.”</em> <strong>(should)</strong>',
    options: [
      { text: 'We should hand bowls with both hands.', isCorrect: true },
      { text: 'We should to hand bowls with both hands.', isCorrect: false },
      { text: 'We should handing bowls with both hands.', isCorrect: false },
      { text: 'We shouldn’t hand bowls with both hands.', isCorrect: false }
    ],
    explanation: 'Cụm lời khuyên <em>It’s a good idea to + V</em> tương đương với <strong>We / You should + V (nguyên thể)</strong>: <em>We should hand bowls with both hands.</em>'
  },
  {
    id: 'en_ck1_exam_24',
    exKey: 'part5_rewrite',
    exTitle: 'Part V: Viết lại câu & Đồng nghĩa (8 câu)',
    questionText: '24. Rewrite the sentence using the given word:<br><em>“The young farmer works faster than the old one.”</em> <strong>(slowly)</strong>',
    options: [
      { text: 'The old farmer works more slowly than the young one.', isCorrect: true },
      { text: 'The old farmer works slower than the young one.', isCorrect: false },
      { text: 'The young farmer works more slowly than the old one.', isCorrect: false },
      { text: 'The old farmer works more slow than the young one.', isCorrect: false }
    ],
    explanation: 'Đổi ngược chủ ngữ với trạng từ trái nghĩa ở dạng so sánh hơn của trạng từ dài (<em>slowly</em>): <strong>The old farmer works more slowly than the young one.</strong>'
  },
  {
    id: 'en_ck1_exam_25',
    exKey: 'part5_rewrite',
    exTitle: 'Part V: Viết lại câu & Đồng nghĩa (8 câu)',
    questionText: '25. Rewrite the sentence using the given word:<br><em>“Nam does DIY projects less patiently than Lan.”</em> <strong>(more)</strong>',
    options: [
      { text: 'Lan does DIY projects more patiently than Nam.', isCorrect: true },
      { text: 'Lan does DIY projects more patient than Nam.', isCorrect: false },
      { text: 'Nam does DIY projects more patiently than Lan.', isCorrect: false },
      { text: 'Lan is doing DIY projects more patiently than Nam.', isCorrect: false }
    ],
    explanation: 'Chuyển so sánh kém (<em>less patiently than</em>) thành so sánh hơn khi đảo vị trí hai chủ thể: <strong>Lan does DIY projects more patiently than Nam.</strong>'
  },
  {
    id: 'en_ck1_exam_26',
    exKey: 'part5_rewrite',
    exTitle: 'Part V: Viết lại câu & Đồng nghĩa (8 câu)',
    questionText: '26. Rewrite the sentence using the given word:<br><em>“If you don’t practise regularly, you won’t improve your chess skills.”</em> <strong>(otherwise)</strong>',
    options: [
      { text: 'Practise regularly; otherwise, you won’t improve your chess skills.', isCorrect: true },
      { text: 'If you practise regularly; otherwise, you won’t improve your chess skills.', isCorrect: false },
      { text: 'Practising regularly; otherwise, you won’t improve your chess skills.', isCorrect: false },
      { text: 'You don’t practise regularly, otherwise you won’t improve your chess skills.', isCorrect: false }
    ],
    explanation: 'Chuyển mệnh đề điều kiện phủ định <em>If you don’t V...</em> sang câu mệnh lệnh (hoặc <em>You should V</em>) kết hợp <strong>; otherwise,</strong>: <em>Practise regularly; otherwise, you won’t improve your chess skills.</em>'
  },

  // =========================================================================
  // PART VI: SENTENCE BUILDING FROM PROMPTS (7 CÂU - PHỦ ĐỦ CẢ 2 ẢNH)
  // =========================================================================
  {
    id: 'en_ck1_exam_27',
    exKey: 'part6_prompts',
    exTitle: 'Part VI: Viết câu từ gợi ý (9 câu)',
    questionText: '27. Write a complete sentence from the given cues:<br><em>“Many / family / my village / earn / their living / by / grow / fruit trees.”</em>',
    options: [
      { text: 'Many families in my village earn their living by growing fruit trees.', isCorrect: true },
      { text: 'Many family in my village earn their living by growing fruit trees.', isCorrect: false },
      { text: 'Many families in my village earns their living by grow fruit trees.', isCorrect: false },
      { text: 'Many families on my village earn their living by growing fruit trees.', isCorrect: false }
    ],
    explanation: 'Sau <em>Many</em> danh từ chia số nhiều (<em>families</em>), cụm cố định <em>in my village</em>, <em>earn their living</em>, và sau giới từ <em>by</em> dùng V-ing (<em>growing</em>).'
  },
  {
    id: 'en_ck1_exam_28',
    exKey: 'part6_prompts',
    exTitle: 'Part VI: Viết câu từ gợi ý (9 câu)',
    questionText: '28. Write a complete sentence from the given cues:<br><em>“In / many / stilt house / family member / gather / around / an open fire.”</em>',
    options: [
      { text: 'In many stilt houses, family members gather around an open fire.', isCorrect: true },
      { text: 'In many stilt house, family member gather around an open fire.', isCorrect: false },
      { text: 'In many stilt houses, family members gathers around an open fire.', isCorrect: false },
      { text: 'In many stilt houses, family member gathering around open fire.', isCorrect: false }
    ],
    explanation: 'Sau <em>many</em> dùng danh từ số nhiều <em>stilt houses</em>; chủ ngữ số nhiều <em>family members</em> chia động từ nguyên thể hiện tại đơn <em>gather</em>.'
  },
  {
    id: 'en_ck1_exam_29',
    exKey: 'part6_prompts',
    exTitle: 'Part VI: Viết câu từ gợi ý (9 câu)',
    questionText: '29. Write a complete sentence from the given cues:<br><em>“Last Sunday / villagers / gather / by / riverside / watch / boat race.”</em>',
    options: [
      { text: 'Last Sunday, the villagers gathered by the riverside to watch the boat race.', isCorrect: true },
      { text: 'Last Sunday, villagers gather by riverside watch boat race.', isCorrect: false },
      { text: 'Last Sunday, the villagers gathered by the riverside watch a boat race.', isCorrect: false },
      { text: 'Last Sunday, the villagers were gather by the riverside watching boat race.', isCorrect: false }
    ],
    explanation: 'Dấu hiệu quá khứ đơn <em>Last Sunday</em> chia động từ <em>gathered</em>, có mạo từ xác định <em>the villagers / the riverside / the boat race</em> và động từ chỉ mục đích <em>to watch</em>.'
  },
  {
    id: 'en_ck1_exam_30',
    exKey: 'part6_prompts',
    exTitle: 'Part VI: Viết câu từ gợi ý (9 câu)',
    questionText: '30. Write a complete sentence from the given cues:<br><em>“He / usually / go / herd / buffaloes / with / other boys / in / village.”</em>',
    options: [
      { text: 'He usually goes herding buffaloes with other boys in the village.', isCorrect: true },
      { text: 'He usually go herding buffaloes with other boys in the village.', isCorrect: false },
      { text: 'He usually goes to herding buffaloes with other boy in village.', isCorrect: false },
      { text: 'He usually goes herd buffaloes with other boys in the village.', isCorrect: false }
    ],
    explanation: 'Hiện tại đơn chủ ngữ ngôi 3 số ít <em>He</em> chia <strong>goes</strong>, kết hợp cụm <strong>go herding buffaloes</strong> và cụm trạng ngữ <em>with other boys in the village</em>.'
  },
  {
    id: 'en_ck1_exam_31',
    exKey: 'part6_prompts',
    exTitle: 'Part VI: Viết câu từ gợi ý (9 câu)',
    questionText: '31. Write a complete sentence from the given cues:<br><em>“Mai / usually / listen / K-pop music / in / her free time.”</em>',
    options: [
      { text: 'Mai usually listens to K-pop music in her free time.', isCorrect: true },
      { text: 'Mai usually listen K-pop music in her free time.', isCorrect: false },
      { text: 'Mai usually listens K-pop music in her free time.', isCorrect: false },
      { text: 'Mai usually listening to K-pop music at her free time.', isCorrect: false }
    ],
    explanation: 'Chủ ngữ số ít <em>Mai</em> chia <strong>listens</strong>, động từ <em>listen</em> bắt buộc đi kèm giới từ <strong>to</strong> (<em>listens to K-pop music</em>) và cụm <em>in her free time</em>.'
  },
  {
    id: 'en_ck1_exam_32',
    exKey: 'part6_prompts',
    exTitle: 'Part VI: Viết câu từ gợi ý (9 câu)',
    questionText: '32. Write a complete sentence from the given cues:<br><em>“Why / people / the Central Highlands / organise / the Elephant Racing Festival?”</em>',
    options: [
      { text: 'Why do people in the Central Highlands organise the Elephant Racing Festival?', isCorrect: true },
      { text: 'Why does people in the Central Highlands organise the Elephant Racing Festival?', isCorrect: false },
      { text: 'Why people in the Central Highlands organise the Elephant Racing Festival?', isCorrect: false },
      { text: 'Why are people in the Central Highlands organise the Elephant Racing Festival?', isCorrect: false }
    ],
    explanation: 'Câu hỏi thì hiện tại đơn với chủ ngữ số nhiều <em>people</em> phải mượn trợ động từ <strong>do</strong> và bổ sung giới từ địa điểm <strong>in</strong>: <em>Why do people in the Central Highlands organise the Elephant Racing Festival?</em>'
  },
  {
    id: 'en_ck1_exam_33',
    exKey: 'part6_prompts',
    exTitle: 'Part VI: Viết câu từ gợi ý (9 câu)',
    questionText: '33. Write a complete sentence from the given cues:<br><em>“I / think / there / some similarities / a custom / and / a tradition.”</em>',
    options: [
      { text: 'I think there are some similarities between a custom and a tradition.', isCorrect: true },
      { text: 'I think there is some similarities between a custom and a tradition.', isCorrect: false },
      { text: 'I think there are some similarities among a custom and a tradition.', isCorrect: false },
      { text: 'I think there are some similarity between a custom and a tradition.', isCorrect: false }
    ],
    explanation: 'Danh từ số nhiều <em>some similarities</em> (sự giống nhau) đi với <strong>there are</strong> và cấu trúc so sánh hai đối tượng <strong>between A and B</strong>.'
  }
];

// =========================================================================
// BỔ SUNG ĐỀ THI HỌC KÌ 1 TIẾNG ANH 8 - THCS NGHĨA TÂN (2025 - 2026) - 40 CÂU
// (Questions 1–40 trong PDF -> Câu 34–73 trong bộ đề tổng hợp)
// =========================================================================
(function appendNghiaTanHK1Test() {
  const LISTEN_U4_SPEECH =
    'Tom: Hi, I am Tom. You look new here. ' +
    'Lai: I am. I am Lai from Ha Giang. ' +
    'Tom: Oh, I have heard about beautiful Ha Giang. Do you live in the mountains? ' +
    'Lai: Yes, I do. I am from the Tay ethnic group. We are the second largest ethnic group in Viet Nam, only after the Kinh. ' +
    'Tom: Oh, I once saw a bamboo house on high posts in a travel brochure. Do you live in a home like that? ' +
    'Lai: Yes, we call it a stilt house. Our house overlooks terraced fields. ' +
    'Tom: Awesome. What is life in your village like? ' +
    'Lai: It is peaceful. There are 16 houses in my village. We live very close to nature. ' +
    'Tom: I love it. Can you tell me something about your culture? ' +
    'Lai: Certainly. We have our own culture. You can see it in our folk dances, musical instruments like the dan tinh, and our special five-colour sticky rice. ' +
    'Tom: It sounds interesting. I hope to visit Ha Giang one day.';

  const EXAM_LISTEN_U4_CONTEXT = `
    <div class="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2.5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="text-[11px] font-bold uppercase tracking-wider text-indigo-700">Listening — Unit 4: Getting Started (Tom &amp; Lai)</span>
        <div class="flex items-center gap-1.5">
          <button type="button" onclick="speakWord('${LISTEN_U4_SPEECH}')" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold transition cursor-pointer">
            <i data-lucide="volume-2" class="w-3.5 h-3.5"></i> Nghe hội thoại (Audio)
          </button>
          <button type="button" onclick="window.speechSynthesis && window.speechSynthesis.cancel()" class="px-2.5 py-1 rounded-lg border border-indigo-200 bg-white hover:bg-indigo-50 text-indigo-700 text-[11px] font-bold transition cursor-pointer">
            Dừng
          </button>
        </div>
      </div>
      <details class="rounded-xl bg-white/90 border border-indigo-100 p-3">
        <summary class="cursor-pointer font-bold text-indigo-700 text-xs">Xem/Ẩn nội dung bài nghe (Transcript)</summary>
        <div class="mt-2 space-y-1 text-xs text-slate-700 leading-relaxed">
          <p><strong>Tom:</strong> Hi, I’m Tom. You look new here.</p>
          <p><strong>Lai:</strong> I am. I’m Lai from Ha Giang.</p>
          <p><strong>Tom:</strong> Oh, I’ve heard about beautiful Ha Giang. Do you live in the mountains?</p>
          <p><strong>Lai:</strong> Yes, I do. I’m from the Tay ethnic group. We are the second largest ethnic group in Viet Nam, only after the Kinh.</p>
          <p><strong>Tom:</strong> Oh ... I once saw a bamboo house on high posts in a travel brochure. Do you live in a home like that?</p>
          <p><strong>Lai:</strong> Yes, we call it a “stilt house”. Our house overlooks terraced fields.</p>
          <p><strong>Tom:</strong> Awesome. What is life in your village like?</p>
          <p><strong>Lai:</strong> It’s peaceful. There are 16 houses in my village. We live very close to nature.</p>
          <p><strong>Tom:</strong> I love it. Can you tell me something about your culture?</p>
          <p><strong>Lai:</strong> Certainly. We have our own culture. You can see it in our folk dances, musical instruments like the dan tinh, and our special five-colour sticky rice.</p>
          <p><strong>Tom:</strong> It sounds interesting. I hope to visit Ha Giang one day.</p>
        </div>
      </details>
    </div>
  `;

  const EXAM_FILM_CLUB_CONTEXT = `
    <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-1.5">
      <div class="text-center font-extrabold uppercase tracking-wide text-indigo-700 pb-1 border-b border-slate-200">FILM CLUB ANNOUNCEMENT</div>
      <p>Dear Film Lovers,</p>
      <p>We are excited to invite you <strong>(19)</strong> __________ our Film Club Meeting this week! Join us for a fun and engaging <strong>(20)</strong> __________ about classic and modern films.</p>
      <p><strong>Date:</strong> Friday, March 8, 2024<br><strong>Time:</strong> 6:00 PM<br><strong>Location:</strong> Room 203, Community Center<br><strong>Movie of the Week:</strong> Sherlock Holmes (2009)</p>
      <p>Come and share your thoughts on the movie, meet fellow film enthusiasts, and enjoy <strong>(21)</strong> __________ great time together! New members are always welcomed.</p>
      <p>For more details, contact us at filmclub@email.com.<br>See you there!</p>
    </div>
  `;

  const EXAM_COUNTRYSIDE_ORDER_CONTEXT = `
    <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2">
      <p>The countryside offers a peaceful and harmonious lifestyle, far from the hustle and bustle of city life. ________</p>
      <div class="pl-3 border-l-2 border-indigo-300 space-y-1 text-slate-700">
        <p><strong>a.</strong> In addition, the community is close-knit, with neighbors always ready to help each other, creating a strong sense of belonging.</p>
        <p><strong>b.</strong> People here live simply, growing their own food and enjoying fresh air, which helps them stay healthy.</p>
        <p><strong>c.</strong> Last but not least, life in the countryside is slower, allowing more time for relaxation and family.</p>
      </div>
    </div>
  `;

  const EXAM_COUNTRYSIDE_ORDERED_CONTEXT = `
    <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2">
      <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Đoạn văn của câu trên (thứ tự b - a - c)</div>
      <p>The countryside offers a peaceful and harmonious lifestyle, far from the hustle and bustle of city life.</p>
      <div class="pl-3 border-l-2 border-indigo-300 space-y-1 text-slate-700">
        <p><strong>b.</strong> People here live simply, growing their own food and enjoying fresh air, which helps them stay healthy.</p>
        <p><strong>a.</strong> In addition, the community is close-knit, with neighbors always ready to help each other, creating a strong sense of belonging.</p>
        <p><strong>c.</strong> Last but not least, life in the countryside is slower, allowing more time for relaxation and family.</p>
      </div>
      <p class="font-semibold text-indigo-700">→ [Câu kết thúc?]</p>
    </div>
  `;

  const EXAM_INDIA_VILLAGES_CONTEXT = `
    <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2">
      <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Cloze Passage (Questions 24–26)</div>
      <p>More than 60% of Indian population live in villages. The life there is not a walk in the park, for farming is an extremely difficult job. Farmers usually <strong>(24)</strong> ________ their day very early in the morning and work throughout the day. Some people do not have farming machines like <strong>(25)</strong> ________ or combine harvesters, so they have to rely on manual labour. The work is even harder because agriculture depends largely on weather. They are hardworking; <strong>(26)</strong> ________, about 20% of them are still living in poverty. Recently, the Indian farmers have made use of new technology in their work. The result is really good.</p>
    </div>
  `;

  const EXAM_TEEN_PRESSURE_CONTEXT = `
    <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2">
      <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Reading Passage (Teenagers &amp; Pressure)</div>
      <p>Teenagers often face a lot of pressure from different causes in their lives. Many teenagers try hard to meet their parents’ expectations in their studies. They feel like they must get good grades to make their parents proud. At the same time, they have pressure from exams, which makes them stressed out and unable to relax. Teenagers also face pressure from their friends, like trying to fit in or behave in certain ways. These challenges make it difficult for them to <strong>concentrate</strong> on their studies or personal growth.</p>
      <p>To solve these problems, families and schools should work together to support teenagers. Parents should give their children some freedom to make their own choices. This helps them feel trusted and reduces stress. Teachers and parents can also discuss with teenagers to understand their feelings and worries. Open communication makes it easier for teenagers to share their problems.</p>
      <p>Teenagers need to learn how to deal with pressure by managing their time and setting realistic goals. Relaxation techniques, like listening to music, reading books, or exercising, can also help them feel better. With support from their families, schools, and friends, teenagers can learn how to balance their lives more. It is important to remember that pressure is normal, but teenagers should not face it alone.</p>
    </div>
  `;

  const EXAM_VOTIVE_PAPER_CONTEXT = `
    <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2">
      <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Gap-fill Reading (Vietnamese Votive Paper Ritual)</div>
      <p>Many travellers to Viet Nam wonder: <em>“Why do Vietnamese people burn coloured paper?”</em> These papers are known as votive papers. They can take the form of houses, clothes, fake money, cars, motorbikes, and other items made of paper. <strong>(37)</strong> ______.</p>
      <p>This practice originates from the belief that death is not the end of a person’s life. People burn votive paper as offerings for the dead to use in the afterlife. <strong>(38)</strong> ______. Votive paper symbolises the link between life and death.</p>
      <p>The burning ritual takes place regularly on specific occasions such as festivals, new and full moon days, the anniversaries of ancestors’ deaths or during the Lunar New Year. After burning the papers, people sprinkle a little wine onto the ashes <strong>(39)</strong> _____.</p>
      <p>People also burn votive paper when they wish for better exam results, higher business revenues, recovery from illness, or <strong>(40)</strong> ______.</p>
    </div>
  `;

  const extraQuestions = [
    // --- Listening (PDF Q1–Q8 -> Câu 34–41) ---
    {
      id: 'en_ck1_exam_34',
      exKey: 'part7_listening',
      exTitle: 'Part VII: Nghe hiểu Unit 4 (8 câu)',
      questionText: '34. (Listening Q1) Lai lives in the ______ area.',
      readingContext: EXAM_LISTEN_U4_CONTEXT,
      options: [
        { text: 'rural', isCorrect: false },
        { text: 'urban', isCorrect: false },
        { text: 'mountainous', isCorrect: true },
        { text: 'suburbs', isCorrect: false }
      ],
      explanation: 'Trong bài nghe, Tom hỏi <em>“Do you live in the mountains?”</em> và Lai đáp <em>“Yes, I do.”</em> nên khu vực Lai sống là <strong>mountainous</strong> (miền núi).'
    },
    {
      id: 'en_ck1_exam_35',
      exKey: 'part7_listening',
      exTitle: 'Part VII: Nghe hiểu Unit 4 (8 câu)',
      questionText: '35. (Listening Q2) The Tay is the ______ ethnic group in Vietnam.',
      readingContext: EXAM_LISTEN_U4_CONTEXT,
      options: [
        { text: 'largest', isCorrect: false },
        { text: 'second largest', isCorrect: true },
        { text: 'farthest', isCorrect: false },
        { text: 'Kinh’s only', isCorrect: false }
      ],
      explanation: 'Lai giới thiệu: <em>“We are the second largest ethnic group in Viet Nam, only after the Kinh.”</em> → Đáp án là <strong>second largest</strong>.'
    },
    {
      id: 'en_ck1_exam_36',
      exKey: 'part7_listening',
      exTitle: 'Part VII: Nghe hiểu Unit 4 (8 câu)',
      questionText: '36. (Listening Q3) Tom _____ saw a stilt house.',
      readingContext: EXAM_LISTEN_U4_CONTEXT,
      options: [
        { text: 'never', isCorrect: false },
        { text: 'regularly', isCorrect: false },
        { text: 'once', isCorrect: true },
        { text: 'sometimes', isCorrect: false }
      ],
      explanation: 'Tom nói: <em>“I once saw a bamboo house on high posts in a travel brochure.”</em> (một lần thấy nhà sàn trong tờ quảng cáo du lịch).'
    },
    {
      id: 'en_ck1_exam_37',
      exKey: 'part7_listening',
      exTitle: 'Part VII: Nghe hiểu Unit 4 (8 câu)',
      questionText: '37. (Listening Q4) From Lai’s house, he can see ______.',
      readingContext: EXAM_LISTEN_U4_CONTEXT,
      options: [
        { text: 'fields', isCorrect: true },
        { text: 'a church', isCorrect: false },
        { text: 'travel brochures', isCorrect: false },
        { text: 'posts', isCorrect: false }
      ],
      explanation: 'Lai nói: <em>“Our house overlooks terraced fields.”</em> (Nhà của chúng mình nhìn ra những thửa ruộng bậc thang) → <strong>fields</strong>.'
    },
    {
      id: 'en_ck1_exam_38',
      exKey: 'part7_listening',
      exTitle: 'Part VII: Nghe hiểu Unit 4 (8 câu)',
      questionText: '38. (Listening Q5) How many houses are there in Lai’s village?',
      readingContext: EXAM_LISTEN_U4_CONTEXT,
      options: [
        { text: '6', isCorrect: false },
        { text: '60', isCorrect: false },
        { text: '16', isCorrect: true },
        { text: '65', isCorrect: false }
      ],
      explanation: 'Lai cho biết: <em>“There are 16 houses in my village.”</em> → <strong>16</strong>.'
    },
    {
      id: 'en_ck1_exam_39',
      exKey: 'part7_listening',
      exTitle: 'Part VII: Nghe hiểu Unit 4 (8 câu)',
      questionText: '39. (Listening Q6) The villagers live close to _____.',
      readingContext: EXAM_LISTEN_U4_CONTEXT,
      options: [
        { text: 'the harbor', isCorrect: false },
        { text: 'nature', isCorrect: true },
        { text: 'neighbours', isCorrect: false },
        { text: 'natural', isCorrect: false }
      ],
      explanation: 'Lai nói: <em>“We live very close to nature.”</em> (Chúng mình sống rất gần gũi với thiên nhiên).'
    },
    {
      id: 'en_ck1_exam_40',
      exKey: 'part7_listening',
      exTitle: 'Part VII: Nghe hiểu Unit 4 (8 câu)',
      questionText: '40. (Listening Q7) Lai mentions _____.',
      readingContext: EXAM_LISTEN_U4_CONTEXT,
      options: [
        { text: 'five-color sticky rice', isCorrect: true },
        { text: 'five-colored sticky rice', isCorrect: false },
        { text: 'five-colors sticky rice', isCorrect: false },
        { text: 'folk dance', isCorrect: false }
      ],
      explanation: 'Trong bài nghe, Lai nhắc đến <em>“our special five-colour sticky rice”</em> (cách viết Anh-Mỹ là <strong>five-color sticky rice</strong>) và <em>folk dances</em> (số nhiều).'
    },
    {
      id: 'en_ck1_exam_41',
      exKey: 'part7_listening',
      exTitle: 'Part VII: Nghe hiểu Unit 4 (8 câu)',
      questionText: '41. (Listening Q8) Tom ______ visiting Ha Giang.',
      readingContext: EXAM_LISTEN_U4_CONTEXT,
      options: [
        { text: 'looks forward to', isCorrect: true },
        { text: 'is afraid of', isCorrect: false },
        { text: 'doesn’t want', isCorrect: false },
        { text: 'tried', isCorrect: false }
      ],
      explanation: 'Cuối đoạn hội thoại Tom nói: <em>“I hope to visit Ha Giang one day.”</em> (mong muốn/háo hức được thăm Hà Giang) = <strong>looks forward to</strong>.'
    },

    // --- Word Stress (PDF Q9–Q10 -> Câu 42–43) ---
    {
      id: 'en_ck1_exam_42',
      exKey: 'part2_stress',
      exTitle: 'Part II: Trọng âm (4 câu)',
      isAudioQuiz: true,
      questionText: '42. (Test Q9) Choose the word that differs from the other three in the position of the main stress:',
      options: [
        { text: 'admire', raw: 'admire', isCorrect: false },
        { text: 'gather', raw: 'gather', isCorrect: true },
        { text: 'return', raw: 'return', isCorrect: false },
        { text: 'perform', raw: 'perform', isCorrect: false }
      ],
      explanation: '<strong>gather</strong> /ˈɡæðər/ có trọng âm rơi vào âm tiết thứ 1. Các từ admire /ədˈmaɪər/, return /rɪˈtɜːrn/, perform /pərˈfɔːrm/ đều có trọng âm rơi vào âm tiết thứ 2.'
    },
    {
      id: 'en_ck1_exam_43',
      exKey: 'part2_stress',
      exTitle: 'Part II: Trọng âm (4 câu)',
      isAudioQuiz: true,
      questionText: '43. (Test Q10) Choose the word that differs from the other three in the position of the main stress:',
      options: [
        { text: 'maintain', raw: 'maintain', isCorrect: false },
        { text: 'strengthen', raw: 'strengthen', isCorrect: true },
        { text: 'connect', raw: 'connect', isCorrect: false },
        { text: 'release', raw: 'release', isCorrect: false }
      ],
      explanation: '<strong>strengthen</strong> /ˈstreŋθn/ có trọng âm rơi vào âm tiết thứ 1. Các từ maintain /meɪnˈteɪn/, connect /kəˈnekt/, release /rɪˈliːs/ đều có trọng âm rơi vào âm tiết thứ 2.'
    },

    // --- Pronunciation (PDF Q11–Q12 -> Câu 44–45) ---
    {
      id: 'en_ck1_exam_44',
      exKey: 'part1_phonetics',
      exTitle: 'Part I: Phát âm (5 câu)',
      isAudioQuiz: true,
      questionText: '44. (Test Q11) Choose the word whose underlined part differs from the other three in pronunciation:',
      options: [
        { text: '<u>c</u>ulture', raw: 'culture', isCorrect: false },
        { text: '<u>c</u>ommunity', raw: 'community', isCorrect: false },
        { text: '<u>c</u>ircle', raw: 'circle', isCorrect: true },
        { text: '<u>c</u>ustom', raw: 'custom', isCorrect: false }
      ],
      explanation: '<strong>circle</strong> /ˈsɜːkl/ có chữ "c" đầu phát âm là /s/. Các từ culture /ˈkʌltʃər/, community /kəˈmjuːnəti/, custom /ˈkʌstəm/ có chữ "c" phát âm là /k/.'
    },
    {
      id: 'en_ck1_exam_45',
      exKey: 'part1_phonetics',
      exTitle: 'Part I: Phát âm (5 câu)',
      isAudioQuiz: true,
      questionText: '45. (Test Q12) Choose the word whose underlined part differs from the other three in pronunciation:',
      options: [
        { text: 'bri<u>ng</u>', raw: 'bring', isCorrect: false },
        { text: 'si<u>ng</u>', raw: 'sing', isCorrect: false },
        { text: 'so<u>ng</u>', raw: 'song', isCorrect: false },
        { text: 'lo<u>ng</u>evity', raw: 'longevity', isCorrect: true }
      ],
      explanation: '<strong>longevity</strong> /lɒnˈdʒevəti/ có cụm "ng" phát âm là /ndʒ/. Các từ bring /brɪŋ/, sing /sɪŋ/, song /sɒŋ/ có cụm "ng" phát âm là /ŋ/.'
    },

    // --- Vocabulary & Grammar + Communication (PDF Q13–Q18 -> Câu 46–51) ---
    {
      id: 'en_ck1_exam_46',
      exKey: 'part3_grammar',
      exTitle: 'Part III: Từ vựng & Ngữ pháp (19 câu)',
      questionText: '46. (Test Q13) ________, you have to take off your shoes before you enter a Japanese home.',
      options: [
        { text: 'Traditionally', isCorrect: true },
        { text: 'Occasionally', isCorrect: false },
        { text: 'Conventionally', isCorrect: false },
        { text: 'Typically', isCorrect: false }
      ],
      explanation: '<strong>Traditionally</strong> (theo truyền thống): Theo truyền thống, bạn phải cởi giày trước khi bước vào nhà của người Nhật.'
    },
    {
      id: 'en_ck1_exam_47',
      exKey: 'part3_grammar',
      exTitle: 'Part III: Từ vựng & Ngữ pháp (19 câu)',
      questionText: '47. (Test Q14) She is ________ some websites to find pictures for her poster presentation.',
      options: [
        { text: 'looking', isCorrect: false },
        { text: 'seeing', isCorrect: false },
        { text: 'browsing', isCorrect: true },
        { text: 'guessing', isCorrect: false }
      ],
      explanation: '<strong>browse websites</strong> = lướt/duyệt các trang web để tìm kiếm hình ảnh, thông tin.'
    },
    {
      id: 'en_ck1_exam_48',
      exKey: 'part3_grammar',
      exTitle: 'Part III: Từ vựng & Ngữ pháp (19 câu)',
      questionText: '48. (Test Q15) I love rural life because people there are kind and ________.',
      options: [
        { text: 'helpless', isCorrect: false },
        { text: 'unfriendly', isCorrect: false },
        { text: 'tiring', isCorrect: false },
        { text: 'hospitable', isCorrect: true }
      ],
      explanation: '<strong>hospitable</strong> (hiếu khách, mến khách): Tôi yêu cuộc sống nông thôn vì người dân ở đó tốt bụng và hiếu khách.'
    },
    {
      id: 'en_ck1_exam_49',
      exKey: 'part3_grammar',
      exTitle: 'Part III: Từ vựng & Ngữ pháp (19 câu)',
      questionText: '49. (Test Q16) Stop bullying your friends online; ________, I’ll tell your parents.',
      options: [
        { text: 'otherwise', isCorrect: true },
        { text: 'so', isCorrect: false },
        { text: 'therefore', isCorrect: false },
        { text: 'but', isCorrect: false }
      ],
      explanation: '<strong>otherwise</strong> (nếu không thì): Ngừng bắt nạt bạn bè trên mạng đi; nếu không thì tôi sẽ nói với bố mẹ bạn.'
    },
    {
      id: 'en_ck1_exam_50',
      exKey: 'part3_grammar',
      exTitle: 'Part III: Từ vựng & Ngữ pháp (19 câu)',
      questionText: '50. (Test Q17) Ha always comes to class ________ than all other students.',
      options: [
        { text: 'early', isCorrect: false },
        { text: 'earliest', isCorrect: false },
        { text: 'more early', isCorrect: false },
        { text: 'earlier', isCorrect: true }
      ],
      explanation: '<strong>early</strong> là trạng từ ngắn (dù kết thúc bằng -ly vẫn chia so sánh hơn như tính từ ngắn): <strong>earlier than</strong>.'
    },
    {
      id: 'en_ck1_exam_51',
      exKey: 'part4_comm',
      exTitle: 'Part IV: Giao tiếp (2 câu)',
      questionText: '51. (Test Q18) Huong is requesting more information about the new music club.<br>Huong: “Can you tell me more about the new music club, please?” – Tom: “______”',
      options: [
        { text: 'Congratulations! You are in the music club!', isCorrect: false },
        { text: 'Go past the English club and turn left.', isCorrect: false },
        { text: 'Certainly. It meets on Mondays.', isCorrect: true },
        { text: 'That sounds great! I also love music.', isCorrect: false }
      ],
      explanation: 'Đáp lại lời hỏi xin thêm thông tin về câu lạc bộ âm nhạc mới: <strong>“Certainly. It meets on Mondays.”</strong> (Chắc chắn rồi. Câu lạc bộ sinh hoạt vào các ngày thứ Hai).'
    },

    // --- Announcement Cloze (PDF Q19–Q21 -> Câu 52–54) ---
    {
      id: 'en_ck1_exam_52',
      exKey: 'part8_cloze',
      exTitle: 'Part VIII: Đọc điền & Thông báo (6 câu)',
      questionText: '52. (Test Q19) Choose the correct option that best fits blank (19) in the announcement:',
      readingContext: EXAM_FILM_CLUB_CONTEXT,
      options: [
        { text: 'to', isCorrect: true },
        { text: 'with', isCorrect: false },
        { text: 'at', isCorrect: false },
        { text: 'off', isCorrect: false }
      ],
      explanation: 'Cấu trúc cố định: <strong>invite someone to something / an event</strong> (mời ai đó tham dự sự kiện gì).'
    },
    {
      id: 'en_ck1_exam_53',
      exKey: 'part8_cloze',
      exTitle: 'Part VIII: Đọc điền & Thông báo (6 câu)',
      questionText: '53. (Test Q20) Choose the correct option that best fits blank (20) in the announcement:',
      readingContext: EXAM_FILM_CLUB_CONTEXT,
      options: [
        { text: 'discussed', isCorrect: false },
        { text: 'discussion', isCorrect: true },
        { text: 'discussing', isCorrect: false },
        { text: 'to discussing', isCorrect: false }
      ],
      explanation: 'Sau mạo từ <em>a</em> và các tính từ <em>fun and engaging</em> cần một danh từ: <strong>discussion</strong> (cuộc thảo luận).'
    },
    {
      id: 'en_ck1_exam_54',
      exKey: 'part8_cloze',
      exTitle: 'Part VIII: Đọc điền & Thông báo (6 câu)',
      questionText: '54. (Test Q21) Choose the correct option that best fits blank (21) in the announcement:',
      readingContext: EXAM_FILM_CLUB_CONTEXT,
      options: [
        { text: 'a', isCorrect: true },
        { text: 'an', isCorrect: false },
        { text: 'the', isCorrect: false },
        { text: 'no article', isCorrect: false }
      ],
      explanation: 'Cụm từ cố định: <strong>enjoy / have a great time</strong> (tận hưởng khoảng thời gian tuyệt vời).'
    },

    // --- Logical Ordering & Best Ending (PDF Q22–Q23 -> Câu 55–56) ---
    {
      id: 'en_ck1_exam_55',
      exKey: 'part9_ordering',
      exTitle: 'Part IX: Sắp xếp & Kết đoạn (2 câu)',
      questionText: '55. (Test Q22) Put the sentences (a-c) in the correct order, then fill in the blank to make a logical text:',
      readingContext: EXAM_COUNTRYSIDE_ORDER_CONTEXT,
      options: [
        { text: 'b-c-a', isCorrect: false },
        { text: 'a-b-c', isCorrect: false },
        { text: 'c-a-b', isCorrect: false },
        { text: 'b-a-c', isCorrect: true }
      ],
      explanation: 'Trình tự logic: mở đầu miêu tả cách sống giản dị gần gũi (<strong>b</strong>) → bổ sung bằng <em>In addition</em> về cộng đồng gắn kết (<strong>a</strong>) → ý kết liệt kê bằng <em>Last but not least</em> (<strong>c</strong>).'
    },
    {
      id: 'en_ck1_exam_56',
      exKey: 'part9_ordering',
      exTitle: 'Part IX: Sắp xếp & Kết đoạn (2 câu)',
      questionText: '56. (Test Q23) Choose the sentence that most appropriately ends the text (in Question 55):',
      readingContext: EXAM_COUNTRYSIDE_ORDERED_CONTEXT,
      options: [
        { text: 'In conclusion, the countryside is a perfect place for those seeking peace and a strong connection to nature.', isCorrect: true },
        { text: 'The countryside remains an essential part of a nation’s identity, preserving tradition and values.', isCorrect: false },
        { text: 'People in rural areas live more simply and close to nature.', isCorrect: false },
        { text: 'Life in the countryside offers a slower pace and closer connections to the land.', isCorrect: false }
      ],
      explanation: 'Câu bắt đầu bằng <strong>“In conclusion, the countryside is a perfect place...”</strong> tổng kết trọn vẹn tinh thần bình yên, gần gũi thiên nhiên của toàn đoạn.'
    },

    // --- Passage Cloze (PDF Q24–Q26 -> Câu 57–59) ---
    {
      id: 'en_ck1_exam_57',
      exKey: 'part8_cloze',
      exTitle: 'Part VIII: Đọc điền & Thông báo (6 câu)',
      questionText: '57. (Test Q24) Choose the correct option that best fits blank (24) in the passage:',
      readingContext: EXAM_INDIA_VILLAGES_CONTEXT,
      options: [
        { text: 'pause', isCorrect: false },
        { text: 'continue', isCorrect: false },
        { text: 'start', isCorrect: true },
        { text: 'stop', isCorrect: false }
      ],
      explanation: '<strong>start their day very early in the morning</strong> = bắt đầu ngày làm việc của họ từ rất sớm vào buổi sáng.'
    },
    {
      id: 'en_ck1_exam_58',
      exKey: 'part8_cloze',
      exTitle: 'Part VIII: Đọc điền & Thông báo (6 câu)',
      questionText: '58. (Test Q25) Choose the correct option that best fits blank (25) in the passage:',
      readingContext: EXAM_INDIA_VILLAGES_CONTEXT,
      options: [
        { text: 'tractors', isCorrect: true },
        { text: 'cars', isCorrect: false },
        { text: 'motorbikes', isCorrect: false },
        { text: 'bicycles', isCorrect: false }
      ],
      explanation: 'Cùng nhóm với <em>combine harvesters</em> (máy gặt đập liên hợp) trong các loại máy nông nghiệp (<em>farming machines</em>) là <strong>tractors</strong> (máy kéo/máy cày).'
    },
    {
      id: 'en_ck1_exam_59',
      exKey: 'part8_cloze',
      exTitle: 'Part VIII: Đọc điền & Thông báo (6 câu)',
      questionText: '59. (Test Q26) Choose the correct option that best fits blank (26) in the passage:',
      readingContext: EXAM_INDIA_VILLAGES_CONTEXT,
      options: [
        { text: 'therefore', isCorrect: false },
        { text: 'however', isCorrect: true },
        { text: 'otherwise', isCorrect: false },
        { text: 'but', isCorrect: false }
      ],
      explanation: 'Đứng giữa dấu chấm phẩy và dấu phẩy (<em>; ______,</em>) nối hai ý tương phản (làm việc chăm chỉ nhưng vẫn nghèo) dùng trạng từ liên kết <strong>however</strong>.'
    },

    // --- Closest in Meaning (PDF Q27–Q28 -> Câu 60–61) ---
    {
      id: 'en_ck1_exam_60',
      exKey: 'part5_rewrite',
      exTitle: 'Part V: Viết lại câu & Đồng nghĩa (8 câu)',
      questionText: '60. (Test Q27) Choose the sentence that is CLOSEST in meaning to:<br><em>“Ronaldo is a better football player than Messi.”</em>',
      options: [
        { text: 'Messi plays football worse than Ronaldo.', isCorrect: true },
        { text: 'Ronaldo plays better football than Messi.', isCorrect: false },
        { text: 'Messi plays football better than Ronaldo.', isCorrect: false },
        { text: 'Messi plays more badly than Ronaldo.', isCorrect: false }
      ],
      explanation: '<em>Ronaldo giỏi hơn Messi</em> đồng nghĩa với <strong>Messi chơi bóng kém hơn Ronaldo</strong> (so sánh hơn của trạng từ <em>badly</em> là <strong>worse</strong>, không dùng <em>more badly</em>).'
    },
    {
      id: 'en_ck1_exam_61',
      exKey: 'part5_rewrite',
      exTitle: 'Part V: Viết lại câu & Đồng nghĩa (8 câu)',
      questionText: '61. (Test Q28) Choose the sentence that is CLOSEST in meaning to:<br><em>“He hates playing board games.”</em>',
      options: [
        { text: 'He doesn’t want playing board games.', isCorrect: false },
        { text: 'He doesn’t detest playing board games.', isCorrect: false },
        { text: 'He doesn’t dislike playing board games.', isCorrect: false },
        { text: 'He doesn’t like playing board games.', isCorrect: true }
      ],
      explanation: '<strong>hate + V-ing</strong> (ghét làm gì) gần nghĩa nhất với <strong>doesn’t like + V-ing</strong> (không thích làm gì).'
    },

    // --- Sentence from Cues (PDF Q29–Q30 -> Câu 62–63) ---
    {
      id: 'en_ck1_exam_62',
      exKey: 'part6_prompts',
      exTitle: 'Part VI: Viết câu từ gợi ý (9 câu)',
      questionText: '62. (Test Q29) Choose the correct sentence made from the given cues:<br><em>“He / usually / go / herd / buffaloes / other boys / village.”</em>',
      options: [
        { text: 'He usually goes herding buffaloes with other boys in village.', isCorrect: false },
        { text: 'He usually go herding buffaloes with other boys in village.', isCorrect: false },
        { text: 'He usually goes herding buffaloes with other boys in the village.', isCorrect: true },
        { text: 'He usually go herding buffaloes with other boys in the village.', isCorrect: false }
      ],
      explanation: 'Chủ ngữ <em>He</em> chia <strong>goes</strong>, cụm <strong>go herding buffaloes</strong>, có giới từ <em>with</em> và mạo từ xác định <em>in the village</em>.'
    },
    {
      id: 'en_ck1_exam_63',
      exKey: 'part6_prompts',
      exTitle: 'Part VI: Viết câu từ gợi ý (9 câu)',
      questionText: '63. (Test Q30) Choose the correct sentence made from the given cues:<br><em>“Although / she / work / hard /, / she / not get / good results /.”</em>',
      options: [
        { text: 'Although she works hard, but she doesn’t get good results.', isCorrect: false },
        { text: 'Although she works hard, she not gets good results.', isCorrect: false },
        { text: 'Although she works hard, she doesn’t get good results.', isCorrect: true },
        { text: 'Although she working hard, she doesn’t get good results.', isCorrect: false }
      ],
      explanation: 'Trong câu có <em>Although</em> thì <strong>không</strong> dùng thêm <em>but</em> ở vế sau; ngôi thứ 3 số ít <em>she</em> chia <em>works</em> và phủ định <em>doesn’t get</em>.'
    },

    // --- Signs & Notices (PDF Q31–Q32 -> Câu 64–65) ---
    {
      id: 'en_ck1_exam_64',
      exKey: 'part10_signs',
      exTitle: 'Part X: Biển báo & Thông báo (2 câu)',
      questionText: '64. (Test Q31) What does the sign say?',
      visualComponent: `
        <div class="flex justify-center">
          <div class="w-40 rounded-xl border-4 border-slate-900 bg-white px-4 py-3 text-center shadow-sm select-none">
            <div class="border-2 border-slate-800 rounded-md py-2 px-2 space-y-0.5">
              <div class="text-sm font-black tracking-wider text-slate-900 uppercase leading-tight">SPEED</div>
              <div class="text-sm font-black tracking-wider text-slate-900 uppercase leading-tight">LIMIT</div>
              <div class="text-4xl font-black text-slate-900 leading-none pt-1">55</div>
            </div>
          </div>
        </div>
      `,
      options: [
        { text: 'The fastest you can drive is 55 miles per hour.', isCorrect: true },
        { text: 'You should drive at 55 kilometres per hour.', isCorrect: false },
        { text: 'You are encouraged to drive as fast as possible.', isCorrect: false },
        { text: 'You must drive at least 55 miles per hour.', isCorrect: false }
      ],
      explanation: 'Biển báo giới hạn tốc độ <strong>SPEED LIMIT 55</strong> quy định tốc độ tối đa (nhanh nhất) được phép lái là 55 dặm/giờ (<em>The fastest you can drive is 55 miles per hour</em>).'
    },
    {
      id: 'en_ck1_exam_65',
      exKey: 'part10_signs',
      exTitle: 'Part X: Biển báo & Thông báo (2 câu)',
      questionText: '65. (Test Q32) What does the notice say?',
      visualComponent: `
        <div class="flex justify-center">
          <div class="rounded-lg border-2 border-slate-700 bg-white p-1.5 shadow-sm select-none">
            <div class="border border-slate-500 px-6 py-3 text-center">
              <span class="font-serif text-lg sm:text-xl font-semibold text-slate-900 tracking-wide">Open 24 hours a day</span>
            </div>
          </div>
        </div>
      `,
      options: [
        { text: 'The shop opens for 24 days a month.', isCorrect: false },
        { text: 'The shop is open all day and night.', isCorrect: true },
        { text: 'The shop closes for 24 hours.', isCorrect: false },
        { text: 'The shop is open only during the day.', isCorrect: false }
      ],
      explanation: 'Thông báo <strong>“Open 24 hours a day”</strong> nghĩa là cửa hàng mở cửa suốt cả ngày lẫn đêm (<em>all day and night</em>).'
    },

    // --- Reading Comprehension (PDF Q33–Q36 -> Câu 66–69) ---
    {
      id: 'en_ck1_exam_66',
      exKey: 'part11_reading',
      exTitle: 'Part XI: Đọc hiểu & Ghép câu (8 câu)',
      questionText: '66. (Test Q33) The word <strong>concentrate</strong> in paragraph 1 is CLOSEST in meaning to _______.',
      readingContext: EXAM_TEEN_PRESSURE_CONTEXT,
      options: [
        { text: 'focus', isCorrect: true },
        { text: 'avoid', isCorrect: false },
        { text: 'expect', isCorrect: false },
        { text: 'connect', isCorrect: false }
      ],
      explanation: '<strong>concentrate on</strong> (tập trung vào) đồng nghĩa với <strong>focus (on)</strong>.'
    },
    {
      id: 'en_ck1_exam_67',
      exKey: 'part11_reading',
      exTitle: 'Part XI: Đọc hiểu & Ghép câu (8 câu)',
      questionText: '67. (Test Q34) What is the main idea of the passage?',
      readingContext: EXAM_TEEN_PRESSURE_CONTEXT,
      options: [
        { text: 'Teenagers’ pressure from school', isCorrect: false },
        { text: 'Solution to peer pressure at school', isCorrect: false },
        { text: 'The change of teenagers’ emotions', isCorrect: false },
        { text: 'Pressure and supports for teenagers', isCorrect: true }
      ],
      explanation: 'Đoạn 1 nói về các áp lực của thanh thiếu niên; đoạn 2 và 3 nói về sự hỗ trợ từ gia đình, nhà trường và bạn bè → Ý chính là <strong>Pressure and supports for teenagers</strong>.'
    },
    {
      id: 'en_ck1_exam_68',
      exKey: 'part11_reading',
      exTitle: 'Part XI: Đọc hiểu & Ghép câu (8 câu)',
      questionText: '68. (Test Q35) According to the passage, what should parents do to help their children feel trusted and reduce stress?',
      readingContext: EXAM_TEEN_PRESSURE_CONTEXT,
      options: [
        { text: 'Give their children some freedom to make their own choices.', isCorrect: true },
        { text: 'Advise their children to try to fit in a group of friends.', isCorrect: false },
        { text: 'Make them do more homework to get better grades.', isCorrect: false },
        { text: 'Set limits to everything that their children do.', isCorrect: false }
      ],
      explanation: 'Đoạn 2 nêu rõ: <em>“Parents should give their children some freedom to make their own choices. This helps them feel trusted and reduces stress.”</em>'
    },
    {
      id: 'en_ck1_exam_69',
      exKey: 'part11_reading',
      exTitle: 'Part XI: Đọc hiểu & Ghép câu (8 câu)',
      questionText: '69. (Test Q36) According to the passage, which is NOT a relaxation technique for teenagers?',
      readingContext: EXAM_TEEN_PRESSURE_CONTEXT,
      options: [
        { text: 'Listening to music', isCorrect: false },
        { text: 'Exercising', isCorrect: false },
        { text: 'Shopping online', isCorrect: true },
        { text: 'Reading books', isCorrect: false }
      ],
      explanation: 'Đoạn 3 liệt kê các cách thư giãn: <em>“listening to music, reading books, or exercising”</em> — không hề nhắc tới <strong>Shopping online</strong>.'
    },

    // --- Removed Phrases / Sentences Gap-fill (PDF Q37–Q40 -> Câu 70–73) ---
    {
      id: 'en_ck1_exam_70',
      exKey: 'part11_reading',
      exTitle: 'Part XI: Đọc hiểu & Ghép câu (8 câu)',
      questionText: '70. (Test Q37) Choose the option (A, B, C or D) that best fits blank (37):',
      readingContext: EXAM_VOTIVE_PAPER_CONTEXT,
      options: [
        { text: 'They represent gifts for the ancestors.', isCorrect: true },
        { text: 'Therefore, votive items are often valuable objects, symbolising that the deceased can continue to enjoy material life in their “new life”', isCorrect: false },
        { text: 'to bring safety, happiness, and good luck to their loved ones.', isCorrect: false },
        { text: 'so that the spirits can reach heaven and deliver the gifts to their ancestors', isCorrect: false }
      ],
      explanation: 'Câu trước liệt kê các vật phẩm vàng mã (nhà, quần áo, tiền giả, ô tô...), câu (37) giải thích ngay bản chất của chúng: <strong>“They represent gifts for the ancestors.”</strong> (Đáp án A).'
    },
    {
      id: 'en_ck1_exam_71',
      exKey: 'part11_reading',
      exTitle: 'Part XI: Đọc hiểu & Ghép câu (8 câu)',
      questionText: '71. (Test Q38) Choose the option (A, B, C or D) that best fits blank (38):',
      readingContext: EXAM_VOTIVE_PAPER_CONTEXT,
      options: [
        { text: 'They represent gifts for the ancestors.', isCorrect: false },
        { text: 'Therefore, votive items are often valuable objects, symbolising that the deceased can continue to enjoy material life in their “new life”', isCorrect: true },
        { text: 'to bring safety, happiness, and good luck to their loved ones.', isCorrect: false },
        { text: 'so that the spirits can reach heaven and deliver the gifts to their ancestors', isCorrect: false }
      ],
      explanation: 'Nối tiếp ý đốt vàng mã cho người đã khuất sử dụng ở thế giới bên kia → <strong>“Therefore, votive items are often valuable objects, symbolising that the deceased can continue to enjoy material life in their ‘new life’”</strong> (Đáp án B).'
    },
    {
      id: 'en_ck1_exam_72',
      exKey: 'part11_reading',
      exTitle: 'Part XI: Đọc hiểu & Ghép câu (8 câu)',
      questionText: '72. (Test Q39) Choose the option (A, B, C or D) that best fits blank (39):',
      readingContext: EXAM_VOTIVE_PAPER_CONTEXT,
      options: [
        { text: 'They represent gifts for the ancestors.', isCorrect: false },
        { text: 'Therefore, votive items are often valuable objects, symbolising that the deceased can continue to enjoy material life in their “new life”', isCorrect: false },
        { text: 'to bring safety, happiness, and good luck to their loved ones.', isCorrect: false },
        { text: 'so that the spirits can reach heaven and deliver the gifts to their ancestors', isCorrect: true }
      ],
      explanation: 'Sau động từ chỉ hành động rưới rượu lên tro cần mệnh đề chỉ mục đích <em>so that...</em>: <strong>“so that the spirits can reach heaven and deliver the gifts to their ancestors”</strong> (Đáp án D).'
    },
    {
      id: 'en_ck1_exam_73',
      exKey: 'part11_reading',
      exTitle: 'Part XI: Đọc hiểu & Ghép câu (8 câu)',
      questionText: '73. (Test Q40) Choose the option (A, B, C or D) that best fits blank (40):',
      readingContext: EXAM_VOTIVE_PAPER_CONTEXT,
      options: [
        { text: 'They represent gifts for the ancestors.', isCorrect: false },
        { text: 'Therefore, votive items are often valuable objects, symbolising that the deceased can continue to enjoy material life in their “new life”', isCorrect: false },
        { text: 'to bring safety, happiness, and good luck to their loved ones.', isCorrect: true },
        { text: 'so that the spirits can reach heaven and deliver the gifts to their ancestors', isCorrect: false }
      ],
      explanation: 'Hoàn thành câu cuối với cụm động từ nguyên mẫu chỉ mục đích <em>to V</em>: <strong>“to bring safety, happiness, and good luck to their loved ones.”</strong> (Đáp án C).'
    }
  ];

  window.ENGLISH_CK1_EXAM_DATABASE.push(...extraQuestions);
})();
