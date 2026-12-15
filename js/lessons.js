export const TYPE_LABELS = {
  recall: 'Lý thuyết trọng tâm',
  clinical: 'Lâm sàng & Dấu hiệu',
  diagnosis: 'Chẩn đoán & Phân biệt',
  lab: 'Cận lâm sàng & GPB',
  treatment: 'Điều trị & Phác đồ'
};

export const LESSONS = [
  {
    id: 1,
    code: 'Bài 1',
    title: 'Sang thương da căn bản',
    shortDesc: 'Phân loại sang thương nguyên phát – thứ phát, phẳng – lồi – lõm, hình dạng sắp xếp và kiểu phân bố.',
    images: [],
    objectives: [
      'Phân biệt sang thương nguyên phát (dát, sẩn, sẩn phù, mảng, mụn nước, bóng nước, mụn mủ, cục) và thứ phát (vảy, vảy tiết, trợt, loét, vết xước, nứt, sẹo, teo, lichen hóa).',
      'Phân loại sang thương theo mặt phẳng da: phẳng (ngang mặt da), lồi (trên mặt da) và lõm (dưới mặt da).',
      'Nhận diện hình dạng và sự sắp xếp sang thương: dạng vòng, hình bia bắn (hồng ban đa dạng), dạng đường (Koebner), đa cung, theo chùm.',
      'Phân biệt kiểu phân bố đặc trưng: dermatome (Zona), đường cong Blaschko, mặt duỗi (Vảy nến), mặt gấp (Viêm da cơ địa), vùng tiết bã.'
    ],
    keyPoints: [
      'Dát < 1 cm, Khoảng > 1 cm (thay đổi màu sắc, không nhô, không lõm). Hồng ban mất khi đè ép; dát xuất huyết đè không mất, đổi màu đỏ → tím → xanh → vàng trong 1–2 tuần.',
      'Sẩn < 1 cm (đặc, không dịch); Sẩn phù do phù nhú bì, thoáng qua (biến mất sau 24–48 giờ); Mảng > 1 cm hình cao nguyên.',
      'Mụn nước < 1 cm (xốp bào, tổn thương thượng bì do virus); Bóng nước (tiêu gai nông/sâu trong pemphigus, phân tách bì-thượng bì); Mụn mủ chứa bạch cầu đa nhân.',
      'Trợt chỉ mất thượng bì nên lành KHÔNG để lại sẹo; Loét mất đến lớp bì nên lành ĐỂ LẠI SẸO. Lichen hóa là đám da dày, thẫm màu, hằn da nổi rõ do gãi lâu ngày.'
    ]
  },
  {
    id: 2,
    code: 'Bài 2',
    title: 'Viêm da cơ địa',
    shortDesc: 'Cơ chế hàng rào da (FLG), miễn dịch Th2/IL-31, 3 giai đoạn tuổi, tiêu chuẩn Hanifin & Rajka và điều trị.',
    images: [
      { src: 'assets/images/image1.png', caption: 'Sinh bệnh học Viêm da cơ địa (hàng rào da, miễn dịch & môi trường)' },
      { src: 'assets/images/image2.png', caption: 'Đặc điểm lâm sàng liên quan đến Viêm da cơ địa' }
    ],
    objectives: [
      'Trình bày vai trò đột biến gen FLG (filaggrin), rối loạn lipid lớp sừng, miễn dịch Th2 (cấp) / Th1–Th22 (mạn), IL-31 và tụ cầu S. aureus (>90%).',
      'Phân biệt biểu hiện theo 3 lứa tuổi: Nhũ nhi (<2 tuổi: mặt, 2 má, chừa vùng tã), Trẻ em (2–12 tuổi), Người lớn (>12 tuổi: nếp gấp, lichen hóa).',
      'Áp dụng bộ tiêu chuẩn Hanifin & Rajka (4 chính, 23 phụ; chẩn đoán khi ≥ 3 chính + ≥ 3 phụ).',
      'Nắm nguyên tắc điều trị: dưỡng ẩm chứa ceramide ngay sau tắm, corticoid bôi đúng độ mạnh theo vùng da, TCIs (tacrolimus) cho vùng da mỏng.'
    ],
    keyPoints: [
      '45% khởi phát trong 6 tháng đầu, 85% trước 5 tuổi; 70% lui bệnh trước tuổi thiếu niên. Bố+mẹ bị → 80% con mắc.',
      'IgE toàn phần tăng ở 70–80% bệnh nhân. Test lẩy da/IgE đặc hiệu thức ăn có giá trị loại trừ cao (95%) nhưng giá trị chẩn đoán thấp (40–60%).',
      'Biến chứng nặng: Eczema herpeticum (nhiễm HSV trên nền VDCĐ → mụn nước, loét tròn đóng mài xuất huyết, sốt, sưng hạch) → điều trị Acyclovir.',
      'Tacrolimus 0,03% – 0,1% (TCIs) không gây teo da, thay thế corticoid ở mặt/mí mắt, không dùng cho trẻ < 2 tuổi.'
    ]
  },
  {
    id: 3,
    code: 'Bài 3',
    title: 'Viêm da tiếp xúc',
    shortDesc: 'Phân biệt VDTX kích ứng (không miễn dịch, kiến khoang) và VDTX dị ứng (quá mẫn type IV, Patch test).',
    images: [
      { src: 'assets/images/image3.png', caption: 'Cơ chế và biểu hiện Viêm da tiếp xúc' },
      { src: 'assets/images/image4.png', caption: 'Kiểu hình phân bố của Viêm da tiếp xúc dị ứng' }
    ],
    objectives: [
      'Phân biệt VDTX kích ứng (không qua miễn dịch, phụ thuộc nồng độ ngưỡng, cảm giác bỏng rát nổi trội) và VDTX dị ứng (quá mẫn type IV, cần mẫn cảm trước đó, ngứa nhiều).',
      'Nhận diện VDTX kích ứng do kiến khoang Paederus (chứa paederin, gây hồng ban, mụn nước/mụn mủ, bỏng rát).',
      'Chỉ định và diễn giải xét nghiệm áp da (Patch test / T.R.U.E test) — tiêu chuẩn vàng tìm nguyên nhân VDTX dị ứng.',
      'Nắm phác đồ xử trí: ngưng tiếp xúc tác nhân, dưỡng ẩm phục hồi hàng rào da, corticoid thoa/uống.'
    ],
    keyPoints: [
      'VDTX kích ứng cấp xảy ra nhanh vài phút–vài giờ (có thể chậm 8–24h dễ nhầm VDTX dị ứng, phân biệt nhờ bỏng rát > ngứa).',
      'VDTX kích ứng mạn tính do nhiều đợt chấn thương dưới ngưỡng lặp lại quá gần không đủ thời gian phục hồi lớp sừng.',
      'VDTX dị ứng là quá mẫn chậm type IV (tế bào T), khởi phát sau tái tiếp xúc thường > 48 giờ, chỉ cần nồng độ rất thấp.',
      'Điều trị VDTX dị ứng nặng lan tỏa: Prednisone uống 1 mg/kg/ngày × 1 tuần, giảm liều dần 3–4 tuần; tránh bôi kháng histamin/thuốc tê tại chỗ.'
    ]
  },
  {
    id: 4,
    code: 'Bài 4',
    title: 'Bệnh Ghẻ',
    shortDesc: 'Sinh học cái ghẻ Sarcoptes scabiei, rãnh ghẻ, ngứa về đêm, ghẻ Na Uy và phác đồ Permethrin / Ivermectin.',
    images: [],
    objectives: [
      'Nắm đặc điểm sinh học cái ghẻ (400 μm, chu kỳ 20 ngày, sống ngoài ký chủ 3–4 ngày, hoạt động mạnh về đêm).',
      'Nhận diện 3 nhóm triệu chứng: đặc hiệu (rãnh ghẻ ~10%), giúp chẩn đoán (mụn nước vùng da non, sẩn cục), không đặc hiệu (vết cào gãi, chàm hóa).',
      'Phân biệt ghẻ thông thường (chừa vùng mặt ở người lớn), ghẻ trẻ em (cả mặt, nhiều sẩn cục nách-bẹn-bìu) và ghẻ Na Uy (suy giảm miễn dịch, hàng nghìn cái ghẻ).',
      'Áp dụng phác đồ điều trị cho bệnh nhân và người tiếp xúc gần, vệ sinh đồ dùng (>60°C hoặc cách ly ≥72 giờ).'
    ],
    keyPoints: [
      'Ủ bệnh lần đầu trung bình 2–6 tuần (có thể 3 tuần); tái nhiễm chỉ 1–3 ngày. Soi Dermoscopy thấy hình ảnh "vệt khói máy bay".',
      'Lựa chọn đầu tay tại chỗ: Permethrin 5% (bôi cổ xuống chân, tắm sau 8–12h, dùng được cho trẻ > 2 tháng và phụ nữ có thai).',
      'Lưu huỳnh 2–10% an toàn cho trẻ < 2 tháng/2 tuổi và phụ nữ có thai; Benzyl benzoat KHÔNG dùng cho trẻ < 2 tuổi (nguy cơ MetHb).',
      'Ivermectin uống liều duy nhất 200 μg/kg (lặp lại ngày 8 nếu nặng/suy giảm miễn dịch); chống chỉ định trẻ < 15 kg, phụ nữ có thai/cho con bú.'
    ]
  },
  {
    id: 5,
    code: 'Bài 5',
    title: 'Vảy nến',
    shortDesc: 'Trục TNF–IL-23–Th17, hiện tượng Koebner, nghiệm pháp Brocq, 5 thể lâm sàng, PASI/DLQI và thuốc sinh học.',
    images: [
      { src: 'assets/images/image5.png', caption: 'Phân loại các thể bệnh Vảy nến' },
      { src: 'assets/images/image6.png', caption: 'Các con đường tín hiệu viêm chính trong Vảy nến' },
      { src: 'assets/images/image7.png', caption: 'Phân bố vị trí thường gặp của Vảy nến' },
      { src: 'assets/images/image8.png', caption: 'Cách tính chỉ số độ nặng PASI' },
      { src: 'assets/images/image9.png', caption: 'Điều trị tại chỗ trong Vảy nến' },
      { src: 'assets/images/image10.png', caption: 'Sơ đồ điều trị Vảy nến thông thường (Bộ Y tế 2023)' },
      { src: 'assets/images/image11.png', caption: 'Thang điều trị Vảy nến theo mức độ nặng' }
    ],
    objectives: [
      'Hiểu cơ chế trục TNF–IL-23–Th17 (vảy nến mảng), đột biến IL-36RN (vảy nến mủ), HLA-C*06:02 (Type I khởi phát sớm) và các yếu tố khởi phát (Koebner, liên cầu, thuốc).',
      'Thực hiện và diễn giải nghiệm pháp Brocq (Phết đèn cầy → Dấu vẩy hành → Giọt sương máu / dấu Auspitz).',
      'Phân biệt 5 thể: Vảy nến mảng (80–90%), Vảy nến giọt (sau viêm họng liên cầu nhóm A), Đỏ da toàn thân (≥90% BSA), Vảy nến mủ, Viêm khớp vảy nến (khớp gian đốt xa, viêm ngón).',
      'Nắm thang điều trị: tại chỗ (corticoid, calcipotriol ≤100 mg/tuần), quang trị liệu (NB-UVB, PUVA), hệ thống (MTX, Ciclosporin, Acitretin) và sinh học.'
    ],
    keyPoints: [
      'Vảy nến nặng khi PASI > 12, hoặc PASI > 10 và DLQI ≥ 10, hoặc bất kỳ chỉ số PASI / BSA / DLQI > 10.',
      'Giải phẫu bệnh: tăng sừng, á sừng, mất lớp hạt, vi áp xe Munro/Kogoj, nhú bì kéo dài, mao mạch giãn cuộn xoắn.',
      'Methotrexate là lựa chọn đầu tay cho vảy nến nặng kèm viêm khớp vảy nến (uống 5–30 mg/tuần, kèm acid folic). Acitretin bắt buộc tránh thai 3 năm sau ngưng thuốc.',
      'Thuốc sinh học: ức chế TNF-α (etanercept, infliximab, adalimumab), IL-12/23 (ustekinumab), IL-17A (secukinumab, ixekizumab), IL-23 (guselkumab, risankizumab).'
    ]
  },
  {
    id: 6,
    code: 'Bài 6',
    title: 'Zona (Herpes Zoster)',
    shortDesc: 'Tái hoạt VZV theo dermatome 1 bên, thể đặc biệt (Zona mắt, Ramsay Hunt), đau sau zona và cửa sổ 72 giờ.',
    images: [],
    objectives: [
      'Nắm cơ chế tái hoạt virus Varicella zoster (VZV) từ hạch thần kinh cảm giác cạnh cột sống theo 1 bên dermatome không vượt quá đường giữa.',
      'Nhận diện các thể đặc biệt: Zona mắt (nhánh V1, nguy cơ mù), Hội chứng Ramsay Hunt (hạch gối dây VII: liệt mặt 1 bên, mụn nước ống tai, mất vị giác 2/3 trước lưỡi), Zona xương cùng (S2–S4).',
      'Chỉ định cận lâm sàng (phết Tzanck có tế bào gai lệch hình & đa nhân khổng lồ, PCR, DFA) và chẩn đoán phân biệt.',
      'Áp dụng phác đồ kháng virus trong 72 giờ đầu và điều trị đau sau zona (Gabapentin, Pregabalin, Amitriptylin, Lidocain).'
    ],
    keyPoints: [
      'Zona liên sườn ngực bụng hay gặp nhất (50%). Zona mắt chiếm 10–15% (nhánh mắt TK V gấp 5 lần nhánh khác).',
      'Thời điểm vàng dùng thuốc kháng virus: trong vòng 72 giờ kể từ khi phát ban (Acyclovir 800 mg × 5 lần/ngày × 7 ngày, hoặc Valacyclovir 1000 mg × 3/ngày, Famciclovir 500 mg × 3/ngày).',
      'Suy giảm miễn dịch hoặc tổn thương mắt: Acyclovir tiêm tĩnh mạch 30 mg/kg/ngày chia 3 lần × 7 ngày.',
      'Phòng bệnh: Vắc xin tái tổ hợp Shingrix tiêm bắp 2 mũi cách 2–6 tháng cho người ≥ 50 tuổi hoặc ≥ 19 tuổi suy giảm miễn dịch.'
    ]
  },
  {
    id: 7,
    code: 'Bài 7',
    title: 'Mày đay',
    shortDesc: 'Sẩn phù (<24h) và phù mạch (≤72h), phân loại cấp (<6 tuần) vs mạn (≥6 tuần), phác đồ BYT 2023.',
    images: [
      { src: 'assets/images/image12.png', caption: 'Phác đồ điều trị Mày đay mạn tính' }
    ],
    objectives: [
      'Phân biệt sẩn phù (lớp bì nông, mất trong vòng 30 phút – <24 giờ) và phù mạch (bì dưới/mô dưới da, mất chậm hơn đến 72 giờ).',
      'Phân loại mày đay cấp (<6 tuần) vs mày đay mạn tính (≥6 tuần, tự phát hoặc có yếu tố khởi phát vật lý: da vẽ nổi, lạnh, áp lực muộn, phó giao cảm).',
      'Nhận biết dấu hiệu cảnh báo viêm mạch mày đay (sang thương cố định >24h, ban xuất huyết, có vỡ nhân & lắng đọng fibrin trên sinh thiết).',
      'Thực hành bậc thang điều trị theo BYT 2023: Kháng H1 thế hệ 2 liều chuẩn → tăng gấp 4 lần → Omalizumab → Cyclosporin A.'
    ],
    keyPoints: [
      'Mày đay cấp nặng: ≥ 50 sẩn phù/24h và/hoặc phù mạch. Chỉ định nhập viện khi phù mạch ở lưỡi hoặc đau bụng.',
      'Kháng H1 thế hệ 2 (cetirizin, loratadin, fexofenadin, bilastin...) uống hàng ngày là đầu tay; sau 2–4 tuần chưa đáp ứng có thể tăng gấp 4 lần liều chuẩn.',
      'Lựa chọn thứ 2: Omalizumab 150–300 mg tiêm dưới da mỗi 4 tuần. Lựa chọn thứ 3: Cyclosporin 3–5 mg/kg/ngày.',
      'Phụ nữ có thai và cho con bú: Cetirizin là kháng histamin lựa chọn hàng đầu. Corticoid chỉ dùng ngắn ngày đợt cấp nặng (không dùng kéo dài cho mày đay mạn).'
    ]
  },
  {
    id: 8,
    code: 'Bài 8',
    title: 'Nhiễm độc da do thuốc',
    shortDesc: '4 type Gell–Coombs, hồng ban nhiễm sắc cố định, hồng ban đa dạng (Herpes Iris), SJS và hội chứng Lyell (TEN).',
    images: [],
    objectives: [
      'Phân loại 4 type dị ứng Gell–Coombs (Type I phản vệ, II độc tế bào, III phức hợp miễn dịch, IV muộn qua tế bào) và phân biệt ban không do miễn dịch.',
      'Nhận diện các thể lâm sàng: Phát ban dát sẩn (hay gặp nhất, 45%), Hồng ban nhiễm sắc cố định tái phát, Hồng ban đa dạng (mụn rộp đồng tử - bia bắn 3 vòng).',
      'Chẩn đoán sớm hai thể tối cấp đe dọa tính mạng: Hội chứng Stevens–Johnson (SJS) và Hội chứng Lyell (dấu Nikolsky (+), bóc tách thượng bì diện rộng).',
      'Xử trí cấp cứu: ngưng ngay thuốc nghi ngờ, bồi hoàn nước điện giải, chăm sóc da/mắt/niêm mạc vô khuẩn, corticoid toàn thân liều thích hợp.'
    ],
    keyPoints: [
      'Phát ban dát sẩn chiếm 45%, Mày đay phù mạch 23%, Hồng ban nhiễm sắc cố định 5,4%, SJS 4%. Phát ban ampicillin thường xuất hiện ngày 5–7 (tăng 50–100% ở tăng đơn nhân nhiễm trùng).',
      'Hồng ban nhiễm sắc cố định: tái phát đúng vị trí cũ khi dùng lại thuốc, để lại tăng sắc tố lâu dài.',
      'Hội chứng Lyell: nữ gặp gấp 2 lần nam, dấu hiệu Nikolsky (+), tiên lượng xấu phụ thuộc 3 yếu tố: Sốt, Phù, Thiểu niệu.',
      'Điều trị nặng (SJS/Lyell): ngưng thuốc ngay, Prednisolon 1–2 mg/kg/ngày hoặc Solumedrol 60–150 mg/ngày, Vitamin C liều cao, chọn kháng sinh ít dị ứng (Macrolid) nếu bội nhiễm.'
    ]
  },
  {
    id: 9,
    code: 'Bài 9',
    title: 'Bệnh Lậu',
    shortDesc: 'Song cầu Gram (-) Neisseria gonorrhoeae, lậu cấp/mạn ở nam & nữ, lậu mắt trẻ sơ sinh và phác đồ phối hợp Chlamydia.',
    images: [],
    objectives: [
      'Nắm đặc điểm tác nhân Neisseria gonorrhoeae (song cầu hình hạt cà phê Gram âm nội và ngoại bào, bám niêm mạc nhờ tiêm mao).',
      'Phân biệt lậu cấp (ủ bệnh 3–5 ngày, tiểu buốt như dao cắt, mủ vàng đặc, nghiệm pháp 2 ly: ly 1 đục ly 2 trong) và lậu mạn (giọt mủ ban mai).',
      'Nhận biết đặc điểm lậu ở nữ giới (50–80% không triệu chứng → nguồn lây chính, biến chứng viêm vùng chậu, thai ngoài tử cung, vô sinh) và lậu mắt sơ sinh.',
      'Áp dụng nguyên tắc và phác đồ điều trị: Ceftriaxone 250 mg IM liều duy nhất, điều trị đồng thời Chlamydia và bạn tình, tầm soát giang mai & HIV.'
    ],
    keyPoints: [
      'Soi trực tiếp nhuộm Gram/Methylene thấy song cầu hình hạt cà phê Gram (-) nằm trong bạch cầu đa nhân trung tính là xét nghiệm chủ yếu.',
      'Lựa chọn ưu tiên: Ceftriaxone 250 mg IM liều duy nhất, hoặc Spectinomycin 2 g IM liều duy nhất, hoặc Ciprofloxacin 500 mg uống liều duy nhất.',
      'Luôn điều trị kết hợp Chlamydia trachomatis (Doxycyclin, Tetracyclin hoặc Erythromycin) và điều trị cho bạn tình.',
      'Tiêu chuẩn khỏi bệnh: cấy 2 lần âm tính hoặc không tiết dịch niệu đạo khi làm nghiệm pháp tái kích thích.'
    ]
  },
  {
    id: 10,
    code: 'Bài 10',
    title: 'Bệnh Phong',
    shortDesc: 'M. leprae ái tính da & TK ngoại biên, phân loại Madrid/Ridley-Jopling/WHO (PB-MB), phản ứng Mitsuda, BI/MI và ĐHTL (MDT).',
    images: [
      { src: 'assets/images/image13.png', caption: 'Phân loại bệnh Phong theo Ridley – Jopling dựa vào miễn dịch trung gian tế bào' }
    ],
    objectives: [
      'Nắm đặc điểm M. leprae (chu kỳ sinh sản dài 12–13 ngày, sống <24h ngoài cơ thể) và tổn thương da + thần kinh ngoại biên (trụ, quay, giữa, hông khoeo ngoài, chày sau).',
      'Đối chiếu 3 hệ thống phân loại: Madrid (I, T, B, L), Ridley–Jopling (I, TT, BT, BB, BL, LL) và WHO (PB ít vi khuẩn vs MB nhiều vi khuẩn).',
      'Diễn giải test Histamine/Pilocarpine, phản ứng Mitsuda (đọc sớm Fernandez 48h, muộn Mitsuda 3 tuần — đánh giá miễn dịch, KHÔNG để chẩn đoán) và chỉ số BI (0–6+), MI.',
      'Phân biệt phản ứng phong loại 1 (đảo nghịch/xuống cấp) vs loại 2 (hồng ban nút ENL) và phác đồ Đa hóa trị liệu (MDT) PB 6 tháng vs MB 24 tháng.'
    ],
    keyPoints: [
      'Tổn thương TK trụ → vuốt trụ; TK quay → bàn tay rũ cổ cò; TK giữa → bàn tay khum. Test Histamine (-): có sẩn nhưng không có quầng đỏ.',
      'PB (I, TT, BT; Madrid I, T; không thấy VK): Rifampicin 600 mg/tháng (có kiểm soát) + DDS 100 mg/ngày × 6 tháng.',
      'MB (BB, BL, LL; Madrid B, L; hoặc có VK): Rifampicin 600 mg/tháng + Clofazimin 300 mg/tháng + Clofazimin 50 mg/ngày + DDS 100 mg/ngày × 24 tháng (hoặc đến khi BI = 0).',
      'Phản ứng loại 2 (ENL) gặp 50% LL, 25% BL do lắng đọng phức hợp miễn dịch → điều trị tốt bằng Clofazimin. Phòng tàn tật theo nguyên tắc "4 Tránh, 5 Nên".'
    ]
  },
  {
    id: 11,
    code: 'Bài 11',
    title: 'Bệnh Giang mai',
    shortDesc: 'Treponema pallidum, săng (6 đặc tính Fourier) & hạch thời kỳ I, đào ban & rụng tóc thời kỳ II, VDRL/RPR vs FTA-abs/TPHA và Penicillin.',
    images: [],
    objectives: [
      'Phân loại giang mai cổ điển (I, II, III) và WHO (Sớm <2 năm, Muộn >2 năm).',
      'Nhận diện giang mai I: ủ bệnh ~21 ngày (10–100 ngày), 6 đặc tính săng Fourier (nền cứng, đáy sạch đỏ thịt tươi, không đau, có hạch trưởng nhóm) và phân biệt với hạ cam mềm, herpes.',
      'Nhận diện giang mai II (sau săng 45 ngày, huyết thanh + 100%): ban đào, sẩn đỏ đồng viền vảy Biett (lòng bàn tay-chân), mảng niêm mạc rất lây, rụng tóc kiểu mối mọt cắn.',
      'Diễn giải huyết thanh không đặc hiệu (VDRL, RPR — theo dõi điều trị) vs đặc hiệu (FTA-abs dương sớm nhất 3–5 ngày, TPHA) và phác đồ Benzathine penicillin G.'
    ],
    keyPoints: [
      'Săng < 5 ngày: làm FTA-abs; < 7 ngày: FTA-abs, TPHA; > 14 ngày: VDRL. Soi kính hiển vi nền đen tìm xoắn khuẩn di động tại săng.',
      'Phân biệt Săng giang mai (1 vết, nền cứng, đáy sạch, KHÔNG đau, có hạch chắc) vs Hạ cam mềm (nhiều vết, nền mềm, đáy dơ, ĐAU, không hạch).',
      'VDRL/RPR dùng để tầm soát và theo dõi đáp ứng điều trị (định lượng pha loãng 1/2^n); FTA-abs/TPHA dùng khẳng định (vẫn dương tính suốt đời sau điều trị).',
      'Điều trị đầu tay giang mai sớm (I, II): Benzathine penicillin G 2,4 triệu UI tiêm bắp liều duy nhất. Dị ứng penicillin: Tetracyclin hoặc Erythromycin (dùng được cho thai phụ) 500 mg × 4 lần/ngày × 15 ngày.'
    ]
  },
  {
    id: 12,
    code: 'Bài 12',
    title: 'Bệnh Nấm da',
    shortDesc: 'Dermatophytes (tóc, râu, mặt, thân, bẹn, tay, chân, móng), Candida albicans, Lang ben (Malassezia), đèn Wood, KOH 20% và thuốc kháng nấm.',
    images: [],
    objectives: [
      'Phân biệt 3 nhóm nấm cạn: Dermatophytes (sống ở lớp sừng, không gây bệnh niêm mạc: Trichophyton, Microsporum, Epidermophyton), Candida albicans và Lang ben (Pityrosporum orbiculaire).',
      'Ứng dụng cận lâm sàng: Đèn Wood 365 nm (M. audouinii/canis xanh lá, Lang ben vàng xanh, Erythrasma đỏ san hô), soi tươi KOH 20%, cấy môi trường Sabouraud.',
      'Nhận diện lâm sàng: Nấm tóc không sẹo vs có sẹo (Favus do T. schoenleinii), Kerion (T. mentagrophytes), Nấm bẹn (chừa bìu, ly tâm) vs Candida (ẩm ướt, sang thương vệ tinh), Lang ben (dấu hiệu vò bào).',
      'Lựa chọn thuốc kháng nấm tại chỗ và toàn thân phù hợp từng nhóm (Nystatin chỉ diệt nấm men; Griseofulvin/Tolnaftate chỉ diệt Dermatophytes; Azole phổ rộng).'
    ],
    keyPoints: [
      'Dermatophytes không gây bệnh ở niêm mạc. Nấm thân/bẹn soi KOH thấy sợi tơ nấm có vách ngăn; Lang ben thấy sợi nấm + bào tử chùm nho.',
      'Nấm tóc M. audouinii (nguồn người, đèn Wood xanh lá, cần nghỉ học) vs M. canis (súc vật, tự khỏi, không cần nghỉ học) vs T. violaceum (chấm đen, không phát huỳnh quang).',
      'Lang ben do nấm ưa lipid (Malassezia furfur / Pityrosporum orbiculaire), không bị ở lòng bàn tay-chân, điều trị thêm 2 tuần sau khi khỏi để tránh tái phát.',
      'Nystatin chỉ tác dụng trên nấm men (Candida), KHÔNG tác dụng trên Dermatophytes hay Lang ben. Nấm móng uống Ketoconazol: móng tay 8 tháng, móng chân 18 tháng.'
    ]
  }
];

export const DIFF_DIAG_TABLES = [
  {
    id: 'primary-secondary',
    title: '1. Phân loại Sang thương da căn bản (Bài 1)',
    headers: ['Nhóm phân loại', 'Sang thương đại diện', 'Đặc điểm cốt lõi'],
    rows: [
      ['Sang thương phẳng (ngang mặt da)', 'Dát (<1 cm), Khoảng (>1 cm)', 'Thay đổi màu sắc, không nhô không lõm. Hồng ban đè mất; xuất huyết đè không mất.'],
      ['Sang thương lồi (trên mặt da)', 'Sẩn (<1 cm), Mảng (>1 cm), Sẩn phù, Mụn nước (<1 cm), Bóng nước, Mụn mủ, Cục, Mài, Vảy', 'Sẩn phù thoáng qua 24–48h do phù nhú bì; Mụn nước trong (xốp bào/virus); Mụn mủ chứa BCĐN.'],
      ['Sang thương lõm (dưới mặt da)', 'Trợt, Loét, Teo, Xơ hóa, Sẹo (có thể lồi)', 'Trợt mất thượng bì → KHÔNG sẹo; Loét mất đến lớp bì → ĐỂ LẠI SẸO.'],
      ['Sang thương thứ phát hay gặp', 'Vảy, Vảy tiết (mài), Trợt, Loét, Vết xước, Nứt, Sẹo, Teo, Lichen hóa', 'Vảy huyết thanh (chàm), vảy mật ong (chốc). Lichen hóa: da dày, thẫm, hằn da rõ do gãi lâu ngày.']
    ]
  },
  {
    id: 'eczema-psoriasis-scabies-tinea',
    title: '2. Chẩn đoán phân biệt nhóm Bệnh da viêm – ngứa – tróc vảy (Bài 2, 3, 4, 5, 12)',
    headers: ['Bệnh lý', 'Sang thương & Vị trí điển hình', 'Đặc điểm phân biệt chìa khóa'],
    rows: [
      ['Viêm da cơ địa', 'Nhũ nhi: 2 má, mặt duỗi (chừa vùng tã). Trẻ lớn/Người lớn: nếp khuỷu, khoeo, lichen hóa.', 'Ngứa dữ dội, khô da, tiền sử bản thân/gia đình dị ứng. ≥3 chính + ≥3 phụ Hanifin & Rajka.'],
      ['VDTX kích ứng', 'Hồng ban, mụn nước/hoại tử giới hạn rất rõ tại nơi tiếp xúc.', 'Không qua miễn dịch; bỏng rát, châm chích > ngứa; kiến khoang Paederus gây mụn mủ/rộp da.'],
      ['VDTX dị ứng', 'Mảng hồng ban, mụn nước giới hạn tương đối rõ tại vùng tiếp xúc (dây đồng hồ, thắt lưng...).', 'Quá mẫn chậm type IV (>48h), ngứa nhiều; Patch test (T.R.U.E test) là tiêu chuẩn vàng.'],
      ['Ghẻ', 'Rãnh ghẻ, mụn nước vùng da non (kẽ ngón, cổ tay, quanh rốn, sinh dục), chừa mặt ở người lớn.', 'Ngứa nhiều về đêm, có tính dịch tễ gia đình/tập thể. Dermoscopy: vệt khói máy bay.'],
      ['Vảy nến mảng', 'Mảng hồng ban đỏ tươi (cá hồi), giới hạn rõ, vảy trắng bạc như mica; đối xứng mặt duỗi, da đầu, cùng cụt.', 'Hiện tượng Koebner (+), Nghiệm pháp Brocq (+): phết đèn cầy → vẩy hành → giọt sương máu (Auspitz).'],
      ['Nấm thân / Nấm bẹn', 'Mảng hồng ban tròn/đa cung, bờ viền có mụn nước, tiến triển ly tâm, trung tâm lành.', 'Ngứa tăng khi ra mồ hôi/nắng. Cạo rìa sang thương soi KOH 20%: sợi tơ nấm có vách ngăn.']
    ]
  },
  {
    id: 'genital-ulcer',
    title: '3. Phân biệt Vết loét / Sang thương sinh dục (Bài 11)',
    headers: ['Đặc điểm', 'Săng Giang mai (TK I)', 'Hạ cam mềm', 'Herpes sinh dục', 'Săng Ghẻ'],
    rows: [
      ['Thời gian ủ bệnh', 'Trung bình 21 ngày (10–100 ngày)', 'Ngắn: 3–5 ngày', 'Ngắn, hay tái phát', 'Lần đầu 2–6 tuần; tái nhiễm 1–3 ngày'],
      ['Số lượng & Hình thái', 'Thường 1 vết trợt tròn/bầu dục 0,5–2 cm, giới hạn rõ', 'Nhiều vết loét 0,1–0,5 cm, bờ đôi trong vàng ngoài đỏ', 'Mụn nước thành chùm trên nền hồng ban, vỡ thành trợt', 'Sẩn cục / sẩn mụn nước rời rạc ở quy đầu, thân DV, bìu'],
      ['Đáy & Nền', 'Đáy sạch đỏ thịt tươi, NỀN CỨNG', 'Đáy dơ bẩn, NỀN MỀM', 'Nền mềm, nông', 'Kèm rãnh ghẻ / mụn nước vùng da non'],
      ['Đau & Hạch', 'Bóp KHÔNG đau; Hạch bẹn chắc, di động, không đau (hạch trưởng nhóm)', 'ĐAU nhiều; Không hạch (hoặc hạch viêm đau)', 'Đau rát/ngứa tiền triệu; Không hạch', 'Ngứa dữ dội về đêm; Nhiều người nhà cùng bị']
    ]
  },
  {
    id: 'leprosy-classify',
    title: '4. Đối chiếu Phân loại Bệnh Phong (Bài 10)',
    headers: ['Hệ thống', 'Nhóm ít vi khuẩn (PB)', 'Nhóm nhiều vi khuẩn (MB)'],
    rows: [
      ['Ridley – Jopling (1960)', 'I (Bất định) · TT (Củ) · BT (Trung gian gần củ)', 'BB (Trung gian) · BL (Trung gian gần u) · LL (U)'],
      ['Madrid (1953)', 'I (Bất định) · T (Củ)', 'B (Trung gian) · L (U)'],
      ['Miễn dịch & Mitsuda', 'MDTGTB cao; Mitsuda (+) mạnh ở TT', 'MDTGTB suy giảm; Mitsuda (-) ở LL (nhiều tế bào bọt Virchow)'],
      ['Phác đồ ĐHTL (WHO)', 'Rifampicin 600 mg/tháng + DDS 100 mg/ngày × 6 tháng (theo dõi 2 năm)', 'Rifampicin 600 mg/tháng + Clofazimin 300 mg/tháng + Clofazimin 50 mg/ngày + DDS 100 mg/ngày × 24 tháng (hoặc BI=0)']
    ]
  },
  {
    id: 'fungi-diff',
    title: '5. Phân biệt 3 nhóm Vi nấm cạn & Đáp ứng điều trị (Bài 12)',
    headers: ['Đặc điểm', 'Dermatophytes', 'Candida albicans', 'Lang ben (Malassezia)'],
    rows: [
      ['Vị trí gây bệnh', 'Lớp sừng da, tóc, lông, móng (KHÔNG gây bệnh niêm mạc)', 'Da vùng nếp ẩm, niêm mạc (miệng, âm đạo), móng (viêm quanh móng từ gốc)', 'Da ngực, cổ, lưng, cánh tay (KHÔNG bị lòng bàn tay, bàn chân)'],
      ['Soi tươi KOH 20%', 'Sợi tơ nấm có vách ngăn', 'Tế bào hạt men nảy chồi, giả sợi', 'Sợi nấm ngắn + bào tử tròn tập hợp như chùm nho'],
      ['Đèn Wood (365 nm)', 'Tóc M. audouinii/canis: xanh lá; Nấm thân: không phát quang', 'Không phát quang đặc hiệu', 'Huỳnh quang màu vàng / vàng xanh (dấu hiệu vò bào +)'],
      ['Nhạy cảm thuốc', 'Azole, Terbinafin, Griseofulvin, Tolnaftat (KHÔNG nhạy Nystatin)', 'Azole, Nystatin, Amphotericin B (KHÔNG nhạy Griseofulvin)', 'Azole, Selenium sulfide, Terbinafin bôi (KHÔNG nhạy Nystatin/Griseofulvin)']
    ]
  }
];

export const QUICK_REGIMENS = [
  {
    disease: 'Ghẻ (Bài 4)',
    firstLine: 'Permethrin 5% kem/xịt: bôi từ cổ xuống chân buổi tối, tắm sau 8–12 giờ (lặp lại sau 7–14 ngày). An toàn cho trẻ > 2 tháng & thai phụ.',
    alternatives: 'Benzyl benzoat 10–25% (2 đêm liên tiếp, tránh trẻ <2 tuổi vì MetHb); Lưu huỳnh 2–10% (an toàn trẻ <2 tuổi & thai phụ); Ivermectin uống 200 μg/kg liều duy nhất (tránh <15 kg, thai phụ).',
    notes: 'Điều trị đồng thời người tiếp xúc gần. Giặt sấy đồ >60°C hoặc cách ly ≥72 giờ.'
  },
  {
    disease: 'Zona (Bài 6)',
    firstLine: 'Khởi trị trong vòng 72 giờ đầu: Acyclovir 800 mg × 5 lần/ngày × 7 ngày, HOẶC Valacyclovir 1000 mg × 3 lần/ngày × 7 ngày, HOẶC Famciclovir 500 mg × 3 lần/ngày × 7 ngày.',
    alternatives: 'Trẻ em: Acyclovir 20 mg/kg × 4 lần/ngày × 7 ngày. Suy giảm miễn dịch / Zona mắt: Acyclovir 30 mg/kg/ngày chia 3 lần IV × 7 ngày.',
    notes: 'Đau sau zona: Gabapentin 900–2000 mg/ngày, Pregabalin 150–300 mg/ngày, Amitriptylin 10–150 mg/ngày, miếng dán Lidocain 5%.'
  },
  {
    disease: 'Mày đay (Bài 7 – BYT 2023)',
    firstLine: 'Bậc 1: Kháng histamin H1 thế hệ 2 (cetirizin, loratadin, fexofenadin, bilastin...) uống hàng ngày liều chuẩn. Thai phụ ưu tiên Cetirizin.',
    alternatives: 'Bậc 2 (sau 2–4 tuần): tăng liều kháng H1 thế hệ 2 lên tối đa gấp 4 lần. Bậc 3: Omalizumab 150–300 mg SC mỗi 4 tuần. Bậc 4: Cyclosporin 3–5 mg/kg/ngày.',
    notes: 'Mày đay cấp nặng (≥50 nốt/24h hoặc phù mạch): thêm Methylprednisolon 16–32 mg/ngày × 5 ngày. Nhập viện nếu phù mạch lưỡi hoặc đau bụng.'
  },
  {
    disease: 'Lậu (Bài 9)',
    firstLine: 'Ceftriaxone 250 mg tiêm bắp liều duy nhất, HOẶC Spectinomycin 2 g IM liều duy nhất, HOẶC Ciprofloxacin 500 mg uống liều duy nhất.',
    alternatives: 'Cefotaxime 1 g IM liều duy nhất; Kanamycin 2 g IM liều duy nhất; Cotrimoxazol 480 mg × 10 viên/ngày × 3 ngày.',
    notes: 'Luôn điều trị kết hợp Chlamydia trachomatis (Doxycyclin, Tetracyclin, Erythromycin), điều trị bạn tình và tầm soát Giang mai + HIV.'
  },
  {
    disease: 'Giang mai sớm TK I & II (Bài 11)',
    firstLine: 'Benzathine penicillin G (Extencillin) 2,4 triệu UI tiêm bắp liều duy nhất.',
    alternatives: 'Dị ứng penicillin: Tetracyclin 500 mg × 4 lần/ngày × 15 ngày (chống chỉ định thai phụ) HOẶC Erythromycin 500 mg × 4 lần/ngày × 15 ngày (dùng được cho thai phụ).',
    notes: 'Theo dõi đáp ứng bằng xét nghiệm định lượng VDRL/RPR; điều trị đồng thời cho bạn tình.'
  }
];
