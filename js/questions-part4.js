// Bài 4: Ghẻ (25 câu)
export const QUESTIONS_PART_4 = [
  {
    id: 'dl-b4-01',
    lesson: 4,
    type: 'recall',
    question: 'Đặc điểm sinh học nào sau đây ĐÚNG về cái ghẻ (Sarcoptes scabiei)?',
    options: [
      'Kích thước khoảng 400 μm, chu kỳ sống khoảng 20 ngày, chết khi ra khỏi ký chủ 3 – 4 ngày',
      'Kích thước khoảng 4 mm, sống ngoài môi trường được 3 tháng',
      'Hoạt động mạnh nhất vào buổi trưa nắng',
      'Con đực sống ký sinh vĩnh viễn dưới da người suốt 1 năm'
    ],
    answer: 0,
    explanation: 'Cái ghẻ kích thước ~400 μm, chu kỳ sống ~20 ngày, hoạt động nhiều về đêm và chết khi ra khỏi ký chủ 3–4 ngày; con đực chết ngay sau khi giao phối.'
  },
  {
    id: 'dl-b4-02',
    lesson: 4,
    type: 'recall',
    question: 'Thời gian ủ bệnh ghẻ ở người nhiễm LẦN ĐẦU so với TÁI NHIỄM khác nhau như thế nào?',
    options: [
      'Lần đầu 1–3 ngày; Tái nhiễm 2–6 tuần',
      'Lần đầu trung bình 2–6 tuần (có thể 3 tuần); Tái nhiễm chỉ 1–3 ngày',
      'Cả hai đều cố định 7 ngày',
      'Lần đầu 6 tháng; Tái nhiễm 1 tháng'
    ],
    answer: 1,
    explanation: 'Nhiễm ghẻ lần đầu ủ bệnh trung bình 2–6 tuần; khi tái nhiễm, do cơ thể đã có mẫn cảm miễn dịch nên triệu chứng xuất hiện rất nhanh chỉ sau 1–3 ngày.'
  },
  {
    id: 'dl-b4-03',
    lesson: 4,
    type: 'clinical',
    question: 'Triệu chứng cơ năng đặc trưng nhất của bệnh ghẻ là:',
    options: [
      'Đau rát bỏng theo một bên cơ thể',
      'Ngứa nhiều về đêm, ngứa ở vùng da non và nhiều người trong gia đình/tập thể cùng mắc',
      'Sốt cao rét run kèm nổi hạch toàn thân',
      'Hoàn toàn không ngứa, chỉ mất cảm giác'
    ],
    answer: 1,
    explanation: 'Bệnh ghẻ có đặc điểm ngứa nhiều về đêm (do cái ghẻ hoạt động mạnh về đêm), tập trung vùng da non (chừa mặt ở người lớn) và có tính dịch tễ gia đình/người tiếp xúc gần.'
  },
  {
    id: 'dl-b4-04',
    lesson: 4,
    type: 'clinical',
    question: 'Sang thương nào sau đây có giá trị chẩn đoán ĐẶC HIỆU nhất trong bệnh ghẻ (dù ngày nay chỉ tìm thấy khoảng 10%)?',
    options: [
      'Vết cào gãi',
      'Rãnh ghẻ (đường hầm ngoằn ngoèo màu nâu dài vài mm, tận cùng có mụn nước)',
      'Vết chàm hóa',
      'Mảng hồng ban tróc vảy bạc'
    ],
    answer: 1,
    explanation: 'Rãnh ghẻ (do cái ghẻ đào hầm dưới da và đi tiêu trên da tạo đường ngoằn ngoèo màu nâu dài vài mm, tận cùng có mụn nước) là triệu chứng đặc hiệu nhất.'
  },
  {
    id: 'dl-b4-05',
    lesson: 4,
    type: 'clinical',
    question: 'Vị trí thương tổn điển hình của bệnh ghẻ ở người lớn là:',
    options: [
      'Da đầu, mặt và vùng tã lót',
      'Mặt trước cổ tay, kẽ ngón tay, nách, quanh rốn, bụng dưới, mặt trong đùi, vùng sinh dục (chừa vùng mặt)',
      'Mặt duỗi khuỷu tay, đầu gối và vùng cùng cụt',
      'Chỉ ở lòng bàn chân'
    ],
    answer: 1,
    explanation: 'Ở người lớn có miễn dịch bình thường, ghẻ khu trú ở vùng da non (kẽ ngón tay, mặt trước cổ tay, nách, quanh rốn, bìu/dương vật, núm vú, âm hộ) và CHỪA vùng mặt.'
  },
  {
    id: 'dl-b4-06',
    lesson: 4,
    type: 'clinical',
    question: 'Điểm khác biệt của bệnh ghẻ ở TRẺ EM so với người lớn là:',
    options: [
      'Không bao giờ ngứa',
      'Tổn thương gần như toàn thân KỂ CẢ Ở MẶT, kèm nhiều sẩn cục tập trung ở nách, bẹn, bìu',
      'Chỉ bị ở kẽ ngón chân 4–5',
      'Không lây cho người xung quanh'
    ],
    answer: 1,
    explanation: 'Do trẻ em da non nhiều, tổn thương ghẻ có thể lan toàn thân kể cả ở mặt và thường có nhiều sẩn cục đỏ chắc ở nách, bẹn, bìu.'
  },
  {
    id: 'dl-b4-07',
    lesson: 4,
    type: 'clinical',
    question: 'Ghẻ Na Uy (ghẻ vảy / ghẻ tăng sừng) thường gặp ở đối tượng nào và có đặc điểm gì?',
    options: [
      'Người khỏe mạnh vệ sinh tốt, rất ít cái ghẻ',
      'Người suy giảm miễn dịch (HIV/AIDS, dùng corticoid kéo dài, suy dinh dưỡng); lớp vảy dày chứa hàng nghìn cái ghẻ, khả năng lây nhiễm cực cao',
      'Chỉ gặp ở vùng khí hậu Bắc Âu lạnh giá',
      'Không đáp ứng với bất kỳ thuốc diệt ghẻ nào'
    ],
    answer: 1,
    explanation: 'Ghẻ Na Uy gặp ở người suy giảm miễn dịch, biểu hiện lớp vảy da/vảy tiết dày chồng lên nhau, chứa hàng nghìn cái ghẻ nên rất dễ lây cho người xung quanh kể cả nhân viên y tế.'
  },
  {
    id: 'dl-b4-08',
    lesson: 4,
    type: 'lab',
    question: 'Khi soi da bằng Dermoscopy trong bệnh ghẻ, hình ảnh đặc trưng quan sát được là:',
    options: [
      'Các chấm xuất huyết Auspitz',
      'Hình ảnh như "vệt khói máy bay" (hoặc hình tam giác đầu cái ghẻ ở tận cùng rãnh)',
      'Mạng lưới mạch máu hình cây',
      'Sợi tơ nấm có vách ngăn'
    ],
    answer: 1,
    explanation: 'Soi da trên Dermoscopy thấy hình ảnh như vệt khói máy bay. Xét nghiệm huyết học trong ghẻ vảy có thể thấy tăng bạch cầu ái toan.'
  },
  {
    id: 'dl-b4-09',
    lesson: 4,
    type: 'diagnosis',
    question: 'Biến chứng toàn thân nguy hiểm có thể xảy ra khi bệnh ghẻ bị bội nhiễm liên cầu/tụ cầu không được điều trị là:',
    options: [
      'Viêm cầu thận cấp, phù toàn thân',
      'Xơ gan cổ trướng',
      'Viêm loét giác mạc gây mù',
      'Liệt mặt ngoại biên'
    ],
    answer: 0,
    explanation: 'Ghẻ không điều trị chu đáo dễ gây chàm hóa, bội nhiễm, lichen hóa và biến chứng viêm cầu thận cấp, phù toàn thân.'
  },
  {
    id: 'dl-b4-10',
    lesson: 4,
    type: 'diagnosis',
    question: 'Khi chẩn đoán phân biệt bệnh ghẻ với "Tổ đỉa", đặc điểm nào giúp nhận diện tổ đỉa?',
    options: [
      'Mụn nước nhỏ li ti nằm sâu trong da, khó vỡ, tập trung ở rìa ngón tay, lòng bàn tay/bàn chân, tiến triển dai dẳng',
      'Có rãnh ghẻ và sẩn cục ở bìu',
      'Ngứa chỉ xuất hiện khi tiếp xúc lạnh',
      'Đáp ứng ngay sau 1 đêm bôi Permethrin'
    ],
    answer: 0,
    explanation: 'Tổ đỉa là các mụn nước nhỏ li ti nằm sâu dưới da, khó vỡ, khu trú vùng rìa ngón tay, lòng bàn tay/chân và tiến triển dai dẳng.'
  },
  {
    id: 'dl-b4-11',
    lesson: 4,
    type: 'treatment',
    question: 'Thuốc bôi tại chỗ được xem là LỰA CHỌN ĐẦU TIÊN (hiệu quả và an toàn nhất) trong điều trị ghẻ là:',
    options: [
      'Corticosteroid mạnh (Clobetasol)',
      'Permethrin 5% (dạng kem hoặc xịt)',
      'Acid salicylic 20%',
      'Nystatin cream'
    ],
    answer: 1,
    explanation: 'Permethrin 5% là lựa chọn đầu tiên: bôi từ cổ trở xuống, tắm rửa lại sau 8–12 giờ, có thể nhắc lại sau 7–14 ngày; dùng được cho trẻ > 2 tháng tuổi và phụ nữ mang thai.'
  },
  {
    id: 'dl-b4-12',
    lesson: 4,
    type: 'treatment',
    question: 'Thuốc bôi trị ghẻ nào CHỐNG CHỈ ĐỊNH cho trẻ em dưới 2 tuổi vì nguy cơ gây Methemoglobin (MetHb)?',
    options: [
      'Permethrin 5%',
      'Dung dịch lưu huỳnh 2 – 10%',
      'Lotion Benzyl benzoat 10 – 25%',
      'Esdepallethrine'
    ],
    answer: 2,
    explanation: 'Benzyl benzoat 10–25% không dùng cho trẻ em dưới 2 tuổi vì nguy cơ gây MetHb. Lưu huỳnh 2–10% an toàn cho trẻ < 2 tuổi và phụ nữ có thai.'
  },
  {
    id: 'dl-b4-13',
    lesson: 4,
    type: 'treatment',
    question: 'Thuốc bôi nào an toàn cho trẻ em dưới 2 tuổi và phụ nữ mang thai khi không có Permethrin?',
    options: [
      'Dung dịch lưu huỳnh 2 – 10% (thoa 8 giờ trong 3 đêm liên tục)',
      'Ivermectin uống',
      'Benzyl benzoat 25%',
      'Malathion 0,5%'
    ],
    answer: 0,
    explanation: 'Dung dịch lưu huỳnh 2–10% an toàn cho trẻ em dưới 2 tuổi và phụ nữ mang thai (thoa 8 giờ × 3 đêm liên tục), dù hiệu quả không cao bằng permethrin.'
  },
  {
    id: 'dl-b4-14',
    lesson: 4,
    type: 'treatment',
    question: 'Liều dùng Ivermectin đường uống trong điều trị bệnh ghẻ là:',
    options: [
      '200 μg/kg uống liều duy nhất (có thể lặp lại ngày thứ 8 nếu nặng hoặc suy giảm miễn dịch)',
      '500 mg × 4 lần/ngày × 15 ngày',
      '800 mg × 5 lần/ngày × 7 ngày',
      '10 mg/kg/ngày × 14 ngày'
    ],
    answer: 0,
    explanation: 'Ivermectin uống liều duy nhất 200 μg/kg, lặp lại ngày thứ 8 cho trường hợp nặng/ghẻ Na Uy/suy giảm miễn dịch. Chống chỉ định ở trẻ < 15 kg, phụ nữ có thai hoặc cho con bú.'
  },
  {
    id: 'dl-b4-15',
    lesson: 4,
    type: 'treatment',
    question: 'Ivermectin đường uống KHÔNG được sử dụng cho đối tượng nào sau đây?',
    options: [
      'Người lớn bị ghẻ Na Uy',
      'Trẻ em cân nặng < 15 kg, phụ nữ có thai hoặc đang cho con bú',
      'Bệnh nhân nam trưởng thành suy giảm miễn dịch',
      'Người bị ghẻ tái nhiễm'
    ],
    answer: 1,
    explanation: 'Ivermectin uống không sử dụng ở trẻ em có cân nặng < 15 kg, phụ nữ có thai hoặc cho con bú.'
  },
  {
    id: 'dl-b4-16',
    lesson: 4,
    type: 'treatment',
    question: 'Nguyên tắc vệ sinh quần áo, chăn màn để tránh tái nhiễm ghẻ là:',
    options: [
      'Chỉ cần phơi trong bóng râm 12 giờ',
      'Giặt sấy ở nhiệt độ > 60°C, ủi nóng 2 mặt hoặc luộc sôi; hoặc cách ly không tiếp xúc người bệnh ít nhất 72 giờ',
      'Ngâm nước lạnh pha muối ăn 5 phút',
      'Không cần xử lý đồ dùng nếu đã uống thuốc'
    ],
    answer: 1,
    explanation: 'Cái ghẻ sống ngoài ký chủ 3–4 ngày, nên cần giặt sấy >60°C / ủi nóng / luộc sôi, hoặc niêm phong/cách ly đồ dùng ít nhất 72 giờ.'
  },
  {
    id: 'dl-b4-17',
    lesson: 4,
    type: 'treatment',
    question: 'Thời điểm và phạm vi thoa thuốc diệt ghẻ đúng cách là:',
    options: [
      'Thoa vào buổi sáng chỉ lên những nốt ngứa nhất',
      'Thoa từ cổ xuống chân (cả vùng da lành và nếp kẽ) sau khi tắm vào buổi tối',
      'Thoa lên vùng mặt và da đầu ở mọi bệnh nhân người lớn',
      'Thoa xong rửa lại ngay sau 15 phút'
    ],
    answer: 1,
    explanation: 'Thoa thuốc đặc hiệu từ cổ xuống chân sau khi tắm vào buổi tối (nhấn mạnh các nếp kẽ), mặc quần áo sạch và tắm lại theo thời gian quy định của từng thuốc.'
  },
  {
    id: 'dl-b4-18',
    lesson: 4,
    type: 'treatment',
    question: 'Trong điều trị ghẻ Na Uy (ghẻ tăng sừng), bước chuẩn bị quan trọng trước khi bôi thuốc diệt ghẻ là:',
    options: [
      'Ngâm tắm và bôi mỡ Acid Salicylic để bong sừng trước, sau đó bôi thuốc diệt ghẻ nhiều lần',
      'Cắt lọc ngoại khoa toàn bộ da lòng bàn tay',
      'Chỉ bôi corticoid mạnh đơn thuần',
      'Chiếu đèn Wood hàng ngày'
    ],
    answer: 0,
    explanation: 'Với ghẻ Na Uy, lớp vảy tăng sừng rất dày nên cần ngâm tắm, bôi mỡ Acid Salicylic để bong sừng rồi mới bôi thuốc diệt ghẻ nhiều lần (thường phối hợp Ivermectin uống).'
  },
  {
    id: 'dl-b4-19',
    lesson: 4,
    type: 'treatment',
    question: 'Sẩn cục sau ghẻ (post-scabetic nodules) có thể tồn tại cùng với ngứa đến 1 năm sau khi đã diệt hết cái ghẻ. Hướng xử trí phù hợp là:',
    options: [
      'Tiêm nội tổn thương Triamcinolon (5–10 mg/ml) hoặc bôi Crotamiton 10% / corticoid phối hợp acid salicylic',
      'Dùng lại Permethrin liên tục mỗi ngày trong 6 tháng',
      'Uống kháng sinh liều cao 3 tháng',
      'Phẫu thuật cắt bỏ toàn bộ vùng da bìu'
    ],
    answer: 0,
    explanation: 'Sẩn ghẻ có thể tồn tại tới 1 năm sau khi sạch cái ghẻ; xử trí bằng triamcinolon tiêm nội tổn thương 5–10 mg/ml (lặp lại mỗi 2 tuần nếu cần), Crotamiton 10% giảm ngứa hoặc corticoid + acid salicylic.'
  },
  {
    id: 'dl-b4-20',
    lesson: 4,
    type: 'treatment',
    question: 'Khi sử dụng Sulfiram 25% lotion điều trị ghẻ, cần dặn bệnh nhân tránh điều gì trong ít nhất 48 giờ?',
    options: [
      'Tránh uống đồ uống có cồn (rượu, bia) vì thuốc có tác dụng tương tự disulfiram',
      'Tránh ăn hải sản',
      'Tránh uống nước lọc',
      'Tránh tiếp xúc ánh sáng mặt trời'
    ],
    answer: 0,
    explanation: 'Sulfiram 25% lotion có tác dụng tương tự thuốc điều trị nghiện rượu (disulfiram), nên không được uống đồ uống có cồn trong ít nhất 48 giờ.'
  },
  {
    id: 'dl-b4-21',
    lesson: 4,
    type: 'treatment',
    question: 'Nguyên tắc điều trị dịch tễ quan trọng nhất để tránh tái nhiễm ghẻ trong gia đình là:',
    options: [
      'Chỉ điều trị cho người ngứa nhiều nhất',
      'Điều trị đồng thời cho cả người bệnh và tất cả thành viên gia đình / người tiếp xúc gần (kể cả chưa ngứa)',
      'Chỉ cần điều trị cho trẻ em',
      'Cách ly người bệnh trong 6 tháng'
    ],
    answer: 1,
    explanation: 'Vì thời gian ủ bệnh lần đầu có thể kéo dài 2–6 tuần nên người tiếp xúc gần có thể đã mang mầm bệnh mà chưa ngứa; bắt buộc điều trị đồng thời cho cả gia đình/bạn tình.'
  },
  {
    id: 'dl-b4-22',
    lesson: 4,
    type: 'treatment',
    question: 'Thuốc mỡ kháng sinh nào được ưu tiên dùng tại chỗ khi bệnh ghẻ có bội nhiễm?',
    options: [
      'Mupirocin hoặc Acid fusidic',
      'Clotrimazole',
      'Acyclovir',
      'Tacrolimus'
    ],
    answer: 0,
    explanation: 'Ghẻ bội nhiễm điều trị tại chỗ bằng thuốc mỡ mupirocin hoặc acid fusidic (kết hợp kháng sinh toàn thân nếu cần).'
  },
  {
    id: 'dl-b4-23',
    lesson: 4,
    type: 'treatment',
    question: 'Thuốc bôi Diethylphtalate (D.E.P) trong điều trị ghẻ có ưu điểm gì?',
    options: [
      'Rẻ tiền, thích hợp với điều trị cộng đồng',
      'Là thuốc sinh học thế hệ mới nhất',
      'Chỉ dùng đường tiêm tĩnh mạch',
      'Điều trị hiệu quả cả giang mai và lậu'
    ],
    answer: 0,
    explanation: 'Diethylphtalate (D.E.P) là thuốc rẻ tiền, thích hợp với điều trị cộng đồng.'
  },
  {
    id: 'dl-b4-24',
    lesson: 4,
    type: 'recall',
    question: 'Tại sao bệnh ghẻ hiện nay còn được xếp vào nhóm bệnh lây truyền qua đường tình dục (STIs)?',
    options: [
      'Vì cái ghẻ sống trong máu',
      'Vì ghẻ lây truyền dễ dàng qua tiếp xúc trực tiếp da – da khi quan hệ tình dục',
      'Vì cái ghẻ chỉ sống ở niêm mạc âm đạo',
      'Vì có chung vi khuẩn gây bệnh với lậu'
    ],
    answer: 1,
    explanation: 'Ghẻ lây trực tiếp qua tiếp xúc da–da, trong đó có tiếp xúc da–da khi quan hệ tình dục nên được xếp vào nhóm bệnh lây truyền qua đường tình dục.'
  },
  {
    id: 'dl-b4-25',
    lesson: 4,
    type: 'clinical',
    question: 'Một sinh viên ở ký túc xá ngứa dữ dội về đêm 1 tuần nay, khám thấy mụn nước rải rác ở kẽ ngón tay, mặt trước cổ tay và sẩn đỏ ở bìu; bạn cùng phòng cũng có triệu chứng tương tự. Chẩn đoán đầu tiên cần nghĩ đến là:',
    options: [
      'Vảy nến giọt',
      'Bệnh ghẻ',
      'Viêm da tiếp xúc dị ứng',
      'Mày đay phó giao cảm'
    ],
    answer: 1,
    explanation: 'Ngứa về đêm, mụn nước vùng da non (kẽ ngón tay, cổ tay), sẩn vùng bìu kèm yếu tố dịch tễ tập thể (ký túc xá) là bệnh cảnh kinh điển của bệnh ghẻ.'
  }
];
