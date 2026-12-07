export const CALC_EXERCISES = [
  {
    id: 'calc-1',
    num: 1,
    title: 'Bài 1: GDP danh nghĩa, GDP thực, chỉ số điều chỉnh & tăng trưởng',
    topic: 'GDP & Tăng trưởng',
    prompt:
      'Giả sử nền kinh tế Việt Nam chỉ sản xuất 2 loại sản phẩm: Dầu thô (M) và Gạo (N). Số liệu giai đoạn 2021–2023 như sau (Năm 2021 được chọn là năm cơ sở):',
    table: {
      headers: ['Năm', 'Giá M', 'Lượng M', 'Giá N', 'Lượng N'],
      rows: [
        ['2021', 50, 20, 8, 200],
        ['2022', 55, 22, 9, 210],
        ['2023', 60, 25, 10, 220],
      ],
    },
    questions: [
      'a) Tính GDP danh nghĩa và GDP thực tế năm 2022?',
      'b) Tính chỉ số điều chỉnh GDP năm 2022?',
      'c) Tính tốc độ tăng trưởng kinh tế năm 2023?',
    ],
    checks: [
      { key: 'gdpn22', label: 'a) GDPn (2022)', answer: 3100, tol: 0.1 },
      { key: 'gdpr22', label: 'a) GDPr (2022)', answer: 2780, tol: 0.1 },
      { key: 'dgdp22', label: 'b) D_GDP (2022)', answer: 111.51, tol: 0.2 },
      { key: 'g23', label: 'c) Tốc độ tăng trưởng 2023 (%)', answer: 8.27, tol: 0.2 },
    ],
    solution: [
      {
        label: 'a) GDP danh nghĩa & GDP thực tế năm 2022',
        text: '\\(GDP_n(2022) = 55 \\times 22 + 9 \\times 210 = 1210 + 1890 = 3100\\).<br>\\(GDP_r(2022) = 50 \\times 22 + 8 \\times 210 = 1100 + 1680 = 2780\\) (lấy giá năm cơ sở 2021).',
      },
      {
        label: 'b) Chỉ số điều chỉnh GDP năm 2022',
        text: '\\(D_{GDP}(2022) = \\dfrac{3100}{2780} \\times 100 \\approx 111{,}51\\).',
      },
      {
        label: 'c) Tốc độ tăng trưởng kinh tế năm 2023',
        text: '\\(GDP_r(2023) = 50 \\times 25 + 8 \\times 220 = 1250 + 1760 = 3010\\).<br>\\(g(2023) = \\dfrac{3010 - 2780}{2780} \\times 100\\% = \\dfrac{230}{2780} \\times 100\\% \\approx 8{,}27\\%\\).',
      },
    ],
  },
  {
    id: 'calc-2',
    num: 2,
    title: 'Bài 2: Chỉ số giá tiêu dùng CPI & Tỷ lệ lạm phát',
    topic: 'CPI & Lạm phát',
    prompt:
      'Giả định giỏ hàng hoá tiêu dùng của một hộ gia đình điển hình chỉ bao gồm cà phê và sữa. Dữ liệu về giá và lượng hàng hoá như sau (chọn năm 2022 làm năm gốc):',
    table: {
      headers: ['Năm', 'Cà phê (kg)', 'Giá (nghìn VND/kg)', 'Sữa (lít)', 'Giá (nghìn VND/lít)'],
      rows: [
        ['2022', 5, 40, 20, 30],
        ['2023', 6, 45, 22, 35],
      ],
    },
    questions: [
      'a) Tính CPI năm 2022 và 2023, chọn năm 2022 làm năm gốc.',
      'b) Tính tỷ lệ lạm phát năm 2023 so với 2022.',
    ],
    checks: [
      { key: 'cpi22', label: 'a) CPI (2022)', answer: 100, tol: 0.1 },
      { key: 'cpi23', label: 'a) CPI (2023)', answer: 115.625, tol: 0.2 },
      { key: 'inf23', label: 'b) Lạm phát 2023 (%)', answer: 15.625, tol: 0.2 },
    ],
    solution: [
      {
        label: 'a) Tính CPI năm 2022 và 2023',
        text: 'Giỏ hàng cố định theo năm gốc 2022: \\(Q_0 = (5\\text{ kg cà phê},\\ 20\\text{ lít sữa})\\) (lưu ý không dùng sản lượng năm 2023!).<br>Chi phí giỏ hàng năm 2022: \\(5 \\times 40 + 20 \\times 30 = 200 + 600 = 800\\) (nghìn VND).<br>Chi phí giỏ hàng năm 2023: \\(5 \\times 45 + 20 \\times 35 = 225 + 700 = 925\\) (nghìn VND).<br>\\(CPI(2022) = \\dfrac{800}{800} \\times 100 = 100\\).<br>\\(CPI(2023) = \\dfrac{925}{800} \\times 100 = 115{,}625\\).',
      },
      {
        label: 'b) Tỷ lệ lạm phát năm 2023 so với 2022',
        text: '\\(\\text{Lạm phát} = \\dfrac{115{,}625 - 100}{100} \\times 100\\% = 15{,}625\\%\\).',
      },
    ],
  },
  {
    id: 'calc-3',
    num: 3,
    title: 'Bài 3: Tiết kiệm công, tiết kiệm tư nhân, thuế & đầu tư',
    topic: 'Tiết kiệm & Đầu tư',
    prompt:
      'Giả sử GDP bằng 12 nghìn tỷ đô la (12.000 tỷ), tiêu dùng bằng 7 nghìn tỷ đô la (7.000 tỷ), chính phủ chi tiêu 2,5 nghìn tỷ đô la (2.500 tỷ) và thâm hụt ngân sách là 500 tỷ đô la.',
    questions: [
      'a) Tìm tiết kiệm công, thuế, tiết kiệm tư nhân, tiết kiệm quốc gia và đầu tư (đơn vị: tỷ USD).',
      'b) Giả sử bây giờ chính phủ cắt giảm thuế 300 tỷ đô la. Hãy xác định điều gì sẽ xảy ra với tiết kiệm công, tiết kiệm tư nhân, tiết kiệm quốc gia và đầu tư nếu người tiêu dùng tiết kiệm 1/4 số tiền cắt giảm thuế và chi tiêu 3/4 còn lại.',
    ],
    checks: [
      { key: 'scp', label: 'a) Tiết kiệm công (tỷ)', answer: -500, tol: 0.5 },
      { key: 'tax', label: 'a) Thuế T (tỷ)', answer: 2000, tol: 0.5 },
      { key: 'stn', label: 'a) Tiết kiệm tư nhân (tỷ)', answer: 3000, tol: 0.5 },
      { key: 'sqg', label: 'a) Tiết kiệm quốc gia = I (tỷ)', answer: 2500, tol: 0.5 },
      { key: 'sqg2', label: 'b) SQG mới = I mới (tỷ)', answer: 2275, tol: 0.5 },
    ],
    solution: [
      {
        label: 'a) Các chỉ tiêu ban đầu (đơn vị: tỷ USD)',
        text: 'Thâm hụt ngân sách 500 tỷ \\(\\Rightarrow S_{CP} = T - G = -500\\).<br>Thuế: \\(T = G + S_{CP} = 2500 - 500 = 2000\\) tỷ USD.<br>Tiết kiệm tư nhân: \\(S_{TN} = Y - T - C = 12000 - 2000 - 7000 = 3000\\) tỷ USD.<br>Tiết kiệm quốc gia: \\(S_{QG} = S_{TN} + S_{CP} = 3000 - 500 = 2500\\) tỷ USD.<br>Đầu tư (kinh tế đóng): \\(I = S_{QG} = 2500\\) tỷ USD.',
      },
      {
        label: 'b) Khi chính phủ cắt giảm thuế 300 tỷ USD',
        text: '\\(T\' = 2000 - 300 = 1700\\). Người dân tiết kiệm \\(\\frac{1}{4}(300) = 75\\) và tiêu dùng thêm \\(\\frac{3}{4}(300) = 225\\Rightarrow C\' = 7225\\).<br>• \\(S_{CP}\' = 1700 - 2500 = -800\\) (giảm 300 tỷ, thâm hụt tăng lên 800 tỷ).<br>• \\(S_{TN}\' = 12000 - 1700 - 7225 = 3075\\) (tăng 75 tỷ).<br>• \\(S_{QG}\' = 3075 - 800 = 2275\\) (giảm 225 tỷ).<br>• \\(I\' = S_{QG}\' = 2275\\) tỷ USD (giảm 225 tỷ).',
      },
    ],
  },
  {
    id: 'calc-4',
    num: 4,
    title: 'Bài 4: Tiết kiệm, thâm hụt ngân sách & tác động cắt giảm thuế',
    topic: 'Tiết kiệm & Đầu tư',
    prompt:
      'Giả sử GDP bằng 16 nghìn tỷ đô la (16.000 tỷ), tiêu dùng bằng 9 nghìn tỷ đô la (9.000 tỷ), chính phủ chi tiêu 3 nghìn tỷ đô la (3.000 tỷ) và thâm hụt ngân sách là 400 tỷ đô la.',
    questions: [
      'a) Tìm tiết kiệm công, thuế, tiết kiệm tư nhân, tiết kiệm quốc gia và đầu tư (đơn vị: tỷ USD).',
      'b) Giả sử chính phủ cắt giảm thuế 500 tỷ đô la. Người tiêu dùng tiết kiệm 1/5 số tiền cắt giảm thuế và chi tiêu 4/5 còn lại. Xác định điều gì sẽ xảy ra với tiết kiệm công, tiết kiệm tư nhân, tiết kiệm quốc gia và đầu tư.',
    ],
    checks: [
      { key: 'scp', label: 'a) Tiết kiệm công (tỷ)', answer: -400, tol: 0.5 },
      { key: 'tax', label: 'a) Thuế T (tỷ)', answer: 2600, tol: 0.5 },
      { key: 'stn', label: 'a) Tiết kiệm tư nhân (tỷ)', answer: 4400, tol: 0.5 },
      { key: 'sqg', label: 'a) SQG = I (tỷ)', answer: 4000, tol: 0.5 },
      { key: 'sqg2', label: 'b) SQG mới = I mới (tỷ)', answer: 3600, tol: 0.5 },
    ],
    solution: [
      {
        label: 'a) Các chỉ tiêu ban đầu (đơn vị: tỷ USD)',
        text: '\\(S_{CP} = -400\\) tỷ USD.<br>Thuế: \\(T = G + S_{CP} = 3000 - 400 = 2600\\) tỷ USD.<br>Tiết kiệm tư nhân: \\(S_{TN} = 16000 - 2600 - 9000 = 4400\\) tỷ USD.<br>Tiết kiệm quốc gia: \\(S_{QG} = 4400 - 400 = 4000\\) tỷ USD.<br>Đầu tư: \\(I = S_{QG} = 4000\\) tỷ USD.',
      },
      {
        label: 'b) Khi chính phủ cắt giảm thuế 500 tỷ USD',
        text: '\\(T\' = 2600 - 500 = 2100\\). Người tiêu dùng tiết kiệm \\(\\frac{1}{5}(500) = 100\\) và chi tiêu thêm \\(\\frac{4}{5}(500) = 400\\Rightarrow C\' = 9400\\).<br>• \\(S_{CP}\' = 2100 - 3000 = -900\\) (giảm 500 tỷ).<br>• \\(S_{TN}\' = 16000 - 2100 - 9400 = 4500\\) (tăng 100 tỷ).<br>• \\(S_{QG}\' = 4500 - 900 = 3600\\) (giảm 400 tỷ).<br>• \\(I\' = S_{QG}\' = 3600\\) tỷ USD (giảm 400 tỷ).',
      },
    ],
  },
  {
    id: 'calc-5',
    num: 5,
    title: 'Bài 5: Tính GDP (thu nhập & chi tiêu), GNP, NNP, NI (Năm 2023)',
    topic: 'Hệ thống tài khoản quốc gia',
    prompt: 'Có số liệu chi tiết của một quốc gia năm 2023 như sau (Đơn vị tính: tỷ USD):',
    table: {
      headers: ['Khoản mục', 'Giá trị', 'Khoản mục', 'Giá trị'],
      rows: [
        ['Đầu tư ròng', 170, 'Tiền lãi', 110],
        ['Khấu hao', 240, 'Tiền thuê đất', 130],
        ['Chi tiêu chính phủ (G)', 260, 'Lợi nhuận', 200],
        ['Xuất khẩu (X)', 190, 'Thuế gián thu', 100],
        ['Nhập khẩu (M)', 160, 'Trợ cấp', 70],
        ['Tiền lương', 520, 'Thu nhập ròng từ yếu tố nước ngoài', 60],
        ['Tiêu dùng hộ gia đình (C)', '?', '', ''],
      ],
    },
    questions: [
      'a) Tính GDP theo phương pháp thu nhập (tại giá thị trường).',
      'b) Xác định C theo phương pháp chi tiêu.',
      'c) Tính GNP, NNP, NI.',
    ],
    checks: [
      { key: 'gdp', label: 'a) GDP (tỷ USD)', answer: 1230, tol: 0.5 },
      { key: 'c', label: 'b) Tiêu dùng C (tỷ USD)', answer: 530, tol: 0.5 },
      { key: 'gnp', label: 'c) GNP (tỷ USD)', answer: 1290, tol: 0.5 },
      { key: 'nnp', label: 'c) NNP (tỷ USD)', answer: 1050, tol: 0.5 },
      { key: 'ni', label: 'c) NI (tỷ USD)', answer: 1020, tol: 0.5 },
    ],
    solution: [
      {
        label: 'a) Tính GDP theo phương pháp thu nhập',
        text: 'Thuế gián thu ròng: \\(T_e = \\text{Thuế gián thu} - \\text{Trợ cấp} = 100 - 70 = 30\\).<br>\\(GDP = w + r + i + \\pi + T_e + D = 520 + 130 + 110 + 200 + 30 + 240 = 1230\\) tỷ USD.',
      },
      {
        label: 'b) Xác định C theo phương pháp chi tiêu',
        text: 'Tổng đầu tư: \\(I = \\text{Đầu tư ròng} + \\text{Khấu hao} = 170 + 240 = 410\\).<br>\\(GDP = C + I + G + X - M \\Rightarrow 1230 = C + 410 + 260 + 190 - 160 = C + 700\\).<br>\\(\\Rightarrow C = 1230 - 700 = 530\\) tỷ USD.',
      },
      {
        label: 'c) Tính GNP, NNP, NI',
        text: '\\(GNP = GDP + NFA = 1230 + 60 = 1290\\) tỷ USD.<br>\\(NNP = GNP - D = 1290 - 240 = 1050\\) tỷ USD.<br>\\(NI = NNP - T_e = 1050 - 30 = 1020\\) tỷ USD.',
      },
    ],
  },
  {
    id: 'calc-6',
    num: 6,
    title: 'Bài 6: Phương trình AE và sản lượng cân bằng (Kinh tế đóng)',
    topic: 'Tổng chi tiêu & Số nhân',
    prompt: 'Nền kinh tế đóng có các hàm như sau: C = 200 + 0,8Yd; I = 500; G = 400; T = 0,2Y.',
    questions: [
      'a) Xác định phương trình AE và sản lượng cân bằng.',
      'b) Nếu Chính phủ giảm thuế suất từ 0,2 xuống 0,1, sản lượng cân bằng mới là bao nhiêu?',
    ],
    checks: [
      { key: 'y1', label: 'a) Sản lượng cân bằng Y', answer: 3055.56, tol: 0.5 },
      { key: 'y2', label: 'b) Sản lượng cân bằng mới Y\'', answer: 3928.57, tol: 0.5 },
    ],
    solution: [
      {
        label: 'a) Phương trình AE và sản lượng cân bằng',
        text: '\\(Y_d = Y - T = Y - 0{,}2Y = 0{,}8Y\\).<br>\\(C = 200 + 0{,}8(0{,}8Y) = 200 + 0{,}64Y\\).<br>\\(AE = C + I + G = 200 + 0{,}64Y + 500 + 400 = 1100 + 0{,}64Y\\).<br>Cân bằng \\(Y = AE \\Rightarrow Y = 1100 + 0{,}64Y \\Rightarrow 0{,}36Y = 1100 \\Rightarrow Y = \\dfrac{1100}{0{,}36} \\approx 3055{,}56\\).',
      },
      {
        label: 'b) Giảm thuế suất từ 0,2 xuống 0,1',
        text: '\\(Y_d = 0{,}9Y \\Rightarrow C\' = 200 + 0{,}8(0{,}9Y) = 200 + 0{,}72Y\\).<br>\\(AE\' = 1100 + 0{,}72Y\\).<br>Cân bằng \\(Y\' = 1100 + 0{,}72Y\' \\Rightarrow 0{,}28Y\' = 1100 \\Rightarrow Y\' = \\dfrac{1100}{0{,}28} \\approx 3928{,}57\\).',
      },
    ],
  },
  {
    id: 'calc-7',
    num: 7,
    title: 'Bài 7: GDP theo 2 phương pháp, GNP & Tỷ lệ lạm phát (Năm 2021)',
    topic: 'Hệ thống tài khoản quốc gia',
    prompt: 'Trong năm 2021, thống kê một quốc gia ghi nhận các chỉ tiêu sau (đơn vị: nghìn tỷ đồng):',
    table: {
      headers: ['Chỉ tiêu', 'Giá trị', 'Chỉ tiêu', 'Giá trị'],
      rows: [
        ['Tổng đầu tư', 180, 'Tiêu dùng hộ gia đình', 320],
        ['Đầu tư ròng', 60, 'Chi tiêu của chính phủ', 140],
        ['Tiền lương', 315, 'Tiền lãi cho vay', 40],
        ['Tiền thuê đất', 45, 'Thuế gián thu', 70],
        ['Lợi nhuận', 90, 'Thu nhập yếu tố ròng', -40],
        ['Xuất khẩu', 120, 'Chỉ số giá tiêu dùng 2020', 110],
        ['Nhập khẩu', 80, 'Chỉ số giá tiêu dùng 2021', 121],
      ],
    },
    questions: [
      '1. Tính GDP danh nghĩa 2021 theo giá thị trường bằng phương pháp thu nhập và phương pháp chi tiêu.',
      '2. Tính GNP danh nghĩa 2021 và tỷ lệ lạm phát năm 2021.',
    ],
    checks: [
      { key: 'gdp', label: '1) GDP danh nghĩa 2021', answer: 680, tol: 0.1 },
      { key: 'gnp', label: '2) GNP danh nghĩa 2021', answer: 640, tol: 0.1 },
      { key: 'inf', label: '2) Tỷ lệ lạm phát 2021 (%)', answer: 10, tol: 0.1 },
    ],
    solution: [
      {
        label: '1) Tính GDP danh nghĩa 2021 theo 2 phương pháp',
        text: 'Khấu hao: \\(D = \\text{Tổng đầu tư} - \\text{Đầu tư ròng} = 180 - 60 = 120\\).<br>• <b>Phương pháp thu nhập:</b> \\(GDP = w + r + i + \\pi + T_e + D = 315 + 45 + 40 + 90 + 70 + 120 = 680\\) nghìn tỷ đồng.<br>• <b>Phương pháp chi tiêu:</b> \\(GDP = C + I + G + X - IM = 320 + 180 + 140 + 120 - 80 = 680\\) nghìn tỷ đồng.',
      },
      {
        label: '2) Tính GNP danh nghĩa 2021 và tỷ lệ lạm phát 2021',
        text: '\\(GNP = GDP + NFA = 680 + (-40) = 640\\) nghìn tỷ đồng.<br>Tỷ lệ lạm phát 2021: \\(\\dfrac{121 - 110}{110} \\times 100\\% = 10\\%\\).',
      },
    ],
  },
  {
    id: 'calc-8',
    num: 8,
    title: 'Bài 8: Số nhân chi tiêu & Sản lượng cân bằng (Kinh tế mở)',
    topic: 'Tổng chi tiêu & Số nhân',
    prompt: 'Nền kinh tế mở có số liệu: C = 350 + 0,78Yd; I = 300; G = 450; X = 220; IM = 0,12Y; T = 0,18Y.',
    questions: [
      'a) Xác định số nhân chi tiêu và sản lượng cân bằng.',
      'b) Sản lượng cân bằng sẽ thay đổi như thế nào nếu X giảm 50 đơn vị.',
    ],
    checks: [
      { key: 'm', label: 'a) Số nhân chi tiêu m"', answer: 2.0816, tol: 0.02 },
      { key: 'y', label: 'a) Sản lượng cân bằng Y', answer: 2747.71, tol: 1.0 },
      { key: 'dy', label: 'b) Thay đổi sản lượng ΔY', answer: -104.08, tol: 0.5 },
    ],
    solution: [
      {
        label: 'a) Số nhân chi tiêu và sản lượng cân bằng',
        text: '\\(m\'\' = \\dfrac{1}{1 - MPC(1 - t) + MPM} = \\dfrac{1}{1 - 0{,}78(1 - 0{,}18) + 0{,}12} = \\dfrac{1}{1 - 0{,}6396 + 0{,}12} = \\dfrac{1}{0{,}4804} \\approx 2{,}0816\\).<br>Phương trình \\(AE = (350 + 300 + 450 + 220) + (0{,}6396 - 0{,}12)Y = 1320 + 0{,}5196Y\\).<br>Sản lượng cân bằng: \\(Y = 1320 \\times \\dfrac{1}{0{,}4804} \\approx 2747{,}71\\).',
      },
      {
        label: 'b) Khi X giảm 50 đơn vị (ΔX = -50)',
        text: '\\(\\Delta Y = m\'\' \\times \\Delta X = 2{,}0816 \\times (-50) \\approx -104{,}08\\).<br>Sản lượng cân bằng giảm 104,08 đơn vị, xuống còn \\(Y\' \\approx 2643{,}63\\).',
      },
    ],
  },
  {
    id: 'calc-9',
    num: 9,
    title: 'Bài 9: Tính GDP, tiêu dùng C, GNP, NNP, NI (Năm 2023)',
    topic: 'Hệ thống tài khoản quốc gia',
    prompt: 'Có số liệu chi tiết của một quốc gia năm 2023 như sau (Đơn vị tính: tỷ USD):',
    table: {
      headers: ['Khoản mục', 'Giá trị', 'Khoản mục', 'Giá trị'],
      rows: [
        ['Đầu tư ròng', 140, 'Tiền lãi', 130],
        ['Khấu hao', 190, 'Tiền thuê đất', 100],
        ['Chi tiêu chính phủ (G)', 220, 'Lợi nhuận', 210],
        ['Xuất khẩu (X)', 150, 'Thuế gián thu', 60],
        ['Nhập khẩu (M)', 120, 'Trợ cấp', 50],
        ['Tiền lương', 450, 'Thu nhập ròng từ yếu tố nước ngoài', 70],
        ['Tiêu dùng hộ gia đình (C)', '?', '', ''],
      ],
    },
    questions: [
      'a) Tính GDP theo phương pháp thu nhập (tại giá thị trường).',
      'b) Xác định C theo phương pháp chi tiêu.',
      'c) Tính GNP, NNP, NI.',
    ],
    checks: [
      { key: 'gdp', label: 'a) GDP (tỷ USD)', answer: 1090, tol: 0.5 },
      { key: 'c', label: 'b) Tiêu dùng C (tỷ USD)', answer: 510, tol: 0.5 },
      { key: 'gnp', label: 'c) GNP (tỷ USD)', answer: 1160, tol: 0.5 },
      { key: 'nnp', label: 'c) NNP (tỷ USD)', answer: 970, tol: 0.5 },
      { key: 'ni', label: 'c) NI (tỷ USD)', answer: 960, tol: 0.5 },
    ],
    solution: [
      {
        label: 'a) Tính GDP theo phương pháp thu nhập',
        text: 'Thuế gián thu ròng: \\(T_e = 60 - 50 = 10\\).<br>\\(GDP = 450 + 100 + 130 + 210 + 10 + 190 = 1090\\) tỷ USD.',
      },
      {
        label: 'b) Xác định C theo phương pháp chi tiêu',
        text: 'Tổng đầu tư \\(I = 140 + 190 = 330\\).<br>\\(1090 = C + 330 + 220 + (150 - 120) = C + 580 \\Rightarrow C = 510\\) tỷ USD.',
      },
      {
        label: 'c) Tính GNP, NNP, NI',
        text: '\\(GNP = 1090 + 70 = 1160\\) tỷ USD.<br>\\(NNP = 1160 - 190 = 970\\) tỷ USD.<br>\\(NI = 970 - 10 = 960\\) tỷ USD.',
      },
    ],
  },
  {
    id: 'calc-10',
    num: 10,
    title: 'Bài 10: Phương trình AE, số nhân & chi tiêu chính phủ (Kinh tế mở)',
    topic: 'Tổng chi tiêu & Số nhân',
    prompt: 'Trong một nền kinh tế mở, có các số liệu như sau: C = 300 + 0,75Yd; I = 400; G = 500; T = 0,2Y; X = 150; IM = 0,1Y.',
    questions: [
      'a) Viết phương trình tổng chi tiêu và tính sản lượng cân bằng.',
      'b) Tính số nhân chi tiêu và xác định sản lượng cân bằng mới sau khi chính phủ tăng chi tiêu thêm 100 đơn vị.',
    ],
    checks: [
      { key: 'y1', label: 'a) Sản lượng cân bằng Y', answer: 2700, tol: 0.5 },
      { key: 'm', label: 'b) Số nhân chi tiêu m"', answer: 2, tol: 0.05 },
      { key: 'y2', label: 'b) Sản lượng cân bằng mới Y\'', answer: 2900, tol: 0.5 },
    ],
    solution: [
      {
        label: 'a) Phương trình tổng chi tiêu và sản lượng cân bằng',
        text: '\\(Y_d = Y - 0{,}2Y = 0{,}8Y \\Rightarrow C = 300 + 0{,}75(0{,}8Y) = 300 + 0{,}6Y\\).<br>\\(AE = (300 + 400 + 500 + 150) + (0{,}6 - 0{,}1)Y = 1350 + 0{,}5Y\\).<br>Cân bằng \\(Y = 1350 + 0{,}5Y \\Rightarrow 0{,}5Y = 1350 \\Rightarrow Y = 2700\\).',
      },
      {
        label: 'b) Số nhân chi tiêu và sản lượng mới khi ΔG = +100',
        text: '\\(m\'\' = \\dfrac{1}{1 - 0{,}75(1 - 0{,}2) + 0{,}1} = \\dfrac{1}{1 - 0{,}5} = 2\\).<br>\\(\\Delta Y = 2 \\times 100 = 200 \\Rightarrow Y\' = 2700 + 200 = 2900\\).',
      },
    ],
  },
  {
    id: 'calc-11',
    num: 11,
    title: 'Bài 11: Bảng cân đối NHTM, số nhân tiền & nghiệp vụ thị trường mở (cr = 3)',
    topic: 'Tiền tệ & Ngân hàng',
    prompt: 'Dưới đây là số liệu giả định về bảng cân đối của hệ thống ngân hàng thương mại:',
    table: {
      headers: ['Tài sản Có', 'Tài sản Nợ'],
      rows: [
        ['Dự trữ tại Ngân hàng Nhà nước: 700 tỷ đồng<br>Trái phiếu: 6.300 tỷ đồng', 'Tiền gửi: 7.000 tỷ đồng'],
      ],
    },
    questions: [
      'a) Giả sử tỷ lệ tiền mặt so với tiền gửi của công chúng là 3. Hãy xác định số nhân tiền và mức cung tiền?',
      'b) Giả sử Ngân hàng Nhà nước mua trái phiếu của hệ thống ngân hàng thương mại trị giá 6.300 tỷ đồng (tức mua toàn bộ trái phiếu) và hệ thống ngân hàng thương mại cho vay được toàn bộ dự trữ dư thừa. Hãy xác định mức cung tiền mới. Khi đó, lượng tiền mặt và tiền gửi của công chúng ở trạng thái mới là bao nhiêu?',
    ],
    checks: [
      { key: 'mm', label: 'a) Số nhân tiền mM', answer: 1.29, tol: 0.02 },
      { key: 'ms1', label: 'a) Cung tiền ban đầu (tỷ)', answer: 28000, tol: 1 },
      { key: 'ms2', label: 'b) Cung tiền mới (tỷ)', answer: 36129.03, tol: 2 },
      { key: 'd2', label: 'b) Tiền gửi mới D\' (tỷ)', answer: 9032.26, tol: 2 },
      { key: 'c2', label: 'b) Tiền mặt mới C\' (tỷ)', answer: 27096.77, tol: 2 },
    ],
    solution: [
      {
        label: 'a) Số nhân tiền và mức cung tiền ban đầu',
        text: 'Tỷ lệ dự trữ: \\(rr = \\dfrac{R}{D} = \\dfrac{700}{7000} = 0{,}1\\) (10%). Với \\(cr = 3\\):<br>\\(m_M = \\dfrac{cr + 1}{cr + rr} = \\dfrac{3 + 1}{3 + 0{,}1} = \\dfrac{4}{3{,}1} \\approx 1{,}2903\\).<br>Tiền mặt: \\(C = cr \\times D = 3 \\times 7000 = 21000\\) tỷ đồng.<br>Mức cung tiền: \\(MS = C + D = 21000 + 7000 = 28000\\) tỷ đồng (với \\(MB = 21000 + 700 = 21700\\)).',
      },
      {
        label: 'b) Khi NHNN mua toàn bộ 6.300 tỷ trái phiếu',
        text: 'Tiền cơ sở mới: \\(MB\' = 21700 + 6300 = 28000\\) tỷ đồng.<br>Mức cung tiền mới: \\(MS\' = m_M \\times MB\' = \\dfrac{4}{3{,}1} \\times 28000 \\approx 36129{,}03\\) tỷ đồng.<br>Vì \\(MS\' = C\' + D\' = (cr + 1)D\' = 4D\'\\):<br>• Tiền gửi mới: \\(D\' = \\dfrac{36129{,}03}{4} \\approx 9032{,}26\\) tỷ đồng.<br>• Tiền mặt mới: \\(C\' = 3 \\times D\' \\approx 27096{,}77\\) tỷ đồng.',
      },
    ],
  },
  {
    id: 'calc-12',
    num: 12,
    title: 'Bài 12: Bảng cân đối NHTM, số nhân tiền & nghiệp vụ thị trường mở (cr = 0,5)',
    topic: 'Tiền tệ & Ngân hàng',
    prompt: 'Dưới đây là số liệu giả định về bảng cân đối của hệ thống ngân hàng thương mại:',
    table: {
      headers: ['Tài sản Có', 'Tài sản Nợ'],
      rows: [
        ['Dự trữ tại Ngân hàng Nhà nước: 1.600 tỷ đồng<br>Trái phiếu: 6.400 tỷ đồng', 'Tiền gửi: 8.000 tỷ đồng'],
      ],
    },
    questions: [
      'a) Giả sử tỷ lệ tiền mặt so với tiền gửi của công chúng là 0,5. Hãy xác định số nhân tiền và mức cung tiền?',
      'b) Giả sử Ngân hàng Nhà nước mua trái phiếu của hệ thống ngân hàng thương mại trị giá 6.400 tỷ đồng (tức mua toàn bộ trái phiếu) và hệ thống ngân hàng thương mại cho vay được toàn bộ dự trữ dư thừa. Hãy xác định mức cung tiền mới. Khi đó, lượng tiền mặt và tiền gửi của công chúng ở trạng thái mới là bao nhiêu?',
    ],
    checks: [
      { key: 'mm', label: 'a) Số nhân tiền mM', answer: 2.14, tol: 0.02 },
      { key: 'ms1', label: 'a) Cung tiền ban đầu (tỷ)', answer: 12000, tol: 1 },
      { key: 'ms2', label: 'b) Cung tiền mới (tỷ)', answer: 25714.29, tol: 2 },
      { key: 'd2', label: 'b) Tiền gửi mới D\' (tỷ)', answer: 17142.86, tol: 2 },
      { key: 'c2', label: 'b) Tiền mặt mới C\' (tỷ)', answer: 8571.43, tol: 2 },
    ],
    solution: [
      {
        label: 'a) Số nhân tiền và mức cung tiền ban đầu',
        text: 'Tỷ lệ dự trữ: \\(rr = \\dfrac{1600}{8000} = 0{,}2\\) (20%). Với \\(cr = 0{,}5\\):<br>\\(m_M = \\dfrac{0{,}5 + 1}{0{,}5 + 0{,}2} = \\dfrac{1{,}5}{0{,}7} = \\dfrac{15}{7} \\approx 2{,}1429\\).<br>Tiền mặt: \\(C = 0{,}5 \\times 8000 = 4000\\) tỷ đồng.<br>Mức cung tiền: \\(MS = 4000 + 8000 = 12000\\) tỷ đồng (với \\(MB = 4000 + 1600 = 5600\\)).',
      },
      {
        label: 'b) Khi NHNN mua toàn bộ 6.400 tỷ trái phiếu',
        text: 'Tiền cơ sở mới: \\(MB\' = 5600 + 6400 = 12000\\) tỷ đồng.<br>Mức cung tiền mới: \\(MS\' = \\dfrac{15}{7} \\times 12000 \\approx 25714{,}29\\) tỷ đồng.<br>Vì \\(MS\' = (0{,}5 + 1)D\' = 1{,}5 D\'\\):<br>• Tiền gửi mới: \\(D\' = \\dfrac{25714{,}29}{1{,}5} \\approx 17142{,}86\\) tỷ đồng.<br>• Tiền mặt mới: \\(C\' = 0{,}5 \\times D\' \\approx 8571{,}43\\) tỷ đồng.',
      },
    ],
  },
  {
    id: 'calc-13',
    num: 13,
    title: 'Bài 13: Hàm cầu tiền thực tế & Lãi suất cân bằng (h = 20)',
    topic: 'Tiền tệ & Ngân hàng',
    prompt: 'Giả sử hàm cầu tiền thực tế: MD = k.Y − h.i với k = 0,25; Y = 2.000 tỷ USD; h = 20. Mức cung tiền thực tế MS = 400 tỷ USD.',
    questions: [
      'a) Xác định lãi suất cân bằng i (đơn vị: %/năm).',
      'b) Giả sử thu nhập tăng lên Y = 2.200 tỷ USD, xác định lãi suất cân bằng mới.',
      'c) Nếu Ngân hàng Trung ương muốn duy trì lãi suất 10%, mức cung tiền thực tế phải bằng bao nhiêu?',
    ],
    checks: [
      { key: 'i1', label: 'a) Lãi suất cân bằng i (%)', answer: 5, tol: 0.05 },
      { key: 'i2', label: 'b) Lãi suất mới i\' (%)', answer: 7.5, tol: 0.05 },
      { key: 'ms3', label: 'c) Cung tiền MS* (tại Y=2200)', answer: 350, tol: 0.5 },
    ],
    solution: [
      {
        label: 'a) Lãi suất cân bằng ban đầu',
        text: 'Cân bằng thị trường tiền tệ \\(MD = MS\\):<br>\\(0{,}25 \\times 2000 - 20i = 400 \\Rightarrow 500 - 20i = 400 \\Rightarrow 20i = 100 \\Rightarrow i = 5\\%/\\text{năm}\\).',
      },
      {
        label: 'b) Khi thu nhập tăng lên Y = 2.200 tỷ USD',
        text: '\\(0{,}25 \\times 2200 - 20i\' = 400 \\Rightarrow 550 - 20i\' = 400 \\Rightarrow 20i\' = 150 \\Rightarrow i\' = 7{,}5\\%/\\text{năm}\\).',
      },
      {
        label: 'c) Để duy trì lãi suất i = 10%',
        text: '• <b>Tính tiếp từ câu b (với Y = 2.200):</b> \\(MS^* = 0{,}25(2200) - 20(10) = 550 - 200 = 350\\) tỷ USD.<br>• <i>(Lưu ý: nếu đề tính từ Y ban đầu 2.000 thì \\(MS^* = 500 - 200 = 300\\) tỷ USD — nên ghi rõ tại mức Y nào khi làm bài thi).</i>',
      },
    ],
  },
  {
    id: 'calc-14',
    num: 14,
    title: 'Bài 14: Hàm cầu tiền thực tế & Lãi suất cân bằng (h = 10)',
    topic: 'Tiền tệ & Ngân hàng',
    prompt: 'Hàm cầu tiền thực tế: MD = k.Y − h.i với k = 0,25; Y = 1.800 tỷ USD; h = 10. Mức cung tiền thực tế MS = 400 tỷ USD.',
    questions: [
      'a) Xác định mức lãi suất cân bằng.',
      'b) Nếu thu nhập tăng lên Y = 2.000 tỷ USD, xác định mức lãi suất cân bằng mới.',
      'c) Nếu Ngân hàng Trung ương muốn lãi suất i = 12%, mức cung tiền thực tế phải bằng bao nhiêu?',
    ],
    checks: [
      { key: 'i1', label: 'a) Lãi suất cân bằng i (%)', answer: 5, tol: 0.05 },
      { key: 'i2', label: 'b) Lãi suất mới i\' (%)', answer: 10, tol: 0.05 },
      { key: 'ms3', label: 'c) Cung tiền MS* (tại Y=2000)', answer: 380, tol: 0.5 },
    ],
    solution: [
      {
        label: 'a) Mức lãi suất cân bằng ban đầu',
        text: '\\(0{,}25 \\times 1800 - 10i = 400 \\Rightarrow 450 - 10i = 400 \\Rightarrow 10i = 50 \\Rightarrow i = 5\\%/\\text{năm}\\).',
      },
      {
        label: 'b) Khi thu nhập tăng lên Y = 2.000 tỷ USD',
        text: '\\(0{,}25 \\times 2000 - 10i\' = 400 \\Rightarrow 500 - 10i\' = 400 \\Rightarrow 10i\' = 100 \\Rightarrow i\' = 10\\%/\\text{năm}\\).',
      },
      {
        label: 'c) Để lãi suất i = 12%',
        text: '• <b>Tính tiếp từ câu b (với Y = 2.000):</b> \\(MS^* = 0{,}25(2000) - 10(12) = 500 - 120 = 380\\) tỷ USD.<br>• <i>(Nếu xét tại Y = 1.800 ban đầu thì \\(MS^* = 450 - 120 = 330\\) tỷ USD).</i>',
      },
    ],
  },
];

