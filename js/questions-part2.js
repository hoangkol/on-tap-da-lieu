// Bài 2: Viêm da cơ địa (30 câu)
export const QUESTIONS_PART_2 = [
  {
    id: 'dl-b2-01',
    lesson: 2,
    type: 'recall',
    question: 'Tỷ lệ trẻ em bị viêm da cơ địa khởi phát bệnh trước 5 tuổi là khoảng bao nhiêu?',
    options: [
      '20%',
      '45%',
      '60%',
      '85%'
    ],
    answer: 3,
    explanation: 'Khoảng 45% xuất hiện trong 6 tháng đầu đời, 60% trong năm đầu và 85% xuất hiện trước 5 tuổi. Khoảng 70% lui bệnh lâm sàng trước tuổi thiếu niên.'
  },
  {
    id: 'dl-b2-02',
    lesson: 2,
    type: 'recall',
    question: 'Nếu cả bố và mẹ đều bị viêm da cơ địa, nguy cơ con mắc bệnh là khoảng:',
    options: [
      '15%',
      '50%',
      '70%',
      '80%'
    ],
    answer: 3,
    explanation: 'Nếu chỉ có bố hoặc mẹ bị thì khoảng 50% con mắc bệnh; nếu cả bố và mẹ cùng bị viêm da cơ địa thì có tới 80% con bị bệnh.'
  },
  {
    id: 'dl-b2-03',
    lesson: 2,
    type: 'lab',
    question: 'Đột biến mất chức năng của gen FLG trong viêm da cơ địa làm suy giảm protein nào của lớp sừng?',
    options: [
      'Collagen type IV',
      'Filaggrin',
      'Elastin',
      'Loricrin'
    ],
    answer: 1,
    explanation: 'Gen FLG mã hóa filaggrin — protein tập hợp sợi keratin, thành phần cấu trúc chính của lớp sừng. Khoảng 20–50% trẻ VDCĐ trung bình-nặng mang ít nhất 1 đột biến gen FLG.'
  },
  {
    id: 'dl-b2-04',
    lesson: 2,
    type: 'lab',
    question: 'Trong giai đoạn cấp tính của viêm da cơ địa, đáp ứng miễn dịch tế bào nào chiếm ưu thế?',
    options: [
      'Th1',
      'Th2',
      'Th17 đơn thuần',
      'Bổ thể C3–C5'
    ],
    answer: 1,
    explanation: 'Trong viêm da cơ địa cấp tính, đáp ứng tế bào Th2 chiếm ưu thế (tăng IgE, bạch cầu ái toan, IL-31); khi sang thương trở nên mạn tính thì Th1 và Th22 chiếm ưu thế.'
  },
  {
    id: 'dl-b2-05',
    lesson: 2,
    type: 'lab',
    question: 'Cytokine nào do Th2 tiết ra tăng cao khi da phơi nhiễm kháng nguyên Staphylococcus và liên quan trực tiếp đến triệu chứng ngứa trong viêm da cơ địa?',
    options: [
      'IL-10',
      'IL-31',
      'IL-12',
      'IFN-gamma'
    ],
    answer: 1,
    explanation: 'IL-31 (của tế bào Th2) biểu hiện mức độ cao trong VDCĐ và sẩn ngứa; phơi nhiễm kháng nguyên tụ cầu kích thích biểu hiện IL-31 tạo liên hệ giữa nhiễm tụ cầu và ngứa.'
  },
  {
    id: 'dl-b2-06',
    lesson: 2,
    type: 'lab',
    question: 'Tỷ lệ bệnh nhân viêm da cơ địa có da bị nhiễm khuẩn Staphylococcus aureus là khoảng:',
    options: [
      '5%',
      '30%',
      '60%',
      'Hơn 90%'
    ],
    answer: 3,
    explanation: 'Hơn 90% bệnh nhân viêm da cơ địa có da bị nhiễm S. aureus (so với chỉ 5% ở người bình thường), do giảm lớp phủ acid và các peptide kháng khuẩn (cathelicidins, defensins).'
  },
  {
    id: 'dl-b2-07',
    lesson: 2,
    type: 'clinical',
    question: 'Vị trí sang thương điển hình của viêm da cơ địa giai đoạn nhũ nhi (< 2 tuổi) là:',
    options: [
      'Vùng nếp khuỷu và nếp khoeo đối xứng',
      'Mặt (chủ yếu 2 má), da đầu, mặt duỗi các chi, thường chừa vùng trung tâm mặt và vùng tã lót',
      'Chỉ khu trú ở lòng bàn tay và bàn chân',
      'Vùng sinh dục và quanh hậu môn'
    ],
    answer: 1,
    explanation: 'VDCĐ nhũ nhi (<2 tuổi) đặc trưng bởi sẩn mảng hồng ban, mụn nước rỉ dịch, đóng mài huyết thanh ở 2 má, da đầu, cổ, mặt duỗi chi; thường không ảnh hưởng trung tâm mặt và vùng tã lót.'
  },
  {
    id: 'dl-b2-08',
    lesson: 2,
    type: 'clinical',
    question: 'Đặc điểm nổi bật của sang thương viêm da cơ địa ở người lớn (> 12 tuổi) là:',
    options: [
      'Mụn nước rỉ dịch nhiều ở 2 má',
      'Thương tổn bán cấp/mạn tính, khô, tróc vảy, lichen hóa ưu thế ở nếp gấp (khuỷu, khoeo), cổ, bàn tay, mí mắt',
      'Mụn mủ vô trùng toàn thân kèm sốt cao',
      'Dát giảm sắc tố mất cảm giác'
    ],
    answer: 1,
    explanation: 'Ở người lớn, thương tổn thường bán cấp/mạn tính, lichen hóa (dày da, hằn da), ưu thế ở nếp gấp (khuỷu, khoeo), cổ, bàn tay (60%) và mí mắt.'
  },
  {
    id: 'dl-b2-09',
    lesson: 2,
    type: 'clinical',
    question: 'Biến thể "Chàm bàn tay" xuất hiện ở khoảng bao nhiêu phần trăm bệnh nhân viêm da cơ địa người lớn?',
    options: [
      '10%',
      '30%',
      '60%',
      '90%'
    ],
    answer: 2,
    explanation: 'Chàm bàn tay chiếm khoảng 60% trường hợp viêm da cơ địa ở người lớn (mặt gấp cổ tay, mu bàn tay, mặt bên ngón tay có thể có mụn nước sâu dạng tổ đỉa).'
  },
  {
    id: 'dl-b2-10',
    lesson: 2,
    type: 'lab',
    question: 'Hình ảnh mô bệnh học đặc trưng của sang thương viêm da cơ địa CẤP TÍNH là:',
    options: [
      'Tăng sừng, mất lớp hạt, vi áp xe Munro',
      'Xốp bào trong thượng bì tích tụ dịch gian bào tạo mụn nước, phù bì nông',
      'Thượng bì dày giống vảy nến, tăng sợi lớp bì, không còn xốp bào',
      'Tẩm nhuận tế bào bọt Virchow'
    ],
    answer: 1,
    explanation: 'Sang thương cấp tính của VDCĐ đặc trưng bởi xốp bào trong thượng bì tạo mụn nước; mạn tính mới có thượng bì dày giống vảy nến và xốp bào không rõ.'
  },
  {
    id: 'dl-b2-11',
    lesson: 2,
    type: 'lab',
    question: 'Xét nghiệm IgE toàn phần huyết thanh tăng cao ở khoảng bao nhiêu phần trăm bệnh nhân viêm da cơ địa?',
    options: [
      '10 – 20%',
      '30 – 40%',
      '70 – 80%',
      '100%'
    ],
    answer: 2,
    explanation: 'IgE toàn phần huyết thanh cao ở 70–80% bệnh nhân VDCĐ. Đối với dị ứng thức ăn, IgE đặc hiệu và test lẩy da có giá trị loại trừ cao (95%) nhưng giá trị chẩn đoán thấp (40–60%).'
  },
  {
    id: 'dl-b2-12',
    lesson: 2,
    type: 'clinical',
    question: 'Một trẻ bị viêm da cơ địa nặng đột ngột sốt cao, mệt mỏi, sưng hạch và nổi nhiều mụn nước tiến triển thành vô số vết loét tròn giới hạn rõ đóng mài xuất huyết ở mặt, cổ. Chẩn đoán phù hợp nhất là:',
    options: [
      'Ghẻ bội nhiễm',
      'Eczema herpeticum (nhiễm HSV trên nền VDCĐ)',
      'Vảy nến mủ toàn thân',
      'Hội chứng Lyell'
    ],
    answer: 1,
    explanation: 'Eczema herpeticum là biến chứng nhiễm HSV trên nền VDCĐ: khởi đầu nhiều mụn nước → loét tròn giới hạn rõ đóng mài xuất huyết, kèm sốt, sưng hạch. Điều trị bằng Acyclovir/Valacyclovir.'
  },
  {
    id: 'dl-b2-13',
    lesson: 2,
    type: 'diagnosis',
    question: 'Theo bộ tiêu chuẩn Hanifin và Rajka (1980), một người được chẩn đoán xác định viêm da cơ địa khi có ít nhất:',
    options: [
      '2 triệu chứng chính và 2 triệu chứng phụ',
      '3 triệu chứng chính và 3 triệu chứng phụ',
      '4 triệu chứng chính và 1 triệu chứng phụ',
      '1 triệu chứng chính và 5 triệu chứng phụ'
    ],
    answer: 1,
    explanation: 'Bộ tiêu chuẩn Hanifin & Rajka gồm 4 triệu chứng chính và 23 triệu chứng phụ; chẩn đoán khi có ít nhất 3 triệu chứng chính và 3 triệu chứng phụ.'
  },
  {
    id: 'dl-b2-14',
    lesson: 2,
    type: 'diagnosis',
    question: 'Triệu chứng nào sau đây thuộc nhóm 4 triệu chứng CHÍNH trong tiêu chuẩn Hanifin và Rajka?',
    options: [
      'Khô da',
      'Nếp dưới mi mắt Dennie-Morgan',
      'Ngứa',
      'Vảy phấn alba'
    ],
    answer: 2,
    explanation: '4 triệu chứng chính của Hanifin & Rajka gồm: (1) Ngứa, (2) Hình thái và vị trí tổn thương điển hình theo tuổi, (3) Viêm da mạn tính tái phát, (4) Tiền sử cá nhân hoặc gia đình có bệnh cơ địa.'
  },
  {
    id: 'dl-b2-15',
    lesson: 2,
    type: 'diagnosis',
    question: 'Triệu chứng nào sau đây là triệu chứng PHỤ trong tiêu chuẩn Hanifin và Rajka?',
    options: [
      'Nếp dưới mi mắt Dennie-Morgan, vảy phấn alba, nếp lằn cổ trước',
      'Viêm da mạn tính tái phát',
      'Tiền sử gia đình có hen phế quản',
      'Tổn thương lichen hóa ở nếp gấp'
    ],
    answer: 0,
    explanation: 'Nếp dưới mi mắt Dennie-Morgan, vảy phấn alba, nếp lằn cổ trước, khô da, tăng IgE, da vẽ nổi, giác mạc hình chóp... nằm trong 23 triệu chứng phụ.'
  },
  {
    id: 'dl-b2-16',
    lesson: 2,
    type: 'diagnosis',
    question: 'Khi chẩn đoán phân biệt viêm da cơ địa với "Viêm da tiết bã", đặc điểm nào giúp phân biệt?',
    options: [
      'Viêm da tiết bã có nhiều mụn nước rỉ dịch dữ dội hơn',
      'Viêm da tiết bã là dát/mảng hồng ban giới hạn rõ, đóng mài bã nhờn, không có mụn nước, khu trú da đầu, sau tai, nếp mũi má, cung mày, giữa ngực',
      'Viêm da tiết bã chỉ gặp ở người già > 70 tuổi',
      'Viêm da tiết bã soi KOH thấy sợi tơ nấm có vách ngăn'
    ],
    answer: 1,
    explanation: 'Viêm da tiết bã có dát mảng hồng ban giới hạn rõ, vảy/mài bã nhờn, không có mụn nước (trừ khi kích ứng), phân bố ở vùng tiết bã (da đầu, sau tai, nếp má mũi, cung mày, giữa ngực).'
  },
  {
    id: 'dl-b2-17',
    lesson: 2,
    type: 'treatment',
    question: 'Thành phần lipid nào nên ưu tiên có trong kem dưỡng ẩm cho bệnh nhân viêm da cơ địa?',
    options: [
      'Acid salicylic nồng độ cao',
      'Ceramide',
      'Lưu huỳnh kết tủa',
      'Cồn sát khuẩn'
    ],
    answer: 1,
    explanation: 'Nên dùng kem/thuốc mỡ dưỡng ẩm chứa ceramide để thay thế lượng ceramide tự nhiên bị thiếu hụt ở bệnh nhân VDCĐ, thoa trong vòng vài phút ngay sau tắm.'
  },
  {
    id: 'dl-b2-18',
    lesson: 2,
    type: 'treatment',
    question: 'Nguyên tắc tắm đúng cách cho bệnh nhân viêm da cơ địa là:',
    options: [
      'Tắm nước thật nóng trên 20 phút bằng xà phòng có tính kiềm mạnh',
      'Tắm nhanh dưới 10 phút với nước ấm vừa, không dùng xà phòng/mùi thơm, thoa dưỡng ẩm ngay trong vài phút sau tắm',
      'Tuyệt đối không tắm trong suốt đợt bùng phát',
      'Tẩy tế bào chết cơ học hàng ngày'
    ],
    answer: 1,
    explanation: 'Tắm không quá lâu (<10 phút), nước không quá nóng, tránh xà phòng kiềm/mùi thơm/tẩy tế bào chết, bôi dưỡng ẩm ngay trong vài phút sau tắm.'
  },
  {
    id: 'dl-b2-19',
    lesson: 2,
    type: 'treatment',
    question: 'Khi sử dụng corticosteroid thoa tại chỗ cho vùng da mỏng (mặt, nếp gấp) ở bệnh nhân viêm da cơ địa, nên chọn:',
    options: [
      'Clobetasol propionate (rất mạnh)',
      'Fluocinonide',
      'Hydrocortisone hoặc Desonide (corticoid yếu)',
      'Betamethasone dipropionate nồng độ cao kéo dài'
    ],
    answer: 2,
    explanation: 'Vùng da mỏng (mặt, nếp gấp) chỉ dùng corticoid yếu như hydrocortisone, desonide để tránh teo da, giãn mạch, glaucoma/đục thủy tinh thể.'
  },
  {
    id: 'dl-b2-20',
    lesson: 2,
    type: 'treatment',
    question: 'Ưu điểm lớn nhất của thuốc ức chế calcineurin thoa tại chỗ (Tacrolimus 0,03% – 0,1%) so với corticoid bôi là:',
    options: [
      'Không gây teo da, giãn mạch hay đục thủy tinh thể; dùng thay thế corticoid ở mặt và quanh mắt',
      'Giá thành rẻ hơn nhiều và không bao giờ gây nóng rát',
      'Dùng an toàn cho trẻ sơ sinh dưới 2 tháng tuổi',
      'Diệt được hoàn toàn tụ cầu S. aureus'
    ],
    answer: 0,
    explanation: 'Tacrolimus (TCIs) không gây teo da, giãn mạch hay đục thủy tinh thể nên rất tốt cho vùng mặt, kẽ quanh mắt; lưu ý có thể gây nóng rát khi mới bôi và không dùng cho trẻ < 2 tuổi.'
  },
  {
    id: 'dl-b2-21',
    lesson: 2,
    type: 'treatment',
    question: 'Thuốc ức chế calcineurin tại chỗ (Tacrolimus) chống chỉ định ở nhóm tuổi nào theo bài giảng?',
    options: [
      'Trẻ em dưới 2 tuổi',
      'Trẻ từ 6 – 12 tuổi',
      'Thanh thiếu niên 12 – 18 tuổi',
      'Người lớn tuổi'
    ],
    answer: 0,
    explanation: 'Tacrolimus (0,03% và 0,1%) không dùng cho trẻ em dưới 2 tuổi.'
  },
  {
    id: 'dl-b2-22',
    lesson: 2,
    type: 'treatment',
    question: 'Vai trò của kháng sinh trong điều trị viêm da cơ địa là:',
    options: [
      'Dùng kháng sinh uống thường quy cho mọi bệnh nhân vì 90% có S. aureus',
      'Không dùng thường quy; chỉ dùng khi có dấu hiệu lâm sàng nhiễm khuẩn (mủ, nhọt, chốc)',
      'Chỉ dùng kháng sinh dự phòng kéo dài quanh năm',
      'Luôn tiêm tĩnh mạch vancomycin ngay khi mới chẩn đoán'
    ],
    answer: 1,
    explanation: 'Dù >90% bệnh nhân có S. aureus thường trú, không dùng kháng sinh thường quy mà chỉ dùng khi có dấu hiệu nhiễm khuẩn lâm sàng rõ. Có thể tắm dung dịch sodium hypochlorite loãng 0,005%.'
  },
  {
    id: 'dl-b2-23',
    lesson: 2,
    type: 'treatment',
    question: 'Thuốc sinh học kháng thể đơn dòng nào được nêu trong điều trị viêm da cơ địa mức độ trung bình – nặng?',
    options: [
      'Dupilumab, Omalizumab',
      'Rituximab',
      'Bevacizumab',
      'Trastuzumab'
    ],
    answer: 0,
    explanation: 'Điều trị toàn thân cho VDCĐ trung bình–nặng gồm corticoid, cyclosporine, methotrexate, mycophenolate mofetil, azathioprine và thuốc sinh học như dupilumab, omalizumab.'
  },
  {
    id: 'dl-b2-24',
    lesson: 2,
    type: 'treatment',
    question: 'Về sử dụng thuốc kháng histamin trong viêm da cơ địa, nhận định nào đúng?',
    options: [
      'Là thuốc điều trị đặc hiệu đầu tay thay thế hoàn toàn corticoid bôi',
      'Ít đóng vai trò chống viêm, chủ yếu dùng loại gây buồn ngủ (hydroxyzine, diphenhydramine) vào buổi tối để giảm ngứa và giúp dễ ngủ',
      'Nên bôi kem kháng histamin trực tiếp lên vùng da đang chảy dịch',
      'Chống chỉ định tuyệt đối ở mọi bệnh nhân VDCĐ'
    ],
    answer: 1,
    explanation: 'Kháng histamin ít đóng vai trò trong VDCĐ; các thuốc gây buồn ngủ (hydroxyzine, diphenhydramine, doxepin) uống buổi tối giúp giảm cào gãi và dễ ngủ.'
  },
  {
    id: 'dl-b2-25',
    lesson: 2,
    type: 'recall',
    question: 'Khoảng bao nhiêu phần trăm bệnh nhân viêm da cơ địa sẽ phát triển thêm các bệnh dị ứng khác như viêm mũi dị ứng, hen phế quản (hành trình dị ứng)?',
    options: [
      '5 – 10%',
      '30 – 50%',
      '80 – 90%',
      '100%'
    ],
    answer: 1,
    explanation: 'Khoảng 70% trẻ bị VDCĐ sẽ khỏi khi lớn lên (30% kéo dài), và khoảng 30–50% người bệnh xuất hiện thêm viêm mũi dị ứng, hen phế quản.'
  },
  {
    id: 'dl-b2-26',
    lesson: 2,
    type: 'clinical',
    question: 'Tổn thương "Chàm đồng tiền" ở bệnh nhân viêm da cơ địa có đặc điểm:',
    options: [
      'Mảng hồng ban tròn như đồng xu đường kính 1–3 cm, thường xuất tiết, đóng mài ở mặt duỗi',
      'Mụn nước sâu ở kẽ ngón tay',
      'Dát giảm sắc tố ở mặt',
      'Vảy trắng bạc như mica ở da đầu'
    ],
    answer: 0,
    explanation: 'Thương tổn dạng đồng tiền là mảng hồng ban tròn như đồng xu (1–3 cm) thường xuất tiết, đóng mài, xuất hiện ở mặt duỗi ở trẻ em và người lớn.'
  },
  {
    id: 'dl-b2-27',
    lesson: 2,
    type: 'treatment',
    question: 'Liệu pháp ánh sáng (UVA/UVB dải hẹp) trong viêm da cơ địa cần lưu ý tác dụng phụ lâu dài nào?',
    options: [
      'Suy tủy xương cấp tính',
      'Lão hóa da do ánh sáng và ung thư da',
      'Bong móng vĩnh viễn',
      'Viêm cầu thận cấp'
    ],
    answer: 1,
    explanation: 'Liệu pháp ánh sáng (UVA/UVB dải hẹp) hiệu quả cho VDCĐ kháng trị nhưng tác dụng phụ lâu dài gồm lão hóa da do ánh sáng và ung thư da.'
  },
  {
    id: 'dl-b2-28',
    lesson: 2,
    type: 'clinical',
    question: 'Tại Việt Nam, nghiên cứu ghi nhận nhóm thực phẩm nào hay gây dị ứng làm nặng thêm viêm da cơ địa?',
    options: [
      'Chỉ có sữa bò và đậu nành',
      'Lòng đỏ trứng, cá rô, khoai tây, lúa mì và hạt dẻ',
      'Gạo tẻ và rau muống',
      'Thịt gà và nước mắm'
    ],
    answer: 1,
    explanation: 'Tài liệu nước ngoài hay gặp trứng, sữa, đậu phộng, đậu nành, lúa mì; nghiên cứu tại Việt Nam ghi nhận lòng đỏ trứng, cá rô, khoai tây, lúa mì và hạt dẻ.'
  },
  {
    id: 'dl-b2-29',
    lesson: 2,
    type: 'treatment',
    question: 'Vì sao trẻ em dễ gặp tác dụng phụ toàn thân khi bôi corticosteroid hơn người lớn?',
    options: [
      'Vì lớp sừng ở trẻ em dày hơn người lớn',
      'Vì trẻ em có tỷ lệ diện tích da trên cân nặng lớn hơn người lớn nên mức độ hấp thu vào máu cao hơn',
      'Vì trẻ em không chuyển hóa được thuốc ở gan',
      'Vì da trẻ em không có tuyến mồ hôi'
    ],
    answer: 1,
    explanation: 'Trẻ em có tỷ lệ diện tích da trên cân nặng lớn hơn người trưởng thành nên mức độ hấp thu corticoid qua da vào máu cao hơn, cần lựa chọn độ mạnh cẩn thận.'
  },
  {
    id: 'dl-b2-30',
    lesson: 2,
    type: 'diagnosis',
    question: 'Một bệnh nhân nam lớn tuổi có mảng da chàm hóa, tăng sắc tố vùng cẳng chân dưới, liên quan đến suy tĩnh mạch chi dưới. Chẩn đoán phân biệt hàng đầu là:',
    options: [
      'Chàm ứ đọng',
      'Viêm da cơ địa nhũ nhi',
      'Nấm bẹn',
      'Vảy nến giọt'
    ],
    answer: 0,
    explanation: 'Chàm ứ đọng xuất hiện ở vùng cẳng chân dưới, liên quan tăng áp lực tĩnh mạch và vùng da bệnh thường có tăng sắc tố.'
  }
];
