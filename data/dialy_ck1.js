// =========================================================================
// DATA: ĐỊA LÍ 8 - CUỐI HỌC KÌ I (27 CÂU = 24 TRẮC NGHIỆM + 3 TỰ LUẬN)
// Bám sát 100% Đề cương Ôn tập Học kì I - Trường THCS Nghĩa Tân (2026-2027)
// =========================================================================

window.GEOGRAPHY_CK1_DATABASE = [
  // --- PHẦN I: 24 CÂU TRẮC NGHIỆM NHIỀU PHƯƠNG ÁN LỰA CHỌN ---
  {
    id: 'geo_ck1_1',
    exKey: 'geo_ck1_mc',
    exTitle: 'Phần Trắc nghiệm (24 câu chuẩn Đề cương)',
    questionText: 'Câu 1. Vào mùa lũ, ở miền núi thường xảy ra thiên tai nào sau đây?',
    options: [
      { text: 'Sóng thần.', isCorrect: false },
      { text: 'Động đất.', isCorrect: false },
      { text: 'Ngập lụt.', isCorrect: false },
      { text: 'Lũ quét.', isCorrect: true }
    ],
    explanation: 'Ở vùng đồi núi có độ dốc lớn, khi mưa lớn tập trung vào mùa lũ rất dễ xảy ra lũ quét và sạt lở đất; trong khi ngập lụt thường xảy ra ở vùng đồng bằng trũng thấp.'
  },
  {
    id: 'geo_ck1_2',
    exKey: 'geo_ck1_mc',
    exTitle: 'Phần Trắc nghiệm (24 câu chuẩn Đề cương)',
    questionText: 'Câu 2. Hiện tượng thời tiết cực đoan hay xảy ra vào mùa hạ ở nước ta là',
    options: [
      { text: 'sóng thần.', isCorrect: false },
      { text: 'bão.', isCorrect: true },
      { text: 'sương muối.', isCorrect: false },
      { text: 'động đất.', isCorrect: false }
    ],
    explanation: 'Vào mùa hạ (và đầu mùa thu), nước ta thường chịu ảnh hưởng của bão và áp thấp nhiệt đới gây mưa to, gió lớn. Sương muối chỉ xuất hiện vào mùa đông lạnh ở miền núi phía Bắc; sóng thần và động đất là tai biến địa chất.'
  },
  {
    id: 'geo_ck1_3',
    exKey: 'geo_ck1_mc',
    exTitle: 'Phần Trắc nghiệm (24 câu chuẩn Đề cương)',
    questionText: 'Câu 3. Vùng ngoài đê của đồng bằng sông Hồng có đất đai màu mỡ chủ yếu do',
    options: [
      { text: 'được bồi tụ phù sa hằng năm.', isCorrect: true },
      { text: 'thường xuyên bị ngập nước.', isCorrect: false },
      { text: 'được bón nhiều phân hóa học.', isCorrect: false },
      { text: 'hệ số sử dụng đất cao.', isCorrect: false }
    ],
    explanation: 'Vùng ngoài đê không bị hệ thống đê ngăn cách với dòng sông nên hằng năm vẫn nhận được lượng phù sa giàu dinh dưỡng do nước lũ bồi đắp.'
  },
  {
    id: 'geo_ck1_4',
    exKey: 'geo_ck1_mc',
    exTitle: 'Phần Trắc nghiệm (24 câu chuẩn Đề cương)',
    questionText: 'Câu 4. Cây trồng nào sau đây <strong>không</strong> phổ biến ở miền Nam nước ta?',
    options: [
      { text: 'Sầu riêng, điều, lúa.', isCorrect: false },
      { text: 'Lúa, cao su, măng cụt.', isCorrect: false },
      { text: 'Đào, lê, mận.', isCorrect: true },
      { text: 'Cà phê, tiêu, chôm chôm.', isCorrect: false }
    ],
    explanation: 'Đào, lê, mận là các loại cây ăn quả cận nhiệt và ôn đới ưa khí hậu lạnh, phổ biến ở vùng núi cao phía Bắc nước ta chứ không phổ biến ở miền Nam (nóng ẩm quanh năm).'
  },
  {
    id: 'geo_ck1_5',
    exKey: 'geo_ck1_mc',
    exTitle: 'Phần Trắc nghiệm (24 câu chuẩn Đề cương)',
    questionText: 'Câu 5. Khí hậu mát mẻ ở các vùng núi cao là điều kiện để hình thành các điểm du lịch như',
    options: [
      { text: 'Lăng Cô, Nha Trang, Đà Lạt.', isCorrect: false },
      { text: 'Sa Pa, Tam Đảo, Bà Nà.', isCorrect: true },
      { text: 'Cửa Lò, Lăng Cô, Hội An.', isCorrect: false },
      { text: 'Sầm Sơn, Mũi Né, Phú Quốc.', isCorrect: false }
    ],
    explanation: 'Sa Pa (Lào Cai), Tam Đảo (Vĩnh Phúc) và Bà Nà (Đà Nẵng) đều là những khu du lịch nghỉ dưỡng nổi tiếng trên núi cao với khí hậu mát mẻ quanh năm. Các đáp án khác đều chứa các bãi biển/đô thị ven biển.'
  },
  {
    id: 'geo_ck1_6',
    exKey: 'geo_ck1_mc',
    exTitle: 'Phần Trắc nghiệm (24 câu chuẩn Đề cương)',
    questionText: 'Câu 6. Mạng lưới của hệ thống sông Hồng có dạng',
    visualComponent: `
      <div class="my-3 p-4 bg-blue-50/70 border border-blue-200 rounded-2xl flex flex-col items-center">
        <svg viewBox="0 0 340 140" class="w-full max-w-sm h-auto">
          <rect x="8" y="8" width="324" height="124" rx="10" fill="#f8fafc" stroke="#93c5fd" stroke-width="1.2"/>
          <text x="170" y="24" font-size="9.5" font-weight="800" fill="#1e40af" text-anchor="middle">SƠ ĐỒ MẠNG LƯỚI HỆ THỐNG SÔNG HỒNG (DẠNG NAN QUẠT)</text>
          <path d="M 45 45 Q 115 70 175 78" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>
          <text x="50" y="40" font-size="8.5" font-weight="700" fill="#0369a1">Sông Đà (phụ lưu)</text>
          <path d="M 95 34 Q 140 58 175 78" fill="none" stroke="#dc2626" stroke-width="3.2" stroke-linecap="round"/>
          <text x="148" y="42" font-size="8.5" font-weight="700" fill="#b91c1c" text-anchor="middle">Sông Hồng (dòng chính)</text>
          <path d="M 245 36 Q 210 60 175 78" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>
          <text x="255" y="44" font-size="8.5" font-weight="700" fill="#0369a1">Sông Lô (phụ lưu)</text>
          <circle cx="175" cy="78" r="5.5" fill="#f59e0b" stroke="#78350f" stroke-width="1.5"/>
          <text x="208" y="81" font-size="8.5" font-weight="800" fill="#b45309">Việt Trì (Phú Thọ)</text>
          <path d="M 175 78 Q 190 105 235 122" fill="none" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>
          <path d="M 192 98 Q 225 108 262 115" fill="none" stroke="#0284c7" stroke-width="2" stroke-linecap="round"/>
          <text x="265" y="123" font-size="8.5" font-weight="700" fill="#0369a1">Biển Đông</text>
        </svg>
        <span class="text-[11px] text-blue-900 font-bold mt-1">Các phụ lưu lớn (Đà, Lô) hội tụ tại Việt Trì tạo mạng lưới hình nan quạt</span>
      </div>
    `,
    options: [
      { text: 'hình nan quạt.', isCorrect: true },
      { text: 'hình lông chim.', isCorrect: false },
      { text: 'hình lục lăng.', isCorrect: false },
      { text: 'hình vòng cung.', isCorrect: false }
    ],
    explanation: 'Hệ thống sông Hồng có các phụ lưu lớn như sông Đà, sông Lô cùng đổ về hội tụ tại Việt Trì (Phú Thọ) rồi chảy ra Biển Đông, tạo nên mạng lưới dạng hình nan quạt đặc trưng.'
  },
  {
    id: 'geo_ck1_7',
    exKey: 'geo_ck1_mc',
    exTitle: 'Phần Trắc nghiệm (24 câu chuẩn Đề cương)',
    questionText: 'Câu 7. Hai chi lưu chính của hệ thống sông Mê Công là',
    options: [
      { text: 'sông Tiền và sông Hậu.', isCorrect: true },
      { text: 'sông Tiền và sông Lô.', isCorrect: false },
      { text: 'sông Thu Bồn và sông Đà.', isCorrect: false },
      { text: 'sông Đà và sông Lô.', isCorrect: false }
    ],
    explanation: 'Khi chảy vào lãnh thổ Việt Nam (Đồng bằng sông Cửu Long), sông Mê Công chia thành hai chi lưu chính là sông Tiền và sông Hậu trước khi đổ ra Biển Đông.'
  },
  {
    id: 'geo_ck1_8',
    exKey: 'geo_ck1_mc',
    exTitle: 'Phần Trắc nghiệm (24 câu chuẩn Đề cương)',
    questionText: 'Câu 8. Ở nước ta, lượng phù sa lớn của sông ngòi tập trung chủ yếu ở hai hệ thống',
    options: [
      { text: 'sông Thái Bình và sông Đồng Nai.', isCorrect: false },
      { text: 'sông Mã và sông Cả.', isCorrect: false },
      { text: 'sông Hồng và sông Mê Công.', isCorrect: true },
      { text: 'sông Ba và sông Thu Bồn.', isCorrect: false }
    ],
    explanation: 'Sông Hồng và sông Mê Công là hai hệ thống sông có lưu lượng nước và tổng lượng phù sa lớn nhất nước ta, đã bồi đắp nên hai vùng đồng bằng châu thổ rộng lớn ở Bắc Bộ và Nam Bộ.'
  },
  {
    id: 'geo_ck1_9',
    exKey: 'geo_ck1_mc',
    exTitle: 'Phần Trắc nghiệm (24 câu chuẩn Đề cương)',
    questionText: 'Câu 9. Nội dung nào sau đây <strong>không</strong> phản ánh đúng tầm quan trọng của việc sử dụng tổng hợp tài nguyên nước ở các lưu vực sông?',
    options: [
      { text: 'Đáp ứng nhu cầu sử dụng nước của các ngành kinh tế.', isCorrect: false },
      { text: 'Gây suy thoái nghiêm trọng các hệ sinh thái ở lưu vực sông.', isCorrect: true },
      { text: 'Phòng, chống thiên tai trong bối cảnh biến đổi khí hậu.', isCorrect: false },
      { text: 'Hạn chế lãng phí và góp phần bảo vệ tài nguyên nước.', isCorrect: false }
    ],
    explanation: 'Sử dụng tổng hợp tài nguyên nước nhằm khai thác hợp lí cho thủy điện, nông nghiệp, sinh hoạt, giao thông, du lịch... đồng thời bảo vệ hệ sinh thái và phòng chống thiên tai, không gây suy thoái hệ sinh thái.'
  },
  {
    id: 'geo_ck1_10',
    exKey: 'geo_ck1_mc',
    exTitle: 'Phần Trắc nghiệm (24 câu chuẩn Đề cương)',
    questionText: 'Câu 10. Biện pháp phòng, chống thiên tai “sống chung với lũ” là của vùng nào?',
    options: [
      { text: 'Đồng bằng sông Cửu Long.', isCorrect: true },
      { text: 'Duyên hải miền Trung.', isCorrect: false },
      { text: 'Đồng bằng sông Hồng.', isCorrect: false },
      { text: 'Bắc Trung Bộ.', isCorrect: false }
    ],
    explanation: 'Ở Đồng bằng sông Cửu Long, lũ lên chậm và rút chậm, không có đê lớn ngăn lũ như ĐBSH nên người dân thực hiện giải pháp chủ động “sống chung với lũ” để khai thác nguồn lợi thủy sản và phù sa.'
  },
  {
    id: 'geo_ck1_11',
    exKey: 'geo_ck1_mc',
    exTitle: 'Phần Trắc nghiệm (24 câu chuẩn Đề cương)',
    questionText: 'Câu 11. Nguồn cung cấp nước chủ yếu cho sông ngòi Việt Nam là',
    options: [
      { text: 'nước ngầm.', isCorrect: false },
      { text: 'nước mưa.', isCorrect: true },
      { text: 'băng tuyết tan từ đỉnh núi cao.', isCorrect: false },
      { text: 'nước từ hồ chứa nhân tạo.', isCorrect: false }
    ],
    explanation: 'Nước ta nằm trong vùng khí hậu nhiệt đới ẩm gió mùa có lượng mưa lớn, nên nguồn cung cấp nước chủ yếu cho sông ngòi là nước mưa (quy định mùa lũ trùng với mùa mưa).'
  },
  {
    id: 'geo_ck1_12',
    exKey: 'geo_ck1_mc',
    exTitle: 'Phần Trắc nghiệm (24 câu chuẩn Đề cương)',
    questionText: 'Câu 12. Khu vực hợp lưu của sông Hồng, sông Lô và sông Đà thuộc tỉnh nào?',
    options: [
      { text: 'Thanh Hoá.', isCorrect: false },
      { text: 'Thái Nguyên.', isCorrect: false },
      { text: 'Tuyên Quang.', isCorrect: false },
      { text: 'Phú Thọ.', isCorrect: true }
    ],
    explanation: 'Khu vực hợp lưu của ba dòng sông lớn (sông Hồng, sông Đà và sông Lô) là ngã ba Bạch Hạc thuộc thành phố Việt Trì, tỉnh Phú Thọ.'
  },
  {
    id: 'geo_ck1_13',
    exKey: 'geo_ck1_mc',
    exTitle: 'Phần Trắc nghiệm (24 câu chuẩn Đề cương)',
    questionText: 'Câu 13. Sự phân hoá khí hậu giữa miền Bắc và miền Nam đã ảnh hưởng đến hoạt động du lịch biển như thế nào?',
    options: [
      { text: 'Kéo dài thời gian khai thác du lịch biển ở miền Bắc.', isCorrect: false },
      { text: 'Làm cho các hoạt động du lịch biển ở miền Nam hầu như chỉ diễn ra vào mùa hạ.', isCorrect: false },
      { text: 'Làm cho các hoạt động du lịch biển ở miền Bắc hầu như chỉ diễn ra vào mùa hạ.', isCorrect: true },
      { text: 'Làm giảm tổng lượng khách du lịch biển quốc tế.', isCorrect: false }
    ],
    explanation: 'Miền Bắc có mùa đông lạnh nên du lịch tắm biển hầu như chỉ diễn ra vào mùa hạ; trong khi miền Nam khí hậu ấm nóng quanh năm giúp hoạt động du lịch biển diễn ra suốt cả năm.'
  },
  {
    id: 'geo_ck1_14',
    exKey: 'geo_ck1_mc',
    exTitle: 'Phần Trắc nghiệm (24 câu chuẩn Đề cương)',
    questionText: 'Câu 14. Hồ Hoà Bình được hình thành trên dòng chảy của sông nào?',
    options: [
      { text: 'Sông Đà.', isCorrect: true },
      { text: 'Sông Hồng.', isCorrect: false },
      { text: 'Sông Mã.', isCorrect: false },
      { text: 'Sông Chảy.', isCorrect: false }
    ],
    explanation: 'Hồ chứa nước thủy điện Hòa Bình được xây dựng trên dòng chảy sông Đà (thuộc hệ thống sông Hồng). Còn hồ Thác Bà nằm trên sông Chảy.'
  },
  {
    id: 'geo_ck1_15',
    exKey: 'geo_ck1_mc',
    exTitle: 'Phần Trắc nghiệm (24 câu chuẩn Đề cương)',
    questionText: 'Câu 15. Hồ nào sau đây là hồ chứa nước nhân tạo?',
    options: [
      { text: 'Hồ Ba Bể.', isCorrect: false },
      { text: 'Hồ Hoà Bình.', isCorrect: true },
      { text: 'Hồ Tây.', isCorrect: false },
      { text: 'Hồ Tơ Nưng.', isCorrect: false }
    ],
    explanation: 'Hồ Hòa Bình là hồ nhân tạo hình thành do xây dựng đập thủy điện Hòa Bình trên sông Đà. Hồ Ba Bể (kiến tạo), Hồ Tây (móng ngựa/khúc uốn sông cũ) và Hồ Tơ Nưng (miệng núi lửa) đều là hồ tự nhiên.'
  },
  {
    id: 'geo_ck1_16',
    exKey: 'geo_ck1_mc',
    exTitle: 'Phần Trắc nghiệm (24 câu chuẩn Đề cương)',
    questionText: 'Câu 16. Phát biểu nào sau đây <strong>không đúng</strong> với đặc điểm chế độ nước của sông ngòi nước ta?',
    options: [
      { text: 'Trong năm có mùa lũ và mùa cạn.', isCorrect: false },
      { text: 'Mùa lũ thường trùng với mùa mưa.', isCorrect: false },
      { text: 'Dòng chảy trong năm thất thường.', isCorrect: false },
      { text: 'Mạng lưới sông ngòi dày đặc.', isCorrect: true }
    ],
    explanation: '“Mạng lưới sông ngòi dày đặc” là đặc điểm về hình thái/mạng lưới sông ngòi, không thuộc đặc điểm chế độ nước (dòng chảy theo mùa lũ – mùa cạn và tính thất thường).'
  },
  {
    id: 'geo_ck1_17',
    exKey: 'geo_ck1_mc',
    exTitle: 'Phần Trắc nghiệm (24 câu chuẩn Đề cương)',
    questionText: 'Câu 17. Sông lớn nhất Đông Nam Á chảy qua nước ta là',
    options: [
      { text: 'sông Mê Công.', isCorrect: true },
      { text: 'sông Sê San.', isCorrect: false },
      { text: 'sông Hồng.', isCorrect: false },
      { text: 'sông Srê Pôk.', isCorrect: false }
    ],
    explanation: 'Sông Mê Công có chiều dài hơn 4 300 km, là con sông lớn nhất khu vực Đông Nam Á, chảy qua nhiều nước rồi đổ ra Biển Đông qua vùng Đồng bằng sông Cửu Long nước ta.'
  },
  {
    id: 'geo_ck1_18',
    exKey: 'geo_ck1_mc',
    exTitle: 'Phần Trắc nghiệm (24 câu chuẩn Đề cương)',
    questionText: 'Câu 18. Hai phụ lưu chính của hệ thống sông Hồng là',
    options: [
      { text: 'Sông Tiền và sông Lô.', isCorrect: false },
      { text: 'sông Tiền và sông Hậu.', isCorrect: false },
      { text: 'Sông Thu Bồn và sông Đà.', isCorrect: false },
      { text: 'sông Đà và sông Lô.', isCorrect: true }
    ],
    explanation: 'Sông Đà và sông Lô là hai phụ lưu lớn nhất hợp lưu vào dòng chính sông Hồng tại Việt Trì (Phú Thọ). Còn sông Tiền và sông Hậu là hai chi lưu của sông Mê Công.'
  },
  {
    id: 'geo_ck1_19',
    exKey: 'geo_ck1_mc',
    exTitle: 'Phần Trắc nghiệm (24 câu chuẩn Đề cương)',
    questionText: 'Câu 19. Dãy Hoàng Liên Sơn có hướng địa hình chủ yếu nào?',
    options: [
      { text: 'Tây bắc – đông nam.', isCorrect: true },
      { text: 'Tây – đông.', isCorrect: false },
      { text: 'Bắc – nam.', isCorrect: false },
      { text: 'Vòng cung.', isCorrect: false }
    ],
    explanation: 'Dãy Hoàng Liên Sơn (nơi có đỉnh Phan-xi-păng cao 3 147 m) chạy dài theo hướng tây bắc – đông nam điển hình của vùng núi Tây Bắc.'
  },
  {
    id: 'geo_ck1_20',
    exKey: 'geo_ck1_mc',
    exTitle: 'Phần Trắc nghiệm (24 câu chuẩn Đề cương)',
    questionText: 'Câu 20. Biện pháp nào phù hợp với việc bảo vệ tài nguyên khoáng sản?',
    options: [
      { text: 'Tăng khai thác bằng mọi giá.', isCorrect: false },
      { text: 'Khai thác tiết kiệm, hạn chế thất thoát.', isCorrect: true },
      { text: 'Bỏ qua việc phục hồi môi trường.', isCorrect: false },
      { text: 'Chỉ chú trọng sản lượng khai thác.', isCorrect: false }
    ],
    explanation: 'Khoáng sản là tài nguyên không thể phục hồi nên cần khai thác hợp lí, tiết kiệm, áp dụng công nghệ tiên tiến để hạn chế thất thoát và phục hồi môi trường sau khai thác.'
  },
  {
    id: 'geo_ck1_21',
    exKey: 'geo_ck1_mc',
    exTitle: 'Phần Trắc nghiệm (24 câu chuẩn Đề cương)',
    questionText: 'Câu 21. Khi thời tiết nóng hơn và ít mưa kéo dài, vì sao nguy cơ thiếu nước tăng?',
    options: [
      { text: 'Bốc hơi giảm mạnh.', isCorrect: false },
      { text: 'Lượng mưa tăng đều.', isCorrect: false },
      { text: 'Nước bốc hơi nhiều hơn, nguồn bổ sung ít.', isCorrect: true },
      { text: 'Nước sông luôn dâng cao.', isCorrect: false }
    ],
    explanation: 'Dưới tác động của biến đổi khí hậu, nhiệt độ tăng làm lượng nước bốc hơi mạnh hơn, trong khi ít mưa kéo dài khiến lượng nước bổ sung cho sông, hồ và nước ngầm giảm đi rõ rệt.'
  },
  {
    id: 'geo_ck1_22',
    exKey: 'geo_ck1_mc',
    exTitle: 'Phần Trắc nghiệm (24 câu chuẩn Đề cương)',
    questionText: 'Câu 22. Vào mùa cạn, lượng nước sông ngòi nước ta thường',
    options: [
      { text: 'chiếm phần lớn lượng nước cả năm.', isCorrect: false },
      { text: 'không thay đổi so với mùa lũ.', isCorrect: false },
      { text: 'luôn tăng nhanh.', isCorrect: false },
      { text: 'chiếm khoảng 20 – 30% lượng nước cả năm.', isCorrect: true }
    ],
    explanation: 'Chế độ dòng chảy sông ngòi nước ta phân hóa hai mùa rõ rệt: mùa lũ chiếm khoảng 70 – 80% tổng lượng nước cả năm, còn mùa cạn chỉ chiếm khoảng 20 – 30%.'
  },
  {
    id: 'geo_ck1_23',
    exKey: 'geo_ck1_mc',
    exTitle: 'Phần Trắc nghiệm (24 câu chuẩn Đề cương)',
    questionText: 'Câu 23. Khi mùa khô kéo dài, vùng cửa sông ven biển dễ gặp hiện tượng nào?',
    options: [
      { text: 'Xâm nhập mặn.', isCorrect: true },
      { text: 'Động đất.', isCorrect: false },
      { text: 'Núi lửa phun trào.', isCorrect: false },
      { text: 'Tuyết rơi.', isCorrect: false }
    ],
    explanation: 'Khi mùa khô kéo dài, lưu lượng nước ngọt từ sông đổ ra biển giảm mạnh khiến nước mặn từ biển lấn sâu vào đất liền qua các cửa sông, gây ra hiện tượng xâm nhập mặn.'
  },
  {
    id: 'geo_ck1_24',
    exKey: 'geo_ck1_mc',
    exTitle: 'Phần Trắc nghiệm (24 câu chuẩn Đề cương)',
    questionText: 'Câu 24. Việc khai thác nước ngầm quá mức có thể dẫn đến hậu quả nào?',
    options: [
      { text: 'Nguồn nước ngầm tăng lên.', isCorrect: false },
      { text: 'Mực nước ngầm suy giảm.', isCorrect: true },
      { text: 'Nguồn nước luôn sạch hơn.', isCorrect: false },
      { text: 'Lượng mưa tăng nhanh.', isCorrect: false }
    ],
    explanation: 'Khai thác nước ngầm quá mức khiến mực nước ngầm hạ thấp, trữ lượng suy giảm, thậm chí gây sụt lún mặt đất và xâm nhập mặn vào tầng chứa nước ven biển.'
  },

  // --- PHẦN II: 3 CÂU TỰ LUẬN CHUẨN ĐỀ CƯƠNG (SƠ ĐỒ Ý TỪ KHÓA) ---
  {
    id: 'geo_ck1_essay_1',
    exKey: 'geo_ck1_essay',
    exTitle: 'Phần Tự luận (Câu 1)',
    type: 'keypoint_checklist',
    questionText: 'Câu 1. Trình bày đặc điểm chung của sông ngòi nước ta.',
    totalPoints: 4,
    keypoints: [
      {
        pointNum: 1,
        title: 'Ý 1: Mạng lưới sông ngòi',
        template: 'Nước ta có mạng lưới sông ngòi {k1}, phân bố rộng khắp với 2 360 con sông dài trên 10 km; dọc bờ biển trung bình cứ 20 km lại gặp một {k2}.',
        slots: [
          { id: 'k1', expected: 'dày đặc', options: ['dày đặc', 'thưa thớt', 'chỉ có ở miền Bắc'] },
          { id: 'k2', expected: 'cửa sông', options: ['cửa sông', 'hồ chứa', 'thác nước'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Ý 2: Hình thái và hướng chảy',
        template: 'Phần lớn sông ngòi nước ta {k3}; chảy theo hai hướng chính là {k4} và vòng cung.',
        slots: [
          { id: 'k3', expected: 'nhỏ, ngắn và dốc', options: ['nhỏ, ngắn và dốc', 'rất dài và bằng phẳng', 'đều chảy quanh năm không dốc'] },
          { id: 'k4', expected: 'tây bắc – đông nam', options: ['tây bắc – đông nam', 'đông – tây', 'nam – bắc'] }
        ]
      },
      {
        pointNum: 3,
        title: 'Ý 3: Lượng nước và phù sa',
        template: 'Sông ngòi nước ta {k5} (tổng lượng nước trên 830 tỉ m³/năm) và {k6} (khoảng 200 triệu tấn/năm).',
        slots: [
          { id: 'k5', expected: 'nhiều nước', options: ['nhiều nước', 'ít nước', 'cạn kiệt quanh năm'] },
          { id: 'k6', expected: 'giàu phù sa', options: ['giàu phù sa', 'nghèo phù sa', 'hoàn toàn không có phù sa'] }
        ]
      },
      {
        pointNum: 4,
        title: 'Ý 4: Chế độ nước sông',
        template: 'Chế độ nước phân hóa theo {k7} rõ rệt (mùa lũ và mùa cạn) và dòng chảy có tính {k8} giữa các năm.',
        slots: [
          { id: 'k7', expected: 'mùa', options: ['mùa', 'độ cao', 'vĩ độ'] },
          { id: 'k8', expected: 'thất thường', options: ['thất thường', 'ổn định tuyệt đối', 'bất biến'] }
        ]
      }
    ],
    fullSolution: '• <strong>Mạng lưới dày đặc:</strong> Phân bố rộng khắp cả nước với 2 360 con sông dài trên 10 km; phần lớn là sông nhỏ, ngắn và dốc.<br>• <strong>Hướng chảy:</strong> Gồm hai hướng chính là tây bắc – đông nam (sông Hồng, sông Đà, sông Mã, sông Cả...) và vòng cung (sông Lô, sông Gâm, sông Cầu, sông Thương...).<br>• <strong>Nhiều nước, giàu phù sa:</strong> Tổng lượng nước hơn 830 tỉ m³/năm, tổng lượng phù sa khoảng 200 triệu tấn/năm.<br>• <strong>Chế độ nước theo mùa và thất thường:</strong> Có hai mùa rõ rệt là mùa lũ (chiếm 70–80% lượng nước, trùng mùa mưa) và mùa cạn (chiếm 20–30% lượng nước); diễn biến lũ thay đổi thất thường theo chế độ mưa.'
  },
  {
    id: 'geo_ck1_essay_2',
    exKey: 'geo_ck1_essay',
    exTitle: 'Phần Tự luận (Câu 2)',
    type: 'keypoint_checklist',
    questionText: 'Câu 2. Tại sao nước ta có rất nhiều sông suối nhưng phần lớn là các sông nhỏ, ngắn và dốc?',
    totalPoints: 2,
    keypoints: [
      {
        pointNum: 1,
        title: 'Ý 1: Ảnh hưởng của khí hậu và địa hình mưa nhiều',
        template: 'Khí hậu nhiệt đới ẩm gió mùa có {k1} kết hợp địa hình đồi núi cắt xẻ mạnh tạo nên {k2} dày đặc.',
        slots: [
          { id: 'k1', expected: 'lượng mưa lớn', options: ['lượng mưa lớn', 'lượng mưa rất ít', 'khí hậu khô hạn'] },
          { id: 'k2', expected: 'mạng lưới sông suối', options: ['mạng lưới sông suối', 'hoang mạc cát', 'hồ băng hà'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Ý 2: Nguyên nhân sông nhỏ, ngắn và dốc',
        template: 'Lãnh thổ nước ta {k3} kéo dài dọc bờ biển; địa hình {k4} chiếm 3/4 diện tích, nhiều dãy núi lan sát ra biển nên sông chảy nhanh ra biển, ngắn và dốc.',
        slots: [
          { id: 'k3', expected: 'hẹp ngang', options: ['hẹp ngang', 'rộng lớn nhất châu Á', 'nằm sâu trong lục địa'] },
          { id: 'k4', expected: 'đồi núi', options: ['đồi núi', 'đồng bằng', 'bồn địa kín'] }
        ]
      }
    ],
    fullSolution: '• <strong>Có nhiều sông suối:</strong> Nước ta có khí hậu nhiệt đới ẩm gió mùa mưa nhiều, địa hình đồi núi bị chia cắt mạnh nên hình thành mạng lưới sông suối dày đặc.<br>• <strong>Phần lớn nhỏ, ngắn và dốc:</strong> Lãnh thổ phần đất liền hẹp ngang và kéo dài; địa hình đồi núi chiếm tới 3/4 diện tích, nhiều nhánh núi ăn sát ra biển hoặc đâm ngang ra biển nên khoảng cách từ thượng nguồn xuống cửa biển ngắn, độ dốc lòng sông lớn.'
  },
  {
    id: 'geo_ck1_essay_3',
    exKey: 'geo_ck1_essay',
    exTitle: 'Phần Tự luận (Câu 3a, 3b, 3c)',
    type: 'keypoint_checklist',
    questionText: 'Câu 3. Dựa vào kiến thức về thuỷ văn Việt Nam, em hãy trả lời các câu hỏi sau:<br>a) Trình bày đặc điểm mạng lưới sông Hồng, kể tên hai phụ lưu chính và cho biết hệ thống sông có lưu lượng nước lớn nhất nước ta.<br>b) Giải thích ảnh hưởng của chế độ mưa đến chế độ nước sông; nêu thiên tai thường gặp vào mùa lũ và mùa cạn ở đồng bằng, ven biển.<br>c) Nêu những thách thức trong khai thác, sử dụng nước ngầm và đề xuất biện pháp bảo vệ nguồn nước.',
    totalPoints: 3,
    keypoints: [
      {
        pointNum: 1,
        title: 'Ý 3a: Sông Hồng & hệ thống sông lớn nhất nước ta',
        template: 'Mạng lưới sông Hồng có dạng {k1}, hai phụ lưu chính là {k2} hợp lưu tại Việt Trì (Phú Thọ). Hệ thống sông có lưu lượng nước lớn nhất nước ta là {k3}.',
        slots: [
          { id: 'k1', expected: 'hình nan quạt', options: ['hình nan quạt', 'hình lông chim', 'hình bàn cờ'] },
          { id: 'k2', expected: 'sông Đà và sông Lô', options: ['sông Đà và sông Lô', 'sông Tiền và sông Hậu', 'sông Mã và sông Cả'] },
          { id: 'k3', expected: 'hệ thống sông Mê Công', options: ['hệ thống sông Mê Công', 'hệ thống sông Đồng Nai', 'hệ thống sông Thái Bình'] }
        ]
      },
      {
        pointNum: 2,
        title: 'Ý 3b: Chế độ mưa đến chế độ nước & thiên tai vùng đồng bằng, ven biển',
        template: 'Nguồn cấp nước chủ yếu là nước mưa nên {k4} trùng với mùa mưa (chiếm 70–80% lượng nước), mùa cạn trùng mùa khô (20–30%). Ở đồng bằng, ven biển mùa lũ thường có {k5}, mùa cạn dễ xảy ra {k6}.',
        slots: [
          { id: 'k4', expected: 'mùa lũ', options: ['mùa lũ', 'mùa cạn', 'mùa đông'] },
          { id: 'k5', expected: 'ngập lụt', options: ['ngập lụt', 'sương muối', 'băng giá'] },
          { id: 'k6', expected: 'hạn hán và xâm nhập mặn', options: ['hạn hán và xâm nhập mặn', 'lũ quét và tuyết rơi', 'sạt lở núi cao'] }
        ]
      },
      {
        pointNum: 3,
        title: 'Ý 3c: Thách thức nước ngầm & biện pháp bảo vệ nguồn nước',
        template: 'Khai thác nước ngầm quá mức gây {k7}, sụt lún đất và ô nhiễm tầng nước. Biện pháp bảo vệ là sử dụng nước {k8}, xử lí nước thải trước khi xả ra môi trường và {k9}.',
        slots: [
          { id: 'k7', expected: 'suy giảm mực nước ngầm', options: ['suy giảm mực nước ngầm', 'tăng lượng phù sa', 'hình thành hồ thủy điện'] },
          { id: 'k8', expected: 'tiết kiệm, hợp lí', options: ['tiết kiệm, hợp lí', 'tối đa không giới hạn', 'chỉ dành cho công nghiệp'] },
          { id: 'k9', expected: 'bảo vệ rừng đầu nguồn', options: ['bảo vệ rừng đầu nguồn', 'san lấp sông hồ tự nhiên', 'xả rác trực tiếp xuống sông'] }
        ]
      }
    ],
    fullSolution: '<strong>a) Sông Hồng và hệ thống sông lớn nhất:</strong><br>• Mạng lưới sông Hồng có dạng hình nan quạt; các sông hợp lưu tại thành phố Việt Trì (Phú Thọ). Hai phụ lưu chính là <strong>sông Đà</strong> và <strong>sông Lô</strong>.<br>• Hệ thống sông có lưu lượng nước lớn nhất nước ta là <strong>hệ thống sông Mê Công</strong>.<br><br><strong>b) Ảnh hưởng của chế độ mưa & thiên tai ở đồng bằng, ven biển:</strong><br>• Nước mưa là nguồn cấp nước chủ yếu nên chế độ dòng chảy phụ thuộc trực tiếp vào chế độ mưa: <em>mùa lũ trùng mùa mưa</em> (chiếm 70–80% tổng lượng nước), <em>mùa cạn trùng mùa khô</em> (chiếm 20–30%); lượng mưa thất thường làm chế độ nước sông cũng thất thường.<br>• Thiên tai thường gặp ở đồng bằng, ven biển: vào mùa lũ là <strong>ngập lụt</strong>; vào mùa cạn là <strong>hạn hán, thiếu nước và xâm nhập mặn</strong>.<br><br><strong>c) Thách thức về nước ngầm & biện pháp bảo vệ nguồn nước:</strong><br>• <em>Thách thức:</em> Khai thác quá mức làm mực nước ngầm suy giảm, nguy cơ sụt lún mặt đất, xâm nhập mặn vùng ven biển và ô nhiễm nguồn nước do chất thải sinh hoạt, công nghiệp, nông nghiệp.<br>• <em>Biện pháp:</em> Sử dụng nước tiết kiệm, hợp lí; kiểm soát và xử lí nước thải đạt chuẩn trước khi xả ra môi trường; trồng và bảo vệ rừng đầu nguồn để giữ nước ngầm; tuyên truyền nâng cao ý thức cộng đồng và hạn chế khoan giếng khai thác tự phát.'
  }
];
