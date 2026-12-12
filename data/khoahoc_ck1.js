// =========================================================================
// DATA: KHOA HỌC TỰ NHIÊN 8 - CUỐI HỌC KÌ I (47 CÂU = 30 TRẮC NGHIỆM + 17 TỰ LUẬN)
// Bám sát 100% Đề cương Ôn tập Cuối học kì I - Trường THCS Nghĩa Tân (2026-2027)
// Phần A (Lý Bài 13–19) • Phần B (Hóa Bài 2–5) • Phần C (Sinh Bài 31, 33, 34)
// =========================================================================

window.SCIENCE_CK1_DATABASE = [
  // =======================================================================
  // PHẦN A - KHTN 1 (VẬT LÍ): TRẮC NGHIỆM (8 CÂU)
  // =======================================================================
  {
    id: 'sci_ck1_a_mc1',
    exKey: 'phy_mc',
    exTitle: 'Phần A (KHTN 1) • Trắc nghiệm (8 câu)',
    questionText: 'Phần A - Câu 1. Biện pháp nào sau đây nhằm làm giảm áp suất tác dụng lên bề mặt bị ép?',
    options: [
      { text: 'Mài lưỡi dao thật sắc trước khi thái thức ăn.', isCorrect: false },
      { text: 'Làm bản quai đeo ba lô to và rộng hơn.', isCorrect: true },
      { text: 'Làm đầu đinh thật nhọn để dễ đóng vào gỗ.', isCorrect: false },
      { text: 'Chất thêm hàng hóa lên xe tải có số bánh xe không đổi.', isCorrect: false }
    ],
    explanation: 'Áp suất p = F / S. Khi làm bản quai đeo ba lô to và rộng hơn nghĩa là tăng diện tích mặt bị ép S trong khi áp lực F giữ nguyên, nhờ đó giảm áp suất lên vai.'
  },
  {
    id: 'sci_ck1_a_mc2',
    exKey: 'phy_mc',
    exTitle: 'Phần A (KHTN 1) • Trắc nghiệm (8 câu)',
    questionText: 'Phần A - Câu 2. Một thùng hàng hình hộp chữ nhật có trọng lượng 600 N đặt nằm yên trên mặt sàn nằm ngang, diện tích tiếp xúc giữa đáy thùng và mặt sàn là 0,4 m². Áp suất do thùng hàng tác dụng lên mặt sàn là',
    options: [
      { text: '240 Pa.', isCorrect: false },
      { text: '150 Pa.', isCorrect: false },
      { text: '1500 Pa.', isCorrect: true },
      { text: '2400 Pa.', isCorrect: false }
    ],
    explanation: 'Thùng đặt trên mặt sàn nằm ngang nên áp lực F = P = 600 N. Áp suất p = F / S = 600 / 0,4 = <strong>1500 Pa</strong>.'
  },
  {
    id: 'sci_ck1_a_mc3',
    exKey: 'phy_mc',
    exTitle: 'Phần A (KHTN 1) • Trắc nghiệm (8 câu)',
    questionText: 'Phần A - Câu 3. Khi đổ nước vào một bình chứa, áp suất của nước tác dụng lên',
    options: [
      { text: 'chỉ đáy bình theo phương thẳng đứng hướng xuống dưới.', isCorrect: false },
      { text: 'chỉ thành bình theo phương nằm ngang.', isCorrect: false },
      { text: 'mặt thoáng của nước theo phương thẳng đứng hướng lên trên.', isCorrect: false },
      { text: 'đáy bình, thành bình và mọi vật đặt trong lòng chất lỏng theo mọi phương.', isCorrect: true }
    ],
    explanation: 'Khác với chất rắn chỉ gây áp suất theo phương của trọng lực, chất lỏng gây áp suất lên cả đáy bình, thành bình và mọi vật nhúng trong lòng chất lỏng theo mọi phương.'
  },
  {
    id: 'sci_ck1_a_mc4',
    exKey: 'phy_mc',
    exTitle: 'Phần A (KHTN 1) • Trắc nghiệm (8 câu)',
    questionText: 'Phần A - Câu 4. Khi xây dựng đập ngăn nước ở các hồ chứa thủy điện, người ta thường thiết kế phần chân đập dày và rộng hơn nhiều so với phần đỉnh đập. Nguyên nhân chủ yếu của thiết kế này là do:',
    options: [
      { text: 'càng xuống sâu, áp suất chất lỏng tác dụng lên thân đập càng lớn.', isCorrect: true },
      { text: 'ở gần mặt thoáng, nước gây ra lực đẩy Archimedes lớn hơn ở đáy.', isCorrect: false },
      { text: 'càng xuống sâu, trọng lượng riêng của nước càng giảm.', isCorrect: false },
      { text: 'áp suất khí quyển tại chân đập lớn hơn nhiều so với đỉnh đập.', isCorrect: false }
    ],
    explanation: 'Theo công thức p = d × h, áp suất chất lỏng tăng tỉ lệ thuận với độ sâu h. Tại chân đập, áp suất nước tác dụng rất lớn nên phải xây chân đập dày và rộng để chịu lực tốt, tránh vỡ đập.'
  },
  {
    id: 'sci_ck1_a_mc5',
    exKey: 'phy_mc',
    exTitle: 'Phần A (KHTN 1) • Trắc nghiệm (8 câu)',
    questionText: 'Phần A - Câu 5. Khi hút hết không khí bên trong một vỏ hộp sữa giấy rỗng, vỏ hộp bị bẹp dúm theo nhiều phía là do',
    options: [
      { text: 'trọng lượng của không khí trong hộp tăng đột ngột.', isCorrect: false },
      { text: 'áp suất của lớp vỏ giấy đẩy không khí ra ngoài.', isCorrect: false },
      { text: 'lực kéo của miệng làm thành hộp tự co lại.', isCorrect: false },
      { text: 'áp suất khí quyển bên ngoài ép vỏ hộp bẹp lại.', isCorrect: true }
    ],
    explanation: 'Khi hút hết không khí ra ngoài, áp suất bên trong vỏ hộp giảm mạnh, nhỏ hơn áp suất khí quyển bên ngoài. Áp suất khí quyển tác dụng từ mọi phía lớn hơn đã ép bẹp vỏ hộp sữa.'
  },
  {
    id: 'sci_ck1_a_mc6',
    exKey: 'phy_mc',
    exTitle: 'Phần A (KHTN 1) • Trắc nghiệm (8 câu)',
    questionText: 'Phần A - Câu 6. Dụng cụ nào sau đây hoạt động theo nguyên tắc đòn bẩy loại 2 cho lợi về lực?',
    options: [
      { text: 'Kéo cắt giấy.', isCorrect: false },
      { text: 'Cái nhíp.', isCorrect: false },
      { text: 'Đôi đũa gắp thức ăn.', isCorrect: false },
      { text: 'Cái kẹp tách vỏ hạt.', isCorrect: true }
    ],
    explanation: 'Ở cái kẹp tách vỏ hạt, điểm tựa O ở một đầu, hạt (vật cần ép) nằm ở giữa điểm tựa O và vị trí tay bóp (điểm đặt lực). Khoảng cách từ tay đến O lớn hơn từ hạt đến O nên luôn cho lợi về lực.'
  },
  {
    id: 'sci_ck1_a_mc7',
    exKey: 'phy_mc',
    exTitle: 'Phần A (KHTN 1) • Trắc nghiệm (8 câu)',
    questionText: 'Phần A - Câu 7. Khi mở cánh cửa quay quanh trục bản lề, để dùng lực nhỏ nhất mà vẫn mở được cửa dễ dàng, ta nên tác dụng lực đẩy vuông góc với mặt cửa tại vị trí nào?',
    options: [
      { text: 'Càng gần trục bản lề càng tốt.', isCorrect: false },
      { text: 'Ở chính giữa cánh cửa.', isCorrect: false },
      { text: 'Càng xa trục bản lề càng tốt (ở mép ngoài, vị trí tay nắm cửa).', isCorrect: true },
      { text: 'Tại bất kì vị trí nào trên cánh cửa vì tác dụng làm quay là như nhau.', isCorrect: false }
    ],
    explanation: 'Tác dụng làm quay (moment lực) phụ thuộc vào độ lớn lực và khoảng cách từ trục quay đến giá của lực. Đặt lực càng xa trục bản lề thì cánh tay đòn càng lớn, giúp chỉ cần dùng lực nhỏ vẫn mở được cửa dễ dàng.'
  },
  {
    id: 'sci_ck1_a_mc8',
    exKey: 'phy_mc',
    exTitle: 'Phần A (KHTN 1) • Trắc nghiệm (8 câu)',
    questionText: 'Phần A - Câu 8. Dụng cụ nào dưới đây hoạt động theo nguyên tắc đòn bẩy loại 1?',
    options: [
      { text: 'Bập bênh.', isCorrect: true },
      { text: 'Xẻng để xúc đất.', isCorrect: false },
      { text: 'Dập ghim.', isCorrect: false },
      { text: 'Cần câu cá.', isCorrect: false }
    ],
    explanation: 'Bập bênh là ví dụ điển hình của đòn bẩy loại 1 vì có điểm tựa O nằm ở giữa hai điểm đặt lực của hai người ngồi ở hai đầu.'
  },

  // =======================================================================
  // PHẦN A - KHTN 1 (VẬT LÍ): CÂU HỎI ÔN TẬP (6 CÂU) & BÀI TẬP TỰ LUẬN (2 CÂU)
  // =======================================================================
  {
    id: 'sci_ck1_a_theory1',
    exKey: 'phy_theory',
    exTitle: 'Phần A • Câu hỏi ôn tập (6 câu)',
    type: 'keypoint_checklist',
    questionText: 'Phần A (Ôn tập) - Câu 1. Áp lực là gì? Viết công thức tính áp suất trên một bề mặt, nêu tên và đơn vị của các đại lượng trong công thức.',
    totalPoints: 2,
    keypoints: [
      {
        pointNum: 1,
        title: 'Ý 1: Khái niệm áp lực',
        template: 'Áp lực là lực {k1} có phương {k2} với mặt bị ép.',
        slots: [
          { id: 'k1', expected: 'ép', options: ['ép', 'kéo giãn', 'đẩy ngang'] },
          { id: 'k2', expected: 'vuông góc', options: ['vuông góc', 'song song', 'hợp góc nhọn'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Ý 2: Công thức tính áp suất và các đại lượng',
        template: 'Công thức: {k3}; trong đó p là áp suất (đơn vị {k4}), F là áp lực (N), S là diện tích bị ép (m²).',
        slots: [
          { id: 'k3', expected: 'p = F / S', options: ['p = F / S', 'p = F × S', 'p = S / F'] },
          { id: 'k4', expected: 'Pa hoặc N/m²', options: ['Pa hoặc N/m²', 'N/m³', 'kg/m³'] }
        ]
      }
    ],
    fullSolution: '• <strong>Áp lực:</strong> Là lực ép có phương vuông góc với mặt bị ép.<br>• <strong>Công thức tính áp suất:</strong> <code>p = F / S</code><br>• <strong>Tên và đơn vị:</strong><br>  - <code>p</code>: áp suất, đơn vị là Paxcan (kí hiệu <code>Pa</code> hoặc <code>N/m²</code>; 1 Pa = 1 N/m²).<br>  - <code>F</code>: áp lực, đơn vị là niutơn (<code>N</code>).<br>  - <code>S</code>: diện tích mặt bị ép, đơn vị là mét vuông (<code>m²</code>).'
  },
  {
    id: 'sci_ck1_a_theory2',
    exKey: 'phy_theory',
    exTitle: 'Phần A • Câu hỏi ôn tập (6 câu)',
    type: 'keypoint_checklist',
    questionText: 'Phần A (Ôn tập) - Câu 2. Trình bày đặc điểm của áp suất chất lỏng và sự tồn tại của áp suất khí quyển. Lấy ví dụ minh họa trong thực tế cho mỗi loại áp suất trên.',
    totalPoints: 2,
    keypoints: [
      {
        pointNum: 1,
        title: 'Ý 1: Áp suất chất lỏng & ví dụ',
        template: 'Chất lỏng gây áp suất theo {k1} lên đáy bình, thành bình và mọi vật trong lòng nó; càng xuống sâu áp suất càng {k2}. Ví dụ: thiết kế chân đập thủy điện dày hơn đỉnh đập.',
        slots: [
          { id: 'k1', expected: 'mọi phương', options: ['mọi phương', 'duy nhất phương thẳng đứng', 'phương nằm ngang'] },
          { id: 'k2', expected: 'tăng', options: ['tăng', 'giảm', 'không đổi'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Ý 2: Áp suất khí quyển & ví dụ',
        template: 'Trái Đất được bao bọc bởi lớp khí quyển có trọng lượng nên gây ra {k3} tác dụng theo mọi phương lên bề mặt Trái Đất và mọi vật. Ví dụ: {k4}.',
        slots: [
          { id: 'k3', expected: 'áp suất khí quyển', options: ['áp suất khí quyển', 'lực đẩy Archimedes', 'lực ma sát nghỉ'] },
          { id: 'k4', expected: 'hút hết không khí làm bẹp hộp sữa giấy', options: ['hút hết không khí làm bẹp hộp sữa giấy', 'thả khúc gỗ nổi trên mặt hồ', 'mài dao sắc hơn để dễ cắt'] }
        ]
      }
    ],
    fullSolution: '• <strong>Đặc điểm áp suất chất lỏng:</strong> Chất lỏng gây áp suất theo mọi phương lên đáy bình, thành bình và mọi vật đặt trong lòng chất lỏng; áp suất chất lỏng phụ thuộc vào độ sâu (<code>p = d × h</code>), càng xuống sâu áp suất càng lớn.<br>  - <em>Ví dụ:</em> Chân đập thủy điện xây dày và rộng hơn đỉnh đập; người thợ lặn phải mặc bộ đồ lặn chịu áp suất cao.<br>• <strong>Sự tồn tại của áp suất khí quyển:</strong> Lớp không khí bao quanh Trái Đất có trọng lượng nên tạo ra áp suất khí quyển tác dụng lên Trái Đất và mọi vật trên Trái Đất theo mọi phương.<br>  - <em>Ví dụ:</em> Hút hết không khí trong hộp sữa rỗng làm hộp bị bẹp dúm theo nhiều phía; úp ngược cốc nước có tờ giấy che miệng cốc thì nước không chảy ra ngoài; giác mút dính chặt lên mặt kính.'
  },
  {
    id: 'sci_ck1_a_theory3',
    exKey: 'phy_theory',
    exTitle: 'Phần A • Câu hỏi ôn tập (6 câu)',
    type: 'keypoint_checklist',
    questionText: 'Phần A (Ôn tập) - Câu 3. Lực đẩy Archimedes là gì? Nêu phương, chiều và viết công thức tính độ lớn của lực này (ghi rõ tên và đơn vị của từng đại lượng).',
    totalPoints: 2,
    keypoints: [
      {
        pointNum: 1,
        title: 'Ý 1: Khái niệm, phương và chiều của lực đẩy Archimedes',
        template: 'Là lực đẩy của {k1} tác dụng lên vật nhúng trong nó; có phương {k2} và chiều hướng từ dưới lên trên.',
        slots: [
          { id: 'k1', expected: 'chất lỏng (hoặc chất khí)', options: ['chất lỏng (hoặc chất khí)', 'lực hút Trái Đất', 'đòn bẩy'] },
          { id: 'k2', expected: 'thẳng đứng', options: ['thẳng đứng', 'nằm ngang', 'bất kì'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Ý 2: Công thức tính độ lớn và các đại lượng',
        template: 'Công thức: {k3}; trong đó F_A là lực đẩy Archimedes (N), d là {k4} của chất lỏng (N/m³), V là thể tích phần chất lỏng bị vật chiếm chỗ (m³).',
        slots: [
          { id: 'k3', expected: 'F_A = d × V', options: ['F_A = d × V', 'F_A = d / V', 'F_A = D × h'] },
          { id: 'k4', expected: 'trọng lượng riêng', options: ['trọng lượng riêng', 'khối lượng riêng', 'áp suất'] }
        ]
      }
    ],
    fullSolution: '• <strong>Lực đẩy Archimedes:</strong> Là lực đẩy do chất lỏng tác dụng lên vật nhúng trong nó, có phương thẳng đứng và chiều từ dưới lên trên.<br>• <strong>Công thức:</strong> <code>F_A = d × V</code><br>  - <code>F_A</code>: độ lớn lực đẩy Archimedes (<code>N</code>).<br>  - <code>d</code>: trọng lượng riêng của chất lỏng (<code>N/m³</code>).<br>  - <code>V</code>: thể tích phần chất lỏng bị vật chiếm chỗ (<code>m³</code>).'
  },
  {
    id: 'sci_ck1_a_theory4',
    exKey: 'phy_theory',
    exTitle: 'Phần A • Câu hỏi ôn tập (6 câu)',
    type: 'keypoint_checklist',
    questionText: 'Phần A (Ôn tập) - Câu 4. Nêu điều kiện để một vật đặc khi nhúng chìm hoàn toàn trong lòng chất lỏng rồi buông tay sẽ nổi lên, chìm xuống hay lơ lửng. Khi vật đã nổi cân bằng trên mặt thoáng của chất lỏng, hãy so sánh phương, chiều và độ lớn của trọng lực với lực đẩy Archimedes tác dụng lên vật.',
    totalPoints: 2,
    keypoints: [
      {
        pointNum: 1,
        title: 'Ý 1: Điều kiện nổi, chìm, lơ lửng khi nhúng chìm hoàn toàn',
        template: 'Vật nổi lên khi F_A > P (hay d_vật < d_lỏng); vật {k1} khi F_A < P (hay d_vật > d_lỏng); vật {k2} khi F_A = P (hay d_vật = d_lỏng).',
        slots: [
          { id: 'k1', expected: 'chìm xuống', options: ['chìm xuống', 'bay lên', 'nổi hẳn lên'] },
          { id: 'k2', expected: 'lơ lửng', options: ['lơ lửng', 'chìm ngay lập tức', 'tăng trọng lượng'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Ý 2: Khi vật đã nổi cân bằng trên mặt thoáng',
        template: 'Lực đẩy Archimedes và trọng lực cùng phương {k3}, ngược chiều nhau (P hướng xuống, F_A hướng lên) và có độ lớn {k4}.',
        slots: [
          { id: 'k3', expected: 'thẳng đứng', options: ['thẳng đứng', 'nằm ngang', 'vuông góc nhau'] },
          { id: 'k4', expected: 'bằng nhau (F_A = P)', options: ['bằng nhau (F_A = P)', 'F_A lớn hơn P nhiều lần', 'P lớn hơn F_A'] }
        ]
      }
    ],
    fullSolution: '• <strong>Khi nhúng chìm vật đặc vào lòng chất lỏng rồi buông tay:</strong><br>  - Vật <strong>nổi lên</strong> khi <code>F_A &gt; P</code> (hay trọng lượng riêng của vật nhỏ hơn chất lỏng: <code>d_vật &lt; d_lỏng</code>).<br>  - Vật <strong>chìm xuống</strong> khi <code>F_A &lt; P</code> (hay <code>d_vật &gt; d_lỏng</code>).<br>  - Vật <strong>lơ lửng</strong> khi <code>F_A = P</code> (hay <code>d_vật = d_lỏng</code>).<br>• <strong>Khi vật đã nổi cân bằng trên mặt thoáng:</strong> Trọng lực <code>P</code> và lực đẩy Archimedes <code>F_A</code> là hai lực cân bằng: cùng phương thẳng đứng, ngược chiều nhau (<code>P</code> hướng xuống, <code>F_A</code> hướng lên) và có độ lớn bằng nhau (<code>F_A = P</code>, với V là phần thể tích vật chìm trong chất lỏng).'
  },
  {
    id: 'sci_ck1_a_theory5',
    exKey: 'phy_theory',
    exTitle: 'Phần A • Câu hỏi ôn tập (6 câu)',
    type: 'keypoint_checklist',
    questionText: 'Phần A (Ôn tập) - Câu 5. Moment lực là gì? Tác dụng làm quay của lực phụ thuộc vào những yếu tố nào?',
    totalPoints: 2,
    keypoints: [
      {
        pointNum: 1,
        title: 'Ý 1: Khái niệm moment lực',
        template: 'Moment lực là đại lượng đặc trưng cho {k1} của lực tác dụng lên vật quay quanh một trục cố định.',
        slots: [
          { id: 'k1', expected: 'tác dụng làm quay', options: ['tác dụng làm quay', 'tác dụng làm biến dạng', 'tác dụng nén vuông góc'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Ý 2: Hai yếu tố ảnh hưởng đến tác dụng làm quay',
        template: 'Tác dụng làm quay phụ thuộc vào {k2} của lực (lực càng lớn tác dụng quay càng mạnh) và {k3} từ trục quay đến giá của lực (càng lớn tác dụng quay càng mạnh).',
        slots: [
          { id: 'k2', expected: 'độ lớn', options: ['độ lớn', 'màu sắc', 'nhiệt độ'] },
          { id: 'k3', expected: 'khoảng cách', options: ['khoảng cách', 'khối lượng', 'diện tích'] }
        ]
      }
    ],
    fullSolution: '• <strong>Moment lực:</strong> Tác dụng làm quay của một lực lên vật quay quanh một trục cố định được đặc trưng bằng moment lực.<br>• <strong>Hai yếu tố ảnh hưởng:</strong><br>  1. Độ lớn của lực tác dụng (lực càng lớn, moment lực càng lớn).<br>  2. Khoảng cách từ trục quay đến giá của lực (khoảng cách càng lớn, tác dụng làm quay càng lớn).'
  },
  {
    id: 'sci_ck1_a_theory6',
    exKey: 'phy_theory',
    exTitle: 'Phần A • Câu hỏi ôn tập (6 câu)',
    type: 'keypoint_checklist',
    questionText: 'Phần A (Ôn tập) - Câu 6. Đòn bẩy là gì? Có mấy loại đòn bẩy? Nêu đặc điểm (vị trí điểm tựa, điểm đặt lực) và lấy ví dụ minh họa cho mỗi loại.',
    totalPoints: 2,
    keypoints: [
      {
        pointNum: 1,
        title: 'Ý 1: Khái niệm đòn bẩy & phân loại',
        template: 'Đòn bẩy là một thanh cứng có thể quay quanh một {k1} xác định. Có 3 loại đòn bẩy phân theo vị trí điểm tựa O, điểm đặt lực tác dụng và vị trí vật.',
        slots: [
          { id: 'k1', expected: 'trục quay (điểm tựa O)', options: ['trục quay (điểm tựa O)', 'mặt phẳng nghiêng', 'lực kế'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Ý 2: Đặc điểm 3 loại đòn bẩy & ví dụ',
        template: 'Loại 1: {k2} ở giữa (vd: bập bênh, kéo). Loại 2: {k3} ở giữa (vd: kẹp tách hạt, xe cút kít - cho lợi về lực). Loại 3: lực tác dụng ở giữa (vd: nhíp, đũa - không lợi về lực).',
        slots: [
          { id: 'k2', expected: 'điểm tựa O', options: ['điểm tựa O', 'vật cần nâng', 'tay cầm'] },
          { id: 'k3', expected: 'vật (lực cản)', options: ['vật (lực cản)', 'điểm tựa O', 'lực tác dụng'] }
        ]
      }
    ],
    fullSolution: '• <strong>Đòn bẩy:</strong> Là một vật rắn (thanh cứng) có thể quay quanh một trục cố định (điểm tựa O) khi có lực tác dụng vào.<br>• <strong>Phân loại (3 loại):</strong><br>  - <em>Đòn bẩy loại 1:</em> Điểm tựa O nằm giữa điểm đặt lực tác dụng và vật (ví dụ: bập bênh, kéo cắt giấy, búa nhổ đinh). Có thể cho lợi hoặc không lợi về lực tùy vị trí điểm tựa.<br>  - <em>Đòn bẩy loại 2:</em> Vật nằm giữa điểm tựa O và điểm đặt lực tác dụng (ví dụ: kẹp tách vỏ hạt, xe cút kít). Luôn cho lợi về lực.<br>  - <em>Đòn bẩy loại 3 (hoặc loại 2 không lợi lực theo một số cách gọi):</em> Điểm đặt lực tác dụng nằm giữa điểm tựa O và vật (ví dụ: cái nhíp, đôi đũa, cần câu cá). Không cho lợi về lực nhưng cho lợi về đường đi và thao tác chính xác.'
  },
  {
    id: 'sci_ck1_a_calc9',
    exKey: 'phy_calc',
    exTitle: 'Phần A • Bài tập tự luận (Câu 9–10)',
    type: 'keypoint_checklist',
    questionText: 'Phần A (Bài tập) - Câu 9. Móc lực kế vào một vật có khối lượng m = 2 kg và thể tích V = 1,6 dm³. Xác định số chỉ của lực kế trong các trường hợp:<br>a) Vật ở ngoài không khí.<br>b) Vật ngập hoàn toàn trong nước. Biết trọng lượng riêng của nước là 10 000 N/m³.',
    totalPoints: 2,
    keypoints: [
      {
        pointNum: 1,
        title: 'Ý a: Số chỉ lực kế ngoài không khí',
        template: 'Trọng lượng vật P = 10 × m = 10 × 2 = {k1} N. Vậy ngoài không khí lực kế chỉ {k1} N.',
        slots: [
          { id: 'k1', expected: '20', options: ['20', '2', '16'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Ý b: Số chỉ lực kế khi vật ngập hoàn toàn trong nước',
        template: 'Đổi V = 1,6 dm³ = 0,0016 m³. Lực đẩy Archimedes F_A = d × V = 10 000 × 0,0016 = {k2} N. Số chỉ lực kế là F = P − F_A = 20 − 16 = {k3} N.',
        slots: [
          { id: 'k2', expected: '16', options: ['16', '1,6', '160'] },
          { id: 'k3', expected: '4', options: ['4', '36', '18,4'] }
        ]
      }
    ],
    fullSolution: '• <strong>a) Ngoài không khí:</strong> Số chỉ lực kế bằng trọng lượng vật: <code>P = 10m = 10 × 2 = 20 N</code>.<br>• <strong>b) Ngập hoàn toàn trong nước:</strong><br>  - Đổi <code>V = 1,6 dm³ = 0,0016 m³</code>.<br>  - Lực đẩy Archimedes tác dụng lên vật: <code>F_A = d_nước × V = 10 000 × 0,0016 = 16 N</code>.<br>  - Số chỉ của lực kế khi vật ngập trong nước: <code>F = P − F_A = 20 − 16 = 4 N</code>.'
  },
  {
    id: 'sci_ck1_a_calc10',
    exKey: 'phy_calc',
    exTitle: 'Phần A • Bài tập tự luận (Câu 9–10)',
    type: 'keypoint_checklist',
    questionText: 'Phần A (Bài tập) - Câu 10. Treo một khối kim loại kín làm bằng nhôm vào một lực kế ở ngoài không khí thì lực kế chỉ 5,4 N. Khi nhúng ngập 1/2 thể tích khối kim loại đó vào trong một bình chứa đầy nước đến miệng thì lực kế chỉ 1,4 N. Biết trọng lượng riêng của nước là d = 10 000 N/m³ và khối lượng riêng của nhôm nguyên chất là D = 2 700 kg/m³.<br>a) Tính lực đẩy Archimedes tác dụng lên khối kim loại khi nhúng ngập 1/2 thể tích và tính thể tích toàn phần của khối kim loại đó.<br>b) Nếu tháo lực kế và thả tự do khối kim loại này vào trong nước thì khối kim loại sẽ nổi, chìm hay lơ lửng? Giải thích. Xác định thể tích nước đã tràn ra khỏi bình khi nhúng ngập 1/2 khối kim loại lúc đầu.<br>c) Hãy cho biết khối nhôm trên là đặc hay rỗng? Nếu rỗng, hãy tính thể tích phần rỗng bên trong nó.',
    visualComponent: `
      <div class="my-3 p-3 bg-sky-50/70 border border-sky-200 rounded-2xl flex flex-col items-center">
        <svg viewBox="0 0 340 135" class="w-full max-w-sm h-auto">
          <rect x="6" y="6" width="328" height="123" rx="10" fill="#f8fafc" stroke="#38bdf8" stroke-width="1.2"/>
          <text x="170" y="22" font-size="9.5" font-weight="800" fill="#0369a1" text-anchor="middle">THÍ NGHIỆM KHỐI NHÔM ĐẶC HAY RỖNG</text>
          <!-- Ngoài không khí -->
          <line x1="75" y1="30" x2="75" y2="52" stroke="#334155" stroke-width="2"/>
          <rect x="55" y="52" width="40" height="36" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
          <text x="75" y="73" font-size="9" font-weight="800" fill="#1e293b" text-anchor="middle">5,4 N</text>
          <text x="75" y="105" font-size="8.5" font-weight="700" fill="#0369a1" text-anchor="middle">Ngoài không khí (P)</text>
          <!-- Trong nước ngập 1/2 -->
          <rect x="200" y="52" width="80" height="62" rx="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
          <line x1="240" y1="30" x2="240" y2="42" stroke="#334155" stroke-width="2"/>
          <rect x="220" y="42" width="40" height="36" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
          <rect x="220" y="60" width="40" height="18" fill="#94a3b8" opacity="0.5"/>
          <text x="240" y="56" font-size="8.5" font-weight="800" fill="#1e293b" text-anchor="middle">1,4 N</text>
          <text x="240" y="102" font-size="8" font-weight="700" fill="#0369a1" text-anchor="middle">Ngập 1/2 V trong nước</text>
          <text x="160" y="72" font-size="11" font-weight="800" fill="#0284c7">→</text>
        </svg>
        <span class="text-[11px] text-sky-900 font-bold mt-1">F_A(1/2) = 5,4 − 1,4 = 4 N • V_chìm = 400 cm³ • V_toàn phần = 800 cm³</span>
      </div>
    `,
    totalPoints: 3,
    keypoints: [
      {
        pointNum: 1,
        title: 'Ý a: Lực đẩy Archimedes (1/2 thể tích) & thể tích toàn phần',
        template: 'F_A(1/2) = 5,4 − 1,4 = {k1} N => V_chìm = F_A / d = 4 / 10 000 = 0,0004 m³ = 400 cm³. Thể tích toàn phần V = 2 × 400 = {k2} cm³.',
        slots: [
          { id: 'k1', expected: '4', options: ['4', '6,8', '1,4'] },
          { id: 'k2', expected: '800', options: ['800', '400', '200'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Ý b: Thả tự do khối sẽ nổi/chìm & thể tích nước tràn',
        template: 'Khi ngập hết, F_Amax = 10 000 × 0,0008 = 8 N > P (5,4 N) nên vật sẽ {k3}. Thể tích nước tràn ra khi nhúng ngập 1/2 lúc đầu là {k4} cm³.',
        slots: [
          { id: 'k3', expected: 'nổi lên mặt thoáng', options: ['nổi lên mặt thoáng', 'chìm xuống đáy', 'lơ lửng'] },
          { id: 'k4', expected: '400', options: ['400', '800', '200'] }
        ]
      },
      {
        pointNum: 3,
        title: 'Ý c: Kiểm tra khối nhôm đặc hay rỗng & thể tích phần rỗng',
        template: 'Khối lượng m = 0,54 kg => V_nhôm đặc = m / D = 0,54 / 2 700 = 0,0002 m³ = {k5} cm³ < 800 cm³. Vậy khối bị rỗng với V_rỗng = {k6} cm³.',
        slots: [
          { id: 'k5', expected: '200', options: ['200', '540', '400'] },
          { id: 'k6', expected: '600', options: ['600', '200', '400'] }
        ]
      }
    ],
    fullSolution: '• <strong>a) Lực đẩy Archimedes & Thể tích toàn phần:</strong><br>  - Lực đẩy Archimedes khi nhúng ngập 1/2 thể tích: <code>F_A = P − F = 5,4 − 1,4 = 4 N</code>.<br>  - Thể tích phần chìm (bằng 1/2 V): <code>V_chìm = F_A / d = 4 / 10 000 = 0,0004 m³ = 400 cm³</code>.<br>  - Thể tích toàn phần của khối kim loại: <code>V = 2 × 400 = 800 cm³ = 0,0008 m³</code>.<br>• <strong>b) Thả tự do & Thể tích nước tràn:</strong><br>  - Nếu nhúng chìm hoàn toàn trong nước, lực đẩy Archimedes cực đại là <code>F_Amax = d × V = 10 000 × 0,0008 = 8 N</code>. Vì <code>F_Amax (8 N) &gt; P (5,4 N)</code> nên khối kim loại sẽ <strong>nổi lên mặt thoáng</strong>.<br>  - Thể tích nước tràn ra khỏi bình đầy lúc nhúng ngập 1/2 khối kim loại chính bằng thể tích phần chìm: <code>V_tràn = 400 cm³ = 0,4 lít</code>.<br>• <strong>c) Đặc hay rỗng:</strong><br>  - Khối lượng của khối nhôm: <code>m = P / 10 = 5,4 / 10 = 0,54 kg</code>.<br>  - Thể tích phần nhôm đặc nguyên chất: <code>V_nhôm = m / D = 0,54 / 2 700 = 0,0002 m³ = 200 cm³</code>.<br>  - Vì <code>V_toàn phần (800 cm³) &gt; V_nhôm (200 cm³)</code> nên khối nhôm trên <strong>rỗng</strong>. Thể tích phần rỗng là: <code>V_rỗng = 800 − 200 = 600 cm³</code>.'
  },

  // =======================================================================
  // PHẦN B - KHTN 2 (HÓA HỌC): TỰ LUẬN (7 CÂU)
  // =======================================================================
  {
    id: 'sci_ck1_b_essay1',
    exKey: 'chem_essay',
    exTitle: 'Phần B (KHTN 2) • Tự luận (7 câu)',
    type: 'keypoint_checklist',
    questionText: 'Phần B (Tự luận) - Câu 1. Khí X là chất khí chiếm khoảng 21% thể tích không khí, có vai trò duy trì sự sống và sự cháy.<br>a) Biết tỉ khối của khí X so với khí hydrogen (H₂) là 16. Xác định khối lượng mol và công thức hóa học của X.<br>b) Nêu 2 ứng dụng quan trọng của khí X trong đời sống và y tế.',
    totalPoints: 2,
    keypoints: [
      {
        pointNum: 1,
        title: 'Ý a: Khối lượng mol và công thức hóa học của khí X',
        template: 'M_X = d_(X/H₂) × 2 = 16 × 2 = {k1} g/mol. Vậy X là khí {k2}.',
        slots: [
          { id: 'k1', expected: '32', options: ['32', '16', '44'] },
          { id: 'k2', expected: 'oxygen (O₂)', options: ['oxygen (O₂)', 'sulfur dioxide (SO₂)', 'nitrogen (N₂)'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Ý b: 2 ứng dụng quan trọng trong đời sống và y tế',
        template: 'Khí oxygen dùng để duy trì sự hô hấp của con người, sinh vật và cung cấp cho {k3}; ngoài ra còn dùng để {k4}.',
        slots: [
          { id: 'k3', expected: 'bình thở y tế cấp cứu bệnh nhân suy hô hấp', options: ['bình thở y tế cấp cứu bệnh nhân suy hô hấp', 'bình chữa cháy dập lửa', 'sản xuất phân đạm urea'] },
          { id: 'k4', expected: 'hàn cắt kim loại và đốt nhiên liệu', options: ['hàn cắt kim loại và đốt nhiên liệu', 'làm đông lạnh băng khô', 'bơm bóng bay do nhẹ hơn không khí'] }
        ]
      }
    ],
    fullSolution: '• <strong>a) Xác định khí X:</strong><br>  - <code>M_X = d_(X/H₂) × M_(H₂) = 16 × 2 = 32 g/mol</code>.<br>  - Kết hợp tính chất chiếm 21% không khí và duy trì sự sống, sự cháy → X là khí <strong>oxygen</strong>, công thức hóa học là <strong>O₂</strong>.<br>• <strong>b) Ứng dụng quan trọng:</strong><br>  1. <em>Trong đời sống & y tế:</em> Duy trì sự hô hấp cho con người, động thực vật; dùng trong bình khí thở cho bệnh nhân khó thở, thợ lặn, phi công.<br>  2. <em>Trong sản xuất:</em> Dùng để đốt cháy nhiên liệu (đèn xì hàn cắt kim loại, luyện gang thép, phóng tàu vũ trụ).'
  },
  {
    id: 'sci_ck1_b_essay2',
    exKey: 'chem_essay',
    exTitle: 'Phần B (KHTN 2) • Tự luận (7 câu)',
    type: 'keypoint_checklist',
    questionText: 'Phần B (Tự luận) - Câu 2. Khí A có công thức hóa học dạng XO₂ (khí sinh ra khi đốt than củi hoặc khí thải của động cơ xe máy). Tỉ khối của A so với khí hydrogen (H₂) là 22.<br>a) Xác định tên và công thức hóa học của khí A.<br>b) Nêu 1 ứng dụng quan trọng của khí A. Giải thích theo hiểu biết mà em đã học.',
    totalPoints: 2,
    keypoints: [
      {
        pointNum: 1,
        title: 'Ý a: Tên và công thức hóa học của khí A',
        template: 'M_A = 22 × 2 = {k1} g/mol => M_X + 2×16 = 44 => M_X = 12 (Carbon C). Vậy A là {k2}.',
        slots: [
          { id: 'k1', expected: '44', options: ['44', '64', '22'] },
          { id: 'k2', expected: 'carbon dioxide (CO₂)', options: ['carbon dioxide (CO₂)', 'sulfur dioxide (SO₂)', 'nitrogen dioxide (NO₂)'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Ý b: Ứng dụng quan trọng của khí A và giải thích',
        template: 'Khí CO₂ được dùng trong {k3} vì CO₂ {k4} và nặng hơn không khí (44 > 29) nên bao phủ, ngăn cách ngọn lửa với oxygen.',
        slots: [
          { id: 'k3', expected: 'bình chữa cháy để dập tắt đám cháy', options: ['bình chữa cháy để dập tắt đám cháy', 'bình dưỡng khí cho thợ lặn', 'nhiên liệu đốt lò luyện kim'] },
          { id: 'k4', expected: 'không cháy và không duy trì sự cháy', options: ['không cháy và không duy trì sự cháy', 'kích thích sự cháy diễn ra mạnh hơn', 'nhẹ hơn không khí nhiều lần'] }
        ]
      }
    ],
    fullSolution: '• <strong>a) Xác định khí A:</strong><br>  - <code>M_A = 22 × 2 = 44 g/mol</code>.<br>  - Theo công thức <code>XO₂</code>: <code>M_X + 2 × 16 = 44 ⇒ M_X = 12</code> (nguyên tố Carbon <code>C</code>).<br>  - Tên gọi: <strong>Carbon dioxide</strong>; công thức hóa học: <strong>CO₂</strong>.<br>• <strong>b) Ứng dụng & giải thích:</strong><br>  - Khí <code>CO₂</code> dùng để nạp vào bình chữa cháy dập tắt các đám cháy thông thường vì <code>CO₂</code> không cháy, không duy trì sự cháy và nặng hơn không khí (~1,52 lần) nên dễ dàng chìm xuống bao phủ vùng cháy, cách li chất cháy với khí oxygen.'
  },
  {
    id: 'sci_ck1_b_essay3',
    exKey: 'chem_essay',
    exTitle: 'Phần B (KHTN 2) • Tự luận (7 câu)',
    type: 'keypoint_checklist',
    questionText: 'Phần B (Tự luận) - Câu 3. Ở 25°C, bạn Nam hòa tan 18 gam muối ăn (NaCl) vào 182 gam nước cất để làm nước muối súc miệng.<br>a) Tính nồng độ phần trăm (C%) của dung dịch nước muối Nam vừa pha.<br>b) Dung dịch trên đã bão hòa chưa? Biết độ tan của NaCl ở 25°C là 36 gam / 100 gam H₂O.',
    totalPoints: 2,
    keypoints: [
      {
        pointNum: 1,
        title: 'Ý a: Tính nồng độ phần trăm (C%)',
        template: 'Khối lượng dung dịch m_dd = 18 + 182 = {k1} g. Nồng độ C% = (18 / 200) × 100% = {k2}.',
        slots: [
          { id: 'k1', expected: '200', options: ['200', '182', '164'] },
          { id: 'k2', expected: '9%', options: ['9%', '18%', '10%'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Ý b: Kiểm tra dung dịch bão hòa ở 25°C',
        template: 'Lượng NaCl tối đa tan trong 182 g nước là (182 × 36)/100 = {k3} g > 18 g. Vậy dung dịch trên {k4}.',
        slots: [
          { id: 'k3', expected: '65,52', options: ['65,52', '36', '18'] },
          { id: 'k4', expected: 'chưa bão hòa', options: ['chưa bão hòa', 'đã bão hòa', 'quá bão hòa'] }
        ]
      }
    ],
    fullSolution: '• <strong>a) Tính C%:</strong><br>  - <code>m_dd = m_NaCl + m_nước = 18 + 182 = 200 gam</code>.<br>  - <code>C% = (18 / 200) × 100% = 9%</code>.<br>• <strong>b) Dung dịch bão hòa chưa?</strong><br>  - Độ tan của NaCl ở 25°C là 36 g / 100 g nước, nên lượng NaCl tối đa hòa tan được trong 182 g nước là: <code>m_max = (182 × 36) / 100 = 65,52 gam</code>.<br>  - Vì <code>18 g &lt; 65,52 g</code> (vẫn hòa tan thêm được muối) nên dung dịch nước muối trên <strong>chưa bão hòa</strong>.'
  },
  {
    id: 'sci_ck1_b_essay4',
    exKey: 'chem_essay',
    exTitle: 'Phần B (KHTN 2) • Tự luận (7 câu)',
    type: 'keypoint_checklist',
    questionText: 'Phần B (Tự luận) - Câu 4. Tính khối lượng sodium hydroxide (NaOH) cần thiết để pha chế được 250 mL dung dịch NaOH nồng độ 0,4M cho bài thực hành hóa học. (Cho Na = 23, O = 16, H = 1)',
    totalPoints: 2,
    keypoints: [
      {
        pointNum: 1,
        title: 'Ý 1: Tính số mol chất tan NaOH',
        template: 'Đổi V = 250 mL = {k1} lít. Số mol NaOH là n = C_M × V = 0,4 × 0,25 = {k2} mol.',
        slots: [
          { id: 'k1', expected: '0,25', options: ['0,25', '2,5', '25'] },
          { id: 'k2', expected: '0,1', options: ['0,1', '1', '0,16'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Ý 2: Tính khối lượng NaOH',
        template: 'M_NaOH = 23 + 16 + 1 = 40 g/mol => m_NaOH = 0,1 × 40 = {k3} gam.',
        slots: [
          { id: 'k3', expected: '4', options: ['4', '40', '0,4'] }
        ]
      }
    ],
    fullSolution: '• Đổi <code>V = 250 mL = 0,25 lít</code>.<br>• Số mol NaOH cần dùng: <code>n = C_M × V = 0,4 × 0,25 = 0,1 mol</code>.<br>• Khối lượng NaOH cần lấy: <code>m = n × M = 0,1 × (23 + 16 + 1) = 0,1 × 40 = 4 gam</code>.'
  },
  {
    id: 'sci_ck1_b_essay5',
    exKey: 'chem_essay',
    exTitle: 'Phần B (KHTN 2) • Tự luận (7 câu)',
    type: 'keypoint_checklist',
    questionText: 'Phần B (Tự luận) - Câu 5. Trình bày cách tính toán và quy trình pha chế:<br>a) 200 gam dung dịch NaCl nồng độ 2% từ muối ăn khan và nước cất.<br>b) 400 mL dung dịch NaCl nồng độ 1M từ dung dịch NaCl 2M sẵn có.',
    totalPoints: 2,
    keypoints: [
      {
        pointNum: 1,
        title: 'Ý a: Pha 200 g dd NaCl 2% từ muối khan và nước',
        template: 'm_NaCl = (200 × 2)/100 = {k1} g; m_nước = 200 − 4 = {k2} g. Cân 4 g NaCl cho vào cốc, thêm 196 g nước cất và khuấy đều cho tan hết.',
        slots: [
          { id: 'k1', expected: '4', options: ['4', '2', '40'] },
          { id: 'k2', expected: '196', options: ['196', '200', '198'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Ý b: Pha 400 mL dd NaCl 1M từ dd NaCl 2M sẵn có',
        template: 'n_NaCl = 1 × 0,4 = 0,4 mol => V_(dd 2M) = 0,4 / 2 = 0,2 L = {k3} mL. Đong 200 mL dd NaCl 2M cho vào bình/cốc, thêm nước cất đến vạch {k4} mL rồi khuấy đều.',
        slots: [
          { id: 'k3', expected: '200', options: ['200', '100', '400'] },
          { id: 'k4', expected: '400', options: ['400', '200', '600'] }
        ]
      }
    ],
    fullSolution: '• <strong>a) Pha 200 g dd NaCl 2%:</strong><br>  - <em>Tính toán:</em> <code>m_NaCl = (200 × 2) / 100 = 4 gam</code>; <code>m_nước = 200 − 4 = 196 gam</code> (≈ 196 mL).<br>  - <em>Cách pha chế:</em> Cân chính xác 4 g NaCl khan cho vào cốc thủy tinh dung tích lớn hơn 200 mL; đong 196 g (196 mL) nước cất đổ vào cốc, khuấy đều đến khi tan hoàn toàn thu được 200 g dd NaCl 2%.<br>• <strong>b) Pha 400 mL dd NaCl 1M từ dd NaCl 2M:</strong><br>  - <em>Tính toán:</em> <code>n_NaCl = 1 × 0,4 = 0,4 mol</code>; thể tích dd NaCl 2M cần lấy là <code>V = 0,4 / 2 = 0,2 L = 200 mL</code>.<br>  - <em>Cách pha chế:</em> Đong chính xác 200 mL dd NaCl 2M cho vào cốc chia độ (hoặc bình định mức) 400–500 mL, thêm từ từ nước cất đến đúng vạch 400 mL và khuấy đều.'
  },
  {
    id: 'sci_ck1_b_essay6',
    exKey: 'chem_essay',
    exTitle: 'Phần B (KHTN 2) • Tự luận (7 câu)',
    type: 'keypoint_checklist',
    questionText: 'Phần B (Tự luận) - Câu 6. Trộn 150 gam dung dịch đường glucose 10% (dung dịch A) với 250 gam dung dịch đường glucose 20% (dung dịch B) thu được dung dịch C.<br>a) Tính khối lượng đường glucose có trong dung dịch A, dung dịch B và dung dịch C.<br>b) Tính nồng độ phần trăm (C%) của dung dịch C thu được.',
    totalPoints: 2,
    keypoints: [
      {
        pointNum: 1,
        title: 'Ý a: Khối lượng đường glucose trong A, B và C',
        template: 'm_đường(A) = 150×10% = {k1} g; m_đường(B) = 250×20% = {k2} g => Tổng m_đường(C) = 15 + 50 = {k3} g.',
        slots: [
          { id: 'k1', expected: '15', options: ['15', '10', '30'] },
          { id: 'k2', expected: '50', options: ['50', '20', '25'] },
          { id: 'k3', expected: '65', options: ['65', '35', '75'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Ý b: Nồng độ phần trăm của dung dịch C',
        template: 'm_dd(C) = 150 + 250 = 400 g => C%_C = (65 / 400) × 100% = {k4}.',
        slots: [
          { id: 'k4', expected: '16,25%', options: ['16,25%', '15%', '30%'] }
        ]
      }
    ],
    fullSolution: '• <strong>a) Khối lượng chất tan:</strong><br>  - Trong dung dịch A: <code>m_A = (150 × 10) / 100 = 15 gam</code>.<br>  - Trong dung dịch B: <code>m_B = (250 × 20) / 100 = 50 gam</code>.<br>  - Trong dung dịch C: <code>m_C = 15 + 50 = 65 gam</code>.<br>• <strong>b) Nồng độ phần trăm dd C:</strong><br>  - Khối lượng dung dịch C: <code>m_dd(C) = 150 + 250 = 400 gam</code>.<br>  - <code>C%_C = (65 / 400) × 100% = 16,25%</code>.'
  },
  {
    id: 'sci_ck1_b_essay7',
    exKey: 'chem_essay',
    exTitle: 'Phần B (KHTN 2) • Tự luận (7 câu)',
    type: 'keypoint_checklist',
    questionText: 'Phần B (Tự luận) - Câu 7. Đốt cháy hoàn toàn m gam cồn sinh học (ethanol) cần dùng vừa đủ 9,6 gam khí oxygen (O₂), thu được 8,8 gam khí carbon dioxide (CO₂) và 5,4 gam hơi nước (H₂O).<br>a) Viết biểu thức định luật bảo toàn khối lượng cho phản ứng trên.<br>b) Tính khối lượng cồn (m) đã tham gia phản ứng.',
    totalPoints: 2,
    keypoints: [
      {
        pointNum: 1,
        title: 'Ý a: Biểu thức định luật bảo toàn khối lượng',
        template: 'Biểu thức đúng là {k1}.',
        slots: [
          { id: 'k1', expected: 'm_ethanol + m_O₂ = m_CO₂ + m_H₂O', options: ['m_ethanol + m_O₂ = m_CO₂ + m_H₂O', 'm_ethanol + m_CO₂ = m_O₂ + m_H₂O', 'm_ethanol = m_CO₂ + m_H₂O + m_O₂'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Ý b: Tính khối lượng cồn (m)',
        template: 'm = 8,8 + 5,4 − 9,6 = {k2} gam.',
        slots: [
          { id: 'k2', expected: '4,6', options: ['4,6', '14,2', '23,8'] }
        ]
      }
    ],
    fullSolution: '• <strong>a) Biểu thức ĐLBTKL:</strong> <code>m_ethanol + m_O₂ = m_CO₂ + m_H₂O</code>.<br>• <strong>b) Tính khối lượng cồn:</strong><br>  <code>m = (8,8 + 5,4) − 9,6 = 14,2 − 9,6 = 4,6 gam</code>.'
  },

  // =======================================================================
  // PHẦN B - KHTN 2 (HÓA HỌC): TRẮC NGHIỆM KHÁCH QUAN (10 CÂU)
  // =======================================================================
  {
    id: 'sci_ck1_b_mc1',
    exKey: 'chem_mc',
    exTitle: 'Phần B (KHTN 2) • Trắc nghiệm (10 câu)',
    questionText: 'Phần B (TN) - Câu 1. Cho các nhận định sau về các chất khí trong thực tế:<br>(1) Khí CO₂ dùng để chữa cháy vì không duy trì sự cháy.<br>(2) Người làm việc trong hầm mỏ đeo bình dưỡng khí do CO₂, CH₄ tích tụ làm giảm O₂.<br>(3) Một mol bất kì chất khí nào ở đkc đều có cùng khối lượng.<br>(4) Độ tan của một chất là số gam chất đó tan trong 100g dung dịch bão hòa.<br>Số nhận định đúng là:',
    options: [
      { text: '1', isCorrect: false },
      { text: '2', isCorrect: true },
      { text: '3', isCorrect: false },
      { text: '4', isCorrect: false }
    ],
    explanation: '• (1) Đúng.<br>• (2) Đúng.<br>• (3) Sai: 1 mol bất kì chất khí nào ở đkc có cùng <strong>thể tích</strong> (24,79 lít), không phải cùng khối lượng.<br>• (4) Sai: Độ tan là số gam chất đó tan trong <strong>100 gam nước</strong> (dung môi) để tạo dung dịch bão hòa.<br>Vậy có <strong>2</strong> nhận định đúng.'
  },
  {
    id: 'sci_ck1_b_mc2',
    exKey: 'chem_mc',
    exTitle: 'Phần B (KHTN 2) • Trắc nghiệm (10 câu)',
    questionText: 'Phần B (TN) - Câu 2. Trong một phản ứng hoá học, tổng khối lượng các sản phẩm bằng tổng khối lượng các chất tham gia là do:',
    options: [
      { text: 'Số lượng nguyên tử của mỗi nguyên tố không thay đổi trước và sau phản ứng.', isCorrect: true },
      { text: 'Số lượng phân tử của các chất không thay đổi trước và sau phản ứng.', isCorrect: false },
      { text: 'Liên kết giữa các nguyên tử không đổi trước và sau phản ứng.', isCorrect: false },
      { text: 'Thể tích các chất khí trước và sau phản ứng luôn bằng nhau.', isCorrect: false }
    ],
    explanation: 'Trong phản ứng hóa học chỉ có liên kết giữa các nguyên tử thay đổi làm phân tử này biến đổi thành phân tử khác, còn số lượng nguyên tử của mỗi nguyên tố vẫn giữ nguyên nên tổng khối lượng được bảo toàn.'
  },
  {
    id: 'sci_ck1_b_mc3',
    exKey: 'chem_mc',
    exTitle: 'Phần B (KHTN 2) • Trắc nghiệm (10 câu)',
    questionText: 'Phần B (TN) - Câu 3. Hình vẽ nào sau đây phù hợp trong phương pháp thu khí O₂?',
    visualComponent: `
      <div class="my-3 p-3 sm:p-4 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col items-center">
        <svg viewBox="0 0 420 120" class="w-full max-w-lg h-auto">
          <!-- (I) Ngửa bình -->
          <g transform="translate(15, 8)">
            <rect x="20" y="25" width="32" height="55" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>
            <line x1="25" y1="25" x2="47" y2="25" stroke="#ffffff" stroke-width="3"/>
            <path d="M 4 12 L 36 12 L 36 72" fill="none" stroke="#0284c7" stroke-width="2"/>
            <text x="2" y="8" font-size="8" font-weight="700" fill="#0369a1">khí oxi →</text>
            <text x="36" y="96" font-size="11" font-weight="800" fill="#0f172a" text-anchor="middle">(I)</text>
          </g>
          <!-- (II) Úp bình -->
          <g transform="translate(110, 8)">
            <rect x="20" y="15" width="32" height="55" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>
            <line x1="25" y1="70" x2="47" y2="70" stroke="#ffffff" stroke-width="3"/>
            <path d="M 74 78 L 36 78 L 36 22" fill="none" stroke="#0284c7" stroke-width="2"/>
            <text x="54" y="69" font-size="8" font-weight="700" fill="#0369a1">← khí oxi</text>
            <text x="36" y="96" font-size="11" font-weight="800" fill="#0f172a" text-anchor="middle">(II)</text>
          </g>
          <!-- (III) Nằm ngang -->
          <g transform="translate(215, 8)">
            <rect x="10" y="34" width="52" height="30" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>
            <line x1="62" y1="39" x2="62" y2="59" stroke="#ffffff" stroke-width="3"/>
            <path d="M 88 49 L 18 49" fill="none" stroke="#0284c7" stroke-width="2"/>
            <text x="68" y="42" font-size="8" font-weight="700" fill="#0369a1">← khí oxi</text>
            <text x="36" y="96" font-size="11" font-weight="800" fill="#0f172a" text-anchor="middle">(III)</text>
          </g>
          <!-- (IV) Nghiêng úp -->
          <g transform="translate(320, 8)">
            <g transform="rotate(-25 40 50)">
              <rect x="15" y="38" width="48" height="28" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>
              <line x1="63" y1="43" x2="63" y2="61" stroke="#ffffff" stroke-width="3"/>
              <path d="M 82 52 L 22 52" fill="none" stroke="#0284c7" stroke-width="2"/>
            </g>
            <text x="64" y="24" font-size="8" font-weight="700" fill="#0369a1">↙ khí oxi</text>
            <text x="38" y="96" font-size="11" font-weight="800" fill="#0f172a" text-anchor="middle">(IV)</text>
          </g>
        </svg>
        <span class="text-[11px] text-slate-600 font-semibold mt-1">So sánh cách đặt bình thu khí O₂ bằng phương pháp đẩy không khí (M_O₂ = 32, M_kk ≈ 29)</span>
      </div>
    `,
    options: [
      { text: 'Hình (I).', isCorrect: true },
      { text: 'Hình (II).', isCorrect: false },
      { text: 'Hình (III).', isCorrect: false },
      { text: 'Hình (IV).', isCorrect: false }
    ],
    explanation: 'Khí O₂ có M = 32 > 29 (nặng hơn không khí) nên thu bằng phương pháp đẩy không khí phải <strong>đặt bình đứng ngửa (miệng bình hướng lên trên)</strong> như Hình (I) để O₂ chìm xuống đáy và đẩy dần không khí ra ngoài.'
  },
  {
    id: 'sci_ck1_b_mc4',
    exKey: 'chem_mc',
    exTitle: 'Phần B (KHTN 2) • Trắc nghiệm (10 câu)',
    questionText: 'Phần B (TN) - Câu 4. Trong số các lượng chất sau, lượng chất nào chiếm thể tích lớn nhất ở đkc?',
    options: [
      { text: '16 gam khí O₂', isCorrect: false },
      { text: '16 gam khí SO₂', isCorrect: false },
      { text: '16 gam khí H₂', isCorrect: true },
      { text: '16 gam khí N₂', isCorrect: false }
    ],
    explanation: 'Cùng khối lượng 16 gam, thể tích ở đkc là V = n × 24,79 = (m / M) × 24,79. Khí nào có khối lượng mol M nhỏ nhất thì số mol lớn nhất: H₂ có M = 2 g/mol (n = 8 mol), lớn hơn hẳn O₂ (0,5 mol), N₂ (0,57 mol) và SO₂ (0,25 mol).'
  },
  {
    id: 'sci_ck1_b_mc5',
    exKey: 'chem_mc',
    exTitle: 'Phần B (KHTN 2) • Trắc nghiệm (10 câu)',
    questionText: 'Phần B (TN) - Câu 5. Một đinh sắt nặng 5,6 gam để ngoài không khí bị gỉ thành Fe₂O₃. Cân lại thấy nặng 8,0 gam. Khối lượng O₂ đã phản ứng là:',
    options: [
      { text: '1,6 gam', isCorrect: false },
      { text: '2,4 gam', isCorrect: true },
      { text: '3,2 gam', isCorrect: false },
      { text: '4,8 gam', isCorrect: false }
    ],
    explanation: 'Theo định luật bảo toàn khối lượng: m_Fe + m_O₂ = m_(Fe₂O₃) ⇒ m_O₂ = 8,0 − 5,6 = <strong>2,4 gam</strong>.'
  },
  {
    id: 'sci_ck1_b_mc6',
    exKey: 'chem_mc',
    exTitle: 'Phần B (KHTN 2) • Trắc nghiệm (10 câu)',
    questionText: 'Phần B (TN) - Câu 6. Thể tích của 0,25 mol khí CO₂ ở đkc là:',
    options: [
      { text: '5,600 lít', isCorrect: false },
      { text: '6,1975 lít', isCorrect: true },
      { text: '4,958 lít', isCorrect: false },
      { text: '24,79 lít', isCorrect: false }
    ],
    explanation: 'Ở điều kiện chuẩn (25°C, 1 bar), 1 mol khí chiếm 24,79 lít ⇒ V = 0,25 × 24,79 = <strong>6,1975 lít</strong>.'
  },
  {
    id: 'sci_ck1_b_mc7',
    exKey: 'chem_mc',
    exTitle: 'Phần B (KHTN 2) • Trắc nghiệm (10 câu)',
    questionText: 'Phần B (TN) - Câu 7. Khối lượng dung dịch thu được khi hòa tan 10 gam NaCl vào 90 gam nước cất là:',
    options: [
      { text: '80 gam', isCorrect: false },
      { text: '90 gam', isCorrect: false },
      { text: '100 gam', isCorrect: true },
      { text: '110 gam', isCorrect: false }
    ],
    explanation: 'Khối lượng dung dịch bằng tổng khối lượng chất tan và dung môi: m_dd = 10 + 90 = <strong>100 gam</strong>.'
  },
  {
    id: 'sci_ck1_b_mc8',
    exKey: 'chem_mc',
    exTitle: 'Phần B (KHTN 2) • Trắc nghiệm (10 câu)',
    questionText: 'Phần B (TN) - Câu 8. Nồng độ mol (C_M) của dung dịch chứa 0,5 mol CuSO₄ trong 250 mL dung dịch là:',
    options: [
      { text: '1,0 M', isCorrect: false },
      { text: '2,0 M', isCorrect: true },
      { text: '0,5 M', isCorrect: false },
      { text: '1,5 M', isCorrect: false }
    ],
    explanation: 'Đổi 250 mL = 0,25 lít. Nồng độ mol C_M = n / V = 0,5 / 0,25 = <strong>2,0 M</strong>.'
  },
  {
    id: 'sci_ck1_b_mc9',
    exKey: 'chem_mc',
    exTitle: 'Phần B (KHTN 2) • Trắc nghiệm (10 câu)',
    questionText: 'Phần B (TN) - Câu 9. Tỉ khối của khí SO₂ so với khí O₂ là: (Cho S = 32, O = 16)',
    options: [
      { text: '2,0', isCorrect: true },
      { text: '1,5', isCorrect: false },
      { text: '0,5', isCorrect: false },
      { text: '2,21', isCorrect: false }
    ],
    explanation: 'M_SO₂ = 32 + 2 × 16 = 64; M_O₂ = 32. Tỉ khối d_(SO₂/O₂) = 64 / 32 = <strong>2,0</strong>.'
  },
  {
    id: 'sci_ck1_b_mc10',
    exKey: 'chem_mc',
    exTitle: 'Phần B (KHTN 2) • Trắc nghiệm (10 câu)',
    questionText: 'Phần B (TN) - Câu 10. Hòa tan 20 gam đường vào nước thu được 200 gam dung dịch đường. Nồng độ phần trăm (C%) của dung dịch là:',
    options: [
      { text: '5%', isCorrect: false },
      { text: '10%', isCorrect: true },
      { text: '15%', isCorrect: false },
      { text: '20%', isCorrect: false }
    ],
    explanation: 'Áp dụng công thức C% = (m_ct / m_dd) × 100% = (20 / 200) × 100% = <strong>10%</strong>.'
  },

  // =======================================================================
  // PHẦN C - KHTN 3 (SINH HỌC): TRẮC NGHIỆM (12 CÂU)
  // =======================================================================
  {
    id: 'sci_ck1_c_mc1',
    exKey: 'bio_mc',
    exTitle: 'Phần C (KHTN 3) • Trắc nghiệm (12 câu)',
    questionText: 'Phần C (TN) - Câu 1. Hệ tuần hoàn máu gồm những thành phần nào sau đây?',
    options: [
      { text: 'Tim, động mạch và tĩnh mạch.', isCorrect: false },
      { text: 'Tim, mao mạch và tĩnh mạch.', isCorrect: false },
      { text: 'Tim, động mạch và mao mạch.', isCorrect: false },
      { text: 'Tim, động mạch, mao mạch và tĩnh mạch.', isCorrect: true }
    ],
    explanation: 'Hệ tuần hoàn máu ở người gồm hai bộ phận chính là tim và hệ mạch máu (bao gồm động mạch, mao mạch và tĩnh mạch).'
  },
  {
    id: 'sci_ck1_c_mc2',
    exKey: 'bio_mc',
    exTitle: 'Phần C (KHTN 3) • Trắc nghiệm (12 câu)',
    questionText: 'Phần C (TN) - Câu 2. Trong hệ tuần hoàn máu, thành phần nào sau đây tạo ra lực đẩy máu lưu thông trong hệ mạch?',
    options: [
      { text: 'Động mạch.', isCorrect: false },
      { text: 'Tim.', isCorrect: true },
      { text: 'Mao mạch.', isCorrect: false },
      { text: 'Tĩnh mạch.', isCorrect: false }
    ],
    explanation: 'Tim hoạt động như một chiếc bơm hút và đẩy máu liên tục vào các động mạch, tạo động lực cho máu tuần hoàn khắp cơ thể.'
  },
  {
    id: 'sci_ck1_c_mc3',
    exKey: 'bio_mc',
    exTitle: 'Phần C (KHTN 3) • Trắc nghiệm (12 câu)',
    questionText: 'Phần C (TN) - Câu 3. Phần dưới đây mô tả các bước tiến hành sơ cứu cầm máu khi bị tổn thương mao mạch và tĩnh mạch:<br>(1) Đặt tấm gạc sạch lên vết thương rồi băng kín vết thương bằng băng cuộn. Nếu vết thương nhỏ có thể sử dụng băng dán y tế.<br>(2) Sát trùng vết thương bằng cồn 70% hoặc làm sạch vết thương bằng nước muối sinh lý hoặc bằng nước sạch.<br>(3) Dùng bông, gạc bịt chặt vết thương tới khi máu ngừng chảy.<br>Thứ tự các bước thực hiện nào dưới đây là đúng?',
    options: [
      { text: '(3) → (2) → (1).', isCorrect: true },
      { text: '(2) → (3) → (1).', isCorrect: false },
      { text: '(1) → (2) → (3).', isCorrect: false },
      { text: '(3) → (1) → (2).', isCorrect: false }
    ],
    explanation: 'Theo quy trình thực hành KHTN 8 (KNTT - Bài 33), khi tổn thương mao mạch và tĩnh mạch cần: (3) Dùng bông, gạc/tay bịt chặt vết thương tới khi máu ngừng chảy → (2) Sát trùng vết thương bằng cồn 70% hoặc nước muối sinh lý → (1) Đặt gạc sạch và băng kín bảo vệ vết thương.'
  },
  {
    id: 'sci_ck1_c_mc4',
    exKey: 'bio_mc',
    exTitle: 'Phần C (KHTN 3) • Trắc nghiệm (12 câu)',
    questionText: 'Phần C (TN) - Câu 4. Cho các chức năng sau:<br>(1) Tạo nên bộ khung cơ thể.<br>(2) Nâng đỡ giúp cơ thể đứng thẳng trong không gian.<br>(3) Là chỗ bám cho các cơ, co dãn giúp vận động.<br>(4) Biến đổi thức ăn thành các chất dinh dưỡng.<br>(5) Bảo vệ các bộ phận bên trong cơ thể.<br>(6) Lọc và thải ra ngoài môi trường các chất cặn bã.<br>Tổ hợp những chức năng của hệ vận động ở người là:',
    options: [
      { text: '(1), (2), (3), (5).', isCorrect: true },
      { text: '(1), (2), (3), (4).', isCorrect: false },
      { text: '(2), (3), (4), (5).', isCorrect: false },
      { text: '(2), (3), (4), (6).', isCorrect: false }
    ],
    explanation: 'Hệ vận động có chức năng (1) tạo bộ khung, (2) nâng đỡ cơ thể, (3) là chỗ bám cho cơ giúp vận động, và (5) bảo vệ nội quan. Ý (4) thuộc hệ tiêu hóa, ý (6) thuộc hệ bài tiết.'
  },
  {
    id: 'sci_ck1_c_mc5',
    exKey: 'bio_mc',
    exTitle: 'Phần C (KHTN 3) • Trắc nghiệm (12 câu)',
    questionText: 'Phần C (TN) - Câu 5. Bộ xương người có những chức năng cơ bản nào sau đây?',
    options: [
      { text: 'Nâng đỡ cùng với hệ cơ giúp cơ thể vận động.', isCorrect: false },
      { text: 'Nâng đỡ vận động và tạo hình dáng cơ thể, hấp thụ chất dinh dưỡng.', isCorrect: false },
      { text: 'Nâng đỡ, vận động và tạo hình dáng cơ thể, tạo khoang chứa và bảo vệ các nội quan.', isCorrect: true },
      { text: 'Nâng đỡ, vận động và tạo hình dáng cơ thể, bài tiết chất cặn bã.', isCorrect: false }
    ],
    explanation: 'Bộ xương người gồm 3 nhóm chức năng chính: tạo khung nâng đỡ và hình dáng cơ thể; phối hợp với hệ cơ thực hiện vận động; tạo thành các khoang chứa và bảo vệ nội quan (hộp sọ bảo vệ não, lồng ngực bảo vệ tim phổi).'
  },
  {
    id: 'sci_ck1_c_mc6',
    exKey: 'bio_mc',
    exTitle: 'Phần C (KHTN 3) • Trắc nghiệm (12 câu)',
    questionText: 'Phần C (TN) - Câu 6. Thành phần hoá học của xương gồm:',
    options: [
      { text: 'chất hữu cơ và chất vô cơ.', isCorrect: true },
      { text: 'protein, lipid và saccharide.', isCorrect: false },
      { text: 'muối calcium và muối phosphate.', isCorrect: false },
      { text: 'nước, chất hữu cơ và protein.', isCorrect: false }
    ],
    explanation: 'Xương được cấu tạo từ hai thành phần hóa học chính là chất hữu cơ (chủ yếu là protein tạo tính đàn hồi, mềm dẻo) và chất vô cơ (chủ yếu là muối calcium và phosphorus tạo độ cứng chắc).'
  },
  {
    id: 'sci_ck1_c_mc7',
    exKey: 'bio_mc',
    exTitle: 'Phần C (KHTN 3) • Trắc nghiệm (12 câu)',
    questionText: 'Phần C (TN) - Câu 7. Nguyên nhân nào dưới đây thường gây bệnh loãng xương?',
    options: [
      { text: 'Cơ thể thiếu calcium và phosphorus.', isCorrect: true },
      { text: 'Tư thế hoạt động không đúng cách trong thời gian ngắn.', isCorrect: false },
      { text: 'Do tai nạn giao thông.', isCorrect: false },
      { text: 'Cơ thể thiếu cholesterol và vitamin.', isCorrect: false }
    ],
    explanation: 'Khi cơ thể thiếu calcium và phosphorus (hoặc thiếu vitamin D giúp hấp thụ calcium), tỉ lệ chất khoáng trong xương giảm mạnh làm xương xốp, giòn và dễ gãy – gọi là bệnh loãng xương.'
  },
  {
    id: 'sci_ck1_c_mc8',
    exKey: 'bio_mc',
    exTitle: 'Phần C (KHTN 3) • Trắc nghiệm (12 câu)',
    questionText: 'Phần C (TN) - Câu 8. Hệ hô hấp có cấu tạo gồm:',
    options: [
      { text: 'mũi và phổi.', isCorrect: false },
      { text: 'đường dẫn khí và phổi.', isCorrect: true },
      { text: 'đường dẫn khí và cơ hoành.', isCorrect: false },
      { text: 'miệng và đường dẫn khí.', isCorrect: false }
    ],
    explanation: 'Hệ hô hấp ở người có cấu tạo gồm hai phần chính: đường dẫn khí (mũi, họng, thanh quản, khí quản, phế quản) và hai lá phổi (nơi trực tiếp trao đổi khí).'
  },
  {
    id: 'sci_ck1_c_mc9',
    exKey: 'bio_mc',
    exTitle: 'Phần C (KHTN 3) • Trắc nghiệm (12 câu)',
    questionText: 'Phần C (TN) - Câu 9. Nhận định nào sau đây <strong>không đúng</strong> khi nói về trao đổi khí ở phổi?',
    options: [
      { text: 'Khí CO₂ từ phế nang khuếch tán vào máu.', isCorrect: true },
      { text: 'Sự trao đổi khí theo cơ chế khuếch tán từ nơi có nồng độ cao đến nơi có nồng độ thấp.', isCorrect: false },
      { text: 'Khí O₂ từ phế nang khuếch tán vào máu.', isCorrect: false },
      { text: 'Khí CO₂ từ máu khuếch tán vào phế nang.', isCorrect: false }
    ],
    explanation: 'Tại phổi, nồng độ CO₂ trong máu cao hơn trong phế nang nên khí CO₂ phải khuếch tán từ <strong>máu vào phế nang</strong> để thở ra ngoài, không thể đi chiều ngược lại.'
  },
  {
    id: 'sci_ck1_c_mc10',
    exKey: 'bio_mc',
    exTitle: 'Phần C (KHTN 3) • Trắc nghiệm (12 câu)',
    questionText: 'Phần C (TN) - Câu 10. Nhận định nào sau đây <strong>không đúng</strong> khi nói về trao đổi khí ở tế bào?',
    options: [
      { text: 'Khí O₂ từ tế bào khuếch tán vào máu.', isCorrect: true },
      { text: 'Khí CO₂ từ tế bào khuếch tán vào máu.', isCorrect: false },
      { text: 'Sự trao đổi khí theo cơ chế khuếch tán từ nơi có nồng độ cao đến nơi có nồng độ thấp.', isCorrect: false },
      { text: 'Khí O₂ từ máu khuếch tán vào tế bào.', isCorrect: false }
    ],
    explanation: 'Tế bào liên tục sử dụng O₂ cho hô hấp tế bào và sinh ra CO₂, nên nồng độ O₂ ở tế bào thấp hơn trong máu → khí O₂ phải khuếch tán từ <strong>máu vào tế bào</strong>.'
  },
  {
    id: 'sci_ck1_c_mc11',
    exKey: 'bio_mc',
    exTitle: 'Phần C (KHTN 3) • Trắc nghiệm (12 câu)',
    questionText: 'Phần C (TN) - Câu 11. Đường dẫn khí bao gồm những cơ quan nào sau đây?',
    options: [
      { text: 'Mũi, họng, khí quản, phế quản.', isCorrect: true },
      { text: 'Mũi, họng, khí quản, phế quản, phổi.', isCorrect: false },
      { text: 'Mũi, họng, khí quản, phổi.', isCorrect: false },
      { text: 'Mũi, họng, phế quản.', isCorrect: false }
    ],
    explanation: 'Đường dẫn khí gồm mũi, họng, thanh quản, khí quản và phế quản (không bao gồm phổi). Phương án B và C có phổi là sai; phương án D thiếu khí quản.'
  },
  {
    id: 'sci_ck1_c_mc12',
    exKey: 'bio_mc',
    exTitle: 'Phần C (KHTN 3) • Trắc nghiệm (12 câu)',
    questionText: 'Phần C (TN) - Câu 12. Đâu là chất có trong khói thuốc lá, có khả năng làm tê liệt các lông rung của phế quản?',
    options: [
      { text: 'Nicotine.', isCorrect: true },
      { text: 'NO₂.', isCorrect: false },
      { text: 'SO₂.', isCorrect: false },
      { text: 'CO.', isCorrect: false }
    ],
    explanation: 'Chất nicotine trong khói thuốc lá không chỉ gây nghiện mà còn làm tê liệt hệ thống lông rung của phế quản, làm giảm hiệu quả lọc sạch bụi bẩn, vi khuẩn và tăng nguy cơ ung thư phổi.'
  },

  // =======================================================================
  // PHẦN C - KHTN 3 (SINH HỌC): TỰ LUẬN (2 CÂU)
  // =======================================================================
  {
    id: 'sci_ck1_c_essay1',
    exKey: 'bio_essay',
    exTitle: 'Phần C (KHTN 3) • Tự luận (Câu 1–2)',
    type: 'keypoint_checklist',
    questionText: 'Phần C (Tự luận) - Câu 1.<br>a) Nêu cấu tạo và chức năng các thành phần của máu.<br>b) Vẽ sơ đồ thể hiện mối quan hệ cho nhận giữa các nhóm máu.<br>c) Giả sử một người có nhóm máu A cần được truyền máu, người này có thể nhận những nhóm máu nào? Nếu truyền máu không phù hợp sẽ dẫn đến hậu quả gì?',
    visualComponent: `
      <div class="my-3 p-4 bg-rose-50/70 border border-rose-200 rounded-2xl flex flex-col items-center">
        <svg viewBox="0 0 340 175" class="w-80 h-44 max-w-full">
          <defs>
            <marker id="arrowBlood" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M 0 0 L 6 3 L 0 6 z" fill="#dc2626"/>
            </marker>
          </defs>
          <circle cx="170" cy="30" r="22" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
          <text x="170" y="35" font-size="13" font-weight="800" fill="#991b1b" text-anchor="middle">Nhóm O</text>
          <circle cx="55" cy="88" r="24" fill="#fecaca" stroke="#dc2626" stroke-width="3"/>
          <text x="55" y="93" font-size="14" font-weight="900" fill="#7f1d1d" text-anchor="middle">Nhóm A</text>
          <circle cx="285" cy="88" r="22" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
          <text x="285" y="93" font-size="13" font-weight="800" fill="#991b1b" text-anchor="middle">Nhóm B</text>
          <circle cx="170" cy="145" r="22" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
          <text x="170" y="150" font-size="12.5" font-weight="800" fill="#991b1b" text-anchor="middle">Nhóm AB</text>
          <line x1="150" y1="42" x2="78" y2="75" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arrowBlood)"/>
          <line x1="190" y1="42" x2="263" y2="75" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arrowBlood)"/>
          <line x1="170" y1="52" x2="170" y2="120" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arrowBlood)"/>
          <line x1="77" y1="100" x2="147" y2="134" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arrowBlood)"/>
          <line x1="263" y1="100" x2="193" y2="134" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arrowBlood)"/>
          <text x="55" y="128" font-size="8.5" font-weight="700" fill="#b91c1c" text-anchor="middle">Nhóm A nhận A hoặc O</text>
        </svg>
        <span class="text-[11px] text-rose-900 font-bold mt-1">Sơ đồ cho – nhận giữa 4 nhóm máu (O cho tất cả • AB nhận tất cả • Cùng nhóm truyền cho nhau)</span>
      </div>
    `,
    totalPoints: 3,
    keypoints: [
      {
        pointNum: 1,
        title: 'Ý a: Thành phần cấu tạo và chức năng của máu',
        template: 'Máu gồm {k1} (~55%, vận chuyển chất dinh dưỡng, chất thải) và các tế bào máu (~45%): {k2} vận chuyển khí O₂ và CO₂; bạch cầu bảo vệ cơ thể; {k3} tham gia đông máu.',
        slots: [
          { id: 'k1', expected: 'huyết tương', options: ['huyết tương', 'dịch mật', 'bạch huyết'] },
          { id: 'k2', expected: 'hồng cầu', options: ['hồng cầu', 'tiểu cầu', 'tơ huyết'] },
          { id: 'k3', expected: 'tiểu cầu', options: ['tiểu cầu', 'hồng cầu', 'huyết tương'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Ý b: Sơ đồ mối quan hệ cho – nhận nhóm máu (O, A, B, AB)',
        template: 'Nhóm máu {k4} là nhóm chuyên cho (truyền cho O, A, B, AB); nhóm máu {k5} là nhóm chuyên nhận (nhận được cả O, A, B, AB); mỗi nhóm luôn truyền được cho chính nó.',
        slots: [
          { id: 'k4', expected: 'O', options: ['O', 'AB', 'A'] },
          { id: 'k5', expected: 'AB', options: ['AB', 'O', 'B'] }
        ]
      },
      {
        pointNum: 3,
        title: 'Ý c: Người nhóm máu A nhận máu gì & hậu quả truyền sai',
        template: 'Người nhóm máu A có thể nhận {k6} (ưu tiên cùng nhóm A; hoặc lượng ít nhóm O khi khẩn cấp). Nếu truyền máu không phù hợp sẽ gây {k7}, tắc mạch và nguy hiểm tính mạng.',
        slots: [
          { id: 'k6', expected: 'nhóm máu A hoặc nhóm máu O', options: ['nhóm máu A hoặc nhóm máu O', 'nhóm máu A hoặc nhóm máu B', 'nhóm máu AB hoặc nhóm máu B'] },
          { id: 'k7', expected: 'hiện tượng kết dính (ngưng kết) hồng cầu', options: ['hiện tượng kết dính (ngưng kết) hồng cầu', 'loãng xương nhanh', 'tăng dung tích sống phổi'] }
        ]
      }
    ],
    fullSolution: '• <strong>a) Thành phần và chức năng của máu:</strong><br>  - <em>Huyết tương (~55%):</em> Chất lỏng màu vàng nhạt (90% nước + chất dinh dưỡng, muối khoáng, hormone, chất thải), duy trì máu ở trạng thái lỏng và vận chuyển các chất.<br>  - <em>Tế bào máu (~45%):</em><br>    + <strong>Hồng cầu:</strong> Không nhân, chứa hemoglobin, vận chuyển khí O₂ và một phần CO₂.<br>    + <strong>Bạch cầu:</strong> Có nhân, bảo vệ cơ thể chống lại vi khuẩn, virus gây bệnh.<br>    + <strong>Tiểu cầu:</strong> Tham gia vào quá trình đông máu khi bị thương, giúp cầm máu.<br>• <strong>b) Sơ đồ cho – nhận nhóm máu:</strong> O → O, A, B, AB; A → A, AB; B → B, AB; AB → AB (xem hình minh họa).<br>• <strong>c) Người nhóm máu A & hậu quả truyền sai:</strong><br>  - Người nhóm máu A nhận được <strong>nhóm máu A</strong> (ưu tiên) và <strong>nhóm máu O</strong> (với lượng ít khi cấp cứu).<br>  - Nếu truyền nhóm máu không phù hợp (ví dụ B hoặc AB), kháng thể trong huyết tương người nhận sẽ làm <strong>ngưng kết hồng cầu</strong> của người cho, gây tắc mạch máu, sốc phản vệ và có thể dẫn đến tử vong.'
  },
  {
    id: 'sci_ck1_c_essay2',
    exKey: 'bio_essay',
    exTitle: 'Phần C (KHTN 3) • Tự luận (Câu 1–2)',
    type: 'keypoint_checklist',
    questionText: 'Phần C (Tự luận) - Câu 2.<br>a) Hệ hô hấp gồm những cơ quan nào? Ô nhiễm không khí có thể gây tác hại như thế nào đến hệ hô hấp? Theo em, cần có những biện pháp nào để bảo vệ hệ hô hấp tránh khỏi các tác nhân gây hại?<br>b) Vì sao khi ăn, ta không nên vừa nhai vừa cười, đùa nghịch?',
    totalPoints: 2,
    keypoints: [
      {
        pointNum: 1,
        title: 'Ý a: Cơ quan hệ hô hấp, tác hại ô nhiễm & biện pháp bảo vệ',
        template: 'Hệ hô hấp gồm đường dẫn khí (mũi, họng, thanh quản, khí quản, phế quản) và {k1}. Ô nhiễm không khí gây viêm đường hô hấp, hen suyễn, ung thư phổi. Biện pháp bảo vệ: đeo khẩu trang, {k2} và không hút thuốc lá.',
        slots: [
          { id: 'k1', expected: 'hai lá phổi', options: ['hai lá phổi', 'thực quản và dạ dày', 'tim và mạch máu'] },
          { id: 'k2', expected: 'trồng nhiều cây xanh, giữ vệ sinh môi trường', options: ['trồng nhiều cây xanh, giữ vệ sinh môi trường', 'đốt rác thải nhựa ngoài trời', 'tập thể dục nơi có nhiều khói bụi'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Ý b: Vì sao không vừa ăn vừa cười, đùa nghịch',
        template: 'Vùng họng là ngã tư giữa đường ăn và đường thở; khi cười nói, {k3} mở ra khiến thức ăn hoặc nước uống dễ lọt vào khí quản gây {k4}, rất nguy hiểm.',
        slots: [
          { id: 'k3', expected: 'nắp thanh quản', options: ['nắp thanh quản', 'van tim', 'cơ hoành'] },
          { id: 'k4', expected: 'sặc, tắc đường thở', options: ['sặc, tắc đường thở', 'gãy xương sườn', 'đông máu'] }
        ]
      }
    ],
    fullSolution: '• <strong>a) Hệ hô hấp, tác hại ô nhiễm & biện pháp bảo vệ:</strong><br>  - <em>Cấu tạo:</em> Đường dẫn khí (mũi, họng, thanh quản, khí quản, phế quản) và hai lá phổi.<br>  - <em>Tác hại của ô nhiễm không khí:</em> Gây tổn thương niêm mạc đường thở, dẫn đến viêm mũi, viêm họng, viêm phế quản, hen suyễn, bệnh phổi tắc nghẽn mạn tính và ung thư phổi.<br>  - <em>Biện pháp bảo vệ:</em> Trồng nhiều cây xanh; đeo khẩu trang nơi bụi bặm hoặc đông người; không hút thuốc lá và tránh xa khói thuốc; dọn dẹp nhà cửa thoáng mát, sạch sẽ; rèn luyện thể dục thể thao đều đặn; tiêm phòng đầy đủ.<br>• <strong>b) Không vừa nhai vừa cười, đùa nghịch:</strong> Họng là nơi giao nhau giữa đường ăn (thực quản) và đường thở (thanh quản – khí quản). Bình thường khi nuốt, nắp thanh quản tự động đậy kín đường thở để thức ăn đi xuống thực quản. Nếu vừa nhai vừa cười đùa, nắp thanh quản mở ra để lấy hơi nói cười làm thức ăn dễ rơi vào khí quản gây sặc, ngạt thở rất nguy hiểm.'
  }
];
