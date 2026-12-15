// Bài 10: Phong (30 câu)
export const QUESTIONS_PART_10 = [
  {
    id: 'dl-b10-01',
    lesson: 10,
    type: 'recall',
    question: 'Trực khuẩn Mycobacterium leprae (M. leprae) gây bệnh Phong có ái tính đặc biệt với hai cơ quan nào?',
    options: [
      'Phổi và màng não',
      'Da và thần kinh ngoại biên',
      'Gan và lách',
      'Tim và thận'
    ],
    answer: 1,
    explanation: 'M. leprae có ái tính với da và thần kinh ngoại biên; viêm dây thần kinh nếu không phát hiện và điều trị sớm sẽ để lại tàn tật.'
  },
  {
    id: 'dl-b10-02',
    lesson: 10,
    type: 'recall',
    question: 'Tại sao bệnh Phong rất khó lây truyền (tỷ lệ lây giữa vợ chồng chỉ khoảng 3 – 6%)?',
    options: [
      'Do M. leprae sống không quá 24 giờ sau khi rời cơ thể và có chu kỳ sinh sản rất dài (12 – 13 ngày)',
      'Do bệnh chỉ lây qua đường truyền máu',
      'Do 100% dân số đều có miễn dịch bẩm sinh',
      'Do vi khuẩn chết ngay khi tiếp xúc với da'
    ],
    answer: 0,
    explanation: 'Bệnh phong rất khó lây vì vi khuẩn sống < 24 giờ sau khi rời cơ thể và chu kỳ sinh sản quá dài (12–13 ngày), tỷ lệ lây giữa vợ chồng chỉ 3–6%.'
  },
  {
    id: 'dl-b10-03',
    lesson: 10,
    type: 'recall',
    question: 'Thời kỳ ủ bệnh trung bình của bệnh Phong là:',
    options: [
      '3 – 5 ngày',
      '2 – 5 năm (có trường hợp kéo dài đến 20 năm)',
      '21 ngày',
      '2 – 6 tuần'
    ],
    answer: 1,
    explanation: 'Thời kỳ ủ bệnh phong rất dài, trung bình từ 2–5 năm, có trường hợp kéo dài tới 20 năm.'
  },
  {
    id: 'dl-b10-04',
    lesson: 10,
    type: 'clinical',
    question: 'Khi tổn thương dây thần kinh TRỤ, QUAY và GIỮA trong bệnh Phong sẽ gây ra các biến dạng bàn tay tương ứng là:',
    options: [
      'TK trụ → bàn tay rũ cổ cò; TK quay → vuốt trụ; TK giữa → bàn tay khum',
      'TK trụ → vuốt trụ; TK quay → bàn tay rũ cổ cò; TK giữa → bàn tay khum',
      'TK trụ → bàn tay khum; TK quay → vuốt trụ; TK giữa → rũ cổ cò',
      'Cả 3 dây thần kinh đều không gây biến dạng bàn tay'
    ],
    answer: 1,
    explanation: 'Tổn thương TK trụ → vuốt trụ; TK quay → bàn tay rũ cổ cò; TK giữa → bàn tay khum. Ngoài ra dây TK viêm to đều trong phong ác tính và có chuỗi hạt/dây thừng trong phong củ.'
  },
  {
    id: 'dl-b10-05',
    lesson: 10,
    type: 'lab',
    question: 'Khi làm Test Histamine 1% tiêm trong da trên vùng da tổn thương nghi bệnh Phong, kết quả ÂM TÍNH (bệnh lý) biểu hiện như thế nào?',
    options: [
      'Có sẩn nổi lên (3–5 mm) NHƯNG KHÔNG có quầng đỏ xung quanh (do mất phản xạ sợi trục giao cảm/vận mạch)',
      'Có sẩn và quầng đỏ lan rộng',
      'Xuất hiện mồ hôi nhiều tại chỗ tiêm',
      'Hoại tử ngay lập tức'
    ],
    answer: 0,
    explanation: 'Test Histamine (+): sau vài phút nổi sẩn 3–5 mm và có quầng đỏ (bình thường); (-) khi có sẩn nổi lên nhưng KHÔNG đỏ (bệnh lý tổn thương TK vận mạch).'
  },
  {
    id: 'dl-b10-06',
    lesson: 10,
    type: 'lab',
    question: 'Test Pilocarpine 1% dùng để đánh giá chức năng nào của da vùng tổn thương trong bệnh Phong?',
    options: [
      'Chức năng bài tiết mồ hôi (nếu không tiết mồ hôi là bệnh lý)',
      'Chức năng sắc tố melanin',
      'Độ bền thành mạch',
      'Tốc độ mọc lông'
    ],
    answer: 0,
    explanation: 'Tiêm dưới da dung dịch pilocarpine 1%: nếu xuất hiện mồ hôi là da bình thường; ngược lại không tiết mồ hôi là bệnh lý (rối loạn bài tiết do tổn thương TK).'
  },
  {
    id: 'dl-b10-07',
    lesson: 10,
    type: 'clinical',
    question: 'Rối loạn dinh dưỡng đặc trưng vùng mặt ở bệnh nhân Phong (đặc biệt thể U - LL) là:',
    options: [
      'Rụng lông mày 1/3 ngoài, xẹp sống mũi, u phong (leprome) đối xứng bóng nhẵn',
      'Mặt đỏ bừng hình cánh bướm',
      'Liệt cơ nhai một bên',
      'Mụn nước mọc thành chùm ở trán'
    ],
    answer: 0,
    explanation: 'Rối loạn dinh dưỡng trong phong gồm rụng lông mày 1/3 ngoài, lông nách/mu, loét tiêu xương, cụt ngón, loét lỗ đáo; tổn thương mũi gây xổ mũi dai dẳng, chảy máu cam, xẹp mũi.'
  },
  {
    id: 'dl-b10-08',
    lesson: 10,
    type: 'recall',
    question: 'Phân loại bệnh Phong theo Ridley – Jopling (1960) dựa trên cơ sở nào?',
    options: [
      'Miễn dịch trung gian tế bào (CMI) — chia thành I, TT, BT, BB, BL, LL',
      'Chỉ dựa vào tuổi khởi phát bệnh',
      'Chỉ dựa vào số lượng khớp bị viêm',
      'Dựa vào đáp ứng với kháng histamin'
    ],
    answer: 0,
    explanation: 'Phân loại Ridley–Jopling (1960) dựa vào miễn dịch trung gian tế bào (CMI): từ cực đề kháng cao TT → BT → BB → BL → cực suy giảm miễn dịch LL (và I bất định).'
  },
  {
    id: 'dl-b10-09',
    lesson: 10,
    type: 'diagnosis',
    question: 'Theo phân loại vi khuẩn của WHO (1988), nhóm ÍT VI KHUẨN (PB) tương ứng với các thể nào của Ridley – Jopling và Madrid?',
    options: [
      'Ridley–Jopling: I, TT, BT (không thấy vi khuẩn); Madrid: I, T',
      'Ridley–Jopling: BB, BL, LL; Madrid: B, L',
      'Chỉ duy nhất thể LL',
      'Tất cả các thể có chỉ số BI ≥ 4+'
    ],
    answer: 0,
    explanation: 'Nhóm ít vi khuẩn (PB) gồm: I, TT, BT (Ridley–Jopling) / I, T (Madrid). Nếu bất kỳ thể nào tìm thấy vi khuẩn trên phết kính (+) đều xếp vào nhóm nhiều vi khuẩn (MB).'
  },
  {
    id: 'dl-b10-10',
    lesson: 10,
    type: 'diagnosis',
    question: 'Nhóm NHIỀU VI KHUẨN (MB) theo WHO (1988) bao gồm các thể nào?',
    options: [
      'BB, BL, LL (Ridley–Jopling) / B, L (Madrid), hoặc bất kỳ thể nào phết kính (+) có vi khuẩn',
      'Chỉ có thể I và TT',
      'Chỉ có thể BT không có vi khuẩn',
      'Không bao gồm thể LL'
    ],
    answer: 0,
    explanation: 'Nhóm nhiều vi khuẩn (MB) gồm BB, BL, LL (theo R-J), B, L (theo Madrid) và bất kỳ thể nào có kết quả phết kính tìm vi khuẩn (+).'
  },
  {
    id: 'dl-b10-11',
    lesson: 10,
    type: 'lab',
    question: 'Ý nghĩa đúng nhất của Phản ứng Mitsuda (thử nghiệm lepromin) là gì?',
    options: [
      'Là phản ứng CHẨN ĐOÁN XÁC ĐỊNH bệnh phong',
      'KHÔNG phải phản ứng để chẩn đoán bệnh phong, mà để đánh giá sức đề kháng (MDTGTB) của cơ thể với M. leprae, giúp phân loại thể bệnh và tiên lượng',
      'Dùng để phát hiện kháng thể giang mai',
      'Dùng để tìm nấm sợi tơ'
    ],
    answer: 1,
    explanation: 'Phản ứng Mitsuda KHÔNG dùng để chẩn đoán bệnh phong; nó đánh giá đáp ứng miễn dịch qua trung gian tế bào (MDTGTB) với M. leprae, giúp phân loại thể (TT (+) mạnh, LL (-)) và tiên lượng.'
  },
  {
    id: 'dl-b10-12',
    lesson: 10,
    type: 'lab',
    question: 'Thời điểm đọc kết quả 2 lần của thử nghiệm lepromin là:',
    options: [
      'Lần 1 sau 48 giờ (phản ứng sớm Fernandez); Lần 2 sau 3 tuần (phản ứng muộn Mitsuda)',
      'Lần 1 sau 15 phút; Lần 2 sau 24 giờ',
      'Lần 1 sau 7 ngày; Lần 2 sau 6 tháng',
      'Chỉ đọc 1 lần duy nhất sau 1 giờ'
    ],
    answer: 0,
    explanation: 'Đọc lần 1 sau 48 giờ (phản ứng sớm Fernandez - hồng ban), lần 2 sau 3 tuần (phản ứng muộn Mitsuda - cục: nghi ngờ <3mm, 1+: 3–5mm, 2+: 6–10mm, 3+: >10mm hoặc loét).'
  },
  {
    id: 'dl-b10-13',
    lesson: 10,
    type: 'lab',
    question: 'Trong thử nghiệm rạch da (nhuộm Ziehl-Neelsen tại dái tai và tổn thương da), Chỉ số hình thái (MI) là gì?',
    options: [
      'Số lượng vi khuẩn trung bình trên 1 quang trường (0 đến 6+)',
      'Tỷ lệ phần trăm (%) vi khuẩn nguyên vẹn đứng riêng rẽ đếm được',
      'Đường kính của cục Mitsuda tính bằng mm',
      'Tỷ lệ bạch cầu ái toan trong máu'
    ],
    answer: 1,
    explanation: 'Chỉ số vi trùng học (BI: 0 đến 6+) là mật độ vi khuẩn trên quang trường; Chỉ số hình thái (MI) là tỷ lệ % vi khuẩn nguyên vẹn (còn sống) đứng riêng rẽ.'
  },
  {
    id: 'dl-b10-14',
    lesson: 10,
    type: 'lab',
    question: 'Trên mô bệnh học bệnh Phong thể U (L / LL), hình ảnh tế bào đặc trưng chứa đầy đám vi khuẩn là:',
    options: [
      'Tế bào gai lệch hình Tzanck',
      'Tẩm nhuận tế bào bọt (tế bào Virchow) chứa nhiều vi trùng tập trung thành bó, đám',
      'Vi áp xe Munro',
      'Hình nang đặc hiệu không có vi khuẩn (như thể T)'
    ],
    answer: 1,
    explanation: 'Phong thể L có GPB là tẩm nhuận tế bào bọt Virchow chứa rất nhiều vi khuẩn tập trung thành bó/đám; còn thể T có hình nang đặc hiệu và Mitsuda (+) mạnh.'
  },
  {
    id: 'dl-b10-15',
    lesson: 10,
    type: 'clinical',
    question: 'Phản ứng bệnh phong Loại 1 (phản ứng đảo nghịch / lên cấp) thường xảy ra ở nhóm bệnh nhân nào và khi nào?',
    options: [
      'Xảy ra ở các thể phong trung gian (BT, BB, BL), thường trong 6 tháng đầu điều trị do gia tăng miễn dịch trung gian tế bào',
      'Chỉ xảy ra ở thể phong u (LL) sau 5 năm điều trị',
      'Do dị ứng với kem dưỡng ẩm',
      'Do bội nhiễm tụ cầu vàng'
    ],
    answer: 0,
    explanation: 'Phản ứng loại 1 xảy ra ở thể trung gian (trong 6 tháng đầu điều trị): lên cấp/đảo nghịch do tăng MDTGTB khiến tổn thương cũ sưng viêm, có thể hoại tử loét, viêm TK cấp và áp xe dây TK.'
  },
  {
    id: 'dl-b10-16',
    lesson: 10,
    type: 'clinical',
    question: 'Phản ứng bệnh phong Loại 2 (Hồng ban nút phong - ENL) có cơ chế và biểu hiện như thế nào?',
    options: [
      'Xảy ra chủ yếu ở phong u (50% LL, 25% BL) sau 1–2 năm điều trị do lắng đọng phức hợp miễn dịch ở thành mạch; nổi cục hồng ban đau nhức kèm sốt, viêm khớp, viêm tinh hoàn, viêm dây TK cấp',
      'Chỉ gặp ở thể phong củ TT',
      'Không bao giờ có sốt hay tổn thương toàn thân',
      'Là hiện tượng giảm miễn dịch khiến tổn thương lan rộng không viêm'
    ],
    answer: 0,
    explanation: 'Phản ứng loại 2 (ENL) gặp 50% ở LL và 25% ở BL do lắng đọng phức hợp miễn dịch, biểu hiện cục hồng ban đau nhức (có thể loét), sốt, viêm khớp, viêm tinh hoàn, viêm dây TK cấp.'
  },
  {
    id: 'dl-b10-17',
    lesson: 10,
    type: 'treatment',
    question: 'Phác đồ Đa hóa trị liệu (MDT) chuẩn cho nhóm Phong ÍT VI KHUẨN (PB) là:',
    options: [
      'Rifampicine 600 mg/tháng (uống có kiểm soát) + DDS 100 mg/ngày (tự uống) trong 6 tháng, sau đó theo dõi 2 năm',
      'Rifampicine 600 mg/tháng + Clofazimine 300 mg/tháng + Clofazimine 50 mg/ngày + DDS 100 mg/ngày × 24 tháng',
      'Chỉ dùng DDS 100 mg/ngày đơn độc suốt đời',
      'Benzathine penicillin G 2,4 triệu UI tiêm bắp'
    ],
    answer: 0,
    explanation: 'Phác đồ PB: Rifampicin 600 mg/tháng (kiểm soát) + DDS 100 mg/ngày × 6 tháng, theo dõi 2 năm.'
  },
  {
    id: 'dl-b10-18',
    lesson: 10,
    type: 'treatment',
    question: 'Phác đồ Đa hóa trị liệu (MDT) cho nhóm Phong NHIỀU VI KHUẨN (MB) gồm những thuốc nào và thời gian điều trị bao lâu?',
    options: [
      'Rifampicine 600 mg/tháng + Clofazimine 300 mg/tháng (kiểm soát) + Clofazimine 50 mg/ngày + DDS 100 mg/ngày × 24 tháng (hoặc đến khi BI = 0), theo dõi 3 năm',
      'Rifampicine + DDS × 6 tháng',
      'Chỉ dùng Clofazimine 50 mg/ngày × 3 tháng',
      'Doxycycline × 14 ngày'
    ],
    answer: 0,
    explanation: 'Phác đồ MB: Rifampicine 600 mg/tháng + Clofazimine 300 mg/tháng (uống kiểm soát) + Clofazimine 50 mg/ngày + DDS 100 mg/ngày × 24 tháng (hoặc đến BI = 0), theo dõi 3 năm.'
  },
  {
    id: 'dl-b10-19',
    lesson: 10,
    type: 'treatment',
    question: 'Thuốc điều trị phong nào có tác dụng phụ hay gây XẠM DA nhưng lại điều trị rất tốt Phản ứng phong loại 2 (ENL)?',
    options: [
      'DDS (Dapsone)',
      'Clofazimine',
      'Rifampicine',
      'Thioamide'
    ],
    answer: 1,
    explanation: 'Clofazimine (viên 50 mg, 100 mg) hay gây xạm da nhưng rất hiệu quả trong điều trị phản ứng phong loại 2 (ENL).'
  },
  {
    id: 'dl-b10-20',
    lesson: 10,
    type: 'treatment',
    question: 'Sau khi dùng Đa hóa trị liệu (MDT), bệnh nhân Phong hết khả năng lây lan sau khoảng bao lâu (so với 3–6 tháng khi dùng DDS đơn trị trước đây)?',
    options: [
      'Từ 3 – 5 ngày',
      'Sau 1 năm',
      'Sau 24 tháng',
      'Không bao giờ hết lây'
    ],
    answer: 0,
    explanation: 'Một trong 4 lợi ích lớn của MDT là hạn chế lây lan cực nhanh: hết lây chỉ sau 3–5 ngày (so với 3–6 tháng khi dùng DDS đơn độc), rút ngắn thời gian, giảm tàn tật và tránh kháng thuốc.'
  },
  {
    id: 'dl-b10-21',
    lesson: 10,
    type: 'diagnosis',
    question: 'Theo bảng phân độ tàn tật bệnh Phong của WHO, một bệnh nhân bị MẤT CẢM GIÁC bàn tay/bàn chân nhưng chưa có biến dạng hay tàn tật nhìn thấy được xếp vào mức độ mấy?',
    options: [
      'Độ 0',
      'Độ 1',
      'Độ 2',
      'Độ 3'
    ],
    answer: 1,
    explanation: 'Độ 0: không mất cảm giác, không tàn tật; Độ 1: mất cảm giác, chưa có tàn tật (mắt có vấn đề nhưng thị lực chưa ảnh hưởng); Độ 2: có tàn tật rõ / suy giảm thị lực trầm trọng.'
  },
  {
    id: 'dl-b10-22',
    lesson: 10,
    type: 'treatment',
    question: 'Trong phòng chống tàn tật bàn tay, bàn chân mất cảm giác ở bệnh nhân Phong, nguyên tắc "4 Tránh" KHÔNG bao gồm điều nào sau đây?',
    options: [
      'Tránh để tay chân gần lửa hoặc va chạm vật nóng',
      'Tránh đi chân không',
      'Tránh rửa tay chân sạch sau khi làm việc',
      'Tránh để da khô nứt nẻ và coi thường thương tích'
    ],
    answer: 2,
    explanation: '4 Tránh gồm: không gần lửa/vật nóng, không đi chân không, không để da khô nứt nẻ, không cẩu thả coi thường thương tích. Rửa tay chân sạch sau làm việc nằm trong "5 Nên".'
  },
  {
    id: 'dl-b10-23',
    lesson: 10,
    type: 'diagnosis',
    question: 'Phong thể Bất định (I) với tổn thương dát bạc màu/giảm sắc tố cần chẩn đoán phân biệt với các bệnh nào?',
    options: [
      'Lang ben và Bạch biến',
      'Vảy nến mủ và Ghẻ Na Uy',
      'Zona và Thủy đậu',
      'Săng giang mai'
    ],
    answer: 0,
    explanation: 'Phong thể I (dát giảm sắc) cần phân biệt với lang ben và bạch biến; thể T phân biệt nấm, vảy nến, lupus đỏ mạn; thể L phân biệt lupus lao, mày đay, sẩn giang mai.'
  },
  {
    id: 'dl-b10-24',
    lesson: 10,
    type: 'clinical',
    question: 'Thể phong nào có tổn thương da dạng "dát, mảng hình vành khăn" (bờ không rõ lắm, trung tâm lành hoặc lõm)?',
    options: [
      'Phong trung gian (B / BB)',
      'Phong bất định (I)',
      'Phong u (L / LL)',
      'Phong củ (TT) đơn thuần'
    ],
    answer: 0,
    explanation: 'Theo bảng đối chiếu lâm sàng bài Phong, thể trung gian (B) có tổn thương da đặc trưng dạng dát, mảng hình vành khăn.'
  },
  {
    id: 'dl-b10-25',
    lesson: 10,
    type: 'treatment',
    question: 'Trong các trường hợp phong thể BT không tìm thấy vi trùng nhưng có đặc điểm nào sau đây vẫn phải điều trị phác đồ MB (24 tháng)?',
    options: [
      'Thương tổn lan tỏa viền bờ đỏ tấy, có thương tổn vệ tinh, thương tổn lớn, nhiều và đối xứng hai bên',
      'Chỉ có 1 dát nhỏ duy nhất < 2 cm ở cánh tay',
      'Phản ứng Mitsuda dương tính 3+',
      'Không có tổn thương thần kinh'
    ],
    answer: 0,
    explanation: 'BT không thấy vi trùng nhưng nếu thương tổn lan tỏa viền đỏ tấy, có thương tổn vệ tinh, thương tổn lớn, nhiều và đối xứng 2 bên vẫn điều trị phác đồ 24 tháng (MB).'
  },
  {
    id: 'dl-b10-26',
    lesson: 10,
    type: 'clinical',
    question: 'Tàn tật nào sau đây được xếp vào nhóm tàn tật TIÊN PHÁT do tổn thương thần kinh trực tiếp trong bệnh Phong?',
    options: [
      'Cò ngón, mắt thỏ (hở mi)',
      'Loét lỗ đáo, mù lòa',
      'Cụt ngón do nhiễm trùng thứ phát',
      'Sẹo bỏng do cầm nồi nóng'
    ],
    answer: 0,
    explanation: 'Nguyên nhân tàn tật gồm tiên phát (do tổn thương dây TK trực tiếp: cò ngón, mắt thỏ...) và thứ phát (do mất cảm giác dẫn đến chấn thương/nhiễm trùng: loét lỗ đáo, mù lòa...).'
  },
  {
    id: 'dl-b10-27',
    lesson: 10,
    type: 'recall',
    question: '1 giọt nước mũi của bệnh nhân phong thể nhiều vi khuẩn (L) có thể chứa tới khoảng bao nhiêu vi khuẩn?',
    options: [
      '200 vi khuẩn',
      '200.000 vi khuẩn (1 ngày cơ thể có thể phóng thích 100 triệu vi khuẩn)',
      '10 vi khuẩn',
      'Không có vi khuẩn trong nước mũi'
    ],
    answer: 1,
    explanation: 'Trong thể nhiều vi khuẩn (L), nước mũi chứa mật độ cực cao: 1 giọt = 200.000 vi khuẩn, mỗi ngày có thể phóng thích 100 triệu vi khuẩn.'
  },
  {
    id: 'dl-b10-28',
    lesson: 10,
    type: 'treatment',
    question: 'Để phòng ngừa tổn thương mắt ở bệnh nhân Phong có dấu hiệu suy yếu mi mắt (mắt thỏ), bài tập được khuyên thực hiện hàng ngày là:',
    options: [
      'Mỗi ngày tập chớp mắt 3 lần, mỗi lần 20 chớp mắt; nhỏ thuốc mỡ khi khô mắt và che vải sạch khi ngủ',
      'Không bao giờ chớp mắt',
      'Nhỏ dung dịch thuốc tím vào mắt',
      'Chiếu tia UV trực tiếp vào mắt'
    ],
    answer: 0,
    explanation: 'Khi suy yếu mi mắt: tập chớp mắt 3 lần/ngày × 20 cái/lần, nhỏ thuốc mỡ khi mắt khô, đeo kính râm/mũ rộng vành khi ra nắng, che vải sạch lên mắt khi nằm nghỉ.'
  },
  {
    id: 'dl-b10-29',
    lesson: 10,
    type: 'lab',
    question: 'Trong thang điểm Chỉ số vi trùng học (BI) theo Ridley–Jopling, mức độ 4+ tương ứng với:',
    options: [
      '1 – 10 vi trùng / 100 quang trường',
      '1 – 10 vi trùng / quang trường',
      '10 – 100 vi trùng / quang trường',
      '> 1000 vi trùng / quang trường'
    ],
    answer: 2,
    explanation: 'Thang BI: 0 (0/100 QT), 1+ (1–10/100 QT), 2+ (1–10/10 QT), 3+ (1–10/QT), 4+ (10–100/QT), 5+ (100–1000/QT), 6+ (>1000/QT).'
  },
  {
    id: 'dl-b10-30',
    lesson: 10,
    type: 'clinical',
    question: 'Dây thần kinh nào ở chi dưới hay bị viêm và sờ thấy to trong bệnh Phong?',
    options: [
      'Thần kinh hông khoeo ngoài và thần kinh chày sau',
      'Thần kinh đùi bì ngoài đơn thuần',
      'Thần kinh thẹn',
      'Thần kinh bịt'
    ],
    answer: 0,
    explanation: 'Các dây thần kinh ngoại biên hay bị viêm trong phong: TK trụ, TK quay, TK giữa, TK tai lớn/cổ nông, TK hông khoeo ngoài và TK chày sau.'
  }
];
