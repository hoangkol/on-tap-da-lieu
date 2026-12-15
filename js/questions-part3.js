// Bài 3: Viêm da tiếp xúc (25 câu)
export const QUESTIONS_PART_3 = [
  {
    id: 'dl-b3-01',
    lesson: 3,
    type: 'recall',
    question: 'Điểm khác biệt cốt lõi về cơ chế giữa Viêm da tiếp xúc kích ứng (VDTXKU) và Viêm da tiếp xúc dị ứng (VDTXDU) là:',
    options: [
      'VDTXKU không qua trung gian miễn dịch; VDTXDU là phản ứng quá mẫn miễn dịch type IV',
      'VDTXKU là phản ứng quá mẫn type I; VDTXDU là type III',
      'VDTXKU chỉ xảy ra khi có mẫn cảm trước đó',
      'VDTXDU chỉ xảy ra ở nồng độ hóa chất cực cao'
    ],
    answer: 0,
    explanation: 'VDTX kích ứng là phản ứng viêm không liên quan miễn dịch do tác nhân vật lý/hóa học đạt ngưỡng gây hại trực tiếp; VDTX dị ứng là đáp ứng quá mẫn chậm type IV qua tế bào T đã được mẫn cảm.'
  },
  {
    id: 'dl-b3-02',
    lesson: 3,
    type: 'recall',
    question: '3 giai đoạn chính trong sinh bệnh học của Viêm da tiếp xúc kích ứng theo trình tự là:',
    options: [
      'Mẫn cảm tế bào T → Tăng IgE → Hoại tử',
      'Phá vỡ hàng rào bảo vệ da → Thay đổi tế bào thượng bì → Phóng thích các cytokine gây viêm',
      'Lắng đọng phức hợp miễn dịch → Hoạt hóa bổ thể → Viêm mạch',
      'Tạo kháng thể IgG → Phóng thích histamin → Phù mạch'
    ],
    answer: 1,
    explanation: 'Sinh bệnh học VDTX kích ứng gồm 3 giai đoạn chính: phá vỡ hàng rào bảo vệ da → thay đổi tế bào thượng bì → phóng thích các cytokine gây viêm.'
  },
  {
    id: 'dl-b3-03',
    lesson: 3,
    type: 'clinical',
    question: 'Triệu chứng cơ năng nào giúp phân biệt Viêm da tiếp xúc kích ứng (nhất là thể xuất hiện chậm 8–24h) với Viêm da tiếp xúc dị ứng?',
    options: [
      'Ngứa dữ dội về đêm',
      'Cảm giác bỏng rát, châm chích nổi bật hơn ngứa',
      'Không có bất kỳ cảm giác khó chịu nào',
      'Đau nhức khớp kèm theo'
    ],
    answer: 1,
    explanation: 'Trong VDTX kích ứng, triệu chứng bỏng rát, châm chích tại vị trí tiếp xúc nổi bật hơn ngứa; trong khi VDTX dị ứng thường ngứa rất nhiều.'
  },
  {
    id: 'dl-b3-04',
    lesson: 3,
    type: 'clinical',
    question: 'Viêm da tiếp xúc cấp tính do kiến khoang (họ Paederus) xảy ra do cơ chế nào?',
    options: [
      'Kiến khoang cắn và tiêm nọc độc qua ngòi',
      'Khi đập hoặc phủi trên da, cơ thể kiến vỡ giải phóng dịch chứa paederin gây độc da mạnh',
      'Phản ứng quá mẫn type I qua IgE',
      'Nhiễm khuẩn tụ cầu thứ phát từ chân kiến'
    ],
    answer: 1,
    explanation: 'Kiến khoang không cắn hay đốt, nhưng khi vô tình đập/phủi làm vỡ cơ thể kiến sẽ giải phóng paederin gây viêm da kích ứng cấp tính (hồng ban theo vệt tiếp xúc, mụn nước, mụn mủ, bỏng rát).'
  },
  {
    id: 'dl-b3-05',
    lesson: 3,
    type: 'clinical',
    question: 'Đặc điểm sang thương của Viêm da tiếp xúc do kiến khoang Paederus là:',
    options: [
      'Dát mất sắc tố mất cảm giác',
      'Hồng ban theo hình dạng tiếp xúc, kèm mụn nước, mụn mủ, rộp da và bỏng rát; có thể lan thứ phát (như phù mi mắt)',
      'Săng nền cứng không đau',
      'Mảng vảy trắng bạc hình đồng xu'
    ],
    answer: 1,
    explanation: 'Paederin gây hồng ban theo hình dạng tiếp xúc kèm mụn nước, mụn mủ, rộp da, bỏng rát; nếu dính sang vùng da khác (như gần mắt) sẽ gây viêm da lan rộng và phù mi mắt.'
  },
  {
    id: 'dl-b3-06',
    lesson: 3,
    type: 'recall',
    question: 'Cơ chế hình thành Viêm da tiếp xúc kích ứng MẠN TÍNH là:',
    options: [
      'Tiếp xúc một lần duy nhất với acid đậm đặc',
      'Nhiều đợt chấn thương da dưới ngưỡng lặp lại quá gần nhau khiến hàng rào da không kịp tái tạo hoàn toàn',
      'Di truyền đột biến gen HLA-C*06:02',
      'Do virus VZV tái hoạt'
    ],
    answer: 1,
    explanation: 'VDTX kích ứng mạn tính xảy ra do tích lũy nhiều đợt tiếp xúc chất kích ứng nhẹ dưới ngưỡng với khoảng cách quá gần, không đủ thời gian phục hồi lớp sừng.'
  },
  {
    id: 'dl-b3-07',
    lesson: 3,
    type: 'clinical',
    question: 'Yếu tố môi trường nào làm tăng tính thấm của da với chất kích ứng (xà phòng, dung môi) và dễ gây nứt da?',
    options: [
      'Độ ẩm cao và nhiệt độ ấm',
      'Độ ẩm thấp và nhiệt độ lạnh',
      'Ánh sáng xanh từ màn hình',
      'Áp suất khí quyển cao'
    ],
    answer: 1,
    explanation: 'Độ ẩm thấp và lạnh làm giảm lượng nước và độ đàn hồi của lớp sừng, gây nứt da và tăng tính thấm của da với chất kích ứng.'
  },
  {
    id: 'dl-b3-08',
    lesson: 3,
    type: 'lab',
    question: 'Hình ảnh mô bệnh học điển hình của Viêm da tiếp xúc kích ứng cấp tính là:',
    options: [
      'Xốp bào, hoại tử tế bào thượng bì, thâm nhiễm chủ yếu bạch cầu trung tính quanh mạch máu nông',
      'Tẩm nhuận bạch cầu ái toan đơn thuần không có hoại tử',
      'Vi áp xe chứa tế bào bọt Virchow',
      'Bóng nước dưới thượng bì không có tế bào viêm'
    ],
    answer: 0,
    explanation: 'Mô học VDTX kích ứng điển hình có xốp bào, hoại tử tế bào tạo sừng rải rác (hoặc toàn bộ thượng bì) và thâm nhiễm chủ yếu bạch cầu đa nhân trung tính.'
  },
  {
    id: 'dl-b3-09',
    lesson: 3,
    type: 'treatment',
    question: 'Bước đầu tiên và quan trọng nhất trong điều trị Viêm da tiếp xúc kích ứng là:',
    options: [
      'Dùng kháng sinh toàn thân ngay',
      'Ngưng tiếp xúc với tác nhân gây kích ứng',
      'Chiếu tia PUVA ngay trong ngày đầu',
      'Làm xét nghiệm Patch test khi đang viêm cấp'
    ],
    answer: 1,
    explanation: 'Bước đầu tiên và quan trọng nhất là ngưng tiếp xúc với tác nhân gây kích ứng, kết hợp dưỡng ẩm phục hồi hàng rào da và corticoid thoa nếu cấp tính.'
  },
  {
    id: 'dl-b3-10',
    lesson: 3,
    type: 'recall',
    question: 'Trong Viêm da tiếp xúc dị ứng (VDTXDU), khi cơ thể đã có tình trạng mẫn cảm trước đó thì lần tái tiếp xúc:',
    options: [
      'Cần nồng độ dị nguyên cực cao mới gây bệnh',
      'Chỉ cần nồng độ rất thấp của dị nguyên cũng đủ gây phản ứng viêm da',
      'Không bao giờ gây phản ứng nữa do đã có miễn dịch bảo vệ',
      'Phản ứng xảy ra tức thì trong vòng 5 phút'
    ],
    answer: 1,
    explanation: 'Một khi tế bào T đã được mẫn cảm (type IV), chỉ cần tái tiếp xúc với nồng độ rất thấp của dị nguyên cũng kích hoạt giải phóng cytokine gây VDTX dị ứng.'
  },
  {
    id: 'dl-b3-11',
    lesson: 3,
    type: 'clinical',
    question: 'Thời gian khởi phát sang thương tại vị trí da tái tiếp xúc dị nguyên trong Viêm da tiếp xúc dị ứng thường là:',
    options: [
      'Trong vòng 1 – 3 phút',
      'Thường trên 48 giờ sau tái tiếp xúc',
      'Sau 3 tháng',
      'Sau 1 năm'
    ],
    answer: 1,
    explanation: 'Do là đáp ứng quá mẫn chậm type IV qua trung gian tế bào T, sang thương VDTX dị ứng thường xuất hiện trên 48 giờ sau tái tiếp xúc dị nguyên.'
  },
  {
    id: 'dl-b3-12',
    lesson: 3,
    type: 'clinical',
    question: 'Kiểu hình phân bố đặc trưng lúc khởi phát của Viêm da tiếp xúc dị ứng là:',
    options: [
      'Đối xứng hai bên mặt duỗi chi',
      'Giới hạn tại vùng tiếp xúc dị nguyên (dây thắt lưng, cổ tay đeo đồng hồ, cổ áo, môi...)',
      'Theo một bên dermatome',
      'Chỉ ở da đầu và lòng bàn chân'
    ],
    answer: 1,
    explanation: 'Khởi phát chỉ giới hạn tại vùng da tiếp xúc chất gây dị ứng (dây đồng hồ, khóa thắt lưng chứa niken, vòng cổ, son môi...), sau đó có thể lan ra vị trí khác.'
  },
  {
    id: 'dl-b3-13',
    lesson: 3,
    type: 'lab',
    question: 'Tiêu chuẩn vàng trong chẩn đoán nguyên nhân gây Viêm da tiếp xúc dị ứng là:',
    options: [
      'Sinh thiết da',
      'Xét nghiệm áp da (Patch test / T.R.U.E test)',
      'Định lượng IgE toàn phần huyết thanh',
      'Nhuộm soi KOH 20%'
    ],
    answer: 1,
    explanation: 'Xét nghiệm áp da (Patch test, T.R.U.E test) đọc kết quả ở 48h–72h là tiêu chuẩn vàng để tìm dị nguyên gây VDTX dị ứng.'
  },
  {
    id: 'dl-b3-14',
    lesson: 3,
    type: 'diagnosis',
    question: 'Chỉ định nào sau đây phù hợp để làm xét nghiệm áp da (Patch test)?',
    options: [
      'Nghi ngờ VDTX dị ứng, VDTX dai dẳng không đáp ứng điều trị, VDTX tái phát hoặc không điển hình',
      'Mày đay cấp tính do lạnh',
      'Săng giang mai thời kỳ I',
      'Nhiễm nấm bẹn điển hình'
    ],
    answer: 0,
    explanation: 'Patch test được chỉ định khi nghi ngờ VDTX dị ứng, VDTX dai dẳng không đáp ứng điều trị, VDTX tái phát hoặc biểu hiện không điển hình.'
  },
  {
    id: 'dl-b3-15',
    lesson: 3,
    type: 'treatment',
    question: 'Phác đồ điều trị Viêm da tiếp xúc dị ứng mức độ NẶNG, lan tỏa là:',
    options: [
      'Chỉ cần rửa bằng nước muối sinh lý',
      'Prednisone uống liều 1 mg/kg/ngày trong 1 tuần, sau đó giảm liều dần trong 3 – 4 tuần',
      'Thoa kem kháng histamin toàn thân',
      'Acyclovir 800 mg × 5 lần/ngày'
    ],
    answer: 1,
    explanation: 'VDTX dị ứng cấp khu trú dùng corticoid thoa 2–3 tuần; thể nặng lan tỏa dùng Prednisone uống 1 mg/kg/ngày × 1 tuần rồi giảm liều dần trong 3–4 tuần.'
  },
  {
    id: 'dl-b3-16',
    lesson: 3,
    type: 'treatment',
    question: 'Thuốc nào sau đây cần TRÁNH dùng dạng thoa tại chỗ trong điều trị Viêm da tiếp xúc dị ứng vì có thể tự gây dị ứng tiếp xúc nặng thêm?',
    options: [
      'Kem dưỡng ẩm ceramide',
      'Thuốc thoa chứa kháng histamin hoặc thuốc tê tại chỗ',
      'Corticosteroid thoa',
      'Nước muối sinh lý'
    ],
    answer: 1,
    explanation: 'Cần tránh điều trị tại chỗ bằng thoa kháng histamin hoặc thuốc tê vì chính các chất này là dị nguyên dễ gây VDTX dị ứng.'
  },
  {
    id: 'dl-b3-17',
    lesson: 3,
    type: 'clinical',
    question: 'Sau khi đã ngưng tiếp xúc hoàn toàn với tác nhân gây dị ứng, sang thương VDTX dị ứng có thể mất khoảng bao lâu mới lui hoàn toàn?',
    options: [
      '24 giờ',
      '3 ngày',
      'Khoảng 6 tuần',
      '6 tháng'
    ],
    answer: 2,
    explanation: 'VDTX kích ứng thường lui trong vòng 2 tuần sau ngưng tiếp xúc; còn VDTX dị ứng có thể tồn tại và mất khoảng 6 tuần mới lui hoàn toàn.'
  },
  {
    id: 'dl-b3-18',
    lesson: 3,
    type: 'recall',
    question: 'Yếu tố tiên lượng xấu của Viêm da tiếp xúc kích ứng bao gồm:',
    options: [
      'Giới tính nam và da dầu',
      'Tiền căn dị ứng, giới tính nữ, có viêm da tiếp xúc dị ứng kèm theo',
      'Tuổi thanh niên khỏe mạnh',
      'Sống ở vùng khí hậu ẩm'
    ],
    answer: 1,
    explanation: 'Yếu tố tiên lượng xấu của VDTX kích ứng gồm: tiền căn dị ứng, giới tính nữ và có VDTX dị ứng kèm theo.'
  },
  {
    id: 'dl-b3-19',
    lesson: 3,
    type: 'lab',
    question: 'Đặc điểm mô học của Viêm da tiếp xúc dị ứng giai đoạn CẤP TÍNH là:',
    options: [
      'Xốp bào nhiều mức độ (có thể tạo bóng nước trong thượng bì), thâm nhiễm đơn nhân, mô bào và bạch cầu ái toan ở lớp bì',
      'Hoại tử toàn bộ thượng bì với bạch cầu trung tính ưu thế',
      'Tăng sản thượng bì dạng vảy nến không có xốp bào',
      'Mất hoàn toàn lớp hạt'
    ],
    answer: 0,
    explanation: 'VDTX dị ứng cấp có xốp bào rõ (có thể tạo bóng nước trong thượng bì) kèm thâm nhiễm bạch cầu đơn nhân, mô bào, bạch cầu ái toan; giai đoạn mạn mới tăng sản dạng vảy nến.'
  },
  {
    id: 'dl-b3-20',
    lesson: 3,
    type: 'treatment',
    question: 'Với VDTX kích ứng mạn tính dạng tăng sừng lòng bàn tay – bàn chân không đáp ứng tại chỗ, có thể cân nhắc thuốc hệ thống nào?',
    options: [
      'Acitretin (retinoid hệ thống), Methotrexate, Cyclosporine hoặc liệu pháp sinh học / NB-UVB / PUVA',
      'Ivermectin uống',
      'Benzathine penicillin G',
      'Griseofulvin'
    ],
    answer: 0,
    explanation: 'VDTX kích ứng mạn tính kháng trị hoặc tăng sừng lòng bàn tay-chân có thể dùng NB-UVB/PUVA, retinoid hệ thống (acitretin) hoặc thuốc điều hòa miễn dịch (MTX, cyclosporine, sinh học).'
  },
  {
    id: 'dl-b3-21',
    lesson: 3,
    type: 'diagnosis',
    question: 'Một thợ làm tóc bị khô da, nứt nẻ, lichen hóa và đau rát ở hai bàn tay tiến triển nhiều tháng sau khi tiếp xúc nước và thuốc uốn tóc hàng ngày. Chẩn đoán phù hợp nhất là:',
    options: [
      'Viêm da tiếp xúc kích ứng mạn tính',
      'Zona thần kinh hai bên',
      'Hội chứng Stevens-Johnson',
      'Ghẻ Na Uy'
    ],
    answer: 0,
    explanation: 'Tiếp xúc lặp đi lặp lại với nước, chất tẩy rửa/hóa chất làm tóc gây tổn thương dưới ngưỡng tích lũy → khô da, nứt nẻ, lichen hóa, giới hạn ít rõ là VDTX kích ứng mạn tính.'
  },
  {
    id: 'dl-b3-22',
    lesson: 3,
    type: 'clinical',
    question: 'Tại sao người lớn tuổi và trẻ nhỏ dễ bị Viêm da tiếp xúc kích ứng nặng hơn?',
    options: [
      'Do phản ứng quá mẫn type IV mạnh hơn',
      'Do hàng rào thượng bì kém bền vững hơn',
      'Do tiết bã nhờn quá mức',
      'Do nhiễm nấm Candida kèm theo'
    ],
    answer: 1,
    explanation: 'Trẻ nhỏ và người già dễ bị VDTX kích ứng và lâm sàng thường nặng hơn do hàng rào thượng bì kém bền vững.'
  },
  {
    id: 'dl-b3-23',
    lesson: 3,
    type: 'clinical',
    question: 'Một bệnh nhân nam xuất hiện mảng hồng ban ngứa nhiều, có mụn nước đúng vị trí mặt đồng hồ đeo tay kim loại sau khi đeo đồng hồ mới được 3 ngày. Dị nguyên thường gặp nhất là:',
    options: [
      'Paederin',
      'Niken trong kim loại đồng hồ/trang sức',
      'Chất tẩy rửa kiềm',
      'Tia cực tím'
    ],
    answer: 1,
    explanation: 'Niken trong đồng hồ, trang sức, khóa thắt lưng là nguyên nhân kinh điển của viêm da tiếp xúc dị ứng tại vị trí tiếp xúc.'
  },
  {
    id: 'dl-b3-24',
    lesson: 3,
    type: 'recall',
    question: 'Trong VDTX kích ứng cấp tính, nếu bị dính chất độc từ kiến khoang lên da, biện pháp xử trí ban đầu ngay lập tức là:',
    options: [
      'Đập mạnh thêm để giết kiến',
      'Rửa sạch ngay vùng da tiếp xúc (tránh chạm tay lan sang vùng khác như mắt)',
      'Đắp thuốc nam lên vết thương',
      'Chờ 48 giờ rồi đi làm Patch test'
    ],
    answer: 1,
    explanation: 'Nếu không rửa ngay dịch chứa paederin sẽ gây viêm da cấp tính và lây lan thứ phát sang vùng khác (đặc biệt vùng mắt gây phù mi mắt).'
  },
  {
    id: 'dl-b3-25',
    lesson: 3,
    type: 'diagnosis',
    question: 'Cặp tiêu chí nào giúp phân biệt tốt nhất VDTX kích ứng cấp tính với VDTX dị ứng?',
    options: [
      'Kích ứng: bỏng rát > ngứa, xảy ra nhanh (phút–giờ), giới hạn rất rõ; Dị ứng: ngứa > bỏng rát, khởi phát muộn (>48h), có thể lan rộng',
      'Kích ứng: luôn có sốt cao; Dị ứng: hạ thân nhiệt',
      'Kích ứng: Patch test (+); Dị ứng: Patch test (-)',
      'Kích ứng: chỉ ở trẻ em; Dị ứng: chỉ ở người già'
    ],
    answer: 0,
    explanation: 'VDTX kích ứng cấp xảy ra nhanh, bỏng rát nổi trội, khu trú rõ tại vùng tiếp xúc; VDTX dị ứng xuất hiện muộn (>48h sau tái tiếp xúc), ngứa nhiều, có thể lan ra vùng khác và Patch test (+).'
  }
];
