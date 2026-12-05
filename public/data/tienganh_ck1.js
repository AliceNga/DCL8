/**
 * ĐỀ CƯƠNG ÔN TẬP CUỐI HỌC KÌ 1 - TIẾNG ANH 8
 * Trường THCS Nghĩa Tân - Năm học 2026 - 2027 (Units 1, 2, 3, 4 & 5)
 * Tổng hợp đầy đủ 135 câu Practice across Exercises 1–10 (tr. 2–10 PDF):
 *   + Ex 1: Pronunciation (10 câu - Audio Speech)
 *   + Ex 2: Word Stress (15 câu - Audio Speech)
 *   + Ex 3: Grammar & Vocabulary (50 câu)
 *   + Ex 4: Everyday Exchanges (5 câu)
 *   + Ex 5: Cloze Passages (10 câu / 2 đoạn văn)
 *   + Ex 6: Reading Comprehension (10 câu / 2 bài đọc)
 *   + Ex 7: Signs & Notices (6 câu kèm 6 ảnh gốc)
 *   + Ex 8: Logical Ordering & Ending (6 câu / 3 đoạn văn)
 *   + Ex 9: Removed Phrases/Sentences Gap-fill (8 câu / 2 bài đọc)
 *   + Ex 10: Writing - Sentence Rewrite & Building (15 câu)
 */

window.ENGLISH_CK1_DATABASE = [
  // =========================================================================
  // EXERCISE 1: PHONETICS / PRONUNCIATION (10 CÂU - TRANG 2)
  // =========================================================================
  {
    id: 'en_ck1_1',
    exKey: 'ex1',
    exTitle: 'Ex 1: Phát âm (10 câu)',
    isAudioQuiz: true,
    questionText: '1. Choose the word whose underlined part differs from the other three in pronunciation:',
    options: [
      { text: 'f<u>oo</u>d', raw: 'food', isCorrect: true },
      { text: 'f<u>oo</u>t', raw: 'foot', isCorrect: false },
      { text: 'h<u>oo</u>k', raw: 'hook', isCorrect: false },
      { text: 'w<u>oo</u>d', raw: 'wood', isCorrect: false }
    ],
    explanation: '<strong>food</strong> /fuːd/ có phần gạch chân phát âm là /uː/. Các từ còn lại phát âm là /ʊ/: foot /fʊt/, hook /hʊk/, wood /wʊd/.'
  },
  {
    id: 'en_ck1_2',
    exKey: 'ex1',
    exTitle: 'Ex 1: Phát âm (10 câu)',
    isAudioQuiz: true,
    questionText: '2. Choose the word whose underlined part differs from the other three in pronunciation:',
    options: [
      { text: 'gr<u>ou</u>p', raw: 'group', isCorrect: true },
      { text: 'sh<u>ou</u>ld', raw: 'should', isCorrect: false },
      { text: 'w<u>ou</u>ld', raw: 'would', isCorrect: false },
      { text: 'c<u>ou</u>ld', raw: 'could', isCorrect: false }
    ],
    explanation: '<strong>group</strong> /ɡruːp/ phát âm là /uː/. Các từ should /ʃʊd/, would /wʊd/, could /kʊd/ phát âm là /ʊ/.'
  },
  {
    id: 'en_ck1_3',
    exKey: 'ex1',
    exTitle: 'Ex 1: Phát âm (10 câu)',
    isAudioQuiz: true,
    questionText: '3. Choose the word whose underlined part differs from the other three in pronunciation:',
    options: [
      { text: 's<u>i</u>x', raw: 'six', isCorrect: false },
      { text: 'm<u>i</u>x', raw: 'mix', isCorrect: false },
      { text: 'm<u>i</u>ss', raw: 'miss', isCorrect: false },
      { text: 'm<u>i</u>nd', raw: 'mind', isCorrect: true }
    ],
    explanation: '<strong>mind</strong> /maɪnd/ có chữ "i" phát âm là /aɪ/. Các từ six /sɪks/, mix /mɪks/, miss /mɪs/ phát âm là /ɪ/.'
  },
  {
    id: 'en_ck1_4',
    exKey: 'ex1',
    exTitle: 'Ex 1: Phát âm (10 câu)',
    isAudioQuiz: true,
    questionText: '4. Choose the word whose underlined part differs from the other three in pronunciation:',
    options: [
      { text: 'vill<u>a</u>ge', raw: 'village', isCorrect: false },
      { text: 'dam<u>a</u>ge', raw: 'damage', isCorrect: false },
      { text: 'cott<u>a</u>ge', raw: 'cottage', isCorrect: false },
      { text: 'teen<u>a</u>ge', raw: 'teenage', isCorrect: true }
    ],
    explanation: '<strong>teenage</strong> /ˈtiːneɪdʒ/ có chữ "a" gạch chân phát âm là /eɪ/. Các từ village /ˈvɪlɪdʒ/, damage /ˈdæmɪdʒ/, cottage /ˈkɒtɪdʒ/ đều phát âm là /ɪ/.'
  },
  {
    id: 'en_ck1_5',
    exKey: 'ex1',
    exTitle: 'Ex 1: Phát âm (10 câu)',
    isAudioQuiz: true,
    questionText: '5. Choose the word whose underlined part differs from the other three in pronunciation:',
    options: [
      { text: '<u>a</u>partment', raw: 'apartment', isCorrect: false },
      { text: '<u>a</u>fraid', raw: 'afraid', isCorrect: false },
      { text: 'n<u>a</u>tion', raw: 'nation', isCorrect: true },
      { text: 'banan<u>a</u>', raw: 'banana', isCorrect: false }
    ],
    explanation: '<strong>nation</strong> /ˈneɪʃn/ có chữ "a" phát âm là /eɪ/. Các từ apartment /əˈpɑːtmənt/, afraid /əˈfreɪd/, banana /bəˈnɑːnə/ có chữ "a" gạch chân phát âm là /ə/.'
  },
  {
    id: 'en_ck1_6',
    exKey: 'ex1',
    exTitle: 'Ex 1: Phát âm (10 câu)',
    isAudioQuiz: true,
    questionText: '6. Choose the word whose underlined part differs from the other three in pronunciation:',
    options: [
      { text: 'av<u>oi</u>d', raw: 'avoid', isCorrect: false },
      { text: 'tort<u>oi</u>se', raw: 'tortoise', isCorrect: true },
      { text: 'ch<u>oi</u>ce', raw: 'choice', isCorrect: false },
      { text: 'n<u>oi</u>sy', raw: 'noisy', isCorrect: false }
    ],
    explanation: '<strong>tortoise</strong> /ˈtɔːtəs/ có phần gạch chân phát âm là /ə/. Các từ avoid /əˈvɔɪd/, choice /tʃɔɪs/, noisy /ˈnɔɪzi/ phát âm là /ɔɪ/.'
  },
  {
    id: 'en_ck1_7',
    exKey: 'ex1',
    exTitle: 'Ex 1: Phát âm (10 câu)',
    isAudioQuiz: true,
    questionText: '7. Choose the word whose underlined part differs from the other three in pronunciation:',
    options: [
      { text: '<u>k</u>nock', raw: 'knock', isCorrect: true },
      { text: '<u>k</u>ey', raw: 'key', isCorrect: false },
      { text: 'poc<u>k</u>et', raw: 'pocket', isCorrect: false },
      { text: 'mil<u>k</u>', raw: 'milk', isCorrect: false }
    ],
    explanation: '<strong>knock</strong> /nɒk/ có âm "k" đứng trước "n" là âm câm. Các từ key /kiː/, pocket /ˈpɒkɪt/, milk /mɪlk/ đều phát âm là /k/.'
  },
  {
    id: 'en_ck1_8',
    exKey: 'ex1',
    exTitle: 'Ex 1: Phát âm (10 câu)',
    isAudioQuiz: true,
    questionText: '8. Choose the word whose underlined part differs from the other three in pronunciation:',
    options: [
      { text: '<u>qu</u>een', raw: 'queen', isCorrect: false },
      { text: 's<u>qu</u>are', raw: 'square', isCorrect: false },
      { text: '<u>qu</u>eue', raw: 'queue', isCorrect: true },
      { text: '<u>qu</u>ick', raw: 'quick', isCorrect: false }
    ],
    explanation: '<strong>queue</strong> /kjuː/ có "qu" phát âm là /k/ (theo sau là /juː/). Các từ queen /kwiːn/, square /skweər/, quick /kwɪk/ phát âm là /kw/.'
  },
  {
    id: 'en_ck1_9',
    exKey: 'ex1',
    exTitle: 'Ex 1: Phát âm (10 câu)',
    isAudioQuiz: true,
    questionText: '9. Choose the word whose underlined part differs from the other three in pronunciation:',
    options: [
      { text: '<u>c</u>arrot', raw: 'carrot', isCorrect: false },
      { text: '<u>c</u>ity', raw: 'city', isCorrect: true },
      { text: '<u>c</u>ake', raw: 'cake', isCorrect: false },
      { text: '<u>c</u>lass', raw: 'class', isCorrect: false }
    ],
    explanation: '<strong>city</strong> /ˈsɪti/ có chữ "c" phát âm là /s/ (đứng trước i/e/y). Các từ carrot /ˈkærət/, cake /keɪk/, class /klɑːs/ phát âm là /k/.'
  },
  {
    id: 'en_ck1_10',
    exKey: 'ex1',
    exTitle: 'Ex 1: Phát âm (10 câu)',
    isAudioQuiz: true,
    questionText: '10. Choose the word whose underlined part differs from the other three in pronunciation:',
    options: [
      { text: '<u>n</u>ormal', raw: 'normal', isCorrect: false },
      { text: '<u>n</u>ame', raw: 'name', isCorrect: false },
      { text: 'mo<u>n</u>ey', raw: 'money', isCorrect: false },
      { text: 'mo<u>n</u>key', raw: 'monkey', isCorrect: true }
    ],
    explanation: '<strong>monkey</strong> /ˈmʌŋki/ có chữ "n" đứng trước âm /k/ phát âm là phụ âm mũi /ŋ/. Các từ normal, name, money phát âm là /n/.'
  },

  // =========================================================================
  // EXERCISE 2: PRIMARY STRESS (15 CÂU - TRANG 2–3)
  // =========================================================================
  {
    id: 'en_ck1_11',
    exKey: 'ex2',
    exTitle: 'Ex 2: Trọng âm (15 câu)',
    isAudioQuiz: true,
    questionText: '1. Choose the word that differs from the other three in the position of the primary stress:',
    options: [
      { text: 'ancestor', raw: 'ancestor', isCorrect: false },
      { text: 'curious', raw: 'curious', isCorrect: false },
      { text: 'heritage', raw: 'heritage', isCorrect: false },
      { text: 'tradition', raw: 'tradition', isCorrect: true }
    ],
    explanation: '<strong>tradition</strong> /trəˈdɪʃn/ trọng âm âm tiết 2 (từ tận cùng bằng -ion). ancestor /ˈænsestər/, curious /ˈkjʊəriəs/, heritage /ˈherɪtɪdʒ/ trọng âm âm tiết 1.'
  },
  {
    id: 'en_ck1_12',
    exKey: 'ex2',
    exTitle: 'Ex 2: Trọng âm (15 câu)',
    isAudioQuiz: true,
    questionText: '2. Choose the word that differs from the other three in the position of the primary stress:',
    options: [
      { text: 'buffalo', raw: 'buffalo', isCorrect: false },
      { text: 'recognize', raw: 'recognize', isCorrect: false },
      { text: 'convenient', raw: 'convenient', isCorrect: true },
      { text: 'cultural', raw: 'cultural', isCorrect: false }
    ],
    explanation: '<strong>convenient</strong> /kənˈviːniənt/ trọng âm âm tiết 2. Các từ buffalo /ˈbʌfələʊ/, recognize /ˈrekəɡnaɪz/, cultural /ˈkʌltʃərəl/ trọng âm âm tiết 1.'
  },
  {
    id: 'en_ck1_13',
    exKey: 'ex2',
    exTitle: 'Ex 2: Trọng âm (15 câu)',
    isAudioQuiz: true,
    questionText: '3. Choose the word that differs from the other three in the position of the primary stress:',
    options: [
      { text: 'harmful', raw: 'harmful', isCorrect: false },
      { text: 'slowly', raw: 'slowly', isCorrect: false },
      { text: 'cloudy', raw: 'cloudy', isCorrect: false },
      { text: 'unique', raw: 'unique', isCorrect: true }
    ],
    explanation: '<strong>unique</strong> /juːˈniːk/ trọng âm âm tiết 2. Các từ harmful /ˈhɑːmfl/, slowly /ˈsləʊli/, cloudy /ˈklaʊdi/ trọng âm âm tiết 1.'
  },
  {
    id: 'en_ck1_14',
    exKey: 'ex2',
    exTitle: 'Ex 2: Trọng âm (15 câu)',
    isAudioQuiz: true,
    questionText: '4. Choose the word that differs from the other three in the position of the primary stress:',
    options: [
      { text: 'worship', raw: 'worship', isCorrect: true },
      { text: 'belong', raw: 'belong', isCorrect: false },
      { text: 'enjoy', raw: 'enjoy', isCorrect: false },
      { text: 'behave', raw: 'behave', isCorrect: false }
    ],
    explanation: '<strong>worship</strong> /ˈwɜːʃɪp/ trọng âm âm tiết 1. Các động từ 2 âm tiết belong /bɪˈlɒŋ/, enjoy /ɪnˈdʒɔɪ/, behave /bɪˈheɪv/ trọng âm âm tiết 2.'
  },
  {
    id: 'en_ck1_15',
    exKey: 'ex2',
    exTitle: 'Ex 2: Trọng âm (15 câu)',
    isAudioQuiz: true,
    questionText: '5. Choose the word that differs from the other three in the position of the primary stress:',
    options: [
      { text: 'holiday', raw: 'holiday', isCorrect: false },
      { text: 'decorate', raw: 'decorate', isCorrect: false },
      { text: 'offering', raw: 'offering', isCorrect: false },
      { text: 'develop', raw: 'develop', isCorrect: true }
    ],
    explanation: '<strong>develop</strong> /dɪˈveləp/ trọng âm âm tiết 2. Các từ holiday /ˈhɒlədeɪ/, decorate /ˈdekəreɪt/, offering /ˈɒfərɪŋ/ trọng âm âm tiết 1.'
  },
  {
    id: 'en_ck1_16',
    exKey: 'ex2',
    exTitle: 'Ex 2: Trọng âm (15 câu)',
    isAudioQuiz: true,
    questionText: '6. Choose the word that differs from the other three in the position of the primary stress:',
    options: [
      { text: 'origami', raw: 'origami', isCorrect: true },
      { text: 'responsible', raw: 'responsible', isCorrect: false },
      { text: 'minority', raw: 'minority', isCorrect: false },
      { text: 'enjoyable', raw: 'enjoyable', isCorrect: false }
    ],
    explanation: '<strong>origami</strong> /ˌɒrɪˈɡɑːmi/ trọng âm âm tiết 3. Các từ responsible /rɪˈspɒnsəbl/, minority /maɪˈnɒrəti/, enjoyable /ɪnˈdʒɔɪəbl/ trọng âm âm tiết 2.'
  },
  {
    id: 'en_ck1_17',
    exKey: 'ex2',
    exTitle: 'Ex 2: Trọng âm (15 câu)',
    isAudioQuiz: true,
    questionText: '7. Choose the word that differs from the other three in the position of the primary stress:',
    options: [
      { text: 'laughter', raw: 'laughter', isCorrect: false },
      { text: 'prepare', raw: 'prepare', isCorrect: true },
      { text: 'chopstick', raw: 'chopstick', isCorrect: false },
      { text: 'heaven', raw: 'heaven', isCorrect: false }
    ],
    explanation: '<strong>prepare</strong> /prɪˈpeər/ trọng âm âm tiết 2. Các từ laughter /ˈlɑːftər/, chopstick /ˈtʃɒpstɪk/, heaven /ˈhevn/ trọng âm âm tiết 1.'
  },
  {
    id: 'en_ck1_18',
    exKey: 'ex2',
    exTitle: 'Ex 2: Trọng âm (15 câu)',
    isAudioQuiz: true,
    questionText: '8. Choose the word that differs from the other three in the position of the primary stress:',
    options: [
      { text: 'popular', raw: 'popular', isCorrect: false },
      { text: 'animal', raw: 'animal', isCorrect: false },
      { text: 'overlook', raw: 'overlook', isCorrect: true },
      { text: 'snowboarding', raw: 'snowboarding', isCorrect: false }
    ],
    explanation: '<strong>overlook</strong> /ˌəʊvəˈlʊk/ trọng âm âm tiết 3. Các từ popular /ˈpɒpjələr/, animal /ˈænɪml/, snowboarding /ˈsnəʊbɔːdɪŋ/ trọng âm âm tiết 1.'
  },
  {
    id: 'en_ck1_19',
    exKey: 'ex2',
    exTitle: 'Ex 2: Trọng âm (15 câu)',
    isAudioQuiz: true,
    questionText: '9. Choose the word that differs from the other three in the position of the primary stress:',
    options: [
      { text: 'account', raw: 'account', isCorrect: false },
      { text: 'bully', raw: 'bully', isCorrect: true },
      { text: 'discuss', raw: 'discuss', isCorrect: false },
      { text: 'upload', raw: 'upload', isCorrect: false }
    ],
    explanation: '<strong>bully</strong> /ˈbʊli/ trọng âm âm tiết 1. Các từ account /əˈkaʊnt/, discuss /dɪˈskʌs/, upload (động từ) /ˌʌpˈləʊd/ trọng âm âm tiết 2.'
  },
  {
    id: 'en_ck1_20',
    exKey: 'ex2',
    exTitle: 'Ex 2: Trọng âm (15 câu)',
    isAudioQuiz: true,
    questionText: '10. Choose the word that differs from the other three in the position of the primary stress:',
    options: [
      { text: 'forum', raw: 'forum', isCorrect: false },
      { text: 'pressure', raw: 'pressure', isCorrect: false },
      { text: 'teamwork', raw: 'teamwork', isCorrect: false },
      { text: 'prepare', raw: 'prepare', isCorrect: true }
    ],
    explanation: '<strong>prepare</strong> /prɪˈpeər/ trọng âm âm tiết 2. Các danh từ forum /ˈfɔːrəm/, pressure /ˈpreʃər/, teamwork /ˈtiːmwɜːk/ trọng âm âm tiết 1.'
  },
  {
    id: 'en_ck1_21',
    exKey: 'ex2',
    exTitle: 'Ex 2: Trọng âm (15 câu)',
    isAudioQuiz: true,
    questionText: '11. Choose the word that differs from the other three in the position of the primary stress:',
    options: [
      { text: 'connect', raw: 'connect', isCorrect: false },
      { text: 'avoid', raw: 'avoid', isCorrect: false },
      { text: 'focus', raw: 'focus', isCorrect: true },
      { text: 'mature', raw: 'mature', isCorrect: false }
    ],
    explanation: '<strong>focus</strong> /ˈfəʊkəs/ trọng âm âm tiết 1. Các từ connect /kəˈnekt/, avoid /əˈvɔɪd/, mature /məˈtʃʊər/ trọng âm âm tiết 2.'
  },
  {
    id: 'en_ck1_22',
    exKey: 'ex2',
    exTitle: 'Ex 2: Trọng âm (15 câu)',
    isAudioQuiz: true,
    questionText: '12. Choose the word that differs from the other three in the position of the primary stress:',
    options: [
      { text: 'cattle', raw: 'cattle', isCorrect: false },
      { text: 'ferry', raw: 'ferry', isCorrect: false },
      { text: 'harvest', raw: 'harvest', isCorrect: false },
      { text: 'explore', raw: 'explore', isCorrect: true }
    ],
    explanation: '<strong>explore</strong> /ɪkˈsplɔːr/ trọng âm âm tiết 2. Các từ cattle /ˈkætl/, ferry /ˈferi/, harvest /ˈhɑːvɪst/ trọng âm âm tiết 1.'
  },
  {
    id: 'en_ck1_23',
    exKey: 'ex2',
    exTitle: 'Ex 2: Trọng âm (15 câu)',
    isAudioQuiz: true,
    questionText: '13. Choose the word that differs from the other three in the position of the primary stress:',
    options: [
      { text: 'festival', raw: 'festival', isCorrect: false },
      { text: 'contestant', raw: 'contestant', isCorrect: true },
      { text: 'atmosphere', raw: 'atmosphere', isCorrect: false },
      { text: 'family', raw: 'family', isCorrect: false }
    ],
    explanation: '<strong>contestant</strong> /kənˈtestənt/ trọng âm âm tiết 2. Các từ festival /ˈfestɪvl/, atmosphere /ˈætməsfɪər/, family /ˈfæməli/ trọng âm âm tiết 1.'
  },
  {
    id: 'en_ck1_24',
    exKey: 'ex2',
    exTitle: 'Ex 2: Trọng âm (15 câu)',
    isAudioQuiz: true,
    questionText: '14. Choose the word that differs from the other three in the position of the primary stress:',
    options: [
      { text: 'village', raw: 'village', isCorrect: true },
      { text: 'bamboo', raw: 'bamboo', isCorrect: false },
      { text: 'away', raw: 'away', isCorrect: false },
      { text: 'obey', raw: 'obey', isCorrect: false }
    ],
    explanation: '<strong>village</strong> /ˈvɪlɪdʒ/ trọng âm âm tiết 1. Các từ bamboo /ˌbæmˈbuː/, away /əˈweɪ/, obey /əˈbeɪ/ trọng âm âm tiết 2.'
  },
  {
    id: 'en_ck1_25',
    exKey: 'ex2',
    exTitle: 'Ex 2: Trọng âm (15 câu)',
    isAudioQuiz: true,
    questionText: '15. Choose the word that differs from the other three in the position of the primary stress:',
    options: [
      { text: 'custom', raw: 'custom', isCorrect: false },
      { text: 'worship', raw: 'worship', isCorrect: false },
      { text: 'maintain', raw: 'maintain', isCorrect: true },
      { text: 'midnight', raw: 'midnight', isCorrect: false }
    ],
    explanation: '<strong>maintain</strong> /meɪnˈteɪn/ trọng âm âm tiết 2. Các từ custom /ˈkʌstəm/, worship /ˈwɜːʃɪp/, midnight /ˈmɪdnaɪt/ trọng âm âm tiết 1.'
  },

  // =========================================================================
  // EXERCISE 3: GRAMMAR & VOCABULARY (50 CÂU - TRANG 3–4)
  // =========================================================================
  {
    id: 'en_ck1_26',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '1. Antony drives _________ his brother.',
    options: [
      { text: 'more careful than', isCorrect: false },
      { text: 'more carefully than', isCorrect: true },
      { text: 'more carefully', isCorrect: false },
      { text: 'as careful as', isCorrect: false }
    ],
    explanation: 'Động từ thường "drives" cần trạng từ "carefully" bổ nghĩa; câu có so sánh hơn với "his brother" nên dùng <strong>more carefully than</strong>.'
  },
  {
    id: 'en_ck1_27',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '2. _________, the Vietnamese prepare offerings to worship their ancestors during Tet.',
    options: [
      { text: 'Traditionally', isCorrect: true },
      { text: 'Traditional', isCorrect: false },
      { text: 'Tradition', isCorrect: false },
      { text: 'Traditions', isCorrect: false }
    ],
    explanation: 'Vị trí đầu câu trước dấu phẩy để bổ nghĩa cho cả mệnh đề cần trạng từ <strong>Traditionally</strong> (theo truyền thống).'
  },
  {
    id: 'en_ck1_28',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '3. She can sing well; _________, she can’t dance.',
    options: [
      { text: 'and', isCorrect: false },
      { text: 'however', isCorrect: true },
      { text: 'but', isCorrect: false },
      { text: 'therefore', isCorrect: false }
    ],
    explanation: 'Hai mệnh đề mang nghĩa tương phản nhau (hát hay >< không biết nhảy) và có dấu chấm phẩy phía trước, dấu phẩy phía sau nên dùng trạng từ liên kết <strong>however</strong>.'
  },
  {
    id: 'en_ck1_29',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '4. It is _________ in the city than it is in the countryside.',
    options: [
      { text: 'noisily', isCorrect: false },
      { text: 'more noisier', isCorrect: false },
      { text: 'noisier', isCorrect: true },
      { text: 'noisy', isCorrect: false }
    ],
    explanation: 'Sau động từ to-be "is" và trước "than" dùng tính từ so sánh hơn. Tính từ 2 âm tiết tận cùng "-y" (noisy) đổi thành <strong>noisier</strong>.'
  },
  {
    id: 'en_ck1_30',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '5. My dad doesn’t mind _________ my mom from work every day.',
    options: [
      { text: 'pick up', isCorrect: false },
      { text: 'picked up', isCorrect: false },
      { text: 'picking up', isCorrect: true },
      { text: 'picks up', isCorrect: false }
    ],
    explanation: 'Cấu trúc: <strong>not mind + V-ing</strong> (không ngại làm gì).'
  },
  {
    id: 'en_ck1_31',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '6. Parents in my village don’t _________ much pressure on their children to do well at school.',
    options: [
      { text: 'put', isCorrect: true },
      { text: 'take', isCorrect: false },
      { text: 'hold', isCorrect: false },
      { text: 'keep', isCorrect: false }
    ],
    explanation: 'Cụm từ cố định (collocation): <strong>put pressure on somebody</strong> (gây áp lực lên ai).'
  },
  {
    id: 'en_ck1_32',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '7. Daisy is _________ social media. She spends lots of time on Facebook and Instagram.',
    options: [
      { text: 'tired of', isCorrect: false },
      { text: 'bored with', isCorrect: false },
      { text: 'addicted to', isCorrect: true },
      { text: 'afraid of', isCorrect: false }
    ],
    explanation: '<strong>be addicted to sth</strong>: nghiện cái gì (dành rất nhiều thời gian trên Facebook và Instagram).'
  },
  {
    id: 'en_ck1_33',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '8. The lion dance is a traditional _________ often seen during Tet.',
    options: [
      { text: 'perform', isCorrect: false },
      { text: 'performance', isCorrect: true },
      { text: 'performer', isCorrect: false },
      { text: 'performative', isCorrect: false }
    ],
    explanation: 'Sau mạo từ "a" và tính từ "traditional" cần danh từ chỉ màn trình diễn: <strong>performance</strong>.'
  },
  {
    id: 'en_ck1_34',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '9. Phong has to study harder; otherwise, he may _________ the exam.',
    options: [
      { text: 'fail', isCorrect: true },
      { text: 'pass', isCorrect: false },
      { text: 'take', isCorrect: false },
      { text: 'give', isCorrect: false }
    ],
    explanation: '"Phong phải học chăm chỉ hơn; nếu không, cậu ấy có thể <strong>trượt (fail)</strong> kì thi."'
  },
  {
    id: 'en_ck1_35',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '10. She is very _________, so don’t comment on her new hair.',
    options: [
      { text: 'sensitive', isCorrect: true },
      { text: 'kind', isCorrect: false },
      { text: 'beautiful', isCorrect: false },
      { text: 'active', isCorrect: false }
    ],
    explanation: '<strong>sensitive</strong> (nhạy cảm): "Cô ấy rất nhạy cảm, vì vậy đừng bình luận về kiểu tóc mới của cô ấy."'
  },
  {
    id: 'en_ck1_36',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '11. Mi wants to have more friends, but she doesn’t connect _________ with others.',
    options: [
      { text: 'good', isCorrect: false },
      { text: 'well', isCorrect: true },
      { text: 'bad', isCorrect: false },
      { text: 'badly', isCorrect: false }
    ],
    explanation: 'Động từ "connect" cần trạng từ bổ nghĩa: <strong>connect well with others</strong> (kết nối tốt với mọi người).'
  },
  {
    id: 'en_ck1_37',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '12. Minh has _________ problems with his schoolwork.',
    options: [
      { text: 'some', isCorrect: true },
      { text: 'a', isCorrect: false },
      { text: 'any', isCorrect: false },
      { text: 'an', isCorrect: false }
    ],
    explanation: 'Đây là câu khẳng định và "problems" là danh từ đếm được số nhiều nên dùng <strong>some</strong>.'
  },
  {
    id: 'en_ck1_38',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '13. Mark is hard working; _________, he usually gets high scores on exams.',
    options: [
      { text: 'so', isCorrect: false },
      { text: 'so that', isCorrect: false },
      { text: 'however', isCorrect: false },
      { text: 'therefore', isCorrect: true }
    ],
    explanation: 'Chỉ kết quả và đứng giữa dấu ";" và "," nên dùng trạng từ liên kết <strong>therefore</strong> (vì vậy).'
  },
  {
    id: 'en_ck1_39',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '14. The Khmer mostly _________ their living from weaving and fishing.',
    options: [
      { text: 'earns', isCorrect: false },
      { text: 'will earn', isCorrect: false },
      { text: 'is earning', isCorrect: false },
      { text: 'earn', isCorrect: true }
    ],
    explanation: 'Chủ ngữ "The Khmer" (người Khmer) là danh từ tập hợp số nhiều, câu diễn tả sự thật thường ngày nên chia động từ nguyên thể <strong>earn</strong>.'
  },
  {
    id: 'en_ck1_40',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '15. My sister enjoys _________. She usually walks around the mall, but not buying anything.',
    options: [
      { text: 'going fishing', isCorrect: false },
      { text: 'making models', isCorrect: false },
      { text: 'window shopping', isCorrect: true },
      { text: 'doing DIY', isCorrect: false }
    ],
    explanation: '<strong>window shopping</strong>: đi dạo ngắm đồ ở trung tâm thương mại mà không mua gì.'
  },
  {
    id: 'en_ck1_41',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '16. He became internationally famous _________ his novels.',
    options: [
      { text: 'for', isCorrect: true },
      { text: 'in', isCorrect: false },
      { text: 'with', isCorrect: false },
      { text: 'to', isCorrect: false }
    ],
    explanation: 'Cấu trúc: <strong>be famous for sth</strong> (nổi tiếng về điều gì).'
  },
  {
    id: 'en_ck1_42',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '17. People in the mountains live close to _________ nature.',
    options: [
      { text: 'a', isCorrect: false },
      { text: 'an', isCorrect: false },
      { text: 'the', isCorrect: false },
      { text: 'X', isCorrect: true }
    ],
    explanation: '<strong>nature</strong> (thiên nhiên nói chung) là danh từ không đếm được, không dùng mạo từ (zero article - X): <em>live close to nature</em>.'
  },
  {
    id: 'en_ck1_43',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '18. The _________ house is a place where villagers gather for festivals and rituals.',
    options: [
      { text: 'terraced', isCorrect: false },
      { text: 'splendid', isCorrect: false },
      { text: 'communal', isCorrect: true },
      { text: 'thatched', isCorrect: false }
    ],
    explanation: '<strong>communal house</strong> (nhà rông / nhà sinh hoạt cộng đồng) là nơi dân làng tụ họp dịp lễ hội và nghi lễ.'
  },
  {
    id: 'en_ck1_44',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '19. They have _________ antique furniture.',
    options: [
      { text: 'a', isCorrect: false },
      { text: 'many', isCorrect: false },
      { text: 'a few', isCorrect: false },
      { text: 'a lot of', isCorrect: true }
    ],
    explanation: '<strong>furniture</strong> (đồ nội thất) là danh từ không đếm được nên không dùng a/many/a few mà dùng <strong>a lot of</strong>.'
  },
  {
    id: 'en_ck1_45',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '20. “_________ can we find the most beautiful terraced fields?” – In Mu Cang Chai.',
    options: [
      { text: 'What', isCorrect: false },
      { text: 'Where', isCorrect: true },
      { text: 'Who', isCorrect: false },
      { text: 'When', isCorrect: false }
    ],
    explanation: 'Câu trả lời chỉ địa điểm ("In Mu Cang Chai") nên từ để hỏi là <strong>Where</strong> (Ở đâu).'
  },
  {
    id: 'en_ck1_46',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '21. _________ ethnic groups are there in Viet Nam?',
    options: [
      { text: 'How many', isCorrect: true },
      { text: 'How much', isCorrect: false },
      { text: 'How often', isCorrect: false },
      { text: 'How long', isCorrect: false }
    ],
    explanation: '<strong>ethnic groups</strong> là danh từ đếm được số nhiều nên hỏi số lượng bằng <strong>How many</strong>.'
  },
  {
    id: 'en_ck1_47',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '22. _________ Jrai decorate houses for _________ dead with a lot of wooden statues.',
    options: [
      { text: 'The/ X', isCorrect: false },
      { text: 'The/ a', isCorrect: false },
      { text: 'A/ the', isCorrect: false },
      { text: 'The/ the', isCorrect: true }
    ],
    explanation: 'Dùng <strong>The</strong> trước tên một dân tộc (<em>The Jrai</em>) và dùng <strong>the + tính từ</strong> để chỉ nhóm người (<em>the dead</em>: người đã khuất).'
  },
  {
    id: 'en_ck1_48',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '23. If you have any spare milk, could you give me _________?',
    options: [
      { text: 'a few', isCorrect: false },
      { text: 'a little', isCorrect: true },
      { text: 'any', isCorrect: false },
      { text: 'many', isCorrect: false }
    ],
    explanation: '<strong>milk</strong> là danh từ không đếm được và đây là lời đề nghị lịch sự ("could you give me...") nên dùng <strong>a little</strong> (một ít).'
  },
  {
    id: 'en_ck1_49',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '24. _________ I was tired, I tried to finish my homework.',
    options: [
      { text: 'Moreover', isCorrect: false },
      { text: 'Therefore', isCorrect: false },
      { text: 'Although', isCorrect: true },
      { text: 'However', isCorrect: false }
    ],
    explanation: 'Hai vế đối lập nối thành câu phức không có dấu chấm phẩy, dùng liên từ phụ thuộc <strong>Although</strong> (Mặc dù).'
  },
  {
    id: 'en_ck1_50',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '25. Travelling by car is _________ than travelling by plane.',
    options: [
      { text: 'slower', isCorrect: true },
      { text: 'slowest', isCorrect: false },
      { text: 'more slow', isCorrect: false },
      { text: 'more slower', isCorrect: false }
    ],
    explanation: 'So sánh hơn của tính từ ngắn "slow" là <strong>slower</strong>.'
  },
  {
    id: 'en_ck1_51',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '26. You can go to the city center either by bus _________ by train.',
    options: [
      { text: 'because', isCorrect: false },
      { text: 'or', isCorrect: true },
      { text: 'and', isCorrect: false },
      { text: 'either', isCorrect: false }
    ],
    explanation: 'Cặp liên từ tương quan: <strong>either ... or ...</strong> (hoặc ... hoặc ...).'
  },
  {
    id: 'en_ck1_52',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '27. They love _________ with their friends.',
    options: [
      { text: 'eat out', isCorrect: false },
      { text: 'ate out', isCorrect: false },
      { text: 'having eaten', isCorrect: false },
      { text: 'to eat out', isCorrect: true }
    ],
    explanation: 'Động từ <strong>love + to V / V-ing</strong>. Trong 4 đáp án chỉ có <strong>to eat out</strong> là đúng ngữ pháp.'
  },
  {
    id: 'en_ck1_53',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '28. During the Lunar New Year, Vietnamese people decorate their houses _________ colorful flowers and banners.',
    options: [
      { text: 'on', isCorrect: false },
      { text: 'by', isCorrect: false },
      { text: 'of', isCorrect: false },
      { text: 'with', isCorrect: true }
    ],
    explanation: 'Cấu trúc: <strong>decorate sth with sth</strong> (trang trí cái gì bằng cái gì).'
  },
  {
    id: 'en_ck1_54',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '29. Each ethnic group in Viet Nam has _________ own distinct culture, including music, dance, and art.',
    options: [
      { text: 'our', isCorrect: false },
      { text: 'its', isCorrect: true },
      { text: 'his', isCorrect: false },
      { text: 'their', isCorrect: false }
    ],
    explanation: 'Chủ ngữ "Each ethnic group" là danh từ số ít chỉ vật/tập thể, nên tính từ sở hữu tương ứng là <strong>its</strong>.'
  },
  {
    id: 'en_ck1_55',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '30. Many ethnic minority groups in Viet Nam have their own unique _________ instruments, such as the K’ni, a wind instrument used by the Jrai people.',
    options: [
      { text: 'music', isCorrect: false },
      { text: 'musician', isCorrect: false },
      { text: 'musical', isCorrect: true },
      { text: 'musically', isCorrect: false }
    ],
    explanation: 'Cụm danh từ chuẩn: <strong>musical instruments</strong> (nhạc cụ).'
  },
  {
    id: 'en_ck1_56',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '31. He was hungry; _________, he ate two bowls of rice.',
    options: [
      { text: 'therefore', isCorrect: true },
      { text: 'however', isCorrect: false },
      { text: 'otherwise', isCorrect: false },
      { text: 'furthermore', isCorrect: false }
    ],
    explanation: 'Quan hệ nguyên nhân – kết quả ("anh ấy đói; vì vậy, anh ấy ăn 2 bát cơm"), chọn <strong>therefore</strong>.'
  },
  {
    id: 'en_ck1_57',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '32. You should drive carefully; _________, you may cause an accident.',
    options: [
      { text: 'however', isCorrect: false },
      { text: 'but', isCorrect: false },
      { text: 'otherwise', isCorrect: true },
      { text: 'therefore', isCorrect: false }
    ],
    explanation: '<strong>otherwise</strong> (nếu không thì): "Bạn nên lái xe cẩn thận; nếu không, bạn có thể gây tai nạn."'
  },
  {
    id: 'en_ck1_58',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '33. They detest _________ so early in the morning.',
    options: [
      { text: 'getting up', isCorrect: true },
      { text: 'get up', isCorrect: false },
      { text: 'to get up', isCorrect: false },
      { text: 'gets up', isCorrect: false }
    ],
    explanation: 'Động từ chỉ sự ghét <strong>detest + V-ing</strong> (rất ghét làm gì).'
  },
  {
    id: 'en_ck1_59',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '34. In the mountains, there is not _________ land for growing crops.',
    options: [
      { text: 'a lot', isCorrect: false },
      { text: 'little', isCorrect: false },
      { text: 'many', isCorrect: false },
      { text: 'much', isCorrect: true }
    ],
    explanation: '<strong>land</strong> là danh từ không đếm được và câu ở thể phủ định ("there is not...") nên dùng <strong>much</strong>.'
  },
  {
    id: 'en_ck1_60',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '35. _________ you _________ the Khmer’s Moon Worship Festival last year?',
    options: [
      { text: 'Did – attend', isCorrect: true },
      { text: 'Do – attend', isCorrect: false },
      { text: 'Will – attend', isCorrect: false },
      { text: 'Are – attending', isCorrect: false }
    ],
    explanation: 'Trạng từ thời gian quá khứ "last year" nên dùng câu hỏi thì Quá khứ đơn: <strong>Did + S + V(nguyên thể)</strong>.'
  },
  {
    id: 'en_ck1_61',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '36. Stilt houses are made from natural materials _________ wood, bamboo, and leaves.',
    options: [
      { text: 'than', isCorrect: false },
      { text: 'like', isCorrect: true },
      { text: 'such', isCorrect: false },
      { text: 'same', isCorrect: false }
    ],
    explanation: 'Dùng giới từ <strong>like</strong> (= such as: như là) để liệt kê ví dụ.'
  },
  {
    id: 'en_ck1_62',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '37. Mai can draw _________ than her classmates.',
    options: [
      { text: 'beautifully', isCorrect: false },
      { text: 'more beautifully', isCorrect: true },
      { text: 'beautiful', isCorrect: false },
      { text: 'more beautiful', isCorrect: false }
    ],
    explanation: 'Sau động từ thường "draw" dùng so sánh hơn của trạng từ dài: <strong>more beautifully</strong>.'
  },
  {
    id: 'en_ck1_63',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '38. Your table _________ are awful – don’t you know how to use a knife and fork?',
    options: [
      { text: 'gestures', isCorrect: false },
      { text: 'behaviors', isCorrect: false },
      { text: 'manners', isCorrect: true },
      { text: 'postures', isCorrect: false }
    ],
    explanation: 'Cụm từ Unit 5: <strong>table manners</strong> (phép lịch sự / cách cư xử trên bàn ăn).'
  },
  {
    id: 'en_ck1_64',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '39. I know quite _________ people who have had the same problem.',
    options: [
      { text: 'a little', isCorrect: false },
      { text: 'much', isCorrect: false },
      { text: 'a lot', isCorrect: false },
      { text: 'a few', isCorrect: true }
    ],
    explanation: '<strong>people</strong> là danh từ đếm được số nhiều và có cụm cố định <strong>quite a few</strong> (khá nhiều).'
  },
  {
    id: 'en_ck1_65',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '40. I tried to call her, _________ she didn’t answer.',
    options: [
      { text: 'and', isCorrect: false },
      { text: 'or', isCorrect: false },
      { text: 'but', isCorrect: true },
      { text: 'so', isCorrect: false }
    ],
    explanation: 'Hai mệnh đề trái ngược nhau nối với nhau bằng dấu phẩy và liên từ kết hợp <strong>but</strong>.'
  },
  {
    id: 'en_ck1_66',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '41. We _________ tradition by travelling abroad instead of celebrating Tet at home.',
    options: [
      { text: 'looked up', isCorrect: false },
      { text: 'led to', isCorrect: false },
      { text: 'took part', isCorrect: false },
      { text: 'broke with', isCorrect: true }
    ],
    explanation: 'Cụm từ Unit 5: <strong>break with tradition</strong> (phá vỡ thông lệ / làm khác truyền thống).'
  },
  {
    id: 'en_ck1_67',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '42. My sister doesn’t play the piano _________ me.',
    options: [
      { text: 'the same', isCorrect: false },
      { text: 'the best', isCorrect: false },
      { text: 'as well as', isCorrect: true },
      { text: 'better', isCorrect: false }
    ],
    explanation: 'So sánh không bằng với trạng từ: <strong>as well as</strong> (chơi hay bằng).'
  },
  {
    id: 'en_ck1_68',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '43. If good things come to _________ family on _________ first day of the New Year, _________ entire year that follows will also be full of blessings.',
    options: [
      { text: 'the - a - the', isCorrect: false },
      { text: 'Ø - the - an', isCorrect: false },
      { text: 'a - the - the', isCorrect: true },
      { text: 'a - a - an', isCorrect: false }
    ],
    explanation: 'Dùng <strong>a</strong> trước "family" (một gia đình nói chung), <strong>the</strong> trước số thứ tự "first day", và <strong>the</strong> trước "entire year that follows" (đã xác định bởi mệnh đề quan hệ).'
  },
  {
    id: 'en_ck1_69',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '44. Is she interested in _________ books in her leisure time?',
    options: [
      { text: 'reads', isCorrect: false },
      { text: 'reading', isCorrect: true },
      { text: 'to read', isCorrect: false },
      { text: 'read', isCorrect: false }
    ],
    explanation: 'Sau giới từ "in" dùng V-ing: <strong>be interested in + V-ing</strong>.'
  },
  {
    id: 'en_ck1_70',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '45. This is _________ book I’ve ever read.',
    options: [
      { text: 'as interesting as', isCorrect: false },
      { text: 'more interesting', isCorrect: false },
      { text: 'most interesting', isCorrect: false },
      { text: 'the most interesting', isCorrect: true }
    ],
    explanation: 'Với dấu hiệu "I\'ve ever read", dùng so sánh nhất với tính từ dài: <strong>the most interesting</strong>.'
  },
  {
    id: 'en_ck1_71',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '46. We have a tradition of holding a family _________ on the first day of Tet.',
    options: [
      { text: 'reunited', isCorrect: false },
      { text: 'reuniting', isCorrect: false },
      { text: 'reunite', isCorrect: false },
      { text: 'reunion', isCorrect: true }
    ],
    explanation: 'Cụm danh từ cố định Unit 5: <strong>family reunion</strong> (buổi đoàn tụ gia đình).'
  },
  {
    id: 'en_ck1_72',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '47. Many young people don’t _________ walking to school or playing active games.',
    options: [
      { text: 'help', isCorrect: false },
      { text: 'enjoy', isCorrect: true },
      { text: 'suggest', isCorrect: false },
      { text: 'want', isCorrect: false }
    ],
    explanation: 'Về nghĩa và cấu trúc "+ V-ing" ("walking... or playing..."), chỉ <strong>enjoy</strong> phù hợp (nhiều bạn trẻ không thích đi bộ hoặc chơi các trò vận động).'
  },
  {
    id: 'en_ck1_73',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '48. I need to leave for the airport in _________ hour to catch my flight.',
    options: [
      { text: 'a', isCorrect: false },
      { text: 'an', isCorrect: true },
      { text: 'the', isCorrect: false },
      { text: 'X', isCorrect: false }
    ],
    explanation: 'Từ "hour" /ˈaʊər/ có âm "h" câm, bắt đầu bằng nguyên âm nên dùng <strong>an hour</strong>.'
  },
  {
    id: 'en_ck1_74',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '49. The Japanese perform <em>shishi-mai</em> to chase _________ bad spirits and to bring good luck.',
    options: [
      { text: 'with', isCorrect: false },
      { text: 'up', isCorrect: false },
      { text: 'away', isCorrect: true },
      { text: 'to', isCorrect: false }
    ],
    explanation: 'Cụm động từ Unit 5: <strong>chase away</strong> (xua đuổi tà ma / điều xui xẻo).'
  },
  {
    id: 'en_ck1_75',
    exKey: 'ex3',
    exTitle: 'Ex 3: Ngữ pháp & Từ vựng (50 câu)',
    questionText: '50. My new bed is _________ than the old one.',
    options: [
      { text: 'more comfortable', isCorrect: true },
      { text: 'comfortably', isCorrect: false },
      { text: 'more comfortabler', isCorrect: false },
      { text: 'comfortable', isCorrect: false }
    ],
    explanation: 'Sau "is" và trước "than" dùng tính từ so sánh hơn. Tính từ dài "comfortable" dùng <strong>more comfortable</strong>.'
  },

  // =========================================================================
  // EXERCISE 4: COMMUNICATION / EXCHANGES (5 CÂU - TRANG 5)
  // =========================================================================
  {
    id: 'en_ck1_76',
    exKey: 'ex4',
    exTitle: 'Ex 4: Giao tiếp (5 câu)',
    questionText: '1. Linh: ‘Is it true that Y Moan was the greatest pop singer of the Ede?’ – Nga: ‘_________’',
    options: [
      { text: 'To my way of thinking.', isCorrect: false },
      { text: 'How beautiful!', isCorrect: false },
      { text: 'Come on!', isCorrect: false },
      { text: 'Exactly.', isCorrect: true }
    ],
    explanation: 'Để xác nhận đồng tình với câu hỏi Yes/No ("Có đúng là... không?"), đáp án tự nhiên nhất là <strong>Exactly.</strong> (Chính xác).'
  },
  {
    id: 'en_ck1_77',
    exKey: 'ex4',
    exTitle: 'Ex 4: Giao tiếp (5 câu)',
    questionText: '2. Tom: ‘Look at this dish, Nick. It has five colors.’ – Linh: ‘_________’',
    options: [
      { text: 'How nice!', isCorrect: true },
      { text: 'What a shame!', isCorrect: false },
      { text: 'Sounds bad.', isCorrect: false },
      { text: 'Never mind.', isCorrect: false }
    ],
    explanation: 'Câu khen ngợi cảm thán trước món xôi ngũ sắc đẹp mắt: <strong>How nice!</strong> (Thật đẹp/tuyệt làm sao!).'
  },
  {
    id: 'en_ck1_78',
    exKey: 'ex4',
    exTitle: 'Ex 4: Giao tiếp (5 câu)',
    questionText: '3. Van: ‘In some ethnic groups, women play the leading role in the family’ – Tung: ‘_________’',
    options: [
      { text: 'Sounds like great work.', isCorrect: false },
      { text: 'I’m glad you like it.', isCorrect: false },
      { text: 'Wow, that’s surprising!', isCorrect: true },
      { text: 'You’re welcome.', isCorrect: false }
    ],
    explanation: 'Phản hồi bày tỏ sự ngạc nhiên thích thú trước một thông tin văn hóa thú vị: <strong>Wow, that’s surprising!</strong>'
  },
  {
    id: 'en_ck1_79',
    exKey: 'ex4',
    exTitle: 'Ex 4: Giao tiếp (5 câu)',
    questionText: '4. Trang: ‘I have two tickets to a gong performance. Would you like to go?’ – Hanh: ‘_________ What time?’',
    options: [
      { text: 'I would.', isCorrect: false },
      { text: 'Not very good.', isCorrect: false },
      { text: 'Yes, I’d love to.', isCorrect: true },
      { text: 'I don’t agree.', isCorrect: false }
    ],
    explanation: 'Đáp lại lời mời "Would you like to go?" một cách lịch sự, phấn khởi: <strong>Yes, I’d love to.</strong>'
  },
  {
    id: 'en_ck1_80',
    exKey: 'ex4',
    exTitle: 'Ex 4: Giao tiếp (5 câu)',
    questionText: '5. Tom: ‘When is the <em>Ban Flower Festival</em>?’ – My: ‘_________’',
    options: [
      { text: 'In 2025.', isCorrect: false },
      { text: 'About 2 weeks.', isCorrect: false },
      { text: 'Last summer.', isCorrect: false },
      { text: 'In spring.', isCorrect: true }
    ],
    explanation: 'Hỏi về mùa/thời điểm diễn ra lễ hội Hoa Ban hằng năm ở Tây Bắc: <strong>In spring.</strong> (Vào mùa xuân).'
  },

  // =========================================================================
  // EXERCISE 5: CLOZE READING PASSAGES (10 CÂU / 2 ĐOẠN - TRANG 5)
  // =========================================================================
  {
    id: 'en_ck1_81',
    exKey: 'ex5',
    exTitle: 'Ex 5: Đọc điền từ (10 câu)',
    questionText: 'Passage 1 — Choose the word that best fits blank (1):',
    readingContext: `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2">
        <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Đoạn văn 1 (Câu 1–5)</div>
        <p>The <em>rice-cooking</em> festival is held in the yard of a communal house, about one kilometer away from a river. There are three <strong class="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800 border border-indigo-200">(1) _________</strong>: <em>water fetching, fire-making</em> and <em>rice-cooking</em>. The festival lasts one day. In the <em>water-fetching</em> contest, one person from each team has (2) _________ to the river to get water. In the <em>fire-making</em> contest, two team members have to make a fire in a (3) _________ way. They try to rub pieces of bamboo together to make a fire. Six people from each team (4) _________ in the <em>rice-cooking</em> contest. They have to separate the rice grains (5) _________ the husk and then cook the rice.</p>
      </div>
    `,
    options: [
      { text: 'holidays', isCorrect: false },
      { text: 'teams', isCorrect: false },
      { text: 'festivals', isCorrect: false },
      { text: 'competitions', isCorrect: true }
    ],
    explanation: 'Trong lễ hội nấu cơm thi có ba <strong>cuộc thi / phần thi (competitions)</strong>: lấy nước, nhóm lửa và thổi cơm.'
  },
  {
    id: 'en_ck1_82',
    exKey: 'ex5',
    exTitle: 'Ex 5: Đọc điền từ (10 câu)',
    questionText: 'Passage 1 — Choose the word that best fits blank (2):',
    readingContext: `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2">
        <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Đoạn văn 1 (Câu 1–5)</div>
        <p>The <em>rice-cooking</em> festival is held in the yard of a communal house, about one kilometer away from a river. There are three (1) _________: <em>water fetching, fire-making</em> and <em>rice-cooking</em>. The festival lasts one day. In the <em>water-fetching</em> contest, one person from each team has <strong class="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800 border border-indigo-200">(2) _________</strong> to the river to get water. In the <em>fire-making</em> contest, two team members have to make a fire in a (3) _________ way. They try to rub pieces of bamboo together to make a fire. Six people from each team (4) _________ in the <em>rice-cooking</em> contest. They have to separate the rice grains (5) _________ the husk and then cook the rice.</p>
      </div>
    `,
    options: [
      { text: 'to run', isCorrect: true },
      { text: 'run', isCorrect: false },
      { text: 'ran', isCorrect: false },
      { text: 'running', isCorrect: false }
    ],
    explanation: 'Cấu trúc: <strong>have/has to + V(nguyên thể)</strong> (phải làm gì): <em>has to run</em>.'
  },
  {
    id: 'en_ck1_83',
    exKey: 'ex5',
    exTitle: 'Ex 5: Đọc điền từ (10 câu)',
    questionText: 'Passage 1 — Choose the word that best fits blank (3):',
    readingContext: `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2">
        <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Đoạn văn 1 (Câu 1–5)</div>
        <p>The <em>rice-cooking</em> festival is held in the yard of a communal house, about one kilometer away from a river. There are three (1) _________: <em>water fetching, fire-making</em> and <em>rice-cooking</em>. The festival lasts one day. In the <em>water-fetching</em> contest, one person from each team has (2) _________ to the river to get water. In the <em>fire-making</em> contest, two team members have to make a fire in a <strong class="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800 border border-indigo-200">(3) _________</strong> way. They try to rub pieces of bamboo together to make a fire. Six people from each team (4) _________ in the <em>rice-cooking</em> contest. They have to separate the rice grains (5) _________ the husk and then cook the rice.</p>
      </div>
    `,
    options: [
      { text: 'traditions', isCorrect: false },
      { text: 'tradition', isCorrect: false },
      { text: 'traditional', isCorrect: true },
      { text: 'traditionally', isCorrect: false }
    ],
    explanation: 'Trước danh từ "way" cần tính từ bổ nghĩa: <strong>in a traditional way</strong> (theo cách truyền thống).'
  },
  {
    id: 'en_ck1_84',
    exKey: 'ex5',
    exTitle: 'Ex 5: Đọc điền từ (10 câu)',
    questionText: 'Passage 1 — Choose the word that best fits blank (4):',
    readingContext: `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2">
        <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Đoạn văn 1 (Câu 1–5)</div>
        <p>The <em>rice-cooking</em> festival is held in the yard of a communal house, about one kilometer away from a river. There are three (1) _________: <em>water fetching, fire-making</em> and <em>rice-cooking</em>. The festival lasts one day. In the <em>water-fetching</em> contest, one person from each team has (2) _________ to the river to get water. In the <em>fire-making</em> contest, two team members have to make a fire in a (3) _________ way. They try to rub pieces of bamboo together to make a fire. Six people from each team <strong class="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800 border border-indigo-200">(4) _________</strong> in the <em>rice-cooking</em> contest. They have to separate the rice grains (5) _________ the husk and then cook the rice.</p>
      </div>
    `,
    options: [
      { text: 'participates', isCorrect: false },
      { text: 'participate', isCorrect: true },
      { text: 'participating', isCorrect: false },
      { text: 'participated', isCorrect: false }
    ],
    explanation: 'Chủ ngữ số nhiều "Six people from each team" và cả đoạn chia thì hiện tại đơn nên dùng động từ nguyên thể <strong>participate</strong> (<em>participate in</em>: tham gia vào).'
  },
  {
    id: 'en_ck1_85',
    exKey: 'ex5',
    exTitle: 'Ex 5: Đọc điền từ (10 câu)',
    questionText: 'Passage 1 — Choose the word that best fits blank (5):',
    readingContext: `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2">
        <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Đoạn văn 1 (Câu 1–5)</div>
        <p>The <em>rice-cooking</em> festival is held in the yard of a communal house, about one kilometer away from a river. There are three (1) _________: <em>water fetching, fire-making</em> and <em>rice-cooking</em>. The festival lasts one day. In the <em>water-fetching</em> contest, one person from each team has (2) _________ to the river to get water. In the <em>fire-making</em> contest, two team members have to make a fire in a (3) _________ way. They try to rub pieces of bamboo together to make a fire. Six people from each team (4) _________ in the <em>rice-cooking</em> contest. They have to separate the rice grains <strong class="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800 border border-indigo-200">(5) _________</strong> the husk and then cook the rice.</p>
      </div>
    `,
    options: [
      { text: 'about', isCorrect: false },
      { text: 'with', isCorrect: false },
      { text: 'to', isCorrect: false },
      { text: 'from', isCorrect: true }
    ],
    explanation: 'Cấu trúc: <strong>separate A from B</strong> (tách hạt gạo ra khỏi vỏ trấu).'
  },
  {
    id: 'en_ck1_86',
    exKey: 'ex5',
    exTitle: 'Ex 5: Đọc điền từ (10 câu)',
    questionText: 'Passage 2 — Choose the word that best fits blank (6):',
    readingContext: `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2">
        <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Đoạn văn 2 (Câu 6–10)</div>
        <p>Today, people all over the world are moving out of small villages in the countryside to go and live in big, noisy cities. They are leaving the peaceful mountains, fields and rivers for the busy world of streets, buildings, traffic and <strong class="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800 border border-indigo-200">(6) _________</strong>. This movement from rural to urban areas has been going on for over two hundred years.</p>
        <p>In many countries, the main (7) _________ why people move to towns and cities is to find work. After one or two large factories have been built in a town, people come to look for jobs and a better life and soon an industrial area begins to grow. There is usually a residential area nearby where the factory workers can live. The workers’ families need schools, shops and hospitals, (8) _________ more people move to the area to provide these services - and a city grows.</p>
        <p>Many people live in the suburbs of the city, far from the industrial area and the city center. Some suburbs are pleasant, with nice houses and parks for children to play in, but (9) _________ are poor, with old houses and poor living conditions.</p>
        <p>But (10) _________ is the future of big cities? Will they continue to get bigger and bigger? Perhaps yes. Some major cities have actually become bigger in the last ten years and it is quite possible that one day we will see people moving out of the countryside and moving to bigger towns and cities.</p>
      </div>
    `,
    options: [
      { text: 'crowded', isCorrect: false },
      { text: 'overcrowded', isCorrect: false },
      { text: 'crowding', isCorrect: false },
      { text: 'crowds', isCorrect: true }
    ],
    explanation: 'Chuỗi danh từ đồng đẳng sau giới từ "of": <em>streets, buildings, traffic and <strong>crowds</strong></em> (những đám đông).'
  },
  {
    id: 'en_ck1_87',
    exKey: 'ex5',
    exTitle: 'Ex 5: Đọc điền từ (10 câu)',
    questionText: 'Passage 2 — Choose the word that best fits blank (7):',
    readingContext: `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2">
        <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Đoạn văn 2 (Câu 6–10)</div>
        <p>Today, people all over the world are moving out of small villages in the countryside to go and live in big, noisy cities. They are leaving the peaceful mountains, fields and rivers for the busy world of streets, buildings, traffic and (6) _________. This movement from rural to urban areas has been going on for over two hundred years.</p>
        <p>In many countries, the main <strong class="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800 border border-indigo-200">(7) _________</strong> why people move to towns and cities is to find work. After one or two large factories have been built in a town, people come to look for jobs and a better life and soon an industrial area begins to grow. There is usually a residential area nearby where the factory workers can live. The workers’ families need schools, shops and hospitals, (8) _________ more people move to the area to provide these services - and a city grows.</p>
        <p>Many people live in the suburbs of the city, far from the industrial area and the city center. Some suburbs are pleasant, with nice houses and parks for children to play in, but (9) _________ are poor, with old houses and poor living conditions.</p>
        <p>But (10) _________ is the future of big cities? Will they continue to get bigger and bigger? Perhaps yes. Some major cities have actually become bigger in the last ten years and it is quite possible that one day we will see people moving out of the countryside and moving to bigger towns and cities.</p>
      </div>
    `,
    options: [
      { text: 'opinion', isCorrect: false },
      { text: 'reason', isCorrect: true },
      { text: 'advice', isCorrect: false },
      { text: 'effect', isCorrect: false }
    ],
    explanation: 'Cụm từ đi với "why": <strong>the main reason why...</strong> (lý do chính tại sao mọi người chuyển đến thành thị là để tìm việc).'
  },
  {
    id: 'en_ck1_88',
    exKey: 'ex5',
    exTitle: 'Ex 5: Đọc điền từ (10 câu)',
    questionText: 'Passage 2 — Choose the word that best fits blank (8):',
    readingContext: `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2">
        <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Đoạn văn 2 (Câu 6–10)</div>
        <p>Today, people all over the world are moving out of small villages in the countryside to go and live in big, noisy cities. They are leaving the peaceful mountains, fields and rivers for the busy world of streets, buildings, traffic and (6) _________. This movement from rural to urban areas has been going on for over two hundred years.</p>
        <p>In many countries, the main (7) _________ why people move to towns and cities is to find work. After one or two large factories have been built in a town, people come to look for jobs and a better life and soon an industrial area begins to grow. There is usually a residential area nearby where the factory workers can live. The workers’ families need schools, shops and hospitals, <strong class="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800 border border-indigo-200">(8) _________</strong> more people move to the area to provide these services - and a city grows.</p>
        <p>Many people live in the suburbs of the city, far from the industrial area and the city center. Some suburbs are pleasant, with nice houses and parks for children to play in, but (9) _________ are poor, with old houses and poor living conditions.</p>
        <p>But (10) _________ is the future of big cities? Will they continue to get bigger and bigger? Perhaps yes. Some major cities have actually become bigger in the last ten years and it is quite possible that one day we will see people moving out of the countryside and moving to bigger towns and cities.</p>
      </div>
    `,
    options: [
      { text: 'but', isCorrect: false },
      { text: 'or', isCorrect: false },
      { text: 'so', isCorrect: true },
      { text: 'and', isCorrect: false }
    ],
    explanation: 'Gia đình công nhân cần trường học, cửa hàng, bệnh viện, <strong>vì vậy (so)</strong> nhiều người hơn chuyển đến để cung cấp các dịch vụ này.'
  },
  {
    id: 'en_ck1_89',
    exKey: 'ex5',
    exTitle: 'Ex 5: Đọc điền từ (10 câu)',
    questionText: 'Passage 2 — Choose the word that best fits blank (9):',
    readingContext: `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2">
        <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Đoạn văn 2 (Câu 6–10)</div>
        <p>Today, people all over the world are moving out of small villages in the countryside to go and live in big, noisy cities. They are leaving the peaceful mountains, fields and rivers for the busy world of streets, buildings, traffic and (6) _________. This movement from rural to urban areas has been going on for over two hundred years.</p>
        <p>In many countries, the main (7) _________ why people move to towns and cities is to find work. After one or two large factories have been built in a town, people come to look for jobs and a better life and soon an industrial area begins to grow. There is usually a residential area nearby where the factory workers can live. The workers’ families need schools, shops and hospitals, (8) _________ more people move to the area to provide these services - and a city grows.</p>
        <p>Many people live in the suburbs of the city, far from the industrial area and the city center. Some suburbs are pleasant, with nice houses and parks for children to play in, but <strong class="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800 border border-indigo-200">(9) _________</strong> are poor, with old houses and poor living conditions.</p>
        <p>But (10) _________ is the future of big cities? Will they continue to get bigger and bigger? Perhaps yes. Some major cities have actually become bigger in the last ten years and it is quite possible that one day we will see people moving out of the countryside and moving to bigger towns and cities.</p>
      </div>
    `,
    options: [
      { text: 'each other', isCorrect: false },
      { text: 'another', isCorrect: false },
      { text: 'other', isCorrect: false },
      { text: 'others', isCorrect: true }
    ],
    explanation: 'Cấu trúc đối xứng: <em>Some suburbs are pleasant..., but <strong>others</strong> (= other suburbs) are poor...</em>'
  },
  {
    id: 'en_ck1_90',
    exKey: 'ex5',
    exTitle: 'Ex 5: Đọc điền từ (10 câu)',
    questionText: 'Passage 2 — Choose the word that best fits blank (10):',
    readingContext: `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2">
        <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Đoạn văn 2 (Câu 6–10)</div>
        <p>Today, people all over the world are moving out of small villages in the countryside to go and live in big, noisy cities. They are leaving the peaceful mountains, fields and rivers for the busy world of streets, buildings, traffic and (6) _________. This movement from rural to urban areas has been going on for over two hundred years.</p>
        <p>In many countries, the main (7) _________ why people move to towns and cities is to find work. After one or two large factories have been built in a town, people come to look for jobs and a better life and soon an industrial area begins to grow. There is usually a residential area nearby where the factory workers can live. The workers’ families need schools, shops and hospitals, (8) _________ more people move to the area to provide these services - and a city grows.</p>
        <p>Many people live in the suburbs of the city, far from the industrial area and the city center. Some suburbs are pleasant, with nice houses and parks for children to play in, but (9) _________ are poor, with old houses and poor living conditions.</p>
        <p>But <strong class="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800 border border-indigo-200">(10) _________</strong> is the future of big cities? Will they continue to get bigger and bigger? Perhaps yes. Some major cities have actually become bigger in the last ten years and it is quite possible that one day we will see people moving out of the countryside and moving to bigger towns and cities.</p>
      </div>
    `,
    options: [
      { text: 'what', isCorrect: true },
      { text: 'who', isCorrect: false },
      { text: 'where', isCorrect: false },
      { text: 'which', isCorrect: false }
    ],
    explanation: 'Câu hỏi về tương lai của các thành phố lớn là gì: <em>But <strong>what</strong> is the future of big cities?</em>'
  },

  // =========================================================================
  // EXERCISE 6: READING COMPREHENSION (10 CÂU / 2 BÀI ĐỌC - TRANG 5–6)
  // =========================================================================
  {
    id: 'en_ck1_91',
    exKey: 'ex6',
    exTitle: 'Ex 6: Đọc hiểu (10 câu)',
    questionText: '1. What did the writer like most when he was a child?',
    readingContext: `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2">
        <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Bài đọc 1 (Câu 1–5)</div>
        <p>The thing I liked most when I was small was the change of seasons. Spring, summer, autumn and winter - I could see <strong>them</strong> all come and go and each one was completely different. Now in the city, you can buy summer flowers in winter and eat the same vegetables all year round. In the countryside, I could only eat certain foods at particular times of the year, such as strawberries in June and turnips in winter.</p>
        <p>We also grew most of our food and would never eat frozen or tinned food. Everything was fresh, so it must have been better than the kinds of food I eat now in the city. City people may think people in the countryside miss a lot of things about modern life. In fact, I think city people miss a lot more than people in the countryside do: they miss the experience of living close to nature.</p>
      </div>
    `,
    options: [
      { text: 'Flowers in spring', isCorrect: false },
      { text: 'Leaves in autumn', isCorrect: false },
      { text: 'Vegetables', isCorrect: false },
      { text: 'The change of seasons', isCorrect: true }
    ],
    explanation: 'Ngay câu đầu tiên: <em>"The thing I liked most when I was small was <strong>the change of seasons</strong>."</em>'
  },
  {
    id: 'en_ck1_92',
    exKey: 'ex6',
    exTitle: 'Ex 6: Đọc hiểu (10 câu)',
    questionText: '2. What does the word “them” in line 2 refer to?',
    readingContext: `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2">
        <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Bài đọc 1 (Câu 1–5)</div>
        <p>The thing I liked most when I was small was the change of seasons. Spring, summer, autumn and winter - I could see <strong>them</strong> all come and go and each one was completely different. Now in the city, you can buy summer flowers in winter and eat the same vegetables all year round. In the countryside, I could only eat certain foods at particular times of the year, such as strawberries in June and turnips in winter.</p>
        <p>We also grew most of our food and would never eat frozen or tinned food. Everything was fresh, so it must have been better than the kinds of food I eat now in the city. City people may think people in the countryside miss a lot of things about modern life. In fact, I think city people miss a lot more than people in the countryside do: they miss the experience of living close to nature.</p>
      </div>
    `,
    options: [
      { text: 'Four seasons', isCorrect: true },
      { text: 'Winter and autumn', isCorrect: false },
      { text: 'Plants', isCorrect: false },
      { text: 'Countryside people', isCorrect: false }
    ],
    explanation: 'Đại từ "them" thay thế cho 4 mùa vừa liệt kê ngay trước đó: <em>"Spring, summer, autumn and winter"</em> -> <strong>Four seasons</strong>.'
  },
  {
    id: 'en_ck1_93',
    exKey: 'ex6',
    exTitle: 'Ex 6: Đọc hiểu (10 câu)',
    questionText: '3. In the countryside which season can the writer eat strawberries?',
    readingContext: `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2">
        <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Bài đọc 1 (Câu 1–5)</div>
        <p>The thing I liked most when I was small was the change of seasons. Spring, summer, autumn and winter - I could see <strong>them</strong> all come and go and each one was completely different. Now in the city, you can buy summer flowers in winter and eat the same vegetables all year round. In the countryside, I could only eat certain foods at particular times of the year, such as strawberries in June and turnips in winter.</p>
        <p>We also grew most of our food and would never eat frozen or tinned food. Everything was fresh, so it must have been better than the kinds of food I eat now in the city. City people may think people in the countryside miss a lot of things about modern life. In fact, I think city people miss a lot more than people in the countryside do: they miss the experience of living close to nature.</p>
      </div>
    `,
    options: [
      { text: 'Spring', isCorrect: false },
      { text: 'Summer', isCorrect: true },
      { text: 'Autumn', isCorrect: false },
      { text: 'Winter', isCorrect: false }
    ],
    explanation: 'Bài đọc nêu <em>"strawberries in June"</em> (dâu tây vào tháng Sáu — mùa hè / <strong>Summer</strong>).'
  },
  {
    id: 'en_ck1_94',
    exKey: 'ex6',
    exTitle: 'Ex 6: Đọc hiểu (10 câu)',
    questionText: '4. Why did the writer never eat tinned food when living in the countryside?',
    readingContext: `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2">
        <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Bài đọc 1 (Câu 1–5)</div>
        <p>The thing I liked most when I was small was the change of seasons. Spring, summer, autumn and winter - I could see <strong>them</strong> all come and go and each one was completely different. Now in the city, you can buy summer flowers in winter and eat the same vegetables all year round. In the countryside, I could only eat certain foods at particular times of the year, such as strawberries in June and turnips in winter.</p>
        <p>We also grew most of our food and would never eat frozen or tinned food. Everything was fresh, so it must have been better than the kinds of food I eat now in the city. City people may think people in the countryside miss a lot of things about modern life. In fact, I think city people miss a lot more than people in the countryside do: they miss the experience of living close to nature.</p>
      </div>
    `,
    options: [
      { text: 'Because it was frozen.', isCorrect: false },
      { text: 'Because it was contaminated.', isCorrect: false },
      { text: 'Because it was very fat.', isCorrect: false },
      { text: 'Because it wasn’t very fresh.', isCorrect: true }
    ],
    explanation: 'Tác giả tự trồng hầu hết thực phẩm và không bao giờ ăn đồ đông lạnh hay đồ hộp vì ở quê mọi thứ đều tươi ngon (đồ hộp không tươi): <strong>Because it wasn’t very fresh.</strong>'
  },
  {
    id: 'en_ck1_95',
    exKey: 'ex6',
    exTitle: 'Ex 6: Đọc hiểu (10 câu)',
    questionText: '5. Which of the following is NOT true?',
    readingContext: `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2">
        <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Bài đọc 1 (Câu 1–5)</div>
        <p>The thing I liked most when I was small was the change of seasons. Spring, summer, autumn and winter - I could see <strong>them</strong> all come and go and each one was completely different. Now in the city, you can buy summer flowers in winter and eat the same vegetables all year round. In the countryside, I could only eat certain foods at particular times of the year, such as strawberries in June and turnips in winter.</p>
        <p>We also grew most of our food and would never eat frozen or tinned food. Everything was fresh, so it must have been better than the kinds of food I eat now in the city. City people may think people in the countryside miss a lot of things about modern life. In fact, I think city people miss a lot more than people in the countryside do: they miss the experience of living close to nature.</p>
      </div>
    `,
    options: [
      { text: 'People in the city can buy the same vegetables all year round.', isCorrect: false },
      { text: 'In the countryside, turnips were available in winter.', isCorrect: false },
      { text: 'The writer believes people in the countryside miss more of real life than city people.', isCorrect: true },
      { text: 'The writer believes city people miss the experience of living close to nature.', isCorrect: false }
    ],
    explanation: 'Tác giả cho rằng ngược lại: <em>"I think <strong>city people miss a lot more</strong> than people in the countryside do"</em>. Vì vậy phát biểu <strong>"The writer believes people in the countryside miss more of real life than city people."</strong> là <strong>KHÔNG ĐÚNG</strong>.'
  },
  {
    id: 'en_ck1_96',
    exKey: 'ex6',
    exTitle: 'Ex 6: Đọc hiểu (10 câu)',
    questionText: '6. Where did the author grow up?',
    readingContext: `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2">
        <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Bài đọc 2 (Câu 6–10)</div>
        <p>I grew up in a small town in the northern part of Thailand. I moved to a big city to finish high school. My hometown lies roughly halfway between two cities and is surrounded by mountains and forests. Its population density is lower than that of the cities, although its population grows every year.</p>
        <p>Agriculture is an important industry in my hometown. Many residents are farmers or orchardists. The district has extensive farmland and hills, as well as many traders and business owners. The market is a central place for trading goods and products. As the saying goes, “To understand a community’s economy, look at its market.” People often spend time there, especially in the morning. The area also has many restaurants and places for travelers to stay.</p>
        <p>Thailand has a wide variety of food. Broadly speaking, Thai food can be divided into two categories: central Thai food and regional food. Central Thai food is familiar to most Thais and is served in restaurants throughout the country and around the world. Regional, or traditional, food reflects the cuisine of a particular area. Each region has its own dishes and recipes. My district is in northern Thailand, where Lanna food is <strong>popular</strong>. There are many local restaurants in my community, and some families still cook traditional Lanna dishes. Therefore, people have plenty of food choices today.</p>
      </div>
    `,
    options: [
      { text: 'In southern Thailand', isCorrect: false },
      { text: 'In central Thailand', isCorrect: false },
      { text: 'In northern Thailand', isCorrect: true },
      { text: 'In a big city', isCorrect: false }
    ],
    explanation: 'Câu mở đầu đoạn văn: <em>"I grew up in a small town in the <strong>northern part of Thailand</strong>."</em>'
  },
  {
    id: 'en_ck1_97',
    exKey: 'ex6',
    exTitle: 'Ex 6: Đọc hiểu (10 câu)',
    questionText: '7. What is an important industry in the author’s hometown?',
    readingContext: `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2">
        <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Bài đọc 2 (Câu 6–10)</div>
        <p>I grew up in a small town in the northern part of Thailand. I moved to a big city to finish high school. My hometown lies roughly halfway between two cities and is surrounded by mountains and forests. Its population density is lower than that of the cities, although its population grows every year.</p>
        <p>Agriculture is an important industry in my hometown. Many residents are farmers or orchardists. The district has extensive farmland and hills, as well as many traders and business owners. The market is a central place for trading goods and products. As the saying goes, “To understand a community’s economy, look at its market.” People often spend time there, especially in the morning. The area also has many restaurants and places for travelers to stay.</p>
        <p>Thailand has a wide variety of food. Broadly speaking, Thai food can be divided into two categories: central Thai food and regional food. Central Thai food is familiar to most Thais and is served in restaurants throughout the country and around the world. Regional, or traditional, food reflects the cuisine of a particular area. Each region has its own dishes and recipes. My district is in northern Thailand, where Lanna food is <strong>popular</strong>. There are many local restaurants in my community, and some families still cook traditional Lanna dishes. Therefore, people have plenty of food choices today.</p>
      </div>
    `,
    options: [
      { text: 'Tourism', isCorrect: false },
      { text: 'Agriculture', isCorrect: true },
      { text: 'Fishing', isCorrect: false },
      { text: 'Services', isCorrect: false }
    ],
    explanation: 'Đầu đoạn 2 nêu rõ: <em>"<strong>Agriculture</strong> is an important industry in my hometown."</em>'
  },
  {
    id: 'en_ck1_98',
    exKey: 'ex6',
    exTitle: 'Ex 6: Đọc hiểu (10 câu)',
    questionText: '8. What is the central place for buying and selling goods?',
    readingContext: `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2">
        <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Bài đọc 2 (Câu 6–10)</div>
        <p>I grew up in a small town in the northern part of Thailand. I moved to a big city to finish high school. My hometown lies roughly halfway between two cities and is surrounded by mountains and forests. Its population density is lower than that of the cities, although its population grows every year.</p>
        <p>Agriculture is an important industry in my hometown. Many residents are farmers or orchardists. The district has extensive farmland and hills, as well as many traders and business owners. The market is a central place for trading goods and products. As the saying goes, “To understand a community’s economy, look at its market.” People often spend time there, especially in the morning. The area also has many restaurants and places for travelers to stay.</p>
        <p>Thailand has a wide variety of food. Broadly speaking, Thai food can be divided into two categories: central Thai food and regional food. Central Thai food is familiar to most Thais and is served in restaurants throughout the country and around the world. Regional, or traditional, food reflects the cuisine of a particular area. Each region has its own dishes and recipes. My district is in northern Thailand, where Lanna food is <strong>popular</strong>. There are many local restaurants in my community, and some families still cook traditional Lanna dishes. Therefore, people have plenty of food choices today.</p>
      </div>
    `,
    options: [
      { text: 'The market', isCorrect: true },
      { text: 'The restaurant', isCorrect: false },
      { text: 'The farm', isCorrect: false },
      { text: 'The hotel', isCorrect: false }
    ],
    explanation: 'Đoạn 2 có câu: <em>"<strong>The market</strong> is a central place for trading goods and products."</em>'
  },
  {
    id: 'en_ck1_99',
    exKey: 'ex6',
    exTitle: 'Ex 6: Đọc hiểu (10 câu)',
    questionText: '9. The word “popular” in the third paragraph is CLOSEST in meaning to _________.',
    readingContext: `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2">
        <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Bài đọc 2 (Câu 6–10)</div>
        <p>I grew up in a small town in the northern part of Thailand. I moved to a big city to finish high school. My hometown lies roughly halfway between two cities and is surrounded by mountains and forests. Its population density is lower than that of the cities, although its population grows every year.</p>
        <p>Agriculture is an important industry in my hometown. Many residents are farmers or orchardists. The district has extensive farmland and hills, as well as many traders and business owners. The market is a central place for trading goods and products. As the saying goes, “To understand a community’s economy, look at its market.” People often spend time there, especially in the morning. The area also has many restaurants and places for travelers to stay.</p>
        <p>Thailand has a wide variety of food. Broadly speaking, Thai food can be divided into two categories: central Thai food and regional food. Central Thai food is familiar to most Thais and is served in restaurants throughout the country and around the world. Regional, or traditional, food reflects the cuisine of a particular area. Each region has its own dishes and recipes. My district is in northern Thailand, where Lanna food is <strong>popular</strong>. There are many local restaurants in my community, and some families still cook traditional Lanna dishes. Therefore, people have plenty of food choices today.</p>
      </div>
    `,
    options: [
      { text: 'normal', isCorrect: false },
      { text: 'strange', isCorrect: false },
      { text: 'unusual', isCorrect: false },
      { text: 'famous', isCorrect: true }
    ],
    explanation: '<strong>popular</strong> (phổ biến, nổi tiếng, được nhiều người ưa chuộng) đồng nghĩa gần nhất với <strong>famous</strong> trong 4 đáp án (các từ còn lại: bình thường, kỳ lạ, bất thường).'
  },
  {
    id: 'en_ck1_100',
    exKey: 'ex6',
    exTitle: 'Ex 6: Đọc hiểu (10 câu)',
    questionText: '10. Which statement is TRUE according to the passage?',
    readingContext: `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2">
        <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Bài đọc 2 (Câu 6–10)</div>
        <p>I grew up in a small town in the northern part of Thailand. I moved to a big city to finish high school. My hometown lies roughly halfway between two cities and is surrounded by mountains and forests. Its population density is lower than that of the cities, although its population grows every year.</p>
        <p>Agriculture is an important industry in my hometown. Many residents are farmers or orchardists. The district has extensive farmland and hills, as well as many traders and business owners. The market is a central place for trading goods and products. As the saying goes, “To understand a community’s economy, look at its market.” People often spend time there, especially in the morning. The area also has many restaurants and places for travelers to stay.</p>
        <p>Thailand has a wide variety of food. Broadly speaking, Thai food can be divided into two categories: central Thai food and regional food. Central Thai food is familiar to most Thais and is served in restaurants throughout the country and around the world. Regional, or traditional, food reflects the cuisine of a particular area. Each region has its own dishes and recipes. My district is in northern Thailand, where Lanna food is <strong>popular</strong>. There are many local restaurants in my community, and some families still cook traditional Lanna dishes. Therefore, people have plenty of food choices today.</p>
      </div>
    `,
    options: [
      { text: 'Lanna food is uncommon in the author’s community.', isCorrect: false },
      { text: 'The author’s district has no places for travelers to stay.', isCorrect: false },
      { text: 'Thai food can be divided into two categories.', isCorrect: true },
      { text: 'Most people in the author’s hometown are tour guides.', isCorrect: false }
    ],
    explanation: 'Đoạn 3 nêu rõ: <em>"Broadly speaking, <strong>Thai food can be divided into two categories</strong>: central Thai food and regional food."</em>'
  },

  // =========================================================================
  // EXERCISE 7: SIGNS & NOTICES (6 CÂU KÈM ẢNH GỐC - TRANG 7)
  // =========================================================================
  {
    id: 'en_ck1_101',
    exKey: 'ex7',
    exTitle: 'Ex 7: Biển báo & Thông báo (6 câu)',
    questionText: '1. What are the students asked to do after using the kitchen?',
    imageSrc: 'assets/en_final_k1/ex7_1.png',
    options: [
      { text: 'Leave everything as it is.', isCorrect: false },
      { text: 'Wash up and put things away.', isCorrect: true },
      { text: 'Deep clean the entire kitchen.', isCorrect: false },
      { text: 'Call the cleaners.', isCorrect: false }
    ],
    explanation: 'Tờ thông báo ghi rõ: <em>"...please <strong>wash up and put things away</strong> after you’ve used the kitchen."</em>'
  },
  {
    id: 'en_ck1_102',
    exKey: 'ex7',
    exTitle: 'Ex 7: Biển báo & Thông báo (6 câu)',
    questionText: '2. What does the sign say?',
    imageSrc: 'assets/en_final_k1/ex7_2.png',
    options: [
      { text: 'You cannot set off fireworks here.', isCorrect: true },
      { text: 'It’s dangerous to set off fireworks here.', isCorrect: false },
      { text: 'You should be careful when playing with fireworks.', isCorrect: false },
      { text: 'Fireworks aren’t produced here.', isCorrect: false }
    ],
    explanation: 'Biển báo cấm hình quả pháo và dòng chữ <strong>NO FIREWORKS</strong> nghĩa là không được phép đốt pháo hoa tại đây (<em>You cannot set off fireworks here</em>).'
  },
  {
    id: 'en_ck1_103',
    exKey: 'ex7',
    exTitle: 'Ex 7: Biển báo & Thông báo (6 câu)',
    questionText: '3. What does the sign say?',
    imageSrc: 'assets/en_final_k1/ex7_3.png',
    options: [
      { text: 'Practice dancing carefully.', isCorrect: false },
      { text: 'Be careful when you go swimming.', isCorrect: false },
      { text: 'Count how many steps you walk.', isCorrect: false },
      { text: 'Take care to avoid tripping.', isCorrect: true }
    ],
    explanation: 'Biển báo <strong>CAUTION — Watch your step</strong> cảnh báo chú ý bước chân để tránh vấp ngã bậc thềm (<em>Take care to avoid tripping</em>).'
  },
  {
    id: 'en_ck1_104',
    exKey: 'ex7',
    exTitle: 'Ex 7: Biển báo & Thông báo (6 câu)',
    questionText: '4. What does the notice say?',
    imageSrc: 'assets/en_final_k1/ex7_4.png',
    options: [
      { text: 'The owner is selling a computer game that is missing some parts.', isCorrect: false },
      { text: 'The owner is giving away a computer game they received as a present.', isCorrect: false },
      { text: 'The owner is selling a computer game because they do not need it.', isCorrect: true },
      { text: 'The owner is selling a computer game that has already been played.', isCorrect: false }
    ],
    explanation: 'Thông báo ghi <em>"For sale... Unwanted gift – box unopened"</em> (Rao bán món quà không cần dùng tới, hộp còn nguyên chưa mở) → chọn <strong>The owner is selling a computer game because they do not need it.</strong>'
  },
  {
    id: 'en_ck1_105',
    exKey: 'ex7',
    exTitle: 'Ex 7: Biển báo & Thông báo (6 câu)',
    questionText: '5. What does the notice say?',
    imageSrc: 'assets/en_final_k1/ex7_5.png',
    options: [
      { text: 'There are no more than 5 adults on this ride.', isCorrect: false },
      { text: 'Children in groups of 5 must have an adult with them.', isCorrect: false },
      { text: 'Children younger than 5 cannot go on this ride alone.', isCorrect: true },
      { text: 'Adults must ride alone if they are with a child under 5.', isCorrect: false }
    ],
    explanation: '<strong>CHILDREN UNDER 5 MUST HAVE AN ADULT WITH THEM ON THIS RIDE</strong> nghĩa là trẻ em dưới 5 tuổi phải có người lớn đi cùng, không được chơi một mình.'
  },
  {
    id: 'en_ck1_106',
    exKey: 'ex7',
    exTitle: 'Ex 7: Biển báo & Thông báo (6 câu)',
    questionText: '6. What does the sign say?',
    imageSrc: 'assets/en_final_k1/ex7_6.png',
    options: [
      { text: 'Children must run quickly when crossing the street here.', isCorrect: false },
      { text: 'Drivers must stop their cars and wait for children to play.', isCorrect: false },
      { text: 'Drivers must slow down because children may be crossing the road.', isCorrect: true },
      { text: 'Children are not allowed to cross the road here.', isCorrect: false }
    ],
    explanation: 'Biển <strong>SLOW — CHILDREN CROSSING</strong> nhắc nhở người lái xe phải giảm tốc độ vì có trẻ em có thể băng qua đường.'
  },

  // =========================================================================
  // EXERCISE 8: TEXT ORDERING & BEST ENDING SENTENCE (6 CÂU - TRANG 8)
  // =========================================================================
  {
    id: 'en_ck1_107',
    exKey: 'ex8',
    exTitle: 'Ex 8: Sắp xếp & Kết đoạn (6 câu)',
    questionText: '8.1. Put the sentences (a-c) in the correct order, then fill in the blank to make a logical text:',
    readingContext: `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2">
        <p>Last weekend, I traveled to my hometown to visit my grandparents, but the trip didn’t go as planned. _________</p>
        <div class="pl-3 border-l-2 border-indigo-300 space-y-1 text-slate-700">
          <p><strong>a.</strong> On the way, our car broke down in the middle of nowhere, leaving us stranded for hours.</p>
          <p><strong>b.</strong> Thankfully, a kind stranger stopped to assist us and helped fix the car.</p>
          <p><strong>c.</strong> To make matters worse, my phone ran out of battery, so I couldn't call for help.</p>
        </div>
      </div>
    `,
    options: [
      { text: 'a - b - c', isCorrect: false },
      { text: 'c - b - a', isCorrect: false },
      { text: 'a - c - b', isCorrect: true },
      { text: 'b - a - c', isCorrect: false }
    ],
    explanation: 'Trình tự logic: xe hỏng giữa đường (<strong>a</strong>) → tệ hơn nữa là điện thoại hết pin không gọi cầu cứu được (<strong>c</strong>) → may mắn thay có người lạ tốt bụng giúp sửa xe (<strong>b</strong>).'
  },
  {
    id: 'en_ck1_108',
    exKey: 'ex8',
    exTitle: 'Ex 8: Sắp xếp & Kết đoạn (6 câu)',
    questionText: '8.2. Choose the sentence that can END the text (in Question 8.1) most appropriately:',
    readingContext: `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2">
        <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Đoạn văn của Question 8.1</div>
        <p>Last weekend, I traveled to my hometown to visit my grandparents, but the trip didn’t go as planned.</p>
        <div class="pl-3 border-l-2 border-indigo-300 space-y-1 text-slate-700">
          <p><strong>a.</strong> On the way, our car broke down in the middle of nowhere, leaving us stranded for hours.</p>
          <p><strong>c.</strong> To make matters worse, my phone ran out of battery, so I couldn't call for help.</p>
          <p><strong>b.</strong> Thankfully, a kind stranger stopped to assist us and helped fix the car.</p>
        </div>
        <p class="font-semibold text-indigo-700">→ [Câu kết thúc?]</p>
      </div>
    `,
    options: [
      { text: 'Therefore, my grandparents decided to visit me in the city the following weekend instead.', isCorrect: false },
      { text: 'Although it was stressful, the experience taught me to be ready for emergencies.', isCorrect: true },
      { text: 'Although we reached home safely, I felt too tired to visit anyone.', isCorrect: false },
      { text: 'Thanks to the stranger’s help, I phoned my parents and asked for advice.', isCorrect: false }
    ],
    explanation: 'Câu <strong>"Although it was stressful, the experience taught me to be ready for emergencies."</strong> rút ra bài học từ sự cố chuyến đi nên kết đoạn hợp lý nhất (phương án nói gọi điện cho bố mẹ sai vì điện thoại đã hết pin; hai phương án còn lại mâu thuẫn ngữ cảnh).'
  },
  {
    id: 'en_ck1_109',
    exKey: 'ex8',
    exTitle: 'Ex 8: Sắp xếp & Kết đoạn (6 câu)',
    questionText: '8.3. Put the sentences (a-c) in the correct order, then fill in the blank to make a logical text:',
    readingContext: `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2">
        <p>Regular exercise is essential for maintaining good health. _________</p>
        <div class="pl-3 border-l-2 border-indigo-300 space-y-1 text-slate-700">
          <p><strong>a.</strong> It strengthens the heart and lungs, which lowers the risk of serious diseases.</p>
          <p><strong>b.</strong> Physical activity also helps people control their weight and build strong muscles.</p>
          <p><strong>c.</strong> Moreover, exercising regularly reduces stress and improves sleep quality.</p>
        </div>
      </div>
    `,
    options: [
      { text: 'a - b - c', isCorrect: true },
      { text: 'c - b - a', isCorrect: false },
      { text: 'b - a - c', isCorrect: false },
      { text: 'c - a - b', isCorrect: false }
    ],
    explanation: '<strong>a</strong> dùng "It" nối ngay câu chủ đề về "Regular exercise", <strong>b</strong> có từ nối bổ sung "also", và <strong>c</strong> dùng "Moreover" ở ý liệt kê cuối cùng.'
  },
  {
    id: 'en_ck1_110',
    exKey: 'ex8',
    exTitle: 'Ex 8: Sắp xếp & Kết đoạn (6 câu)',
    questionText: '8.4. Choose the sentence that can END the text (in Question 8.3) most appropriately:',
    readingContext: `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2">
        <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Đoạn văn của Question 8.3</div>
        <p>Regular exercise is essential for maintaining good health.</p>
        <div class="pl-3 border-l-2 border-indigo-300 space-y-1 text-slate-700">
          <p><strong>a.</strong> It strengthens the heart and lungs, which lowers the risk of serious diseases.</p>
          <p><strong>b.</strong> Physical activity also helps people control their weight and build strong muscles.</p>
          <p><strong>c.</strong> Moreover, exercising regularly reduces stress and improves sleep quality.</p>
        </div>
        <p class="font-semibold text-indigo-700">→ [Câu kết thúc?]</p>
      </div>
    `,
    options: [
      { text: 'Overall, staying physically active is a simple way to enjoy a healthier and happier life.', isCorrect: true },
      { text: 'As a result, many people prefer to spend their free time playing outdoors.', isCorrect: false },
      { text: 'You should consult a doctor before starting any new exercise routine.', isCorrect: false },
      { text: 'Thanks to this habit, gyms are usually more crowded than parks today.', isCorrect: false }
    ],
    explanation: 'Câu <strong>"Overall, staying physically active is a simple way to enjoy a healthier and happier life."</strong> bắt đầu bằng "Overall" giúp khái quát trọn vẹn lợi ích thể chất lẫn tinh thần vừa trình bày ở trên.'
  },
  {
    id: 'en_ck1_111',
    exKey: 'ex8',
    exTitle: 'Ex 8: Sắp xếp & Kết đoạn (6 câu)',
    questionText: '8.5. Put the sentences (a-c) in the correct order, then fill in the blank to make a logical text:',
    readingContext: `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2">
        <p>I had a great experience learning a new language last summer. Everything went better than I had expected. _________</p>
        <div class="pl-3 border-l-2 border-indigo-300 space-y-1 text-slate-700">
          <p><strong>a.</strong> During the course, I had many opportunities to practice speaking with native Spanish speakers.</p>
          <p><strong>b.</strong> Since I had always wanted to learn Spanish, I decided to sign up for a local language course.</p>
          <p><strong>c.</strong> By the end of the course, I had become much more confident in using Spanish in everyday conversations.</p>
        </div>
      </div>
    `,
    options: [
      { text: 'a - b - c', isCorrect: false },
      { text: 'b - a - c', isCorrect: true },
      { text: 'c - a - b', isCorrect: false },
      { text: 'b - c - a', isCorrect: false }
    ],
    explanation: 'Theo dòng thời gian: quyết định đăng ký khóa học (<strong>b</strong>) → trong suốt khóa học được thực hành với người bản xứ (<strong>a</strong>) → đến cuối khóa trở nên tự tin hơn hẳn (<strong>c</strong>).'
  },
  {
    id: 'en_ck1_112',
    exKey: 'ex8',
    exTitle: 'Ex 8: Sắp xếp & Kết đoạn (6 câu)',
    questionText: '8.6. Choose the sentence that can END the text (in Question 8.5) most appropriately:',
    readingContext: `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2">
        <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Đoạn văn của Question 8.5</div>
        <p>I had a great experience learning a new language last summer. Everything went better than I had expected.</p>
        <div class="pl-3 border-l-2 border-indigo-300 space-y-1 text-slate-700">
          <p><strong>b.</strong> Since I had always wanted to learn Spanish, I decided to sign up for a local language course.</p>
          <p><strong>a.</strong> During the course, I had many opportunities to practice speaking with native Spanish speakers.</p>
          <p><strong>c.</strong> By the end of the course, I had become much more confident in using Spanish in everyday conversations.</p>
        </div>
        <p class="font-semibold text-indigo-700">→ [Câu kết thúc?]</p>
      </div>
    `,
    options: [
      { text: 'However, I found Spanish grammar too difficult to continue studying after the summer ended.', isCorrect: false },
      { text: 'I bought several Spanish textbooks and downloaded a vocabulary app on my phone.', isCorrect: false },
      { text: 'Before joining the course, I had never studied a foreign language outside school.', isCorrect: false },
      { text: 'That summer course not only improved my Spanish skills but also inspired me to keep learning.', isCorrect: true }
    ],
    explanation: 'Đoạn văn mang sắc thái tích cực ("a great experience", "went better than I had expected", "confident"), nên câu <strong>"That summer course not only improved my Spanish skills but also inspired me to keep learning."</strong> tổng kết hợp lý nhất.'
  },

  // =========================================================================
  // EXERCISE 9: REMOVED PHRASES/SENTENCES GAP-FILL (8 CÂU / 2 BÀI - TRANG 8–9)
  // =========================================================================
  {
    id: 'en_ck1_113',
    exKey: 'ex9',
    exTitle: 'Ex 9: Ghép câu/cụm vào đoạn (8 câu)',
    questionText: 'Passage 1 — Choose the best option (A, B, C, or D) for blank (1):',
    readingContext: `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2.5">
        <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Bài đọc 1 (Câu 1–4)</div>
        <p>Nowadays, some people choose to live and work in the countryside. New ways of working, such as online working, have made it possible for more people to live there. <strong class="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800 border border-indigo-200">(1) _________</strong>.</p>
        <p>On the one hand, life in the countryside is very peaceful. There are fewer cars, (2) _________. Furthermore, there is more land available in the countryside, and people can often live in bigger houses or flats than in cities. Finally, it is easier to do a lot of outdoor activities (3) _________.</p>
        <p>On the other hand, life in the countryside can be boring. There are fewer restaurants, cinemas and shops to go to. Moreover, there is little public transport, which makes it difficult to get around if you don’t have a car. (4) _________.</p>
        <p>In conclusion, there are both pros and cons to living in the countryside. However, in my opinion, the peacefulness of the countryside makes it a very attractive option.</p>
        <div class="pt-2 border-t border-slate-200 text-xs italic text-slate-700 space-y-1">
          <div><strong>A.</strong> People considering this move should weigh the benefits against the drawbacks</div>
          <div><strong>B.</strong> such as walking or cycling in the surrounding countryside</div>
          <div><strong>C.</strong> which means less noise and pollution</div>
          <div><strong>D.</strong> As a result, you can feel isolated if you live a long way from other people</div>
        </div>
      </div>
    `,
    options: [
      { text: 'People considering this move should weigh the benefits against the drawbacks', isCorrect: true },
      { text: 'such as walking or cycling in the surrounding countryside', isCorrect: false },
      { text: 'which means less noise and pollution', isCorrect: false },
      { text: 'As a result, you can feel isolated if you live a long way from other people', isCorrect: false }
    ],
    explanation: 'Cuối đoạn mở bài cần một câu chuyển ý giới thiệu cả mặt lợi và hại trước khi sang đoạn "On the one hand... On the other hand...": <strong>A. People considering this move should weigh the benefits against the drawbacks</strong>.'
  },
  {
    id: 'en_ck1_114',
    exKey: 'ex9',
    exTitle: 'Ex 9: Ghép câu/cụm vào đoạn (8 câu)',
    questionText: 'Passage 1 — Choose the best option (A, B, C, or D) for blank (2):',
    readingContext: `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2.5">
        <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Bài đọc 1 (Câu 1–4)</div>
        <p>Nowadays, some people choose to live and work in the countryside. New ways of working, such as online working, have made it possible for more people to live there. (1) _________.</p>
        <p>On the one hand, life in the countryside is very peaceful. There are fewer cars, <strong class="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800 border border-indigo-200">(2) _________</strong>. Furthermore, there is more land available in the countryside, and people can often live in bigger houses or flats than in cities. Finally, it is easier to do a lot of outdoor activities (3) _________.</p>
        <p>On the other hand, life in the countryside can be boring. There are fewer restaurants, cinemas and shops to go to. Moreover, there is little public transport, which makes it difficult to get around if you don’t have a car. (4) _________.</p>
        <p>In conclusion, there are both pros and cons to living in the countryside. However, in my opinion, the peacefulness of the countryside makes it a very attractive option.</p>
        <div class="pt-2 border-t border-slate-200 text-xs italic text-slate-700 space-y-1">
          <div><strong>A.</strong> People considering this move should weigh the benefits against the drawbacks</div>
          <div><strong>B.</strong> such as walking or cycling in the surrounding countryside</div>
          <div><strong>C.</strong> which means less noise and pollution</div>
          <div><strong>D.</strong> As a result, you can feel isolated if you live a long way from other people</div>
        </div>
      </div>
    `,
    options: [
      { text: 'People considering this move should weigh the benefits against the drawbacks', isCorrect: false },
      { text: 'such as walking or cycling in the surrounding countryside', isCorrect: false },
      { text: 'which means less noise and pollution', isCorrect: true },
      { text: 'As a result, you can feel isolated if you live a long way from other people', isCorrect: false }
    ],
    explanation: 'Sau dấu phẩy của "There are fewer cars," cần mệnh đề quan hệ không xác định bổ sung hệ quả: <strong>C. which means less noise and pollution</strong> (đồng nghĩa ít tiếng ồn và ô nhiễm hơn).'
  },
  {
    id: 'en_ck1_115',
    exKey: 'ex9',
    exTitle: 'Ex 9: Ghép câu/cụm vào đoạn (8 câu)',
    questionText: 'Passage 1 — Choose the best option (A, B, C, or D) for blank (3):',
    readingContext: `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2.5">
        <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Bài đọc 1 (Câu 1–4)</div>
        <p>Nowadays, some people choose to live and work in the countryside. New ways of working, such as online working, have made it possible for more people to live there. (1) _________.</p>
        <p>On the one hand, life in the countryside is very peaceful. There are fewer cars, (2) _________. Furthermore, there is more land available in the countryside, and people can often live in bigger houses or flats than in cities. Finally, it is easier to do a lot of outdoor activities <strong class="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800 border border-indigo-200">(3) _________</strong>.</p>
        <p>On the other hand, life in the countryside can be boring. There are fewer restaurants, cinemas and shops to go to. Moreover, there is little public transport, which makes it difficult to get around if you don’t have a car. (4) _________.</p>
        <p>In conclusion, there are both pros and cons to living in the countryside. However, in my opinion, the peacefulness of the countryside makes it a very attractive option.</p>
        <div class="pt-2 border-t border-slate-200 text-xs italic text-slate-700 space-y-1">
          <div><strong>A.</strong> People considering this move should weigh the benefits against the drawbacks</div>
          <div><strong>B.</strong> such as walking or cycling in the surrounding countryside</div>
          <div><strong>C.</strong> which means less noise and pollution</div>
          <div><strong>D.</strong> As a result, you can feel isolated if you live a long way from other people</div>
        </div>
      </div>
    `,
    options: [
      { text: 'People considering this move should weigh the benefits against the drawbacks', isCorrect: false },
      { text: 'such as walking or cycling in the surrounding countryside', isCorrect: true },
      { text: 'which means less noise and pollution', isCorrect: false },
      { text: 'As a result, you can feel isolated if you live a long way from other people', isCorrect: false }
    ],
    explanation: 'Sau cụm danh từ "outdoor activities" cần cụm liệt kê ví dụ: <strong>B. such as walking or cycling in the surrounding countryside</strong>.'
  },
  {
    id: 'en_ck1_116',
    exKey: 'ex9',
    exTitle: 'Ex 9: Ghép câu/cụm vào đoạn (8 câu)',
    questionText: 'Passage 1 — Choose the best option (A, B, C, or D) for blank (4):',
    readingContext: `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2.5">
        <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Bài đọc 1 (Câu 1–4)</div>
        <p>Nowadays, some people choose to live and work in the countryside. New ways of working, such as online working, have made it possible for more people to live there. (1) _________.</p>
        <p>On the one hand, life in the countryside is very peaceful. There are fewer cars, (2) _________. Furthermore, there is more land available in the countryside, and people can often live in bigger houses or flats than in cities. Finally, it is easier to do a lot of outdoor activities (3) _________.</p>
        <p>On the other hand, life in the countryside can be boring. There are fewer restaurants, cinemas and shops to go to. Moreover, there is little public transport, which makes it difficult to get around if you don’t have a car. <strong class="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800 border border-indigo-200">(4) _________</strong>.</p>
        <p>In conclusion, there are both pros and cons to living in the countryside. However, in my opinion, the peacefulness of the countryside makes it a very attractive option.</p>
        <div class="pt-2 border-t border-slate-200 text-xs italic text-slate-700 space-y-1">
          <div><strong>A.</strong> People considering this move should weigh the benefits against the drawbacks</div>
          <div><strong>B.</strong> such as walking or cycling in the surrounding countryside</div>
          <div><strong>C.</strong> which means less noise and pollution</div>
          <div><strong>D.</strong> As a result, you can feel isolated if you live a long way from other people</div>
        </div>
      </div>
    `,
    options: [
      { text: 'People considering this move should weigh the benefits against the drawbacks', isCorrect: false },
      { text: 'such as walking or cycling in the surrounding countryside', isCorrect: false },
      { text: 'which means less noise and pollution', isCorrect: false },
      { text: 'As a result, you can feel isolated if you live a long way from other people', isCorrect: true }
    ],
    explanation: 'Ít phương tiện công cộng khiến việc đi lại khó khăn nếu không có ô tô, <strong>do đó bạn có thể cảm thấy bị cô lập (D)</strong>.'
  },
  {
    id: 'en_ck1_117',
    exKey: 'ex9',
    exTitle: 'Ex 9: Ghép câu/cụm vào đoạn (8 câu)',
    questionText: 'Passage 2 — Choose the best option (A, B, C, or D) for blank (5):',
    readingContext: `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2.5">
        <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Bài đọc 2 (Câu 5–8)</div>
        <p>Technology has attracted the attention of many people around the world, especially young people. They use electronic devices such as phones, laptops, tablets and computers. <strong class="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800 border border-indigo-200">(5) _________</strong>. These devices can be addictive, and people may use them for enjoyment rather than practical purposes. This overuse can have serious consequences. (6) _________.</p>
        <p>(7) _________. The effects of technology depend on how people use it. It has made information easier to access, which is useful for businesses and students. However, technology is not always used for positive purposes; for example, the development of weapons poses a threat to society.</p>
        <p>Addiction is a condition in which someone likes something so much that they lose control over their behavior. This is a growing concern today, especially among young people. Some have become so dependent on technological devices that they feel controlled by them. (8) _________.</p>
        <div class="pt-2 border-t border-slate-200 text-xs italic text-slate-700 space-y-1">
          <div><strong>A.</strong> It can harm people’s lives and mental health</div>
          <div><strong>B.</strong> Technology has both positive and negative effects on people’s lives</div>
          <div><strong>C.</strong> This widespread use has changed many young people’s lifestyles</div>
          <div><strong>D.</strong> As a result, they may spend hours on their devices without realizing how much time has passed.</div>
        </div>
      </div>
    `,
    options: [
      { text: 'It can harm people’s lives and mental health', isCorrect: false },
      { text: 'Technology has both positive and negative effects on people’s lives', isCorrect: false },
      { text: 'This widespread use has changed many young people’s lifestyles', isCorrect: true },
      { text: 'As a result, they may spend hours on their devices without realizing how much time has passed.', isCorrect: false }
    ],
    explanation: 'Câu trước nói giới trẻ dùng nhiều thiết bị điện tử; <strong>C. This widespread use...</strong> ("Việc sử dụng rộng rãi này đã làm thay đổi lối sống của nhiều bạn trẻ") liên kết trực tiếp về mạch ý.'
  },
  {
    id: 'en_ck1_118',
    exKey: 'ex9',
    exTitle: 'Ex 9: Ghép câu/cụm vào đoạn (8 câu)',
    questionText: 'Passage 2 — Choose the best option (A, B, C, or D) for blank (6):',
    readingContext: `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2.5">
        <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Bài đọc 2 (Câu 5–8)</div>
        <p>Technology has attracted the attention of many people around the world, especially young people. They use electronic devices such as phones, laptops, tablets and computers. (5) _________. These devices can be addictive, and people may use them for enjoyment rather than practical purposes. This overuse can have serious consequences. <strong class="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800 border border-indigo-200">(6) _________</strong>.</p>
        <p>(7) _________. The effects of technology depend on how people use it. It has made information easier to access, which is useful for businesses and students. However, technology is not always used for positive purposes; for example, the development of weapons poses a threat to society.</p>
        <p>Addiction is a condition in which someone likes something so much that they lose control over their behavior. This is a growing concern today, especially among young people. Some have become so dependent on technological devices that they feel controlled by them. (8) _________.</p>
        <div class="pt-2 border-t border-slate-200 text-xs italic text-slate-700 space-y-1">
          <div><strong>A.</strong> It can harm people’s lives and mental health</div>
          <div><strong>B.</strong> Technology has both positive and negative effects on people’s lives</div>
          <div><strong>C.</strong> This widespread use has changed many young people’s lifestyles</div>
          <div><strong>D.</strong> As a result, they may spend hours on their devices without realizing how much time has passed.</div>
        </div>
      </div>
    `,
    options: [
      { text: 'It can harm people’s lives and mental health', isCorrect: true },
      { text: 'Technology has both positive and negative effects on people’s lives', isCorrect: false },
      { text: 'This widespread use has changed many young people’s lifestyles', isCorrect: false },
      { text: 'As a result, they may spend hours on their devices without realizing how much time has passed.', isCorrect: false }
    ],
    explanation: 'Đại từ "It" trong <strong>A. It can harm people’s lives and mental health</strong> quy chiếu về "This overuse" (sự lạm dụng gây hậu quả nghiêm trọng) ngay câu trước.'
  },
  {
    id: 'en_ck1_119',
    exKey: 'ex9',
    exTitle: 'Ex 9: Ghép câu/cụm vào đoạn (8 câu)',
    questionText: 'Passage 2 — Choose the best option (A, B, C, or D) for blank (7):',
    readingContext: `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2.5">
        <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Bài đọc 2 (Câu 5–8)</div>
        <p>Technology has attracted the attention of many people around the world, especially young people. They use electronic devices such as phones, laptops, tablets and computers. (5) _________. These devices can be addictive, and people may use them for enjoyment rather than practical purposes. This overuse can have serious consequences. (6) _________.</p>
        <p><strong class="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800 border border-indigo-200">(7) _________</strong>. The effects of technology depend on how people use it. It has made information easier to access, which is useful for businesses and students. However, technology is not always used for positive purposes; for example, the development of weapons poses a threat to society.</p>
        <p>Addiction is a condition in which someone likes something so much that they lose control over their behavior. This is a growing concern today, especially among young people. Some have become so dependent on technological devices that they feel controlled by them. (8) _________.</p>
        <div class="pt-2 border-t border-slate-200 text-xs italic text-slate-700 space-y-1">
          <div><strong>A.</strong> It can harm people’s lives and mental health</div>
          <div><strong>B.</strong> Technology has both positive and negative effects on people’s lives</div>
          <div><strong>C.</strong> This widespread use has changed many young people’s lifestyles</div>
          <div><strong>D.</strong> As a result, they may spend hours on their devices without realizing how much time has passed.</div>
        </div>
      </div>
    `,
    options: [
      { text: 'It can harm people’s lives and mental health', isCorrect: false },
      { text: 'Technology has both positive and negative effects on people’s lives', isCorrect: true },
      { text: 'This widespread use has changed many young people’s lifestyles', isCorrect: false },
      { text: 'As a result, they may spend hours on their devices without realizing how much time has passed.', isCorrect: false }
    ],
    explanation: 'Đầu đoạn 2 cần câu chủ đề khái quát cả tác động tích cực (tiếp cận thông tin dễ hơn) lẫn tiêu cực (vũ khí đe dọa xã hội): <strong>B. Technology has both positive and negative effects on people’s lives</strong>.'
  },
  {
    id: 'en_ck1_120',
    exKey: 'ex9',
    exTitle: 'Ex 9: Ghép câu/cụm vào đoạn (8 câu)',
    questionText: 'Passage 2 — Choose the best option (A, B, C, or D) for blank (8):',
    readingContext: `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed text-slate-800 space-y-2.5">
        <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Bài đọc 2 (Câu 5–8)</div>
        <p>Technology has attracted the attention of many people around the world, especially young people. They use electronic devices such as phones, laptops, tablets and computers. (5) _________. These devices can be addictive, and people may use them for enjoyment rather than practical purposes. This overuse can have serious consequences. (6) _________.</p>
        <p>(7) _________. The effects of technology depend on how people use it. It has made information easier to access, which is useful for businesses and students. However, technology is not always used for positive purposes; for example, the development of weapons poses a threat to society.</p>
        <p>Addiction is a condition in which someone likes something so much that they lose control over their behavior. This is a growing concern today, especially among young people. Some have become so dependent on technological devices that they feel controlled by them. <strong class="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800 border border-indigo-200">(8) _________</strong>.</p>
        <div class="pt-2 border-t border-slate-200 text-xs italic text-slate-700 space-y-1">
          <div><strong>A.</strong> It can harm people’s lives and mental health</div>
          <div><strong>B.</strong> Technology has both positive and negative effects on people’s lives</div>
          <div><strong>C.</strong> This widespread use has changed many young people’s lifestyles</div>
          <div><strong>D.</strong> As a result, they may spend hours on their devices without realizing how much time has passed.</div>
        </div>
      </div>
    `,
    options: [
      { text: 'It can harm people’s lives and mental health', isCorrect: false },
      { text: 'Technology has both positive and negative effects on people’s lives', isCorrect: false },
      { text: 'This widespread use has changed many young people’s lifestyles', isCorrect: false },
      { text: 'As a result, they may spend hours on their devices without realizing how much time has passed.', isCorrect: true }
    ],
    explanation: 'Hệ quả của việc lệ thuộc quá mức vào thiết bị công nghệ là <strong>D. As a result, they may spend hours on their devices without realizing how much time has passed.</strong>'
  },

  // =========================================================================
  // EXERCISE 10: WRITING - REWRITE & COMPLETE SENTENCES (15 CÂU - TRANG 9–10)
  // =========================================================================
  {
    id: 'en_ck1_121',
    exKey: 'ex10',
    exTitle: 'Ex 10: Viết lại & Dựng câu (15 câu)',
    questionText: '<span class="text-xs font-bold uppercase text-indigo-600 block mb-1">Rewrite (1/6)</span> 1. The trains don’t run as frequently as the buses. <strong>(more)</strong>',
    options: [
      { text: 'The buses run more frequently than the trains.', isCorrect: true },
      { text: 'The trains run more frequently than the buses.', isCorrect: false },
      { text: 'The buses run more frequent than the trains.', isCorrect: false },
      { text: 'The buses don’t run more frequently than the trains.', isCorrect: false }
    ],
    explanation: 'Chuyển so sánh không bằng sang so sánh hơn: A don\'t V as adv as B → <strong>B + V + more + adv + than + A</strong>: <em>The buses run more frequently than the trains.</em>'
  },
  {
    id: 'en_ck1_122',
    exKey: 'ex10',
    exTitle: 'Ex 10: Viết lại & Dựng câu (15 câu)',
    questionText: '<span class="text-xs font-bold uppercase text-indigo-600 block mb-1">Rewrite (2/6)</span> 2. There are only a few waterwheels left in my village. <strong>(many)</strong>',
    options: [
      { text: 'There aren’t many waterwheels left in my village.', isCorrect: true },
      { text: 'There isn’t many waterwheels left in my village.', isCorrect: false },
      { text: 'There are many waterwheels left in my village.', isCorrect: false },
      { text: 'There aren’t many waterwheel left in my village.', isCorrect: false }
    ],
    explanation: '"only a few" (chỉ còn một vài) tương đương dạng phủ định "not many" (không còn nhiều). Vì "waterwheels" số nhiều nên dùng <strong>There aren’t many waterwheels left in my village.</strong>'
  },
  {
    id: 'en_ck1_123',
    exKey: 'ex10',
    exTitle: 'Ex 10: Viết lại & Dựng câu (15 câu)',
    questionText: '<span class="text-xs font-bold uppercase text-indigo-600 block mb-1">Rewrite (3/6)</span> 3. Julie finds making crafts boring. <strong>(keen)</strong>',
    options: [
      { text: 'Julie isn’t keen on making crafts.', isCorrect: true },
      { text: 'Julie isn’t keen in making crafts.', isCorrect: false },
      { text: 'Julie doesn’t keen on making crafts.', isCorrect: false },
      { text: 'Julie is keen on making crafts.', isCorrect: false }
    ],
    explanation: '"find sth boring" (thấy cái gì nhàm chán) = <strong>not be keen on + V-ing</strong>: <em>Julie isn’t keen on making crafts.</em>'
  },
  {
    id: 'en_ck1_124',
    exKey: 'ex10',
    exTitle: 'Ex 10: Viết lại & Dựng câu (15 câu)',
    questionText: '<span class="text-xs font-bold uppercase text-indigo-600 block mb-1">Rewrite (4/6)</span> 4. Students would rather do group projects than write long individual essays. <strong>(prefer)</strong>',
    options: [
      { text: 'Students prefer doing group projects to writing long individual essays.', isCorrect: true },
      { text: 'Students prefer doing group projects than writing long individual essays.', isCorrect: false },
      { text: 'Students prefer to do group projects to writing long individual essays.', isCorrect: false },
      { text: 'Students prefer do group projects to write long individual essays.', isCorrect: false }
    ],
    explanation: 'Cấu trúc đồng nghĩa: <strong>would rather V1 than V2 = prefer V1-ing to V2-ing</strong>: <em>Students prefer doing group projects to writing long individual essays.</em>'
  },
  {
    id: 'en_ck1_125',
    exKey: 'ex10',
    exTitle: 'Ex 10: Viết lại & Dựng câu (15 câu)',
    questionText: '<span class="text-xs font-bold uppercase text-indigo-600 block mb-1">Rewrite (5/6)</span> 5. Nam is a more engaging storyteller than Mai. <strong>(tells)</strong>',
    options: [
      { text: 'Nam tells stories more engagingly than Mai.', isCorrect: true },
      { text: 'Nam tells story more engaging than Mai.', isCorrect: false },
      { text: 'Nam tells stories more engaging than Mai.', isCorrect: false },
      { text: 'Mai tells stories more engagingly than Nam.', isCorrect: false }
    ],
    explanation: '"be a more engaging storyteller" chuyển sang động từ "tells stories" kèm trạng từ so sánh hơn: <strong>Nam tells stories more engagingly than Mai.</strong>'
  },
  {
    id: 'en_ck1_126',
    exKey: 'ex10',
    exTitle: 'Ex 10: Viết lại & Dựng câu (15 câu)',
    questionText: '<span class="text-xs font-bold uppercase text-indigo-600 block mb-1">Rewrite (6/6)</span> 6. If you don’t stop spending so much time playing video games, you will get addicted. <strong>(otherwise)</strong>',
    options: [
      { text: 'Stop spending so much time playing video games; otherwise, you will get addicted.', isCorrect: true },
      { text: 'If you stop spending so much time playing video games; otherwise, you will get addicted.', isCorrect: false },
      { text: 'You don’t stop spending so much time playing video games; otherwise, you will get addicted.', isCorrect: false },
      { text: 'Stop spend so much time playing video games, otherwise you get addicted.', isCorrect: false }
    ],
    explanation: 'Chuyển câu điều kiện "If you don’t V..." sang câu ghép dùng trạng từ liên kết <strong>; otherwise,</strong> (hoặc viết "You should stop spending...; otherwise, you will get addicted.").'
  },
  {
    id: 'en_ck1_127',
    exKey: 'ex10',
    exTitle: 'Ex 10: Viết lại & Dựng câu (15 câu)',
    questionText: '<span class="text-xs font-bold uppercase text-teal-600 block mb-1">Sentence Building (7/15)</span> 7. Where/ the Tay/ live?',
    options: [
      { text: 'Where do the Tay live?', isCorrect: true },
      { text: 'Where does the Tay live?', isCorrect: false },
      { text: 'Where are the Tay live?', isCorrect: false },
      { text: 'Where do the Tay lives?', isCorrect: false }
    ],
    explanation: '"The Tay" (người Tày) là chủ ngữ số nhiều nên mượn trợ động từ <strong>do</strong>: <em>Where do the Tay live?</em>'
  },
  {
    id: 'en_ck1_128',
    exKey: 'ex10',
    exTitle: 'Ex 10: Viết lại & Dựng câu (15 câu)',
    questionText: '<span class="text-xs font-bold uppercase text-teal-600 block mb-1">Sentence Building (8/15)</span> 8. The air/ mountains/ be/ clean/ than/ air/ lowlands.',
    options: [
      { text: 'The air in the mountains is cleaner than the air in the lowlands.', isCorrect: true },
      { text: 'The air in mountains is more clean than air in lowlands.', isCorrect: false },
      { text: 'The air in the mountains are cleaner than the air in the lowlands.', isCorrect: false },
      { text: 'The air at the mountains is cleaner than the air on the lowlands.', isCorrect: false }
    ],
    explanation: 'Không khí ("The air") không đếm được chia "is"; so sánh hơn của "clean" là "cleaner"; cụm địa điểm chuẩn: <em>in the mountains / in the lowlands</em>.'
  },
  {
    id: 'en_ck1_129',
    exKey: 'ex10',
    exTitle: 'Ex 10: Viết lại & Dựng câu (15 câu)',
    questionText: '<span class="text-xs font-bold uppercase text-teal-600 block mb-1">Sentence Building (9/15)</span> 9. You/ can/ learn/ lot/ about/ rural/ life/ by/ visit/ local/ farm.',
    options: [
      { text: 'You can learn a lot about rural life by visiting a local farm.', isCorrect: true },
      { text: 'You can learn lot about rural life by visit a local farm.', isCorrect: false },
      { text: 'You can to learn a lot about rural life by visiting local farm.', isCorrect: false },
      { text: 'You can learn a lot about rural life by visited the local farm.', isCorrect: false }
    ],
    explanation: 'Cấu trúc: <em>learn a lot about...</em> và sau giới từ "by" dùng V-ing (<em>by visiting a local farm</em>).'
  },
  {
    id: 'en_ck1_130',
    exKey: 'ex10',
    exTitle: 'Ex 10: Viết lại & Dựng câu (15 câu)',
    questionText: '<span class="text-xs font-bold uppercase text-teal-600 block mb-1">Sentence Building (10/15)</span> 10. It/ be/ important/ teenager/ develop/ social/ skill.',
    options: [
      { text: 'It is important for teenagers to develop social skills.', isCorrect: true },
      { text: 'It is important of teenagers developing social skill.', isCorrect: false },
      { text: 'It is important for teenager develop social skills.', isCorrect: false },
      { text: 'It is important to teenagers to develop social skills.', isCorrect: false }
    ],
    explanation: 'Cấu trúc: <strong>It is + adj + for sb + to V</strong>: <em>It is important for teenagers to develop social skills.</em>'
  },
  {
    id: 'en_ck1_131',
    exKey: 'ex10',
    exTitle: 'Ex 10: Viết lại & Dựng câu (15 câu)',
    questionText: '<span class="text-xs font-bold uppercase text-teal-600 block mb-1">Sentence Building (11/15)</span> 11. Parent/ ought/ listen/ their/ children/ more/ careful.',
    options: [
      { text: 'Parents ought to listen to their children more carefully.', isCorrect: true },
      { text: 'Parents ought listen to their children more careful.', isCorrect: false },
      { text: 'Parent ought to listen their children more carefully.', isCorrect: false },
      { text: 'Parents ought to listening to their children more carefully.', isCorrect: false }
    ],
    explanation: 'Cấu trúc: <strong>ought to + V</strong>, <strong>listen to sb</strong> và trạng từ so sánh hơn bổ nghĩa cho động từ "listen": <strong>more carefully</strong>.'
  },
  {
    id: 'en_ck1_132',
    exKey: 'ex10',
    exTitle: 'Ex 10: Viết lại & Dựng câu (15 câu)',
    questionText: '<span class="text-xs font-bold uppercase text-teal-600 block mb-1">Sentence Building (12/15)</span> 12. life/ countryside/ be/ peaceful/ than/ life/ city?',
    options: [
      { text: 'Is life in the countryside more peaceful than life in the city?', isCorrect: true },
      { text: 'Are life in the countryside peacefuler than life in the city?', isCorrect: false },
      { text: 'Is life in countryside more peaceful than life in city?', isCorrect: false },
      { text: 'Does life in the countryside be more peaceful than life in the city?', isCorrect: false }
    ],
    explanation: 'Câu hỏi nghi vấn với to-be: <strong>Is life in the countryside more peaceful than life in the city?</strong>'
  },
  {
    id: 'en_ck1_133',
    exKey: 'ex10',
    exTitle: 'Ex 10: Viết lại & Dựng câu (15 câu)',
    questionText: '<span class="text-xs font-bold uppercase text-teal-600 block mb-1">Sentence Building (13/15)</span> 13. Stilt/ house/ make/ from/ nature/ material/ like/ wood/ bamboo/ leave.',
    options: [
      { text: 'Stilt houses are made from natural materials like wood, bamboo, and leaves.', isCorrect: true },
      { text: 'Stilt house are made from nature materials like wood, bamboo, and leave.', isCorrect: false },
      { text: 'Stilt houses make from natural materials like wood, bamboo, and leaves.', isCorrect: false },
      { text: 'Stilt houses is made from natural material like wood, bamboo, and leaves.', isCorrect: false }
    ],
    explanation: 'Câu bị động hiện tại đơn với chủ ngữ số nhiều: <strong>Stilt houses are made from natural materials like wood, bamboo, and leaves.</strong>'
  },
  {
    id: 'en_ck1_134',
    exKey: 'ex10',
    exTitle: 'Ex 10: Viết lại & Dựng câu (15 câu)',
    questionText: '<span class="text-xs font-bold uppercase text-teal-600 block mb-1">Sentence Building (14/15)</span> 14. I/ detest/ hunt/ because/ I/ think/ it/ be/ cruel/ harm/ animal.',
    options: [
      { text: 'I detest hunting because I think it is cruel to harm animals.', isCorrect: true },
      { text: 'I detest to hunt because I think it is cruel harming animal.', isCorrect: false },
      { text: 'I detest hunting because I thinking it is cruel to harm animals.', isCorrect: false },
      { text: 'I detest hunt because I think it be cruel to harm animals.', isCorrect: false }
    ],
    explanation: 'Cấu trúc: <strong>detest + V-ing</strong> và <strong>It is cruel to V</strong> (thật tàn nhẫn khi làm hại động vật).'
  },
  {
    id: 'en_ck1_135',
    exKey: 'ex10',
    exTitle: 'Ex 10: Viết lại & Dựng câu (15 câu)',
    questionText: '<span class="text-xs font-bold uppercase text-teal-600 block mb-1">Sentence Building (15/15)</span> 15. Yesterday, it/ take/ them/ near/ an/ hour/ load/ all/ goods/ the/ truck.',
    options: [
      { text: 'Yesterday, it took them nearly an hour to load all the goods onto the truck.', isCorrect: true },
      { text: 'Yesterday, it takes them near an hour loading all goods to the truck.', isCorrect: false },
      { text: 'Yesterday, it took them nearly an hour load all the goods onto the truck.', isCorrect: false },
      { text: 'Yesterday, it was taking them nearly a hour to load all goods in the truck.', isCorrect: false }
    ],
    explanation: 'Quá khứ đơn với "Yesterday": <strong>It took + sb + time + to V</strong>, trạng từ <strong>nearly</strong> (gần 1 tiếng), và cụm <strong>load ... onto the truck</strong>.'
  }
];
