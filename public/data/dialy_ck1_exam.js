// =========================================================================
// DATA: ĐỀ THI THỬ CUỐI KÌ 1 - ĐỊA LÍ 8 (26 CÂU = 24 TRẮC NGHIỆM + 2 TỰ LUẬN)
// Bao phủ trọn vẹn 7 bài & Kiến thức trọng tâm trong Đề cương PDF (Câu hỏi mới hoàn toàn)
// =========================================================================

(function () {
  const TEMP_TABLE_HTML = `
    <div class="my-3 overflow-x-auto rounded-2xl border border-blue-200 bg-blue-50/50 p-3 sm:p-4">
      <div class="text-xs font-extrabold text-blue-900 mb-2 flex items-center gap-1.5">
        <span>🌡️ BẢNG SỐ LIỆU NHIỆT ĐỘ TRUNG BÌNH CÁC THÁNG CỦA HÀ NỘI VÀ TP. HỒ CHÍ MINH (Đơn vị: °C)</span>
      </div>
      <table class="w-full text-center text-[11px] sm:text-xs bg-white rounded-xl overflow-hidden border border-blue-200 border-collapse">
        <thead class="bg-blue-600 text-white font-bold">
          <tr>
            <th class="py-1.5 px-2 text-left">Trạm / Tháng</th>
            <th class="py-1.5 px-1.5">1</th>
            <th class="py-1.5 px-1.5">2</th>
            <th class="py-1.5 px-1.5">3</th>
            <th class="py-1.5 px-1.5">4</th>
            <th class="py-1.5 px-1.5">5</th>
            <th class="py-1.5 px-1.5">6</th>
            <th class="py-1.5 px-1.5">7</th>
            <th class="py-1.5 px-1.5">8</th>
            <th class="py-1.5 px-1.5">9</th>
            <th class="py-1.5 px-1.5">10</th>
            <th class="py-1.5 px-1.5">11</th>
            <th class="py-1.5 px-1.5">12</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-200 font-semibold text-slate-700">
          <tr class="bg-blue-50/40">
            <td class="py-2 px-2 text-left font-extrabold text-blue-900 whitespace-nowrap">Hà Nội</td>
            <td class="py-2 px-1.5">16,6</td>
            <td class="py-2 px-1.5">17,7</td>
            <td class="py-2 px-1.5">20,3</td>
            <td class="py-2 px-1.5">24,2</td>
            <td class="py-2 px-1.5">27,6</td>
            <td class="py-2 px-1.5">29,3</td>
            <td class="py-2 px-1.5">29,4</td>
            <td class="py-2 px-1.5">28,7</td>
            <td class="py-2 px-1.5">27,5</td>
            <td class="py-2 px-1.5">24,9</td>
            <td class="py-2 px-1.5">21,5</td>
            <td class="py-2 px-1.5">18,2</td>
          </tr>
          <tr>
            <td class="py-2 px-2 text-left font-extrabold text-amber-800 whitespace-nowrap">TP. Hồ Chí Minh</td>
            <td class="py-2 px-1.5">26,0</td>
            <td class="py-2 px-1.5">26,8</td>
            <td class="py-2 px-1.5">28,0</td>
            <td class="py-2 px-1.5">29,2</td>
            <td class="py-2 px-1.5">28,5</td>
            <td class="py-2 px-1.5">27,6</td>
            <td class="py-2 px-1.5">27,2</td>
            <td class="py-2 px-1.5">27,2</td>
            <td class="py-2 px-1.5">27,0</td>
            <td class="py-2 px-1.5">26,9</td>
            <td class="py-2 px-1.5">26,6</td>
            <td class="py-2 px-1.5">25,8</td>
          </tr>
        </tbody>
      </table>
    </div>
  `;

  window.GEOGRAPHY_CK1_EXAM_DATABASE = [
    // --- PHẦN I: 24 CÂU TRẮC NGHIỆM (CÂU HỎI MỚI CÙNG CHỦ ĐỀ) ---
    {
      id: 'geo_exam_1',
      exKey: 'geo_exam_mc',
      exTitle: 'Phần I: Trắc nghiệm (24 câu mới cùng chủ đề)',
      questionText: 'Câu 1. Bốn cánh cung núi lớn ở vùng Đông Bắc nước ta (Sông Gâm, Ngân Sơn, Bắc Sơn, Đông Triều) chạy theo hướng chính nào?',
      options: [
        { text: 'Hướng vòng cung, mở rộng về phía bắc và phía đông.', isCorrect: true },
        { text: 'Hướng tây bắc – đông nam, cao nhất cả nước.', isCorrect: false },
        { text: 'Hướng bắc – nam chạy song song với bờ biển.', isCorrect: false },
        { text: 'Hướng đông – tây đâm ngang ra biển.', isCorrect: false }
      ],
      explanation: 'Cùng với hướng tây bắc – đông nam (Hoàng Liên Sơn, Trường Sơn Bắc), hướng vòng cung là một trong hai hướng chính của địa hình Việt Nam, thể hiện rõ nhất ở vùng núi Đông Bắc với 4 cánh cung mở ra về phía bắc và phía đông.'
    },
    {
      id: 'geo_exam_2',
      exKey: 'geo_exam_mc',
      exTitle: 'Phần I: Trắc nghiệm (24 câu mới cùng chủ đề)',
      questionText: 'Câu 2. Do có hệ thống đê ngăn lũ lâu đời, bề mặt địa hình vùng <strong>trong đê</strong> của đồng bằng sông Hồng có đặc điểm nào sau đây?',
      options: [
        { text: 'Không được bồi tụ phù sa hằng năm và bị chia cắt thành nhiều ô trũng.', isCorrect: true },
        { text: 'Hằng năm đều được bồi đắp lớp phù sa mới dày hàng mét.', isCorrect: false },
        { text: 'Thường xuyên bị thủy triều tràn vào vào mỗi mùa lũ.', isCorrect: false },
        { text: 'Địa hình bằng phẳng tuyệt đối, không có nơi trũng thấp.', isCorrect: false }
      ],
      explanation: 'Hệ thống đê sông Hồng giúp ngăn lũ nhưng đồng thời ngăn dòng nước mang phù sa vào bên trong, khiến vùng trong đê không được bồi tụ phù sa hằng năm, đất bạc màu dần và bị chia cắt thành nhiều ô trũng.'
    },
    {
      id: 'geo_exam_3',
      exKey: 'geo_exam_mc',
      exTitle: 'Phần I: Trắc nghiệm (24 câu mới cùng chủ đề)',
      questionText: 'Câu 3. Xét theo độ cao, khoảng 85% diện tích phần đất liền nước ta là',
      options: [
        { text: 'địa hình có độ cao dưới 1 000 m (chủ yếu là đồi núi thấp và đồng bằng).', isCorrect: true },
        { text: 'núi cao hiểm trở trên 2 000 m.', isCorrect: false },
        { text: 'các cao nguyên đá vôi trên 1 500 m.', isCorrect: false },
        { text: 'đồng bằng châu thổ rộng lớn bằng phẳng.', isCorrect: false }
      ],
      explanation: 'Địa hình nước ta chủ yếu là đồi núi thấp; tính chung cả nước, địa hình có độ cao dưới 1 000 m chiếm tới 85% diện tích lãnh thổ, núi cao trên 2 000 m chỉ chiếm khoảng 1%.'
    },
    {
      id: 'geo_exam_4',
      exKey: 'geo_exam_mc',
      exTitle: 'Phần I: Trắc nghiệm (24 câu mới cùng chủ đề)',
      questionText: 'Câu 4. Nguyên nhân chủ yếu khiến nước ta cần phải khai thác, sử dụng hợp lí và tiết kiệm tài nguyên khoáng sản là',
      options: [
        { text: 'khoáng sản là tài nguyên không thể phục hồi và phần lớn các mỏ có trữ lượng vừa và nhỏ.', isCorrect: true },
        { text: 'tài nguyên khoáng sản nước ta có thể tự tái tạo rất nhanh trong vài năm.', isCorrect: false },
        { text: 'tất cả các mỏ khoáng sản đều tập trung ở vùng đồng bằng dễ khai thác.', isCorrect: false },
        { text: 'nước ta không có nhu cầu sử dụng khoáng sản cho công nghiệp.', isCorrect: false }
      ],
      explanation: 'Khoáng sản hình thành qua hàng triệu năm (không thể phục hồi), phần lớn các mỏ ở Việt Nam chỉ có quy mô vừa và nhỏ; nếu khai thác bừa bãi sẽ nhanh chóng cạn kiệt và gây ô nhiễm môi trường.'
    },
    {
      id: 'geo_exam_5',
      exKey: 'geo_exam_mc',
      exTitle: 'Phần I: Trắc nghiệm (24 câu mới cùng chủ đề)',
      questionText: 'Câu 5. Việc khai thác khoáng sản tự phát, thiếu quy hoạch và sử dụng công nghệ lạc hậu sẽ gây ra hệ quả nào sau đây?',
      options: [
        { text: 'Gây lãng phí tài nguyên, cạn kiệt nguồn mỏ và ô nhiễm môi trường nghiêm trọng.', isCorrect: true },
        { text: 'Làm tăng trữ lượng khoáng sản mới trong lòng đất.', isCorrect: false },
        { text: 'Giúp bảo vệ tuyệt đối thảm thực vật rừng đầu nguồn.', isCorrect: false },
        { text: 'Làm giảm hoàn toàn nguy cơ sạt lở đất đá ở miền núi.', isCorrect: false }
      ],
      explanation: 'Khai thác khoáng sản bừa bãi với công nghệ lạc hậu làm thất thoát lớn tài nguyên, phá vỡ cảnh quan tự nhiên, gây sạt lở và ô nhiễm nguồn nước, không khí, đất đai.'
    },
    {
      id: 'geo_exam_6',
      exKey: 'geo_exam_mc',
      exTitle: 'Phần I: Trắc nghiệm (24 câu mới cùng chủ đề)',
      questionText: 'Câu 6. Than đá ở Quảng Ninh và dầu mỏ, khí tự nhiên ở thềm lục địa phía Nam thuộc nhóm khoáng sản nào?',
      options: [
        { text: 'Khoáng sản năng lượng (nhiên liệu).', isCorrect: true },
        { text: 'Khoáng sản kim loại đen.', isCorrect: false },
        { text: 'Khoáng sản kim loại màu.', isCorrect: false },
        { text: 'Khoáng sản phi kim loại làm vật liệu xây dựng.', isCorrect: false }
      ],
      explanation: 'Than đá, dầu mỏ, khí tự nhiên là nguồn nhiên liệu cung cấp năng lượng chủ yếu cho nhiệt điện, công nghiệp và giao thông, thuộc nhóm khoáng sản năng lượng.'
    },
    {
      id: 'geo_exam_7',
      exKey: 'geo_exam_mc',
      exTitle: 'Phần I: Trắc nghiệm (24 câu mới cùng chủ đề)',
      questionText: 'Câu 7. Theo chiều từ Bắc vào Nam trên lãnh thổ nước ta, nhiệt độ không khí trung bình năm thay đổi như thế nào?',
      options: [
        { text: 'Nhiệt độ trung bình năm tăng dần, đồng thời biên độ nhiệt năm giảm dần.', isCorrect: true },
        { text: 'Nhiệt độ trung bình năm giảm dần từ Bắc vào Nam.', isCorrect: false },
        { text: 'Biên độ nhiệt năm tăng nhanh khi tiến gần về xích đạo.', isCorrect: false },
        { text: 'Nhiệt độ các tháng mùa đông ở miền Bắc cao hơn miền Nam.', isCorrect: false }
      ],
      explanation: 'Càng đi về phía Nam (gần Xích đạo), góc nhập xạ của Mặt Trời càng lớn và ảnh hưởng của gió mùa Đông Bắc suy yếu dần nên nhiệt độ trung bình năm tăng dần và sự chênh lệch nhiệt độ giữa các mùa (biên độ nhiệt năm) giảm dần.'
    },
    {
      id: 'geo_exam_8',
      exKey: 'geo_exam_mc',
      exTitle: 'Phần I: Trắc nghiệm (24 câu mới cùng chủ đề)',
      questionText: 'Câu 8. Miền Bắc nước ta có một mùa đông lạnh, nhiệt độ hạ thấp hơn hẳn miền Nam chủ yếu do',
      options: [
        { text: 'nằm ở vĩ độ cao hơn và chịu tác động mạnh của gió mùa Đông Bắc.', isCorrect: true },
        { text: 'chịu ảnh hưởng trực tiếp của gió tín phong bán cầu Nam.', isCorrect: false },
        { text: 'có diện tích đồng bằng châu thổ lớn hơn miền Nam.', isCorrect: false },
        { text: 'không giáp với Biển Đông nên ít chịu ảnh hưởng của biển.', isCorrect: false }
      ],
      explanation: 'Vào mùa đông, gió mùa Đông Bắc từ lục địa châu Á thổi xuống làm nền nhiệt miền Bắc giảm sâu; khi tiến xuống phía Nam bị bức chắn địa hình (như dãy Bạch Mã) làm suy yếu nên miền Nam nóng quanh năm.'
    },
    {
      id: 'geo_exam_9',
      exKey: 'geo_exam_mc',
      exTitle: 'Phần I: Trắc nghiệm (24 câu mới cùng chủ đề)',
      questionText: 'Câu 9. Dựa vào bảng số liệu nhiệt độ dưới đây, hãy xác định tháng có nhiệt độ cao nhất và tháng có nhiệt độ thấp nhất của Hà Nội.',
      readingContext: TEMP_TABLE_HTML,
      options: [
        { text: 'Tháng nóng nhất là tháng 7 (29,4°C); tháng lạnh nhất là tháng 1 (16,6°C).', isCorrect: true },
        { text: 'Tháng nóng nhất là tháng 6 (29,3°C); tháng lạnh nhất là tháng 12 (18,2°C).', isCorrect: false },
        { text: 'Tháng nóng nhất là tháng 4 (24,2°C); tháng lạnh nhất là tháng 2 (17,7°C).', isCorrect: false },
        { text: 'Tháng nóng nhất là tháng 8 (28,7°C); tháng lạnh nhất là tháng 1 (16,6°C).', isCorrect: false }
      ],
      explanation: 'Quan sát dòng số liệu của Hà Nội: giá trị cao nhất là 29,4°C rơi vào tháng 7 và giá trị thấp nhất là 16,6°C rơi vào tháng 1.'
    },
    {
      id: 'geo_exam_10',
      exKey: 'geo_exam_mc',
      exTitle: 'Phần I: Trắc nghiệm (24 câu mới cùng chủ đề)',
      questionText: 'Câu 10. Dựa vào bảng số liệu nhiệt độ trên, biên độ nhiệt năm của Hà Nội và TP. Hồ Chí Minh lần lượt là',
      readingContext: TEMP_TABLE_HTML,
      options: [
        { text: '12,8°C và 3,4°C.', isCorrect: true },
        { text: '11,1°C và 2,4°C.', isCorrect: false },
        { text: '12,8°C và 6,6°C.', isCorrect: false },
        { text: '10,8°C và 3,4°C.', isCorrect: false }
      ],
      explanation: 'Công thức: Biên độ nhiệt năm = T_max − T_min.<br>• Hà Nội: 29,4°C (tháng 7) − 16,6°C (tháng 1) = <strong>12,8°C</strong>.<br>• TP. Hồ Chí Minh: 29,2°C (tháng 4) − 25,8°C (tháng 12) = <strong>3,4°C</strong>.'
    },
    {
      id: 'geo_exam_11',
      exKey: 'geo_exam_mc',
      exTitle: 'Phần I: Trắc nghiệm (24 câu mới cùng chủ đề)',
      questionText: 'Câu 11. So sánh đặc điểm nhiệt độ giữa Hà Nội và TP. Hồ Chí Minh qua bảng số liệu, nhận xét nào sau đây <strong>đúng</strong>?',
      readingContext: TEMP_TABLE_HTML,
      options: [
        { text: 'TP. Hồ Chí Minh nóng quanh năm và có biên độ nhiệt năm nhỏ hơn Hà Nội 9,4°C.', isCorrect: true },
        { text: 'Hà Nội có biên độ nhiệt năm nhỏ hơn TP. Hồ Chí Minh.', isCorrect: false },
        { text: 'Nhiệt độ thấp nhất trong năm của cả hai trạm đều xảy ra vào tháng 1.', isCorrect: false },
        { text: 'TP. Hồ Chí Minh có 3 tháng mùa đông nhiệt độ xuống dưới 20°C.', isCorrect: false }
      ],
      explanation: 'TP. Hồ Chí Minh có nhiệt độ các tháng đều trên 25°C, biên độ nhiệt năm chỉ 3,4°C — thấp hơn Hà Nội (12,8°C) đúng 12,8 − 3,4 = 9,4°C. Ngoài ra, tháng lạnh nhất của Hà Nội là tháng 1 (16,6°C), còn của TP. Hồ Chí Minh là tháng 12 (25,8°C).'
    },
    {
      id: 'geo_exam_12',
      exKey: 'geo_exam_mc',
      exTitle: 'Phần I: Trắc nghiệm (24 câu mới cùng chủ đề)',
      questionText: 'Câu 12. Nguyên nhân nào làm cho chế độ nước của hệ thống sông Mê Công nhìn chung điều hòa hơn hệ thống sông Hồng?',
      options: [
        { text: 'Có Biển Hồ (Tôn-lê Sáp) ở Cam-pu-chia làm hồ điều tiết tự nhiên cho dòng chảy.', isCorrect: true },
        { text: 'Mạng lưới sông Mê Công ở Việt Nam có dạng hình nan quạt.', isCorrect: false },
        { text: 'Lưu vực sông Mê Công không có mùa mưa và mùa khô.', isCorrect: false },
        { text: 'Trên sông Mê Công đoạn chảy qua Việt Nam có rất nhiều đập thủy điện lớn.', isCorrect: false }
      ],
      explanation: 'Khi mùa lũ lên cao, một phần lớn nước sông Mê Công chảy ngược vào Biển Hồ (Cam-pu-chia), giúp giảm đỉnh lũ ở hạ lưu; sang mùa cạn nước từ Biển Hồ chảy ra bổ sung cho hạ lưu nên dòng chảy điều hòa hơn.'
    },
    {
      id: 'geo_exam_13',
      exKey: 'geo_exam_mc',
      exTitle: 'Phần I: Trắc nghiệm (24 câu mới cùng chủ đề)',
      questionText: 'Câu 13. Phần lớn các sông ở khu vực miền Trung nước ta có đặc điểm nào sau đây?',
      options: [
        { text: 'Nhỏ, ngắn, dốc; mùa lũ thường lệch sang thu – đông và lũ lên nhanh, rút nhanh.', isCorrect: true },
        { text: 'Rất dài, lòng sông rộng và chảy êm đềm qua các đồng bằng châu thổ lớn.', isCorrect: false },
        { text: 'Mùa lũ tập trung chủ yếu vào tháng 1 đến tháng 4 hằng năm.', isCorrect: false },
        { text: 'Mạng lưới sông có dạng nan quạt điển hình hội tụ ở đồng bằng.', isCorrect: false }
      ],
      explanation: 'Do dải đồng bằng ven biển miền Trung hẹp ngang, dãy Trường Sơn ăn sát ra biển nên sông ngắn và dốc; kết hợp mùa mưa ở miền Trung lệch về thu – đông nên lũ lên rất nhanh và rút nhanh.'
    },
    {
      id: 'geo_exam_14',
      exKey: 'geo_exam_mc',
      exTitle: 'Phần I: Trắc nghiệm (24 câu mới cùng chủ đề)',
      questionText: 'Câu 14. Các hồ chứa nước tự nhiên và nhân tạo (như hồ Ba Bể, hồ Dầu Tiếng, hồ Hoà Bình) <strong>không</strong> đem lại lợi ích nào sau đây?',
      options: [
        { text: 'Làm gia tăng nhanh chóng hiện tượng xâm nhập mặn ở vùng cửa sông.', isCorrect: true },
        { text: 'Điều hòa dòng chảy sông, góp phần cắt lũ vào mùa mưa.', isCorrect: false },
        { text: 'Cung cấp nước cho tưới tiêu nông nghiệp, công nghiệp và sinh hoạt.', isCorrect: false },
        { text: 'Phát triển thủy điện, nuôi trồng thủy sản và du lịch sinh thái.', isCorrect: false }
      ],
      explanation: 'Hồ chứa giúp tích nước mùa lũ và xả nước bổ sung vào mùa cạn để *đẩy mặn* cho vùng hạ lưu, hoàn toàn không làm gia tăng xâm nhập mặn.'
    },
    {
      id: 'geo_exam_15',
      exKey: 'geo_exam_mc',
      exTitle: 'Phần I: Trắc nghiệm (24 câu mới cùng chủ đề)',
      questionText: 'Câu 15. Đối với đời sống và sản xuất nông nghiệp, nguồn nước ngầm có vai trò quan trọng nào sau đây?',
      options: [
        { text: 'Cung cấp nước cho sinh hoạt, tưới tiêu và công nghiệp, nhất là vào mùa khô.', isCorrect: true },
        { text: 'Trực tiếp tạo ra thủy điện công suất lớn trên các dòng sông.', isCorrect: false },
        { text: 'Làm giảm lượng mưa tự nhiên ở vùng đồng bằng ven biển.', isCorrect: false },
        { text: 'Thay thế hoàn toàn vai trò giao thông đường thủy của sông ngòi.', isCorrect: false }
      ],
      explanation: 'Nước ngầm là nguồn dự trữ nước ngọt quý giá phục vụ nước sinh hoạt, chăn nuôi, tưới tiêu cây công nghiệp/cây trồng mùa khô (như ở Tây Nguyên, Đông Nam Bộ) và hoạt động công nghiệp.'
    },
    {
      id: 'geo_exam_16',
      exKey: 'geo_exam_mc',
      exTitle: 'Phần I: Trắc nghiệm (24 câu mới cùng chủ đề)',
      questionText: 'Câu 16. Vào mùa lũ (tháng 6 – 10), nước lũ trên hệ thống sông Hồng thường dâng nhanh và tập trung mạnh ở hạ lưu chủ yếu do',
      options: [
        { text: 'mạng lưới sông có dạng nan quạt khiến nước từ nhiều phụ lưu dồn về cùng lúc.', isCorrect: true },
        { text: 'nước triều ở Biển Đông dâng cao hơn vùng núi Tây Bắc.', isCorrect: false },
        { text: 'hệ thống sông Hồng hoàn toàn không có hồ chứa điều tiết.', isCorrect: false },
        { text: 'mưa ở lưu vực sông Hồng chỉ xuất hiện vào hai tháng cuối năm.', isCorrect: false }
      ],
      explanation: 'Do các phụ lưu lớn (sông Đà, sông Lô...) cùng chảy theo hướng hội tụ về Việt Trì như nan quạt, khi mưa lớn trên diện rộng ở miền núi phía Bắc thì nước lũ tập trung rất nhanh về đồng bằng.'
    },
    {
      id: 'geo_exam_17',
      exKey: 'geo_exam_mc',
      exTitle: 'Phần I: Trắc nghiệm (24 câu mới cùng chủ đề)',
      questionText: 'Câu 17. Sự xuất hiện của một mùa đông lạnh giúp nền nông nghiệp ở Đồng bằng sông Hồng và Trung du miền núi Bắc Bộ có lợi thế đặc biệt nào?',
      options: [
        { text: 'Trồng thêm được vụ đông với các loại rau, quả ưa lạnh có giá trị kinh tế cao.', isCorrect: true },
        { text: 'Trồng các cây nhiệt đới như cao su, sầu riêng đạt sản lượng cao nhất cả nước.', isCorrect: false },
        { text: 'Không bao giờ bị ảnh hưởng bởi hiện tượng sương muối hay rét hại.', isCorrect: false },
        { text: 'Thâm canh lúa nước bốn vụ liên tiếp quanh năm không cần tưới tiêu.', isCorrect: false }
      ],
      explanation: 'Nhờ nền nhiệt hạ thấp vào mùa đông, miền Bắc phát triển mạnh vụ đông với các cây trồng cận nhiệt và ôn đới như khoai tây, su hào, cải bắp, súp lơ, cà chua, đào, mận...'
    },
    {
      id: 'geo_exam_18',
      exKey: 'geo_exam_mc',
      exTitle: 'Phần I: Trắc nghiệm (24 câu mới cùng chủ đề)',
      questionText: 'Câu 18. Bên cạnh những thuận lợi, khí hậu nhiệt đới ẩm gió mùa gây khó khăn chủ yếu nào cho sản xuất nông nghiệp nước ta?',
      options: [
        { text: 'Nhiều thiên tai (bão, lũ lụt, hạn hán, rét hại) và sâu bệnh dễ phát sinh, lây lan.', isCorrect: true },
        { text: 'Lượng nhiệt và ánh sáng quá ít khiến cây trồng nhiệt đới không thể sinh trưởng.', isCorrect: false },
        { text: 'Đất nông nghiệp quanh năm bị đóng băng hoàn toàn vào mùa đông.', isCorrect: false },
        { text: 'Không thể trồng được cây lương thực như lúa gạo và ngô.', isCorrect: false }
      ],
      explanation: 'Tính chất nóng ẩm và diễn biến thất thường của thời tiết tạo điều kiện cho sâu bệnh, nấm mốc phát triển, đồng thời bão, lũ, hạn hán, rét đậm rét hại gây thiệt hại lớn cho mùa màng và vật nuôi.'
    },
    {
      id: 'geo_exam_19',
      exKey: 'geo_exam_mc',
      exTitle: 'Phần I: Trắc nghiệm (24 câu mới cùng chủ đề)',
      questionText: 'Câu 19. Điểm du lịch nghỉ dưỡng nổi tiếng nào ở Tây Nguyên có khí hậu mát mẻ quanh năm nhờ nằm trên cao nguyên cao khoảng 1 500 m?',
      options: [
        { text: 'Đà Lạt (Lâm Đồng).', isCorrect: true },
        { text: 'Mũi Né (Bình Thuận).', isCorrect: false },
        { text: 'Vũng Tàu (Bà Rịa – Vũng Tàu).', isCorrect: false },
        { text: 'Phú Quốc (Kiên Giang).', isCorrect: false }
      ],
      explanation: 'Đà Lạt nằm trên cao nguyên Lâm Viên ở độ cao khoảng 1 500 m nên khí hậu mát mẻ, ôn hòa quanh năm, rất thuận lợi phát triển du lịch nghỉ dưỡng và lễ hội hoa.'
    },
    {
      id: 'geo_exam_20',
      exKey: 'geo_exam_mc',
      exTitle: 'Phần I: Trắc nghiệm (24 câu mới cùng chủ đề)',
      questionText: 'Câu 20. So với miền Bắc, hoạt động du lịch biển ở Duyên hải Nam Trung Bộ và Nam Bộ có thuận lợi hơn ở điểm nào?',
      options: [
        { text: 'Khí hậu ấm nóng quanh năm nên có thể khai thác du lịch biển hầu như suốt cả năm.', isCorrect: true },
        { text: 'Có mùa đông rất lạnh để thu hút khách trượt tuyết ven biển.', isCorrect: false },
        { text: 'Chỉ tắm biển được vào 3 tháng mùa hạ từ tháng 6 đến tháng 8.', isCorrect: false },
        { text: 'Không chịu bất kì ảnh hưởng nào của thời tiết mưa bão.', isCorrect: false }
      ],
      explanation: 'Từ Đà Nẵng trở vào Nam, nhiệt độ không khí và nước biển ấm quanh năm (không có mùa đông lạnh như miền Bắc) nên du lịch biển (Nha Trang, Mũi Né, Vũng Tàu, Phú Quốc...) hoạt động gần như quanh năm.'
    },
    {
      id: 'geo_exam_21',
      exKey: 'geo_exam_mc',
      exTitle: 'Phần I: Trắc nghiệm (24 câu mới cùng chủ đề)',
      questionText: 'Câu 21. Hệ thống hồ chứa thủy điện trên lưu vực sông Đồng Nai vừa phát điện, vừa cấp nước sinh hoạt, công nghiệp, tưới tiêu và đẩy mặn vùng hạ du là ví dụ về',
      options: [
        { text: 'việc sử dụng tổng hợp tài nguyên nước ở một lưu vực sông.', isCorrect: true },
        { text: 'việc khai thác thủy điện đơn mục đích không cần bảo vệ nước.', isCorrect: false },
        { text: 'biện pháp làm tăng cường độ lũ quét ở miền núi.', isCorrect: false },
        { text: 'quá trình bồi tụ tự nhiên không có sự can thiệp của con người.', isCorrect: false }
      ],
      explanation: 'Sử dụng tổng hợp tài nguyên nước nghĩa là khai thác đồng thời nhiều giá trị của dòng sông (thủy điện, thủy lợi, cấp nước sinh hoạt – công nghiệp, giao thông, du lịch, đẩy mặn và điều tiết lũ) một cách hài hòa và bền vững.'
    },
    {
      id: 'geo_exam_22',
      exKey: 'geo_exam_mc',
      exTitle: 'Phần I: Trắc nghiệm (24 câu mới cùng chủ đề)',
      questionText: 'Câu 22. Giải pháp phù hợp và hiệu quả nhất để ứng phó với tình trạng xâm nhập mặn vào mùa khô ở Đồng bằng sông Cửu Long là',
      options: [
        { text: 'xây dựng hệ thống cống ngăn mặn, hồ trữ nước ngọt và chuyển đổi giống cây chịu mặn.', isCorrect: true },
        { text: 'bơm toàn bộ nước ngầm lên mặt đất để thay thế nước sông.', isCorrect: false },
        { text: 'phá bỏ toàn bộ rừng ngập mặn ven biển để mở rộng ruộng lúa.', isCorrect: false },
        { text: 'chỉ sản xuất nông nghiệp vào những tháng khô hạn nhất.', isCorrect: false }
      ],
      explanation: 'Xây dựng công trình ngăn mặn – giữ ngọt, trữ nước ngọt phục vụ sinh hoạt – sản xuất, điều chỉnh lịch thời vụ và sử dụng giống cây/vật nuôi thích nghi là các giải pháp bền vững giúp giảm thiểu thiệt hại do xâm nhập mặn.'
    },
    {
      id: 'geo_exam_23',
      exKey: 'geo_exam_mc',
      exTitle: 'Phần I: Trắc nghiệm (24 câu mới cùng chủ đề)',
      questionText: 'Câu 23. Dưới tác động của biến đổi khí hậu, vào thời kì ít mưa ở nước ta, nguồn nước ngày càng khan hiếm hơn chủ yếu vì',
      options: [
        { text: 'nhiệt độ tăng làm lượng nước bốc hơi mạnh hơn trong khi lượng mưa giảm.', isCorrect: true },
        { text: 'lượng nước băng tuyết tan trên các đồng bằng tăng đột biến.', isCorrect: false },
        { text: 'tất cả các sông đều đổi hướng chảy từ biển vào đất liền.', isCorrect: false },
        { text: 'độ ẩm không khí tăng cao khiến nước không thể bốc hơi.', isCorrect: false }
      ],
      explanation: 'Biến đổi khí hậu làm nền nhiệt độ tăng lên khiến quá trình bốc hơi diễn ra mạnh mẽ hơn; kết hợp lượng mưa giảm trong mùa khô làm hụt dòng chảy sông ngòi, hạ thấp mực nước hồ chứa và tăng nguy cơ thiếu nước nghiêm trọng.'
    },
    {
      id: 'geo_exam_24',
      exKey: 'geo_exam_mc',
      exTitle: 'Phần I: Trắc nghiệm (24 câu mới cùng chủ đề)',
      questionText: 'Câu 24. Nếu mực nước biển dâng do biến đổi khí hậu, vùng nào ở nước ta chịu nguy cơ ngập lụt và nhiễm mặn nặng nề nhất?',
      options: [
        { text: 'Đồng bằng sông Cửu Long và các vùng đồng bằng trũng thấp ven biển.', isCorrect: true },
        { text: 'Vùng núi cao Hoàng Liên Sơn ở Tây Bắc.', isCorrect: false },
        { text: 'Các cao nguyên ba-zan có độ cao trên 800 m ở Tây Nguyên.', isCorrect: false },
        { text: 'Vùng núi đá vôi biên giới phía Bắc.', isCorrect: false }
      ],
      explanation: 'Đồng bằng sông Cửu Long có địa hình rất thấp và bằng phẳng, ba mặt giáp biển nên nếu mực nước biển dâng cao do biến đổi khí hậu sẽ chịu tác động nặng nề nhất về ngập lụt và xâm nhập mặn.'
    },

    // --- PHẦN II: 2 CÂU TỰ LUẬN VẬN DỤNG & TRỌNG TÂM ---
    {
      id: 'geo_exam_essay_1',
      exKey: 'geo_exam_essay',
      exTitle: 'Phần II: Tự luận (Câu 1)',
      type: 'keypoint_checklist',
      questionText: 'Câu 1. Trình bày đặc điểm địa hình đồng bằng sông Hồng (vai trò bồi tụ phù sa vùng ngoài đê) và giải thích vì sao cần khai thác, sử dụng hợp lí, tiết kiệm tài nguyên khoáng sản.',
      totalPoints: 2,
      keypoints: [
        {
          pointNum: 1,
          title: 'Ý 1: Đặc điểm đồng bằng sông Hồng & vùng ngoài đê',
          template: 'Đồng bằng sông Hồng có diện tích khoảng 15 000 km², nổi bật với hệ thống {k1} chia cắt bề mặt thành nhiều ô trũng trong đê. Vùng {k2} vẫn được bồi tụ phù sa hằng năm nên đất đai rất màu mỡ.',
          slots: [
            { id: 'k1', expected: 'đê điều ngăn lũ', options: ['đê điều ngăn lũ', 'kênh rạch chằng chịt không đê', 'đồi núi đá vôi cao'] },
            { id: 'k2', expected: 'ngoài đê', options: ['ngoài đê', 'trong đê', 'ô trũng'] }
          ]
        },
        {
          pointNum: 2,
          title: 'Ý 2: Vì sao phải khai thác, sử dụng hợp lí, tiết kiệm khoáng sản',
          template: 'Khoáng sản là tài nguyên {k3}, thời gian hình thành hàng triệu năm; phần lớn các mỏ ở nước ta có trữ lượng {k4}. Khai thác hợp lí giúp tránh cạn kiệt và giảm thiểu {k5}.',
          slots: [
            { id: 'k3', expected: 'không thể phục hồi', options: ['không thể phục hồi', 'vô tận không bao giờ hết', 'tái tạo lại sau vài tháng'] },
            { id: 'k4', expected: 'vừa và nhỏ', options: ['vừa và nhỏ', 'siêu lớn đồng đều cả nước', 'rất dễ khai thác ngoài trời'] },
            { id: 'k5', expected: 'ô nhiễm môi trường', options: ['ô nhiễm môi trường', 'sản lượng công nghiệp', 'tỉ lệ che phủ rừng'] }
          ]
        }
      ],
      fullSolution: '• <strong>Đặc điểm Đồng bằng sông Hồng:</strong> Là đồng bằng châu thổ lớn thứ hai cả nước (~15 000 km²), được bồi tụ bởi phù sa hệ thống sông Hồng và sông Thái Bình. Điểm đặc trưng là hệ thống đê ngăn lũ dài hàng nghìn km: vùng <em>trong đê</em> không được bồi đắp phù sa hằng năm nên bị chia cắt thành các ô trũng; vùng <em>ngoài đê</em> hằng năm vẫn nhận phù sa bồi tụ nên đất đai màu mỡ.<br>• <strong>Nguyên nhân cần sử dụng hợp lí, tiết kiệm khoáng sản:</strong><br>  - Khoáng sản là tài nguyên không thể phục hồi, hình thành trong hàng triệu năm.<br>  - Phần lớn các mỏ ở nước ta có quy mô vừa và nhỏ, phân bố rải rác.<br>  - Nếu khai thác lãng phí, bừa bãi sẽ nhanh chóng cạn kiệt nguồn lực phát triển công nghiệp, đồng thời gây ô nhiễm môi trường, xói mòn và sạt lở đất.'
    },
    {
      id: 'geo_exam_essay_2',
      exKey: 'geo_exam_essay',
      exTitle: 'Phần II: Tự luận (Câu 2)',
      type: 'keypoint_checklist',
      questionText: 'Câu 2. Phân tích ảnh hưởng của khí hậu đến sản xuất nông nghiệp, du lịch và nêu tác động của biến đổi khí hậu đối với nguồn nước ở nước ta (có ví dụ sử dụng tổng hợp tài nguyên nước ở một lưu vực sông).',
      totalPoints: 3,
      keypoints: [
        {
          pointNum: 1,
          title: 'Ý 1: Ảnh hưởng của khí hậu đến nông nghiệp',
          template: 'Khí hậu nhiệt đới ẩm gió mùa giúp cây trồng phát triển {k1}; phân hóa Bắc – Nam tạo ra cơ cấu cây trồng đa dạng, miền Bắc trồng được {k2}. Khó khăn là bão, lũ, hạn hán, rét hại và sâu bệnh.',
          slots: [
            { id: 'k1', expected: 'quanh năm, thâm canh tăng vụ', options: ['quanh năm, thâm canh tăng vụ', 'chỉ duy nhất 3 tháng mùa hạ', 'hoàn toàn phụ thuộc vào tuyết tan'] },
            { id: 'k2', expected: 'rau quả cận nhiệt và ôn đới', options: ['rau quả cận nhiệt và ôn đới', 'cây công nghiệp nhiệt đới chịu hạn tốt nhất', 'chỉ riêng cây cao su và hồ tiêu'] }
          ]
        },
        {
          pointNum: 2,
          title: 'Ý 2: Vai trò của khí hậu đối với du lịch',
          template: 'Vùng núi cao khí hậu mát mẻ phát triển du lịch nghỉ dưỡng (như Sa Pa, Tam Đảo, Đà Lạt). Khí hậu phân hóa khiến du lịch biển miền Bắc tập trung vào {k3}, còn miền Nam thuận lợi {k4}.',
          slots: [
            { id: 'k3', expected: 'mùa hạ', options: ['mùa hạ', 'mùa đông', 'quanh năm'] },
            { id: 'k4', expected: 'quanh năm', options: ['quanh năm', 'chỉ vào tháng 1', 'chỉ 2 tháng mùa thu'] }
          ]
        },
        {
          pointNum: 3,
          title: 'Ý 3: Tác động BĐKH đến nguồn nước & sử dụng tổng hợp tài nguyên nước',
          template: 'Biến đổi khí hậu làm nhiệt độ tăng, {k5} mạnh và thiếu nước trong thời kì ít mưa; gia tăng lũ lụt và xâm nhập mặn. Cần sử dụng tổng hợp tài nguyên nước (ví dụ lưu vực {k6} vừa phát điện, tưới tiêu, cấp nước sinh hoạt và đẩy mặn).',
          slots: [
            { id: 'k5', expected: 'nước bốc hơi', options: ['nước bốc hơi', 'băng tuyết tích tụ', 'mực nước ngầm dâng'] },
            { id: 'k6', expected: 'sông Đồng Nai hoặc sông Hồng', options: ['sông Đồng Nai hoặc sông Hồng', 'sông Hương chỉ để du lịch', 'các ao hồ nhỏ tách biệt'] }
          ]
        }
      ],
      fullSolution: '• <strong>Ảnh hưởng đến nông nghiệp:</strong> Nền nhiệt ẩm dồi dào cho phép sản xuất nông nghiệp quanh năm, tăng vụ; sự phân hóa theo mùa và theo chiều Bắc – Nam giúp cơ cấu cây trồng đa dạng (vụ đông ở miền Bắc trồng rau củ cận nhiệt/ôn đới; miền Nam phát triển cây nhiệt đới như lúa, cao su, cà phê, sầu riêng). Tuy nhiên thiên tai (bão, lũ lụt, hạn hán, rét hại) và sâu bệnh gây nhiều rủi ro.<br>• <strong>Ảnh hưởng đến du lịch:</strong> Các vùng núi cao mát mẻ hình thành điểm nghỉ dưỡng nổi tiếng (Sa Pa, Tam Đảo, Bà Nà, Đà Lạt); khí hậu phân hóa tạo mùa vụ du lịch biển rõ rệt (miền Bắc chủ yếu vào mùa hạ, miền Trung và Nam hoạt động quanh năm).<br>• <strong>Tác động BĐKH & sử dụng tổng hợp nước:</strong> Nhiệt độ tăng làm bốc hơi mạnh, gây thiếu nước trầm trọng vào mùa khô, đồng thời gia tăng lũ lụt và xâm nhập mặn ven biển. Do đó cần sử dụng tổng hợp tài nguyên nước ở các lưu vực sông (ví dụ: hệ thống hồ Hòa Bình, Sơn La trên lưu vực sông Hồng hay hồ Trị An, Dầu Tiếng trên lưu vực sông Đồng Nai vừa phát điện, chống lũ, vừa cung cấp nước tưới, sinh hoạt và đẩy mặn hạ lưu).'
    }
  ];
})();
