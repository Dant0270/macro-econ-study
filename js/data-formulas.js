export const EXAM_STRUCTURE = {
  title: 'I. CẤU TRÚC ĐỀ THI',
  items: [
    '20 câu trắc nghiệm',
    '4 bài tập, trong đó có 2 bài mô hình và 2 bài tính toán',
    'Thời gian làm bài: 90 phút. Không sử dụng tài liệu',
  ],
};

export const FORMULA_GROUPS = [
  {
    id: 'f1',
    num: 1,
    title: 'Tính GDP',
    category: 'Đo lường sản lượng',
    formulas: [
      {
        label: 'Theo luồng sản phẩm (phương pháp chi tiêu)',
        tex: '\\(GDP = C + I + G + X - IM\\)',
        plain: 'GDP = C + I + G + X - IM',
      },
      {
        label: 'Theo luồng thu nhập',
        tex: '\\(GDP = w + r + i + \\pi + T_e + D\\)',
        plain: 'GDP = w + r + i + π + Te + D',
      },
      {
        label: 'Theo giá trị gia tăng',
        tex: '\\(GDP = \\sum VA_i\\)',
        plain: 'GDP = ∑ VAi',
      },
    ],
    variables:
      'C: tiêu dùng hộ gia đình; I: tổng đầu tư (= đầu tư ròng + khấu hao D); G: chi tiêu chính phủ; X: xuất khẩu; IM: nhập khẩu; w: tiền lương; r: tiền thuê đất; i: tiền lãi; π: lợi nhuận; Te: thuế gián thu ròng (= thuế gián thu − trợ cấp); D: khấu hao; VAi: giá trị gia tăng.',
    note: 'Lưu ý đi thi: Nếu đề cho Đầu tư ròng và Khấu hao thì Tổng đầu tư I = Đầu tư ròng + Khấu hao. Nếu đề cho cả Thuế gián thu và Trợ cấp (như Bài 5, Bài 9) thì Te = Thuế gián thu − Trợ cấp.',
  },
  {
    id: 'f2',
    num: 2,
    title: 'GDP Danh nghĩa và GDP Thực',
    category: 'Đo lường sản lượng',
    formulas: [
      {
        label: 'GDP danh nghĩa (năm t)',
        tex: '\\(GDP_n = \\sum P_t \\times Q_t\\)',
        plain: 'GDPn = ∑ Pt * Qt',
      },
      {
        label: 'GDP thực (năm t, gốc năm 0)',
        tex: '\\(GDP_r = \\sum P_0 \\times Q_t\\)',
        plain: 'GDPr = ∑ Po * Qt',
      },
    ],
    variables: 't: năm xem xét; 0 (o): năm cơ sở; P: giá hàng hóa; Q: sản lượng hàng hóa.',
    note: 'Năm cơ sở thì GDP danh nghĩa bằng đúng GDP thực (GDPn = GDPr). Để tính tăng trưởng kinh tế phải dùng GDPr, không dùng GDPn.',
  },
  {
    id: 'f3',
    num: 3,
    title: 'Các chỉ tiêu đo lường khác',
    category: 'Đo lường sản lượng',
    formulas: [
      {
        label: 'Tổng sản phẩm quốc dân (GNP)',
        tex: '\\(GNP = GDP + NFA\\)',
        plain: 'GNP = GDP + NFA',
      },
      {
        label: 'Sản phẩm quốc dân ròng (NNP)',
        tex: '\\(NNP = GNP - D\\)',
        plain: 'NNP = GNP - D',
      },
      {
        label: 'Thu nhập quốc dân (NI)',
        tex: '\\(NI = NNP - T_e = GNP - D - T_e\\)',
        plain: 'NI = NNP - Te = GNP - D - Te',
      },
      {
        label: 'Thu nhập cá nhân (PI)',
        tex: '\\(PI = NI - \\text{các khoản giữ lại ở công ty}\\ (+\\ Tr)\\)',
        plain: 'PI = NI - các khoản giữ lại ở công ty',
      },
      {
        label: 'Thu nhập cá nhân khả dụng (Yd)',
        tex: '\\(Y_d = Y - T_d + Tr\\)',
        plain: 'Yd = Y - Td + Tr',
      },
      {
        label: 'Giá trị thị trường và Giá trị sản xuất',
        tex: '\\(\\text{Giá trị thị trường} = \\text{Giá trị sản xuất} + T_e\\)',
        plain: 'Giá trị thị trường = Giá trị sản xuất + Te',
      },
    ],
    variables:
      'NFA: thu nhập nhân tố ròng từ nước ngoài; D: khấu hao; Te: thuế gián thu (ròng); Td: thuế trực thu; Tr: trợ cấp / chuyển giao thu nhập.',
    note: 'Khi đề cho NFA âm (ví dụ NFA = -40 ở Bài 7) thì cộng đại số: GNP = GDP + (-40).',
  },
  {
    id: 'f4',
    num: 4,
    title: 'Chỉ số giá điều chỉnh theo GDP (DGDP)',
    category: 'Giá cả & Lạm phát',
    formulas: [
      {
        label: 'Chỉ số điều chỉnh GDP',
        tex: '\\(D_{GDP} = \\dfrac{GDP_n}{GDP_r} \\times 100\\)',
        plain: 'D_GDP = (GDPn / GDPr) * 100',
      },
    ],
    variables: 'GDPn: GDP danh nghĩa năm t; GDPr: GDP thực tế năm t.',
    note: 'Tại năm cơ sở, DGDP luôn bằng 100. DGDP phản ánh giá của tất cả hàng hóa, dịch vụ sản xuất trong nước.',
  },
  {
    id: 'f5',
    num: 5,
    title: 'Chỉ số giá tiêu dùng (CPI)',
    category: 'Giá cả & Lạm phát',
    formulas: [
      {
        label: 'Chi phí giỏ hàng hóa năm hiện hành (t)',
        tex: '\\(\\text{Chi phí}_t = \\sum P_t \\times Q_0\\)',
        plain: 'Chi phí năm hiện hành = ∑ Pt * Qo',
      },
      {
        label: 'Chi phí giỏ hàng hóa năm cơ sở (0)',
        tex: '\\(\\text{Chi phí}_0 = \\sum P_0 \\times Q_0\\)',
        plain: 'Chi phí năm cơ sở = ∑ Po * Qo',
      },
      {
        label: 'Chỉ số giá tiêu dùng CPI',
        tex: '\\(CPI = \\dfrac{\\sum P_t \\times Q_0}{\\sum P_0 \\times Q_0} \\times 100\\)',
        plain: 'CPI = (Chi phí giỏ hàng năm t / Chi phí giỏ hàng năm cơ sở) * 100',
      },
    ],
    variables: 'Qo: giỏ hàng hóa cố định (lấy theo năm cơ sở); Po: giá năm cơ sở; Pt: giá năm hiện hành.',
    note: 'Bẫy đề thi (xem Bài 2): Đề thường cho thêm sản lượng Q của năm sau (ví dụ Q2023) để đánh lừa! Tính CPI phải giữ cố định giỏ Qo của năm gốc.',
  },
  {
    id: 'f6',
    num: 6,
    title: 'Tính tỷ lệ lạm phát',
    category: 'Giá cả & Lạm phát',
    formulas: [
      {
        label: 'Theo chỉ số điều chỉnh GDP',
        tex: '\\(\\text{Lạm phát}_t = \\dfrac{D_t - D_{t-1}}{D_{t-1}} \\times 100\\%\\)',
        plain: 'Lạm phát = (D năm t - D năm t-1) / D năm t-1 * 100%',
      },
      {
        label: 'Theo chỉ số giá tiêu dùng CPI',
        tex: '\\(\\text{Lạm phát}_t = \\dfrac{CPI_t - CPI_{t-1}}{CPI_{t-1}} \\times 100\\%\\)',
        plain: 'Lạm phát = (CPI năm t - CPI năm t-1) / CPI năm t-1 * 100%',
      },
    ],
    variables: 'D: chỉ số điều chỉnh GDP; CPI: chỉ số giá tiêu dùng.',
    note: 'Chú ý mẫu số là năm trước (t-1), không phải luôn là 100 (trừ khi năm t-1 chính là năm gốc).',
  },
  {
    id: 'f7',
    num: 7,
    title: 'Tính thất nghiệp',
    category: 'Lao động & Tăng trưởng',
    formulas: [
      {
        label: 'Tỷ lệ tham gia lực lượng lao động',
        tex: '\\(\\text{Tỷ lệ TGLĐ} = \\dfrac{\\text{Lực lượng lao động}}{\\text{Người trong độ tuổi lao động}} \\times 100\\%\\)',
        plain: 'Tỷ lệ tham gia LLLĐ = Lực lượng lao động / Người trong độ tuổi lao động',
      },
      {
        label: 'Tỷ lệ thất nghiệp',
        tex: '\\(\\text{Tỷ lệ thất nghiệp} = \\dfrac{\\text{Số người thất nghiệp}}{\\text{Lực lượng lao động}} \\times 100\\%\\)',
        plain: 'Tỷ lệ thất nghiệp = Số người thất nghiệp / Lực lượng lao động',
      },
    ],
    variables: 'Lực lượng lao động = Số người có việc làm + Số người thất nghiệp (không gồm người ngoài LLLĐ như sinh viên, nội trợ không tìm việc).',
    note: 'Mẫu số của Tỷ lệ thất nghiệp là Lực lượng lao động, KHÔNG phải toàn bộ dân số hay người trong độ tuổi lao động.',
  },
  {
    id: 'f8',
    num: 8,
    title: 'Tính tăng trưởng & Quy luật 70',
    category: 'Lao động & Tăng trưởng',
    formulas: [
      {
        label: 'Tốc độ tăng trưởng kinh tế (g)',
        tex: '\\(g = \\dfrac{GDP_t - GDP_{t-1}}{GDP_{t-1}} \\times 100\\%\\)',
        plain: 'g = (GDPt - GDPt-1) / GDPt-1 * 100%',
      },
      {
        label: 'Quy luật 70 (thời gian tăng gấp đôi)',
        tex: '\\(T_{\\text{gấp đôi}} = \\dfrac{70}{g}\\ (\\text{năm})\\)',
        plain: 'Sau 70/g năm giá trị ban đầu A sẽ tăng gấp đôi',
      },
    ],
    variables: 'GDP dùng để tính g là GDP thực (GDPr); g trong quy luật 70 lấy phần số của %/năm (ví dụ tăng 7%/năm thì 70/7 = 10 năm).',
    note: 'Luôn dùng GDP thực tế (GDPr) để tính tốc độ tăng trưởng kinh tế.',
  },
  {
    id: 'f9',
    num: 9,
    title: 'Tính tiết kiệm (Nền kinh tế đóng)',
    category: 'Tiết kiệm & Đầu tư',
    formulas: [
      {
        label: 'Tiết kiệm quốc gia (SQG)',
        tex: '\\(S_{QG} = S_{TN} + S_{CP} = Y - C - G\\)',
        plain: 'SQG = STN + SCP = Y - C - G',
      },
      {
        label: 'Tiết kiệm tư nhân (STN)',
        tex: '\\(S_{TN} = Y - T - C\\)',
        plain: 'STN = Y - T - C',
      },
      {
        label: 'Tiết kiệm chính phủ / công (SCP)',
        tex: '\\(S_{CP} = T - G\\)',
        plain: 'SCP = T - G',
      },
    ],
    variables: 'Y: GDP; T: thuế ròng; C: tiêu dùng; G: chi tiêu chính phủ. Trong kinh tế đóng: Đầu tư I = SQG.',
    note: 'Nếu ngân sách thâm hụt B (ví dụ thâm hụt 500 tỷ) thì SCP = T − G = −500 < 0. Nếu thặng dư thì SCP > 0.',
  },
  {
    id: 'f10',
    num: 10,
    title: 'Thị trường tiền tệ & Số nhân tiền',
    category: 'Tiền tệ & Tổng cầu',
    formulas: [
      {
        label: 'Tiền cơ sở (MB)',
        tex: '\\(MB = C + R\\)',
        plain: 'MB = C + R',
      },
      {
        label: 'Tỷ lệ dự trữ (rr)',
        tex: '\\(rr = \\dfrac{R}{D}\\)',
        plain: 'rr = R / D',
      },
      {
        label: 'Tỷ lệ tiền mặt so với tiền gửi (cr)',
        tex: '\\(cr = \\dfrac{C}{D}\\)',
        plain: 'cr = C / D',
      },
      {
        label: 'Tổng tiền gửi tạo ra (mô hình giản đơn cr=0)',
        tex: '\\(D = D_0 \\times \\dfrac{1}{rr}\\)',
        plain: 'D = Do * (1 / rr)',
      },
      {
        label: 'Tổng các khoản cho vay của hệ thống NHTM',
        tex: '\\(L = D_0 \\times \\dfrac{1 - rr}{rr}\\)',
        plain: 'L = Do * (1 - rr) / rr',
      },
      {
        label: 'Cung tiền (MS)',
        tex: '\\(MS = C + D = m_M \\times MB\\)',
        plain: 'MS = C + D = mM * MB',
      },
      {
        label: 'Số nhân tiền (mM)',
        tex: '\\(m_M = \\dfrac{cr + 1}{cr + rr}\\)',
        plain: 'mM = (cr + 1) / (cr + rr)',
      },
    ],
    variables: 'C: tiền mặt ngoài ngân hàng; R: tiền dự trữ của NHTM; D: tiền gửi ngân hàng; Do: lượng tiền gửi ban đầu.',
    note: 'Khi NHTW mua trái phiếu của NHTM trị giá ΔB và NHTM cho vay hết dự trữ dư thừa thì ΔMB = ΔB, suy ra MS mới = mM × (MB + ΔB), và từ MS = (cr + 1)D suy ra ngay D mới và C mới.',
  },
  {
    id: 'f11',
    num: 11,
    title: 'Tổng chi tiêu (AE) & Số nhân chi tiêu',
    category: 'Tiền tệ & Tổng cầu',
    formulas: [
      {
        label: 'Phương trình tổng chi tiêu',
        tex: '\\(AE = C + I + G + X - IM\\)',
        plain: 'AE = C + I + G + X - IM',
      },
      {
        label: 'Số nhân chi tiêu (đóng, thuế cố định)',
        tex: '\\(m = \\dfrac{1}{1 - MPC},\\quad m_t = \\dfrac{-MPC}{1 - MPC}\\)',
        plain: 'm = 1 / (1 - MPC); mt = -MPC / (1 - MPC)',
      },
      {
        label: 'Số nhân chi tiêu (đóng, thuế T = tY)',
        tex: '\\(m\' = \\dfrac{1}{1 - MPC(1 - t)}\\)',
        plain: "m' = 1 / [1 - MPC(1 - t)]",
      },
      {
        label: 'Số nhân chi tiêu (kinh tế mở)',
        tex: '\\(m\'\' = \\dfrac{1}{1 - MPC(1 - t) - MPI + MPM}\\)',
        plain: 'm" = 1 / [1 - MPC(1 - t) - MPI + MPM]',
      },
    ],
    variables: 'MPC: xu hướng tiêu dùng cận biên; t: thuế suất; MPI: xu hướng đầu tư cận biên (thường = 0 nếu I hằng số); MPM: xu hướng nhập khẩu cận biên.',
    note: 'Tại cân bằng: Y = AE. Khi chi tiêu tự định (G, I, X, C0) thay đổi ΔA thì ΔY = m × ΔA.',
  },
  {
    id: 'f12',
    num: 12,
    title: 'Tỷ giá hối đoái',
    category: 'Kinh tế mở',
    formulas: [
      {
        label: 'Tỷ giá hối đoái danh nghĩa (E)',
        tex: '\\(E\\) (theo thỏa thuận cung cầu ngoại tệ trên thị trường hối đoái)',
        plain: 'E theo thỏa thuận cung cầu ngoại tệ',
      },
      {
        label: 'Tỷ giá hối đoái thực (ξ)',
        tex: '\\(\\xi = E \\times \\dfrac{P^*}{P}\\)',
        plain: 'ξ = E * (P* / P)',
      },
    ],
    variables: 'E: tỷ giá danh nghĩa (số nội tệ / 1 ngoại tệ hoặc ngược lại tùy quy ước); P*: mức giá nước ngoài; P: mức giá trong nước.',
    note: 'Khi E được yết theo kiểu trực tiếp (VNĐ / 1 USD), nếu E tăng (nội tệ mất giá) hoặc P*/P tăng thì hàng Việt Nam rẻ hơn tương đối, khuyến khích xuất khẩu X tăng và hạn chế nhập khẩu IM.',
  },
];

export const CORE_MODELS = [
  {
    id: 'money',
    title: '1. Thị trường tiền tệ (MS – MD)',
    axes: 'Trục tung: Lãi suất (i) · Trục hoành: Lượng tiền (M)',
    curves: 'MD dốc xuống; MS thẳng đứng',
    shifts: [
      'P tăng → MD tăng → MD dịch sang phải (i tăng)',
      'Y tăng → MD tăng → MD dịch sang phải (i tăng)',
      'Mua trái phiếu chính phủ → trả tiền cho dân → MS tăng → MS sang phải (i giảm)',
      'Bán trái phiếu chính phủ → thu tiền của dân → MS giảm → MS sang trái (i tăng)',
      'Tăng tỷ lệ dự trữ bắt buộc (rr tăng) → MS giảm → MS sang trái (i tăng)',
      'Tăng lãi suất chiết khấu (ick tăng) → MS giảm → MS sang trái (i tăng)',
    ],
  },
  {
    id: 'adas',
    title: '2. Thị trường hàng hóa (AD – AS – LRAS)',
    axes: 'Trục tung: Mức giá (P) · Trục hoành: Sản lượng (Y)',
    curves: 'AD dốc xuống; AS ngắn hạn dốc lên; LRAS dài hạn thẳng đứng tại Y*',
    shifts: [
      'AD dịch chuyển: C, I, G, X tăng → AD sang phải; IM tăng → AD sang trái (ngược chiều)',
      'AS (ngắn hạn & dài hạn) dịch chuyển cùng chiều theo các nguồn lực: L (lao động), H (vốn nhân lực), K (tư bản/vốn vật chất), N (tài nguyên), A (công nghệ)',
      'Giá nguyên liệu đầu vào tăng → chi phí sản xuất tăng → AS ngắn hạn dịch chuyển sang trái (P tăng, Y giảm — lạm phát kèm suy thoái)',
    ],
  },
  {
    id: 'loanable',
    title: '3. Thị trường vốn vay (Svốn – Dvốn)',
    axes: 'Trục tung: Lãi suất thực (i) · Trục hoành: Lượng vốn vay (Vốn)',
    curves: 'Cầu vốn (Dvốn) dốc xuống; Cung vốn (Svốn) dốc lên',
    shifts: [
      'Cầu vốn dịch chuyển bởi: Đầu tư của doanh nghiệp (niềm tin kinh doanh, ưu đãi thuế đầu tư, nhu cầu hàng tồn kho → Dvốn sang phải)',
      'Cung vốn dịch chuyển bởi: Tiết kiệm quốc gia SQG = STN + SCP = Y − C − G (dân cư tiết kiệm nhiều hơn hoặc ngân sách thặng dư → Svốn sang phải; thâm hụt ngân sách tăng → Svốn sang trái)',
    ],
  },
  {
    id: 'keynes',
    title: '4. Mô hình giao điểm Keynes (Chi tiêu – Thu nhập)',
    axes: 'Trục tung: Tổng chi tiêu (AE) · Trục hoành: Thu nhập / Sản lượng (Y)',
    curves: 'Đường 45° (Y = AE) và duy nhất đường AE = C + I + G + X − IM dốc lên',
    shifts: [
      'AE dốc lên thể hiện quan hệ cùng chiều giữa chi tiêu và thu nhập',
      'Khi chi tiêu tự định (C0, I, G, X) tăng → đường AE dịch lên trên (tăng thì lên trên, giảm thì xuống dưới) → Yo tăng theo bội số m',
    ],
  },
];

