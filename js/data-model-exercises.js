export const MODEL_EXERCISES = [
  {
    id: 'mod-1',
    num: 1,
    model: 'loanable',
    modelLabel: 'Thị trường vốn vay',
    title: 'Bài 1: Giảm lãi suất huy động từ 12,5% xuống dưới 5%/năm (2023)',
    prompt:
      'Năm 2023, các ngân hàng liên tục giảm lãi suất huy động theo chính sách điều hành của Ngân hàng Nhà nước. Từ mức đỉnh 12,5%/năm đối với kỳ hạn 12 tháng đầu 2023, ngân hàng điều chỉnh chỉ còn dưới 5%/năm thời điểm cuối năm. Phân tích tác động của việc thay đổi lãi suất đến tiết kiệm, đầu tư và cân bằng trên thị trường vốn vay. Vẽ đồ thị minh hoạ.',
    stages: [
      { label: '0. Ban đầu (E0)', config: { type: 'loanable', dShift: 0, sShift: 0, note: 'Cân bằng ban đầu tại E0 (i0 cao ~12,5%, Q0).' } },
      { label: '1. Lãi suất giảm (dọc đường / Svốn sang phải)', config: { type: 'loanable', dShift: 0, sShift: 1, showDiseq: false, note: 'Chính sách nới lỏng thanh khoản đẩy cung vốn tăng (Svốn sang phải → E1, i giảm); đồng thời khi xét thuần túy lãi suất giảm dưới mức cân bằng, lượng cung tiết kiệm giảm và lượng cầu đầu tư tăng.' } },
    ],
    solution: [
      {
        label: '1. Trạng thái ban đầu',
        text: 'Trên thị trường vốn vay, đường cầu vốn (Dvốn, đại diện cho nhu cầu vay đầu tư) dốc xuống và đường cung vốn (Svốn, đại diện cho tiết kiệm quốc gia) dốc lên, cắt nhau tại điểm cân bằng E0 với mức lãi suất i0 và lượng vốn vay Q0.',
      },
      {
        label: '2. Cơ chế tác động đến tiết kiệm, đầu tư & cân bằng',
        text: '• <b>Góc độ điều chỉnh lãi suất trực tiếp:</b> Khi lãi suất huy động giảm từ 12,5% xuống dưới 5%/năm, lợi ích từ việc gửi tiết kiệm giảm đi nên hộ gia đình có xu hướng giảm gửi tiết kiệm (lượng cung vốn giảm dọc theo đường Svốn). Ngược lại, lãi suất vay giảm làm chi phí vay vốn rẻ hơn, khuyến khích doanh nghiệp tăng vay vốn đầu tư (lượng cầu vốn tăng dọc theo đường Dvốn). Nếu lãi suất bị ép xuống thấp hơn i0 sẽ phát sinh dư cầu vốn vay.<br>• <b>Góc độ điều hành cung vốn tín dụng của NHNN:</b> Để mặt bằng lãi suất giảm bền vững, chính sách tiền tệ nới lỏng bổ sung thanh khoản cho hệ thống ngân hàng làm cung vốn khả dụng dịch chuyển sang phải (S0 → S1), thiết lập điểm cân bằng mới E1 với lãi suất cân bằng thấp hơn (i1 < i0) và lượng vốn vay đầu tư cân bằng lớn hơn (Q1 > Q0).',
      },
      {
        label: '3. Kết luận',
        text: 'Lãi suất giảm giúp kích thích đầu tư doanh nghiệp và phục hồi tăng trưởng, dù mức độ hấp dẫn của kênh tiền gửi tiết kiệm giảm tương đối.',
      },
    ],
  },
  {
    id: 'mod-2',
    num: 2,
    model: 'adas',
    modelLabel: 'Mô hình AD–AS',
    title: 'Bài 2: Xuất khẩu tăng 9–10% và FDI công nghệ cao tăng mạnh (2025)',
    prompt:
      'Theo báo cáo phân tích của Công ty chứng khoán MBS, xuất khẩu của Việt Nam dự báo sẽ tăng trưởng 9–10%, đạt thặng dư thương mại 27 tỷ USD trong năm 2025. Đầu tư trực tiếp nước ngoài (FDI) vào các ngành công nghệ cao, đặc biệt là điện tử, bán dẫn và công nghệ xanh, tiếp tục tăng mạnh. Dựa trên mô hình AD–AS, sự tăng trưởng xuất khẩu và FDI có thể ảnh hưởng như thế nào đến điểm cân bằng của nền kinh tế Việt Nam trong năm 2025 và trong dài hạn. Vẽ đồ thị minh hoạ.',
    stages: [
      { label: '0. Ban đầu (E0)', config: { type: 'adas', adShift: 0, asShift: 0, lrasShift: 0, note: 'Cân bằng ban đầu E0(Y0, P0).' } },
      { label: '1. Ngắn hạn 2025 (AD phải)', config: { type: 'adas', adShift: 1, asShift: 0, lrasShift: 0, note: 'Xuất khẩu X và đầu tư FDI (I) tăng → AD dịch phải (AD0 → AD1). Ngắn hạn: Y tăng (Y0 → Y1), P có xu hướng tăng.' } },
      { label: '2. Dài hạn (AS & LRAS phải)', config: { type: 'adas', adShift: 1, asShift: 1, lrasShift: 1, note: 'FDI công nghệ cao làm tăng vốn K và công nghệ A → AS và LRAS dịch phải (E1 → E2). Sản lượng tiềm năng tăng bền vững, áp lực giá hạ nhiệt.' } },
    ],
    solution: [
      {
        label: '1. Trạng thái ban đầu',
        text: 'Nền kinh tế ban đầu ở trạng thái cân bằng tại giao điểm E0 của AD0, AS0 và LRAS0 với sản lượng Y0 và mức giá P0.',
      },
      {
        label: '2. Tác động trong ngắn hạn (năm 2025)',
        text: '• Xuất khẩu (X) tăng trưởng 9–10% (thặng dư thương mại 27 tỷ USD) và vốn đầu tư FDI (thuộc thành phần I) tăng mạnh trực tiếp làm Tổng cầu tăng.<br>• Đường AD dịch chuyển sang phải (AD0 → AD1). Điểm cân bằng ngắn hạn chuyển từ E0 sang E1: sản lượng thực tế tăng (Y1 > Y0), việc làm cải thiện và mức giá chung có xu hướng tăng nhẹ (P1 > P0).',
      },
      {
        label: '3. Tác động trong dài hạn',
        text: '• FDI tập trung vào điện tử, bán dẫn và công nghệ xanh giúp bổ sung vốn vật chất (K), nâng cao trình độ công nghệ (A) và chất lượng nhân lực (H).<br>• Điều này làm Tổng cung ngắn hạn (AS0 → AS1) và Tổng cung dài hạn (LRAS0 → LRAS1) dịch chuyển sang phải. Điểm cân bằng dài hạn dịch chuyển tới E2 với mức sản lượng tiềm năng cao hơn hẳn (Y2 > Y1 > Y0) và mức giá ổn định hơn (P2 thấp hơn P1).',
      },
    ],
  },
  {
    id: 'mod-3',
    num: 3,
    model: 'loanable',
    modelLabel: 'Thị trường vốn vay',
    title: 'Bài 3: Tiền gửi dân cư đạt kỷ lục 7,366 triệu tỷ đồng (2/2025)',
    prompt:
      'Theo số liệu mới nhất Ngân hàng Nhà nước công bố, tiền gửi của dân cư tại tổ chức tín dụng đến hết tháng 2/2025 đạt 7,366 triệu tỷ đồng, tăng 4,26% so với cuối năm 2024, lập kỷ lục mới. Theo anh/chị, điều này sẽ tác động như thế nào đến thị trường vốn vay với giả định các yếu tố khác không đổi? Vẽ đồ thị minh hoạ.',
    stages: [
      { label: '0. Ban đầu (E0)', config: { type: 'loanable', dShift: 0, sShift: 0, note: 'Cân bằng ban đầu E0(Q0, i0).' } },
      { label: '1. Cung vốn tăng (Svốn sang phải)', config: { type: 'loanable', dShift: 0, sShift: 1, note: 'Tiền gửi dân cư tăng → tiết kiệm tư nhân tăng → Svốn dịch phải (S0 → S1). Kết quả: i giảm (i0 → i1), lượng vốn Q tăng (Q0 → Q1).' } },
    ],
    solution: [
      {
        label: '1. Trạng thái ban đầu',
        text: 'Thị trường vốn vay cân bằng tại E0 là giao điểm của đường cung vốn S0 và đường cầu vốn D0 với lãi suất thực cân bằng i0 và lượng vốn vay Q0.',
      },
      {
        label: '2. Phân tích dịch chuyển',
        text: '• Tiền gửi của dân cư tăng mạnh lên mức kỷ lục phản ánh tiết kiệm tư nhân (STN) tăng, qua đó làm Tiết kiệm quốc gia (SQG = STN + SCP) tăng lên.<br>• Với các yếu tố khác không đổi, đường cung vốn vay dịch chuyển sang phải (S0 → S1), trong khi đường cầu vốn D0 giữ nguyên.',
      },
      {
        label: '3. Kết luận cân bằng mới',
        text: 'Điểm cân bằng mới E1 có lãi suất thực cân bằng giảm (i1 < i0) và lượng vốn vay (tiết kiệm và đầu tư) cân bằng tăng lên (Q1 > Q0).',
      },
    ],
  },
  {
    id: 'mod-4',
    num: 4,
    model: 'adas',
    modelLabel: 'Mô hình AD–AS',
    title: 'Bài 4: Giải ngân vốn đầu tư công 790,7 nghìn tỷ đồng năm 2025',
    prompt:
      'Việt Nam kỳ vọng giải ngân vốn đầu tư công trong năm 2025 sẽ đạt khoảng 85–90% kế hoạch, với mức tăng trưởng 24–31% so với năm 2024. Năm 2025 là năm cuối cùng của kế hoạch đầu tư trung hạn 2021–2025, với kế hoạch chi đầu tư phát triển dự kiến đạt 790,7 nghìn tỷ đồng, tăng mạnh so với năm trước. Giải ngân vốn đầu tư công có tác động như thế nào đến Tổng cung (AS) và Tổng cầu (AD)? Hãy phân tích mối quan hệ giữa đầu tư công và tăng trưởng GDP của Việt Nam. Vẽ đồ thị minh hoạ.',
    stages: [
      { label: '0. Ban đầu (E0)', config: { type: 'adas', adShift: 0, asShift: 0, lrasShift: 0, note: 'Cân bằng ban đầu E0(Y0, P0).' } },
      { label: '1. Ngắn hạn: AD dịch phải', config: { type: 'adas', adShift: 1, asShift: 0, lrasShift: 0, note: 'Giải ngân đầu tư công làm G và I tăng → AD dịch phải (AD0 → AD1) → Y tăng (Y0 → Y1), P tăng (P0 → P1).' } },
      { label: '2. Dài hạn: AS & LRAS dịch phải', config: { type: 'adas', adShift: 1, asShift: 1, lrasShift: 1, note: 'Hạ tầng hoàn thiện làm K và A tăng → AS và LRAS dịch phải → tăng trưởng GDP tiềm năng bền vững (Y2).' } },
    ],
    solution: [
      {
        label: '1. Tác động đến Tổng cầu (AD) trong ngắn hạn',
        text: 'Đầu tư công nằm trong chi tiêu chính phủ (G). Khi giải ngân tăng mạnh 24–31%, tổng chi tiêu của nền kinh tế tăng lên (và tạo hiệu ứng lan tỏa thu hút đầu tư tư nhân). Đường AD dịch chuyển sang phải (AD0 → AD1), làm sản lượng GDP tăng từ Y0 lên Y1, kéo theo mức giá P tăng nhẹ từ P0 lên P1.',
      },
      {
        label: '2. Tác động đến Tổng cung (AS) trong trung và dài hạn',
        text: 'Chi đầu tư phát triển vào giao thông, điện lực, hạ tầng số làm gia tăng khối lượng tư bản/vốn vật chất (K) và năng suất tổng hợp (A) của nền kinh tế. Nhờ đó, đường AS ngắn hạn và LRAS dịch chuyển sang phải (AS0 → AS1, LRAS0 → LRAS1).',
      },
      {
        label: '3. Mối quan hệ giữa đầu tư công và tăng trưởng GDP',
        text: 'Đầu tư công vừa kích thích tăng trưởng GDP trong ngắn hạn qua kênh Tổng cầu (hiệu ứng số nhân chi tiêu), vừa mở rộng năng lực sản xuất tiềm năng trong dài hạn qua kênh Tổng cung, đồng thời giảm áp lực lạm phát khi công trình hoàn thành đưa vào khai thác.',
      },
    ],
  },
  {
    id: 'mod-5',
    num: 5,
    model: 'loanable',
    modelLabel: 'Thị trường vốn vay',
    title: 'Bài 5: Doanh nghiệp tư nhân lạc quan, tăng tốc đầu tư năm 2025',
    prompt:
      'Kinh tế Việt Nam được một số tổ chức kinh tế dự báo sẽ tăng trưởng 8% trong năm 2025, khu vực kinh tế tư nhân phát triển năng động với số lượng doanh nghiệp ngày càng tăng, đóng góp khoảng 51% GDP, trên 30% thu ngân sách, sử dụng 82% lao động. Động lực chính cho tăng trưởng xuất phát từ việc các doanh nghiệp trong nước lạc quan vào sự phục hồi của kinh tế trong nước, quyết định tăng tốc đầu tư tư nhân. Hãy sử dụng mô hình thị trường vốn vay để phân tích và vẽ hình minh hoạ ảnh hưởng của sự thay đổi này đến lãi suất, tiết kiệm, đầu tư và tăng trưởng kinh tế năm 2025.',
    stages: [
      { label: '0. Ban đầu (E0)', config: { type: 'loanable', dShift: 0, sShift: 0, note: 'Cân bằng ban đầu E0(Q0, i0).' } },
      { label: '1. Cầu vốn tăng (Dvốn sang phải)', config: { type: 'loanable', dShift: 1, sShift: 0, note: 'Doanh nghiệp tăng đầu tư → Dvốn dịch phải (D0 → D1). Cân bằng E1: Lãi suất i tăng (i0 → i1), lượng tiết kiệm & đầu tư Q tăng (Q0 → Q1).' } },
    ],
    solution: [
      {
        label: '1. Trạng thái ban đầu',
        text: 'Thị trường vốn vay cân bằng tại E0(Q0, i0).',
      },
      {
        label: '2. Phân tích dịch chuyển',
        text: 'Niềm tin kinh doanh lạc quan khiến các doanh nghiệp mở rộng dự án, gia tăng nhu cầu vay vốn để đầu tư. Do đó, đường cầu vốn vay dịch chuyển sang phải (D0 → D1), trong khi đường cung vốn S0 không đổi.',
      },
      {
        label: '3. Kết luận về lãi suất, tiết kiệm, đầu tư & tăng trưởng',
        text: 'Điểm cân bằng dịch chuyển từ E0 sang E1:<br>• <b>Lãi suất cân bằng:</b> tăng (i0 → i1).<br>• <b>Tiết kiệm & Đầu tư:</b> lượng vốn vay cân bằng tăng (Q0 → Q1), nghĩa là cả tiết kiệm và đầu tư thực hiện đều tăng (lãi suất cao hơn khuyến khích người dân tiết kiệm nhiều hơn dọc đường S0).<br>• <b>Tăng trưởng kinh tế:</b> Đầu tư tư nhân tăng mạnh đóng góp trực tiếp vào tăng trưởng GDP 2025 (mục tiêu 8%).',
      },
    ],
  },
  {
    id: 'mod-6',
    num: 6,
    model: 'adas',
    modelLabel: 'Mô hình AD–AS',
    title: 'Bài 6: NHNN giảm lãi suất điều hành 4 lần, kích thích đầu tư (Ngắn hạn)',
    prompt:
      'Bước sang năm 2024, sau khi Ngân hàng Nhà nước giảm lãi suất điều hành 4 lần liên tiếp trong nửa cuối 2023, mặt bằng lãi suất cho vay đã giảm về mức 8–9%/năm. Kết quả là vốn đầu tư của khu vực tư nhân tăng trở lại ~5,7% trong năm 2024. Dự báo năm 2025, đầu tư tư nhân sẽ tiếp tục phục hồi nhờ môi trường tín dụng nới lỏng, niềm tin kinh doanh. Phân tích bằng mô hình AD–AS: Việc ngân hàng nhà nước giảm lãi suất điều hành sẽ dịch chuyển tổng cầu (AD) như thế nào, ảnh hưởng ra sao đến sản lượng và mức giá trong ngắn hạn? Minh hoạ bằng đồ thị.',
    stages: [
      { label: '0. Ban đầu (E0)', config: { type: 'adas', adShift: 0, asShift: 0, lrasShift: 0, note: 'Cân bằng ngắn hạn ban đầu E0(Y0, P0).' } },
      { label: '1. AD dịch sang phải (AD0 → AD1)', config: { type: 'adas', adShift: 1, asShift: 0, lrasShift: 0, note: 'Lãi suất giảm → đầu tư I (và C) tăng → AD dịch phải. Ngắn hạn: Y tăng (Y0 → Y1), P tăng (P0 → P1).' } },
    ],
    solution: [
      {
        label: '1. Cơ chế truyền dẫn sang Tổng cầu (AD)',
        text: 'NHNN giảm lãi suất điều hành → mặt bằng lãi suất cho vay giảm (về 8–9%/năm) → chi phí sử dụng vốn giảm → doanh nghiệp tăng đầu tư tư nhân (I tăng) và hộ gia đình tăng tiêu dùng (C tăng). Vì I và C là thành phần của AD (cùng chiều), đường Tổng cầu dịch chuyển sang phải (AD0 → AD1).',
      },
      {
        label: '2. Tác động trong ngắn hạn',
        text: 'Đường AS ngắn hạn giữ nguyên (trượt dọc theo AS0), điểm cân bằng mới E1 cho thấy:<br>• <b>Sản lượng thực tế (Y):</b> tăng từ Y0 lên Y1, thúc đẩy tăng trưởng kinh tế và tạo việc làm.<br>• <b>Mức giá chung (P):</b> tăng từ P0 lên P1 (áp lực lạm phát cầu kéo nhẹ trong ngắn hạn).',
      },
    ],
  },
  {
    id: 'mod-7',
    num: 7,
    model: 'loanable',
    modelLabel: 'Thị trường vốn vay',
    title: 'Bài 7: Thương mại điện tử bùng nổ làm tăng đầu tư hàng tồn kho',
    prompt:
      'EBI 2025 đã chỉ ra quy mô thị trường TMĐT của Việt Nam năm 2025 lên tới 25–32 tỷ USD với mức tăng trưởng từ 18–20%. Đồng thời, quy mô TMĐT chiếm tới 2/3 giá trị kinh tế số, khi Việt Nam có tỷ lệ thâm nhập Internet lên tới trên 70% mật độ dân số trẻ am hiểu công nghệ. Sự phát triển của sàn thương mại điện tử đòi hỏi doanh nghiệp phải tăng cường đầu tư vào hàng tồn kho để ổn định nguồn cung cho thị trường. Hãy phân tích và vẽ hình minh hoạ ảnh hưởng của sự thay đổi này đến thị trường vốn vay?',
    stages: [
      { label: '0. Ban đầu (E0)', config: { type: 'loanable', dShift: 0, sShift: 0, note: 'Cân bằng ban đầu E0(Q0, i0).' } },
      { label: '1. Cầu vốn tăng (Dvốn sang phải)', config: { type: 'loanable', dShift: 1, sShift: 0, note: 'Đầu tư hàng tồn kho tăng → nhu cầu vay vốn tăng → Dvốn dịch phải (D0 → D1). Lãi suất i tăng, lượng vốn Q tăng.' } },
    ],
    solution: [
      {
        label: '1. Xác định yếu tố tác động',
        text: 'Đầu tư vào hàng tồn kho là một bộ phận của tổng đầu tư doanh nghiệp (I). Khi doanh nghiệp tăng cường đầu tư hàng tồn kho để đáp ứng đơn hàng TMĐT, nhu cầu vay vốn trên thị trường tăng lên.',
      },
      {
        label: '2. Dịch chuyển trên thị trường vốn vay',
        text: 'Đường cầu vốn vay dịch chuyển sang phải (D0 → D1), đường cung vốn S0 không đổi.',
      },
      {
        label: '3. Kết quả cân bằng mới (E1)',
        text: 'Lãi suất thực cân bằng tăng (i0 → i1) và lượng vốn vay (tiết kiệm & đầu tư) cân bằng tăng lên (Q0 → Q1).',
      },
    ],
  },
  {
    id: 'mod-8',
    num: 8,
    model: 'adas',
    modelLabel: 'Mô hình AD–AS',
    title: 'Bài 8: Giá nguyên liệu tăng mạnh & Chính sách kiềm chế lạm phát',
    prompt:
      'Xét nền kinh tế A ban đầu đang hoạt động tại mức sản lượng toàn dụng nhân công. Giả sử giá nguyên liệu đầu vào phục vụ cho các doanh nghiệp thuộc ngành chế biến thực phẩm tăng mạnh. Hãy dùng mô hình AD–AS để phân tích tác động của vấn đề này đến sản lượng, mức giá chung và việc làm trong ngắn hạn của nền kinh tế A. Giả sử Chính phủ quyết định ưu tiên việc kiềm chế lạm phát, muốn đưa mức giá về mức ban đầu. Theo bạn, Chính phủ nên thực hiện chính sách tiền tệ mở rộng hay thắt chặt? Tại sao? Vẽ đồ thị minh hoạ.',
    stages: [
      { label: '0. Toàn dụng nhân công (E0)', config: { type: 'adas', adShift: 0, asShift: 0, lrasShift: 0, note: 'Nền kinh tế đang cân bằng dài hạn tại E0(Y*, P0).' } },
      { label: '1. Cú sốc cung (AS sang trái)', config: { type: 'adas', adShift: 0, asShift: -1, lrasShift: 0, note: 'Chi phí đầu vào tăng → AS dịch trái (AS0 → AS1). E1: P tăng (P0 → P1), Y giảm (Y* → Y1), thất nghiệp tăng (Stagflation).' } },
      { label: '2. Tiền tệ thắt chặt (AD sang trái)', config: { type: 'adas', adShift: -1, asShift: -1, lrasShift: 0, note: 'Ưu tiên đưa P về P0 → Thực hiện CSTT thắt chặt kéo AD sang trái (AD0 → AD1) → E2: P về P0, nhưng Y giảm sâu hơn (Y2).' } },
    ],
    solution: [
      {
        label: '1. Tác động trong ngắn hạn khi giá nguyên liệu tăng',
        text: 'Ban đầu nền kinh tế tại E0(Y*, P0) trên đường LRAS. Giá nguyên liệu đầu vào tăng làm chi phí sản xuất tăng → đường Tổng cung ngắn hạn dịch chuyển sang trái (AS0 → AS1).<br>Tại cân bằng mới E1:<br>• <b>Sản lượng:</b> giảm (Y1 < Y*).<br>• <b>Mức giá chung:</b> tăng (P1 > P0) — lạm phát chi phí đẩy.<br>• <b>Việc làm:</b> giảm, tỷ lệ thất nghiệp tăng lên trên mức tự nhiên.',
      },
      {
        label: '2. Lựa chọn chính sách kiềm chế lạm phát (đưa P về P0)',
        text: 'Chính phủ/NHTW nên thực hiện <b>Chính sách tiền tệ thắt chặt</b> (giảm cung tiền MS, bán trái phiếu, tăng lãi suất).<br><b>Giải thích:</b> Lãi suất tăng làm giảm đầu tư I và tiêu dùng C, khiến đường Tổng cầu AD dịch chuyển sang trái (AD0 → AD1). Điểm cân bằng chuyển từ E1 về E2: mức giá chung hạ xuống trở về đúng mức ban đầu P0, đạt mục tiêu kiềm chế lạm phát (đánh đổi bằng việc sản lượng ngắn hạn giảm thêm xuống Y2 và thất nghiệp tăng cao hơn).',
      },
    ],
  },
  {
    id: 'mod-9',
    num: 9,
    model: 'money',
    modelLabel: 'Thị trường tiền tệ',
    title: 'Bài 9: Thông tư 23 giảm 50% tỷ lệ dự trữ bắt buộc cho 4 ngân hàng',
    prompt:
      'Theo Thông tư 23, kể từ ngày 1/10/2025, 4 ngân hàng nhận chuyển giao bắt buộc là VPBank, Vietcombank, HDBank và MB sẽ được giảm 50% tỷ lệ dự trữ bắt buộc. Ưu đãi này giúp các ngân hàng có thêm dư địa để nới room tín dụng, gia tăng khả năng bơm vốn ra nền kinh tế. Phân tích tác động của thông tư trên đến cung tiền, lãi suất thị trường. Vẽ đồ thị minh hoạ.',
    stages: [
      { label: '0. Ban đầu (E0)', config: { type: 'money', msShift: 0, mdShift: 0, note: 'Cân bằng thị trường tiền tệ tại E0(M0, i0).' } },
      { label: '1. Giảm rr → MS sang phải', config: { type: 'money', msShift: 1, mdShift: 0, note: 'rr giảm → số nhân tiền mM tăng → Cung tiền MS tăng (MS0 → MS1). Kết quả: lãi suất thị trường giảm (i0 → i1).' } },
    ],
    solution: [
      {
        label: '1. Cơ chế qua công thức số nhân tiền',
        text: 'Tỷ lệ dự trữ bắt buộc (rr) giảm 50% tại 4 ngân hàng lớn giúp giải phóng dự trữ dư thừa để cho vay và làm tăng số nhân tiền \\(m_M = \\dfrac{cr + 1}{cr + rr}\\). Với tiền cơ sở MB không đổi, mức cung tiền \\(MS = m_M \\times MB\\) tăng lên.',
      },
      {
        label: '2. Dịch chuyển trên mô hình MS–MD',
        text: 'Đường cung tiền thẳng đứng dịch chuyển sang phải (MS0 → MS1), đường cầu tiền MD giữ nguyên.',
      },
      {
        label: '3. Kết luận',
        text: 'Lượng tiền cung ứng tăng (M0 → M1) và lãi suất cân bằng trên thị trường tiền tệ giảm (i0 → i1), tạo điều kiện thuận lợi cho mở rộng tín dụng và đầu tư.',
      },
    ],
  },
  {
    id: 'mod-10',
    num: 10,
    model: 'adas',
    modelLabel: 'Mô hình AD–AS',
    title: 'Bài 10: NHNN giảm lãi suất điều hành 4 lần & tác động ngắn hạn (AD–AS)',
    prompt:
      'Bước sang năm 2024, sau khi Ngân hàng Nhà nước giảm lãi suất điều hành 4 lần liên tiếp trong nửa cuối 2023, mặt bằng lãi suất cho vay đã giảm về mức 8–9%/năm. Kết quả là vốn đầu tư của khu vực tư nhân tăng trở lại ~5,7% trong năm 2024. Dự báo năm 2025, đầu tư tư nhân sẽ tiếp tục phục hồi nhờ môi trường tín dụng nới lỏng, niềm tin kinh doanh. Phân tích bằng mô hình AD–AS: Việc ngân hàng nhà nước giảm lãi suất điều hành sẽ dịch chuyển tổng cầu (AD) như thế nào, ảnh hưởng ra sao đến sản lượng và mức giá trong ngắn hạn? Minh hoạ bằng đồ thị.',
    stages: [
      { label: '0. Ban đầu (E0)', config: { type: 'adas', adShift: 0, asShift: 0, lrasShift: 0, note: 'Cân bằng ngắn hạn ban đầu E0(Y0, P0).' } },
      { label: '1. AD dịch sang phải (AD0 → AD1)', config: { type: 'adas', adShift: 1, asShift: 0, lrasShift: 0, note: 'Lãi suất giảm → đầu tư I tăng → AD dịch phải → sản lượng Y tăng (Y0 → Y1), mức giá P tăng (P0 → P1).' } },
    ],
    solution: [
      {
        label: 'Ghi chú (trùng đề Bài 6 trong tài liệu ôn tập)',
        text: '1. Giảm lãi suất điều hành → lãi suất cho vay giảm → đầu tư I và tiêu dùng C tăng → <b>Tổng cầu AD dịch chuyển sang phải</b> (AD0 → AD1).<br>2. Trong ngắn hạn (AS0 giữ nguyên): Sản lượng thực tế tăng (Y0 → Y1), mức giá chung tăng (P0 → P1).',
      },
    ],
  },
  {
    id: 'mod-11',
    num: 11,
    model: 'money',
    modelLabel: 'Thị trường tiền tệ',
    title: 'Bài 11: NHNN "bơm ròng" 42.665 tỷ đồng qua OMO (23/5/2024)',
    prompt:
      'Ngày 23/5/2024, NHNN “bơm ròng” ra thị trường đạt khoảng 42.665 tỷ đồng, trong đó tín phiếu lưu hành lên 56.690 tỷ, OMOs cầm cố tăng lên 71.063 tỷ. Hãy đánh giá tác động của sự kiện trên đến thị trường tiền tệ. Vẽ đồ thị minh hoạ.',
    stages: [
      { label: '0. Ban đầu (E0)', config: { type: 'money', msShift: 0, mdShift: 0, note: 'Cân bằng thị trường tiền tệ ban đầu E0(M0, i0).' } },
      { label: '1. Bơm ròng → MS sang phải', config: { type: 'money', msShift: 1, mdShift: 0, note: 'Bơm ròng qua OMO làm tăng MB và MS (MS0 → MS1). Lãi suất thị trường giảm (i0 → i1).' } },
    ],
    solution: [
      {
        label: '1. Bản chất nghiệp vụ thị trường mở (OMO)',
        text: 'NHNN thực hiện bơm thanh khoản qua kênh OMO cầm cố vượt mức hút ròng qua tín phiếu, dẫn đến <b>bơm ròng</b> 42.665 tỷ đồng ra hệ thống ngân hàng. Điều này làm tăng dự trữ ngân hàng (R) và tiền cơ sở (MB), qua đó làm Cung tiền (MS) tăng lên.',
      },
      {
        label: '2. Tác động trên đồ thị thị trường tiền tệ (MS–MD)',
        text: 'Đường cung tiền MS dịch chuyển sang phải (MS0 → MS1), đường cầu tiền MD không đổi. Điểm cân bằng dịch chuyển từ E0 sang E1: lượng tiền lưu thông tăng (M0 → M1) và lãi suất cân bằng trên thị trường tiền tệ/liên ngân hàng giảm xuống (i0 → i1), giúp hạ nhiệt căng thẳng thanh khoản.',
      },
    ],
  },
  {
    id: 'mod-12',
    num: 12,
    model: 'adas',
    modelLabel: 'Mô hình AD–AS',
    title: 'Bài 12: 3 Nghị quyết đầu tư các dự án đường sắt trọng điểm',
    prompt:
      'Chỉ trong thời gian ngắn (tháng 11/2024 và tháng 2/2025), Quốc hội đã ban hành 3 Nghị quyết để triển khai các dự án đường sắt gồm: Nghị quyết chủ trương đầu tư Dự án đường sắt tốc độ cao trên trục Bắc – Nam; Nghị quyết về chủ trương đầu tư Dự án tuyến đường sắt Lào Cai – Hà Nội – Hải Phòng; Nghị quyết thí điểm một số cơ chế, chính sách đặc thù, đặc biệt để phát triển hệ thống mạng lưới đường sắt đô thị tại thành phố Hà Nội, Thành phố Hồ Chí Minh. Sử dụng mô hình AD–AS, đánh giá tác động của chủ trương đầu tư công trên tới nền kinh tế Việt Nam trong ngắn hạn và dài hạn. Vẽ đồ thị minh hoạ.',
    stages: [
      { label: '0. Ban đầu (E0)', config: { type: 'adas', adShift: 0, asShift: 0, lrasShift: 0, note: 'Cân bằng ban đầu E0(Y0, P0).' } },
      { label: '1. Ngắn hạn (AD sang phải)', config: { type: 'adas', adShift: 1, asShift: 0, lrasShift: 0, note: 'Chi đầu tư công G tăng rất lớn → AD dịch phải (AD0 → AD1) → Y tăng, tạo việc làm, P tăng.' } },
      { label: '2. Dài hạn (AS & LRAS sang phải)', config: { type: 'adas', adShift: 1, asShift: 1, lrasShift: 1, note: 'Hệ thống đường sắt giúp tăng K, giảm chi phí logistics, nâng năng suất A → AS và LRAS dịch phải → tăng trưởng bền vững.' } },
    ],
    solution: [
      {
        label: '1. Tác động trong ngắn hạn',
        text: 'Các siêu dự án đường sắt đòi hỏi nguồn vốn đầu tư công rất lớn (chi tiêu chính phủ G tăng mạnh và kích thích các ngành phụ trợ như thép, xi măng, xây lắp). Do đó đường Tổng cầu <b>AD dịch chuyển sang phải</b> (AD0 → AD1): sản lượng thực tế Y tăng (Y0 → Y1), tạo nhiều việc làm mới, đồng thời mức giá chung P có xu hướng tăng (P0 → P1).',
      },
      {
        label: '2. Tác động trong dài hạn',
        text: 'Khi các tuyến đường sắt hoàn thành và vận hành, năng lực kết nối giao thông (K) tăng vượt bậc, chi phí logistics giảm sâu và hiệu quả kinh tế (A) tăng cao. Điều này làm đường <b>AS và LRAS dịch chuyển sang phải</b> (AS0 → AS1, LRAS0 → LRAS1), mở rộng sản lượng tiềm năng của nền kinh tế Việt Nam và kiềm chế lạm phát trong dài hạn.',
      },
    ],
  },
  {
    id: 'mod-13',
    num: 13,
    model: 'money',
    modelLabel: 'Thị trường tiền tệ',
    title: 'Bài 13: NHNN giảm lãi suất chiết khấu & lãi suất qua đêm (15/3/2023)',
    prompt:
      'Ngày 15/3/2023, Ngân hàng Nhà nước Việt Nam (NHNN) đã giảm lãi suất chiết khấu từ mức 4,5%/năm xuống 3,5%/năm, đồng thời, mức lãi suất qua đêm trong thanh toán liên ngân hàng và bù đắp vốn tối thiểu giảm từ 7,0%/năm xuống 6,0%/năm. Phân tích tác động của chính sách này đến cung tiền, lãi suất thị trường và hoạt động tín dụng, sử dụng mô hình thị trường tiền tệ (MS–MD). Vẽ đồ thị minh hoạ.',
    stages: [
      { label: '0. Ban đầu (E0)', config: { type: 'money', msShift: 0, mdShift: 0, note: 'Cân bằng ban đầu E0(M0, i0).' } },
      { label: '1. Giảm ick → MS sang phải', config: { type: 'money', msShift: 1, mdShift: 0, note: 'ick giảm → NHTM tăng vay tái chiết khấu từ NHNN → MB và MS tăng (MS0 → MS1). Lãi suất thị trường giảm (i0 → i1).' } },
    ],
    solution: [
      {
        label: '1. Cơ chế tác động đến Cung tiền (MS)',
        text: 'Khi NHNN giảm lãi suất chiết khấu (ick từ 4,5% xuống 3,5%) và lãi suất qua đêm (từ 7,0% xuống 6,0%), chi phí vay vốn của các NHTM từ NHNN rẻ hơn. Các NHTM có động lực tăng vay tái chiết khấu/thanh khoản từ NHNN, làm tăng dự trữ (R) và tiền cơ sở (MB), dẫn đến Cung tiền MS tăng.',
      },
      {
        label: '2. Trên đồ thị thị trường tiền tệ (MS–MD)',
        text: 'Đường cung tiền thẳng đứng dịch chuyển sang phải (MS0 → MS1), đường cầu tiền MD giữ nguyên. Điểm cân bằng dịch chuyển từ E0 sang E1.',
      },
      {
        label: '3. Tác động đến lãi suất & tín dụng',
        text: '• <b>Lãi suất thị trường:</b> giảm (i0 → i1).<br>• <b>Hoạt động tín dụng:</b> Lãi suất cho vay hạ nhiệt giúp tăng khả năng tiếp cận vốn của doanh nghiệp và người dân, mở rộng quy mô tín dụng ra nền kinh tế.',
      },
    ],
  },
  {
    id: 'mod-14',
    num: 14,
    model: 'adas',
    modelLabel: 'Mô hình AD–AS',
    title: 'Bài 14: Giá nguyên liệu tăng mạnh tại Việt Nam & Chính sách kiềm chế lạm phát',
    prompt:
      'Xét nền kinh tế A ban đầu đang hoạt động tại mức sản lượng toàn dụng nhân công. Giả sử giá nguyên liệu đầu vào phục vụ cho các doanh nghiệp thuộc ngành chế biến thực phẩm tăng mạnh. Hãy dùng mô hình AD–AS để phân tích tác động của vấn đề này đến sản lượng, mức giá chung và việc làm trong ngắn hạn của nền kinh tế Việt Nam. Giả sử Chính phủ quyết định ưu tiên việc kiềm chế lạm phát, muốn đưa mức giá về mức ban đầu. Theo bạn, Chính phủ nên thực hiện chính sách tiền tệ mở rộng hay thắt chặt? Tại sao? Vẽ đồ thị minh hoạ.',
    stages: [
      { label: '0. Toàn dụng nhân công (E0)', config: { type: 'adas', adShift: 0, asShift: 0, lrasShift: 0, note: 'Cân bằng dài hạn tại E0(Y*, P0).' } },
      { label: '1. AS ngắn hạn sang trái', config: { type: 'adas', adShift: 0, asShift: -1, lrasShift: 0, note: 'Chi phí đầu vào tăng → AS0 dịch trái sang AS1. E1: Sản lượng Y giảm, việc làm giảm, mức giá P tăng.' } },
      { label: '2. Tiền tệ thắt chặt (AD sang trái)', config: { type: 'adas', adShift: -1, asShift: -1, lrasShift: 0, note: 'Chính sách tiền tệ thắt chặt kéo AD sang trái (AD0 → AD1) → P trở về mức ban đầu P0 tại E2.' } },
    ],
    solution: [
      {
        label: '1. Ngắn hạn khi giá nguyên liệu đầu vào tăng',
        text: 'Chi phí sản xuất tăng làm đường AS ngắn hạn dịch chuyển sang trái (AS0 → AS1). Điểm cân bằng chuyển từ E0 sang E1: sản lượng thực tế giảm (Y1 < Y*), việc làm giảm (thất nghiệp tăng), và mức giá chung tăng (P1 > P0).',
      },
      {
        label: '2. Chính sách kiềm chế lạm phát',
        text: 'Thực hiện <b>Chính sách tiền tệ thắt chặt</b> (giảm cung tiền, tăng lãi suất) để làm giảm đầu tư I và tiêu dùng C, kéo đường Tổng cầu AD dịch sang trái (AD0 → AD1) nhằm hạ mức giá về lại mức ban đầu P0 tại E2 (chấp nhận suy giảm sản lượng thêm trong ngắn hạn).',
      },
    ],
  },
  {
    id: 'mod-15',
    num: 15,
    model: 'money',
    modelLabel: 'Thị trường tiền tệ',
    title: 'Bài 15: Dự báo WB giá hàng hóa giảm 12% (2025) & 5% (2026)',
    prompt:
      'Theo Ngân hàng Thế giới (WB) công bố trong báo cáo ngày 29/04/2025, giá cả hàng hóa được dự báo sẽ lao dốc với mức giảm tổng thể 12% trong năm 2025. Sau đó, giá cả sẽ tiếp tục giảm thêm 5,0% trong năm 2026 xuống mức giá thấp nhất trong 6 năm qua, chấm dứt thời kỳ tăng giá theo lạm phát kể từ sau đại dịch COVID-19 và cuộc chiến tại Ukraine. Nếu dự báo trên xảy ra, sử dụng mô hình thị trường tiền tệ, hãy phân tích tác động tới lãi suất cân bằng và hoạt động đầu tư (giả định cung tiền và thu nhập là không thay đổi). Minh hoạ bằng đồ thị.',
    stages: [
      { label: '0. Ban đầu (E0)', config: { type: 'money', msShift: 0, mdShift: 0, note: 'Cân bằng thị trường tiền tệ ban đầu E0(M0, i0).' } },
      { label: '1. Giá P giảm → MD sang trái', config: { type: 'money', msShift: 0, mdShift: -1, note: 'Mức giá P giảm → nhu cầu tiền giao dịch giảm → MD dịch trái (MD0 → MD1). MS cố định → lãi suất giảm (i0 → i1).' } },
    ],
    solution: [
      {
        label: '1. Cơ chế dịch chuyển trên thị trường tiền tệ',
        text: 'Theo lý thuyết thị trường tiền tệ (Mục III.1): khi mức giá chung P giảm, giá trị giỏ hàng hóa giao dịch rẻ hơn nên công chúng cần nắm giữ ít tiền mặt hơn cho cùng một mức thu nhập thực tế. Do đó <b>đường cầu tiền MD dịch chuyển sang trái</b> (MD0 → MD1), trong khi đường cung tiền MS giữ nguyên.',
      },
      {
        label: '2. Tác động đến lãi suất cân bằng & đầu tư',
        text: '• Điểm cân bằng dịch chuyển từ E0 xuống E1: <b>lãi suất cân bằng giảm</b> (i0 → i1).<br>• Khi lãi suất giảm, chi phí đi vay của doanh nghiệp giảm xuống, từ đó <b>kích thích hoạt động đầu tư (I) tăng lên</b>.',
      },
    ],
  },
  {
    id: 'mod-16',
    num: 16,
    model: 'adas',
    modelLabel: 'Mô hình AD–AS',
    title: 'Bài 16: Phối hợp tiền tệ siêu nới lỏng (BoJ) & tài khóa lớn ở Nhật Bản',
    prompt:
      'Trong giai đoạn 2021–2023, Ngân hàng Trung ương Nhật Bản (BoJ) duy trì chính sách tiền tệ siêu nới lỏng với lãi suất âm và kiểm soát đường cong lợi suất (YCC), trong khi Chính phủ Nhật Bản tung gói tài khóa lớn để hỗ trợ nền kinh tế sau COVID và đối phó với giá năng lượng tăng. Sử dụng mô hình AD–AS. Phân tích tác động của phối hợp chính sách này tới tổng cầu (AD), lạm phát, tăng trưởng kinh tế. Đánh giá tính hiệu quả và những rủi ro phát sinh từ chính sách của Nhật Bản. Minh hoạ bằng đồ thị.',
    stages: [
      { label: '0. Ban đầu (E0)', config: { type: 'adas', adShift: 0, asShift: 0, lrasShift: 0, note: 'Cân bằng ban đầu E0(Y0, P0).' } },
      { label: '1. Tài khóa + Tiền tệ mở rộng (AD phải)', config: { type: 'adas', adShift: 1, asShift: 0, lrasShift: 0, note: 'Cả CSTT siêu nới lỏng (I, C tăng) và CSTK mở rộng (G tăng) đẩy AD dịch mạnh sang phải (AD0 → AD1) → Y tăng, P tăng.' } },
    ],
    solution: [
      {
        label: '1. Tác động qua mô hình AD–AS',
        text: '• Chính sách tiền tệ siêu nới lỏng (lãi suất âm + YCC giữ lợi suất trái phiếu thấp) kích thích đầu tư I và tiêu dùng C; đồng thời gói tài khóa lớn làm tăng chi tiêu chính phủ G.<br>• Sự phối hợp đồng bộ này đẩy đường <b>Tổng cầu AD dịch chuyển mạnh sang phải</b> (AD0 → AD1).<br>• Kết quả cân bằng chuyển từ E0 sang E1: <b>Tăng trưởng kinh tế</b> phục hồi (Y0 → Y1) và <b>lạm phát</b> tăng trở lại (P0 → P1), giúp Nhật Bản thoát khỏi vòng xoáy giảm phát.',
      },
      {
        label: '2. Đánh giá tính hiệu quả',
        text: 'Chính sách đạt hiệu quả tích cực trong ngắn hạn: hỗ trợ phục hồi sản lượng và việc làm hậu COVID-19, giữ chi phí vay nợ công ở mức thấp và đưa lạm phát tiến gần/vượt mục tiêu 2%.',
      },
      {
        label: '3. Rủi ro phát sinh',
        text: '• <b>Mất giá đồng Yên mạnh:</b> Chênh lệch lãi suất giữa BoJ (siêu thấp) và Fed/ECB (tăng mạnh) khiến đồng Yên suy yếu, đẩy giá năng lượng và hàng nhập khẩu tăng cao (lạm phát nhập khẩu).<br>• <b>Áp lực nợ công:</b> Nợ công Nhật Bản vốn rất cao (>250% GDP) sẽ đối mặt chi phí trả nợ lớn nếu phải bình thường hóa lãi suất.<br>• <b>Bóp méo thị trường trái phiếu:</b> Cơ chế YCC làm suy giảm thanh khoản thị trường trái phiếu chính phủ và rủi ro bong bóng tài sản.',
      },
    ],
  },
];

