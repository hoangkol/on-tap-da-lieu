// Bài 1: Sang thương da căn bản (30 câu)
export const QUESTIONS_PART_1 = [
  {
    id: 'dl-b1-01',
    lesson: 1,
    type: 'recall',
    question: 'Theo phân loại sang thương da căn bản, nhóm nào sau đây đều là sang thương nguyên phát?',
    options: [
      'Dát, sẩn, mụn nước, bóng nước, cục',
      'Dát, vảy tiết, trợt, loét, sẹo',
      'Sẩn phù, mảng, lichen hóa, teo da',
      'Mụn mủ, vết xước, nứt, hoại thư'
    ],
    answer: 0,
    explanation: 'Sang thương nguyên phát là những thay đổi sớm của da chưa qua diễn tiến tự nhiên hay tác động bên ngoài, gồm: dát, sẩn, sẩn phù, mảng, mụn nước, bóng nước, mụn mủ, cục...'
  },
  {
    id: 'dl-b1-02',
    lesson: 1,
    type: 'recall',
    question: 'Phân loại theo mặt phẳng da, sang thương nào sau đây thuộc nhóm sang thương phẳng (ngang mặt da)?',
    options: [
      'Sẩn phù',
      'Dát',
      'Mụn mủ',
      'Teo da'
    ],
    answer: 1,
    explanation: 'Dát là sang thương phẳng ngang mặt da (chỉ thay đổi màu sắc, không nhô lên và không lõm xuống). Sẩn phù, mụn mủ là sang thương lồi; teo da là sang thương lõm.'
  },
  {
    id: 'dl-b1-03',
    lesson: 1,
    type: 'recall',
    question: 'Sự khác biệt cơ bản giữa "Dát" và "Khoảng" là:',
    options: [
      'Dát có chứa dịch còn khoảng thì đặc',
      'Dát kích thước < 1 cm còn khoảng kích thước > 1 cm',
      'Dát nhô cao trên mặt da còn khoảng nằm ngang mặt da',
      'Dát là sang thương thứ phát còn khoảng là sang thương nguyên phát'
    ],
    answer: 1,
    explanation: 'Cả dát và khoảng đều là sự thay đổi màu sắc da, không nhô lên và không lõm xuống; dát có kích thước < 1 cm, còn khoảng có kích thước > 1 cm.'
  },
  {
    id: 'dl-b1-04',
    lesson: 1,
    type: 'clinical',
    question: 'Đặc điểm nào giúp phân biệt "Dát xuất huyết" với "Hồng ban" khi thăm khám lâm sàng?',
    options: [
      'Dát xuất huyết gồ cao trên mặt da',
      'Dát xuất huyết không biến mất khi đè ép (nghiệm pháp ấn kính)',
      'Hồng ban không có tính chất viêm',
      'Hồng ban chuyển màu tuần tự từ đỏ sang tím, xanh, vàng'
    ],
    answer: 1,
    explanation: 'Hồng ban và dát mạch máu biến mất dưới sức đè ép, trong khi dát xuất huyết do thoát hồng cầu ra ngoài mạch nên đè không biến mất và tự tiêu sau 1–2 tuần qua các màu đỏ → tím → xanh → vàng.'
  },
  {
    id: 'dl-b1-05',
    lesson: 1,
    type: 'recall',
    question: 'Nguyên nhân nào sau đây gây "dát mất sắc tố hoàn toàn"?',
    options: [
      'Nám má, tàn nhang',
      'Lang ben',
      'Bạch biến, bạch tạng',
      'Xăm mình, dát Mông Cổ'
    ],
    answer: 2,
    explanation: 'Lang ben gây dát giảm sắc tố (giảm lượng melanin), còn bạch biến và bạch tạng gây dát mất sắc tố hoàn toàn.'
  },
  {
    id: 'dl-b1-06',
    lesson: 1,
    type: 'clinical',
    question: 'Một bệnh nhân có nhiều sẩn màu da, bề mặt trơn láng, đặc biệt có lõm ở trung tâm. Hình thái này gợi ý bệnh lý nào?',
    options: [
      'Lichen phẳng',
      'U mềm lây',
      'U vàng',
      'Vảy nến'
    ],
    answer: 1,
    explanation: 'Sẩn màu da có lõm trung tâm là đặc điểm kinh điển của bệnh u mềm lây. Lichen phẳng có sẩn màu tím; u vàng có sẩn màu vàng; vảy nến có sẩn/mảng đỏ.'
  },
  {
    id: 'dl-b1-07',
    lesson: 1,
    type: 'recall',
    question: 'Cơ chế bệnh sinh và diễn tiến thời gian của "Sẩn phù" là:',
    options: [
      'Tăng sinh tế bào thượng bì, tồn tại hàng tháng',
      'Phù ở phần nhú bì, thoáng qua và biến mất sau 24 – 48 giờ',
      'Hoại tử lớp bì, lành để lại sẹo',
      'Tích tụ bạch cầu đa nhân trong thượng bì'
    ],
    answer: 1,
    explanation: 'Sẩn phù nhô lên bề mặt da, thường nhợt nhạt ở trung tâm với viền hồng ban, xảy ra thoáng qua do phù ở lớp nhú bì và biến mất sau 24–48 giờ.'
  },
  {
    id: 'dl-b1-08',
    lesson: 1,
    type: 'recall',
    question: 'Định nghĩa nào đúng về "Mảng"?',
    options: [
      'Sang thương lỏng chứa dịch trong, đường kính > 1 cm',
      'Sang thương nhô trên mặt da hình cao nguyên, diện tích bề mặt > 1 cm',
      'Sang thương đặc nằm sâu trong bì hoặc hạ bì, sờ rõ hơn nhìn',
      'Sang thương mất chất đến tận lớp bì'
    ],
    answer: 1,
    explanation: 'Mảng là sang thương nhô trên mặt da hình cao nguyên chiếm phần lớn diện tích bề mặt > 1 cm, giới hạn thường rõ, có thể do nhiều sẩn hợp lại.'
  },
  {
    id: 'dl-b1-09',
    lesson: 1,
    type: 'lab',
    question: 'Cơ chế hình thành mụn nước trong bệnh Chàm (eczema) là:',
    options: [
      'Hiện tượng tiêu gai',
      'Hiện tượng xốp bào (spongiosis)',
      'Tăng sinh mạch máu lớp bì',
      'Phù nhú bì đơn thuần'
    ],
    answer: 1,
    explanation: 'Mụn nước hình thành do tổn thương lớp thượng bì (virus như zona/herpes/thủy đậu), hiện tượng xốp bào (chàm), hoặc phân tách bì–thượng bì (viêm da dạng herpes).'
  },
  {
    id: 'dl-b1-10',
    lesson: 1,
    type: 'lab',
    question: 'Bóng nước trong bệnh Pemphigus thông thường hình thành ở vị trí nào và theo cơ chế nào?',
    options: [
      'Dưới thượng bì do phân tách vùng nối bì – thượng bì',
      'Trong lớp thượng bì sâu do hiện tượng tiêu gai',
      'Trong lớp nhú bì do phù nề cấp tính',
      'Trong lớp sừng do rối loạn keratin hóa'
    ],
    answer: 1,
    explanation: 'Pemphigus hình thành bóng nước trong thượng bì do hiện tượng tiêu gai: lớp nông là pemphigus hồng ban (lá), lớp sâu là pemphigus thông thường. Bóng nước dạng pemphigus nằm dưới thượng bì.'
  },
  {
    id: 'dl-b1-11',
    lesson: 1,
    type: 'recall',
    question: 'Mụn mủ hình thành chủ yếu do cơ chế nào?',
    options: [
      'Tăng sinh tế bào sừng',
      'Tăng bạch cầu đa nhân',
      'Giãn mao mạch thường trực',
      'Lắng đọng sắc tố ngoại lai'
    ],
    answer: 1,
    explanation: 'Mụn mủ là sang thương giống mụn nước nhưng chứa mủ, cơ chế do tăng bạch cầu đa nhân.'
  },
  {
    id: 'dl-b1-12',
    lesson: 1,
    type: 'clinical',
    question: 'Đặc điểm của "Gôm" trong sang thương da căn bản là:',
    options: [
      'Sang thương phẳng, mất sắc tố hoàn toàn',
      'Cục viêm bán cấp/mạn, ban đầu cứng sau hóa mềm, da đỏ tím rồi vỡ tạo loét sâu để lại sẹo xấu',
      'Mảng hồng ban hình bia bắn 3 vòng',
      'Đám da dày lichen hóa do cào gãi'
    ],
    answer: 1,
    explanation: 'Gôm là những cục viêm bán cấp hay mạn (gặp trong giang mai, lao, nấm sâu), ban đầu cứng sau hóa mềm, da đỏ tím, vỡ ra tạo vết loét sâu và lành để lại sẹo xấu.'
  },
  {
    id: 'dl-b1-13',
    lesson: 1,
    type: 'clinical',
    question: 'Trong các loại vảy da sau, loại vảy nào đặc trưng cho bệnh Vảy nến?',
    options: [
      'Vảy mịn như phấn',
      'Vảy mica (phiến mỏng trắng bạc xếp chồng)',
      'Viền vảy tróc',
      'Vảy tróc thành mảng lớn'
    ],
    answer: 1,
    explanation: 'Vảy mica gặp trong vảy nến, pemphigus lá; vảy mịn gặp trong vảy phấn hồng, lang ben, chàm; viền vảy tróc gặp trong nhiễm liên cầu; vảy tróc thành mảng gặp trong hội chứng Lyell.'
  },
  {
    id: 'dl-b1-14',
    lesson: 1,
    type: 'clinical',
    question: 'Vảy tiết (mài) màu vàng như mật ong là dấu hiệu đặc trưng gợi ý bệnh lý nào?',
    options: [
      'Chàm cấp tính',
      'Bệnh chốc (do liên cầu/tụ cầu)',
      'Viêm mao mạch hoại tử',
      'Vảy nến mảng'
    ],
    answer: 1,
    explanation: 'Vảy mủ màu vàng hoặc như mật ong đặc trưng cho bệnh chốc; vảy huyết thanh màu ngà gặp trong chàm; vảy máu màu nâu đen gặp trong viêm mao mạch hoại tử.'
  },
  {
    id: 'dl-b1-15',
    lesson: 1,
    type: 'diagnosis',
    question: 'Điểm khác biệt quan trọng nhất giữa "Trợt" và "Loét" là:',
    options: [
      'Trợt có kích thước > 1 cm còn loét < 1 cm',
      'Trợt chỉ mất thượng bì nên lành không để lại sẹo; Loét mất đến lớp bì nên lành để lại sẹo',
      'Trợt luôn đau còn loét không bao giờ đau',
      'Trợt thuộc sang thương nguyên phát còn loét thuộc sang thương thứ phát'
    ],
    answer: 1,
    explanation: 'Cả trợt và loét đều là sang thương thứ phát. Trợt (lở) chỉ mất thượng bì nên khi khỏi không để lại sẹo; loét mất da đến tận lớp bì nên khi lành để lại sẹo.'
  },
  {
    id: 'dl-b1-16',
    lesson: 1,
    type: 'clinical',
    question: 'Vết loét nào sau đây thường KHÔNG đau trên lâm sàng?',
    options: [
      'Loét áp-tơ (apth)',
      'Ghẻ cóc',
      'Săng giang mai, Herpes',
      'Viêm da mủ hoại thư'
    ],
    answer: 2,
    explanation: 'Theo bài giảng, loét đau gặp trong apth, ghẻ cóc; loét không đau gặp trong giang mai, hạ cam mềm (trong bảng phân loại chung của bài 1, lưu ý bài 11 mô tả hạ cam mềm đau, còn săng giang mai không đau).'
  },
  {
    id: 'dl-b1-17',
    lesson: 1,
    type: 'clinical',
    question: 'Khi vết nứt làm tổn thương đến lớp nhú bì, đặc điểm quan sát được là gì?',
    options: [
      'Vết trắng hồng xung quanh',
      'Chất tiết đông lại thành vảy tiết vàng trong',
      'Chất tiết có lẫn máu nên đông lại thành vảy tiết đen và dính',
      'Không có chất tiết, chỉ tróc vảy mịn'
    ],
    answer: 2,
    explanation: 'Nứt tổn thương lớp sừng cho vết trắng hồng; lớp gai cho vảy tiết; nhú bì có mạch máu nên chất tiết lẫn máu tạo vảy tiết đen và dính.'
  },
  {
    id: 'dl-b1-18',
    lesson: 1,
    type: 'recall',
    question: 'Đặc điểm nào đúng khi mô tả bề mặt của "Sẹo"?',
    options: [
      'Còn nguyên vẹn các nang lông và tuyến mồ hôi',
      'Da trơn mỏng và không có các bộ phận phụ như lông và tuyến',
      'Luôn luôn lõm xuống dưới mặt da',
      'Chỉ hình thành sau chấn thương nông ở thượng bì'
    ],
    answer: 1,
    explanation: 'Trên bề mặt sẹo, da trơn mỏng và không có các bộ phận phụ như lông và tuyến; sẹo có thể phì đại (lồi) hoặc teo.'
  },
  {
    id: 'dl-b1-19',
    lesson: 1,
    type: 'clinical',
    question: 'Hiện tượng "Lichen hóa" được định nghĩa là:',
    options: [
      'Thượng bì mỏng đi, da có nhiều nếp nhăn thấy tĩnh mạch bên dưới',
      'Đám da dày, thẫm màu, thâm nhiễm, các nếp da nổi rõ kèm ngứa mạn tính do cào gãi lâu ngày',
      'Mất sắc tố hoàn toàn khu trú ở nếp gấp',
      'Các sẩn nhỏ xếp thành đường thẳng do chấn thương'
    ],
    answer: 1,
    explanation: 'Lichen hóa là đám da dày, thẫm màu, thâm nhiễm, các nếp vân da nổi rõ có ngứa mạn tính do cào gãi lâu ngày, điển hình trong chàm mạn tính.'
  },
  {
    id: 'dl-b1-20',
    lesson: 1,
    type: 'clinical',
    question: 'Hình thái sang thương "hình bia bắn (target)" điển hình trong hồng ban đa dạng có đặc điểm:',
    options: [
      'Trung tâm nhạt màu hơn ngoại vi, viền ngoài có mụn nước',
      'Có 3 vùng với phần trung tâm sẫm màu hơn phần ngoại vi',
      'Các đường giao nhau tạo hình mạng lưới đều đặn',
      'Hình vòng cung không hoàn chỉnh hợp nhất thành đa cung'
    ],
    answer: 1,
    explanation: 'Hình bia điển hình có 3 vùng với trung tâm đỏ tía sẫm màu (sẫm hơn phần bên ngoài), bao quanh bởi vùng hồng nhạt và viền hồng ban sẫm. Nếu trung tâm nhạt hơn ngoại vi thì gọi là "hình vòng".'
  },
  {
    id: 'dl-b1-21',
    lesson: 1,
    type: 'diagnosis',
    question: 'Sang thương sắp xếp "dạng đường" (linear) thường gợi ý cơ chế hoặc bệnh lý nào?',
    options: [
      'Tác nhân tiếp xúc bên ngoài hoặc hiện tượng Koebner do cào gãi (rãnh ghẻ, lichen phẳng)',
      'Nhiễm virus Herpes simplex tái phát',
      'Bệnh hồng ban đa dạng do thuốc',
      'Viêm mạch mạng xanh tím'
    ],
    answer: 0,
    explanation: 'Sắp xếp dạng đường thẳng thường ngụ ý tác nhân tiếp xúc bên ngoài (VDTX do cây thường xuân độc) hoặc hiện tượng Koebner do cào gãi (rãnh ghẻ, lichen phẳng).'
  },
  {
    id: 'dl-b1-22',
    lesson: 1,
    type: 'clinical',
    question: 'Sang thương hình lượn sóng (serpiginous) giống hình con rắn đặc trưng cho bệnh nào?',
    options: [
      'Nấm thân',
      'Ấu trùng di chuyển (Larva migrans)',
      'Chàm đồng tiền',
      'Bệnh zona'
    ],
    answer: 1,
    explanation: 'Hình lượn sóng giống con rắn là hình thái điển hình của bệnh ấu trùng di chuyển dưới da.'
  },
  {
    id: 'dl-b1-23',
    lesson: 1,
    type: 'clinical',
    question: 'Phân bố sang thương một bên cơ thể, nằm trong vùng chi phối của một rễ thần kinh hướng tâm gọi là phân bố:',
    options: [
      'Theo đường cong Blaschko',
      'Theo dermatome',
      'Theo mạch bạch huyết',
      'Theo vùng tiết bã'
    ],
    answer: 1,
    explanation: 'Phân bố theo dermatome (một bên cơ thể, vùng chi phối 1 rễ thần kinh cảm giác) là dấu hiệu kinh điển của bệnh Herpes zoster (Zona).'
  },
  {
    id: 'dl-b1-24',
    lesson: 1,
    type: 'recall',
    question: 'Phân bố theo đường cong Blaschko phản ánh điều gì?',
    options: [
      'Đường đi của mạch bạch huyết từ ngoại vi về trung tâm',
      'Đường di chuyển của tế bào da trong thời kỳ phôi thai',
      'Vùng da tiếp xúc trực tiếp với ánh sáng mặt trời',
      'Vùng phân bố dày đặc tuyến bã nhờn'
    ],
    answer: 1,
    explanation: 'Đường cong Blaschko là các đường di chuyển của tế bào da trong thời kỳ phôi thai (dọc trên chi, ngang cong trên thân mình), gặp trong bớt thượng bì sùi viêm thành dải.'
  },
  {
    id: 'dl-b1-25',
    lesson: 1,
    type: 'clinical',
    question: 'Bệnh lý nào sau đây có phân bố điển hình ở "mặt duỗi chi" (khuỷu tay, đầu gối)?',
    options: [
      'Viêm da cơ địa ở trẻ lớn',
      'Vảy nến',
      'Viêm kẽ do nấm Candida',
      'Viêm da tiết bã'
    ],
    answer: 1,
    explanation: 'Vảy nến điển hình phân bố đối xứng ở mặt duỗi chi (đầu gối, khuỷu tay); ngược lại viêm da cơ địa ở trẻ em/người lớn phân bố ở mặt gấp (hố khuỷu, khoeo).'
  },
  {
    id: 'dl-b1-26',
    lesson: 1,
    type: 'clinical',
    question: 'Phân bố ở vùng tiết bã bao gồm các vị trí nào sau đây?',
    options: [
      'Lòng bàn tay, lòng bàn chân',
      'Da đầu, lông mày, nếp mũi má, sau tai, giữa ngực, nách',
      'Mặt duỗi cẳng chân và mu bàn chân',
      'Vùng tã lót ở trẻ nhũ nhi'
    ],
    answer: 1,
    explanation: 'Vùng tiết bã gồm các vị trí có lông/tuyến bã phát triển: da đầu, lông mày, râu, giữa ngực, nách, sinh dục, nếp mũi má và sau tai.'
  },
  {
    id: 'dl-b1-27',
    lesson: 1,
    type: 'diagnosis',
    question: 'Một bệnh nhân có các nút/cục sắp xếp thành hàng dọc từ mu bàn tay lên cẳng tay. Kiểu phân bố theo mạch bạch huyết này gợi ý:',
    options: [
      'Rối loạn di truyền phôi thai',
      'Tác nhân truyền nhiễm lan rộng từ ngoại vi về trung tâm (như nấm Sporotrichose)',
      'Dị ứng thuốc toàn thân',
      'Viêm da cơ địa bội nhiễm'
    ],
    answer: 1,
    explanation: 'Phân bố dọc theo mạch bạch huyết ám chỉ một tác nhân truyền nhiễm đang lan rộng từ ngoại vi về phía trung tâm.'
  },
  {
    id: 'dl-b1-28',
    lesson: 1,
    type: 'clinical',
    question: 'Vết xước do cào gãi làm mất một phần thượng bì. Khi lành vết xước thường để lại:',
    options: [
      'Sẹo lồi phì đại',
      'Không để lại sẹo, thường để lại vệt mất hoặc giảm sắc tố',
      'Loét sâu mãn tính',
      'Gôm xơ hóa'
    ],
    answer: 1,
    explanation: 'Vết xước chỉ mất phần nông của thượng bì nên khi khỏi không để lại sẹo, thường chỉ để lại vệt giảm hoặc mất sắc tố tạm thời.'
  },
  {
    id: 'dl-b1-29',
    lesson: 1,
    type: 'recall',
    question: 'Nguyên nhân nào sau đây gây "Teo da" do thay đổi mô liên kết và mô đàn hồi?',
    options: [
      'Tai biến do corticoid bôi kéo dài, lupus đỏ mạn, rạn da',
      'Ghẻ Nauy',
      'Mày đay cấp tính',
      'Bệnh chốc lây'
    ],
    answer: 0,
    explanation: 'Teo da (teo thượng bì và/hoặc teo bì) gặp trong lupus đỏ mạn, xơ cứng bì khu trú, lichen xơ cứng teo, tai biến do corticoid, rạn da, lão hóa da.'
  },
  {
    id: 'dl-b1-30',
    lesson: 1,
    type: 'clinical',
    question: 'Sang thương sắp xếp "theo nhóm / thành chùm" (grouped) trên nền hồng ban là đặc điểm điển hình của:',
    options: [
      'Bệnh Herpes simplex / Zona',
      'Bệnh bạch biến',
      'Hồng ban nút',
      'U hạt vòng'
    ],
    answer: 0,
    explanation: 'Các mụn nước tập trung lại với nhau theo nhóm/chùm trên nền hồng ban là đặc điểm kinh điển của Herpes simplex và Zona.'
  }
];
