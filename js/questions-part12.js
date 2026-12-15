// Bài 12: Nấm da (30 câu)
export const QUESTIONS_PART_12 = [
  {
    id: 'dl-b12-01',
    lesson: 12,
    type: 'recall',
    question: 'Nấm da do nhóm Dermatophytes (Epidermophyton, Trichophyton, Microsporum) sống ở lớp nào và KHÔNG gây bệnh ở đâu?',
    options: [
      'Sống ở lớp sừng chết của da, lông, tóc, móng; KHÔNG gây bệnh ở niêm mạc (miệng, âm đạo, niệu đạo)',
      'Sống ở lớp hạ bì và gây bệnh chủ yếu ở niêm mạc miệng',
      'Sống trong máu và gây nhiễm trùng huyết ở người khỏe mạnh',
      'Chỉ sống ở niêm mạc ruột'
    ],
    answer: 0,
    explanation: 'Dermatophytes sống và phát triển ở lớp sừng chết nên chỉ gây bệnh ở da và phần phụ (lông, tóc, móng), không gây bệnh ở niêm mạc.'
  },
  {
    id: 'dl-b12-02',
    lesson: 12,
    type: 'recall',
    question: 'Tại sao trẻ em dưới 13 tuổi dễ mắc bệnh nấm tóc hơn người lớn?',
    options: [
      'Vì ở người lớn tóc có tiết ra chất acid undecylenic có tác dụng kháng nấm',
      'Vì trẻ em có pH da kiềm tính hơn người lớn 10 lần',
      'Vì người lớn không có lớp sừng ở da đầu',
      'Vì trẻ em không có tuyến bã'
    ],
    answer: 0,
    explanation: 'Trẻ em < 13 tuổi dễ bị nấm tóc hơn người lớn vì ở người lớn da đầu/tóc tiết ra acid undecylenic có tác dụng kháng nấm.'
  },
  {
    id: 'dl-b12-03',
    lesson: 12,
    type: 'recall',
    question: 'Điều kiện nhiệt độ, độ ẩm và pH tối ưu cho vi nấm da phát triển là:',
    options: [
      'Nhiệt độ 25 – 27°C, ẩm ướt, pH 5,8 – 6,8',
      'Nhiệt độ 60°C, khô ráo, pH 2,0',
      'Nhiệt độ 4°C, pH 9,0',
      'Nhiệt độ 100°C'
    ],
    answer: 0,
    explanation: 'Nấm phát triển tốt nhất ở 25–27°C, ẩm ướt, pH 5,8–6,8 (da bình thường có pH acid ~4,5–5,5 giúp bảo vệ). Có thể diệt sợi nấm bằng luộc 80–100°C trong 5–7 phút hoặc phơi nắng.'
  },
  {
    id: 'dl-b12-04',
    lesson: 12,
    type: 'lab',
    question: 'Trong phòng tối, chiếu Đèn Wood (tia tử ngoại bước sóng 365 nm) cho kết quả phát huỳnh quang ĐẶC TRƯNG nào sau đây?',
    options: [
      'Lang ben: vàng / vàng xanh; Nấm tóc Microsporum: xanh lá cây; Erythrasma: đỏ/hồng cam; Pseudomonas: vàng xanh',
      'Nấm thân Dermatophytes phát huỳnh quang đỏ rực',
      'Tất cả các loại nấm tóc đều phát huỳnh quang màu tím',
      'Lang ben không bao giờ phát huỳnh quang dưới đèn Wood'
    ],
    answer: 0,
    explanation: 'Đèn Wood 365 nm: M. audouinii/M. canis phát huỳnh quang xanh lá cây; Lang ben phát huỳnh quang vàng/vàng xanh; Erythrasma phát màu hồng cam/đỏ san hô; Nấm thân Dermatophytes không phát quang.'
  },
  {
    id: 'dl-b12-05',
    lesson: 12,
    type: 'lab',
    question: 'Xét nghiệm thông dụng nhất, nhanh và dễ thực hiện để chẩn đoán xác định vi nấm cạn là:',
    options: [
      'Cạo vảy tại rìa sang thương, nhỏ dung dịch KOH 20% và soi tươi trực tiếp dưới kính hiển vi',
      'Sinh thiết da nhuộm PAS',
      'Định lượng IgE huyết thanh',
      'Làm phản ứng VDRL'
    ],
    answer: 0,
    explanation: 'Soi tươi với KOH 20% (cạo vảy tại rìa sang thương) là phương pháp thông dụng, nhanh nhất; muốn định danh loài cụ thể mới cấy trên môi trường Sabouraud.'
  },
  {
    id: 'dl-b12-06',
    lesson: 12,
    type: 'clinical',
    question: 'So sánh Nấm tóc do Microsporum audouinii (nguồn người) và M. canis (nguồn súc vật):',
    options: [
      'Cả hai đều phát huỳnh quang xanh lá dưới đèn Wood; M. audouinii cần cho trẻ nghỉ học để tránh lây, còn M. canis tự khỏi và không cần nghỉ học',
      'M. audouinii gây rụng tóc có sẹo vĩnh viễn',
      'M. canis không phát huỳnh quang dưới đèn Wood',
      'Cả hai đều chỉ gặp ở người già'
    ],
    answer: 0,
    explanation: 'M. audouinii (lây từ người, 4–6 đám rụng tóc ít viêm, vảy xám mịn, đèn Wood xanh lá) cần nghỉ học tránh lây; M. canis (từ chó mèo, kèm viêm quanh tổn thương, đèn Wood xanh lá) không cần nghỉ học.'
  },
  {
    id: 'dl-b12-07',
    lesson: 12,
    type: 'clinical',
    question: 'Nấm tóc do Trichophyton violaceum có đặc điểm nhận diện nào?',
    options: [
      'Tóc thường gãy sát da đầu tạo thành "chấm đen", KHÔNG phát huỳnh quang xanh lá dưới đèn Wood',
      'Phát huỳnh quang đỏ san hô dưới đèn Wood',
      'Gây rụng tóc nhẵn bóng không vảy (Pelade)',
      'Chỉ gặp ở vùng râu'
    ],
    answer: 0,
    explanation: 'T. violaceum gây tổn thương nhỏ tròn nhiều đám, vảy trắng đục, tóc gãy sát da đầu tạo chấm đen và không phát huỳnh quang dưới đèn Wood.'
  },
  {
    id: 'dl-b12-08',
    lesson: 12,
    type: 'clinical',
    question: 'Nấm da đầu viêm mủ nặng (Kerion) thường do chủng nào gây ra và có biểu hiện gì?',
    options: [
      'Do T. mentagrophytes (nguồn súc vật): mảng tròn 3–5 cm gồ viêm nặng, mủ chảy ra ở lỗ chân tóc, tóc rụng dễ',
      'Do Malassezia furfur',
      'Do Candida albicans',
      'Do Epidermophyton floccosum'
    ],
    answer: 0,
    explanation: 'Kerion (nấm da đầu viêm) do T. mentagrophytes gây mảng viêm nề chảy mủ từ lỗ chân tóc, điều trị cần phối hợp kháng sinh và corticoid toàn thân (1 mg/kg/ngày) bên cạnh thuốc kháng nấm.'
  },
  {
    id: 'dl-b12-09',
    lesson: 12,
    type: 'clinical',
    question: 'Bệnh nấm tóc Favus (gây rụng tóc khu trú CÓ SẸO) do chủng nấm nào gây ra?',
    options: [
      'Trichophyton schoenleinii',
      'Microsporum canis',
      'Trichophyton rubrum',
      'Pityrosporum orbiculaire'
    ],
    answer: 0,
    explanation: 'Bệnh Favus do T. schoenleinii gây dày vảy (mã) màu vàng lõm hình đĩa chén (mỗi rãnh hôi), gây rụng tóc khu trú CÓ SẸO vĩnh viễn.'
  },
  {
    id: 'dl-b12-10',
    lesson: 12,
    type: 'clinical',
    question: 'Đặc điểm lâm sàng điển hình của Nấm thân (Tinea corporis / hắc lào / lác) là:',
    options: [
      'Mảng hồng ban hình tròn hoặc đa cung, giới hạn rõ, bờ viền nổi gờ có mụn nước và vảy, tiến triển ly tâm, trung tâm có xu hướng lành',
      'Mảng trắng bạc như mica ở mặt duỗi, cạo có giọt sương máu',
      'Dát hồng nhạt không vảy không ngứa ở thân mình',
      'Mụn mủ rải rác không bờ'
    ],
    answer: 0,
    explanation: 'Nấm thân điển hình là mảng hồng ban tròn/đa cung tiến triển ly tâm, bờ viền có mụn nước và vảy, trung tâm nhạt màu/lành, ngứa nhiều khi ra mồ hôi và nắng.'
  },
  {
    id: 'dl-b12-11',
    lesson: 12,
    type: 'diagnosis',
    question: 'Khi chẩn đoán phân biệt Nấm bẹn (Tinea cruris) với Erythrasma và nhiễm Candida vùng bẹn, dấu hiệu nào giúp phân biệt?',
    options: [
      'Erythrasma không có mụn nước ở bờ và phát màu ĐỎ SAN HÔ dưới đèn Wood; Candida ẩm ướt, có mụn mủ và tổn thương vệ tinh',
      'Nấm bẹn luôn có tổn thương vệ tinh và mủ',
      'Erythrasma soi KOH thấy sợi tơ nấm có vách ngăn',
      'Candida phát huỳnh quang xanh lá dưới đèn Wood'
    ],
    answer: 0,
    explanation: 'Nấm bẹn (T. rubrum, T. mentagrophytes, E. floccosum) bờ có mụn nước ly tâm, KOH có sợi tơ nấm vách ngăn; Erythrasma phát màu đỏ san hô/hồng cam dưới đèn Wood; Candida ẩm ướt, có mụn mủ và tổn thương vệ tinh.'
  },
  {
    id: 'dl-b12-12',
    lesson: 12,
    type: 'clinical',
    question: 'Vị trí kẽ ngón chân nào hay bị Nấm kẽ nhất?',
    options: [
      'Kẽ ngón 1 – 2',
      'Kẽ ngón 4 – 5 (do kín và ẩm ướt nhất)',
      'Kẽ ngón 2 – 3',
      'Chỉ ở gót chân'
    ],
    answer: 1,
    explanation: 'Nấm bàn chân dạng kẽ hay gặp nhất ở kẽ ngón 4–5 do kín, ẩm ướt (da trắng mủn, nứt, có thể bội nhiễm vi trùng).'
  },
  {
    id: 'dl-b12-13',
    lesson: 12,
    type: 'clinical',
    question: 'So sánh biểu hiện Nấm móng do Dermatophytes (T. rubrum) và Nấm móng do Candida:',
    options: [
      'T. rubrum bắt đầu từ bờ xa/gốc xa móng, không viêm quanh móng nhiều; Candida hay gặp ở móng tay hơn móng chân và thường gây VIÊM QUANH MÓNG ăn từ gốc ra',
      'Candida không bao giờ gây viêm quanh móng',
      'T. rubrum chỉ gặp ở móng tay',
      'Cả hai đều có hình ảnh giống hệt nhau'
    ],
    answer: 0,
    explanation: 'Nấm móng do T. rubrum bắt đầu ở gốc xa móng làm móng vàng đục, dày, bong; còn Candida hay gặp ở móng tay với biểu hiện viêm quanh móng, ăn từ gốc móng ra.'
  },
  {
    id: 'dl-b12-14',
    lesson: 12,
    type: 'clinical',
    question: 'Biểu hiện của nhiễm nấm Candida ở niêm mạc miệng thường gặp ở trẻ sơ sinh và người suy giảm miễn dịch là:',
    options: [
      'Tưa (đẹn sữa), chốc mép, lưỡi đen',
      'Ban đào không ngứa',
      'Săng nền cứng không đau',
      'Vảy nến niêm mạc'
    ],
    answer: 0,
    explanation: 'Candida niêm mạc miệng gây tưa (đẹn sữa), chốc mép, lưỡi đen; ở sinh dục gây viêm âm hộ-âm đạo, viêm bao quy đầu.'
  },
  {
    id: 'dl-b12-15',
    lesson: 12,
    type: 'recall',
    question: 'Tác nhân gây bệnh Lang ben là loại nấm nào?',
    options: [
      'Pityrosporum orbiculaire (Malassezia furfur) — một loại nấm ưa lipid',
      'Trichophyton rubrum',
      'Candida albicans',
      'Aspergillus fumigatus'
    ],
    answer: 0,
    explanation: 'Lang ben do nấm ưa lipid Pityrosporum orbiculaire (Malassezia furfur), rất phổ biến ở thanh thiếu niên và người lớn vùng nhiệt đới.'
  },
  {
    id: 'dl-b12-16',
    lesson: 12,
    type: 'clinical',
    question: 'Vị trí nào trên cơ thể KHÔNG bao giờ bị tổn thương trong bệnh Lang ben?',
    options: [
      'Ngực và lưng',
      'Cổ và cánh tay',
      'Lòng bàn tay và lòng bàn chân (và niêm mạc)',
      'Vùng mặt'
    ],
    answer: 2,
    explanation: 'Lang ben phân bố ở ngực, cổ, lưng, cánh tay... nhưng không bao giờ bị ở lòng bàn tay, bàn chân và niêm mạc (do là nấm ưa lipid mà lòng bàn tay/chân không có tuyến bã).'
  },
  {
    id: 'dl-b12-17',
    lesson: 12,
    type: 'clinical',
    question: 'Dấu hiệu lâm sàng và hình ảnh soi tươi KOH đặc trưng của bệnh Lang ben là:',
    options: [
      'Dấu hiệu vò bào (cạo có vảy mịn) + Soi KOH thấy sợi nấm ngắn và nhiều bào tử tụ thành "chùm nho"',
      'Nghiệm pháp Brocq (+) + Sợi tơ nấm có vách ngăn dài',
      'Dấu Nikolsky (+)',
      'Tế bào gai lệch hình'
    ],
    answer: 0,
    explanation: 'Lang ben có dát màu cà phê sữa hoặc giảm sắc tố, cạo có vảy mịn (dấu hiệu vò bào), đèn Wood huỳnh quang vàng xanh, soi KOH thấy sợi nấm và bào tử tụ thành chùm nho.'
  },
  {
    id: 'dl-b12-18',
    lesson: 12,
    type: 'treatment',
    question: 'Thuốc kháng nấm nào sau đây CHỈ có tác dụng trên Nấm men (Candida), KHÔNG có tác dụng trên Dermatophytes và Lang ben?',
    options: [
      'Nystatin (và Amphotericin B)',
      'Ketoconazole',
      'Clotrimazole',
      'Terbinafine'
    ],
    answer: 0,
    explanation: 'Theo bảng thuốc bài giảng, Polyene (Nystatin, Amphotericin B) chỉ tác dụng trên nấm men (Candida), âm tính (-) với Dermatophytes và Lang ben.'
  },
  {
    id: 'dl-b12-19',
    lesson: 12,
    type: 'treatment',
    question: 'Thuốc kháng nấm nào sau đây CHỈ tác dụng trên Dermatophytes, KHÔNG có tác dụng trên Candida và Lang ben?',
    options: [
      'Griseofulvin và Tolnaftate',
      'Fluconazole',
      'Itraconazole',
      'Miconazole'
    ],
    answer: 0,
    explanation: 'Griseofulvin và Tolnaftate chỉ có tác dụng trên Dermatophytes, không tác dụng trên nấm men (Candida) và Lang ben.'
  },
  {
    id: 'dl-b12-20',
    lesson: 12,
    type: 'treatment',
    question: 'Thuốc nào sau đây có tác dụng trên Lang ben nhưng KHÔNG tác dụng trên Dermatophytes và nấm men?',
    options: [
      'Selenium sulfide',
      'Ketoconazole',
      'Terbinafine',
      'Ciclopiroxalamine'
    ],
    answer: 0,
    explanation: 'Selenium sulfide (dạng dầu gội) chỉ tác dụng trên Lang ben; còn nhóm Imidazole/Triazole (Ketoconazol, Clotrimazol, Itraconazol, Fluconazol) phổ rộng cả 3 nhóm.'
  },
  {
    id: 'dl-b12-21',
    lesson: 12,
    type: 'treatment',
    question: 'Thời gian điều trị Nấm móng bằng Ketoconazol đường uống kết hợp cạo/bôi thuốc tại chỗ theo bài giảng là:',
    options: [
      '2 tuần cho cả tay và chân',
      '8 tháng đối với nấm móng tay và 18 tháng đối với nấm móng chân',
      '1 tháng cho móng tay và 2 tháng cho móng chân',
      '3 ngày'
    ],
    answer: 1,
    explanation: 'Điều trị nấm móng cần thời gian dài do móng mọc chậm: 8 tháng với nấm móng tay và 18 tháng với nấm móng chân (Lamisil/Terbinafine có thể rút ngắn thời gian).'
  },
  {
    id: 'dl-b12-22',
    lesson: 12,
    type: 'treatment',
    question: 'Khi điều trị tổn thương niêm mạc miệng/sinh dục do nấm Candida, bước rửa trước khi bôi thuốc chống nấm (Nystatin, Daktarin...) là dùng dung dịch gì?',
    options: [
      'Dung dịch Bicarbonate để trung hòa môi trường',
      'Dung dịch acid acetic đậm đặc',
      'Cồn 70 độ',
      'Dung dịch ASA'
    ],
    answer: 0,
    explanation: 'Với Candida niêm mạc, rửa bằng dung dịch Bicarbonate để trung hòa môi trường (kiềm hóa nhẹ, bất lợi cho Candida) rồi bôi dung dịch Nystatin, Amphotericin hoặc Daktarin.'
  },
  {
    id: 'dl-b12-23',
    lesson: 12,
    type: 'treatment',
    question: 'Do bệnh Lang ben rất hay tái phát, sau khi sang thương đã khỏi trên lâm sàng cần tiếp tục điều trị thêm bao lâu?',
    options: [
      'Phải điều trị thêm 2 tuần nữa sau khi khỏi',
      'Ngưng thuốc ngay lập tức',
      'Điều trị thêm 2 năm',
      'Không cần bôi thuốc lại bao giờ'
    ],
    answer: 0,
    explanation: 'Lang ben hay tái phát nên phải điều trị tiếp 2 tuần nữa sau khi đã khỏi (gội Selenium sulfide/Nizoral, bôi Imidazole 2 lần/ngày × 2–3 tuần, hoặc Ketoconazol 200 mg/ngày × 1–2 tuần).'
  },
  {
    id: 'dl-b12-24',
    lesson: 12,
    type: 'treatment',
    question: 'Thuốc bôi cổ điển BSI, ASA có nhược điểm gì khiến ngày nay ít được sử dụng trong điều trị nấm thân?',
    options: [
      'Gây xót, bỏng và kích ứng da',
      'Giá quá đắt',
      'Không có tác dụng diệt nấm',
      'Gây rụng tóc vĩnh viễn'
    ],
    answer: 0,
    explanation: 'BSI và ASA có tác dụng bạt sừng diệt nấm nhưng gây xót, bỏng da nên ngày nay ít dùng, ưu tiên dẫn xuất Imidazole.'
  },
  {
    id: 'dl-b12-25',
    lesson: 12,
    type: 'clinical',
    question: 'Hiện tượng "Nấm mặt" (Tinea faciei) thường hay bị chẩn đoán nhầm vì tổn thương ít điển hình. Yếu tố nào hay gặp nhất gây ra tình trạng này?',
    options: [
      'Bệnh nhân thoa corticoid tại chỗ kéo dài (làm mờ bờ viền và biến dạng sang thương nấm)',
      'Bệnh nhân rửa mặt bằng nước lạnh',
      'Bệnh nhân uống nhiều vitamin C',
      'Bệnh nhân bị thiếu máu'
    ],
    answer: 0,
    explanation: 'Nấm mặt thường gặp ở người thoa corticoid kéo dài (làm tổn thương không điển hình, mất bờ viền rõ) hoặc tiếp xúc súc vật.'
  },
  {
    id: 'dl-b12-26',
    lesson: 12,
    type: 'diagnosis',
    question: 'Khi bệnh nhân có tổn thương vùng mặt nghi Nấm mặt, cần chẩn đoán phân biệt với các bệnh nào?',
    options: [
      'Viêm da tiết bã, viêm da tiếp xúc, lupus đỏ và nhạy cảm ánh sáng',
      'Chỉ phân biệt với ghẻ Na Uy',
      'Chỉ phân biệt với lậu',
      'Chỉ phân biệt với bạch biến'
    ],
    answer: 0,
    explanation: 'Nấm mặt cần phân biệt với viêm da tiết bã (rãnh mũi má, vảy mỡ), viêm da tiếp xúc (tiến triển nhanh, nấm (-)), lupus đỏ (teo da, tăng sừng diềm, vượng khi ra nắng) và nhạy cảm ánh sáng.'
  },
  {
    id: 'dl-b12-27',
    lesson: 12,
    type: 'recall',
    question: 'Yếu tố bệnh lý nào sau đây làm tăng nguy cơ nhiễm nấm da và nấm Candida?',
    options: [
      'Đái tháo đường, dùng kháng sinh kéo dài, dùng corticoid/thuốc ức chế miễn dịch, HIV/AIDS, giảm bạch cầu hạt',
      'Chỉ gặp ở người tập thể dục đều đặn',
      'Thiếu vitamin A nhẹ',
      'Huyết áp thấp'
    ],
    answer: 0,
    explanation: 'Bệnh nấm tăng rõ rệt ở người đái tháo đường, dùng kháng sinh phổ rộng, corticoid/ức chế miễn dịch kéo dài, ung thư, HIV/AIDS, giảm bạch cầu hạt.'
  },
  {
    id: 'dl-b12-28',
    lesson: 12,
    type: 'recall',
    question: 'Khoảng pH sinh lý bình thường của da giúp chống đỡ sự xâm nhập của vi khuẩn và vi nấm là:',
    options: [
      'pH 4,5 – 5,5 (hơi acid)',
      'pH 8,0 – 9,0 (kiềm mạnh)',
      'pH 1,0 – 2,0',
      'pH 7,4'
    ],
    answer: 0,
    explanation: 'Da bình thường có pH khoảng 4,5–5,5; tránh dùng xà phòng quá kiềm vì làm khô da và giảm sức chống đỡ của da.'
  },
  {
    id: 'dl-b12-29',
    lesson: 12,
    type: 'treatment',
    question: 'Trong điều trị Nấm tóc thể viêm nặng (Kerion), ngoài thuốc kháng nấm toàn thân (Griseofulvin/Ketoconazol), có thể phối hợp thêm gì?',
    options: [
      'Kháng sinh toàn thân và Corticoid toàn thân (liều 1 mg/kg/ngày) để giảm phản ứng viêm nặng',
      'Chỉ bôi dầu dừa',
      'Không dùng kháng nấm mà chỉ dùng corticoid',
      'Tiêm Penicillin 1 liều duy nhất'
    ],
    answer: 0,
    explanation: 'Trong hình thái Kerion (nấm da đầu viêm mủ nặng), ngoài kháng nấm toàn thân có thể phối hợp thêm kháng sinh và corticoid toàn thân liều 1 mg/kg/ngày.'
  },
  {
    id: 'dl-b12-30',
    lesson: 12,
    type: 'treatment',
    question: 'Biện pháp xử lý quần áo của người bị nấm da để diệt sợi nấm và tránh lây lan là:',
    options: [
      'Luộc quần áo (80–100°C trong 5–7 phút) và lộn trái khi phơi ngoài nắng; không dùng chung quần áo, khăn, mũ, lược',
      'Giặt bằng nước lạnh và phơi trong phòng kín',
      'Ủi nhẹ mặt ngoài khi còn ướt',
      'Không cần giặt riêng'
    ],
    answer: 0,
    explanation: 'Có thể diệt sợi nấm bằng nhiệt (luộc 80–100°C sau 5–7 phút, phơi nắng 40–58°C trong 1–3 giờ), lộn trái quần áo khi phơi nắng và không dùng chung đồ cá nhân.'
  }
];
