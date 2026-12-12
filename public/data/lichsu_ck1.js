// =========================================================================
// DATA: LỊCH SỬ 8 - ĐỀ CƯƠNG ÔN TẬP CUỐI HỌC KÌ I (25 CÂU = 4 TỰ LUẬN + 21 TRẮC NGHIỆM)
// Bám sát 100% Đề cương Ôn tập CHKI - Trường THCS Nghĩa Tân (2026-2027)
// Phạm vi: Bài 1 đến Bài 11 (Sách Kết nối tri thức với cuộc sống)
// =========================================================================

window.HISTORY_CK1_DATABASE = [
  // =======================================================================
  // PHẦN 2: GỢI Ý CÂU HỎI TỰ LUẬN (CÂU 1a, 1b, CÂU 2, CÂU 3)
  // =======================================================================
  {
    id: 'his_ck1_essay_1a',
    exKey: 'his_ck1_essay',
    exTitle: 'Phần 2 • Tự luận trọng tâm (Câu 1a, 1b, 2, 3)',
    type: 'keypoint_checklist',
    questionText: 'Tự luận - Câu 1a. Đánh giá vai trò của Nguyễn Huệ - Quang Trung đối với phong trào Tây Sơn và lịch sử dân tộc.',
    totalPoints: 3,
    keypoints: [
      {
        pointNum: 1,
        title: 'Vai trò đối với phong trào Tây Sơn',
        template: 'Nguyễn Huệ là linh hồn, nhà tổ chức và chỉ huy quân sự {k1}, đưa cuộc khởi nghĩa nông dân phát triển thành phong trào {k2} vĩ đại.',
        slots: [
          { id: 'k1', expected: 'kiệt xuất', options: ['kiệt xuất', 'thụ động', 'bảo thủ'] },
          { id: 'k2', expected: 'đấu tranh giải phóng dân tộc', options: ['đấu tranh giải phóng dân tộc', 'cải cách tư sản', 'bành trướng lãnh thổ'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Đóng góp thống nhất đất nước và chống ngoại xâm',
        template: 'Ông lãnh đạo lật đổ các tập đoàn phong kiến Nguyễn – Trịnh, xóa bỏ chia cắt {k3}; trực tiếp chỉ huy đánh tan 5 vạn quân Xiêm ở {k4} và 29 vạn quân Thanh ở Ngọc Hồi – Đống Đa.',
        slots: [
          { id: 'k3', expected: 'Đàng Trong – Đàng Ngoài', options: ['Đàng Trong – Đàng Ngoài', 'Nam – Bắc triều', 'Châu Âu – Bắc Mỹ'] },
          { id: 'k4', expected: 'Rạch Gầm – Xoài Mút (1785)', options: ['Rạch Gầm – Xoài Mút (1785)', 'Bạch Đằng (938)', 'Chi Lăng – Xương Giang (1427)'] }
        ]
      },
      {
        pointNum: 3,
        title: 'Đóng góp xây dựng đất nước thời kì Quang Trung',
        template: 'Sau khi lên ngôi Hoàng đế, Quang Trung ban hành nhiều chính sách tiến bộ phục hồi kinh tế và phát triển văn hóa như {k5} và Chiếu lập học, đề cao chữ Nôm.',
        slots: [
          { id: 'k5', expected: 'Chiếu khuyến nông', options: ['Chiếu khuyến nông', 'Chiếu dời đô', 'Chính sách bế quan tỏa cảng'] }
        ]
      }
    ],
    fullSolution: '• <strong>Đối với phong trào Tây Sơn:</strong><br>  - Nguyễn Huệ là linh hồn, vị tướng kiệt xuất góp công quyết định vào thắng lợi của phong trào Tây Sơn, biến cuộc khởi nghĩa nông dân ban đầu thành phong trào đấu tranh giải phóng dân tộc rộng lớn.<br>• <strong>Đối với lịch sử dân tộc:</strong><br>  - Lật đổ các chính quyền phong kiến thối nát (chúa Nguyễn ở Đàng Trong, chúa Trịnh ở Đàng Ngoài, vua Lê Chiêu Thống bán nước), xóa bỏ tình trạng chia cắt kéo dài hơn 200 năm, đặt nền tảng thống nhất quốc gia.<br>  - Trực tiếp chỉ huy hai cuộc kháng chiến chống ngoại xâm oanh liệt: đại thắng Rạch Gầm – Xoài Mút (1785) đánh tan 5 vạn quân Xiêm và đại thắng Ngọc Hồi – Đống Đa (xuân Kỷ Dậu 1789) tiêu diệt 29 vạn quân Thanh, bảo vệ vững chắc nền độc lập dân tộc.<br>  - Trên cương vị Hoàng đế Quang Trung, ông thi hành nhiều chính sách tiến bộ (Chiếu khuyến nông, Chiếu lập học, phát triển công thương nghiệp, sử dụng chữ Nôm trong thi cử và văn bản nhà nước).'
  },
  {
    id: 'his_ck1_essay_1b',
    exKey: 'his_ck1_essay',
    exTitle: 'Phần 2 • Tự luận trọng tâm (Câu 1a, 1b, 2, 3)',
    type: 'keypoint_checklist',
    questionText: 'Tự luận - Câu 1b. Nêu những việc làm cụ thể thể hiện lòng biết ơn của nhân dân ta đối với công lao của Hoàng đế Quang Trung – Nguyễn Huệ.',
    totalPoints: 2,
    keypoints: [
      {
        pointNum: 1,
        title: 'Xây dựng công trình tưởng niệm và đặt tên địa danh',
        template: 'Nhân dân ta xây dựng {k1}, lập tượng đài (tại Gò Đống Đa, Bình Định...) và lấy tên Nguyễn Huệ, Quang Trung đặt cho {k2} trên khắp cả nước.',
        slots: [
          { id: 'k1', expected: 'đền thờ, bảo tàng Quang Trung', options: ['đền thờ, bảo tàng Quang Trung', 'phủ chúa Trịnh', 'cung điện Véc-xai'] },
          { id: 'k2', expected: 'tên đường phố, trường học, quảng trường', options: ['tên đường phố, trường học, quảng trường', 'tên các nước đế quốc', 'tên các loại thuế mới'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Lễ hội truyền thống và giáo dục lịch sử',
        template: 'Hằng năm tổ chức trang trọng {k3} vào mùng 5 tháng Giêng âm lịch, đồng thời giữ gìn di tích và tuyên truyền giáo dục thế hệ trẻ về tinh thần yêu nước.',
        slots: [
          { id: 'k3', expected: 'Lễ hội kỷ niệm Chiến thắng Ngọc Hồi – Đống Đa', options: ['Lễ hội kỷ niệm Chiến thắng Ngọc Hồi – Đống Đa', 'Lễ hội Đền Hùng mùng 10/3', 'Ngày Quốc tế Lao động 1/5'] }
        ]
      }
    ],
    fullSolution: '• <strong>Các việc làm cụ thể thể hiện lòng biết ơn đối với Hoàng đế Quang Trung – Nguyễn Huệ:</strong><br>  - Xây dựng đền thờ, tượng đài, bảo tàng (như Bảo tàng Quang Trung ở Bình Định, Tượng đài Quang Trung tại Công viên văn hóa Đống Đa – Hà Nội...).<br>  - Hằng năm tổ chức Lễ hội kỷ niệm Chiến thắng Ngọc Hồi – Đống Đa vào ngày mùng 5 tháng Giêng âm lịch để tưởng nhớ công lao của nhà vua và nghĩa quân Tây Sơn.<br>  - Lấy tên Nguyễn Huệ, Quang Trung để đặt tên cho nhiều đường phố, quảng trường, trường học, cơ quan và giải thưởng lớn ở nhiều tỉnh, thành phố.<br>  - Trùng tu, giữ gìn các di tích gắn liền với phong trào Tây Sơn và giáo dục truyền thống yêu nước, niềm tự hào dân tộc cho các thế hệ học sinh.'
  },
  {
    id: 'his_ck1_essay_2',
    exKey: 'his_ck1_essay',
    exTitle: 'Phần 2 • Tự luận trọng tâm (Câu 1a, 1b, 2, 3)',
    type: 'keypoint_checklist',
    questionText: 'Tự luận - Câu 2. Trình bày những nét chính về tình hình văn hóa Đại Việt trong các thế kỉ XVI - XVIII.',
    totalPoints: 4,
    keypoints: [
      {
        pointNum: 1,
        title: 'Tư tưởng, tín ngưỡng và tôn giáo',
        template: 'Nho giáo suy giảm dần vị thế; Phật giáo và Đạo giáo {k1}; đạo Công giáo theo các giáo sĩ phương Tây du nhập từ năm {k2}; tín ngưỡng truyền thống tiếp tục phát triển.',
        slots: [
          { id: 'k1', expected: 'được phục hồi và phát triển', options: ['được phục hồi và phát triển', 'bị xóa bỏ hoàn toàn', 'chỉ tồn tại ở nước ngoài'] },
          { id: 'k2', expected: '1533 (thế kỉ XVI)', options: ['1533 (thế kỉ XVI)', '1889 (thế kỉ XIX)', '938 (thế kỉ X)'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Chữ viết: Chữ Nôm và chữ Quốc ngữ',
        template: 'Chữ Nôm phát triển; vào thế kỉ XVII, các giáo sĩ phương Tây dùng bảng chữ cái {k3} để ghi âm tiếng Việt, sáng tạo ra chữ Quốc ngữ.',
        slots: [
          { id: 'k3', expected: 'La-tinh', options: ['La-tinh', 'Ai Cập cổ đại', 'Phạn cổ'] }
        ]
      },
      {
        pointNum: 3,
        title: 'Văn học',
        template: 'Bên cạnh văn học chữ Hán, văn học {k4} và văn học dân gian phát triển rực rỡ, phản ánh tâm tư nhân dân và phê phán xã hội phong kiến.',
        slots: [
          { id: 'k4', expected: 'chữ Nôm', options: ['chữ Nôm', 'chữ Pháp', 'chữ Nga'] }
        ]
      },
      {
        pointNum: 4,
        title: 'Nghệ thuật kiến trúc, điêu khắc và sân khấu dân gian',
        template: 'Điêu khắc tinh xảo (tiêu biểu là tượng Phật Bà Quan Âm nghìn mắt nghìn tay ở {k5}); nghệ thuật biểu diễn dân gian phong phú (tuồng, chèo, múa rối nước...).',
        slots: [
          { id: 'k5', expected: 'chùa Bút Tháp (Bắc Ninh)', options: ['chùa Bút Tháp (Bắc Ninh)', 'chùa Một Cột (Hà Nội)', 'nhà thờ Đức Bà'] }
        ]
      }
    ],
    fullSolution: '• <strong>1. Tư tưởng, tín ngưỡng, tôn giáo:</strong><br>  - Nho giáo vẫn được đề cao trong học tập, thi cử nhưng vai trò suy giảm so với thời Lê sơ.<br>  - Phật giáo và Đạo giáo phục hồi, nhiều chùa chiền được tu sửa, xây mới (chùa Thiên Mụ, chùa Bút Tháp...).<br>  - Từ năm 1533, các giáo sĩ phương Tây đến truyền bá Công giáo.<br>  - Tín ngưỡng dân gian (thờ cúng tổ tiên, thành hoàng làng, anh hùng dân tộc...) tiếp tục phát triển rộng rãi.<br>• <strong>2. Chữ viết:</strong><br>  - Chữ Nôm ngày càng phổ biến.<br>  - Thế kỉ XVII, các giáo sĩ phương Tây (tiêu biểu là A-lếch-xăng đơ Rốt) dùng chữ cái La-tinh ghi âm tiếng Việt để truyền đạo, đặt nền móng cho sự ra đời của chữ Quốc ngữ.<br>• <strong>3. Văn học:</strong><br>  - Văn học chữ Hán vẫn giữ vị trí quan trọng.<br>  - Văn học chữ Nôm và văn học dân gian (ca dao, tục ngữ, truyện thơ Nôm) phát triển mạnh mẽ, phản ánh đời sống nhân dân và phê phán thói hư tật xấu của chế độ phong kiến.<br>• <strong>4. Nghệ thuật:</strong><br>  - Điêu khắc dân gian và tôn giáo đạt trình độ tinh xảo (tượng Phật Bà Quan Âm nghìn mắt nghìn tay ở chùa Bút Tháp).<br>  - Nghệ thuật sân khấu và lễ hội dân gian phát triển đa dạng (hát tuồng, chèo, múa rối nước, hát ả đào...).'
  },
  {
    id: 'his_ck1_essay_3',
    exKey: 'his_ck1_essay',
    exTitle: 'Phần 2 • Tự luận trọng tâm (Câu 1a, 1b, 2, 3)',
    type: 'keypoint_checklist',
    questionText: 'Tự luận - Câu 3. Lập trục thời gian thể hiện những hoạt động chính của C.Mác, Ph.Ăng-ghen và sự ra đời của chủ nghĩa xã hội khoa học.',
    visualComponent: `
      <div class="my-3 p-4 bg-amber-50/70 border border-amber-200 rounded-2xl flex flex-col items-center">
        <svg viewBox="0 0 640 165" class="w-full max-w-2xl h-auto">
          <rect x="6" y="6" width="628" height="153" rx="12" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>
          <text x="320" y="27" font-size="12.5" font-weight="bold" fill="#92400e" text-anchor="middle">TRỤC THỜI GIAN: C. MÁC, PH. ĂNG-GHEN &amp; SỰ RA ĐỜI CHỦ NGHĨA XÃ HỘI KHOA HỌC</text>

          <line x1="40" y1="84" x2="600" y2="84" stroke="#d97706" stroke-width="3"/>
          <polygon points="600,79 612,84 600,89" fill="#d97706"/>

          <!-- 1842 -->
          <circle cx="80" cy="84" r="6" fill="#b45309"/>
          <text x="80" y="69" font-size="11" font-weight="bold" fill="#b45309" text-anchor="middle">1842</text>
          <rect x="20" y="96" width="120" height="50" rx="7" fill="#fef3c7" stroke="#d97706"/>
          <text x="80" y="113" font-size="9" font-weight="bold" fill="#78350f" text-anchor="middle">Ph. Ăng-ghen sang Anh</text>
          <text x="80" y="126" font-size="8.5" fill="#78350f" text-anchor="middle">Tìm hiểu công nhân,</text>
          <text x="80" y="138" font-size="8.5" fill="#78350f" text-anchor="middle">viết tác phẩm về Anh</text>

          <!-- 1843 -->
          <circle cx="220" cy="84" r="6" fill="#b45309"/>
          <text x="220" y="69" font-size="11" font-weight="bold" fill="#b45309" text-anchor="middle">1843</text>
          <rect x="160" y="96" width="120" height="50" rx="7" fill="#fef3c7" stroke="#d97706"/>
          <text x="220" y="113" font-size="9" font-weight="bold" fill="#78350f" text-anchor="middle">C. Mác sang Pa-ri</text>
          <text x="220" y="126" font-size="8.5" fill="#78350f" text-anchor="middle">Bị trục xuất khỏi Phổ,</text>
          <text x="220" y="138" font-size="8.5" fill="#78350f" text-anchor="middle">tham gia phong trào CM</text>

          <!-- 1844 -->
          <circle cx="360" cy="84" r="6" fill="#b45309"/>
          <text x="360" y="69" font-size="11" font-weight="bold" fill="#b45309" text-anchor="middle">1844</text>
          <rect x="300" y="96" width="120" height="50" rx="7" fill="#fef3c7" stroke="#d97706"/>
          <text x="360" y="113" font-size="9" font-weight="bold" fill="#78350f" text-anchor="middle">Gặp gỡ tại Pa-ri</text>
          <text x="360" y="126" font-size="8.5" fill="#78350f" text-anchor="middle">Mác &amp; Ăng-ghen hợp tác</text>
          <text x="360" y="138" font-size="8.5" fill="#78350f" text-anchor="middle">xây dựng học thuyết mới</text>

          <!-- 2/1848 -->
          <circle cx="525" cy="84" r="7" fill="#dc2626"/>
          <text x="525" y="68" font-size="11" font-weight="bold" fill="#dc2626" text-anchor="middle">Tháng 2/1848</text>
          <rect x="445" y="96" width="160" height="50" rx="7" fill="#fee2e2" stroke="#dc2626"/>
          <text x="525" y="112" font-size="9" font-weight="bold" fill="#991b1b" text-anchor="middle">Tuyên ngôn của Đảng Cộng sản</text>
          <text x="525" y="125" font-size="8.5" fill="#991b1b" text-anchor="middle">Đánh dấu sự ra đời của</text>
          <text x="525" y="138" font-size="8.5" font-weight="bold" fill="#b91c1c" text-anchor="middle">Chủ nghĩa xã hội khoa học</text>
        </svg>
      </div>
    `,
    totalPoints: 3,
    keypoints: [
      {
        pointNum: 1,
        title: 'Mốc 1842 và 1843',
        template: 'Năm {k1}, Ph. Ăng-ghen sang Anh tìm hiểu phong trào công nhân; năm {k2}, C. Mác sang Pa-ri (Pháp) tham gia phong trào cách mạng.',
        slots: [
          { id: 'k1', expected: '1842', options: ['1842', '1889', '1789'] },
          { id: 'k2', expected: '1843', options: ['1843', '1864', '1871'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Mốc 1844: Cuộc gặp gỡ lịch sử',
        template: 'Năm {k3}, Ph. Ăng-ghen từ Anh sang Pháp gặp C. Mác tại Pa-ri, hai ông bắt đầu tình bạn vĩ đại và cùng nhau nghiên cứu lí luận cách mạng.',
        slots: [
          { id: 'k3', expected: '1844', options: ['1844', '1848', '1851'] }
        ]
      },
      {
        pointNum: 3,
        title: 'Mốc 2/1848: Chủ nghĩa xã hội khoa học ra đời',
        template: 'Tháng 2 năm {k4}, hai ông công bố tác phẩm {k5} tại Luân Đôn, đánh dấu sự ra đời của chủ nghĩa xã hội khoa học.',
        slots: [
          { id: 'k4', expected: '1848', options: ['1848', '1864', '1889'] },
          { id: 'k5', expected: 'Tuyên ngôn của Đảng Cộng sản', options: ['Tuyên ngôn của Đảng Cộng sản', 'Tuyên ngôn Độc lập', 'Quốc tế thứ hai'] }
        ]
      }
    ],
    fullSolution: '• <strong>Trục thời gian các hoạt động chính:</strong><br>  - <strong>Năm 1842:</strong> Ph. Ăng-ghen sang Anh tìm hiểu đời sống công nhân và phong trào công nhân Anh, viết tác phẩm <em>Tình cảnh giai cấp công nhân Anh</em>.<br>  - <strong>Năm 1843:</strong> Sau khi bị chính quyền Phổ trục xuất, C. Mác sang Pa-ri (Pháp) nghiên cứu và tham gia phong trào cách mạng.<br>  - <strong>Năm 1844:</strong> Ph. Ăng-ghen gặp C. Mác tại Pa-ri, hình thành tình bạn vĩ đại và cùng nhau xây dựng học thuyết cách mạng cho giai cấp công nhân.<br>  - <strong>Tháng 2/1848:</strong> C. Mác và Ph. Ăng-ghen soạn thảo và công bố <strong>Tuyên ngôn của Đảng Cộng sản</strong> (cương lĩnh của Đồng minh những người cộng sản) tại Luân Đôn — đánh dấu sự ra đời chính thức của <strong>Chủ nghĩa xã hội khoa học</strong>.<br>  - <em>(Mở rộng)</em> <strong>Năm 1864:</strong> Hai ông giữ vai trò chủ chốt thành lập Quốc tế thứ nhất tại Luân Đôn.'
  },

  // =======================================================================
  // PHẦN 3: GỢI Ý CÂU HỎI TRẮC NGHIỆM (21 CÂU ĐIỀN THÔNG TIN -> TRẮC NGHIỆM 4 LỰA CHỌN)
  // =======================================================================
  {
    id: 'his_ck1_mc1',
    exKey: 'his_ck1_mc_1_4',
    exTitle: 'Phần 3 • Trắc nghiệm Bài 1–4 (Câu 1–6)',
    questionText: 'Phần 3 - Câu 1. Lãnh đạo cuộc Chiến tranh giành độc lập của 13 thuộc địa Anh ở Bắc Mỹ thế kỉ XVIII là...',
    options: [
      { text: 'giai cấp tư sản và tầng lớp chủ nô.', isCorrect: true },
      { text: 'giai cấp công nhân và nông dân.', isCorrect: false },
      { text: 'tầng lớp tăng lữ và đại địa chủ.', isCorrect: false },
      { text: 'chế độ phong kiến chuyên chế Anh.', isCorrect: false }
    ],
    explanation: 'Cuộc Chiến tranh giành độc lập của 13 thuộc địa Anh ở Bắc Mỹ do <strong>giai cấp tư sản và tầng lớp chủ nô</strong> lãnh đạo (đại diện tiêu biểu là Gioóc-giơ Oa-sinh-tơn).'
  },
  {
    id: 'his_ck1_mc2',
    exKey: 'his_ck1_mc_1_4',
    exTitle: 'Phần 3 • Trắc nghiệm Bài 1–4 (Câu 1–6)',
    questionText: 'Phần 3 - Câu 2. Lãnh đạo cuộc Cách mạng tư sản Anh thế kỉ XVII là giai cấp...',
    options: [
      { text: 'tư sản và tầng lớp quý tộc mới.', isCorrect: true },
      { text: 'vô sản và nông dân tá điền.', isCorrect: false },
      { text: 'chủ nô và nô lệ da đen.', isCorrect: false },
      { text: 'quý tộc phong kiến bảo thủ.', isCorrect: false }
    ],
    explanation: 'Cách mạng tư sản Anh thế kỉ XVII do liên minh <strong>giai cấp tư sản và tầng lớp quý tộc mới</strong> (đại diện là Ô-li-vơ Crôm-oen) lãnh đạo.'
  },
  {
    id: 'his_ck1_mc3',
    exKey: 'his_ck1_mc_1_4',
    exTitle: 'Phần 3 • Trắc nghiệm Bài 1–4 (Câu 1–6)',
    questionText: 'Phần 3 - Câu 3. Cách mạng tư sản Anh thế kỉ XVII diễn ra dưới hình thức...',
    options: [
      { text: 'một cuộc nội chiến.', isCorrect: true },
      { text: 'chiến tranh giải phóng dân tộc chống ngoại xâm.', isCorrect: false },
      { text: 'phong trào cải cách tôn giáo ôn hòa.', isCorrect: false },
      { text: 'tổng bãi công hòa bình toàn quốc.', isCorrect: false }
    ],
    explanation: 'Cách mạng tư sản Anh diễn ra dưới hình thức <strong>một cuộc nội chiến</strong> giữa phe Quốc hội (đại diện cho tư sản, quý tộc mới) và phe Nhà vua (Sác-lơ I).'
  },
  {
    id: 'his_ck1_mc4',
    exKey: 'his_ck1_mc_1_4',
    exTitle: 'Phần 3 • Trắc nghiệm Bài 1–4 (Câu 1–6)',
    questionText: 'Phần 3 - Câu 4. Cuộc cách mạng tư sản diễn ra dưới hình thức của một cuộc đấu tranh giai cấp quyết liệt do giai cấp tư sản lãnh đạo để lật đổ chế độ phong kiến và bảo vệ Tổ quốc là...',
    options: [
      { text: 'Cách mạng tư sản Pháp (cuối thế kỉ XVIII).', isCorrect: true },
      { text: 'Cách mạng tư sản Anh (thế kỉ XVII).', isCorrect: false },
      { text: 'Chiến tranh giành độc lập của 13 thuộc địa Anh ở Bắc Mỹ.', isCorrect: false },
      { text: 'Cuộc Cách mạng công nghiệp ở Anh.', isCorrect: false }
    ],
    explanation: '<strong>Cách mạng tư sản Pháp cuối thế kỉ XVIII</strong> diễn ra dưới hình thức đấu tranh giai cấp quyết liệt (lật đổ chế độ phong kiến chuyên chế và đánh bại liên minh phong kiến châu Âu để bảo vệ Tổ quốc).'
  },
  {
    id: 'his_ck1_mc5',
    exKey: 'his_ck1_mc_1_4',
    exTitle: 'Phần 3 • Trắc nghiệm Bài 1–4 (Câu 1–6)',
    questionText: 'Phần 3 - Câu 5. Thực dân đã xâm chiếm và đặt ách thống trị ở Phi-lip-pin trong suốt 350 năm (từ giữa thế kỉ XVI đến cuối thế kỉ XIX) là...',
    options: [
      { text: 'thực dân Tây Ban Nha.', isCorrect: true },
      { text: 'thực dân Anh.', isCorrect: false },
      { text: 'thực dân Hà Lan.', isCorrect: false },
      { text: 'thực dân Pháp.', isCorrect: false }
    ],
    explanation: 'Từ giữa thế kỉ XVI (1565) đến cuối thế kỉ XIX, <strong>thực dân Tây Ban Nha</strong> xâm chiếm và đặt ách thống trị tại phần lớn quần đảo Phi-lip-pin suốt hơn 350 năm.'
  },
  {
    id: 'his_ck1_mc6',
    exKey: 'his_ck1_mc_1_4',
    exTitle: 'Phần 3 • Trắc nghiệm Bài 1–4 (Câu 1–6)',
    questionText: 'Phần 3 - Câu 6. Đến giữa thế kỉ XIX, quốc gia nào ở khu vực Đông Nam Á bị thực dân Hà Lan xâm chiếm và đặt ách cai trị là...',
    options: [
      { text: 'In-đô-nê-xi-a.', isCorrect: true },
      { text: 'Phi-lip-pin.', isCorrect: false },
      { text: 'Mi-an-ma.', isCorrect: false },
      { text: 'Xiêm (Thái Lan).', isCorrect: false }
    ],
    explanation: 'Thông qua Công ti Đông Ấn Hà Lan và chiến tranh xâm lược, đến giữa thế kỉ XIX thực dân Hà Lan đã hoàn thành việc đặt ách thống trị trên phần lớn quần đảo <strong>In-đô-nê-xi-a</strong>.'
  },
  {
    id: 'his_ck1_mc7',
    exKey: 'his_ck1_mc_5_9',
    exTitle: 'Phần 3 • Trắc nghiệm Việt Nam XVI–XVIII (Câu 7–11)',
    questionText: 'Phần 3 - Câu 7. Cuộc khởi nghĩa nông dân Tây Sơn bùng nổ vào năm 1771 dưới sự lãnh đạo của ba anh em...',
    options: [
      { text: 'Nguyễn Nhạc, Nguyễn Huệ, Nguyễn Lữ.', isCorrect: true },
      { text: 'Nguyễn Kim, Trịnh Kiểm, Nguyễn Hoàng.', isCorrect: false },
      { text: 'Nguyễn Hữu Cầu, Hoàng Công Chất, Lê Duy Mật.', isCorrect: false },
      { text: 'Trần Quốc Tuấn, Trần Quang Khải, Trần Nhật Duật.', isCorrect: false }
    ],
    explanation: 'Năm 1771, ba anh em <strong>Nguyễn Nhạc, Nguyễn Huệ, Nguyễn Lữ</strong> dựng cờ khởi nghĩa ở vùng Tây Sơn thượng đạo (nay thuộc An Khê, Gia Lai).'
  },
  {
    id: 'his_ck1_mc8',
    exKey: 'his_ck1_mc_5_9',
    exTitle: 'Phần 3 • Trắc nghiệm Việt Nam XVI–XVIII (Câu 7–11)',
    questionText: 'Phần 3 - Câu 8. “Lật đổ các chính quyền phong kiến Nguyễn, Trịnh, xóa bỏ tình trạng chia cắt đất nước, đặt cơ sở cho việc khôi phục nền thống nhất quốc gia” là đóng góp to lớn của phong trào...',
    options: [
      { text: 'Tây Sơn.', isCorrect: true },
      { text: 'nông dân Đàng Ngoài.', isCorrect: false },
      { text: 'Cần Vương.', isCorrect: false },
      { text: 'khởi nghĩa Lam Sơn.', isCorrect: false }
    ],
    explanation: '<strong>Phong trào Tây Sơn</strong> đã lần lượt đánh đổ chúa Nguyễn (Đàng Trong) và chúa Trịnh (Đàng Ngoài), xóa bỏ chia cắt sông Gianh kéo dài hơn hai thế kỉ, đặt nền tảng thống nhất quốc gia.'
  },
  {
    id: 'his_ck1_mc9',
    exKey: 'his_ck1_mc_5_9',
    exTitle: 'Phần 3 • Trắc nghiệm Việt Nam XVI–XVIII (Câu 7–11)',
    questionText: 'Phần 3 - Câu 9. Nguyễn Huệ đã lấy danh nghĩa ... để tiến quân ra Thăng Long, lật đổ tập đoàn phong kiến chúa Trịnh (7 - 1786).',
    options: [
      { text: '“phù Lê diệt Trịnh”', isCorrect: true },
      { text: '“bình Chiêm phá Tống”', isCorrect: false },
      { text: '“khôi phục nhà Mạc”', isCorrect: false },
      { text: '“bài trừ thực dân phương Tây”', isCorrect: false }
    ],
    explanation: 'Tháng 7/1786, Nguyễn Huệ chỉ huy quân Tây Sơn tiến ra Thăng Long với danh nghĩa <strong>“phù Lê diệt Trịnh”</strong>, nhanh chóng lật đổ họ Trịnh và trao lại quyền hành cho vua Lê.'
  },
  {
    id: 'his_ck1_mc10',
    exKey: 'his_ck1_mc_5_9',
    exTitle: 'Phần 3 • Trắc nghiệm Việt Nam XVI–XVIII (Câu 7–11)',
    questionText: 'Phần 3 - Câu 10. Tháng 12 năm 1788, trước khi chỉ huy đại quân tiến ra Bắc đánh tan quân Thanh xâm lược, Nguyễn Huệ đã...',
    options: [
      { text: 'lên ngôi Hoàng đế, lấy niên hiệu là Quang Trung.', isCorrect: true },
      { text: 'cử sứ giả sang cầu hòa với Tôn Sĩ Nghị.', isCorrect: false },
      { text: 'dời kinh đô từ Thăng Long vào Gia Định.', isCorrect: false },
      { text: 'nhường ngôi cho Nguyễn Nhạc tại Quy Nhơn.', isCorrect: false }
    ],
    explanation: 'Trước thế giặc Thanh xâm lược, tháng 12/1788 Nguyễn Huệ lên ngôi Hoàng đế ở núi Bân (Phú Xuân), lấy niên hiệu <strong>Quang Trung</strong> rồi lập tức tiến quân ra Bắc.'
  },
  {
    id: 'his_ck1_mc11',
    exKey: 'his_ck1_mc_5_9',
    exTitle: 'Phần 3 • Trắc nghiệm Việt Nam XVI–XVIII (Câu 7–11)',
    questionText: 'Phần 3 - Câu 11. Trận đại thủy chiến chống quân xâm lược Xiêm (1785) của nghĩa quân Tây Sơn diễn ra ở...',
    options: [
      { text: 'Rạch Gầm – Xoài Mút (sông Tiền, Tiền Giang).', isCorrect: true },
      { text: 'Ngọc Hồi – Đống Đa (Thăng Long).', isCorrect: false },
      { text: 'sông Gianh (Quảng Bình).', isCorrect: false },
      { text: 'cửa biển Bạch Đằng (Quảng Ninh).', isCorrect: false }
    ],
    explanation: 'Tháng 1/1785, Nguyễn Huệ chọn khúc sông Tiền từ <strong>Rạch Gầm đến Xoài Mút</strong> (thuộc tỉnh Tiền Giang ngày nay) làm trận địa mai phục, tiêu diệt gọn 5 vạn quân Xiêm.'
  },
  {
    id: 'his_ck1_mc12',
    exKey: 'his_ck1_mc_10',
    exTitle: 'Phần 3 • Trắc nghiệm Bài 10 Âu–Mỹ (Câu 12–18)',
    questionText: 'Phần 3 - Câu 12. Đế quốc nào được mệnh danh là xứ sở của các “ông vua công nghiệp” là...',
    options: [
      { text: 'đế quốc Mỹ.', isCorrect: true },
      { text: 'đế quốc Anh.', isCorrect: false },
      { text: 'đế quốc Pháp.', isCorrect: false },
      { text: 'đế quốc Đức.', isCorrect: false }
    ],
    explanation: '<strong>Đế quốc Mỹ</strong> hình thành các công ti độc quyền (tơ-rớt) khổng lồ như vua thép Moóc-gan, vua dầu mỏ Rốc-phe-lơ, vua ô tô Pho nên được gọi là xứ sở của các “ông vua công nghiệp”.'
  },
  {
    id: 'his_ck1_mc13',
    exKey: 'his_ck1_mc_10',
    exTitle: 'Phần 3 • Trắc nghiệm Bài 10 Âu–Mỹ (Câu 12–18)',
    questionText: 'Phần 3 - Câu 13. Đế quốc đầu thế giới về xuất khẩu tư bản, thương mại và thuộc địa là...',
    options: [
      { text: 'đế quốc Anh.', isCorrect: true },
      { text: 'đế quốc Đức.', isCorrect: false },
      { text: 'đế quốc Mỹ.', isCorrect: false },
      { text: 'đế quốc Nga.', isCorrect: false }
    ],
    explanation: 'Cuối thế kỉ XIX – đầu thế kỉ XX, dù sản xuất công nghiệp đứng thứ ba thế giới, <strong>đế quốc Anh</strong> vẫn đứng đầu thế giới về xuất khẩu tư bản, thương mại và sở hữu thuộc địa.'
  },
  {
    id: 'his_ck1_mc14',
    exKey: 'his_ck1_mc_10',
    exTitle: 'Phần 3 • Trắc nghiệm Bài 10 Âu–Mỹ (Câu 12–18)',
    questionText: 'Phần 3 - Câu 14. Cuối thế kỉ XIX – đầu thế kỉ XX, nước đế quốc có hệ thống thuộc địa lớn thứ hai thế giới là...',
    options: [
      { text: 'đế quốc Pháp.', isCorrect: true },
      { text: 'đế quốc Đức.', isCorrect: false },
      { text: 'đế quốc Mỹ.', isCorrect: false },
      { text: 'đế quốc Tây Ban Nha.', isCorrect: false }
    ],
    explanation: 'Nhờ đẩy mạnh xâm chiếm thuộc địa ở châu Phi và châu Á (trong đó có Đông Dương), <strong>đế quốc Pháp</strong> có hệ thống thuộc địa lớn thứ hai thế giới, chỉ sau Anh.'
  },
  {
    id: 'his_ck1_mc15',
    exKey: 'his_ck1_mc_10',
    exTitle: 'Phần 3 • Trắc nghiệm Bài 10 Âu–Mỹ (Câu 12–18)',
    questionText: 'Phần 3 - Câu 15. Đế quốc từ vị trí thứ tư đã vươn lên đứng đầu thế giới về sản xuất công nghiệp trong 30 năm cuối thế kỉ XIX là...',
    options: [
      { text: 'đế quốc Mỹ.', isCorrect: true },
      { text: 'đế quốc Anh.', isCorrect: false },
      { text: 'đế quốc Pháp.', isCorrect: false },
      { text: 'đế quốc Đức.', isCorrect: false }
    ],
    explanation: 'Trong 30 năm cuối thế kỉ XIX, <strong>đế quốc Mỹ</strong> bứt phá từ vị trí thứ tư vươn lên đứng đầu thế giới về sản xuất công nghiệp (năm 1894 sản lượng công nghiệp gấp đôi Anh).'
  },
  {
    id: 'his_ck1_mc16',
    exKey: 'his_ck1_mc_10',
    exTitle: 'Phần 3 • Trắc nghiệm Bài 10 Âu–Mỹ (Câu 12–18)',
    questionText: 'Phần 3 - Câu 16. Đế quốc chủ trương chạy đua vũ trang, dùng vũ lực để chia lại thuộc địa trên thế giới là...',
    options: [
      { text: 'đế quốc Đức.', isCorrect: true },
      { text: 'đế quốc Anh.', isCorrect: false },
      { text: 'đế quốc Pháp.', isCorrect: false },
      { text: 'đế quốc Bồ Đào Nha.', isCorrect: false }
    ],
    explanation: 'Do phát triển muộn khi các thuộc địa đã bị Anh, Pháp chiếm phần lớn, <strong>đế quốc Đức</strong> chủ trương chạy đua vũ trang, dùng vũ lực đòi chia lại thị trường và thuộc địa thế giới.'
  },
  {
    id: 'his_ck1_mc17',
    exKey: 'his_ck1_mc_10',
    exTitle: 'Phần 3 • Trắc nghiệm Bài 10 Âu–Mỹ (Câu 12–18)',
    questionText: 'Phần 3 - Câu 17. Vào cuối thế kỉ XIX, đế quốc vươn lên đứng đầu châu Âu và thứ hai thế giới về sản xuất công nghiệp là...',
    options: [
      { text: 'đế quốc Đức.', isCorrect: true },
      { text: 'đế quốc Pháp.', isCorrect: false },
      { text: 'đế quốc Anh.', isCorrect: false },
      { text: 'đế quốc Mỹ.', isCorrect: false }
    ],
    explanation: 'Sau khi thống nhất đất nước và đẩy mạnh công nghiệp hóa, cuối thế kỉ XIX <strong>đế quốc Đức</strong> vượt qua Anh và Pháp để đứng đầu châu Âu, thứ hai thế giới (sau Mỹ) về sản xuất công nghiệp.'
  },
  {
    id: 'his_ck1_mc18',
    exKey: 'his_ck1_mc_10',
    exTitle: 'Phần 3 • Trắc nghiệm Bài 10 Âu–Mỹ (Câu 12–18)',
    questionText: 'Phần 3 - Câu 18. Vào cuối thế kỉ XIX – đầu thế kỉ XX, hai đảng thay nhau nắm quyền ở nước Mỹ là...',
    options: [
      { text: 'Đảng Dân chủ và Đảng Cộng hòa.', isCorrect: true },
      { text: 'Đảng Bảo thủ và Công đảng.', isCorrect: false },
      { text: 'Đảng Xã hội và Đảng Cộng sản.', isCorrect: false },
      { text: 'Đảng Tự do và Đảng Lao động.', isCorrect: false }
    ],
    explanation: 'Về đối nội, nước Mỹ theo thể chế cộng hòa liên bang với hai đảng tư sản thay nhau cầm quyền là <strong>Đảng Dân chủ và Đảng Cộng hòa</strong>.'
  },
  {
    id: 'his_ck1_mc19',
    exKey: 'his_ck1_mc_11',
    exTitle: 'Phần 3 • Trắc nghiệm Bài 11 (Câu 19–21)',
    questionText: 'Phần 3 - Câu 19. ... là hai lãnh tụ của phong trào công nhân thế giới.',
    options: [
      { text: 'C. Mác và Ph. Ăng-ghen', isCorrect: true },
      { text: 'Ô-li-vơ Crôm-oen và Gioóc-giơ Oa-sinh-tơn', isCorrect: false },
      { text: 'M. Rô-be-spie và Na-pô-lê-ông Bô-na-pác', isCorrect: false },
      { text: 'Giêm Oát và T. Ê-đi-xơn', isCorrect: false }
    ],
    explanation: '<strong>C. Mác và Ph. Ăng-ghen</strong> là hai nhà tư tưởng thiên tài, hai lãnh tụ vĩ đại của phong trào công nhân thế giới và là người sáng lập chủ nghĩa xã hội khoa học.'
  },
  {
    id: 'his_ck1_mc20',
    exKey: 'his_ck1_mc_11',
    exTitle: 'Phần 3 • Trắc nghiệm Bài 11 (Câu 19–21)',
    questionText: 'Phần 3 - Câu 20. Năm 1889, Ph. Ăng-ghen sáng lập tổ chức ... tại Pháp thay thế cho tổ chức ...',
    options: [
      { text: 'Quốc tế thứ hai / Quốc tế thứ nhất.', isCorrect: true },
      { text: 'Quốc tế thứ nhất / Đồng minh những người cộng sản.', isCorrect: false },
      { text: 'Công xã Pa-ri / Quốc tế thứ nhất.', isCorrect: false },
      { text: 'Đồng minh những người cộng sản / Quốc tế thứ hai.', isCorrect: false }
    ],
    explanation: 'Ngày 14/7/1889, dưới sự chỉ đạo và đóng góp quan trọng của Ph. Ăng-ghen, <strong>Quốc tế thứ hai</strong> được thành lập tại Pa-ri (Pháp) nhằm tiếp tục vai trò của <strong>Quốc tế thứ nhất</strong>.'
  },
  {
    id: 'his_ck1_mc21',
    exKey: 'his_ck1_mc_11',
    exTitle: 'Phần 3 • Trắc nghiệm Bài 11 (Câu 19–21)',
    questionText: 'Phần 3 - Câu 21. Quốc tế thứ nhất và Quốc tế thứ hai là các tổ chức lãnh đạo ... đấu tranh đòi quyền lợi, chống áp bức, bóc lột từ giai cấp tư sản.',
    options: [
      { text: 'giai cấp công nhân quốc tế (phong trào công nhân thế giới)', isCorrect: true },
      { text: 'tầng lớp chủ nô ở Bắc Mỹ', isCorrect: false },
      { text: 'giới quý tộc mới ở Anh', isCorrect: false },
      { text: 'các tập đoàn độc quyền tài chính', isCorrect: false }
    ],
    explanation: 'Quốc tế thứ nhất (1864) và Quốc tế thứ hai (1889) là những tổ chức quốc tế lãnh đạo <strong>giai cấp công nhân quốc tế</strong> đoàn kết đấu tranh đòi quyền lợi kinh tế – chính trị, chống sự áp bức bóc lột của giai cấp tư sản.'
  }
];
