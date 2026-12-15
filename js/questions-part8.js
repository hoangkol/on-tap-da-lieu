// Bài 8: Nhiễm độc da do thuốc (30 câu)
export const QUESTIONS_PART_8 = [
  {
    id: 'dl-b8-01',
    lesson: 8,
    type: 'recall',
    question: 'Biểu hiện lâm sàng THƯỜNG GẶP NHẤT của nhiễm độc da do thuốc (chiếm khoảng 45%) là:',
    options: [
      'Hội chứng Lyell',
      'Hồng ban (phát ban dạng dát sẩn)',
      'Hồng ban nhiễm sắc cố định tái phát',
      'Hội chứng Stevens – Johnson'
    ],
    answer: 1,
    explanation: 'Hồng ban (45%) là biểu hiện thường gặp nhất, tiếp theo là mày đay/phù mạch (23%), hồng ban nhiễm sắc cố định (5,4%), SJS (4%), viêm da tróc vảy (4%), nhạy cảm ánh sáng (3%).'
  },
  {
    id: 'dl-b8-02',
    lesson: 8,
    type: 'recall',
    question: 'Theo phân loại Gell và Coombs, các biểu hiện dị ứng da do thuốc phần lớn thuộc nhóm nào?',
    options: [
      'Type I và Type II',
      'Type III (phức hợp miễn dịch) và Type IV (quá mẫn muộn qua trung gian tế bào)',
      'Chỉ Type I',
      'Không liên quan đến hệ miễn dịch'
    ],
    answer: 1,
    explanation: 'Ba type I, II, III thuộc nhóm dị ứng tức thì; Type IV là dị ứng muộn qua trung gian tế bào. Các biểu hiện da do thuốc phần lớn là Type III và Type IV.'
  },
  {
    id: 'dl-b8-03',
    lesson: 8,
    type: 'recall',
    question: 'Cơ chế của dị ứng Type I (loại hình phản vệ: choáng phản vệ, mày đay, phù Quincke) là:',
    options: [
      'Dị nguyên kết hợp kháng thể trên màng dưỡng bào (mastocyte) → phân hủy hạt giải phóng histamin',
      'Lắng đọng phức hợp miễn dịch ở thành mạch',
      'Hoạt hóa tế bào T gây độc sau 48 giờ',
      'Thiếu men G6PD bẩm sinh'
    ],
    answer: 0,
    explanation: 'Type I: dị nguyên gắn kháng thể IgE trên màng dưỡng bào, giải phóng histamin gây co thắt phế quản, tăng tính thấm mao mạch, ngứa và tụt huyết áp.'
  },
  {
    id: 'dl-b8-04',
    lesson: 8,
    type: 'clinical',
    question: 'Phát ban dạng dát sẩn do Ampicillin thường xuất hiện vào ngày thứ mấy sau khi dùng thuốc, và tăng rất cao (50–100%) ở bệnh nhân nào?',
    options: [
      'Ngày thứ 5 – 7; tăng cao ở bệnh nhân nhiễm bạch cầu đơn nhân (50–100%) và Lymphome (50–80%)',
      'Sau 1 giờ; tăng ở người thiếu vitamin C',
      'Sau 3 tháng; tăng ở người bị ghẻ',
      'Ngay lập tức ở 100% dân số'
    ],
    answer: 0,
    explanation: 'Phát ban ampicillin xuất hiện ngày thứ 5–7 (~5% chung), nhưng tăng lên 50–100% ở bệnh nhân nhiễm bạch cầu đơn nhân nhiễm trùng và 50–80% ở bệnh nhân lymphome.'
  },
  {
    id: 'dl-b8-05',
    lesson: 8,
    type: 'clinical',
    question: 'Đặc điểm lâm sàng kinh điển giúp chẩn đoán "Hồng ban nhiễm sắc cố định tái phát" là:',
    options: [
      'Ban đỏ biến mất sau vài ngày, để lại tăng sắc tố lâu dài; khi dùng lại thuốc đó thì tái phát NGAY TẠI VỊ TRÍ CŨ',
      'Mảng vảy trắng bạc ở khuỷu tay và đầu gối',
      'Bọng nước bóc tách toàn thân kèm Nikolsky (+)',
      'Sẩn phù biến mất hoàn toàn không dấu vết sau 2 giờ'
    ],
    answer: 0,
    explanation: 'Hồng ban nhiễm sắc cố định tái phát (hay gặp ở tay, sinh dục, niêm mạc; do thuốc hạ nhiệt, sulfamid, tetracyclin, barbituric...) để lại sắc tố thẫm lâu dài và tái phát đúng vị trí cũ khi dùng lại thuốc.'
  },
  {
    id: 'dl-b8-06',
    lesson: 8,
    type: 'clinical',
    question: 'Hình ảnh "mụn rộp đồng tử" (Herpes Iris / sang thương hình bia bắn 3 vòng) là đặc hiệu cho thể nhiễm độc da nào?',
    options: [
      'Hồng ban đa dạng',
      'Hồng ban nút',
      'Ban xuất huyết giảm tiểu cầu',
      'Mụn trứng cá do corticoid'
    ],
    answer: 0,
    explanation: 'Hồng ban đa dạng có sang thương đặc hiệu hình tròn nhiều vòng đồng tâm 3 vòng (mụn rộp đồng tử / hình bia bắn), phân bố đối xứng mặt duỗi.'
  },
  {
    id: 'dl-b8-07',
    lesson: 8,
    type: 'clinical',
    question: 'Đặc điểm phân biệt "Mụn trứng cá do thuốc" (corticoid, B12, INH, brom, iod...) với mụn trứng cá thông thường là:',
    options: [
      'Sang thương đơn dạng (sẩn nang lông, mụn mủ), xuất hiện cả ngoài vùng tiết bã và gặp ở MỌI LỨA TUỔI',
      'Chỉ gặp ở tuổi dậy thì vùng chữ T',
      'Luôn có nhân mụn đầu đen khổng lồ',
      'Không bao giờ có mụn mủ'
    ],
    answer: 0,
    explanation: 'Mụn trứng cá do thuốc có tính đơn dạng (sẩn nang lông chắc nhỏ, có thể có mụn mủ), mọc cả ngoài vùng tiết bã và xảy ra ở mọi lứa tuổi.'
  },
  {
    id: 'dl-b8-08',
    lesson: 8,
    type: 'clinical',
    question: 'Hồng ban nút (Erythema nodosum) do thuốc (NSAID, aspirin, sulfamides) có vị trí và diễn tiến đặc trưng là:',
    options: [
      '2–6 nốt hồng ban to dưới da ở mặt trước xương chày (cẳng chân), cổ tay; bóp đau, đổi màu như vết bầm (đỏ → xanh tím → vàng)',
      'Mụn nước thành chùm ở một bên ngực',
      'Dát mất sắc tố ở mặt',
      'Tróc vảy lá ở da đầu'
    ],
    answer: 0,
    explanation: 'Hồng ban nút gồm 2–6 nốt hồng ban to dưới da ở mặt trước xương chày, cổ tay, bóp đau và tiến triển đổi màu giống vết bầm.'
  },
  {
    id: 'dl-b8-09',
    lesson: 8,
    type: 'clinical',
    question: 'Tổn thương đặc trưng của Hội chứng Stevens – Johnson (SJS) là:',
    options: [
      'Thể nặng của hồng ban đa dạng kèm tổn thương trợt loét nặng ở ít nhất 2 vùng NIÊM MẠC (miệng, mắt, sinh dục-hậu môn), sốt, nhiễm độc nặng',
      'Chỉ có sẩn phù thoáng qua dưới 24 giờ',
      'Chỉ có ban xuất huyết ở cẳng chân',
      'Chỉ có rụng tóc từng vùng'
    ],
    answer: 0,
    explanation: 'Hội chứng Stevens-Johnson là dạng nặng của hồng ban đa dạng, khởi phát đột ngột với nhiễm độc nặng và tổn thương niêm mạc (miệng trợt chảy máu, viêm loét kết mạc, trợt loét sinh dục-hậu môn) + sang thương da.'
  },
  {
    id: 'dl-b8-10',
    lesson: 8,
    type: 'clinical',
    question: 'Dấu hiệu lâm sàng đặc trưng nhất trên da trong Hội chứng Lyell (Hoại tử thượng bì nhiễm độc - TEN) là:',
    options: [
      'Thượng bì tróc thành mảng lớn trên nền dát đỏ lan tỏa, dấu hiệu Nikolsky (+)',
      'Nghiệm pháp Brocq (+)',
      'Rãnh ghẻ ở kẽ ngón tay',
      'Dấu hiệu vò bào (+)'
    ],
    answer: 0,
    explanation: 'Hội chứng Lyell là thể nhiễm độc da do thuốc rất nặng (nữ gặp gấp 2 lần nam): thượng bì bóc tách đột ngột thành mảng lớn, dấu hiệu Nikolsky (+), tổn thương đa niêm mạc và nội tạng.'
  },
  {
    id: 'dl-b8-11',
    lesson: 8,
    type: 'diagnosis',
    question: 'Trong Hội chứng Lyell, 3 yếu tố quyết định dự hậu xấu của bệnh nhân được nêu trong bài giảng là:',
    options: [
      'Sốt, Phù và Thiểu niệu',
      'Ngứa, Khô da và Rụng tóc',
      'Đau đầu, Chóng mặt và Buồn nôn',
      'Tăng cân, Tăng huyết áp và Đái tháo đường'
    ],
    answer: 0,
    explanation: 'Dự hậu của Hội chứng Lyell (và SJS nặng) tùy thuộc vào 3 yếu tố chính: Sốt, Phù và Thiểu niệu (suy thận).'
  },
  {
    id: 'dl-b8-12',
    lesson: 8,
    type: 'clinical',
    question: 'Di chứng nặng nề thường gặp ở MẮT sau Hội chứng Stevens – Johnson và Lyell là:',
    options: [
      'Cận thị nhẹ',
      'Viêm loét giác mạc, dính mi, quặm mi, xơ cứng cùng đồ, dính kết mạc và có thể mù',
      'Đục thủy tinh thể đơn thuần',
      'Lác mắt bẩm sinh'
    ],
    answer: 1,
    explanation: 'Biến chứng ở mắt trong SJS/Lyell rất nguy hiểm: viêm loét giác mạc, dính mi, quặm mi, xơ cứng cùng đồ, dính kết mạc, dẫn đến mù lòa.'
  },
  {
    id: 'dl-b8-13',
    lesson: 8,
    type: 'clinical',
    question: 'Tại sao bệnh nhân bị "Chàm da đỏ toàn thân" do thuốc thường có cảm giác rất LẠNH?',
    options: [
      'Do giãn mạch toàn thân và mất khả năng co mạch ngoài da làm tăng thất thoát nhiệt',
      'Do hạ đường huyết',
      'Do nhiễm virus zona',
      'Do tác dụng phụ của vitamin C'
    ],
    answer: 0,
    explanation: 'Trong chàm da đỏ toàn thân, da đỏ, sưng phù, tróc vảy lan tỏa khiến bệnh nhân mất khả năng co mạch ngoài da, gây cảm giác rất lạnh và dễ nhiễm trùng tái phát.'
  },
  {
    id: 'dl-b8-14',
    lesson: 8,
    type: 'clinical',
    question: 'Thuốc nào sau đây hay gây "Hoại tử da" hiếm gặp khi sử dụng?',
    options: [
      'Thuốc chống đông nhóm Coumarin',
      'Paracetamol',
      'Cetirizin',
      'Vitamin B1'
    ],
    answer: 0,
    explanation: 'Hoại tử da do coumarin là biến chứng hiếm gặp khi dùng thuốc chống đông nhóm coumarin.'
  },
  {
    id: 'dl-b8-15',
    lesson: 8,
    type: 'clinical',
    question: 'Thuốc bôi tại chỗ nào nếu lạm dụng kéo dài dễ gây teo da, giãn mạch và rối loạn sắc tố da?',
    options: [
      'Corticosteroid bôi tại chỗ',
      'Kem dưỡng ẩm ceramide',
      'Dung dịch Eosin 2%',
      'Nước muối sinh lý'
    ],
    answer: 0,
    explanation: 'Corticoid bôi tại chỗ kéo dài gây teo da, giãn mạch, rối loạn sắc tố da, phát ban trứng cá và dễ bội nhiễm nấm.'
  },
  {
    id: 'dl-b8-16',
    lesson: 8,
    type: 'lab',
    question: 'Tại sao các test dị ứng trên cơ thể sống (test lẩy da, châm kim, uống thử lại thuốc) ít được dùng để chẩn đoán xác định nhiễm độc da do thuốc nặng?',
    options: [
      'Vì test trong ống nghiệm hay sai số, còn làm trên người bệnh có thể gây nguy hiểm tính mạng (sốc phản vệ, tái phát SJS/Lyell)',
      'Vì quá rẻ tiền nên không được ưa chuộng',
      'Vì mất 6 tháng mới có kết quả',
      'Vì chỉ dùng được cho trẻ em'
    ],
    answer: 0,
    explanation: 'Chẩn đoán nhiễm độc da do thuốc chủ yếu dựa vào bệnh sử và lâm sàng; các test trên cơ thể sống có thể gây nguy hiểm (nguy cơ tái phát phản ứng nặng), còn test in vitro thường kém chính xác.'
  },
  {
    id: 'dl-b8-17',
    lesson: 8,
    type: 'diagnosis',
    question: 'Thể bóng nước trợt trong Hội chứng Lyell cần chẩn đoán phân biệt với các bệnh bóng nước tự miễn nào?',
    options: [
      'Bệnh Duhring-Brocq (viêm da dạng herpes) và Pemphigus',
      'Vảy nến và Lang ben',
      'Ghẻ và Nấm bẹn',
      'Mày đay và Bạch biến'
    ],
    answer: 0,
    explanation: 'Loại bóng nước trợt trong Hội chứng Lyell cần phân biệt với bệnh Duhring-Brocq và Pemphigus.'
  },
  {
    id: 'dl-b8-18',
    lesson: 8,
    type: 'treatment',
    question: 'Nguyên tắc xử trí ĐẦU TIÊN và bắt buộc ngay khi nghi ngờ bệnh nhân bị nhiễm độc da do thuốc là:',
    options: [
      'Ngưng ngay tất cả các thuốc nghi ngờ gây dị ứng',
      'Tiếp tục dùng thuốc thêm 3 ngày để theo dõi',
      'Giảm nửa liều thuốc đang dùng',
      'Chỉ bôi kem dưỡng ẩm'
    ],
    answer: 0,
    explanation: 'Nguyên tắc hàng đầu là ngưng ngay các thuốc nghi ngờ, xử trí choáng/tổng trạng nếu có, chống nhiễm trùng, Vitamin C liều cao, kháng histamin và corticoid khi nặng.'
  },
  {
    id: 'dl-b8-19',
    lesson: 8,
    type: 'treatment',
    question: 'Chăm sóc tại chỗ vết trợt da và vết trợt niêm mạc miệng/sinh dục trong SJS và Hội chứng Lyell là:',
    options: [
      'Vết trợt da bôi thuốc màu (Tím milian, Xanh methylen, Eosin 2% hoặc Betadin pha loãng); Niêm mạc/sinh dục chấm Glycerin-boraté',
      'Bôi mỡ acid salicylic 10% lên niêm mạc miệng',
      'Rửa bằng cồn 90 độ',
      'Đắp thuốc lá nam'
    ],
    answer: 0,
    explanation: 'Vết trợt da bôi thuốc màu (Tím milian, xanh methylen, eosin 2%, betadin pha loãng); vết trợt niêm mạc/sinh dục chấm Glycerin-boraté.'
  },
  {
    id: 'dl-b8-20',
    lesson: 8,
    type: 'treatment',
    question: 'Khi bệnh nhân nhiễm độc da do thuốc có dấu hiệu nhiễm trùng cần dùng kháng sinh toàn thân, nên ưu tiên chọn nhóm kháng sinh nào ít gây dị ứng?',
    options: [
      'Nhóm Macrolid (như Erythromycine)',
      'Penicillin liều cao',
      'Sulfamide',
      'Ampicillin'
    ],
    answer: 0,
    explanation: 'Khi có nhiễm trùng, nên chọn kháng sinh ít gây dị ứng như nhóm Macrolid (Erythromycine), tránh Penicillin hay Sulfamide.'
  },
  {
    id: 'dl-b8-21',
    lesson: 8,
    type: 'treatment',
    question: 'Liều Corticosteroid toàn thân trong trường hợp nhiễm độc da do thuốc nặng (như Hội chứng Stevens – Johnson, Hội chứng Lyell) là:',
    options: [
      'Prednisolon uống 1 – 2 mg/kg/ngày hoặc Solumedrol/Depersolon tiêm truyền 60 – 150 mg/ngày; khi ổn định giảm liều nhanh',
      'Prednisolon 5 mg/ngày kéo dài 6 tháng',
      'Chỉ bôi hydrocortisone 1%',
      'Không bao giờ dùng corticoid'
    ],
    answer: 0,
    explanation: 'Trong thể nặng (SJS, Lyell): Prednisolon uống 1–2 mg/kg/ngày hoặc Depersolon/Solumedrol tiêm truyền 60–150 mg/ngày; khi bệnh ổn định giảm liều nhanh.'
  },
  {
    id: 'dl-b8-22',
    lesson: 8,
    type: 'recall',
    question: 'Hội chứng Lyell thường gặp ở đối tượng nào nhiều hơn?',
    options: [
      'Nữ giới gặp gấp 2 lần nam giới, thường ở người lớn tuổi',
      'Nam giới gấp 5 lần nữ giới',
      'Chỉ gặp ở trẻ sơ sinh',
      'Tỷ lệ bằng nhau tuyệt đối'
    ],
    answer: 0,
    explanation: 'Nhiễm độc da do thuốc thường gặp ở người lớn tuổi (chuyển hóa và đào thải thuốc chậm), đặc biệt phụ nữ; Hội chứng Lyell nữ gặp gấp 2 lần nam.'
  },
  {
    id: 'dl-b8-23',
    lesson: 8,
    type: 'recall',
    question: 'Nhóm thuốc nào sau đây ít gây dị ứng hơn so với Penicillin, Streptomycin và Sulfamide?',
    options: [
      'Tetracyclin, Erythromycine, Griseofulvin',
      'Aspirin và Phenylbutazol',
      'Procain và thuốc cản quang có iod',
      'Chlorpromazine và Barbituric'
    ],
    answer: 0,
    explanation: 'Theo danh mục Lecomte, Penicillin, Streptomycin, Neomycin, Kanamycin, Chloramphenicol, Sulfamide hay gây dị ứng; còn Tetracyclin, Erythromycine, Griseofulvin ít gây dị ứng hơn.'
  },
  {
    id: 'dl-b8-24',
    lesson: 8,
    type: 'clinical',
    question: 'Ngoài da và niêm mạc, Hội chứng Stevens – Johnson và Lyell có thể gây tổn thương nội tạng nào?',
    options: [
      'Viêm phổi không điển hình/xuất tiết phế quản, tổn thương thận (albumin niệu, thiểu niệu), viêm gan, xuất huyết tiêu hóa, hội chứng màng não',
      'Chỉ tổn thương ngoài da, không bao giờ ảnh hưởng nội tạng',
      'Chỉ gây sâu răng',
      'Chỉ gây viêm khớp gối'
    ],
    answer: 0,
    explanation: 'SJS và Lyell có thể gây biến chứng nội tạng nặng: viêm phổi, xuất huyết tiêu hóa, viêm gan/tụy, suy thận (albumin niệu, thiểu niệu), hội chứng màng não.'
  },
  {
    id: 'dl-b8-25',
    lesson: 8,
    type: 'treatment',
    question: 'Để phòng ngừa nhiễm độc da do thuốc ở người lớn tuổi có bệnh mạn tính, cán bộ y tế cần làm gì trước khi kê đơn?',
    options: [
      'Khai thác kỹ tiền sử dị ứng, chỉ kê thuốc thực sự cần thiết (không kê quá nhiều loại cùng lúc), kiểm tra chức năng gan, thận, huyết đồ, men G6PD',
      'Kê càng nhiều loại thuốc bổ càng tốt',
      'Cho uống thử mỗi loại 1/4 viên',
      'Luôn kê kèm corticoid dự phòng'
    ],
    answer: 0,
    explanation: 'Phòng ngừa bằng cách chỉ kê thuốc cần thiết, khai thác tiền sử dị ứng, kiểm tra chức năng gan/thận/huyết đồ/G6PD trước khi dùng thuốc và theo dõi sát những ngày đầu.'
  }
];
