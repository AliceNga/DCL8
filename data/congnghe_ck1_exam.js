// =========================================================================
// DATA: CÔNG NGHỆ 8 - ĐỀ THI THỬ CUỐI HỌC KÌ I (NĂM HỌC 2026 - 2027)
// Cấu trúc chuẩn đề kiểm tra mục II PDF: 16 TN khách quan + 1 TN Đúng/Sai + 3 Tự luận
// Câu hỏi MỚI 100% phủ đủ 6 chủ đề ôn tập, đối chiếu chuẩn SGK Kết nối tri thức
// =========================================================================

window.TECH_CK1_EXAM_DATABASE = [
  // =======================================================================
  // PHẦN 1: TRẮC NGHIỆM KHÁCH QUAN (16 CÂU MỚI - PHỦ ĐỦ 6 CHỦ ĐỀ)
  // =======================================================================
  {
    id: 'tech_ck1_exam_q1',
    exKey: 'tech_exam_mc',
    exTitle: 'Phần 1 • Trắc nghiệm khách quan (16 câu)',
    questionText: 'Câu 1. Theo tiêu chuẩn TCVN 7285:2003, kích thước của khổ giấy A4 (dùng phổ biến để vẽ bản vẽ học tập) là bao nhiêu?',
    options: [
      { text: '297 × 210 mm.', isCorrect: true },
      { text: '420 × 297 mm.', isCorrect: false },
      { text: '594 × 420 mm.', isCorrect: false },
      { text: '1189 × 841 mm.', isCorrect: false }
    ],
    explanation: 'Khổ giấy A0 là 1189×841 mm; A2 là 594×420 mm; A3 là 420×297 mm; và <strong>khổ giấy A4 có kích thước chuẩn là 297 × 210 mm</strong>.'
  },
  {
    id: 'tech_ck1_exam_q2',
    exKey: 'tech_exam_mc',
    exTitle: 'Phần 1 • Trắc nghiệm khách quan (16 câu)',
    questionText: 'Câu 2. Trên bản vẽ kĩ thuật có ghi tỉ lệ 5:1. Điều đó có nghĩa là gì?',
    options: [
      { text: 'Là tỉ lệ thu nhỏ, kích thước vẽ bằng 1/5 kích thước thực.', isCorrect: false },
      { text: 'Là tỉ lệ phóng to, kích thước vẽ lớn gấp 5 lần kích thước thực.', isCorrect: true },
      { text: 'Là tỉ lệ nguyên hình, vẽ đúng bằng kích thước thực.', isCorrect: false },
      { text: 'Vật thể dài 5 mét ngoài thực tế.', isCorrect: false }
    ],
    explanation: 'Tỉ lệ có dạng k:1 (với k &gt; 1) là <strong>tỉ lệ phóng to</strong>. Tỉ lệ 5:1 nghĩa là kích thước hình biểu diễn trên bản vẽ lớn gấp 5 lần kích thước thật của chi tiết nhỏ.'
  },
  {
    id: 'tech_ck1_exam_q3',
    exKey: 'tech_exam_mc',
    exTitle: 'Phần 1 • Trắc nghiệm khách quan (16 câu)',
    questionText: 'Câu 3. Loại nét vẽ nào sau đây được quy ước dùng để vẽ đường tâm và đường trục đối xứng của vật thể?',
    options: [
      { text: 'Nét liền đậm.', isCorrect: false },
      { text: 'Nét đứt mảnh.', isCorrect: false },
      { text: 'Nét gạch chấm mảnh.', isCorrect: true },
      { text: 'Nét liền mảnh.', isCorrect: false }
    ],
    explanation: 'Quy chuẩn TCVN 8-20:2002: <strong>Nét gạch chấm mảnh</strong> dùng vẽ đường tâm, đường trục đối xứng; nét liền mảnh dùng vẽ đường kích thước và đường dóng.'
  },
  {
    id: 'tech_ck1_exam_q4',
    exKey: 'tech_exam_mc',
    exTitle: 'Phần 1 • Trắc nghiệm khách quan (16 câu)',
    questionText: 'Câu 4. Khi biểu diễn một vật thể bằng phương pháp chiếu góc thứ nhất, vị trí của hình chiếu cạnh nằm ở đâu?',
    options: [
      { text: 'Đặt ở phía dưới hình chiếu đứng.', isCorrect: false },
      { text: 'Đặt ở bên phải hình chiếu đứng.', isCorrect: true },
      { text: 'Đặt ở phía trên hình chiếu bằng.', isCorrect: false },
      { text: 'Đặt ở bên trái hình chiếu đứng.', isCorrect: false }
    ],
    explanation: 'Quy ước bố trí 3 hình chiếu: Hình chiếu bằng nằm ở phía dưới hình chiếu đứng, còn <strong>hình chiếu cạnh đặt ở bên phải hình chiếu đứng</strong>.'
  },
  {
    id: 'tech_ck1_exam_q5',
    exKey: 'tech_exam_mc',
    exTitle: 'Phần 1 • Trắc nghiệm khách quan (16 câu)',
    questionText: 'Câu 5. Cho một khối lăng trụ tam giác đều đặt thẳng đứng (đáy song song mặt phẳng hình chiếu bằng). Ba hình chiếu của nó gồm các hình nào?',
    visualComponent: `
      <div class="my-2 p-3 bg-cyan-50/60 border border-cyan-200 rounded-2xl flex flex-col items-center">
        <svg viewBox="0 0 240 100" class="w-60 h-24 max-w-full">
          <polygon points="45,18 90,18 67,56" fill="#fef08a" stroke="#ca8a04" stroke-width="1.6"/>
          <polygon points="45,18 67,56 67,88 45,50" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>
          <polygon points="67,56 90,18 90,50 67,88" fill="#7dd3fc" stroke="#0284c7" stroke-width="1.5"/>
          <text x="165" y="45" font-size="10" font-weight="bold" fill="#0e7490" text-anchor="middle">Lăng trụ tam giác đều</text>
          <text x="165" y="62" font-size="9" fill="#475569" text-anchor="middle">Đáy nằm song song mặt chiếu bằng</text>
        </svg>
      </div>
    `,
    options: [
      { text: 'Một hình tam giác đều và hai hình chữ nhật.', isCorrect: true },
      { text: 'Một hình tròn và hai hình chữ nhật.', isCorrect: false },
      { text: 'Ba hình tam giác cân bằng nhau.', isCorrect: false },
      { text: 'Một hình vuông và hai hình tam giác.', isCorrect: false }
    ],
    explanation: 'Hình lăng trụ tam giác đều đặt đáy song song mặt phẳng hình chiếu bằng cho hình chiếu bằng là <strong>hình tam giác đều</strong>; hình chiếu đứng và hình chiếu cạnh là <strong>hai hình chữ nhật</strong>.'
  },
  {
    id: 'tech_ck1_exam_q6',
    exKey: 'tech_exam_mc',
    exTitle: 'Phần 1 • Trắc nghiệm khách quan (16 câu)',
    questionText: 'Câu 6. Khối tròn xoay nào được tạo thành khi quay một hình tam giác vuông một vòng quanh một cạnh góc vuông cố định?',
    options: [
      { text: 'Hình trụ.', isCorrect: false },
      { text: 'Hình cầu.', isCorrect: false },
      { text: 'Hình nón.', isCorrect: true },
      { text: 'Hình chóp đều.', isCorrect: false }
    ],
    explanation: 'Quay hình chữ nhật quanh 1 cạnh được hình trụ; quay nửa hình tròn quanh đường kính được hình cầu; quay <strong>hình tam giác vuông quanh một cạnh góc vuông được hình nón</strong>.'
  },
  {
    id: 'tech_ck1_exam_q7',
    exKey: 'tech_exam_mc',
    exTitle: 'Phần 1 • Trắc nghiệm khách quan (16 câu)',
    questionText: 'Câu 7. Trình tự đọc một bản vẽ chi tiết theo chuẩn SGK Công nghệ 8 gồm bao nhiêu bước?',
    options: [
      { text: '4 bước.', isCorrect: false },
      { text: '5 bước.', isCorrect: true },
      { text: '6 bước.', isCorrect: false },
      { text: '7 bước.', isCorrect: false }
    ],
    explanation: 'Trình tự đọc bản vẽ chi tiết gồm <strong>5 bước</strong>: (1) Khung tên → (2) Hình biểu diễn → (3) Kích thước → (4) Yêu cầu kĩ thuật → (5) Tổng hợp (chú ý: bản vẽ nhà 4 bước, bản vẽ lắp 6 bước).'
  },
  {
    id: 'tech_ck1_exam_q8',
    exKey: 'tech_exam_mc',
    exTitle: 'Phần 1 • Trắc nghiệm khách quan (16 câu)',
    questionText: 'Câu 8. Nội dung nào sau đây thuộc bước "Yêu cầu kĩ thuật" trên bản vẽ chi tiết?',
    options: [
      { text: 'Tên gọi chi tiết và tỉ lệ vẽ.', isCorrect: false },
      { text: 'Kích thước chung dài, rộng, cao.', isCorrect: false },
      { text: 'Các chỉ dẫn về gia công, xử lí bề mặt (ví dụ: làm tù cạnh, mạ kẽm...).', isCorrect: true },
      { text: 'Bảng kê số lượng các chi tiết lắp ghép.', isCorrect: false }
    ],
    explanation: 'Phần <strong>Yêu cầu kĩ thuật</strong> ghi các chỉ dẫn về gia công nhiệt luyện, làm tù cạnh sắc, mạ bảo vệ hoặc đánh bóng bề mặt để chi tiết đạt độ bền khi chế tạo.'
  },
  {
    id: 'tech_ck1_exam_q9',
    exKey: 'tech_exam_mc',
    exTitle: 'Phần 1 • Trắc nghiệm khách quan (16 câu)',
    questionText: 'Câu 9. Trên bản vẽ chi tiết có lỗ rỗng hoặc rãnh khuất bên trong, người ta thường sử dụng hình biểu diễn nào để thể hiện rõ kết cấu bên trong?',
    options: [
      { text: 'Hình cắt.', isCorrect: true },
      { text: 'Hình chiếu trục đo.', isCorrect: false },
      { text: 'Đường kích thước.', isCorrect: false },
      { text: 'Bảng kê.', isCorrect: false }
    ],
    explanation: '<strong>Hình cắt</strong> giả sử cắt bỏ phần phía trước vật thể để lộ rõ cấu tạo lỗ, rãnh bị che khuất bên trong mà không phải vẽ quá nhiều nét đứt chồng chéo.'
  },
  {
    id: 'tech_ck1_exam_q10',
    exKey: 'tech_exam_mc',
    exTitle: 'Phần 1 • Trắc nghiệm khách quan (16 câu)',
    questionText: 'Câu 10. Điểm khác biệt đặc trưng giúp nhận biết bản vẽ lắp so với bản vẽ chi tiết là bản vẽ lắp có chứa:',
    options: [
      { text: 'Khung tên và kích thước.', isCorrect: false },
      { text: 'Bảng kê và kích thước lắp ráp giữa các chi tiết.', isCorrect: true },
      { text: 'Hình chiếu đứng và hình chiếu bằng.', isCorrect: false },
      { text: 'Yêu cầu kĩ thuật gia công từng chi tiết riêng lẻ.', isCorrect: false }
    ],
    explanation: 'Bản vẽ lắp biểu diễn nhiều chi tiết lắp ghép thành sản phẩm hoàn chỉnh nên bắt buộc có <strong>bảng kê (số thứ tự, tên gọi, số lượng)</strong> và <strong>kích thước lắp ráp</strong>; không có mục yêu cầu kĩ thuật gia công chi tiết đơn lẻ.'
  },
  {
    id: 'tech_ck1_exam_q11',
    exKey: 'tech_exam_mc',
    exTitle: 'Phần 1 • Trắc nghiệm khách quan (16 câu)',
    questionText: 'Câu 11. Trên bản vẽ lắp, kí hiệu kích thước "M12" cho biết thông số nào của mối ghép ren?',
    options: [
      { text: 'Chiều dài của bu lông là 12 cm.', isCorrect: false },
      { text: 'Ren hệ mét có đường kính ngoài là 12 mm.', isCorrect: true },
      { text: 'Sản phẩm gồm có 12 chi tiết lắp với nhau.', isCorrect: false },
      { text: 'Tỉ lệ lắp ghép là 1:12.', isCorrect: false }
    ],
    explanation: 'Kí hiệu <strong>M12</strong> biểu thị ren hệ mét tiêu chuẩn (tam giác) có đường kính ngoài danh nghĩa bằng <strong>12 mm</strong> (đây là kích thước lắp ráp phổ biến giữa bu lông và đai ốc).'
  },
  {
    id: 'tech_ck1_exam_q12',
    exKey: 'tech_exam_mc',
    exTitle: 'Phần 1 • Trắc nghiệm khách quan (16 câu)',
    questionText: 'Câu 12. Trong bản vẽ nhà, hình biểu diễn nào được xem là quan trọng nhất vì nó thể hiện vị trí, kích thước các phòng và hệ thống cửa?',
    options: [
      { text: 'Mặt đứng.', isCorrect: false },
      { text: 'Mặt bằng.', isCorrect: true },
      { text: 'Mặt cắt.', isCorrect: false },
      { text: 'Hình chiếu cạnh.', isCorrect: false }
    ],
    explanation: '<strong>Mặt bằng</strong> là hình cắt nằm ngang đi qua các cửa sổ của ngôi nhà, cho biết cách bố trí các phòng, kích thước tường/phòng và vị trí cửa đi, cửa sổ, cầu thang.'
  },
  {
    id: 'tech_ck1_exam_q13',
    exKey: 'tech_exam_mc',
    exTitle: 'Phần 1 • Trắc nghiệm khách quan (16 câu)',
    questionText: 'Câu 13. Kí hiệu quy ước bên dưới trên mặt bằng bản vẽ nhà biểu thị bộ phận nào?',
    visualComponent: `
      <div class="my-2 p-3 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col items-center">
        <svg viewBox="0 0 180 80" class="w-44 h-20">
          <rect x="20" y="54" width="45" height="10" fill="#334155"/>
          <rect x="115" y="54" width="45" height="10" fill="#334155"/>
          <line x1="65" y1="59" x2="65" y2="14" stroke="#b45309" stroke-width="2.5"/>
          <path d="M 65 14 A 45 45 0 0 1 110 59" fill="none" stroke="#b45309" stroke-width="1.5" stroke-dasharray="3,2"/>
        </svg>
      </div>
    `,
    options: [
      { text: 'Cửa sổ đơn cố định.', isCorrect: false },
      { text: 'Cửa đi đơn một cánh.', isCorrect: true },
      { text: 'Cửa đi kép hai cánh.', isCorrect: false },
      { text: 'Cầu thang lên tầng.', isCorrect: false }
    ],
    explanation: 'Trên mặt bằng bản vẽ nhà, 1 đoạn thẳng đứng kèm 1 cung tròn góc phần tư (biểu thị hướng mở cánh) là kí hiệu quy ước của <strong>cửa đi đơn một cánh</strong>.'
  },
  {
    id: 'tech_ck1_exam_q14',
    exKey: 'tech_exam_mc',
    exTitle: 'Phần 1 • Trắc nghiệm khách quan (16 câu)',
    questionText: 'Câu 14. Đặc điểm nào giúp phân biệt gang với thép trong nhóm kim loại đen?',
    options: [
      { text: 'Gang có hàm lượng carbon lớn hơn 2,14%, còn thép nhỏ hơn hoặc bằng 2,14%.', isCorrect: true },
      { text: 'Gang chứa đồng và nhôm, còn thép chỉ chứa sắt nguyên chất.', isCorrect: false },
      { text: 'Gang rất dẻo và dễ kéo sợi, còn thép rất giòn không rèn được.', isCorrect: false },
      { text: 'Gang có màu vàng đỏ, còn thép luôn có màu xanh ánh bạc.', isCorrect: false }
    ],
    explanation: 'Kim loại đen là hợp kim sắt – carbon: <strong>Gang có tỉ lệ carbon &gt; 2,14%</strong> (cứng, giòn, dễ đúc); <strong>Thép có tỉ lệ carbon ≤ 2,14%</strong> (dẻo, dai, độ bền cao).'
  },
  {
    id: 'tech_ck1_exam_q15',
    exKey: 'tech_exam_mc',
    exTitle: 'Phần 1 • Trắc nghiệm khách quan (16 câu)',
    questionText: 'Câu 15. Nhờ tính chất nào nổi bật mà đồng và hợp kim của đồng được sử dụng rộng rãi để làm lõi dây dẫn điện và các bộ phận tiếp điện?',
    options: [
      { text: 'Khối lượng riêng nhỏ nhất trong các kim loại.', isCorrect: false },
      { text: 'Tính dẫn điện và dẫn nhiệt rất tốt, dẻo dễ kéo sợi.', isCorrect: true },
      { text: 'Cách điện hoàn toàn và chống cháy.', isCorrect: false },
      { text: 'Có tính đàn hồi cực cao như cao su.', isCorrect: false }
    ],
    explanation: 'Đồng là kim loại màu có <strong>tính dẫn điện và dẫn nhiệt rất tốt</strong>, dẻo nên dễ kéo sợi làm lõi dây dẫn điện, làm cuộn dây động cơ, ống dẫn nhiệt.'
  },
  {
    id: 'tech_ck1_exam_q16',
    exKey: 'tech_exam_mc',
    exTitle: 'Phần 1 • Trắc nghiệm khách quan (16 câu)',
    questionText: 'Câu 16. Tay cầm của chảo rán hoặc vỏ phích cắm điện thường làm bằng chất dẻo nhiệt rắn mà không dùng chất dẻo nhiệt là vì sao?',
    options: [
      { text: 'Chất dẻo nhiệt rắn dễ nóng chảy để tái chế nhiều lần.', isCorrect: false },
      { text: 'Chất dẻo nhiệt rắn chịu được nhiệt độ cao, không bị chảy mềm khi đun nấu và cách điện tốt.', isCorrect: true },
      { text: 'Chất dẻo nhiệt rắn dẫn nhiệt nhanh giúp chảo mau chín.', isCorrect: false },
      { text: 'Chất dẻo nhiệt rắn mềm dẻo hơn cao su tự nhiên.', isCorrect: false }
    ],
    explanation: '<strong>Chất dẻo nhiệt rắn</strong> hóa cứng vĩnh viễn sau khi gia công ép nóng, <strong>chịu nhiệt độ cao không bị nóng chảy</strong> và cách điện rất tốt nên dùng làm tay cầm xoong chảo, ổ cắm điện, công tắc.'
  },

  // =======================================================================
  // PHẦN 2: TRẮC NGHIỆM ĐÚNG / SAI (1 CÂU MỚI: 4 Ý A, B, C, D)
  // =======================================================================
  {
    id: 'tech_ck1_exam_tf1',
    exKey: 'tech_exam_tf',
    exTitle: 'Phần 2 • Trắc nghiệm Đúng/Sai (1 câu)',
    type: 'keypoint_checklist',
    questionText: 'Phần 2 - Câu Đúng/Sai: Bạn Nam thiết kế một hộp đựng dụng cụ học tập hình hộp chữ nhật có kích thước thực là dài 250 mm, rộng 150 mm, cao 100 mm. Bạn chọn vẽ bản vẽ 3 hình chiếu vuông góc trên khổ giấy A4 theo tỉ lệ 1:2.<br>Hãy xác định Đúng hoặc Sai cho từng nhận định sau:',
    totalPoints: 4,
    keypoints: [
      {
        pointNum: 1,
        title: 'Ý a) Kích thước hình biểu diễn trên bản vẽ tỉ lệ 1:2',
        template: 'a) Với tỉ lệ 1:2, chiều dài của hộp đựng bút khi đo trên bản vẽ sẽ là 125 mm. ➔ Chọn: {ka}',
        slots: [
          { id: 'ka', expected: 'Đúng', options: ['Đúng', 'Sai'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Ý b) Con số kích thước ghi trên bản vẽ kĩ thuật',
        template: 'b) Trên bản vẽ tỉ lệ 1:2 đó, bạn Nam phải ghi chữ số kích thước chiều dài là 125 (mm). ➔ Chọn: {kb}',
        slots: [
          { id: 'kb', expected: 'Sai', options: ['Đúng', 'Sai'] }
        ]
      },
      {
        pointNum: 3,
        title: 'Ý c) Hình dạng các hình chiếu vuông góc của hình hộp chữ nhật',
        template: 'c) Nếu các mặt bên nguyên khối không khoét rỗng, cả 3 hình chiếu vuông góc của hộp đựng dụng cụ đều có dạng hình chữ nhật. ➔ Chọn: {kc}',
        slots: [
          { id: 'kc', expected: 'Đúng', options: ['Đúng', 'Sai'] }
        ]
      },
      {
        pointNum: 4,
        title: 'Ý d) Nét vẽ dùng cho đường bao thấy và cạnh thấy',
        template: 'd) Các đường bao thấy và cạnh thấy của hộp phải được vẽ bằng nét liền đậm. ➔ Chọn: {kd}',
        slots: [
          { id: 'kd', expected: 'Đúng', options: ['Đúng', 'Sai'] }
        ]
      }
    ],
    fullSolution: '• <strong>a) ĐÚNG:</strong> Chiều dài thực 250 mm vẽ theo tỉ lệ thu nhỏ 1:2 thì độ dài đoạn vẽ trên giấy là 250 : 2 = 125 mm (rất gọn trên khổ giấy A4 297×210 mm).<br>• <strong>b) SAI:</strong> Theo quy tắc ghi kích thước TCVN, dù vẽ theo tỉ lệ phóng to hay thu nhỏ thì <strong>con số kích thước ghi trên bản vẽ luôn chỉ kích thước THỰC</strong> của vật thể (phải ghi 250).<br>• <strong>c) ĐÚNG:</strong> Hình hộp chữ nhật có 6 mặt là hình chữ nhật nên hình chiếu đứng, bằng, cạnh đều là các hình chữ nhật.<br>• <strong>d) ĐÚNG:</strong> Nét liền đậm dùng để vẽ đường bao thấy và cạnh thấy của vật thể.'
  },

  // =======================================================================
  // PHẦN 3: TỰ LUẬN (3 CÂU MỚI HOÀN TOÀN)
  // =======================================================================
  {
    id: 'tech_ck1_exam_essay1',
    exKey: 'tech_exam_essay',
    exTitle: 'Phần 3 • Tự luận (3 câu mới)',
    type: 'keypoint_checklist',
    questionText: 'Câu 1 (Tự luận - Đọc bản vẽ nhà mới). Quan sát bản vẽ nhà vườn một tầng mái ngói (Nhà gia đình An Khang) bên dưới và thực hiện đọc bản vẽ theo 4 bước chuẩn SGK.',
    visualComponent: `
      <div class="my-3 p-4 bg-sky-50/60 border border-sky-200 rounded-2xl flex flex-col items-center gap-3">
        <svg viewBox="0 0 540 275" class="w-full max-w-2xl h-auto bg-white rounded-xl border border-slate-200 p-2">
          <!-- MẶT ĐỨNG MÁI NGÓI -->
          <text x="145" y="16" font-size="10.5" font-weight="bold" fill="#0f172a" text-anchor="middle">MẶT ĐỨNG (MÁI NGÓI)</text>
          <polygon points="32,48 145,20 258,48" fill="#fecaca" stroke="#991b1b" stroke-width="1.6"/>
          <rect x="40" y="48" width="210" height="44" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>
          <rect x="64" y="57" width="26" height="20" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
          <rect x="128" y="54" width="32" height="38" fill="#fef3c7" stroke="#b45309" stroke-width="1.2"/>
          <line x1="144" y1="54" x2="144" y2="92" stroke="#b45309" stroke-width="1"/>
          <rect x="195" y="57" width="32" height="20" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
          <line x1="25" y1="20" x2="25" y2="92" stroke="#dc2626" stroke-width="1"/>
          <text x="18" y="58" font-size="8.5" font-weight="bold" fill="#dc2626" text-anchor="middle" transform="rotate(-90 18 58)">4600</text>

          <!-- MẶT BẰNG NHÀ AN KHANG -->
          <text x="145" y="110" font-size="10.5" font-weight="bold" fill="#0f172a" text-anchor="middle">MẶT BẰNG (12000 × 6500)</text>
          <rect x="40" y="120" width="210" height="114" fill="#ffffff" stroke="#0f172a" stroke-width="2.6"/>
          <!-- Chia phòng: Trái trên P.Ngủ 1, Trái dưới P.Khách; Phải trên P.Ngủ 2, Giữa phải WC, Dưới phải Bếp+Ăn -->
          <line x1="128" y1="120" x2="128" y2="234" stroke="#0f172a" stroke-width="2"/>
          <line x1="40" y1="176" x2="128" y2="176" stroke="#0f172a" stroke-width="2"/>
          <line x1="128" y1="168" x2="250" y2="168" stroke="#0f172a" stroke-width="2"/>
          <line x1="196" y1="168" x2="196" y2="234" stroke="#0f172a" stroke-width="2"/>

          <!-- 1 Cửa đi 2 cánh mặt tiền dưới Phòng Khách -->
          <rect x="70" y="230" width="26" height="8" fill="#ffffff"/>
          <path d="M 70 234 A 13 13 0 0 1 83 221" fill="none" stroke="#b45309" stroke-width="1.2"/>
          <path d="M 96 234 A 13 13 0 0 0 83 221" fill="none" stroke="#b45309" stroke-width="1.2"/>
          <line x1="70" y1="234" x2="70" y2="221" stroke="#b45309" stroke-width="1.2"/>
          <line x1="96" y1="234" x2="96" y2="221" stroke="#b45309" stroke-width="1.2"/>

          <!-- 4 Cửa đi 1 cánh thông phòng -->
          <!-- Cửa PK - PN1 -->
          <path d="M 102 176 A 12 12 0 0 0 114 164" fill="none" stroke="#b45309" stroke-width="1.1"/>
          <line x1="102" y1="176" x2="102" y2="164" stroke="#b45309" stroke-width="1.2"/>
          <!-- Cửa PK - Bếp -->
          <path d="M 128 190 A 12 12 0 0 1 140 202" fill="none" stroke="#b45309" stroke-width="1.1"/>
          <line x1="128" y1="202" x2="140" y2="202" stroke="#b45309" stroke-width="1.2"/>
          <!-- Cửa Bếp - PN2 -->
          <path d="M 148 168 A 12 12 0 0 0 160 156" fill="none" stroke="#b45309" stroke-width="1.1"/>
          <line x1="148" y1="168" x2="148" y2="156" stroke="#b45309" stroke-width="1.2"/>
          <!-- Cửa Bếp - WC -->
          <path d="M 196 184 A 11 11 0 0 1 207 195" fill="none" stroke="#b45309" stroke-width="1.1"/>
          <line x1="196" y1="195" x2="207" y2="195" stroke="#b45309" stroke-width="1.2"/>

          <!-- 4 Cửa sổ (nét xanh) -->
          <rect x="64" y="117" width="28" height="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
          <rect x="172" y="117" width="28" height="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
          <rect x="37" y="192" width="6" height="24" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
          <rect x="150" y="231" width="24" height="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>

          <!-- Nhãn phòng & kích thước -->
          <text x="84" y="145" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">P. Ngủ 1</text>
          <text x="84" y="156" font-size="7" fill="#475569" text-anchor="middle">4000 × 3500</text>
          <text x="84" y="202" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">P. Khách</text>
          <text x="84" y="213" font-size="7" fill="#475569" text-anchor="middle">5000 × 4000</text>
          <text x="189" y="142" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">P. Ngủ 2</text>
          <text x="189" y="153" font-size="7" fill="#475569" text-anchor="middle">3500 × 3000</text>
          <text x="162" y="200" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">Bếp &amp; Ăn</text>
          <text x="162" y="211" font-size="7" fill="#475569" text-anchor="middle">4500 × 2500</text>
          <text x="223" y="200" font-size="7.5" font-weight="bold" fill="#0f172a" text-anchor="middle">WC</text>
          <text x="223" y="211" font-size="6.8" fill="#475569" text-anchor="middle">2500×2000</text>

          <line x1="40" y1="248" x2="250" y2="248" stroke="#dc2626" stroke-width="1"/>
          <text x="145" y="260" font-size="9" font-weight="bold" fill="#dc2626" text-anchor="middle">12000 mm</text>
          <line x1="265" y1="120" x2="265" y2="234" stroke="#dc2626" stroke-width="1"/>
          <text x="278" y="177" font-size="8.5" font-weight="bold" fill="#dc2626" text-anchor="middle" transform="rotate(-90 278 177)">6500 mm</text>

          <!-- MẶT CẮT & KHUNG TÊN -->
          <rect x="305" y="25" width="220" height="95" rx="6" fill="#f8fafc" stroke="#0f172a" stroke-width="1.5"/>
          <text x="415" y="42" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">MẶT CẮT B-B</text>
          <polygon points="335,62 415,44 495,62" fill="#fee2e2" stroke="#991b1b" stroke-width="1.5"/>
          <rect x="342" y="62" width="146" height="44" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>
          <text x="415" y="88" font-size="8.5" fill="#475569" text-anchor="middle">Cao tường: 3300 • Đỉnh mái: 4600</text>

          <rect x="305" y="138" width="220" height="96" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="305" y1="168" x2="525" y2="168" stroke="#0f172a" stroke-width="1.2"/>
          <line x1="305" y1="202" x2="525" y2="202" stroke="#0f172a" stroke-width="1.2"/>
          <line x1="425" y1="168" x2="425" y2="234" stroke="#0f172a" stroke-width="1.2"/>
          <text x="415" y="157" font-size="10.5" font-weight="extrabold" fill="#0284c7" text-anchor="middle">NHÀ GIA ĐÌNH AN KHANG</text>
          <text x="365" y="189" font-size="9" font-weight="bold" fill="#334155" text-anchor="middle">Kiến trúc: Mái ngói</text>
          <text x="475" y="189" font-size="9.5" font-weight="bold" fill="#dc2626" text-anchor="middle">Tỉ lệ: 1:100</text>
          <text x="365" y="222" font-size="8.5" fill="#475569" text-anchor="middle">Số lượng: 01 ngôi nhà</text>
          <text x="475" y="222" font-size="8.5" fill="#475569" text-anchor="middle">Đề thi thử CK1</text>
        </svg>
        <span class="text-[11px] text-sky-800 font-bold">Bản vẽ Nhà gia đình An Khang (Mái ngói 1 tầng)</span>
      </div>
    `,
    totalPoints: 4,
    keypoints: [
      {
        pointNum: 1,
        title: 'Bước 1 & 2: Khung tên và Hình biểu diễn',
        template: 'Khung tên: {k1}, tỉ lệ {k2}. Các hình biểu diễn gồm: Mặt đứng (nhà mái ngói), Mặt bằng và Mặt cắt B-B.',
        slots: [
          { id: 'k1', expected: 'Nhà gia đình An Khang', options: ['Nhà gia đình An Khang', 'Nhà mái bằng ba tầng', 'Xưởng cơ khí'] },
          { id: 'k2', expected: '1:100', options: ['1:100', '2:1', '1:2'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Bước 3: Kích thước chung và kích thước phòng',
        template: 'Kích thước chung (Dài × Rộng × Cao) của ngôi nhà là {k3} mm. Trong đó Phòng khách rộng 5000 × 4000 mm; Bếp &amp; Ăn rộng 4500 × 2500 mm.',
        slots: [
          { id: 'k3', expected: '12000 × 6500 × 4600', options: ['12000 × 6500 × 4600', '14400 × 7000 × 4200', '5000 × 4000 × 3300'] }
        ]
      },
      {
        pointNum: 3,
        title: 'Bước 4: Số phòng và hệ thống cửa trên mặt bằng',
        template: 'Ngôi nhà gồm 5 khu vực phòng: 1 phòng khách, 2 phòng ngủ, 1 bếp ăn, 1 WC. Tổng cộng có {k4} (1 cửa đôi 2 cánh + 4 cửa đơn 1 cánh) và {k5}.',
        slots: [
          { id: 'k4', expected: '5 cửa đi', options: ['5 cửa đi', '2 cửa đi', '8 cửa đi'] },
          { id: 'k5', expected: '4 cửa sổ', options: ['4 cửa sổ', '2 cửa sổ', '7 cửa sổ'] }
        ]
      }
    ],
    fullSolution: '• <strong>1. Khung tên:</strong> Nhà gia đình An Khang (mái ngói 1 tầng); Tỉ lệ 1:100.<br>• <strong>2. Hình biểu diễn:</strong> Mặt đứng, Mặt bằng, Mặt cắt B-B.<br>• <strong>3. Kích thước:</strong> Chung: 12000 × 6500 × 4600 mm. Bộ phận: P.Khách (5000×4000), P.Ngủ 1 (4000×3500), P.Ngủ 2 (3500×3000), Bếp &amp; Ăn (4500×2500), WC (2500×2000).<br>• <strong>4. Các bộ phận:</strong> 1 P.Khách, 2 P.Ngủ, 1 Bếp &amp; Ăn, 1 WC; có <strong>5 cửa đi</strong> (1 cửa 2 cánh + 4 cửa 1 cánh) và <strong>4 cửa sổ</strong>.'
  },
  {
    id: 'tech_ck1_exam_essay2',
    exKey: 'tech_exam_essay',
    exTitle: 'Phần 3 • Tự luận (3 câu mới)',
    type: 'keypoint_checklist',
    questionText: 'Câu 2 (Tự luận - Đọc bản vẽ lắp mới). Đọc bản vẽ lắp <strong>Bộ ròng rọc</strong> bên dưới theo đầy đủ 6 bước trình tự đọc bản vẽ lắp.',
    visualComponent: `
      <div class="my-3 p-4 bg-sky-50/60 border border-sky-200 rounded-2xl flex flex-col items-center gap-3">
        <svg viewBox="0 0 540 245" class="w-full max-w-2xl h-auto bg-white rounded-xl border border-slate-200 p-2">
          <!-- HÌNH CHIẾU ĐỨNG CÓ HÌNH CẮT CỤC BỘ -->
          <text x="90" y="16" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">HÌNH CHIẾU ĐỨNG</text>
          <!-- Móc treo (3) -->
          <path d="M 90 28 C 76 28 74 44 88 46 L 90 54" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
          <!-- Giá chữ U (4) -->
          <path d="M 52 54 L 128 54 L 128 148 L 118 148 L 118 64 L 62 64 L 62 148 L 52 148 Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.5"/>
          <!-- Bánh ròng rọc (1) -->
          <circle cx="90" cy="135" r="46" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
          <circle cx="90" cy="135" r="35" fill="none" stroke="#0284c7" stroke-width="1.2" stroke-dasharray="3,2"/>
          <!-- Trục (2) cắt qua -->
          <circle cx="90" cy="135" r="10" fill="#fde68a" stroke="#b45309" stroke-width="1.6"/>
          <line x1="90" y1="80" x2="90" y2="190" stroke="#dc2626" stroke-width="0.9" stroke-dasharray="4,2,1,2"/>
          <line x1="36" y1="135" x2="144" y2="135" stroke="#dc2626" stroke-width="0.9" stroke-dasharray="4,2,1,2"/>

          <!-- Chỉ số -->
          <text x="155" y="102" font-size="8.5" font-weight="bold" fill="#0284c7">(1) Bánh ròng rọc</text>
          <text x="155" y="138" font-size="8.5" font-weight="bold" fill="#b45309">(2) Trục</text>
          <text x="115" y="39" font-size="8.5" font-weight="bold" fill="#334155">(3) Móc treo</text>
          <text x="16" y="75" font-size="8.5" font-weight="bold" fill="#334155">(4) Giá</text>

          <!-- HÌNH CHIẾU CẠNH -->
          <text x="225" y="16" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">HÌNH CHIẾU CẠNH</text>
          <path d="M 225 28 L 225 54" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
          <rect x="205" y="54" width="40" height="94" fill="none" stroke="#0f172a" stroke-width="1.6"/>
          <rect x="213" y="89" width="24" height="92" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
          <rect x="200" y="128" width="50" height="14" fill="#fde68a" stroke="#b45309" stroke-width="1.4"/>

          <!-- Kích thước tổng thể -->
          <line x1="258" y1="28" x2="258" y2="181" stroke="#dc2626" stroke-width="1"/>
          <text x="270" y="108" font-size="8.5" font-weight="bold" fill="#dc2626" text-anchor="middle" transform="rotate(-90 270 108)">Cao: 100</text>
          <line x1="44" y1="196" x2="136" y2="196" stroke="#dc2626" stroke-width="1"/>
          <text x="90" y="208" font-size="8.5" font-weight="bold" fill="#dc2626" text-anchor="middle">Ø75 (rãnh Ø60)</text>
          <line x1="205" y1="196" x2="245" y2="196" stroke="#dc2626" stroke-width="1"/>
          <text x="225" y="208" font-size="8.5" font-weight="bold" fill="#dc2626" text-anchor="middle">Rộng: 40</text>

          <!-- BẢNG KÊ CHI TIẾT & KHUNG TÊN -->
          <rect x="290" y="20" width="235" height="128" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
          <rect x="290" y="20" width="235" height="24" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.2"/>
          <text x="307" y="36" font-size="8.8" font-weight="bold" fill="#0f172a" text-anchor="middle">STT</text>
          <text x="382" y="36" font-size="8.8" font-weight="bold" fill="#0f172a" text-anchor="middle">Tên gọi chi tiết</text>
          <text x="450" y="36" font-size="8.8" font-weight="bold" fill="#0f172a" text-anchor="middle">SL</text>
          <text x="496" y="36" font-size="8.8" font-weight="bold" fill="#0f172a" text-anchor="middle">Vật liệu</text>

          <line x1="324" y1="20" x2="324" y2="148" stroke="#0f172a" stroke-width="1"/>
          <line x1="434" y1="20" x2="434" y2="148" stroke="#0f172a" stroke-width="1"/>
          <line x1="466" y1="20" x2="466" y2="148" stroke="#0f172a" stroke-width="1"/>

          <line x1="290" y1="70" x2="525" y2="70" stroke="#cbd5e1" stroke-width="1"/>
          <line x1="290" y1="96" x2="525" y2="96" stroke="#cbd5e1" stroke-width="1"/>
          <line x1="290" y1="122" x2="525" y2="122" stroke="#cbd5e1" stroke-width="1"/>

          <text x="307" y="61" font-size="9" text-anchor="middle">1</text>
          <text x="379" y="61" font-size="9" text-anchor="middle">Bánh ròng rọc</text>
          <text x="450" y="61" font-size="9" font-weight="bold" text-anchor="middle">1</text>
          <text x="496" y="61" font-size="9" text-anchor="middle">Chất dẻo</text>

          <text x="307" y="87" font-size="9" text-anchor="middle">2</text>
          <text x="379" y="87" font-size="9" text-anchor="middle">Trục</text>
          <text x="450" y="87" font-size="9" font-weight="bold" text-anchor="middle">1</text>
          <text x="496" y="87" font-size="9" text-anchor="middle">Thép</text>

          <text x="307" y="113" font-size="9" text-anchor="middle">3</text>
          <text x="379" y="113" font-size="9" text-anchor="middle">Móc treo</text>
          <text x="450" y="113" font-size="9" font-weight="bold" text-anchor="middle">1</text>
          <text x="496" y="113" font-size="9" text-anchor="middle">Thép</text>

          <text x="307" y="139" font-size="9" text-anchor="middle">4</text>
          <text x="379" y="139" font-size="9" text-anchor="middle">Giá chữ U</text>
          <text x="450" y="139" font-size="9" font-weight="bold" text-anchor="middle">1</text>
          <text x="496" y="139" font-size="9" text-anchor="middle">Thép</text>

          <!-- Khung tên -->
          <rect x="290" y="158" width="235" height="65" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="290" y1="186" x2="525" y2="186" stroke="#0f172a" stroke-width="1.2"/>
          <line x1="430" y1="186" x2="430" y2="223" stroke="#0f172a" stroke-width="1.2"/>
          <text x="407" y="177" font-size="11" font-weight="extrabold" fill="#0284c7" text-anchor="middle">BỘ RÒNG RỌC</text>
          <text x="360" y="208" font-size="9" font-weight="bold" fill="#334155" text-anchor="middle">Đơn vị đo: mm</text>
          <text x="477" y="208" font-size="10" font-weight="bold" fill="#dc2626" text-anchor="middle">Tỉ lệ: 1:2</text>
        </svg>
        <span class="text-[11px] text-sky-800 font-bold">Bản vẽ lắp Bộ ròng rọc (1:2) kèm Bảng kê chi tiết</span>
      </div>
    `,
    totalPoints: 4,
    keypoints: [
      {
        pointNum: 1,
        title: 'Bước 1 & 2: Khung tên và Bảng kê vật liệu',
        template: 'Sản phẩm là {k1}, tỉ lệ {k2}. Gồm 4 chi tiết: Bánh ròng rọc (1 - Chất dẻo), Trục (1 - Thép), Móc treo (1 - Thép) và {k3} (1 - Thép).',
        slots: [
          { id: 'k1', expected: 'Bộ ròng rọc', options: ['Bộ ròng rọc', 'Bộ vòng đai', 'Kẹp ê tô'] },
          { id: 'k2', expected: '1:2', options: ['1:2', '1:100', '10:1'] },
          { id: 'k3', expected: 'Giá chữ U', options: ['Giá chữ U', 'Vòng đệm', 'Đai ốc'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Bước 3 & 4: Hình biểu diễn và Kích thước',
        template: 'Gồm Hình chiếu đứng và {k4}. Kích thước chung (Cao × Dài × Rộng) là 100 × 75 × 40 mm; đường kính ngoài bánh ròng rọc là {k5}.',
        slots: [
          { id: 'k4', expected: 'Hình chiếu cạnh', options: ['Hình chiếu cạnh', 'Mặt bằng', 'Mặt cắt phòng'] },
          { id: 'k5', expected: 'Ø75 mm', options: ['Ø75 mm', 'Ø10 mm', 'Ø140 mm'] }
        ]
      },
      {
        pointNum: 3,
        title: 'Bước 5 & 6: Phân tích lắp ghép, Trình tự tháo và Công dụng',
        template: 'Bánh ròng rọc (1) lồng vào {k6} và tựa hai đầu lên Giá chữ U (4); Móc treo (3) gắn đỉnh giá. Trình tự tháo: Tháo trục (2) và bánh ròng rọc (1) trước, rồi tháo móc treo (3) khỏi giá (4). Công dụng: {k7}.',
        slots: [
          { id: 'k6', expected: 'Trục (2)', options: ['Trục (2)', 'Móc treo (3)', 'Đai ốc (4)'] },
          { id: 'k7', expected: 'kéo, nâng vật nặng và đổi hướng lực kéo', options: ['kéo, nâng vật nặng và đổi hướng lực kéo', 'kẹp chặt ống thép cố định vào tường', 'cắt kim loại tấm mỏng'] }
        ]
      }
    ],
    fullSolution: '• <strong>1. Khung tên:</strong> Bộ ròng rọc; Tỉ lệ 1:2.<br>• <strong>2. Bảng kê:</strong> (1) Bánh ròng rọc: 1, Chất dẻo; (2) Trục: 1, Thép; (3) Móc treo: 1, Thép; (4) Giá chữ U: 1, Thép.<br>• <strong>3. Hình biểu diễn:</strong> Hình chiếu đứng (có cắt cục bộ) và Hình chiếu cạnh.<br>• <strong>4. Kích thước:</strong> Chung: 100×75×40 mm; bánh ròng rọc Ø75 mm (đáy rãnh Ø60 mm).<br>• <strong>5. Phân tích chi tiết:</strong> Móc treo (3) gắn đỉnh giá chữ U (4); Bánh ròng rọc (1) xoay trên trục (2) đặt xuyên qua hai thành giá (4).<br>• <strong>6. Tổng hợp:</strong> Tháo cụm (2)-(1) ra khỏi giá (4), rồi tháo (3) khỏi (4) (lắp ngược lại). Công dụng: Dùng để nâng vật nặng lên cao và thay đổi hướng lực kéo.'
  },
  {
    id: 'tech_ck1_exam_essay3',
    exKey: 'tech_exam_essay',
    exTitle: 'Phần 3 • Tự luận (3 câu mới)',
    type: 'keypoint_checklist',
    questionText: 'Câu 3 (Tự luận - Vận dụng Vật liệu cơ khí). Em hãy chọn vật liệu phù hợp để chế tạo 2 bộ phận chính của một chiếc chảo rán gia đình (thân chảo và tay cầm), giải thích lí do dựa vào tính chất cơ bản của vật liệu cơ khí?',
    totalPoints: 3,
    keypoints: [
      {
        pointNum: 1,
        title: 'Ý 1: Lựa chọn và giải thích vật liệu cho Thân chảo',
        template: 'Thân chảo thường chế tạo bằng {k1} (hoặc thép không gỉ / gang) vì có tính {k2}, dễ gia công dát mỏng và an toàn khi tiếp xúc thực phẩm.',
        slots: [
          { id: 'k1', expected: 'hợp kim nhôm', options: ['hợp kim nhôm', 'cao su tự nhiên', 'chất dẻo nhiệt'] },
          { id: 'k2', expected: 'dẫn nhiệt tốt, bền, ít bị ăn mòn', options: ['dẫn nhiệt tốt, bền, ít bị ăn mòn', 'cách nhiệt hoàn toàn', 'mềm dẻo khi hơ lửa'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Ý 2: Lựa chọn và giải thích vật liệu cho Tay cầm chảo',
        template: 'Tay cầm thường chế tạo bằng {k3} vì đây là vật liệu phi kim loại {k4}, giúp người nấu không bị bỏng khi cầm nắm.',
        slots: [
          { id: 'k3', expected: 'chất dẻo nhiệt rắn', options: ['chất dẻo nhiệt rắn', 'đồng nguyên chất', 'thép các bon thường'] },
          { id: 'k4', expected: 'cách nhiệt tốt và chịu được nhiệt độ cao không nóng chảy', options: ['cách nhiệt tốt và chịu được nhiệt độ cao không nóng chảy', 'dẫn nhiệt rất nhanh', 'có độ giòn dễ vỡ vụn'] }
        ]
      },
      {
        pointNum: 3,
        title: 'Ý 3: Liên hệ 2 tính chất quan trọng trong gia công cơ khí',
        template: 'Để chế tạo được sản phẩm hoàn chỉnh như trên, kĩ sư cơ khí phải quan tâm đặc biệt tới tính chất cơ học (chịu lực, độ cứng/bền) và {k5} (tính đúc, rèn, dập, cắt gọt tạo hình).',
        slots: [
          { id: 'k5', expected: 'tính chất công nghệ', options: ['tính chất công nghệ', 'tính chất từ tính', 'tính hòa tan'] }
        ]
      }
    ],
    fullSolution: '• <strong>1. Thân chảo:</strong> Chọn <strong>hợp kim nhôm</strong> (hoặc thép không gỉ/inox, gang) vì có tính chất vật lí dẫn nhiệt rất tốt (giúp thức ăn nhanh chín), nhẹ, bền cơ học, ít bị oxi hóa và dễ dập tạo hình.<br>• <strong>2. Tay cầm chảo:</strong> Chọn <strong>chất dẻo nhiệt rắn</strong> vì đây là vật liệu phi kim cách nhiệt tốt, chịu được nhiệt độ cao mà không bị biến dạng chảy mềm, nhẹ và an toàn cho tay người dùng.<br>• <strong>3. Cơ sở kĩ thuật:</strong> Khi thiết kế chế tạo cơ khí, cần đặc biệt chú ý đến <strong>tính chất cơ học</strong> (đảm bảo bền chắc khi sử dụng) và <strong>tính chất công nghệ</strong> (tính dập, đúc, hàn, gia công cắt gọt).'
  }
];
