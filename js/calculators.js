export const CALCULATORS = [
  {
    id: 'calc-gdp-accounts',
    title: '1. GDP (Thu nhập/Chi tiêu) & GNP, NNP, NI',
    desc: 'Tính nhanh GDP theo 2 phương pháp và suy ra GNP, NNP, NI (giống Bài 5, 7, 9).',
    fields: [
      { id: 'w', label: 'Tiền lương (w)', val: 520 },
      { id: 'r', label: 'Tiền thuê đất (r)', val: 130 },
      { id: 'i', label: 'Tiền lãi (i)', val: 110 },
      { id: 'pi', label: 'Lợi nhuận (π)', val: 200 },
      { id: 'te_gross', label: 'Thuế gián thu', val: 100 },
      { id: 'sub', label: 'Trợ cấp (nhập 0 nếu không có)', val: 70 },
      { id: 'ir', label: 'Đầu tư ròng (hoặc nhập 0 nếu đã nhập Tổng I)', val: 170 },
      { id: 'd', label: 'Khấu hao (D)', val: 240 },
      { id: 'g', label: 'Chi tiêu chính phủ (G)', val: 260 },
      { id: 'x', label: 'Xuất khẩu (X)', val: 190 },
      { id: 'im', label: 'Nhập khẩu (IM)', val: 160 },
      { id: 'nfa', label: 'Thu nhập nhân tố ròng (NFA)', val: 60 },
    ],
    compute(v) {
      const te = v.te_gross - v.sub;
      const gdp = v.w + v.r + v.i + v.pi + te + v.d;
      const I = v.ir + v.d;
      const C = gdp - I - v.g - (v.x - v.im);
      const gnp = gdp + v.nfa;
      const nnp = gnp - v.d;
      const ni = nnp - te;
      return {
        kpis: [
          { label: 'GDP (Giá thị trường)', val: gdp.toFixed(2) },
          { label: 'Tiêu dùng C (suy ra)', val: C.toFixed(2) },
          { label: 'GNP', val: gnp.toFixed(2) },
          { label: 'NNP', val: nnp.toFixed(2) },
          { label: 'NI', val: ni.toFixed(2) },
        ],
        steps: `Thuế gián thu ròng Te = ${v.te_gross} − ${v.sub} = ${te}.<br>
          GDP = ${v.w} + ${v.r} + ${v.i} + ${v.pi} + ${te} + ${v.d} = <b>${gdp}</b>.<br>
          Tổng đầu tư I = ${v.ir} + ${v.d} = ${I} ⇒ C = GDP − I − G − (X − IM) = <b>${C}</b>.<br>
          GNP = GDP + NFA = <b>${gnp}</b>; NNP = GNP − D = <b>${nnp}</b>; NI = NNP − Te = <b>${ni}</b>.`,
      };
    },
  },
  {
    id: 'calc-deflator-cpi',
    title: '2. GDPn, GDPr, DGDP & Lạm phát (2 mặt hàng)',
    desc: 'Tính GDP danh nghĩa, GDP thực, chỉ số điều chỉnh GDP và CPI cho giỏ 2 hàng hóa (giống Bài 1, 2).',
    fields: [
      { id: 'p1_0', label: 'Giá SP1 năm gốc (P₀)', val: 50 },
      { id: 'q1_0', label: 'Lượng SP1 năm gốc (Q₀)', val: 20 },
      { id: 'p2_0', label: 'Giá SP2 năm gốc (P₀)', val: 8 },
      { id: 'q2_0', label: 'Lượng SP2 năm gốc (Q₀)', val: 200 },
      { id: 'p1_t', label: 'Giá SP1 năm t (Pₜ)', val: 55 },
      { id: 'q1_t', label: 'Lượng SP1 năm t (Qₜ)', val: 22 },
      { id: 'p2_t', label: 'Giá SP2 năm t (Pₜ)', val: 9 },
      { id: 'q2_t', label: 'Lượng SP2 năm t (Qₜ)', val: 210 },
    ],
    compute(v) {
      const gdp0 = v.p1_0 * v.q1_0 + v.p2_0 * v.q2_0;
      const gdpn = v.p1_t * v.q1_t + v.p2_t * v.q2_t;
      const gdpr = v.p1_0 * v.q1_t + v.p2_0 * v.q2_t;
      const dgdp = gdpr ? (gdpn / gdpr) * 100 : 0;
      const growth = gdp0 ? ((gdpr - gdp0) / gdp0) * 100 : 0;
      const cpi = gdp0 ? ((v.p1_t * v.q1_0 + v.p2_t * v.q2_0) / gdp0) * 100 : 0;
      const infCpi = cpi - 100;
      return {
        kpis: [
          { label: 'GDPn (năm t)', val: gdpn.toFixed(2) },
          { label: 'GDPr (năm t)', val: gdpr.toFixed(2) },
          { label: 'D_GDP (năm t)', val: dgdp.toFixed(2) },
          { label: 'Tăng trưởng vs gốc', val: growth.toFixed(2) + '%' },
          { label: 'CPI (giỏ Q₀)', val: cpi.toFixed(3) },
        ],
        steps: `GDP₀ (năm gốc) = ${gdp0}.<br>
          GDPn(t) = ${v.p1_t}×${v.q1_t} + ${v.p2_t}×${v.q2_t} = <b>${gdpn}</b>.<br>
          GDPr(t) = ${v.p1_0}×${v.q1_t} + ${v.p2_0}×${v.q2_t} = <b>${gdpr}</b> ⇒ D_GDP = <b>${dgdp.toFixed(2)}</b>.<br>
          CPI(t) theo giỏ cố định Q₀ = (${v.p1_t}×${v.q1_0} + ${v.p2_t}×${v.q2_0}) / ${gdp0} × 100 = <b>${cpi.toFixed(3)}</b> (Lạm phát CPI so năm gốc: ${infCpi.toFixed(3)}%).`,
      };
    },
  },
  {
    id: 'calc-saving',
    title: '3. Tiết kiệm công, Tiết kiệm tư nhân & Đầu tư',
    desc: 'Tính STN, SCP, SQG và tác động khi cắt giảm thuế (giống Bài 3, 4).',
    fields: [
      { id: 'y', label: 'GDP (Y)', val: 12000 },
      { id: 'c', label: 'Tiêu dùng ban đầu (C)', val: 7000 },
      { id: 'g', label: 'Chi tiêu chính phủ (G)', val: 2500 },
      { id: 'scp', label: 'Tiết kiệm công SCP (âm nếu thâm hụt)', val: -500 },
      { id: 'taxCut', label: 'Mức cắt giảm thuế (ΔT giảm)', val: 300 },
      { id: 'saveFrac', label: 'Tỷ lệ dân tiết kiệm phần giảm thuế (0–1)', val: 0.25 },
    ],
    compute(v) {
      const T = v.g + v.scp;
      const stn = v.y - T - v.c;
      const sqg = stn + v.scp;
      const T2 = T - v.taxCut;
      const dC = v.taxCut * (1 - v.saveFrac);
      const C2 = v.c + dC;
      const scp2 = T2 - v.g;
      const stn2 = v.y - T2 - C2;
      const sqg2 = stn2 + scp2;
      return {
        kpis: [
          { label: 'Thuế T ban đầu', val: T.toFixed(1) },
          { label: 'STN ban đầu', val: stn.toFixed(1) },
          { label: 'SQG = I ban đầu', val: sqg.toFixed(1) },
          { label: 'SCP mới', val: scp2.toFixed(1) },
          { label: 'SQG = I mới', val: sqg2.toFixed(1) },
        ],
        steps: `Ban đầu: T = G + SCP = ${T}; STN = Y − T − C = ${stn}; SQG = I = ${sqg}.<br>
          Sau cắt giảm thuế ${v.taxCut}: T' = ${T2}; dân tiết kiệm thêm ${(v.taxCut * v.saveFrac).toFixed(2)} và chi tiêu thêm ${dC.toFixed(2)}.<br>
          SCP' = <b>${scp2}</b>; STN' = <b>${stn2}</b>; SQG' = I' = <b>${sqg2}</b> (giảm ${(sqg - sqg2).toFixed(2)}).`,
      };
    },
  },
  {
    id: 'calc-ae',
    title: '4. Tổng chi tiêu AE & Số nhân chi tiêu',
    desc: 'Tính phương trình AE, số nhân kinh tế đóng/mở và sản lượng cân bằng (giống Bài 6, 8, 10).',
    fields: [
      { id: 'c0', label: 'Tiêu dùng tự định (C₀)', val: 300 },
      { id: 'mpc', label: 'MPC', val: 0.75 },
      { id: 't', label: 'Thuế suất (t)', val: 0.2 },
      { id: 'i0', label: 'Đầu tư (I)', val: 400 },
      { id: 'mpi', label: 'MPI (thường = 0)', val: 0 },
      { id: 'g', label: 'Chi tiêu chính phủ (G)', val: 500 },
      { id: 'x', label: 'Xuất khẩu (X)', val: 150 },
      { id: 'mpm', label: 'MPM (nhập khẩu cận biên)', val: 0.1 },
    ],
    compute(v) {
      const A = v.c0 + v.i0 + v.g + v.x;
      const slope = v.mpc * (1 - v.t) + v.mpi - v.mpm;
      const mult = 1 / (1 - slope);
      const yEq = A * mult;
      return {
        kpis: [
          { label: 'Chi tiêu tự định Ā', val: A.toFixed(2) },
          { label: 'Hệ số góc AE', val: slope.toFixed(4) },
          { label: 'Số nhân m', val: mult.toFixed(4) },
          { label: 'Sản lượng cân bằng Y*', val: yEq.toFixed(2) },
        ],
        steps: `AE = ${A} + ${slope.toFixed(4)}Y.<br>
          Số nhân chi tiêu m = 1 / (1 − ${slope.toFixed(4)}) = <b>${mult.toFixed(4)}</b>.<br>
          Sản lượng cân bằng Y* = ${A} × ${mult.toFixed(4)} = <b>${yEq.toFixed(2)}</b>.`,
      };
    },
  },
  {
    id: 'calc-money-mult',
    title: '5. Số nhân tiền, Cung tiền & Thị trường mở (OMO)',
    desc: 'Tính rr, mM, MB, MS ban đầu và trạng thái mới sau khi NHTW mua trái phiếu (giống Bài 11, 12).',
    fields: [
      { id: 'r', label: 'Dự trữ của NHTM (R)', val: 700 },
      { id: 'd', label: 'Tiền gửi ban đầu (D)', val: 7000 },
      { id: 'cr', label: 'Tỷ lệ tiền mặt / tiền gửi (cr)', val: 3 },
      { id: 'omo', label: 'NHNN mua trái phiếu (ΔMB)', val: 6300 },
    ],
    compute(v) {
      const rr = v.r / v.d;
      const mm = (v.cr + 1) / (v.cr + rr);
      const c = v.cr * v.d;
      const mb = c + v.r;
      const ms = c + v.d;
      const mb2 = mb + v.omo;
      const ms2 = mm * mb2;
      const d2 = ms2 / (v.cr + 1);
      const c2 = v.cr * d2;
      return {
        kpis: [
          { label: 'Tỷ lệ dự trữ (rr)', val: (rr * 100).toFixed(1) + '%' },
          { label: 'Số nhân tiền (mM)', val: mm.toFixed(4) },
          { label: 'MS ban đầu', val: ms.toFixed(2) },
          { label: 'MS mới', val: ms2.toFixed(2) },
          { label: 'D mới / C mới', val: `${d2.toFixed(1)} / ${c2.toFixed(1)}` },
        ],
        steps: `rr = ${v.r}/${v.d} = ${rr.toFixed(4)}; mM = (${v.cr} + 1)/(${v.cr} + ${rr.toFixed(4)}) = <b>${mm.toFixed(4)}</b>.<br>
          Ban đầu: C = ${c}, MB = ${mb}, MS = <b>${ms}</b>.<br>
          Sau OMO (+${v.omo}): MB' = ${mb2} ⇒ MS' = mM × MB' = <b>${ms2.toFixed(2)}</b>; D' = <b>${d2.toFixed(2)}</b>; C' = <b>${c2.toFixed(2)}</b>.`,
      };
    },
  },
  {
    id: 'calc-md-ms',
    title: '6. Lãi suất cân bằng trên Thị trường tiền tệ (MD–MS)',
    desc: 'Giải phương trình MD = kY − hi = MS và tìm MS mục tiêu theo lãi suất (giống Bài 13, 14).',
    fields: [
      { id: 'k', label: 'Hệ số k', val: 0.25 },
      { id: 'y', label: 'Thu nhập Y', val: 2000 },
      { id: 'h', label: 'Hệ số nhạy lãi suất h', val: 20 },
      { id: 'ms', label: 'Cung tiền thực tế MS', val: 400 },
      { id: 'iTarget', label: 'Lãi suất mục tiêu i* (%)', val: 10 },
    ],
    compute(v) {
      const iEq = (v.k * v.y - v.ms) / v.h;
      const msTarget = v.k * v.y - v.h * v.iTarget;
      return {
        kpis: [
          { label: 'Lãi suất cân bằng i', val: iEq.toFixed(2) + '%/năm' },
          { label: 'MS cần để đạt i*', val: msTarget.toFixed(2) },
        ],
        steps: `Cân bằng MD = MS: ${v.k}×${v.y} − ${v.h}i = ${v.ms} ⇒ i = <b>${iEq.toFixed(2)}%/năm</b>.<br>
          Để duy trì lãi suất i* = ${v.iTarget}%: MS* = ${v.k}×${v.y} − ${v.h}×${v.iTarget} = <b>${msTarget.toFixed(2)}</b>.`,
      };
    },
  },
];

