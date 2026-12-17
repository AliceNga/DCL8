// =========================================================================
// DATA: TIẾNG ANH 8 - ĐỀ THI WRITING & NGỮ PHÁP ÔN HỌC KÌ 1 (CHUYÊN ĐỀ VIẾT)
// Xây dựng bám sát 100% 15 câu Writing (Ms Hoa Mơ) + Practice Writing 2 (Đề 1 & Đề 2)
// Tổng 106 câu chuẩn mực:
//   - Part I: Rewrite the Sentences (25 câu - 9 câu ôn + 16 câu Đề 1 & Đề 2)
//   - Part II: Write Complete Sentences from Prompts (36 câu - 12 câu ôn + 24 câu Đề 1 & Đề 2)
//   - Part III: Grammar Traps & Distinctions (15 câu - phủ 100% bẫy & mẹo ngữ pháp 2 file)
//   - Part IV: Luyện nhớ 15 cấu trúc trọng tâm (30 câu - mỗi cấu trúc 2 câu, từ vựng Units 1–5)
// =========================================================================

window.ENGLISH_CK1_WRITING_EXAM_DATABASE = [
  // =========================================================================
  // PART I: REWRITE THE SENTENCES (9 CÂU)
  // =========================================================================
  {
    id: 'en_ck1_writing_1',
    exKey: 'writing_part1_rewrite',
    exTitle: 'Part I: Viết lại câu giữ nguyên nghĩa (25 câu)',
    questionText: '1. Rewrite the sentence without changing its meaning:<br><em>“Lan doesn’t speak English as fluently as Hoa.”</em> <strong>(more)</strong>',
    options: [
      { text: 'Hoa speaks English more fluently than Lan.', isCorrect: true },
      { text: 'Lan speaks English more fluently than Hoa.', isCorrect: false },
      { text: 'Hoa speaks English more fluent than Lan.', isCorrect: false },
      { text: 'Hoa doesn’t speak English more fluently than Lan.', isCorrect: false }
    ],
    explanation: 'Cấu trúc (1 & 2): <em>S1 + don’t/doesn’t + V + as/so + adv + as + S2</em> → đổi chủ ngữ sang S2 với so sánh hơn của trạng từ dài: <strong>Hoa speaks English more fluently than Lan.</strong> (Không dùng tính từ <em>fluent</em> để bổ nghĩa cho động từ <em>speaks</em>).'
  },
  {
    id: 'en_ck1_writing_2',
    exKey: 'writing_part1_rewrite',
    exTitle: 'Part I: Viết lại câu giữ nguyên nghĩa (25 câu)',
    questionText: '2. Rewrite the sentence without changing its meaning:<br><em>“The old wooden bridge isn’t as modern as the new cable bridge.”</em> <strong>(more)</strong>',
    options: [
      { text: 'The new cable bridge is more modern than the old wooden bridge.', isCorrect: true },
      { text: 'The old wooden bridge is more modern than the new cable bridge.', isCorrect: false },
      { text: 'The new cable bridge is moderner than the old wooden bridge.', isCorrect: false },
      { text: 'The new cable bridge isn’t more modern than the old wooden bridge.', isCorrect: false }
    ],
    explanation: 'Chuyển so sánh không bằng của tính từ dài (<em>modern</em>) sang so sánh hơn: đổi <em>the new cable bridge</em> lên làm chủ ngữ → <strong>is more modern than</strong> (không thêm <em>-er</em> thành <em>moderner</em>).'
  },
  {
    id: 'en_ck1_writing_3',
    exKey: 'writing_part1_rewrite',
    exTitle: 'Part I: Viết lại câu giữ nguyên nghĩa (25 câu)',
    questionText: '3. Rewrite the sentence without changing its meaning:<br><em>“There are only a few traditional craft villages left in the province.”</em> <strong>(many)</strong>',
    options: [
      { text: 'There aren’t many traditional craft villages left in the province.', isCorrect: true },
      { text: 'There isn’t many traditional craft villages left in the province.', isCorrect: false },
      { text: 'There aren’t much traditional craft villages left in the province.', isCorrect: false },
      { text: 'There are many traditional craft villages left in the province.', isCorrect: false }
    ],
    explanation: 'Cấu trúc (3): <em>only a few + danh từ đếm được số nhiều</em> (chỉ còn rất ít) = <strong>not many + danh từ đếm được số nhiều</strong>. Vì <em>villages</em> số nhiều nên dùng <strong>There aren’t many...</strong> (không dùng <em>isn’t</em> hay <em>much</em>).'
  },
  {
    id: 'en_ck1_writing_4',
    exKey: 'writing_part1_rewrite',
    exTitle: 'Part I: Viết lại câu giữ nguyên nghĩa (25 câu)',
    questionText: '4. Rewrite the sentence without changing its meaning:<br><em>“Minh finds doing household chores tiring.”</em> <strong>(keen)</strong>',
    options: [
      { text: 'Minh isn’t keen on doing household chores.', isCorrect: true },
      { text: 'Minh doesn’t keen on doing household chores.', isCorrect: false },
      { text: 'Minh isn’t keen in doing household chores.', isCorrect: false },
      { text: 'Minh is keen on doing household chores.', isCorrect: false }
    ],
    explanation: 'Cấu trúc (4): <em>find + V-ing + adj (tiring/boring)</em> = <strong>not be keen on + V-ing</strong>. Chú ý <em>keen</em> là tính từ nên phải chia với động từ <em>to be</em> (<em>isn’t keen on</em>), không dùng trợ động từ <em>doesn’t</em> hay giới từ <em>in</em>.'
  },
  {
    id: 'en_ck1_writing_5',
    exKey: 'writing_part1_rewrite',
    exTitle: 'Part I: Viết lại câu giữ nguyên nghĩa (25 câu)',
    questionText: '5. Rewrite the sentence without changing its meaning:<br><em>“My younger brother really loves collecting ethnic musical instruments.”</em> <strong>(crazy)</strong>',
    options: [
      { text: 'My younger brother is crazy about collecting ethnic musical instruments.', isCorrect: true },
      { text: 'My younger brother is crazy on collecting ethnic musical instruments.', isCorrect: false },
      { text: 'My younger brother crazy about collecting ethnic musical instruments.', isCorrect: false },
      { text: 'My younger brother is crazy about collect ethnic musical instruments.', isCorrect: false }
    ],
    explanation: 'Mở rộng nhóm cụm từ chỉ sở thích trong đề cương: <em>be keen on / be interested in / be fond of / <strong>be crazy about + V-ing/N</strong></em>. Cần đủ <em>to be (is)</em>, giới từ <em>about</em> và động từ <em>V-ing (collecting)</em>.'
  },
  {
    id: 'en_ck1_writing_6',
    exKey: 'writing_part1_rewrite',
    exTitle: 'Part I: Viết lại câu giữ nguyên nghĩa (25 câu)',
    questionText: '6. Rewrite the sentence without changing its meaning:<br><em>“Teenagers would rather chat online with friends than read printed books.”</em> <strong>(prefer)</strong>',
    options: [
      { text: 'Teenagers prefer chatting online with friends to reading printed books.', isCorrect: true },
      { text: 'Teenagers prefer chatting online with friends than reading printed books.', isCorrect: false },
      { text: 'Teenagers prefer to chat online with friends to reading printed books.', isCorrect: false },
      { text: 'Teenagers prefer chat online with friends to read printed books.', isCorrect: false }
    ],
    explanation: 'Cấu trúc (5 & 6): <em>would rather + V1 + than + V2</em> = <strong>prefer + V1-ing + to + V2-ing</strong>. Lưu ý quan trọng: khi dùng <em>prefer + V-ing</em>, bắt buộc dùng giới từ <strong>to</strong>, tuyệt đối không dùng <em>than</em>.'
  },
  {
    id: 'en_ck1_writing_7',
    exKey: 'writing_part1_rewrite',
    exTitle: 'Part I: Viết lại câu giữ nguyên nghĩa (25 câu)',
    questionText: '7. Rewrite the sentence without changing its meaning:<br><em>“My sister likes going to live folk concerts more than watching TV shows at home.”</em> <strong>(prefers)</strong>',
    options: [
      { text: 'My sister prefers going to live folk concerts to watching TV shows at home.', isCorrect: true },
      { text: 'My sister prefers going to live folk concerts than watching TV shows at home.', isCorrect: false },
      { text: 'My sister prefers go to live folk concerts to watch TV shows at home.', isCorrect: false },
      { text: 'My sister prefers to going to live folk concerts to watching TV shows at home.', isCorrect: false }
    ],
    explanation: 'Chủ ngữ ngôi 3 số ít <em>My sister</em> chia <strong>prefers</strong> và áp dụng chuẩn mẫu <strong>prefer + V1-ing + to + V2-ing</strong>.'
  },
  {
    id: 'en_ck1_writing_8',
    exKey: 'writing_part1_rewrite',
    exTitle: 'Part I: Viết lại câu giữ nguyên nghĩa (25 câu)',
    questionText: '8. Rewrite the sentence without changing its meaning:<br><em>“Linh is a more careful driver than her brother.”</em> <strong>(drives)</strong>',
    options: [
      { text: 'Linh drives more carefully than her brother does.', isCorrect: true },
      { text: 'Linh drives more careful than her brother does.', isCorrect: false },
      { text: 'Her brother drives more carefully than Linh does.', isCorrect: false },
      { text: 'Linh drives more carefully than her brother is.', isCorrect: false }
    ],
    explanation: 'Cấu trúc (7): Chuyển từ so sánh tính từ + danh từ chỉ người (<em>a more careful driver</em>) sang động từ + trạng từ so sánh hơn: <strong>Linh drives more carefully than her brother does.</strong> (Dùng trợ động từ <em>does</em> thay cho <em>drives</em> ở vế sau, không dùng <em>is</em>).'
  },
  {
    id: 'en_ck1_writing_9',
    exKey: 'writing_part1_rewrite',
    exTitle: 'Part I: Viết lại câu giữ nguyên nghĩa (25 câu)',
    questionText: '9. Rewrite the sentence without changing its meaning:<br><em>“If you don’t stop eating so much fast food, you will have health problems.”</em> <strong>(otherwise)</strong>',
    options: [
      { text: 'Stop eating so much fast food; otherwise, you will have health problems.', isCorrect: true },
      { text: 'If you stop eating so much fast food; otherwise, you will have health problems.', isCorrect: false },
      { text: 'Stop to eat so much fast food; otherwise, you will have health problems.', isCorrect: false },
      { text: 'Stopping eating so much fast food; otherwise, you will have health problems.', isCorrect: false }
    ],
    explanation: 'Cấu trúc (8): Chuyển câu điều kiện phủ định <em>If you don’t V...</em> sang câu mệnh lệnh thức + <strong>; otherwise, + S + will + V</strong>. Đồng thời lưu ý <strong>stop + V-ing</strong> = dừng hẳn việc đang làm (khác với <em>stop to V</em> = dừng lại để làm việc khác).'
  },

  // =========================================================================
  // PART II: WRITE COMPLETE SENTENCES FROM PROMPTS (12 CÂU)
  // =========================================================================
  {
    id: 'en_ck1_writing_10',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '10. Write a complete sentence from the given prompts:<br><em>“Where / the Hmong / mostly / live?”</em>',
    options: [
      { text: 'Where do the Hmong mostly live?', isCorrect: true },
      { text: 'Where does the Hmong mostly live?', isCorrect: false },
      { text: 'Where are the Hmong mostly live?', isCorrect: false },
      { text: 'Where do the Hmong mostly lives?', isCorrect: false }
    ],
    explanation: 'Cấu trúc (9): Câu hỏi hiện tại đơn <strong>WH + do/does + S + V nguyên thể?</strong> Tên cộng đồng dân tộc <em>the Hmong / the Tay / the Ede</em> đi với mạo từ <em>the</em> luôn được tính là chủ ngữ số nhiều nên mượn trợ động từ <strong>do</strong> và động từ <em>live</em> giữ nguyên.'
  },
  {
    id: 'en_ck1_writing_11',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '11. Write a complete sentence from the given prompts:<br><em>“How / the Ede / build / their / traditional / long house?”</em>',
    options: [
      { text: 'How do the Ede build their traditional long houses?', isCorrect: true },
      { text: 'How does the Ede build their traditional long house?', isCorrect: false },
      { text: 'How are the Ede build their traditional long houses?', isCorrect: false },
      { text: 'How do Ede builds their traditional long houses?', isCorrect: false }
    ],
    explanation: 'Tương tự Câu 7: <strong>the Ede</strong> là chủ ngữ số nhiều → dùng trợ động từ <strong>do</strong> + V nguyên thể <strong>build</strong>, đi kèm <em>long houses</em> số nhiều.'
  },
  {
    id: 'en_ck1_writing_12',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '12. Write a complete sentence from the given prompts:<br><em>“The weather / highlands / be / cool / than / weather / lowlands.”</em>',
    options: [
      { text: 'The weather in the highlands is cooler than the weather in the lowlands.', isCorrect: true },
      { text: 'The weather in the highlands is more cooler than the weather in the lowlands.', isCorrect: false },
      { text: 'The weather in highlands are cooler than the weather in lowlands.', isCorrect: false },
      { text: 'The weather at the highlands is cooler than the weather on the lowlands.', isCorrect: false }
    ],
    explanation: 'Cấu trúc (10): So sánh hơn với tính từ ngắn: <em>S + be + adj-er + than + N</em>. Không khí/thời tiết (<em>The weather</em>) không đếm được chia <strong>is</strong>; <em>cool</em> thêm <em>-er</em> thành <strong>cooler</strong> (tuyệt đối không viết <em>more cooler</em>) và dùng giới từ <em>in the highlands / in the lowlands</em>.'
  },
  {
    id: 'en_ck1_writing_13',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '13. Write a complete sentence from the given prompts:<br><em>“Tourists / can / learn / lot / about / local culture / by / attend / village festival.”</em>',
    options: [
      { text: 'Tourists can learn a lot about local culture by attending village festivals.', isCorrect: true },
      { text: 'Tourists can learn lot about local culture by attend village festivals.', isCorrect: false },
      { text: 'Tourists can to learn a lot about local culture by attending village festival.', isCorrect: false },
      { text: 'Tourists can learn a lot about local culture by attended village festivals.', isCorrect: false }
    ],
    explanation: 'Cấu trúc (11): Kết hợp <strong>can + V nguyên thể</strong>, cụm <strong>a lot about + N</strong> và sau giới từ <strong>by + V-ing</strong> (<em>by attending</em>, tuyệt đối không viết <em>by attend</em>).'
  },
  {
    id: 'en_ck1_writing_14',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '14. Write a complete sentence from the given prompts:<br><em>“It / be / necessary / teenager / balance / study / and / leisure time.”</em>',
    options: [
      { text: 'It is necessary for teenagers to balance study and leisure time.', isCorrect: true },
      { text: 'It is necessary of teenagers balancing study and leisure time.', isCorrect: false },
      { text: 'It is necessary for teenager balance study and leisure time.', isCorrect: false },
      { text: 'It is necessary to teenagers to balance study and leisure time.', isCorrect: false }
    ],
    explanation: 'Cấu trúc (12 - câu giả chủ ngữ): <strong>It + be + adj + for + O + to + V</strong>. Danh từ chỉ thanh thiếu niên nói chung chia số nhiều <strong>teenagers</strong>, đi với <em>to balance</em>.'
  },
  {
    id: 'en_ck1_writing_15',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '15. Write a complete sentence from the given prompts:<br><em>“Student / ought / listen / their / teacher / more / attentive.”</em>',
    options: [
      { text: 'Students ought to listen to their teachers more attentively.', isCorrect: true },
      { text: 'Students ought listen to their teachers more attentive.', isCorrect: false },
      { text: 'Student ought to listen their teachers more attentively.', isCorrect: false },
      { text: 'Students ought to listening to their teachers more attentively.', isCorrect: false }
    ],
    explanation: 'Cấu trúc (13): <strong>ought to + V nguyên thể</strong> (không bỏ <em>to</em> sau <em>ought</em>), cụm <strong>listen to + sb</strong> (không bỏ <em>to</em> sau <em>listen</em>) và trạng từ bổ nghĩa cho động từ là <strong>more attentively</strong> (không dùng tính từ <em>more attentive</em>).'
  },
  {
    id: 'en_ck1_writing_16',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '16. Complete the sentence with the right verb-preposition phrase from the Writing notes:<br><em>“In large rural families, older siblings often help ______ their younger brothers and sisters.”</em>',
    options: [
      { text: 'look after', isCorrect: true },
      { text: 'look for', isCorrect: false },
      { text: 'depend at', isCorrect: false },
      { text: 'listen on', isCorrect: false }
    ],
    explanation: 'Mẹo nhớ động từ đi kèm giới từ trong file ôn tập: <strong>listen to</strong> (lắng nghe), <strong>look at</strong> (nhìn vào), <strong>look after</strong> (chăm sóc), <strong>wait for</strong> (chờ đợi), <strong>depend on</strong> (phụ thuộc vào).'
  },
  {
    id: 'en_ck1_writing_17',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '17. Write a complete sentence from the given prompts:<br><em>“life / countryside / be / relaxing / than / life / city?”</em>',
    options: [
      { text: 'Is life in the countryside more relaxing than life in the city?', isCorrect: true },
      { text: 'Are life in the countryside more relaxing than life in the city?', isCorrect: false },
      { text: 'Is life in countryside relaxinger than life in city?', isCorrect: false },
      { text: 'Does life in the countryside be more relaxing than life in the city?', isCorrect: false }
    ],
    explanation: 'Câu hỏi nghi vấn so sánh hơn tính từ dài với động từ <em>to be</em>: <strong>Be + S + more + adj + than + ...?</strong>; đồng thời dùng đúng cụm giới từ <strong>in the countryside / in the city</strong>.'
  },
  {
    id: 'en_ck1_writing_18',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '18. Write a complete sentence from the given prompts:<br><em>“Traditional basket / make / from / nature / material / like / bamboo / rattan / and / palm leave.”</em>',
    options: [
      { text: 'Traditional baskets are made from natural materials like bamboo, rattan, and palm leaves.', isCorrect: true },
      { text: 'Traditional basket are made from nature material like bamboo, rattan, and palm leave.', isCorrect: false },
      { text: 'Traditional baskets make from natural materials like bamboo, rattan, and palm leaves.', isCorrect: false },
      { text: 'Traditional baskets is made from natural material like bamboo, rattan, and palm leaves.', isCorrect: false }
    ],
    explanation: 'Cấu trúc (14 - bị động hiện tại đơn): <strong>S (số nhiều) + are + made from...</strong>; danh từ <em>nature</em> đổi sang tính từ <strong>natural</strong> bổ nghĩa cho <strong>materials</strong> (số nhiều), và <em>leaf</em> đổi số nhiều thành <strong>leaves</strong>.'
  },
  {
    id: 'en_ck1_writing_19',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '19. Write a complete sentence from the given prompts:<br><em>“I / detest / cut / down / trees / because / I / think / it / be / harmful / destroy / forest.”</em>',
    options: [
      { text: 'I detest cutting down trees because I think it is harmful to destroy forests.', isCorrect: true },
      { text: 'I detest to cut down trees because I think it is harmful destroying forests.', isCorrect: false },
      { text: 'I detest cutting down trees because I thinking it is harmful to destroy forest.', isCorrect: false },
      { text: 'I detest cut down trees because I think it be harmful to destroy forests.', isCorrect: false }
    ],
    explanation: 'Áp dụng đủ 3 cấu trúc ở Câu 14: (1) <strong>detest + V-ing</strong> (<em>detest cutting</em>), (2) <strong>think (that) + clause</strong> (<em>I think it is...</em>), (3) <strong>It is + adj + to + V</strong> (<em>it is harmful to destroy forests</em>).'
  },
  {
    id: 'en_ck1_writing_20',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '20. Write a complete sentence from the given prompts:<br><em>“Yesterday, it / take / farmers / near / two / hour / load / all / rice bags / the / lorry.”</em>',
    options: [
      { text: 'Yesterday, it took the farmers nearly two hours to load all the rice bags onto the lorry.', isCorrect: true },
      { text: 'Yesterday, it takes the farmers near two hours loading all the rice bags to the lorry.', isCorrect: false },
      { text: 'Yesterday, it took the farmers nearly two hours load all the rice bags onto the lorry.', isCorrect: false },
      { text: 'Yesterday, it took the farmers near two hour to load all rice bags in the lorry.', isCorrect: false }
    ],
    explanation: 'Cấu trúc (15): Có <em>Yesterday</em> → chia quá khứ <strong>it took + sb + time + to V</strong>; trạng từ chỉ mức độ xấp xỉ là <strong>nearly</strong> (gần hai tiếng, <em>two hours</em> số nhiều); động từ di chuyển hàng lên xe dùng giới từ <strong>onto the lorry</strong>.'
  },
  {
    id: 'en_ck1_writing_21',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '21. Write a complete sentence from the given prompts:<br><em>“Every evening, it / take / Mai / 30 minute / finish / her / homework.”</em>',
    options: [
      { text: 'Every evening, it takes Mai 30 minutes to finish her homework.', isCorrect: true },
      { text: 'Every evening, it take Mai 30 minutes finish her homework.', isCorrect: false },
      { text: 'Every evening, it took Mai 30 minutes finishing her homework.', isCorrect: false },
      { text: 'Every evening, it takes Mai 30 minute to finishing her homework.', isCorrect: false }
    ],
    explanation: 'Dấu hiệu thói quen hiện tại đơn <em>Every evening</em> chia <strong>it takes + sb + time + to + V</strong>: <em>Every evening, it takes Mai 30 minutes to finish her homework.</em>'
  },

  // =========================================================================
  // PART III: GRAMMAR TRAPS & KEY DISTINCTIONS (9 CÂU)
  // =========================================================================
  {
    id: 'en_ck1_writing_22',
    exKey: 'writing_part3_traps',
    exTitle: 'Part III: Kiểm tra bẫy ngữ pháp & Phân biệt cấu trúc (15 câu)',
    questionText: '22. Choose the correct preposition based on the distinction in Ms Hoa Mơ’s guide:<br><em>“The dining table in our stilt house is made ______ solid wood.”</em>',
    options: [
      { text: 'of', isCorrect: true },
      { text: 'from', isCorrect: false },
      { text: 'by', isCorrect: false },
      { text: 'into', isCorrect: false }
    ],
    explanation: 'Phân biệt chuẩn: <strong>be made of</strong> dùng khi vật liệu <em>vẫn giữ nguyên tính chất, nhận biết được</em> sau khi tạo thành sản phẩm (ví dụ: <em>The table is made of wood</em>).'
  },
  {
    id: 'en_ck1_writing_23',
    exKey: 'writing_part3_traps',
    exTitle: 'Part III: Kiểm tra bẫy ngữ pháp & Phân biệt cấu trúc (15 câu)',
    questionText: '23. Choose the correct preposition based on the distinction in Ms Hoa Mơ’s guide:<br><em>“Traditional Do paper in Bac Ninh is made ______ the bark of the Do tree.”</em>',
    options: [
      { text: 'from', isCorrect: true },
      { text: 'of', isCorrect: false },
      { text: 'with', isCorrect: false },
      { text: 'for', isCorrect: false }
    ],
    explanation: 'Phân biệt chuẩn: <strong>be made from</strong> dùng khi vật liệu gốc <em>đã biến đổi qua quá trình sản xuất</em> thành chất liệu mới (ví dụ: <em>Paper is made from wood / bark</em>).'
  },
  {
    id: 'en_ck1_writing_24',
    exKey: 'writing_part3_traps',
    exTitle: 'Part III: Kiểm tra bẫy ngữ pháp & Phân biệt cấu trúc (15 câu)',
    questionText: '24. Choose the sentence that is GRAMMATICALLY CORRECT (avoiding double-comparative and adjective errors):',
    options: [
      { text: 'The air in the mountains is cleaner and more peaceful than the air in the city.', isCorrect: true },
      { text: 'The air in the mountains is more cleaner and peacefuler than the air in the city.', isCorrect: false },
      { text: 'The air in the mountains is more clean and more peaceful than the air in the city.', isCorrect: false },
      { text: 'The air in the mountains are cleaner and peacefuler than the air in the city.', isCorrect: false }
    ],
    explanation: '<strong>clean</strong> là tính từ ngắn → <strong>cleaner</strong> (không viết <em>more cleaner</em> hay <em>more clean</em>); <strong>peaceful</strong> là tính từ dài → <strong>more peaceful</strong> (không viết <em>peacefuler</em>).'
  },
  {
    id: 'en_ck1_writing_25',
    exKey: 'writing_part3_traps',
    exTitle: 'Part III: Kiểm tra bẫy ngữ pháp & Phân biệt cấu trúc (15 câu)',
    questionText: '25. Choose the correct quantifier:<br><em>“There aren’t ______ waterwheels left along this mountain stream.”</em>',
    options: [
      { text: 'many', isCorrect: true },
      { text: 'much', isCorrect: false },
      { text: 'a little', isCorrect: false },
      { text: 'a lot', isCorrect: false }
    ],
    explanation: '<strong>waterwheels</strong> là danh từ đếm được số nhiều nên phải đi với <strong>many</strong> trong câu phủ định (<em>aren’t many</em>), tuyệt đối không dùng <em>much</em> hay <em>a little</em>.'
  },
  {
    id: 'en_ck1_writing_26',
    exKey: 'writing_part3_traps',
    exTitle: 'Part III: Kiểm tra bẫy ngữ pháp & Phân biệt cấu trúc (15 câu)',
    questionText: '26. Choose the correct word to complete the sentence:<br><em>“Students prefer doing group projects ______ writing long individual essays.”</em>',
    options: [
      { text: 'to', isCorrect: true },
      { text: 'than', isCorrect: false },
      { text: 'from', isCorrect: false },
      { text: 'as', isCorrect: false }
    ],
    explanation: 'Nhấn mạnh lưu ý quan trọng ở Câu 4: sau <strong>prefer + V-ing</strong> phải dùng giới từ <strong>to</strong> (<em>prefer doing A to doing B</em>), không dùng <em>than</em> (chỉ <em>would rather</em> mới dùng <em>than</em>).'
  },
  {
    id: 'en_ck1_writing_27',
    exKey: 'writing_part3_traps',
    exTitle: 'Part III: Kiểm tra bẫy ngữ pháp & Phân biệt cấu trúc (15 câu)',
    questionText: '27. Choose the sentence that uses <strong>stop + V-ing</strong> and <strong>; otherwise,</strong> GRAMMATICALLY CORRECTLY:',
    options: [
      { text: 'Stop spending too much time on social media; otherwise, your grades will drop.', isCorrect: true },
      { text: 'Spending less time on social media; otherwise, your grades will drop.', isCorrect: false },
      { text: 'If you don’t stop spending too much time on social media; otherwise, your grades will drop.', isCorrect: false },
      { text: 'Stop spend too much time on social media; otherwise, your grades will drop.', isCorrect: false }
    ],
    explanation: 'Khi dùng <strong>; otherwise,</strong> với câu khuyên/cảnh báo điều kiện, vế trước dùng câu <strong>Mệnh lệnh thức (động từ nguyên thể ở đầu câu: Stop...)</strong> chứ không dùng cụm <em>V-ing</em> đứng làm câu, và <em>stop + V-ing</em> là ngừng hành động đang làm.'
  },
  {
    id: 'en_ck1_writing_28',
    exKey: 'writing_part3_traps',
    exTitle: 'Part III: Kiểm tra bẫy ngữ pháp & Phân biệt cấu trúc (15 câu)',
    questionText: '28. Choose the correct preposition based on the distinction in Question 15:<br><em>“The villagers are helping each other load heavy harvest baskets ______ the truck.”</em>',
    options: [
      { text: 'onto', isCorrect: true },
      { text: 'on', isCorrect: false },
      { text: 'at', isCorrect: false },
      { text: 'between', isCorrect: false }
    ],
    explanation: 'Phân biệt chuẩn: dùng <strong>onto the truck</strong> khi đi với động từ chuyển động (<em>load / carry / lift ... onto the truck</em>) để nhấn mạnh sự di chuyển đồ vật lên trên xe tải.'
  },
  {
    id: 'en_ck1_writing_29',
    exKey: 'writing_part3_traps',
    exTitle: 'Part III: Kiểm tra bẫy ngữ pháp & Phân biệt cấu trúc (15 câu)',
    questionText: '29. Choose the correct preposition when describing static position:<br><em>“All the sacks of rice are already ______ the truck, ready to leave for the city.”</em>',
    options: [
      { text: 'on', isCorrect: true },
      { text: 'onto', isCorrect: false },
      { text: 'by', isCorrect: false },
      { text: 'into', isCorrect: false }
    ],
    explanation: 'Khác với hành động chất hàng di chuyển lên xe (<em>onto the truck</em>), khi các bao gạo đã nằm yên ở vị trí trên xe thì dùng <strong>on the truck</strong>.'
  },
  {
    id: 'en_ck1_writing_30',
    exKey: 'writing_part3_traps',
    exTitle: 'Part III: Kiểm tra bẫy ngữ pháp & Phân biệt cấu trúc (15 câu)',
    questionText: '30. Choose the best pair to complete the sentence:<br><em>“You can learn a lot about ______ materials by ______ a traditional pottery village.”</em>',
    options: [
      { text: 'natural / visiting', isCorrect: true },
      { text: 'nature / visit', isCorrect: false },
      { text: 'natural / visit', isCorrect: false },
      { text: 'nature / visiting', isCorrect: false }
    ],
    explanation: 'Kiểm tra hai lỗi phổ biến trong file: trước danh từ <em>materials</em> phải dùng tính từ <strong>natural</strong> (không dùng danh từ <em>nature</em>), và sau giới từ <em>by</em> phải dùng V-ing <strong>visiting</strong> (không dùng động từ nguyên thể <em>visit</em>).'
  }
];

// =========================================================================
// BỔ SUNG PRACTICE WRITING 2 - ĐỀ SỐ 1 (20 CÂU) & ĐỀ SỐ 2 (20 CÂU)
// (Đề 1 Câu 1–20 -> Câu 31–50; Đề 2 Câu 1–20 -> Câu 51–70)
// =========================================================================
window.ENGLISH_CK1_WRITING_EXAM_DATABASE.push(
  // =========================================================================
  // ĐỀ SỐ 1 — EXERCISE 1: REWRITE (CÂU 1–8 -> 31–38)
  // =========================================================================
  {
    id: 'en_ck1_writing_31',
    exKey: 'writing_part1_rewrite',
    exTitle: 'Part I: Viết lại câu giữ nguyên nghĩa (25 câu)',
    questionText: '31. (Đề 1 - Câu 1) Rewrite the sentence without changing its original meaning:<br><em>“My father does not drive as fast as my uncle.”</em> <strong>(than)</strong>',
    options: [
      { text: 'My uncle drives faster than my father does.', isCorrect: true },
      { text: 'My father drives faster than my uncle does.', isCorrect: false },
      { text: 'My uncle drives more fast than my father does.', isCorrect: false },
      { text: 'My uncle drives faster than my father is.', isCorrect: false }
    ],
    explanation: '<em>fast</em> vừa là tính từ vừa là trạng từ ngắn → so sánh hơn là <strong>faster</strong> (không dùng <em>more fast</em>); trợ động từ <strong>does</strong> thay cho động từ thường <em>drives</em>.'
  },
  {
    id: 'en_ck1_writing_32',
    exKey: 'writing_part1_rewrite',
    exTitle: 'Part I: Viết lại câu giữ nguyên nghĩa (25 câu)',
    questionText: '32. (Đề 1 - Câu 2) Rewrite the sentence without changing its original meaning:<br><em>“There are only a few stilt houses left in this modern village.”</em> <strong>(many)</strong>',
    options: [
      { text: 'There aren’t many stilt houses left in this modern village.', isCorrect: true },
      { text: 'There isn’t many stilt houses left in this modern village.', isCorrect: false },
      { text: 'There aren’t much stilt houses left in this modern village.', isCorrect: false },
      { text: 'There are many stilt houses left in this modern village.', isCorrect: false }
    ],
    explanation: '<strong>only a few = not many</strong> + danh từ đếm được số nhiều (<em>stilt houses</em>) → <strong>There aren’t many stilt houses left in this modern village.</strong>'
  },
  {
    id: 'en_ck1_writing_33',
    exKey: 'writing_part1_rewrite',
    exTitle: 'Part I: Viết lại câu giữ nguyên nghĩa (25 câu)',
    questionText: '33. (Đề 1 - Câu 3) Rewrite the sentence without changing its original meaning:<br><em>“Nam is not interested in playing board games.”</em> <strong>(finds)</strong>',
    options: [
      { text: 'Nam finds playing board games uninteresting.', isCorrect: true },
      { text: 'Nam finds playing board games uninterestingness.', isCorrect: false },
      { text: 'Nam finds play board games boring.', isCorrect: false },
      { text: 'Nam finds playing board game interested.', isCorrect: false }
    ],
    explanation: 'Cấu trúc <strong>find + tân ngữ (V-ing) + tính từ</strong>: <em>is not interested in</em> → <strong>Nam finds playing board games uninteresting / boring.</strong> (<em>board games</em> số nhiều nói chung).'
  },
  {
    id: 'en_ck1_writing_34',
    exKey: 'writing_part1_rewrite',
    exTitle: 'Part I: Viết lại câu giữ nguyên nghĩa (25 câu)',
    questionText: '34. (Đề 1 - Câu 4) Rewrite the sentence without changing its original meaning:<br><em>“Teenagers would rather chat with friends online than meet them face-to-face.”</em> <strong>(prefer)</strong>',
    options: [
      { text: 'Teenagers prefer chatting with friends online to meeting them face-to-face.', isCorrect: true },
      { text: 'Teenagers prefer chatting with friends online than meeting them face-to-face.', isCorrect: false },
      { text: 'Teenagers prefer to chat with friends online to meet them face-to-face.', isCorrect: false },
      { text: 'The teenagers prefer chat with friends online to meeting them face-to-face.', isCorrect: false }
    ],
    explanation: '<strong>would rather V1 than V2 = prefer V1-ing to V2-ing</strong> (hoặc <em>prefer to V1 rather than V2</em>). <em>Teenagers</em> nói chung không dùng <em>the</em>.'
  },
  {
    id: 'en_ck1_writing_35',
    exKey: 'writing_part1_rewrite',
    exTitle: 'Part I: Viết lại câu giữ nguyên nghĩa (25 câu)',
    questionText: '35. (Đề 1 - Câu 5) Rewrite the sentence without changing its original meaning:<br><em>“Hoa is a more skillful dancer than her sister.”</em> <strong>(dances)</strong>',
    options: [
      { text: 'Hoa dances more skillfully than her sister does.', isCorrect: true },
      { text: 'Hoa dances more skillful than her sister does.', isCorrect: false },
      { text: 'Hoa dances skillfullier than her sister does.', isCorrect: false },
      { text: 'Hoa dances more skillfully than her sister is.', isCorrect: false }
    ],
    explanation: 'Trạng từ dài <em>skillfully</em> (hoặc <em>skilfully</em> theo Anh-Anh) chia so sánh hơn là <strong>more skillfully</strong>, và dùng <strong>does</strong> thay cho <em>dances</em> ở vế sau.'
  },
  {
    id: 'en_ck1_writing_36',
    exKey: 'writing_part1_rewrite',
    exTitle: 'Part I: Viết lại câu giữ nguyên nghĩa (25 câu)',
    questionText: '36. (Đề 1 - Câu 6) Rewrite the sentence without changing its original meaning:<br><em>“Mr. Ba is a harder worker than anyone else in his team.”</em> <strong>(works)</strong>',
    options: [
      { text: 'Mr. Ba works harder than anyone else in his team.', isCorrect: true },
      { text: 'Mr. Ba works more hardly than anyone else in his team.', isCorrect: false },
      { text: 'Mr. Ba works more hard than anyone else in the his team.', isCorrect: false },
      { text: 'Mr. Ba works hardly than anyone else in his team.', isCorrect: false }
    ],
    explanation: '<strong>hard</strong> là trạng từ ngắn (<em>làm việc chăm chỉ</em>, khác nghĩa với <em>hardly = hầu như không</em>) → so sánh hơn là <strong>works harder</strong>; không thêm <em>the</em> trước <em>his team</em>.'
  },
  {
    id: 'en_ck1_writing_37',
    exKey: 'writing_part1_rewrite',
    exTitle: 'Part I: Viết lại câu giữ nguyên nghĩa (25 câu)',
    questionText: '37. (Đề 1 - Câu 7) Rewrite the sentence without changing its original meaning:<br><em>“If you don’t concentrate on the lesson, you won’t understand it.”</em> <strong>(otherwise)</strong>',
    options: [
      { text: 'Concentrate on the lesson; otherwise, you won’t understand it.', isCorrect: true },
      { text: 'If you concentrate on the lesson; otherwise, you won’t understand it.', isCorrect: false },
      { text: 'Don’t concentrate on the lesson; otherwise, you won’t understand it.', isCorrect: false },
      { text: 'Concentrating on the lesson; otherwise, you won’t understand it.', isCorrect: false }
    ],
    explanation: 'Chuyển câu điều kiện phủ định sang câu mệnh lệnh thức (hoặc <em>You must concentrate...</em>) kết hợp <strong>; otherwise,</strong> (nếu không thì).'
  },
  {
    id: 'en_ck1_writing_38',
    exKey: 'writing_part1_rewrite',
    exTitle: 'Part I: Viết lại câu giữ nguyên nghĩa (25 câu)',
    questionText: '38. (Đề 1 - Câu 8) Rewrite the sentence without changing its original meaning:<br><em>“Students shouldn’t cheat in their exams.”</em> <strong>(ought)</strong>',
    options: [
      { text: 'Students ought not to cheat in their exams.', isCorrect: true },
      { text: 'Students ought to not cheat in the their exams.', isCorrect: false },
      { text: 'Students don’t ought to cheat in their exams.', isCorrect: false },
      { text: 'Students ought not cheat in their exams.', isCorrect: false }
    ],
    explanation: 'Dạng phủ định chuẩn của <em>ought to</em> là <strong>ought not to + V</strong>. <em>Students</em> nói chung không thêm <em>the</em>; trước <em>their exams</em> không thêm <em>the</em>.'
  },

  // =========================================================================
  // ĐỀ SỐ 1 — EXERCISE 2: COMPLETE SENTENCES FROM PROMPTS (CÂU 9–20 -> 39–50)
  // =========================================================================
  {
    id: 'en_ck1_writing_39',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '39. (Đề 1 - Câu 9) Write a complete sentence from the prompts:<br><em>“How / Ede / celebrate / their / harvest festival?”</em>',
    options: [
      { text: 'How do the Ede celebrate their harvest festival?', isCorrect: true },
      { text: 'How does the Ede celebrate their harvest festival?', isCorrect: false },
      { text: 'How do Ede celebrate the their harvest festival?', isCorrect: false },
      { text: 'How are the Ede celebrate their harvest festival?', isCorrect: false }
    ],
    explanation: '<strong>the Ede</strong> chỉ cả cộng đồng người Ê Đê nên dùng trợ động từ số nhiều <strong>do</strong>; <em>their</em> đã là từ hạn định nên không thêm <em>the</em>.'
  },
  {
    id: 'en_ck1_writing_40',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '40. (Đề 1 - Câu 10) Write a complete sentence from the prompts:<br><em>“Life / countryside / be / peaceful / than / life / big city?”</em>',
    options: [
      { text: 'Is life in the countryside more peaceful than life in a big city?', isCorrect: true },
      { text: 'Are life in the countryside more peaceful than life in a big city?', isCorrect: false },
      { text: 'Is life in countryside peacefuler than life in big city?', isCorrect: false },
      { text: 'Does life in the countryside be more peaceful than life in big cities?', isCorrect: false }
    ],
    explanation: '<em>Life</em> không đếm được (chia <strong>Is</strong>); <em>the countryside</em> là cụm thông dụng; <em>a big city</em> (một thành phố lớn bất kì) hoặc <em>big cities</em>.'
  },
  {
    id: 'en_ck1_writing_41',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '41. (Đề 1 - Câu 11) Write a complete sentence from the prompts:<br><em>“Tourists / can / learn / lot / local culture / by / join / folk games.”</em>',
    options: [
      { text: 'Tourists can learn a lot about local culture by joining folk games.', isCorrect: true },
      { text: 'Tourists can learn lot about local culture by join folk games.', isCorrect: false },
      { text: 'Tourists can to learn a lot about local culture by joining folk games.', isCorrect: false },
      { text: 'Tourists can learn a lot of local culture by joined folk games.', isCorrect: false }
    ],
    explanation: 'Cấu trúc: <strong>learn a lot about + N</strong> và sau giới từ <strong>by + V-ing</strong> (<em>by joining</em>).'
  },
  {
    id: 'en_ck1_writing_42',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '42. (Đề 1 - Câu 12) Write a complete sentence from the prompts:<br><em>“It / be / important / teenagers / balance / study / and / leisure time.”</em>',
    options: [
      { text: 'It is important for teenagers to balance study and leisure time.', isCorrect: true },
      { text: 'It is important of teenagers to balance study and leisure time.', isCorrect: false },
      { text: 'It is important for teenagers balancing study and leisure time.', isCorrect: false },
      { text: 'It is important to teenagers balance study and leisure time.', isCorrect: false }
    ],
    explanation: 'Cấu trúc <strong>It is + adj + for somebody + to V</strong>: <em>It is important for teenagers to balance study and leisure time.</em>'
  },
  {
    id: 'en_ck1_writing_43',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '43. (Đề 1 - Câu 13) Write a complete sentence from the prompts:<br><em>“Young people / ought / respect / the elderly / their community.”</em>',
    options: [
      { text: 'Young people ought to respect the elderly in their community.', isCorrect: true },
      { text: 'Young people ought respect the elderly in their community.', isCorrect: false },
      { text: 'Young people ought to respecting elderly in their community.', isCorrect: false },
      { text: 'Young people oughts to respect the elderly on their community.', isCorrect: false }
    ],
    explanation: '<strong>ought to + V nguyên thể</strong>; <strong>the elderly</strong> (<em>the + tính từ</em> chỉ nhóm người cao tuổi); cụm giới từ <em>in their community</em>.'
  },
  {
    id: 'en_ck1_writing_44',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '44. (Đề 1 - Câu 14) Write a complete sentence from the prompts:<br><em>“Air / mountains / be / fresh / than / air / industrial zones?”</em>',
    options: [
      { text: 'Is the air in the mountains fresher than the air in industrial zones?', isCorrect: true },
      { text: 'Is air in mountains more fresh than air in industrial zones?', isCorrect: false },
      { text: 'Are the air in the mountains fresher than that in industrial zones?', isCorrect: false },
      { text: 'Is the air on the mountains more fresher than the air in industrial zones?', isCorrect: false }
    ],
    explanation: '<em>Air</em> không đếm được dùng <strong>Is</strong>, có <em>the</em> khi xác định theo khu vực (<em>the air in the mountains</em>); <em>fresh</em> → <strong>fresher</strong>.'
  },
  {
    id: 'en_ck1_writing_45',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '45. (Đề 1 - Câu 15) Write a complete sentence from the prompts:<br><em>“Five-coloured sticky rice / be / made / glutinous rice / and / natural herbs.”</em>',
    options: [
      { text: 'Five-coloured sticky rice is made from glutinous rice and natural herbs.', isCorrect: true },
      { text: 'Five-coloured sticky rice are made from glutinous rice and natural herbs.', isCorrect: false },
      { text: 'Five-coloured sticky rice is make from glutinous rice and natural herb.', isCorrect: false },
      { text: 'Five-coloured sticky rice made from glutinous rice and natural herbs.', isCorrect: false }
    ],
    explanation: '<em>Rice</em> không đếm được nên chia câu bị động số ít <strong>is made from</strong>; <em>herbs</em> chia số nhiều.'
  },
  {
    id: 'en_ck1_writing_46',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '46. (Đề 1 - Câu 16) Write a complete sentence from the prompts:<br><em>“Mai / fancy / DIY / because / she / think / it / be / creative / and / relaxing.”</em>',
    options: [
      { text: 'Mai fancies DIY because she thinks it is creative and relaxing.', isCorrect: true },
      { text: 'Mai fancy DIY because she think it is creative and relaxing.', isCorrect: false },
      { text: 'Mai fancies DIY because she thinks it be creative and relaxed.', isCorrect: false },
      { text: 'Mai is fancies DIY because she thinks it is creative and relaxing.', isCorrect: false }
    ],
    explanation: '<em>Fancy + danh từ/V-ing</em>; với chủ ngữ ngôi 3 số ít <em>Mai / she</em>, động từ chia <strong>fancies</strong> và <strong>thinks</strong>.'
  },
  {
    id: 'en_ck1_writing_47',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '47. (Đề 1 - Câu 17) Write a complete sentence from the prompts:<br><em>“Yesterday, / it / take / my family / three hours / drive / Ha Giang.”</em>',
    options: [
      { text: 'Yesterday, it took my family three hours to drive to Ha Giang.', isCorrect: true },
      { text: 'Yesterday, it takes my family three hours driving to Ha Giang.', isCorrect: false },
      { text: 'Yesterday, it took my family three hour to drive the Ha Giang.', isCorrect: false },
      { text: 'Yesterday, it was taking my family three hours drive to Ha Giang.', isCorrect: false }
    ],
    explanation: 'Dấu hiệu <em>Yesterday</em> → <strong>It took + somebody + time + to V</strong> (<em>three hours</em> số nhiều; <em>drive to Ha Giang</em> không dùng <em>the</em> trước tên tỉnh).'
  },
  {
    id: 'en_ck1_writing_48',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '48. (Đề 1 - Câu 18) Write a complete sentence from the prompts:<br><em>“Where / the Tay / usually / build / their / stilt houses?”</em>',
    options: [
      { text: 'Where do the Tay usually build their stilt houses?', isCorrect: true },
      { text: 'Where does the Tay usually build their stilt houses?', isCorrect: false },
      { text: 'Where do the Tay usually builds their stilt house?', isCorrect: false },
      { text: 'Where are the Tay usually build their stilt houses?', isCorrect: false }
    ],
    explanation: '<strong>the Tay</strong> là chủ ngữ số nhiều → dùng <strong>do</strong>; <em>stilt houses</em> số nhiều và <em>their</em> không đi cùng <em>the</em>.'
  },
  {
    id: 'en_ck1_writing_49',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '49. (Đề 1 - Câu 19) Write a complete sentence from the prompts:<br><em>“My brother / prefer / play / sports / to / surf / the net.”</em>',
    options: [
      { text: 'My brother prefers playing sports to surfing the net.', isCorrect: true },
      { text: 'My brother prefer playing sports to surfing the net.', isCorrect: false },
      { text: 'My brother prefers playing sports than surfing the net.', isCorrect: false },
      { text: 'My brother prefers play sports to surf the net.', isCorrect: false }
    ],
    explanation: '<em>My brother</em> số ít → <strong>prefers</strong>; mẫu chuẩn <strong>prefer + V-ing + to + V-ing</strong> và các cụm <em>playing sports / surfing the net</em>.'
  },
  {
    id: 'en_ck1_writing_50',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '50. (Đề 1 - Câu 20) Write a complete sentence from the prompts:<br><em>“How many / ethnic groups / there / be / Viet Nam?”</em>',
    options: [
      { text: 'How many ethnic groups are there in Viet Nam?', isCorrect: true },
      { text: 'How many ethnic groups is there in Viet Nam?', isCorrect: false },
      { text: 'How many ethnic group are there in the Viet Nam?', isCorrect: false },
      { text: 'How much ethnic groups are there in Viet Nam?', isCorrect: false }
    ],
    explanation: 'Câu hỏi số lượng: <strong>How many + danh từ đếm được số nhiều + are there...?</strong>; tên nước <em>Viet Nam</em> không thêm <em>the</em>.'
  },

  // =========================================================================
  // ĐỀ SỐ 2 — EXERCISE 1: REWRITE (CÂU 1–8 -> 51–58)
  // =========================================================================
  {
    id: 'en_ck1_writing_51',
    exKey: 'writing_part1_rewrite',
    exTitle: 'Part I: Viết lại câu giữ nguyên nghĩa (25 câu)',
    questionText: '51. (Đề 2 - Câu 1) Rewrite the sentence without changing its original meaning:<br><em>“Today, the sun does not shine as brightly as it did yesterday.”</em> <strong>(more)</strong>',
    options: [
      { text: 'The sun shone more brightly yesterday than it does today.', isCorrect: true },
      { text: 'The sun shined more brightly yesterday than it did today.', isCorrect: false },
      { text: 'The sun shines more brightly yesterday than it does today.', isCorrect: false },
      { text: 'The sun shone more bright yesterday than it does today.', isCorrect: false }
    ],
    explanation: 'Quá khứ bất quy tắc của <em>shine</em> là <strong>shone</strong>; trạng từ dài <em>brightly</em> → <strong>more brightly</strong>; giữ nguyên thì hiện tại ở vế <em>than it does today</em>.'
  },
  {
    id: 'en_ck1_writing_52',
    exKey: 'writing_part1_rewrite',
    exTitle: 'Part I: Viết lại câu giữ nguyên nghĩa (25 câu)',
    questionText: '52. (Đề 2 - Câu 2) Rewrite the sentence without changing its original meaning:<br><em>“I have very little free time during the exam week.”</em> <strong>(much)</strong>',
    options: [
      { text: 'I don’t have much free time during the exam week.', isCorrect: true },
      { text: 'I don’t have many free time during the exam week.', isCorrect: false },
      { text: 'I haven’t much free times during the exam week.', isCorrect: false },
      { text: 'I have much free time during the exam week.', isCorrect: false }
    ],
    explanation: '<strong>very little = not much</strong> + danh từ không đếm được (<em>free time</em> không thêm <em>s</em>): <strong>I don’t have much free time during the exam week.</strong>'
  },
  {
    id: 'en_ck1_writing_53',
    exKey: 'writing_part1_rewrite',
    exTitle: 'Part I: Viết lại câu giữ nguyên nghĩa (25 câu)',
    questionText: '53. (Đề 2 - Câu 3) Rewrite the sentence without changing its original meaning:<br><em>“Phong is really keen on collecting stamps and coins.”</em> <strong>(adores)</strong>',
    options: [
      { text: 'Phong adores collecting stamps and coins.', isCorrect: true },
      { text: 'Phong adore collecting stamps and coins.', isCorrect: false },
      { text: 'Phong adores to collect stamps and coins.', isCorrect: false },
      { text: 'Phong is adores collecting stamps and coins.', isCorrect: false }
    ],
    explanation: '<em>be keen on + V-ing</em> = <strong>adore + V-ing</strong> (yêu thích/mê mẩn làm gì). Chủ ngữ <em>Phong</em> chia <strong>adores</strong>.'
  },
  {
    id: 'en_ck1_writing_54',
    exKey: 'writing_part1_rewrite',
    exTitle: 'Part I: Viết lại câu giữ nguyên nghĩa (25 câu)',
    questionText: '54. (Đề 2 - Câu 4) Rewrite the sentence without changing its original meaning:<br><em>“My mother would rather cook at home than eat out at restaurants.”</em> <strong>(prefers)</strong>',
    options: [
      { text: 'My mother prefers cooking at home to eating out at restaurants.', isCorrect: true },
      { text: 'My mother prefers cooking at home than eating out at restaurants.', isCorrect: false },
      { text: 'My mother prefer cooking at home to eating out at the restaurants.', isCorrect: false },
      { text: 'My mother prefers to cook at home to eating out at restaurants.', isCorrect: false }
    ],
    explanation: '<strong>would rather V1 than V2 = prefer V1-ing to V2-ing</strong> (hoặc <em>prefers to cook at home rather than eat out...</em>). Lưu ý cụm <em>at home</em> không có mạo từ.'
  },
  {
    id: 'en_ck1_writing_55',
    exKey: 'writing_part1_rewrite',
    exTitle: 'Part I: Viết lại câu giữ nguyên nghĩa (25 câu)',
    questionText: '55. (Đề 2 - Câu 5) Rewrite the sentence without changing its original meaning:<br><em>“Lan is a better badminton player than Minh.”</em> <strong>(plays)</strong>',
    options: [
      { text: 'Lan plays badminton better than Minh does.', isCorrect: true },
      { text: 'Lan plays badminton more good than Minh does.', isCorrect: false },
      { text: 'Lan plays the badminton better than Minh does.', isCorrect: false },
      { text: 'Minh plays badminton better than Lan does.', isCorrect: false }
    ],
    explanation: 'Trạng từ của <em>good</em> là <em>well</em> → so sánh hơn là <strong>better</strong>; trước tên môn thể thao (<em>badminton</em>) không dùng <em>the</em>.'
  },
  {
    id: 'en_ck1_writing_56',
    exKey: 'writing_part1_rewrite',
    exTitle: 'Part I: Viết lại câu giữ nguyên nghĩa (25 câu)',
    questionText: '56. (Đề 2 - Câu 6) Rewrite the sentence without changing its original meaning:<br><em>“Although my grandparents are old, they still actively take part in traditional festivals.”</em> <strong>(but)</strong>',
    options: [
      { text: 'My grandparents are old, but they still actively take part in traditional festivals.', isCorrect: true },
      { text: 'Although my grandparents are old, but they still actively take part in traditional festivals.', isCorrect: false },
      { text: 'My grandparents are old; but they still actively take part in traditional festival.', isCorrect: false },
      { text: 'My grandparents are old, but taking part actively in traditional festivals.', isCorrect: false }
    ],
    explanation: 'Không bao giờ dùng cả <em>although</em> lẫn <em>but</em> trong cùng một câu. Khi viết lại với <strong>but</strong>, bỏ <em>Although</em> đi.'
  },
  {
    id: 'en_ck1_writing_57',
    exKey: 'writing_part1_rewrite',
    exTitle: 'Part I: Viết lại câu giữ nguyên nghĩa (25 câu)',
    questionText: '57. (Đề 2 - Câu 7) Rewrite the sentence without changing its original meaning:<br><em>“If she doesn’t hurry up, she will miss the last bus to the village.”</em> <strong>(otherwise)</strong>',
    options: [
      { text: 'She must hurry up; otherwise, she will miss the last bus to the village.', isCorrect: true },
      { text: 'If she hurries up; otherwise, she will miss the last bus to the village.', isCorrect: false },
      { text: 'She doesn’t hurry up; otherwise, she will miss the last bus to the village.', isCorrect: false },
      { text: 'She must hurrying up; otherwise, she will miss the last bus to the village.', isCorrect: false }
    ],
    explanation: 'Giữ nguyên chủ ngữ <em>She</em> với động từ khuyết thiếu <em>must / needs to</em> + V nguyên thể, nối với mệnh đề kết quả bằng <strong>; otherwise,</strong>.'
  },
  {
    id: 'en_ck1_writing_58',
    exKey: 'writing_part1_rewrite',
    exTitle: 'Part I: Viết lại câu giữ nguyên nghĩa (25 câu)',
    questionText: '58. (Đề 2 - Câu 8) Rewrite the sentence without changing its original meaning:<br><em>“We should preserve our traditional customs and festivals.”</em> <strong>(ought)</strong>',
    options: [
      { text: 'We ought to preserve our traditional customs and festivals.', isCorrect: true },
      { text: 'We ought preserve our traditional customs and festivals.', isCorrect: false },
      { text: 'We ought to preserving our traditional customs and festivals.', isCorrect: false },
      { text: 'We ought to preserve the our traditional customs and festivals.', isCorrect: false }
    ],
    explanation: '<strong>should + V = ought to + V</strong>; trước tính từ sở hữu <em>our</em> không thêm <em>the</em>.'
  },

  // =========================================================================
  // ĐỀ SỐ 2 — EXERCISE 2: COMPLETE SENTENCES FROM PROMPTS (CÂU 9–20 -> 59–70)
  // =========================================================================
  {
    id: 'en_ck1_writing_59',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '59. (Đề 2 - Câu 9) Write a complete sentence from the prompts:<br><em>“When / Khmer / hold / the Ok Om Bok Festival?”</em>',
    options: [
      { text: 'When do the Khmer hold the Ok Om Bok Festival?', isCorrect: true },
      { text: 'When does the Khmer hold the Ok Om Bok Festival?', isCorrect: false },
      { text: 'When do Khmer holds the Ok Om Bok Festival?', isCorrect: false },
      { text: 'When are the Khmer hold the Ok Om Bok Festival?', isCorrect: false }
    ],
    explanation: '<strong>the Khmer</strong> chỉ cộng đồng người Khmer nên chia động từ số nhiều với trợ động từ <strong>do</strong>.'
  },
  {
    id: 'en_ck1_writing_60',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '60. (Đề 2 - Câu 10) Write a complete sentence from the prompts:<br><em>“Roads / city / be / wide / than / roads / rural areas.”</em>',
    options: [
      { text: 'Roads in the city are wider than roads in rural areas.', isCorrect: true },
      { text: 'Roads in the city is wider than roads in rural areas.', isCorrect: false },
      { text: 'Roads in the city are more wide than those in rural areas.', isCorrect: false },
      { text: 'Roads in city are widest than roads in rural areas.', isCorrect: false }
    ],
    explanation: '<em>Roads</em> số nhiều chia <strong>are</strong>; tính từ ngắn <em>wide</em> → <strong>wider</strong>; có thể viết lại vế sau bằng <em>than those in rural areas</em>.'
  },
  {
    id: 'en_ck1_writing_61',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '61. (Đề 2 - Câu 11) Write a complete sentence from the prompts:<br><em>“You / can / reduce / stress / by / listen / soft music / every evening.”</em>',
    options: [
      { text: 'You can reduce stress by listening to soft music every evening.', isCorrect: true },
      { text: 'You can reduce stress by listening soft music every evening.', isCorrect: false },
      { text: 'You can reduce stresses by listen to soft music every evenings.', isCorrect: false },
      { text: 'You can to reduce stress by listening to soft music every evening.', isCorrect: false }
    ],
    explanation: 'Cấu trúc: <strong>by + V-ing</strong> và <strong>listen to</strong>; <em>stress / music</em> không đếm được và sau <em>every</em> dùng danh từ số ít (<em>every evening</em>).'
  },
  {
    id: 'en_ck1_writing_62',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '62. (Đề 2 - Câu 12) Write a complete sentence from the prompts:<br><em>“It / be / dangerous / children / swim / the river / without / adults.”</em>',
    options: [
      { text: 'It is dangerous for children to swim in the river without adults.', isCorrect: true },
      { text: 'It is dangerous of children swimming in the river without adults.', isCorrect: false },
      { text: 'It is dangerous for children swim in the river without adults.', isCorrect: false },
      { text: 'It is dangerous to children to swim on the river without adult.', isCorrect: false }
    ],
    explanation: 'Cấu trúc: <strong>It is + adj + for somebody + to V</strong> (<em>for children to swim in the river without adults</em>).'
  },
  {
    id: 'en_ck1_writing_63',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '63. (Đề 2 - Câu 13) Write a complete sentence from the prompts:<br><em>“You / ought / prepare / careful / before / take / the final test.”</em>',
    options: [
      { text: 'You ought to prepare carefully before taking the final test.', isCorrect: true },
      { text: 'You ought prepare carefully before taking the final test.', isCorrect: false },
      { text: 'You ought to prepare careful before take the final test.', isCorrect: false },
      { text: 'You ought to preparing carefully before taking final test.', isCorrect: false }
    ],
    explanation: '<strong>ought to + V nguyên thể</strong>; trạng từ <strong>carefully</strong> bổ nghĩa cho động từ <em>prepare</em>; sau giới từ <em>before</em> dùng V-ing (<strong>before taking</strong>).'
  },
  {
    id: 'en_ck1_writing_64',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '64. (Đề 2 - Câu 14) Write a complete sentence from the prompts:<br><em>“The cost of living / London / be / expensive / than / that / Ha Noi?”</em>',
    options: [
      { text: 'Is the cost of living in London more expensive than that in Ha Noi?', isCorrect: true },
      { text: 'Are the cost of living in London more expensive than that in Ha Noi?', isCorrect: false },
      { text: 'Is the cost of living in London expensiver than those in Ha Noi?', isCorrect: false },
      { text: 'Is the cost of living in the London more expensive than that in the Ha Noi?', isCorrect: false }
    ],
    explanation: '<em>The cost of living</em> số ít → <strong>Is</strong>; đại từ <strong>that</strong> thay thế cho danh từ số ít <em>the cost of living</em>; tên thành phố (<em>London, Ha Noi</em>) không dùng <em>the</em>.'
  },
  {
    id: 'en_ck1_writing_65',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '65. (Đề 2 - Câu 15) Write a complete sentence from the prompts:<br><em>“Com Lam / be / cooked / bamboo tubes / over / open fire.”</em>',
    options: [
      { text: 'Com Lam is cooked in bamboo tubes over an open fire.', isCorrect: true },
      { text: 'Com Lam is cooked in bamboo tubes over a open fire.', isCorrect: false },
      { text: 'Com Lam are cooked on bamboo tube over an open fire.', isCorrect: false },
      { text: 'Com Lam is cook in bamboo tubes over open fire.', isCorrect: false }
    ],
    explanation: 'Câu bị động hiện tại đơn: <strong>is cooked in bamboo tubes</strong>; <em>open</em> bắt đầu bằng nguyên âm nên dùng mạo từ <strong>an open fire</strong>.'
  },
  {
    id: 'en_ck1_writing_66',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '66. (Đề 2 - Câu 16) Write a complete sentence from the prompts:<br><em>“Hung / detest / do / homework / weekends / because / he / want / relax.”</em>',
    options: [
      { text: 'Hung detests doing homework at weekends because he wants to relax.', isCorrect: true },
      { text: 'Hung detest doing homework at weekends because he wants relax.', isCorrect: false },
      { text: 'Hung detests to do homework in weekends because he want to relax.', isCorrect: false },
      { text: 'Hung detests doing homeworks at weekends because he wants relaxing.', isCorrect: false }
    ],
    explanation: '<strong>detest + V-ing</strong>, <strong>want + to V</strong>, <em>homework</em> không đếm được; dùng giới từ <em>at weekends</em> (Anh-Anh) hoặc <em>on weekends</em> (Anh-Mỹ).'
  },
  {
    id: 'en_ck1_writing_67',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '67. (Đề 2 - Câu 17) Write a complete sentence from the prompts:<br><em>“Last Sunday, / it / take / us / thirty minutes / walk / the communal house.”</em>',
    options: [
      { text: 'Last Sunday, it took us thirty minutes to walk to the communal house.', isCorrect: true },
      { text: 'Last Sunday, it takes us thirty minutes to walk to the communal house.', isCorrect: false },
      { text: 'Last Sunday, it took us thirty minutes walking to the communal house.', isCorrect: false },
      { text: 'Last Sunday, it took we thirty minute to walk the communal house.', isCorrect: false }
    ],
    explanation: 'Thì quá khứ đơn (<em>Last Sunday</em>): <strong>It took + somebody + time + to V</strong> (<em>to walk to the communal house</em>).'
  },
  {
    id: 'en_ck1_writing_68',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '68. (Đề 2 - Câu 18) Write a complete sentence from the prompts:<br><em>“What / local people / often / wear / during / special occasions?”</em>',
    options: [
      { text: 'What do local people often wear during special occasions?', isCorrect: true },
      { text: 'What does local people often wear during special occasions?', isCorrect: false },
      { text: 'What do local people often wears during special occasion?', isCorrect: false },
      { text: 'What are local people often wear during special occasions?', isCorrect: false }
    ],
    explanation: '<em>local people</em> là danh từ số nhiều → mượn trợ động từ <strong>do</strong>; <em>special occasions</em> số nhiều nói chung.'
  },
  {
    id: 'en_ck1_writing_69',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '69. (Đề 2 - Câu 19) Write a complete sentence from the prompts:<br><em>“Most students / prefer / use / smartphones / read / printed books.”</em>',
    options: [
      { text: 'Most students prefer using smartphones to reading printed books.', isCorrect: true },
      { text: 'Most students prefer using smartphones than reading printed books.', isCorrect: false },
      { text: 'Most students prefers to use smartphones to read printed books.', isCorrect: false },
      { text: 'Most the students prefer use smartphones to read printed books.', isCorrect: false }
    ],
    explanation: '<strong>Most students</strong> nói chung chia động từ số nhiều <strong>prefer + V-ing + to + V-ing</strong> (hoặc <em>prefer to use... rather than read...</em>).'
  },
  {
    id: 'en_ck1_writing_70',
    exKey: 'writing_part2_prompts',
    exTitle: 'Part II: Viết câu hoàn chỉnh từ gợi ý (36 câu)',
    questionText: '70. (Đề 2 - Câu 20) Write a complete sentence from the prompts:<br><em>“How far / it / be / your house / nearest / open-air market?”</em>',
    options: [
      { text: 'How far is it from your house to the nearest open-air market?', isCorrect: true },
      { text: 'How far is it between your house to nearest open-air market?', isCorrect: false },
      { text: 'How far does it from your house to the nearest open-air market?', isCorrect: false },
      { text: 'How far is it from the your house to nearest open-air market?', isCorrect: false }
    ],
    explanation: 'Cấu trúc hỏi khoảng cách: <strong>How far is it from A to B?</strong>; so sánh nhất luôn có <em>the</em> (<strong>the nearest</strong>) và trước <em>your house</em> không thêm <em>the</em>.'
  },

  // =========================================================================
  // BỔ SUNG PHỦ KÍN 100% BIẾN THỂ & MẸO NGỮ PHÁP TỪ 2 FILE WRITING (CÂU 71–76)
  // =========================================================================
  {
    id: 'en_ck1_writing_71',
    exKey: 'writing_part3_traps',
    exTitle: 'Part III: Kiểm tra bẫy ngữ pháp & Phân biệt cấu trúc (15 câu)',
    questionText: '71. (Mẹo nhớ File 1 - So sánh kém) Rewrite using <strong>less</strong>:<br><em>“The trains don’t run as frequently as the buses.”</em> <strong>(less)</strong>',
    options: [
      { text: 'The trains run less frequently than the buses.', isCorrect: true },
      { text: 'The buses run less frequently than the trains.', isCorrect: false },
      { text: 'The trains run less frequent than the buses.', isCorrect: false },
      { text: 'The trains don’t run less frequently than the buses.', isCorrect: false }
    ],
    explanation: 'Áp dụng mẹo nhớ trong file 1: <strong>not as ... as = less ... than</strong> (giữ nguyên chủ ngữ <em>The trains</em> và dùng trạng từ <em>frequently</em> sau <em>less</em>).'
  },
  {
    id: 'en_ck1_writing_72',
    exKey: 'writing_part3_traps',
    exTitle: 'Part III: Kiểm tra bẫy ngữ pháp & Phân biệt cấu trúc (15 câu)',
    questionText: '72. (Mẹo nhớ File 2 - Cấu trúc thay thế của prefer) Choose the GRAMMATICALLY CORRECT sentence:',
    options: [
      { text: 'Teenagers prefer to chat with friends online rather than meet them face-to-face.', isCorrect: true },
      { text: 'Teenagers prefer to chat with friends online to meet them face-to-face.', isCorrect: false },
      { text: 'Teenagers prefer chatting with friends online rather than meeting them face-to-face.', isCorrect: false },
      { text: 'Teenagers prefer to chat with friends online than meeting them face-to-face.', isCorrect: false }
    ],
    explanation: 'Theo giải thích lặp lại ở cả Đề 1 & Đề 2 (File 2): ngoài <em>prefer V-ing to V-ing</em>, ta còn mẫu chuẩn <strong>prefer + to V1 + rather than + V2 (nguyên thể)</strong>.'
  },
  {
    id: 'en_ck1_writing_73',
    exKey: 'writing_part3_traps',
    exTitle: 'Part III: Kiểm tra bẫy ngữ pháp & Phân biệt cấu trúc (15 câu)',
    questionText: '73. (Mẹo nhớ File 1 - Cụm đồng nghĩa sở thích) Rewrite using <strong>fond</strong>:<br><em>“Hoa likes making handmade postcards in her free time.”</em> <strong>(fond)</strong>',
    options: [
      { text: 'Hoa is fond of making handmade postcards in her free time.', isCorrect: true },
      { text: 'Hoa is fond on making handmade postcards in her free time.', isCorrect: false },
      { text: 'Hoa is fond about make handmade postcards in her free time.', isCorrect: false },
      { text: 'Hoa fonds of making handmade postcards in her free time.', isCorrect: false }
    ],
    explanation: 'Nhóm 4 cụm tính từ đồng nghĩa trong File 1: <strong>be keen on / be interested in / be fond of / be crazy about + V-ing/N</strong>. Giới từ đi với <em>fond</em> bắt buộc là <strong>of</strong>.'
  },
  {
    id: 'en_ck1_writing_74',
    exKey: 'writing_part3_traps',
    exTitle: 'Part III: Kiểm tra bẫy ngữ pháp & Phân biệt cấu trúc (15 câu)',
    questionText: '74. (Mẹo nhớ File 2 - Đại từ thay thế trong so sánh) Choose the correct word:<br><em>“Roads in big cities are usually wider than ______ in rural areas.”</em>',
    options: [
      { text: 'those', isCorrect: true },
      { text: 'that', isCorrect: false },
      { text: 'this', isCorrect: false },
      { text: 'it', isCorrect: false }
    ],
    explanation: 'Giải thích ở Đề 1 (Câu 14) & Đề 2 (Câu 10, 14): dùng <strong>that</strong> thay cho danh từ số ít / không đếm được (<em>the air, the cost of living</em>), và dùng <strong>those</strong> thay cho danh từ đếm được số nhiều (<em>roads</em>).'
  },
  {
    id: 'en_ck1_writing_75',
    exKey: 'writing_part3_traps',
    exTitle: 'Part III: Kiểm tra bẫy ngữ pháp & Phân biệt cấu trúc (15 câu)',
    questionText: '75. (Mẹo nhớ File 1 - Động từ + Giới từ) Choose the correct preposition:<br><em>“In traditional farming, villagers still depend heavily ______ the weather.”</em>',
    options: [
      { text: 'on', isCorrect: true },
      { text: 'for', isCorrect: false },
      { text: 'to', isCorrect: false },
      { text: 'after', isCorrect: false }
    ],
    explanation: 'Nhóm 5 cụm động từ + giới từ trong File 1 (trang 4): <strong>listen to</strong>, <strong>look at</strong>, <strong>look after</strong>, <strong>wait for</strong>, <strong>depend on</strong> (phụ thuộc vào).'
  },
  {
    id: 'en_ck1_writing_76',
    exKey: 'writing_part3_traps',
    exTitle: 'Part III: Kiểm tra bẫy ngữ pháp & Phân biệt cấu trúc (15 câu)',
    questionText: '76. (Mẹo nhớ File 2 - Most vs Most of the) Choose the GRAMMATICALLY CORRECT sentence:',
    options: [
      { text: 'Most students enjoy outdoor activities, and most of the students in my class play badminton.', isCorrect: true },
      { text: 'Most of students enjoy outdoor activities, and most the students in my class play badminton.', isCorrect: false },
      { text: 'The most students enjoy outdoor activities, and most students in my class plays badminton.', isCorrect: false },
      { text: 'Most student enjoy outdoor activities, and most of students in my class play badminton.', isCorrect: false }
    ],
    explanation: 'Giải thích ở Đề 2 (Câu 19): dùng <strong>Most + danh từ số nhiều</strong> khi nói chung (<em>Most students</em>), và dùng <strong>Most of the + danh từ số nhiều</strong> khi chỉ nhóm xác định (<em>most of the students in my class</em>).'
  },

  // =========================================================================
  // PART IV: LUYỆN NHỚ 15 CẤU TRÚC TRỌNG TÂM (MỖI CẤU TRÚC 2 CÂU • UNITS 1–5)
  // =========================================================================
  // --- Cấu trúc 1: not as + adj/adv + as (Q77–78) ---
  {
    id: 'en_ck1_writing_77',
    exKey: 'writing_part4_15structs',
    exTitle: 'Part IV: Luyện nhớ 15 cấu trúc trọng tâm (30 câu)',
    questionText: '77. (Cấu trúc 1: not as ... as • Unit 2) Rewrite without changing the meaning:<br><em>“City streets are noisier than village lanes.”</em> <strong>(as)</strong>',
    options: [
      { text: 'Village lanes are not as noisy as city streets.', isCorrect: true },
      { text: 'Village lanes are not as noisier as city streets.', isCorrect: false },
      { text: 'City streets are not as noisy as village lanes.', isCorrect: false },
      { text: 'Village lanes aren’t as noisily than city streets.', isCorrect: false }
    ],
    explanation: '<strong>Cấu trúc 1: not as + adj/adv + as</strong> (không ... bằng). Đưa <em>Village lanes</em> lên đầu và dùng tính từ nguyên mẫu <em>noisy</em> giữa <em>as ... as</em>.'
  },
  {
    id: 'en_ck1_writing_78',
    exKey: 'writing_part4_15structs',
    exTitle: 'Part IV: Luyện nhớ 15 cấu trúc trọng tâm (30 câu)',
    questionText: '78. (Cấu trúc 1: not as ... as • Unit 1 & 3) Choose the correct answer:<br><em>“Playing chess alone online isn’t ______ playing face-to-face at the school chess club.”</em>',
    options: [
      { text: 'as exciting as', isCorrect: true },
      { text: 'more exciting as', isCorrect: false },
      { text: 'as excitedly as', isCorrect: false },
      { text: 'so exciting than', isCorrect: false }
    ],
    explanation: 'Sau động từ <em>to be (isn’t)</em> dùng tính từ nguyên mẫu <em>exciting</em> trong khung <strong>not as / so + adj + as</strong>.'
  },

  // --- Cấu trúc 2: more + adj/adv + than (Q79–80) ---
  {
    id: 'en_ck1_writing_79',
    exKey: 'writing_part4_15structs',
    exTitle: 'Part IV: Luyện nhớ 15 cấu trúc trọng tâm (30 câu)',
    questionText: '79. (Cấu trúc 2: more + adj/adv + than • Unit 3) Choose the correct answer:<br><em>“With support from his parents, Minh dealt with exam pressure ______ than last semester.”</em>',
    options: [
      { text: 'more calmly', isCorrect: true },
      { text: 'more calm', isCorrect: false },
      { text: 'calmly than', isCorrect: false },
      { text: 'most calmly', isCorrect: false }
    ],
    explanation: '<strong>Cấu trúc 2: more + adv/adj + than</strong>. Bổ nghĩa cho động từ thường <em>dealt with</em> dùng trạng từ dài <strong>more calmly</strong>.'
  },
  {
    id: 'en_ck1_writing_80',
    exKey: 'writing_part4_15structs',
    exTitle: 'Part IV: Luyện nhớ 15 cấu trúc trọng tâm (30 câu)',
    questionText: '80. (Cấu trúc 2: more + adj/adv + than • Unit 4) Rewrite without changing the meaning:<br><em>“Traditional stilt houses aren’t as convenient as modern apartments.”</em> <strong>(more)</strong>',
    options: [
      { text: 'Modern apartments are more convenient than traditional stilt houses.', isCorrect: true },
      { text: 'Traditional stilt houses are more convenient than modern apartments.', isCorrect: false },
      { text: 'Modern apartments are convenienter than traditional stilt houses.', isCorrect: false },
      { text: 'Modern apartments is more convenient than traditional stilt houses.', isCorrect: false }
    ],
    explanation: 'Chuyển so sánh không bằng sang so sánh hơn với tính từ dài: <strong>Modern apartments are more convenient than traditional stilt houses.</strong>'
  },

  // --- Cấu trúc 3: a few = not many (Q81–82) ---
  {
    id: 'en_ck1_writing_81',
    exKey: 'writing_part4_15structs',
    exTitle: 'Part IV: Luyện nhớ 15 cấu trúc trọng tâm (30 câu)',
    questionText: '81. (Cấu trúc 3: only a few = not many • Unit 4) Rewrite without changing the meaning:<br><em>“There are only a few communal houses left in this highland district.”</em> <strong>(many)</strong>',
    options: [
      { text: 'There aren’t many communal houses left in this highland district.', isCorrect: true },
      { text: 'There isn’t many communal houses left in this highland district.', isCorrect: false },
      { text: 'There aren’t much communal houses left in this highland district.', isCorrect: false },
      { text: 'There are many communal houses left in this highland district.', isCorrect: false }
    ],
    explanation: '<strong>Cấu trúc 3: only a few = not many</strong>. Danh từ đếm được số nhiều <em>communal houses</em> đi với <strong>There aren’t many...</strong>.'
  },
  {
    id: 'en_ck1_writing_82',
    exKey: 'writing_part4_15structs',
    exTitle: 'Part IV: Luyện nhớ 15 cấu trúc trọng tâm (30 câu)',
    questionText: '82. (Cấu trúc 3: only a few = not many • Unit 4 & 5) Rewrite without changing the meaning:<br><em>“Only a few young artisans know how to weave traditional brocade.”</em> <strong>(many)</strong>',
    options: [
      { text: 'Not many young artisans know how to weave traditional brocade.', isCorrect: true },
      { text: 'Not much young artisans know how to weave traditional brocade.', isCorrect: false },
      { text: 'Many young artisans know how to weave traditional brocade.', isCorrect: false },
      { text: 'Not many young artisan knows how to weave traditional brocade.', isCorrect: false }
    ],
    explanation: '<strong>Only a few + danh từ số nhiều = Not many + danh từ số nhiều</strong> (<em>Not many young artisans know...</em>).'
  },

  // --- Cấu trúc 4: be keen on + V-ing (Q83–84) ---
  {
    id: 'en_ck1_writing_83',
    exKey: 'writing_part4_15structs',
    exTitle: 'Part IV: Luyện nhớ 15 cấu trúc trọng tâm (30 câu)',
    questionText: '83. (Cấu trúc 4: be keen on + V-ing • Unit 1) Choose the correct answer:<br><em>“In her leisure time, Mai is keen ______ origami paper flowers to decorate her room.”</em>',
    options: [
      { text: 'on folding', isCorrect: true },
      { text: 'in folding', isCorrect: false },
      { text: 'on fold', isCorrect: false },
      { text: 'at folding', isCorrect: false }
    ],
    explanation: '<strong>Cấu trúc 4: be keen on + V-ing</strong> (yêu thích/say mê làm gì, cùng nhóm với <em>be interested in / fond of / crazy about</em>).'
  },
  {
    id: 'en_ck1_writing_84',
    exKey: 'writing_part4_15structs',
    exTitle: 'Part IV: Luyện nhớ 15 cấu trúc trọng tâm (30 câu)',
    questionText: '84. (Cấu trúc 4: be keen on + V-ing • Unit 5) Rewrite without changing the meaning:<br><em>“Foreign tourists really enjoy watching traditional lion dances during Tet.”</em> <strong>(keen)</strong>',
    options: [
      { text: 'Foreign tourists are really keen on watching traditional lion dances during Tet.', isCorrect: true },
      { text: 'Foreign tourists really keen on watching traditional lion dances during Tet.', isCorrect: false },
      { text: 'Foreign tourists are really keen in watching traditional lion dances during Tet.', isCorrect: false },
      { text: 'Foreign tourists are really keen on watch traditional lion dances during Tet.', isCorrect: false }
    ],
    explanation: '<em>enjoy + V-ing</em> chuyển thành <strong>be keen on + V-ing</strong> (nhớ chia đầy đủ động từ <em>to be</em> là <strong>are</strong>).'
  },

  // --- Cấu trúc 5: would rather V than V (Q85–86) ---
  {
    id: 'en_ck1_writing_85',
    exKey: 'writing_part4_15structs',
    exTitle: 'Part IV: Luyện nhớ 15 cấu trúc trọng tâm (30 câu)',
    questionText: '85. (Cấu trúc 5: would rather V than V • Unit 1) Choose the correct answer:<br><em>“On rainy weekends, Phong would rather ______ DIY puzzles at home than ______ out.”</em>',
    options: [
      { text: 'do / go', isCorrect: true },
      { text: 'doing / going', isCorrect: false },
      { text: 'to do / to go', isCorrect: false },
      { text: 'do / going', isCorrect: false }
    ],
    explanation: '<strong>Cấu trúc 5: would rather + V (nguyên thể) + than + V (nguyên thể)</strong>.'
  },
  {
    id: 'en_ck1_writing_86',
    exKey: 'writing_part4_15structs',
    exTitle: 'Part IV: Luyện nhớ 15 cấu trúc trọng tâm (30 câu)',
    questionText: '86. (Cấu trúc 5: would rather V than V • Unit 3) Rewrite without changing the meaning:<br><em>“Many teenagers prefer joining a school sports club to surfing social media.”</em> <strong>(rather)</strong>',
    options: [
      { text: 'Many teenagers would rather join a school sports club than surf social media.', isCorrect: true },
      { text: 'Many teenagers would rather joining a school sports club than surfing social media.', isCorrect: false },
      { text: 'Many teenagers would rather join a school sports club to surf social media.', isCorrect: false },
      { text: 'Many teenagers rather would join a school sports club than surf social media.', isCorrect: false }
    ],
    explanation: 'Chuyển ngược từ <em>prefer V1-ing to V2-ing</em> sang <strong>would rather V1 than V2</strong> (hai động từ nguyên thể <em>join ... than surf</em>).'
  },

  // --- Cấu trúc 6: prefer V-ing to V-ing (Q87–88) ---
  {
    id: 'en_ck1_writing_87',
    exKey: 'writing_part4_15structs',
    exTitle: 'Part IV: Luyện nhớ 15 cấu trúc trọng tâm (30 câu)',
    questionText: '87. (Cấu trúc 6: prefer V-ing to V-ing • Unit 2) Choose the correct answer:<br><em>“Village children prefer ______ kites on the vast paddy fields ______ playing computer games.”</em>',
    options: [
      { text: 'flying / to', isCorrect: true },
      { text: 'flying / than', isCorrect: false },
      { text: 'fly / to', isCorrect: false },
      { text: 'to fly / than', isCorrect: false }
    ],
    explanation: '<strong>Cấu trúc 6: prefer + V1-ing + to + V2-ing</strong> (tuyệt đối dùng giới từ <strong>to</strong>, không dùng <em>than</em>).'
  },
  {
    id: 'en_ck1_writing_88',
    exKey: 'writing_part4_15structs',
    exTitle: 'Part IV: Luyện nhớ 15 cấu trúc trọng tâm (30 câu)',
    questionText: '88. (Cấu trúc 6: prefer V-ing to V-ing • Unit 5) Write a complete sentence from the prompts:<br><em>“My grandparents / prefer / celebrate / Tet / hometown / to / travel / abroad.”</em>',
    options: [
      { text: 'My grandparents prefer celebrating Tet in their hometown to travelling abroad.', isCorrect: true },
      { text: 'My grandparents prefer celebrating Tet in their hometown than travelling abroad.', isCorrect: false },
      { text: 'My grandparents prefers celebrating Tet in hometown to travel abroad.', isCorrect: false },
      { text: 'My grandparents prefer to celebrate Tet in their hometown to travelling abroad.', isCorrect: false }
    ],
    explanation: '<em>My grandparents</em> số nhiều chia <strong>prefer + celebrating ... to + travelling</strong>.'
  },

  // --- Cấu trúc 7: more + adv + than (Q89–90) ---
  {
    id: 'en_ck1_writing_89',
    exKey: 'writing_part4_15structs',
    exTitle: 'Part IV: Luyện nhớ 15 cấu trúc trọng tâm (30 câu)',
    questionText: '89. (Cấu trúc 7: more + adv + than • Unit 3) Rewrite without changing the meaning:<br><em>“Lan is a more confident presenter at the English club than her classmate.”</em> <strong>(presents)</strong>',
    options: [
      { text: 'Lan presents more confidently at the English club than her classmate does.', isCorrect: true },
      { text: 'Lan presents more confident at the English club than her classmate does.', isCorrect: false },
      { text: 'Lan presents confidently than her classmate does at the English club.', isCorrect: false },
      { text: 'Lan presents more confidently at the English club than her classmate is.', isCorrect: false }
    ],
    explanation: '<strong>Cấu trúc 7: V + more + adv + than + S + do/does</strong>. Tính từ <em>confident</em> đổi thành trạng từ <strong>more confidently</strong> và dùng <em>does</em> thay cho <em>presents</em>.'
  },
  {
    id: 'en_ck1_writing_90',
    exKey: 'writing_part4_15structs',
    exTitle: 'Part IV: Luyện nhớ 15 cấu trúc trọng tâm (30 câu)',
    questionText: '90. (Cấu trúc 7: more + adv + than • Unit 4 & 5) Choose the correct answer:<br><em>“The local craftspeople weave bamboo baskets ______ than young apprentices do.”</em>',
    options: [
      { text: 'more skilfully', isCorrect: true },
      { text: 'more skilful', isCorrect: false },
      { text: 'skilfuler', isCorrect: false },
      { text: 'most skilfully', isCorrect: false }
    ],
    explanation: 'Bổ nghĩa cho động từ <em>weave</em> ở dạng so sánh hơn dùng trạng từ dài: <strong>more skilfully (than)</strong>.'
  },

  // --- Cấu trúc 8: Mệnh lệnh thức + ; otherwise, + S + will + V (Q91–92) ---
  {
    id: 'en_ck1_writing_91',
    exKey: 'writing_part4_15structs',
    exTitle: 'Part IV: Luyện nhớ 15 cấu trúc trọng tâm (30 câu)',
    questionText: '91. (Cấu trúc 8: otherwise • Unit 3) Rewrite without changing the meaning:<br><em>“If you don’t turn off phone notifications while studying, you won’t concentrate on your homework.”</em> <strong>(otherwise)</strong>',
    options: [
      { text: 'Turn off phone notifications while studying; otherwise, you won’t concentrate on your homework.', isCorrect: true },
      { text: 'Turning off phone notifications while studying; otherwise, you won’t concentrate on your homework.', isCorrect: false },
      { text: 'If you turn off phone notifications while studying; otherwise, you won’t concentrate on your homework.', isCorrect: false },
      { text: 'Don’t turn off phone notifications while studying; otherwise, you won’t concentrate on your homework.', isCorrect: false }
    ],
    explanation: '<strong>Cấu trúc 8: Mệnh lệnh thức (V nguyên thể) + ; otherwise, + S + will/won’t + V</strong>.'
  },
  {
    id: 'en_ck1_writing_92',
    exKey: 'writing_part4_15structs',
    exTitle: 'Part IV: Luyện nhớ 15 cấu trúc trọng tâm (30 câu)',
    questionText: '92. (Cấu trúc 8: otherwise • Unit 5) Choose the correct connector:<br><em>“Follow the table manners carefully; ______, you may offend the elderly hosts.”</em>',
    options: [
      { text: 'otherwise', isCorrect: true },
      { text: 'however', isCorrect: false },
      { text: 'therefore', isCorrect: false },
      { text: 'moreover', isCorrect: false }
    ],
    explanation: '<strong>otherwise</strong> (= nếu không thì) đứng sau dấu chấm phẩy để nối lời khuyên/mệnh lệnh với hậu quả có thể xảy ra.'
  },

  // --- Cấu trúc 9: WH + do/does + S + V? (Q93–94) ---
  {
    id: 'en_ck1_writing_93',
    exKey: 'writing_part4_15structs',
    exTitle: 'Part IV: Luyện nhớ 15 cấu trúc trọng tâm (30 câu)',
    questionText: '93. (Cấu trúc 9: WH + do/does + S + V? • Unit 4) Write a complete sentence from the prompts:<br><em>“What / the Thai / often / use / make / five-colour sticky rice?”</em>',
    options: [
      { text: 'What do the Thai often use to make five-colour sticky rice?', isCorrect: true },
      { text: 'What does the Thai often use to make five-colour sticky rice?', isCorrect: false },
      { text: 'What do the Thai often uses making five-colour sticky rice?', isCorrect: false },
      { text: 'What are the Thai often use to make five-colour sticky rice?', isCorrect: false }
    ],
    explanation: '<strong>Cấu trúc 9: WH + do/does + S + V?</strong> Tên cộng đồng dân tộc <em>the Thai</em> (cũng như <em>the Tay, the Hmong, the Ede</em>) là chủ ngữ số nhiều nên dùng <strong>do</strong>.'
  },
  {
    id: 'en_ck1_writing_94',
    exKey: 'writing_part4_15structs',
    exTitle: 'Part IV: Luyện nhớ 15 cấu trúc trọng tâm (30 câu)',
    questionText: '94. (Cấu trúc 9: WH + do/does + S + V? • Unit 5) Write a complete sentence from the prompts:<br><em>“When / Vietnamese families / usually / put up / the Tet bamboo pole?”</em>',
    options: [
      { text: 'When do Vietnamese families usually put up the Tet bamboo pole?', isCorrect: true },
      { text: 'When does Vietnamese families usually put up the Tet bamboo pole?', isCorrect: false },
      { text: 'When are Vietnamese families usually put up the Tet bamboo pole?', isCorrect: false },
      { text: 'When do Vietnamese family usually puts up Tet bamboo pole?', isCorrect: false }
    ],
    explanation: 'Chủ ngữ số nhiều <em>Vietnamese families</em> mượn trợ động từ <strong>do</strong> và giữ động từ nguyên thể <em>put up</em>.'
  },

  // --- Cấu trúc 10: adj-er / more adj + than (Q95–96) ---
  {
    id: 'en_ck1_writing_95',
    exKey: 'writing_part4_15structs',
    exTitle: 'Part IV: Luyện nhớ 15 cấu trúc trọng tâm (30 câu)',
    questionText: '95. (Cấu trúc 10: adj-er / more adj + than • Unit 2) Write a complete sentence from the prompts:<br><em>“Life / orchard / be / quiet / and / peaceful / than / life / town.”</em>',
    options: [
      { text: 'Life in an orchard is quieter and more peaceful than life in a town.', isCorrect: true },
      { text: 'Life in orchard is more quiet and peacefuler than life in town.', isCorrect: false },
      { text: 'Life in an orchard are quieter and more peaceful than life in a town.', isCorrect: false },
      { text: 'Life in an orchard is more quieter and peaceful than life in a town.', isCorrect: false }
    ],
    explanation: '<strong>Cấu trúc 10: adj-er / more adj + than</strong>. Tính từ ngắn <em>quiet</em> → <strong>quieter</strong>; tính từ dài <em>peaceful</em> → <strong>more peaceful</strong>.'
  },
  {
    id: 'en_ck1_writing_96',
    exKey: 'writing_part4_15structs',
    exTitle: 'Part IV: Luyện nhớ 15 cấu trúc trọng tâm (30 câu)',
    questionText: '96. (Cấu trúc 10: adj-er / more adj + than • Unit 4) Write a complete sentence from the prompts:<br><em>“Terraced fields / mountain slopes / be / steep / than / paddy fields / delta.”</em>',
    options: [
      { text: 'Terraced fields on mountain slopes are steeper than paddy fields in the delta.', isCorrect: true },
      { text: 'Terraced fields on mountain slopes is more steep than paddy fields in the delta.', isCorrect: false },
      { text: 'Terraced fields on mountain slopes are more steeper than paddy fields in delta.', isCorrect: false },
      { text: 'Terraced fields in mountain slopes steep than paddy fields on delta.', isCorrect: false }
    ],
    explanation: '<em>Terraced fields</em> số nhiều chia <strong>are</strong>; tính từ ngắn <em>steep</em> → <strong>steeper</strong> (không viết <em>more steeper</em>).'
  },

  // --- Cấu trúc 11: by + V-ing (Q97–98) ---
  {
    id: 'en_ck1_writing_97',
    exKey: 'writing_part4_15structs',
    exTitle: 'Part IV: Luyện nhớ 15 cấu trúc trọng tâm (30 câu)',
    questionText: '97. (Cấu trúc 11: by + V-ing • Unit 5) Choose the correct answer:<br><em>“Family members can strengthen family bonds ______ traditional meals together every weekend.”</em>',
    options: [
      { text: 'by sharing', isCorrect: true },
      { text: 'by share', isCorrect: false },
      { text: 'with share', isCorrect: false },
      { text: 'for share', isCorrect: false }
    ],
    explanation: '<strong>Cấu trúc 11: by + V-ing</strong> (= bằng cách làm gì) dùng diễn tả phương thức: <strong>by sharing</strong>.'
  },
  {
    id: 'en_ck1_writing_98',
    exKey: 'writing_part4_15structs',
    exTitle: 'Part IV: Luyện nhớ 15 cấu trúc trọng tâm (30 câu)',
    questionText: '98. (Cấu trúc 11: by + V-ing • Unit 3) Write a complete sentence from the prompts:<br><em>“Students / can / reduce / school pressure / by / join / arts and crafts clubs.”</em>',
    options: [
      { text: 'Students can reduce school pressure by joining arts and crafts clubs.', isCorrect: true },
      { text: 'Students can reduce school pressure by join arts and crafts clubs.', isCorrect: false },
      { text: 'Students can to reduce school pressure by joining arts and crafts club.', isCorrect: false },
      { text: 'Students can reduce school pressure by joined arts and crafts clubs.', isCorrect: false }
    ],
    explanation: 'Sau động từ khuyết thiếu <em>can + V nguyên thể (reduce)</em> và sau giới từ <em>by</em> luôn dùng V-ing (<strong>by joining</strong>).'
  },

  // --- Cấu trúc 12: It is + adj + for sb + to V (Q99–100) ---
  {
    id: 'en_ck1_writing_99',
    exKey: 'writing_part4_15structs',
    exTitle: 'Part IV: Luyện nhớ 15 cấu trúc trọng tâm (30 câu)',
    questionText: '99. (Cấu trúc 12: It is + adj + for sb + to V • Unit 5) Write a complete sentence from the prompts:<br><em>“It / be / polite / children / hand / bowls / elders / both hands.”</em>',
    options: [
      { text: 'It is polite for children to hand bowls to elders with both hands.', isCorrect: true },
      { text: 'It is polite of children hand bowls to elders with both hands.', isCorrect: false },
      { text: 'It is polite for children handing bowls to elders by both hands.', isCorrect: false },
      { text: 'It is polite to children to hand bowls to elders with both hands.', isCorrect: false }
    ],
    explanation: '<strong>Cấu trúc 12: It is + adj + for + O + to + V</strong>: <em>It is polite for children to hand bowls to elders with both hands.</em>'
  },
  {
    id: 'en_ck1_writing_100',
    exKey: 'writing_part4_15structs',
    exTitle: 'Part IV: Luyện nhớ 15 cấu trúc trọng tâm (30 câu)',
    questionText: '100. (Cấu trúc 12: It is + adj + for sb + to V • Unit 4) Choose the correct answer:<br><em>“It is meaningful for young people ______ the rich cultural traditions of Vietnam’s 54 ethnic groups.”</em>',
    options: [
      { text: 'to preserve', isCorrect: true },
      { text: 'preserving', isCorrect: false },
      { text: 'preserve', isCorrect: false },
      { text: 'preserved', isCorrect: false }
    ],
    explanation: 'Theo mẫu câu giả chủ ngữ <strong>It is + adj + for somebody + to V</strong>, cần động từ nguyên mẫu có <em>to</em> là <strong>to preserve</strong>.'
  },

  // --- Cấu trúc 13: ought to + V (Q101–102) ---
  {
    id: 'en_ck1_writing_101',
    exKey: 'writing_part4_15structs',
    exTitle: 'Part IV: Luyện nhớ 15 cấu trúc trọng tâm (30 câu)',
    questionText: '101. (Cấu trúc 13: ought to + V • Unit 3) Choose the correct answer:<br><em>“Teenagers ______ classmates on social media; instead, they should build a friendly school forum.”</em>',
    options: [
      { text: 'ought not to bully', isCorrect: true },
      { text: 'ought not bully', isCorrect: false },
      { text: 'ought to not bullying', isCorrect: false },
      { text: 'don’t ought to bully', isCorrect: false }
    ],
    explanation: '<strong>Cấu trúc 13: ought to + V</strong> và dạng phủ định chuẩn là <strong>ought not to + V (nguyên thể)</strong>.'
  },
  {
    id: 'en_ck1_writing_102',
    exKey: 'writing_part4_15structs',
    exTitle: 'Part IV: Luyện nhớ 15 cấu trúc trọng tâm (30 câu)',
    questionText: '102. (Cấu trúc 13: ought to + V • Unit 5) Write a complete sentence from the prompts:<br><em>“Young generations / ought / respect / local customs / and / pass / them / down.”</em>',
    options: [
      { text: 'Young generations ought to respect local customs and pass them down.', isCorrect: true },
      { text: 'Young generations ought respect local customs and pass them down.', isCorrect: false },
      { text: 'Young generations ought to respecting local customs and passing them down.', isCorrect: false },
      { text: 'Young generations oughts to respect local customs and pass them down.', isCorrect: false }
    ],
    explanation: '<em>ought</em> là động từ khuyết thiếu không thêm <em>-s</em>, luôn đi kèm <strong>ought to + V nguyên thể</strong>.'
  },

  // --- Cấu trúc 14: be made from / of (Q103–104) ---
  {
    id: 'en_ck1_writing_103',
    exKey: 'writing_part4_15structs',
    exTitle: 'Part IV: Luyện nhớ 15 cấu trúc trọng tâm (30 câu)',
    questionText: '103. (Cấu trúc 14: be made of • Unit 4) Choose the correct preposition:<br><em>“The high posts of a Tay stilt house are made ______ strong timber and bamboo.”</em>',
    options: [
      { text: 'of', isCorrect: true },
      { text: 'from', isCorrect: false },
      { text: 'by', isCorrect: false },
      { text: 'into', isCorrect: false }
    ],
    explanation: '<strong>Cấu trúc 14: be made of</strong> dùng khi chất liệu (<em>gỗ, tre</em>) vẫn giữ nguyên hình dạng và nhận biết trực tiếp được ở sản phẩm.'
  },
  {
    id: 'en_ck1_writing_104',
    exKey: 'writing_part4_15structs',
    exTitle: 'Part IV: Luyện nhớ 15 cấu trúc trọng tâm (30 câu)',
    questionText: '104. (Cấu trúc 14: be made from • Unit 5) Choose the correct preposition:<br><em>“Traditional Chung cakes for Tet are made ______ glutinous rice, mung beans, and pork.”</em>',
    options: [
      { text: 'from', isCorrect: true },
      { text: 'of', isCorrect: false },
      { text: 'in', isCorrect: false },
      { text: 'at', isCorrect: false }
    ],
    explanation: '<strong>Cấu trúc 14: be made from</strong> dùng khi nguyên liệu gốc (<em>gạo nếp, đỗ xanh, thịt</em>) đã được nấu chín, biến đổi thành món ăn hoàn chỉnh.'
  },

  // --- Cấu trúc 15: It takes/took sb + time + to V (Q105–106) ---
  {
    id: 'en_ck1_writing_105',
    exKey: 'writing_part4_15structs',
    exTitle: 'Part IV: Luyện nhớ 15 cấu trúc trọng tâm (30 câu)',
    questionText: '105. (Cấu trúc 15: It takes sb + time + to V • Unit 2) Write a complete sentence from the prompts:<br><em>“Every afternoon, / it / take / buffalo boys / two hours / herd / cattle / the pasture.”</em>',
    options: [
      { text: 'Every afternoon, it takes the buffalo boys two hours to herd cattle in the pasture.', isCorrect: true },
      { text: 'Every afternoon, it take the buffalo boys two hours herding cattle in the pasture.', isCorrect: false },
      { text: 'Every afternoon, it took the buffalo boys two hour to herd cattle on the pasture.', isCorrect: false },
      { text: 'Every afternoon, it takes the buffalo boys two hours herd cattle in the pasture.', isCorrect: false }
    ],
    explanation: '<strong>Cấu trúc 15 (thói quen hiện tại): It takes + sb + time + to V</strong> (<em>it takes the buffalo boys two hours to herd...</em>).'
  },
  {
    id: 'en_ck1_writing_106',
    exKey: 'writing_part4_15structs',
    exTitle: 'Part IV: Luyện nhớ 15 cấu trúc trọng tâm (30 câu)',
    questionText: '106. (Cấu trúc 15: It took sb + time + to V • Unit 4) Write a complete sentence from the prompts:<br><em>“Last week, / it / take / artisans / five days / weave / this colourful costume.”</em>',
    options: [
      { text: 'Last week, it took the artisans five days to weave this colourful costume.', isCorrect: true },
      { text: 'Last week, it takes the artisans five days to weave this colourful costume.', isCorrect: false },
      { text: 'Last week, it took the artisans five days weaving this colourful costume.', isCorrect: false },
      { text: 'Last week, it took the artisans five day to weaving this colourful costume.', isCorrect: false }
    ],
    explanation: '<strong>Cấu trúc 15 (quá khứ đơn - Last week): It took + sb + time + to V</strong> (<em>it took the artisans five days to weave...</em>).'
  }
);
