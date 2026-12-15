// Bài 5: Vảy nến (35 câu)
export const QUESTIONS_PART_5 = [
  {
    id: 'dl-b5-01',
    lesson: 5,
    type: 'recall',
    question: 'Thể lâm sàng phổ biến nhất của bệnh vảy nến (chiếm khoảng 80 – 90% trường hợp) là:',
    options: [
      'Vảy nến mủ toàn thân',
      'Vảy nến mảng (vảy nến thông thường)',
      'Vảy nến đỏ da toàn thân',
      'Viêm khớp vảy nến đơn thuần'
    ],
    answer: 1,
    explanation: 'Vảy nến mảng (plaque psoriasis / vảy nến thông thường) là thể phổ biến nhất, chiếm 80–90% tổng số ca bệnh.'
  },
  {
    id: 'dl-b5-02',
    lesson: 5,
    type: 'lab',
    question: 'Trục đáp ứng miễn dịch trung tâm trong sinh bệnh học của Vảy nến mảng là:',
    options: [
      'IgE – Dưỡng bào – Histamin',
      'TNF – IL-23 – Th17 (IL-17, IL-22)',
      'IL-4 – IL-13 – Th2',
      'Phức hợp miễn dịch IgG – Bổ thể'
    ],
    answer: 1,
    explanation: 'Tế bào tua gai lớp bì tiết TNF và IL-23, kích thích Th17/Tc17 sản xuất IL-17 và IL-22 gây tăng sản thượng bì; trục TNF – IL-23 – Th17 là chuỗi sinh bệnh học chính của vảy nến mảng.'
  },
  {
    id: 'dl-b5-03',
    lesson: 5,
    type: 'lab',
    question: 'Đột biến gen nào đóng vai trò quan trọng trong sinh bệnh học của thể Vảy nến mủ?',
    options: [
      'Gen FLG (Filaggrin)',
      'Gen IL-36RN (Interleukin-36 receptor antagonist)',
      'Gen BRCA1',
      'Gen G6PD'
    ],
    answer: 1,
    explanation: 'Trong vảy nến mủ, đột biến gen IL-36RN dẫn đến tăng hoạt con đường tín hiệu IL-36 và tăng sản xuất IL-1.'
  },
  {
    id: 'dl-b5-04',
    lesson: 5,
    type: 'recall',
    question: 'Vảy nến Type I có đặc điểm di truyền và lâm sàng như thế nào?',
    options: [
      'Khởi phát muộn, diễn tiến nhẹ, không liên quan HLA',
      'Khởi phát sớm, diễn tiến nặng, liên quan mạnh đến HLA (đặc biệt HLA-C*06:02)',
      'Chỉ gặp ở người trên 60 tuổi',
      'Luôn tự khỏi sau 1 tháng'
    ],
    answer: 1,
    explanation: 'Vảy nến Type I khởi phát sớm, diễn tiến nặng, liên quan mạnh HLA-C*06:02 (cũng liên quan chặt vảy nến giọt). Type II khởi phát muộn, nhẹ, không liên quan HLA.'
  },
  {
    id: 'dl-b5-05',
    lesson: 5,
    type: 'recall',
    question: 'Nếu cả cha và mẹ đều mắc bệnh vảy nến, tần suất mắc bệnh ở con là khoảng:',
    options: [
      '4%',
      '28%',
      '65%',
      '100%'
    ],
    answer: 2,
    explanation: 'Tần suất mắc bệnh ở con là 4% nếu cha mẹ không mắc, 28% nếu cha hoặc mẹ mắc, và 65% nếu cả cha lẫn mẹ cùng mắc.'
  },
  {
    id: 'dl-b5-06',
    lesson: 5,
    type: 'clinical',
    question: 'Nhóm thuốc nào sau đây có thể khởi phát hoặc làm NẶNG THÊM bệnh vảy nến có sẵn?',
    options: [
      'Muối lithium, thuốc kháng sốt rét tổng hợp, chẹn beta, Interferon-α, NSAID, ức chế men chuyển',
      'Vitamin C và kẽm',
      'Permethrin và Ivermectin',
      'Cetirizin và Loratadin'
    ],
    answer: 0,
    explanation: 'Các thuốc làm nặng vảy nến gồm muối lithium, kháng sốt rét tổng hợp, IFN-α, chẹn beta, NSAID, ức chế men chuyển, thậm chí chất ức chế TNF-α (nghịch lý) hoặc ngưng đột ngột corticoid.'
  },
  {
    id: 'dl-b5-07',
    lesson: 5,
    type: 'clinical',
    question: 'Hiện tượng Koebner trong bệnh vảy nến được hiểu là:',
    options: [
      'Cạo vảy thấy các điểm xuất huyết li ti',
      'Sang thương vảy nến xuất hiện tại vị trí da bị chấn thương, kích thích, cọ xát hoặc trên sẹo cũ',
      'Móng tay có nhiều điểm rỗ nhỏ',
      'Bệnh tự lui hoàn toàn vào mùa hè'
    ],
    answer: 1,
    explanation: 'Hiện tượng Koebner là sự xuất hiện sang thương vảy nến mới tại vùng da bị chấn thương, trầy xước, vết gãi, tiêm chích hoặc sẹo cũ.'
  },
  {
    id: 'dl-b5-08',
    lesson: 5,
    type: 'clinical',
    question: 'Thứ tự 3 dấu hiệu lần lượt xuất hiện khi thực hiện Nghiệm pháp Brocq (dùng thìa nạo cùn cạo nhẹ trên mảng vảy nến chưa điều trị) là:',
    options: [
      'Giọt sương máu → Dấu vẩy hành → Phết đèn cầy',
      'Phết đèn cầy → Dấu vẩy hành → Giọt sương máu (dấu hiệu Auspitz)',
      'Dấu vẩy hành → Phết đèn cầy → Bóng nước',
      'Phết đèn cầy → Bóng nước → Hoại tử'
    ],
    answer: 1,
    explanation: 'Nghiệm pháp Brocq (+) khi thấy lần lượt: Phết đèn cầy (vảy mỏng trắng tróc rải rác) → Dấu vẩy hành (lớp vảy cuối tróc thành mảng mỏng) → Giọt sương máu / dấu Auspitz (điểm xuất huyết li ti).'
  },
  {
    id: 'dl-b5-09',
    lesson: 5,
    type: 'clinical',
    question: 'Cơ chế giải phẫu bệnh của "Dấu hiệu Auspitz" (giọt sương máu) khi cạo hết lớp vảy là:',
    options: [
      'Vỡ các mụn mủ dưới lớp sừng',
      'Tổn thương các mao mạch giãn rộng trong các nhú bì kéo dài sát bề mặt thượng bì',
      'Thoái hóa mỡ dưới da',
      'Nhiễm trùng thứ phát'
    ],
    answer: 1,
    explanation: 'Trong vảy nến, nhú bì kéo dài sát bề mặt và chứa các mao mạch giãn xoắn, nên khi cạo tróc lớp vảy cuối cùng làm đứt đỉnh mao mạch gây các điểm xuất huyết li ti (Auspitz).'
  },
  {
    id: 'dl-b5-10',
    lesson: 5,
    type: 'clinical',
    question: 'Đặc điểm thương tổn móng thường gặp (30–50% bệnh nhân vảy nến) gồm:',
    options: [
      'Móng dày lên, tăng sừng dưới móng, rỗ móng (điểm lõm nhỏ), ly móng, dát màu cá hồi (vệt dầu)',
      'Móng chỉ bị ở một ngón duy nhất và có mủ thối',
      'Móng đen hoàn toàn do nấm',
      'Không bao giờ ảnh hưởng đến móng'
    ],
    answer: 0,
    explanation: 'Thương tổn móng vảy nến gặp ở 30–50% bệnh nhân, đối xứng nhiều móng: rỗ móng, dày sừng dưới móng, ly móng, dát màu cá hồi / vệt dầu, xuất huyết dưới móng.'
  },
  {
    id: 'dl-b5-11',
    lesson: 5,
    type: 'clinical',
    question: 'Khớp nào bị tổn thương ĐIỂN HÌNH nhất trong Viêm khớp vảy nến?',
    options: [
      'Chỉ khớp thái dương hàm',
      'Khớp gian đốt xa (kèm tổn thương móng kế cận) và biểu hiện viêm toàn bộ ngón ("ngón tay/chân hình xúc xích")',
      'Khớp vai đơn thuần',
      'Chỉ khớp cổ tay đối xứng ngay từ đầu'
    ],
    answer: 1,
    explanation: 'Viêm khớp vảy nến điển hình tổn thương khớp gian đốt xa (kèm rỗ móng/ly móng kế cận), viêm 1–5 khớp không đối xứng ban đầu, và viêm toàn bộ ngón (viêm ngón — chỉ điểm độ nặng).'
  },
  {
    id: 'dl-b5-12',
    lesson: 5,
    type: 'clinical',
    question: 'Thể "Vảy nến giọt" thường gặp ở trẻ em/người trẻ và khởi phát nhiều tuần sau nhiễm trùng nào?',
    options: [
      'Viêm hầu họng do liên cầu khuẩn (Streptococcus) nhóm A',
      'Nhiễm ký sinh trùng sốt rét',
      'Nhiễm nấm Candida miệng',
      'Nhiễm xoắn khuẩn giang mai'
    ],
    answer: 0,
    explanation: 'Vảy nến giọt (sang thương nhỏ 0,2–1 cm rải rác) thường xuất hiện đột ngột ở trẻ em/người trẻ vài tuần sau viêm họng do liên cầu nhóm A (huyết thanh (+) ~60%).'
  },
  {
    id: 'dl-b5-13',
    lesson: 5,
    type: 'diagnosis',
    question: 'Vảy nến đỏ da toàn thân được xác định khi sang thương đỏ da, bong vảy lan rộng ảnh hưởng ít nhất bao nhiêu phần trăm diện tích da (BSA)?',
    options: [
      '≥ 30%',
      '≥ 50%',
      '≥ 70%',
      '≥ 90%'
    ],
    answer: 3,
    explanation: 'Vảy nến đỏ da toàn thân ảnh hưởng ít nhất 90% diện tích da, kèm sốt, mệt mỏi, phù, nguy cơ nhiễm trùng huyết, hạ thân nhiệt, mất nước, suy tim cung lượng cao.'
  },
  {
    id: 'dl-b5-14',
    lesson: 5,
    type: 'clinical',
    question: 'Yếu tố khởi phát kinh điển có thể biến vảy nến mảng thành Vảy nến mủ toàn thân hoặc Đỏ da toàn thân là:',
    options: [
      'Bôi kem dưỡng ẩm hàng ngày',
      'Ngưng sử dụng corticoid toàn thân (hoặc ciclosporin, methotrexate) một cách đột ngột',
      'Uống đủ nước mỗi ngày',
      'Tắm nước ấm dưới 10 phút'
    ],
    answer: 1,
    explanation: 'Ngưng sử dụng corticoid uống (hoặc ciclosporin, MTX) đột ngột, nhiễm trùng, thuốc bôi kích ứng, rượu... là yếu tố khởi phát vảy nến đỏ da toàn thân và vảy nến mủ toàn thân.'
  },
  {
    id: 'dl-b5-15',
    lesson: 5,
    type: 'lab',
    question: 'Đặc điểm giải phẫu bệnh lý điển hình của bệnh Vảy nến mảng là:',
    options: [
      'Tăng sừng, á sừng, lớp hạt biến mất, vi áp xe dưới lớp sừng chứa bạch cầu đa nhân (Munro / Kogoj), nhú bì kéo dài',
      'Lớp hạt dày lên gấp 5 lần, không có bạch cầu đa nhân',
      'Bóng nước trong thượng bì do tiêu gai',
      'Hoại tử toàn bộ lớp bì'
    ],
    answer: 0,
    explanation: 'GPB vảy nến: tăng sừng, á sừng, mất lớp hạt, tăng gai kéo dài mào thượng bì, nhú bì kéo dài có mao mạch giãn xoắn, vi áp xe Munro (lớp sừng) và mụn mủ dạng xốp Kogoj (vảy nến mủ).'
  },
  {
    id: 'dl-b5-16',
    lesson: 5,
    type: 'diagnosis',
    question: 'Theo quy ước lâm sàng (luật số 10), Vảy nến mảng được xếp vào mức độ NẶNG khi:',
    options: [
      'PASI > 12, hoặc PASI > 10 và DLQI ≥ 10, hoặc bất kỳ chỉ số nào trong PASI, BSA, DLQI > 10',
      'PASI > 2',
      'BSA > 1%',
      'DLQI = 3'
    ],
    answer: 0,
    explanation: 'Vảy nến nặng được định nghĩa khi PASI > 12, hoặc PASI > 10 và DLQI ≥ 10, hoặc bất kỳ 1 chỉ số nào trong PASI, BSA hoặc DLQI > 10.'
  },
  {
    id: 'dl-b5-17',
    lesson: 5,
    type: 'clinical',
    question: 'Bệnh đồng mắc gan mật thường gặp nhất ở bệnh nhân vảy nến (chiếm tới 50%) là:',
    options: [
      'Sỏi mật sắc tố',
      'Bệnh gan nhiễm mỡ không do rượu (NAFLD)',
      'Áp xe gan amip',
      'Ung thư đường mật'
    ],
    answer: 1,
    explanation: 'Vảy nến là bệnh viêm hệ thống liên quan chặt hội chứng chuyển hóa, béo phì, tim mạch và bệnh gan nhiễm mỡ không do rượu (chiếm 50% bệnh nhân vảy nến).'
  },
  {
    id: 'dl-b5-18',
    lesson: 5,
    type: 'treatment',
    question: 'Liều tối đa cho phép của Calcipotriol (dẫn chất vitamin D3) bôi tại chỗ trong điều trị vảy nến là:',
    options: [
      'Không quá 100 mg/tuần (tương đương 100 g chế phẩm/tuần theo bài giảng)',
      'Không quá 5 g/ngày',
      'Không giới hạn liều',
      'Chỉ bôi 1 lần/tháng'
    ],
    answer: 0,
    explanation: 'Theo bài giảng, Calcipotriol (dẫn chất vitamin D3) có liều tối đa không quá 100 mg/tuần (tránh tăng calci máu); phối hợp corticoid bôi ngày 1 lần cho tấn công.'
  },
  {
    id: 'dl-b5-19',
    lesson: 5,
    type: 'treatment',
    question: 'Trong quang trị liệu PUVA điều trị vảy nến, bệnh nhân uống Meladinin (Psoralen) liều 0,6 mg/kg trước khi chiếu UVA bao lâu và cần lưu ý gì sau đó?',
    options: [
      'Uống 2 giờ trước khi chiếu UVA và đeo kính chống tia UV suốt 24 giờ sau đó',
      'Uống ngay sau khi chiếu UVA và không cần đeo kính',
      'Uống 24 giờ trước khi chiếu',
      'Chỉ bôi ngoài da, không bao giờ uống'
    ],
    answer: 0,
    explanation: 'PUVA: uống meladinin 0,6 mg/kg trước chiếu UVA 2 giờ, liều UVA tăng mỗi lần 0,5 J/cm², và phải đeo kính chống tia UV suốt 24 giờ sau uống thuốc.'
  },
  {
    id: 'dl-b5-20',
    lesson: 5,
    type: 'treatment',
    question: 'So sánh giữa UVB dải hẹp (NB-UVB) và PUVA trong điều trị vảy nến:',
    options: [
      'NB-UVB an toàn hơn, dùng được cho trẻ em và phụ nữ có thai; PUVA làm tăng nguy cơ ung thư da hơn',
      'PUVA an toàn tuyệt đối cho phụ nữ có thai',
      'NB-UVB gây buồn nôn nhiều hơn PUVA',
      'Cả hai đều không đạt được PASI 75'
    ],
    answer: 0,
    explanation: 'NB-UVB hiệu quả (PASI 75 đạt 50–90%), ít tăng nguy cơ ung thư da và dùng được cho trẻ em, phụ nữ có thai; PUVA tăng nguy cơ ung thư da và gây nôn/buồn nôn do psoralen.'
  },
  {
    id: 'dl-b5-21',
    lesson: 5,
    type: 'treatment',
    question: 'Thuốc điều trị hệ thống cổ điển nào là LỰA CHỌN ĐẦU TAY cho bệnh nhân vảy nến nặng có kèm Viêm khớp vảy nến?',
    options: [
      'Acitretin',
      'Methotrexate (MTX)',
      'Ciclosporin',
      'Corticoid uống kéo dài'
    ],
    answer: 1,
    explanation: 'Methotrexate (khởi đầu ~5 mg/tuần, tăng dần tối đa 25–30 mg/tuần, bổ sung acid folic) là lựa chọn đầu tay cho vảy nến nặng kèm viêm khớp vảy nến.'
  },
  {
    id: 'dl-b5-22',
    lesson: 5,
    type: 'treatment',
    question: 'Khi điều trị vảy nến bằng Methotrexate, cần bổ sung vitamin nào để giảm tác dụng phụ?',
    options: [
      'Vitamin C',
      'Acid folic',
      'Vitamin D3',
      'Vitamin K1'
    ],
    answer: 1,
    explanation: 'Methotrexate ức chế men dihydrofolate reductase nên cần bổ sung acid folic để giảm tác dụng phụ (buồn nôn, ức chế tủy, độc gan).'
  },
  {
    id: 'dl-b5-23',
    lesson: 5,
    type: 'treatment',
    question: 'Lưu ý quan trọng nhất đối với phụ nữ trong độ tuổi sinh đẻ khi sử dụng Acitretin điều trị vảy nến là:',
    options: [
      'Tuyệt đối tránh thai trong thời gian dùng và trong vòng 3 năm sau khi ngưng thuốc vì nguy cơ gây quái thai',
      'Chỉ cần tránh thai trong 1 tuần sau ngưng thuốc',
      'An toàn tuyệt đối cho thai nhi',
      'Gây suy thận cấp sau 1 liều'
    ],
    answer: 0,
    explanation: 'Acitretin (25–50 mg/ngày) gây quái thai rất mạnh và tồn lưu lâu, bắt buộc tránh thai tuyệt đối trong vòng 3 năm sau khi ngưng thuốc.'
  },
  {
    id: 'dl-b5-24',
    lesson: 5,
    type: 'treatment',
    question: 'Tác dụng phụ chính cần theo dõi sát khi điều trị vảy nến bằng Ciclosporin (2,5 – 5 mg/kg/ngày) là:',
    options: [
      'Rối loạn chức năng thận và tăng huyết áp',
      'Xơ gan mật nguyên phát',
      'Hạ đường huyết',
      'Rụng tóc vĩnh viễn'
    ],
    answer: 0,
    explanation: 'Ciclosporin ức chế calcineurin (giảm IL-2, TNF-α, IL-8), hiệu quả nhanh nhưng tác dụng phụ chính là rối loạn chức năng thận, tăng huyết áp và tăng nguy cơ ung thư.'
  },
  {
    id: 'dl-b5-25',
    lesson: 5,
    type: 'treatment',
    question: 'Cơ chế tác dụng của thuốc uống Apremilast trong điều trị vảy nến và viêm khớp vảy nến là:',
    options: [
      'Ức chế phosphodiesterase-4 (PDE4)',
      'Ức chế dihydrofolate reductase',
      'Kháng thể đơn dòng kháng IL-17A',
      'Ức chế tổng hợp ergosterol'
    ],
    answer: 0,
    explanation: 'Apremilast là phân tử nhỏ ức chế PDE4, dung nạp tốt (có thể tiêu chảy, buồn nôn nhẹ), hiệu quả trong vảy nến và viêm khớp vảy nến.'
  },
  {
    id: 'dl-b5-26',
    lesson: 5,
    type: 'treatment',
    question: 'Thuốc sinh học nào sau đây thuộc nhóm ức chế IL-17A trong điều trị vảy nến?',
    options: [
      'Infliximab, Adalimumab',
      'Ustekinumab',
      'Secukinumab, Ixekizumab',
      'Guselkumab, Risankizumab'
    ],
    answer: 2,
    explanation: 'Secukinumab, Ixekizumab ức chế IL-17A; Etanercept/Infliximab/Adalimumab ức chế TNF-α; Ustekinumab ức chế IL-12/23; Guselkumab/Tildrakizumab/Risankizumab ức chế IL-23.'
  },
  {
    id: 'dl-b5-27',
    lesson: 5,
    type: 'treatment',
    question: 'Thuốc sinh học nào ức chế đồng thời IL-12/23?',
    options: [
      'Ustekinumab',
      'Etanercept',
      'Secukinumab',
      'Omalizumab'
    ],
    answer: 0,
    explanation: 'Ustekinumab là kháng thể đơn dòng ức chế IL-12/23.'
  },
  {
    id: 'dl-b5-28',
    lesson: 5,
    type: 'clinical',
    question: 'Trong bệnh vảy nến, khái niệm "vảy nến yên lặng" dùng để chỉ tình trạng nào?',
    options: [
      'Thương tổn biến mất hoàn toàn trong thời kỳ tạm lắng (nhưng chưa thể coi là khỏi bệnh hoàn toàn)',
      'Còn một vài mảng khu trú dai dẳng nhiều năm',
      'Bệnh tiến triển thành đỏ da toàn thân',
      'Bệnh nhân không còn triệu chứng ngứa nhưng còn mảng đỏ'
    ],
    answer: 0,
    explanation: 'Khi thương tổn biến mất hoàn toàn gọi là "vảy nến yên lặng"; nếu còn một vài mảng khu trú dai dẳng nhiều tháng/năm gọi là "vảy nến ổn định".'
  },
  {
    id: 'dl-b5-29',
    lesson: 5,
    type: 'clinical',
    question: 'Đặc điểm đau cột sống trong Viêm khớp vảy nến thể khớp trục là:',
    options: [
      'Cứng khớp sau bất động kéo dài (sau ngủ) và giảm dần khi vận động; X-quang có thể thấy "cột sống hình thân tre"',
      'Đau tăng lên khi vận động và hết hoàn toàn khi nghỉ ngơi',
      'Không bao giờ xuất hiện trên X-quang',
      'Chỉ xảy ra ở trẻ sơ sinh'
    ],
    answer: 0,
    explanation: '30–50% bệnh nhân viêm khớp vảy nến có tổn thương khớp trục: cứng khớp sau ngủ, giảm khi vận động; tiến triển gây dính cột sống tạo hình ảnh "cột sống hình thân tre".'
  },
  {
    id: 'dl-b5-30',
    lesson: 5,
    type: 'diagnosis',
    question: 'Vảy nến giọt cần chẩn đoán phân biệt với các bệnh nào sau đây?',
    options: [
      'Vảy phấn hồng, lichen phẳng, vảy phấn dạng lichen mạn tính, giang mai II',
      'Ghẻ Na Uy và chốc lây',
      'Zona và Herpes simplex',
      'Hồng ban nút và mày đay'
    ],
    answer: 0,
    explanation: 'Vảy nến giọt cần phân biệt với vảy phấn hồng, lichen phẳng, vảy phấn dạng lichen mạn tính và giang mai thời kỳ II.'
  },
  {
    id: 'dl-b5-31',
    lesson: 5,
    type: 'treatment',
    question: 'Vai trò của kem dưỡng ẩm trong điều trị vảy nến tại chỗ là gì?',
    options: [
      'Giúp giảm ngứa/đau, ngăn ngừa kích ứng và ngăn ngừa hiện tượng Koebner',
      'Thay thế hoàn toàn thuốc sinh học trong vảy nến mủ',
      'Làm tăng tốc độ bong vảy mica',
      'Chỉ dùng vào ban đêm 1 lần/tuần'
    ],
    answer: 0,
    explanation: 'Dưỡng ẩm bôi nhiều lần/ngày giúp giảm ngứa/đau, ngăn ngừa kích ứng da và từ đó ngăn ngừa hiện tượng Koebner.'
  },
  {
    id: 'dl-b5-32',
    lesson: 5,
    type: 'treatment',
    question: 'Tại Việt Nam, chất nào hay được phối hợp với corticosteroid bôi để vừa bạt sừng bong vảy vừa chống viêm trong vảy nến mảng?',
    options: [
      'Acid salicylic',
      'Lưu huỳnh',
      'Permethrin',
      'Eosin 2%'
    ],
    answer: 0,
    explanation: 'Acid salicylic có tác dụng bạt sừng, bong vảy; khi phối hợp corticosteroid vừa giúp bạt sừng vừa chống viêm hiệu quả.'
  },
  {
    id: 'dl-b5-33',
    lesson: 5,
    type: 'clinical',
    question: 'Hút thuốc lá có mối liên hệ chặt chẽ nhất với thể vảy nến nào sau đây?',
    options: [
      'Vảy nến mủ lòng bàn tay – lòng bàn chân',
      'Vảy nến giọt ở trẻ em',
      'Vảy nến yên lặng',
      'Vảy nến da đầu đơn thuần'
    ],
    answer: 0,
    explanation: 'Hút thuốc lá làm tăng nguy cơ mắc, mức độ nặng, viêm khớp vảy nến và có mối liên hệ chặt chẽ với thể vảy nến mủ lòng bàn tay – lòng bàn chân.'
  },
  {
    id: 'dl-b5-34',
    lesson: 5,
    type: 'recall',
    question: 'Tỷ lệ bệnh nhân vảy nến có ghi nhận yếu tố căng thẳng tinh thần (stress) làm bùng phát bệnh là khoảng:',
    options: [
      '10%',
      '30%',
      '50%',
      '80%'
    ],
    answer: 3,
    explanation: 'Có đến 80% bệnh nhân cho biết stress tinh thần có thể gây bùng phát bệnh vảy nến; ~28% có triệu chứng trầm cảm và ~20% cần điều trị thuốc chống trầm cảm.'
  },
  {
    id: 'dl-b5-35',
    lesson: 5,
    type: 'treatment',
    question: 'Trong điều trị vảy nến bằng thuốc sinh học (ức chế IL-17, IL-23, IL-12/23, TNF-α), hiệu quả PASI 75 sau 12 tuần ở các nhóm thuốc mới đạt trung bình khoảng:',
    options: [
      '20 – 30%',
      '40%',
      '70 – 80%',
      '100% ở mọi bệnh nhân'
    ],
    answer: 2,
    explanation: 'Với các nhóm thuốc sinh học mới, hiệu quả đạt PASI 75 sau 12 tuần trung bình lên đến 70–80% bệnh nhân và duy trì bền vững nhiều tháng.'
  }
];
