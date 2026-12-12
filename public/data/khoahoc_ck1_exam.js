// =========================================================================
// DATA: ĐỀ THI THỬ CUỐI KÌ 1 - KHOA HỌC TỰ NHIÊN 8 (27 CÂU = 24 TRẮC NGHIỆM + 3 TỰ LUẬN)
// Câu hỏi mới hoàn toàn nhưng bao phủ đúng chủ đề & phạm vi kiến thức Đề cương PDF:
// Phần A (Bài 13–19) • Phần B (Bài 2, 3, 4, 5) • Phần C (Bài 31, 33, 34)
// =========================================================================

window.SCIENCE_CK1_EXAM_DATABASE = [
  // =======================================================================
  // PHẦN A - VẬT LÍ (8 CÂU TRẮC NGHIỆM)
  // =======================================================================
  {
    id: 'sci_exam_a1',
    exKey: 'exam_phy',
    exTitle: 'Phần A • Vật Lí (8 câu TN)',
    questionText: 'Phần A - Câu 1. Đặt một bao gạo nặng 45 kg nằm yên trên mặt sàn nằm ngang có diện tích tiếp xúc là 0,3 m². Áp suất do bao gạo tác dụng lên mặt sàn bằng bao nhiêu?',
    options: [
      { text: '1 500 Pa.', isCorrect: true },
      { text: '150 Pa.', isCorrect: false },
      { text: '135 Pa.', isCorrect: false },
      { text: '4 500 Pa.', isCorrect: false }
    ],
    explanation: 'Trọng lượng bao gạo chính là áp lực lên mặt sàn: F = P = 10 × 45 = 450 N. Áp suất p = F / S = 450 / 0,3 = <strong>1 500 Pa</strong>.'
  },
  {
    id: 'sci_exam_a2',
    exKey: 'exam_phy',
    exTitle: 'Phần A • Vật Lí (8 câu TN)',
    questionText: 'Phần A - Câu 2. Một xe tải chở hàng nặng đi qua đoạn đường đất mềm dễ bị lún. Biện pháp nào sau đây giúp giảm áp suất của xe lên mặt đường?',
    options: [
      { text: 'Tăng số lượng bánh xe (hoặc dùng lốp bản rộng hơn) và giảm bớt hàng hóa.', isCorrect: true },
      { text: 'Bơm lốp thật căng để giảm diện tích tiếp xúc với mặt đất.', isCorrect: false },
      { text: 'Tháo bớt bánh xe phụ ở phía sau xe.', isCorrect: false },
      { text: 'Chất thêm hàng hóa nặng lên thùng xe nhưng giữ nguyên số bánh xe.', isCorrect: false }
    ],
    explanation: 'Để giảm áp suất p = F / S, cần tăng diện tích tiếp xúc S (tăng số bánh xe, mở rộng bề mặt tiếp xúc) hoặc giảm áp lực F (giảm bớt tải trọng).'
  },
  {
    id: 'sci_exam_a3',
    exKey: 'exam_phy',
    exTitle: 'Phần A • Vật Lí (8 câu TN)',
    questionText: 'Phần A - Câu 3. Một bình hình trụ chứa nước có chiều cao cột nước là 80 cm. Biết trọng lượng riêng của nước là 10 000 N/m³. Áp suất của nước tác dụng lên một điểm cách đáy bình 20 cm là bao nhiêu?',
    options: [
      { text: '6 000 Pa.', isCorrect: true },
      { text: '2 000 Pa.', isCorrect: false },
      { text: '8 000 Pa.', isCorrect: false },
      { text: '600 000 Pa.', isCorrect: false }
    ],
    explanation: 'Độ sâu của điểm đó tính từ mặt thoáng chất lỏng là h = 80 cm − 20 cm = 60 cm = 0,6 m. Áp suất chất lỏng p = d × h = 10 000 × 0,6 = <strong>6 000 Pa</strong>.'
  },
  {
    id: 'sci_exam_a4',
    exKey: 'exam_phy',
    exTitle: 'Phần A • Vật Lí (8 câu TN)',
    questionText: 'Phần A - Câu 4. Khi cắm ống hút vào cốc nước và dùng miệng hút không khí bên trong ống hút, nước dâng lên theo ống vào miệng ta là do',
    options: [
      { text: 'áp suất không khí trong ống hút giảm, nhỏ hơn áp suất khí quyển bên ngoài đẩy nước lên.', isCorrect: true },
      { text: 'trọng lực tác dụng lên nước biến mất hoàn toàn bên trong ống nhỏ.', isCorrect: false },
      { text: 'lực hút trực tiếp của miệng kéo riêng nước lên mà không liên quan khí quyển.', isCorrect: false },
      { text: 'trọng lượng riêng của nước giảm mạnh khi chạm vào ống nhựa.', isCorrect: false }
    ],
    explanation: 'Khi hút bớt không khí trong ống, áp suất trong ống giảm xuống nhỏ hơn áp suất khí quyển ép lên mặt thoáng cốc nước bên ngoài, đẩy cột nước dâng lên trong ống hút.'
  },
  {
    id: 'sci_exam_a5',
    exKey: 'exam_phy',
    exTitle: 'Phần A • Vật Lí (8 câu TN)',
    questionText: 'Phần A - Câu 5. Một khối sắt có thể tích V = 500 cm³ được nhúng ngập hoàn toàn trong dầu hỏa có trọng lượng riêng d = 8 000 N/m³. Độ lớn lực đẩy Archimedes tác dụng lên khối sắt là',
    options: [
      { text: '4 N.', isCorrect: true },
      { text: '40 N.', isCorrect: false },
      { text: '0,4 N.', isCorrect: false },
      { text: '4 000 N.', isCorrect: false }
    ],
    explanation: 'Đổi V = 500 cm³ = 0,0005 m³. Lực đẩy Archimedes F_A = d × V = 8 000 × 0,0005 = <strong>4 N</strong>.'
  },
  {
    id: 'sci_exam_a6',
    exKey: 'exam_phy',
    exTitle: 'Phần A • Vật Lí (8 câu TN)',
    questionText: 'Phần A - Câu 6. Thả một quả cầu đặc bằng nhựa có trọng lượng riêng 9 000 N/m³ vào trong chậu nước (d_nước = 10 000 N/m³) rồi buông tay. Quả cầu sẽ',
    options: [
      { text: 'nổi lên mặt thoáng vì trọng lượng riêng của quả cầu nhỏ hơn của nước.', isCorrect: true },
      { text: 'chìm xuống đáy chậu vì lực đẩy Archimedes nhỏ hơn trọng lượng quả cầu.', isCorrect: false },
      { text: 'lơ lửng hoàn toàn ở giữa lòng chất lỏng.', isCorrect: false },
      { text: 'chìm xuống đáy rồi tự đứng yên dưới đáy.', isCorrect: false }
    ],
    explanation: 'Khi nhúng chìm hoàn toàn trong nước, vì d_vật (9 000 N/m³) < d_nước (10 000 N/m³) tức là P < F_A nên quả cầu sẽ nổi lên mặt thoáng.'
  },
  {
    id: 'sci_exam_a7',
    exKey: 'exam_phy',
    exTitle: 'Phần A • Vật Lí (8 câu TN)',
    questionText: 'Phần A - Câu 7. Để làm tăng tác dụng làm quay của lực lên một thanh chắn quay quanh trục cố định, ta nên thực hiện cách nào sau đây?',
    options: [
      { text: 'Tăng độ lớn lực tác dụng và đặt lực xa trục quay hơn theo phương vuông góc với thanh.', isCorrect: true },
      { text: 'Đặt lực thật sát trục quay và đẩy dọc theo chiều dài thanh.', isCorrect: false },
      { text: 'Giảm độ lớn lực tác dụng và giảm khoảng cách đến trục quay.', isCorrect: false },
      { text: 'Tác dụng lực có giá đi qua đúng tâm trục quay.', isCorrect: false }
    ],
    explanation: 'Moment lực (tác dụng làm quay) tăng khi độ lớn của lực tăng và khoảng cách từ trục quay đến giá của lực tăng.'
  },
  {
    id: 'sci_exam_a8',
    exKey: 'exam_phy',
    exTitle: 'Phần A • Vật Lí (8 câu TN)',
    questionText: 'Phần A - Câu 8. Nhóm dụng cụ nào sau đây hoạt động theo nguyên tắc đòn bẩy <strong>không</strong> cho lợi về lực (cánh tay đòn lực tác dụng nhỏ hơn cánh tay đòn của vật)?',
    options: [
      { text: 'Đôi đũa gắp thức ăn, cái nhíp, cần câu cá.', isCorrect: true },
      { text: 'Kẹp tách vỏ hạt, xe cút kít, kìm mở nút chai.', isCorrect: false },
      { text: 'Bập bênh, xà beng bẩy vật nặng đặt gần điểm tựa.', isCorrect: false },
      { text: 'Cờ lê vặn bu lông, tay nắm cửa, kìm cộng lực.', isCorrect: false }
    ],
    explanation: 'Ở đôi đũa, cái nhíp hay cần câu cá, điểm đặt lực của tay nằm ở giữa điểm tựa và đầu giữ vật → không cho lợi về lực nhưng giúp thao tác nhanh, gọn và gắp chính xác.'
  },

  // =======================================================================
  // PHẦN B - HÓA HỌC (8 CÂU TRẮC NGHIỆM)
  // =======================================================================
  {
    id: 'sci_exam_b1',
    exKey: 'exam_chem',
    exTitle: 'Phần B • Hóa Học (8 câu TN)',
    questionText: 'Phần B - Câu 1. Trong phòng thí nghiệm, khi thu riêng hai chất khí là khí hydrogen (H₂) và khí carbon dioxide (CO₂) bằng phương pháp đẩy không khí, cách đặt bình thu đúng là',
    options: [
      { text: 'thu H₂ đặt úp ngược bình; thu CO₂ đặt ngửa miệng bình lên trên.', isCorrect: true },
      { text: 'cả hai khí đều đặt ngửa miệng bình hướng lên trên.', isCorrect: false },
      { text: 'thu H₂ đặt ngửa miệng bình; thu CO₂ đặt úp ngược bình.', isCorrect: false },
      { text: 'cả hai khí đều đặt úp ngược miệng bình xuống dưới.', isCorrect: false }
    ],
    explanation: 'Khí H₂ (M = 2 < 29) nhẹ hơn không khí nên bay lên trên → phải đặt úp bình. Khí CO₂ (M = 44 > 29) nặng hơn không khí nên chìm xuống đáy → phải đặt ngửa bình.'
  },
  {
    id: 'sci_exam_b2',
    exKey: 'exam_chem',
    exTitle: 'Phần B • Hóa Học (8 câu TN)',
    questionText: 'Phần B - Câu 2. Khí sulfur dioxide (SO₂) nặng hay nhẹ hơn không khí (M_kk ≈ 29) bao nhiêu lần? (Cho S = 32, O = 16)',
    options: [
      { text: 'Nặng hơn không khí khoảng 2,21 lần.', isCorrect: true },
      { text: 'Nhẹ hơn không khí khoảng 2,21 lần.', isCorrect: false },
      { text: 'Nặng hơn không khí đúng 2,0 lần.', isCorrect: false },
      { text: 'Nhẹ hơn không khí khoảng 0,45 lần.', isCorrect: false }
    ],
    explanation: 'M_SO₂ = 32 + 2 × 16 = 64 g/mol. Tỉ khối d_(SO₂/kk) = 64 / 29 ≈ <strong>2,21</strong> → khí SO₂ nặng hơn không khí khoảng 2,21 lần.'
  },
  {
    id: 'sci_exam_b3',
    exKey: 'exam_chem',
    exTitle: 'Phần B • Hóa Học (8 câu TN)',
    questionText: 'Phần B - Câu 3. Ở điều kiện chuẩn (25°C, 1 bar), 0,4 mol khí nitrogen (N₂) chiếm thể tích là bao nhiêu lít?',
    options: [
      { text: '9,916 lít.', isCorrect: true },
      { text: '8,960 lít.', isCorrect: false },
      { text: '6,1975 lít.', isCorrect: false },
      { text: '12,395 lít.', isCorrect: false }
    ],
    explanation: 'Áp dụng công thức V = n × 24,79 = 0,4 × 24,79 = <strong>9,916 lít</strong>.'
  },
  {
    id: 'sci_exam_b4',
    exKey: 'exam_chem',
    exTitle: 'Phần B • Hóa Học (8 câu TN)',
    questionText: 'Phần B - Câu 4. Ở 20°C, hòa tan tối đa 40 gam muối KNO₃ vào 125 gam nước thì thu được dung dịch bão hòa. Độ tan của KNO₃ ở 20°C là bao nhiêu?',
    options: [
      { text: '32 gam / 100 gam nước.', isCorrect: true },
      { text: '24,2 gam / 100 gam nước.', isCorrect: false },
      { text: '40 gam / 100 gam nước.', isCorrect: false },
      { text: '50 gam / 100 gam nước.', isCorrect: false }
    ],
    explanation: 'Độ tan S = (m_ct / m_nước) × 100 = (40 / 125) × 100 = <strong>32 gam / 100 gam nước</strong>.'
  },
  {
    id: 'sci_exam_b5',
    exKey: 'exam_chem',
    exTitle: 'Phần B • Hóa Học (8 câu TN)',
    questionText: 'Phần B - Câu 5. Hòa tan hoàn toàn 25 gam muối ăn (NaCl) vào nước thu được 250 gam dung dịch nước muối. Nồng độ phần trăm (C%) của dung dịch thu được là',
    options: [
      { text: '10%.', isCorrect: true },
      { text: '12,5%.', isCorrect: false },
      { text: '9,09%.', isCorrect: false },
      { text: '25%.', isCorrect: false }
    ],
    explanation: 'Nồng độ phần trăm C% = (m_ct / m_dd) × 100% = (25 / 250) × 100% = <strong>10%</strong>.'
  },
  {
    id: 'sci_exam_b6',
    exKey: 'exam_chem',
    exTitle: 'Phần B • Hóa Học (8 câu TN)',
    questionText: 'Phần B - Câu 6. Cần lấy bao nhiêu gam muối CuSO₄ để pha chế được 500 mL dung dịch CuSO₄ nồng độ 0,2 M? (Cho Cu = 64, S = 32, O = 16)',
    options: [
      { text: '16 gam.', isCorrect: true },
      { text: '32 gam.', isCorrect: false },
      { text: '8 gam.', isCorrect: false },
      { text: '1,6 gam.', isCorrect: false }
    ],
    explanation: 'Đổi V = 500 mL = 0,5 lít. Số mol n = 0,2 × 0,5 = 0,1 mol. Khối lượng mol M_CuSO₄ = 64 + 32 + 4 × 16 = 160 g/mol ⇒ m = 0,1 × 160 = <strong>16 gam</strong>.'
  },
  {
    id: 'sci_exam_b7',
    exKey: 'exam_chem',
    exTitle: 'Phần B • Hóa Học (8 câu TN)',
    questionText: 'Phần B - Câu 7. Nung nóng hoàn toàn 10 gam đá vôi (CaCO₃), sau phản ứng thu được 5,6 gam vôi sống (CaO) và khí carbon dioxide (CO₂) bay ra. Khối lượng khí CO₂ thu được là',
    options: [
      { text: '4,4 gam.', isCorrect: true },
      { text: '5,6 gam.', isCorrect: false },
      { text: '15,6 gam.', isCorrect: false },
      { text: '2,2 gam.', isCorrect: false }
    ],
    explanation: 'Áp dụng định luật bảo toàn khối lượng: m_CaCO₃ = m_CaO + m_CO₂ ⇒ m_CO₂ = 10 − 5,6 = <strong>4,4 gam</strong>.'
  },
  {
    id: 'sci_exam_b8',
    exKey: 'exam_chem',
    exTitle: 'Phần B • Hóa Học (8 câu TN)',
    questionText: 'Phần B - Câu 8. Pha loãng 150 gam dung dịch đường 12% bằng cách thêm 50 gam nước cất vào và khuấy đều. Nồng độ phần trăm của dung dịch thu được là',
    options: [
      { text: '9%.', isCorrect: true },
      { text: '12%.', isCorrect: false },
      { text: '6%.', isCorrect: false },
      { text: '10,5%.', isCorrect: false }
    ],
    explanation: 'Khối lượng đường ban đầu không đổi: m_đường = 150 × 12% = 18 gam. Khối lượng dung dịch mới = 150 + 50 = 200 gam ⇒ C% = (18 / 200) × 100% = <strong>9%</strong>.'
  },

  // =======================================================================
  // PHẦN C - SINH HỌC (8 CÂU TRẮC NGHIỆM)
  // =======================================================================
  {
    id: 'sci_exam_c1',
    exKey: 'exam_bio',
    exTitle: 'Phần C • Sinh Học (8 câu TN)',
    questionText: 'Phần C - Câu 1. Ở người, xương vừa có độ bền chắc chịu lực tốt vừa có tính mềm dẻo đàn hồi nhờ sự kết hợp của hai thành phần nào?',
    options: [
      { text: 'Chất vô cơ (muối calcium, phosphorus) tạo độ cứng và chất hữu cơ tạo độ mềm dẻo.', isCorrect: true },
      { text: 'Xương chỉ được cấu tạo hoàn toàn từ chất vô cơ rắn chắc.', isCorrect: false },
      { text: 'Xương chỉ gồm nước và tinh bột dự trữ.', isCorrect: false },
      { text: 'Các sợi cơ vân bám chặt xung quanh tủy xương.', isCorrect: false }
    ],
    explanation: 'Trong xương người, thành phần vô cơ (muối khoáng calcium, phosphorus) giúp xương cứng chắc còn thành phần hữu cơ (cốt giao/protein) giúp xương mềm dẻo, đàn hồi.'
  },
  {
    id: 'sci_exam_c2',
    exKey: 'exam_bio',
    exTitle: 'Phần C • Sinh Học (8 câu TN)',
    questionText: 'Phần C - Câu 2. Biện pháp nào sau đây giúp phòng tránh hiệu quả tật cong vẹo cột sống ở lứa tuổi học sinh?',
    options: [
      { text: 'Ngồi học đúng tư thế, đeo ba lô cân đối hai vai và luyện tập thể dục đều đặn.', isCorrect: true },
      { text: 'Mang cặp sách nặng lệch hẳn sang một bên vai.', isCorrect: false },
      { text: 'Ngồi cúi gập sát mặt vào bàn học trong nhiều giờ liên tiếp.', isCorrect: false },
      { text: 'Hạn chế tối đa việc vận động và ăn kiêng thiếu calcium.', isCorrect: false }
    ],
    explanation: 'Giữ tư thế ngồi học, đứng đi ngay ngắn, mang vác cân đối hai vai và vận động hợp lí giúp cột sống phát triển thẳng và khỏe mạnh.'
  },
  {
    id: 'sci_exam_c3',
    exKey: 'exam_bio',
    exTitle: 'Phần C • Sinh Học (8 câu TN)',
    questionText: 'Phần C - Câu 3. Thành phần nào của máu giữ chức năng chủ yếu là vận chuyển khí oxygen (O₂) từ phổi đến các tế bào?',
    options: [
      { text: 'Hồng cầu (nhờ chứa huyết sắc tố hemoglobin).', isCorrect: true },
      { text: 'Tiểu cầu.', isCorrect: false },
      { text: 'Bạch cầu.', isCorrect: false },
      { text: 'Muối khoáng hòa tan trong huyết tương.', isCorrect: false }
    ],
    explanation: 'Hồng cầu chứa sắc tố hemoglobin (huyết sắc tố) có khả năng liên kết lỏng lẻo với khí O₂ ở phổi để vận chuyển tới cung cấp cho các tế bào.'
  },
  {
    id: 'sci_exam_c4',
    exKey: 'exam_bio',
    exTitle: 'Phần C • Sinh Học (8 câu TN)',
    questionText: 'Phần C - Câu 4. Khi cơ thể bị trầy xước ngoài da làm chảy máu ít và có vi khuẩn xâm nhập, thành phần nào của máu trực tiếp tiêu diệt vi khuẩn và thành phần nào tham gia làm đông máu?',
    options: [
      { text: 'Bạch cầu tiêu diệt vi khuẩn; tiểu cầu tham gia cơ chế đông máu.', isCorrect: true },
      { text: 'Hồng cầu tiêu diệt vi khuẩn; huyết tương làm đông máu.', isCorrect: false },
      { text: 'Tiểu cầu tiêu diệt vi khuẩn; hồng cầu làm đông máu.', isCorrect: false },
      { text: 'Huyết tương tiêu diệt vi khuẩn; hồng cầu làm đông máu.', isCorrect: false }
    ],
    explanation: 'Bạch cầu là lực lượng bảo vệ cơ thể (thực bào, tiết kháng thể tiêu diệt mầm bệnh), còn tiểu cầu giải phóng chất khởi phát quá trình tạo búi tơ huyết làm đông máu, bịt kín vết thương.'
  },
  {
    id: 'sci_exam_c5',
    exKey: 'exam_bio',
    exTitle: 'Phần C • Sinh Học (8 câu TN)',
    questionText: 'Phần C - Câu 5. Một bệnh nhân có nhóm máu B bị mất máu cần truyền gấp. Nếu ngân hàng máu tạm thời hết nhóm máu B và chỉ còn nhóm máu O, A, AB thì bác sĩ có thể truyền lượng ít (≤ 250 mL) nhóm máu nào cho bệnh nhân?',
    options: [
      { text: 'Nhóm máu O.', isCorrect: true },
      { text: 'Nhóm máu A.', isCorrect: false },
      { text: 'Nhóm máu AB.', isCorrect: false },
      { text: 'Cả nhóm máu A và AB đều truyền được.', isCorrect: false }
    ],
    explanation: 'Hồng cầu nhóm máu O không chứa kháng nguyên A và B trên bề mặt nên không bị kháng thể của người nhận nhóm B gây ngưng kết khi truyền với thể tích nhỏ.'
  },
  {
    id: 'sci_exam_c6',
    exKey: 'exam_bio',
    exTitle: 'Phần C • Sinh Học (8 câu TN)',
    questionText: 'Phần C - Câu 6. Trong hệ mạch máu của người, loại mạch nào có thành rất mỏng (chỉ một lớp tế bào biểu bì) là nơi diễn ra trực tiếp sự trao đổi chất và khí giữa máu với tế bào?',
    options: [
      { text: 'Mao mạch.', isCorrect: true },
      { text: 'Động mạch chủ.', isCorrect: false },
      { text: 'Tĩnh mạch chủ.', isCorrect: false },
      { text: 'Buồng tâm thất trái.', isCorrect: false }
    ],
    explanation: 'Mao mạch có kích thước nhỏ, phân nhánh dày đặc đến từng tế bào và thành chỉ dày một lớp tế bào giúp chất dinh dưỡng, O₂, CO₂ và chất thải dễ dàng thấm qua.'
  },
  {
    id: 'sci_exam_c7',
    exKey: 'exam_bio',
    exTitle: 'Phần C • Sinh Học (8 câu TN)',
    questionText: 'Phần C - Câu 7. Trong hệ hô hấp ở người, quá trình trao đổi khí giữa không khí và máu diễn ra trực tiếp tại bộ phận nào?',
    options: [
      { text: 'Các phế nang trong phổi.', isCorrect: true },
      { text: 'Thanh quản.', isCorrect: false },
      { text: 'Khoang mũi.', isCorrect: false },
      { text: 'Khí quản.', isCorrect: false }
    ],
    explanation: 'Phế nang có bề mặt ẩm ướt và mạng mao mạch máu bao quanh dày đặc, là nơi diễn ra sự khuếch tán O₂ vào máu và CO₂ từ máu ra phế nang.'
  },
  {
    id: 'sci_exam_c8',
    exKey: 'exam_bio',
    exTitle: 'Phần C • Sinh Học (8 câu TN)',
    questionText: 'Phần C - Câu 8. Khí độc nào có trong khói thuốc lá và khí thải động cơ có ái lực liên kết rất mạnh với hemoglobin, làm hồng cầu mất khả năng vận chuyển oxygen?',
    options: [
      { text: 'Khí CO (carbon monoxide).', isCorrect: true },
      { text: 'Khí O₂ (oxygen).', isCorrect: false },
      { text: 'Khí N₂ (nitrogen).', isCorrect: false },
      { text: 'Hơi nước (H₂O).', isCorrect: false }
    ],
    explanation: 'Khí CO gắn kết rất chặt với hemoglobin trong hồng cầu tạo hợp chất bền vững, chiếm chỗ của O₂ khiến các tế bào trong cơ thể bị thiếu oxygen trầm trọng.'
  },

  // =======================================================================
  // PHẦN TỰ LUẬN ĐỀ THI THỬ (3 CÂU: LÝ - HÓA - SINH)
  // =======================================================================
  {
    id: 'sci_exam_essay1',
    exKey: 'exam_essay',
    exTitle: 'Phần Tự luận • Vật Lí (Bài 13–19)',
    type: 'keypoint_checklist',
    questionText: 'Tự luận - Câu 1 (Vật lí). Một khối đồng đặc hình hộp chữ nhật có thể tích V = 250 cm³, khối lượng riêng của đồng là D = 8 900 kg/m³.<br>a) Tính trọng lượng riêng của đồng và trọng lượng của khối đồng ngoài không khí.<br>b) Nhúng ngập hoàn toàn khối đồng vào nước (d_nước = 10 000 N/m³). Tính lực đẩy Archimedes và số chỉ của lực kế khi treo khối đồng ngập hoàn toàn trong nước. Nếu tháo lực kế thả tự do vào nước, khối đồng nổi hay chìm?',
    totalPoints: 2,
    keypoints: [
      {
        pointNum: 1,
        title: 'Ý a: Trọng lượng riêng và trọng lượng của khối đồng',
        template: 'd_đồng = 10 × D = {k1} N/m³. Đổi V = 250 cm³ = 0,00025 m³ => Trọng lượng P = d × V = {k2} N.',
        slots: [
          { id: 'k1', expected: '89 000', options: ['89 000', '8 900', '890'] },
          { id: 'k2', expected: '22,25', options: ['22,25', '2,225', '25'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Ý b: Lực đẩy Archimedes, số chỉ lực kế & nổi/chìm',
        template: 'F_A = 10 000 × 0,00025 = {k3} N. Số chỉ lực kế F = P − F_A = {k4} N. Khi thả tự do, vì P > F_A nên khối đồng sẽ {k5}.',
        slots: [
          { id: 'k3', expected: '2,5', options: ['2,5', '25', '0,25'] },
          { id: 'k4', expected: '19,75', options: ['19,75', '24,75', '20,25'] },
          { id: 'k5', expected: 'chìm xuống đáy', options: ['chìm xuống đáy', 'nổi lên mặt thoáng', 'lơ lửng'] }
        ]
      }
    ],
    fullSolution: '• <strong>a) Trọng lượng riêng & trọng lượng khối đồng:</strong><br>  - Trọng lượng riêng của đồng: <code>d_đồng = 10 × D = 10 × 8 900 = 89 000 N/m³</code>.<br>  - Đổi <code>V = 250 cm³ = 0,00025 m³</code>.<br>  - Trọng lượng của khối đồng: <code>P = d_đồng × V = 89 000 × 0,00025 = 22,25 N</code>.<br>• <strong>b) Trong nước:</strong><br>  - Lực đẩy Archimedes: <code>F_A = d_nước × V = 10 000 × 0,00025 = 2,5 N</code>.<br>  - Số chỉ lực kế khi nhúng ngập: <code>F = P − F_A = 22,25 − 2,5 = 19,75 N</code>.<br>  - Vì <code>P (22,25 N) &gt; F_A (2,5 N)</code> (hoặc <code>d_đồng &gt; d_nước</code>) nên nếu thả tự do, khối đồng sẽ <strong>chìm xuống đáy</strong>.'
  },
  {
    id: 'sci_exam_essay2',
    exKey: 'exam_essay',
    exTitle: 'Phần Tự luận • Hóa Học (Bài 2–5)',
    type: 'keypoint_checklist',
    questionText: 'Tự luận - Câu 2 (Hóa học).<br>a) Khí Y có công thức hóa học dạng RO₂ (khí gây mưa acid khi thải nhiều vào không khí). Biết tỉ khối của Y so với khí hydrogen (H₂) là 32. Hãy xác định tên và công thức hóa học của khí Y.<br>b) Đốt cháy hoàn toàn 4,8 gam bột magnesium (Mg) trong khí oxygen (O₂) thu được 8,0 gam magnesium oxide (MgO). Viết biểu thức định luật bảo toàn khối lượng, tính khối lượng và thể tích khí oxygen (ở đkc: 1 mol = 24,79 lít) đã tham gia phản ứng. (Cho Mg = 24, O = 16, S = 32)',
    totalPoints: 2,
    keypoints: [
      {
        pointNum: 1,
        title: 'Ý a: Xác định khí Y',
        template: 'M_Y = 32 × 2 = {k1} g/mol => M_R + 32 = 64 => M_R = 32 (Sulfur S). Vậy Y là {k2}.',
        slots: [
          { id: 'k1', expected: '64', options: ['64', '44', '32'] },
          { id: 'k2', expected: 'sulfur dioxide (SO₂)', options: ['sulfur dioxide (SO₂)', 'carbon dioxide (CO₂)', 'nitrogen dioxide (NO₂)'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Ý b: Bảo toàn khối lượng, tính khối lượng và thể tích khí O₂',
        template: 'm_Mg + m_O₂ = m_MgO => m_O₂ = 8,0 − 4,8 = {k3} g. Số mol n_O₂ = 3,2 / 32 = 0,1 mol => V_O₂ (đkc) = {k4} lít.',
        slots: [
          { id: 'k3', expected: '3,2', options: ['3,2', '1,6', '12,8'] },
          { id: 'k4', expected: '2,479', options: ['2,479', '4,958', '24,79'] }
        ]
      }
    ],
    fullSolution: '• <strong>a) Xác định khí Y:</strong><br>  - <code>M_Y = d_(Y/H₂) × 2 = 32 × 2 = 64 g/mol</code>.<br>  - Với công thức <code>RO₂</code>: <code>M_R + 2 × 16 = 64 ⇒ M_R = 32</code> (nguyên tố Sulfur <code>S</code>).<br>  - Khí Y là <strong>sulfur dioxide</strong>, công thức hóa học: <strong>SO₂</strong>.<br>• <strong>b) Tính lượng O₂ tham gia phản ứng:</strong><br>  - Biểu thức ĐLBTKL: <code>m_Mg + m_O₂ = m_MgO</code>.<br>  - Khối lượng oxygen phản ứng: <code>m_O₂ = 8,0 − 4,8 = 3,2 gam</code>.<br>  - Số mol oxygen: <code>n_O₂ = 3,2 / 32 = 0,1 mol</code>.<br>  - Thể tích khí O₂ ở đkc: <code>V_O₂ = 0,1 × 24,79 = 2,479 lít</code>.'
  },
  {
    id: 'sci_exam_essay3',
    exKey: 'exam_essay',
    exTitle: 'Phần Tự luận • Sinh Học (Bài 31, 33, 34)',
    type: 'keypoint_checklist',
    questionText: 'Tự luận - Câu 3 (Sinh học).<br>a) Một người có nhóm máu AB cần truyền máu thì có thể nhận được những nhóm máu nào? Còn người có nhóm máu O có thể truyền cho những nhóm máu nào? Giải thích ngắn gọn.<br>b) Trình bày cơ chế trao đổi khí ở phổi và ở tế bào; nêu 3 việc làm cụ thể hằng ngày giúp bảo vệ hệ hô hấp khỏe mạnh.',
    totalPoints: 2,
    keypoints: [
      {
        pointNum: 1,
        title: 'Ý a: Quan hệ cho – nhận của nhóm máu AB và nhóm máu O',
        template: 'Người nhóm máu AB không có kháng thể α, β trong huyết tương nên nhận được {k1}; người nhóm máu O không có kháng nguyên A, B trên hồng cầu nên có thể truyền cho {k2}.',
        slots: [
          { id: 'k1', expected: 'cả 4 nhóm máu O, A, B, AB', options: ['cả 4 nhóm máu O, A, B, AB', 'duy nhất nhóm máu O', 'chỉ nhóm máu A và B'] },
          { id: 'k2', expected: 'cả 4 nhóm máu O, A, B, AB', options: ['cả 4 nhóm máu O, A, B, AB', 'duy nhất nhóm máu O', 'chỉ nhóm máu AB'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Ý b: Cơ chế trao đổi khí & giữ hệ hô hấp khỏe mạnh',
        template: 'Trao đổi khí ở phổi và tế bào thực hiện theo cơ chế {k3} từ nơi nồng độ cao sang nơi nồng độ thấp: ở phổi O₂ vào máu và CO₂ ra phế nang; ở tế bào {k4}.',
        slots: [
          { id: 'k3', expected: 'khuếch tán', options: ['khuếch tán', 'thẩm thấu nước', 'tiêu hóa cơ học'] },
          { id: 'k4', expected: 'O₂ từ máu vào tế bào và CO₂ từ tế bào vào máu', options: ['O₂ từ máu vào tế bào và CO₂ từ tế bào vào máu', 'CO₂ từ máu vào tế bào và O₂ ra ngoài', 'cả O₂ và CO₂ đều đi từ phổi thẳng vào tế bào'] }
        ]
      }
    ],
    fullSolution: '• <strong>a) Nhóm máu AB và nhóm máu O:</strong><br>  - Người nhóm máu <strong>AB</strong> không có kháng thể α và β trong huyết tương nên khi cần truyền máu (lượng thích hợp) có thể nhận được <strong>cả 4 nhóm máu: AB, A, B, O</strong> (ưu tiên truyền cùng nhóm AB).<br>  - Người nhóm máu <strong>O</strong> không có kháng nguyên A và B trên màng hồng cầu nên không bị kháng thể của người nhận làm ngưng kết → có thể truyền cho <strong>cả 4 nhóm máu O, A, B, AB</strong>.<br>• <strong>b) Trao đổi khí & bảo vệ hệ hô hấp:</strong><br>  - Thực hiện theo cơ chế <strong>khuếch tán</strong> từ nơi có nồng độ cao sang nơi có nồng độ thấp: tại phổi, O₂ khuếch tán từ phế nang vào máu và CO₂ từ máu vào phế nang; tại tế bào, O₂ khuếch tán từ máu vào tế bào và CO₂ từ tế bào vào máu.<br>  - <em>3 việc làm bảo vệ hệ hô hấp:</em> (1) Đeo khẩu trang khi ra đường hoặc nơi nhiều khói bụi; (2) Không hút thuốc lá và tránh xa khói thuốc; (3) Tập thể dục hít thở sâu đều đặn, giữ nhà cửa sạch thoáng và trồng nhiều cây xanh.'
  }
];
