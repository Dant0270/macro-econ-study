import { EXAM_STRUCTURE, FORMULA_GROUPS, CORE_MODELS } from './data-formulas.js';
import { CALC_EXERCISES } from './data-calc-exercises.js';
import { MODEL_EXERCISES } from './data-model-exercises.js';
import { MCQ_BANK } from './data-quiz.js';
import { renderMacroGraph } from './graph-engine.js';
import { CALCULATORS } from './calculators.js';

const STORAGE_KEY = 'macro_econ_uet_v1';

const QUIZ_CHAPTERS = {
  1: 'Khái quát về kinh tế vĩ mô',
  2: 'Đo lường các biến số vĩ mô',
  3: 'Tăng trưởng kinh tế',
  4: 'Tiết kiệm và đầu tư',
  5: 'Hệ thống tiền tệ',
  6: 'Kinh tế vĩ mô trong nền kinh tế mở',
  7: 'Mô hình giao điểm Keynes',
  8: 'Mô hình Tổng cầu và Tổng cung',
  9: 'Phối hợp chính sách tài khóa và chính sách tiền tệ',
};

const defaultState = {
  tab: 'overview',
  theme: 'light',
  flashcardMode: false,
  learnedFormulas: [],
  solvedCalcs: [],
  reviewedModels: [],
  calcFilter: 'Tất cả',
  modelFilter: 'Tất cả',
  quizPracticeIndex: 0,
  quizPracticeChapter: 'Tất cả',
  quizPracticeAnswers: {},
  activeCalcTool: CALCULATORS[0].id,
  labModel: 'money',
  labState: {
    money: { msShift: 0, mdShift: 0 },
    adas: { adShift: 0, asShift: 0, lrasShift: 0 },
    loanable: { dShift: 0, sShift: 0 },
    keynes: { dA: 0, mpc: 0.75, t: 0.2, mpm: 0.1 },
  },
  modelStage: {},
  bestExamScore: null,
};

let state = loadState();

// Active Mock Exam state (session-only to preserve strict closed-book timing)
let exam = {
  active: false,
  submitted: false,
  secondsLeft: 90 * 60,
  timerId: null,
  mcqs: [],
  mcqAnswers: {},
  modelExs: [],
  modelNotes: {},
  calcExs: [],
  calcAnswers: {},
  modelSelfScores: {},
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(defaultState);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(defaultState),
      ...parsed,
      labState: { ...structuredClone(defaultState.labState), ...(parsed.labState || {}) },
    };
  } catch {
    return structuredClone(defaultState);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
  updateSidebarProgress();
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  const btn = document.getElementById('themeToggle');
  if (btn) btn.textContent = state.theme === 'dark' ? '☀️ Giao diện sáng' : '🌙 Giao diện tối';
}

function updateSidebarProgress() {
  const fDone = state.learnedFormulas.length;
  const cDone = state.solvedCalcs.length;
  const mDone = state.reviewedModels.length;
  const total = FORMULA_GROUPS.length + CALC_EXERCISES.length + MODEL_EXERCISES.length;
  const done = fDone + cDone + mDone;
  const pct = total ? Math.round((done / total) * 100) : 0;

  const pillF = document.getElementById('pillFormulas');
  const pillC = document.getElementById('pillCalc');
  const pillM = document.getElementById('pillModel');
  const pillQuiz = document.getElementById('pillQuiz');
  const bar = document.getElementById('overallBar');
  const pctEl = document.getElementById('overallPct');

  if (pillF) pillF.textContent = `${fDone}/${FORMULA_GROUPS.length}`;
  if (pillC) pillC.textContent = `${cDone}/${CALC_EXERCISES.length}`;
  if (pillM) pillM.textContent = `${mDone}/${MODEL_EXERCISES.length}`;
  if (pillQuiz) pillQuiz.textContent = `${MCQ_BANK.length} câu`;
  if (bar) bar.style.width = `${pct}%`;
  if (pctEl) pctEl.textContent = `${pct}%`;
}

function typesetMath(container) {
  if (window.renderMathInElement && container) {
    try {
      window.renderMathInElement(container, {
        delimiters: [
          { left: '\\(', right: '\\)', display: false },
          { left: '\\[', right: '\\]', display: true },
        ],
        throwOnError: false,
      });
    } catch {
      // ignore render issues
    }
  }
}

function switchTab(tabId) {
  state.tab = tabId;
  saveState();
  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === tabId);
  });
  document.getElementById('sidebar')?.classList.remove('open');
  document.getElementById('searchResultsBanner')?.classList.add('hidden');
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function isClosedBookLocked() {
  return exam.active && !exam.submitted && state.tab !== 'mock-exam' && state.tab !== 'overview';
}

function render() {
  const root = document.getElementById('mainContent');
  if (!root) return;

  if (isClosedBookLocked()) {
    root.innerHTML = `
      <div class="card" style="max-width:640px;margin:40px auto;text-align:center;padding:34px 26px;">
        <div style="font-size:2.4rem;margin-bottom:8px;">🔒</div>
        <h2 style="margin:0 0 8px;">Chế độ phòng thi: Không sử dụng tài liệu</h2>
        <p style="color:var(--text-muted);margin:0 0 18px;">
          Bạn đang làm đề thi thử 90 phút theo đúng quy định <strong>"Không sử dụng tài liệu"</strong>.
          Sổ tay công thức, máy tính nhanh và lời giải bài tập tạm khóa cho đến khi bạn nộp bài hoặc kết thúc phiên thi.
        </p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <button class="btn-primary" id="returnExamBtn">⏱️ Quay lại phòng thi (${formatTime(exam.secondsLeft)})</button>
        </div>
      </div>
    `;
    document.getElementById('returnExamBtn')?.addEventListener('click', () => switchTab('mock-exam'));
    return;
  }

  switch (state.tab) {
    case 'overview':
      renderOverview(root);
      break;
    case 'formulas':
      renderFormulas(root);
      break;
    case 'calc-exercises':
      renderCalcExercises(root);
      break;
    case 'calculators':
      renderCalculators(root);
      break;
    case 'models-lab':
      renderModelsLab(root);
      break;
    case 'model-exercises':
      renderModelExercises(root);
      break;
    case 'quiz-practice':
      renderQuizPractice(root);
      break;
    case 'mock-exam':
      renderMockExam(root);
      break;
    default:
      renderOverview(root);
  }
  typesetMath(root);
}

/* ==================== 1. OVERVIEW ==================== */
function renderOverview(root) {
  const fDone = state.learnedFormulas.length;
  const cDone = state.solvedCalcs.length;
  const mDone = state.reviewedModels.length;

  root.innerHTML = `
    <div class="hero-banner">
      <div>
        <span class="tag" style="background:rgba(255,255,255,0.2);color:#fff;margin-bottom:10px;">UET · ÔN TẬP KẾT THÚC HỌC PHẦN</span>
        <h1>Kinh tế Vĩ mô — Hệ thống Ôn thi Toàn diện</h1>
        <p>Bám sát 100% tài liệu ôn tập: hệ thống công thức đóng mở ngoặc chuẩn, 14 bài tập tính toán tự chấm, 4 mô hình tương tác, 16 bài tập phân tích đồ thị từng bước và đề thi thử đúng cấu trúc 90 phút.</p>
        <div class="exam-badges">
          ${EXAM_STRUCTURE.items.map((item) => `<span class="exam-badge">📌 ${item}</span>`).join('')}
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;min-width:210px;">
        <button class="btn-outline" style="background:#fff;color:#1e3a8a;border:none;" data-go="mock-exam">⏱️ Vào thi thử 90 phút</button>
        <button class="btn-outline" style="background:rgba(255,255,255,0.14);color:#fff;border-color:rgba(255,255,255,0.35);" data-go="formulas">📐 Học thuộc 12 công thức</button>
      </div>
    </div>

    <div class="card" style="margin-bottom:18px;">
      <h2 style="margin:0 0 10px;font-size:1.12rem;">${EXAM_STRUCTURE.title}</h2>
      <div class="grid-3">
        <div style="background:var(--surface-alt);padding:14px;border-radius:10px;border-left:4px solid var(--primary);">
          <div style="font-size:0.8rem;color:var(--text-muted);font-weight:700;">PHẦN I · TRẮC NGHIỆM</div>
          <div style="font-size:1.25rem;font-weight:800;margin:4px 0;">20 câu trắc nghiệm</div>
          <div style="font-size:0.85rem;color:var(--text-muted);">Bao phủ lý thuyết GDP, CPI, lạm phát, thất nghiệp, số nhân tiền, số nhân chi tiêu và dịch chuyển 4 mô hình.</div>
        </div>
        <div style="background:var(--surface-alt);padding:14px;border-radius:10px;border-left:4px solid var(--emerald);">
          <div style="font-size:0.8rem;color:var(--text-muted);font-weight:700;">PHẦN II · TỰ LUẬN (4 BÀI TẬP)</div>
          <div style="font-size:1.25rem;font-weight:800;margin:4px 0;">2 bài mô hình + 2 bài tính toán</div>
          <div style="font-size:0.85rem;color:var(--text-muted);">2 bài vẽ &amp; phân tích mô hình (AD–AS, Tiền tệ, Vốn vay) và 2 bài tính toán số liệu kinh tế.</div>
        </div>
        <div style="background:var(--surface-alt);padding:14px;border-radius:10px;border-left:4px solid var(--rose);">
          <div style="font-size:0.8rem;color:var(--text-muted);font-weight:700;">QUY ĐỊNH PHÒNG THI</div>
          <div style="font-size:1.25rem;font-weight:800;margin:4px 0;">90 phút · Không tài liệu</div>
          <div style="font-size:0.85rem;color:var(--text-muted);">Phòng thi thử sẽ khóa toàn bộ công thức &amp; lời giải trong suốt 90 phút để rèn phản xạ thi thật.</div>
        </div>
      </div>
    </div>

    <div class="grid-4" style="margin-bottom:20px;">
      <div class="stat-card" data-go="formulas">
        <div class="stat-label">NHÓM CÔNG THỨC</div>
        <div class="stat-val" style="color:var(--primary);">${fDone}/${FORMULA_GROUPS.length}</div>
        <div class="stat-sub">Đã thuộc (có chế độ che đáp án)</div>
      </div>
      <div class="stat-card" data-go="calc-exercises">
        <div class="stat-label">BÀI TẬP TÍNH TOÁN</div>
        <div class="stat-val" style="color:var(--emerald);">${cDone}/${CALC_EXERCISES.length}</div>
        <div class="stat-sub">Tự nhập đáp án &amp; xem từng bước</div>
      </div>
      <div class="stat-card" data-go="model-exercises">
        <div class="stat-label">BÀI TẬP MÔ HÌNH</div>
        <div class="stat-val" style="color:var(--violet);">${mDone}/${MODEL_EXERCISES.length}</div>
        <div class="stat-sub">Đồ thị SVG động + rubric chuẩn</div>
      </div>
      <div class="stat-card" data-go="mock-exam">
        <div class="stat-label">ĐIỂM THI THỬ CAO NHẤT</div>
        <div class="stat-val" style="color:var(--amber);">${state.bestExamScore !== null ? state.bestExamScore + '/10' : '—'}</div>
        <div class="stat-sub">20 câu TN + 2 mô hình + 2 tính toán</div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <h3 style="margin:0 0 10px;">🧭 Chiến lược ôn tập 3 bước cho kỳ thi không tài liệu</h3>
        <ol style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:8px;font-size:0.92rem;">
          <li><strong>Nắm chắc 12 nhóm công thức:</strong> Bật chế độ <em>"Che công thức để tự nhớ"</em>. Đặc biệt chú ý 3 bẫy hay ra thi: giỏ hàng cố định <code>Qo</code> khi tính CPI, thuế gián thu ròng <code>Te = Thuế gián thu − Trợ cấp</code>, và tổng đầu tư <code>I = Đầu tư ròng + Khấu hao</code>.</li>
          <li><strong>Luyện nhuần nhuyễn 14 bài tính toán &amp; 16 bài mô hình:</strong> Tự giải và nhập kết quả ở mục <em>14 Bài tập Tính toán</em>, sau đó dùng đồ thị bước 0 → bước 1 → bước 2 ở mục <em>16 Bài tập Mô hình</em> để nắm quy tắc vẽ hình.</li>
          <li><strong>Bấm giờ thi thử 90 phút:</strong> Làm trọn vẹn 1 đề gồm 20 câu trắc nghiệm + 2 bài mô hình + 2 bài tính toán trong điều kiện khóa tài liệu.</li>
        </ol>
      </div>
      <div class="card">
        <h3 style="margin:0 0 10px;">📈 Tóm tắt nhanh 4 Mô hình trọng tâm (Mục III)</h3>
        <div style="display:flex;flex-direction:column;gap:8px;font-size:0.88rem;">
          ${CORE_MODELS.map(
            (m) => `
            <div style="padding:10px 12px;background:var(--surface-alt);border-radius:8px;display:flex;justify-content:space-between;align-items:center;gap:10px;">
              <div>
                <strong>${m.title}</strong>
                <div style="color:var(--text-muted);font-size:0.8rem;">${m.axes}</div>
              </div>
              <button class="btn-outline btn-sm" data-lab="${m.id}">Thử đồ thị</button>
            </div>`
          ).join('')}
        </div>
      </div>
    </div>
  `;

  root.querySelectorAll('[data-go]').forEach((el) => {
    el.addEventListener('click', () => switchTab(el.dataset.go));
  });
  root.querySelectorAll('[data-lab]').forEach((el) => {
    el.addEventListener('click', () => {
      state.labModel = el.dataset.lab;
      switchTab('models-lab');
    });
  });
}

/* ==================== 2. FORMULAS ==================== */
function renderFormulas(root) {
  root.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">II. 12 Nhóm Công thức Kinh tế Vĩ mô</h1>
        <p class="page-desc">Đầy đủ 12 mục công thức kèm giải thích biến số và lưu ý bẫy đề thi. Bật chế độ học thuộc để tự kiểm tra cho kỳ thi không tài liệu.</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn-outline ${state.flashcardMode ? 'active' : ''}" id="toggleMaskBtn">
          ${state.flashcardMode ? '👁️ Hiện tất cả công thức' : '🧠 Che vế phải để tự nhớ'}
        </button>
      </div>
    </div>

    <div id="formulaList">
      ${FORMULA_GROUPS.map((g) => {
        const learned = state.learnedFormulas.includes(g.id);
        return `
          <div class="formula-card ${learned ? 'learned' : ''}" id="${g.id}">
            <div class="formula-head">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="tag tag-blue">Mục ${g.num}</span>
                <span class="tag tag-violet">${g.category}</span>
                <h3 class="formula-title">${g.title}</h3>
              </div>
              <button class="btn-sm ${learned ? 'btn-success' : 'btn-outline'}" data-learn="${g.id}">
                ${learned ? '✓ Đã thuộc' : 'Đánh dấu đã thuộc'}
              </button>
            </div>
            ${g.formulas
              .map(
                (f) => `
              <div class="formula-item">
                <div class="formula-lhs">${f.label}</div>
                <div class="formula-rhs ${state.flashcardMode ? 'masked' : ''}" title="${state.flashcardMode ? 'Bấm để lật xem công thức' : ''}">${f.tex}</div>
              </div>
            `
              )
              .join('')}
            <div style="font-size:0.84rem;color:var(--text-muted);margin-top:6px;">
              <strong>Biến số:</strong> ${g.variables}
            </div>
            <div class="formula-note">💡 <strong>Lưu ý đi thi:</strong> ${g.note}</div>
          </div>
        `;
      }).join('')}
    </div>
  `;

  document.getElementById('toggleMaskBtn')?.addEventListener('click', () => {
    state.flashcardMode = !state.flashcardMode;
    saveState();
    renderFormulas(root);
    typesetMath(root);
  });

  root.querySelectorAll('.formula-rhs.masked').forEach((el) => {
    el.addEventListener('click', () => el.classList.toggle('masked'));
  });

  root.querySelectorAll('[data-learn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.learn;
      if (state.learnedFormulas.includes(id)) {
        state.learnedFormulas = state.learnedFormulas.filter((x) => x !== id);
      } else {
        state.learnedFormulas = [...state.learnedFormulas, id];
      }
      saveState();
      renderFormulas(root);
      typesetMath(root);
    });
  });
}

/* ==================== 3. CALCULATION EXERCISES (14) ==================== */
function renderCalcExercises(root) {
  const topics = ['Tất cả', ...new Set(CALC_EXERCISES.map((e) => e.topic))];
  const list =
    state.calcFilter === 'Tất cả'
      ? CALC_EXERCISES
      : CALC_EXERCISES.filter((e) => e.topic === state.calcFilter);

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">14 Bài tập Tính toán (Có chấm đáp án)</h1>
        <p class="page-desc">Tất cả 14 bài tập từ tài liệu ôn tập. Tự tính ra nháp, nhập đáp án để kiểm tra rồi đối chiếu lời giải từng bước.</p>
      </div>
    </div>

    <div class="filter-bar">
      ${topics
        .map(
          (t) => `<button class="btn-outline btn-sm ${state.calcFilter === t ? 'active' : ''}" data-cfilter="${t}">${t}</button>`
        )
        .join('')}
    </div>

    ${list.map((ex) => renderCalcCardHtml(ex)).join('')}
  `;

  root.querySelectorAll('[data-cfilter]').forEach((b) => {
    b.addEventListener('click', () => {
      state.calcFilter = b.dataset.cfilter;
      saveState();
      renderCalcExercises(root);
      typesetMath(root);
    });
  });

  wireCalcCardEvents(root, list);
}

function renderCalcCardHtml(ex, prefix = 'study') {
  const isSolved = state.solvedCalcs.includes(ex.id);
  return `
    <div class="exercise-card ${isSolved ? 'solved' : ''}" id="${prefix}-${ex.id}">
      <div class="ex-header">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="tag tag-green">Bài ${ex.num}</span>
          <span class="tag tag-blue">${ex.topic}</span>
          <h3 class="ex-title">${ex.title}</h3>
        </div>
        <button class="btn-sm ${isSolved ? 'btn-success' : 'btn-outline'}" data-mark-calc="${ex.id}">
          ${isSolved ? '✓ Đã hoàn thành' : 'Đánh dấu đã làm'}
        </button>
      </div>

      <div class="ex-prompt">${ex.prompt}</div>

      ${
        ex.table
          ? `<div style="overflow-x:auto;"><table class="econ-table">
              <thead><tr>${ex.table.headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
              <tbody>${ex.table.rows
                .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`)
                .join('')}</tbody>
            </table></div>`
          : ''
      }

      <div style="margin:8px 0 10px;">
        ${ex.questions.map((q) => `<div style="margin-bottom:4px;">${q}</div>`).join('')}
      </div>

      <div class="check-grid">
        ${ex.checks
          .map(
            (ch) => `
          <div class="check-field">
            <label>${ch.label}</label>
            <div class="check-input-row">
              <input type="text" inputmode="decimal" placeholder="Nhập số..." data-check-ex="${ex.id}" data-check-key="${ch.key}" />
            </div>
          </div>
        `
          )
          .join('')}
      </div>

      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
        <button class="btn-primary btn-sm" data-grade-calc="${ex.id}">✓ Kiểm tra đáp án</button>
        <button class="btn-outline btn-sm" data-toggle-sol="${ex.id}">📖 Xem lời giải chi tiết</button>
        <span data-feedback="${ex.id}" style="font-size:0.85rem;font-weight:600;"></span>
      </div>

      <div class="solution-box hidden" id="sol-${prefix}-${ex.id}">
        ${ex.solution
          .map(
            (s) => `
          <div class="solution-step">
            <div class="step-label">${s.label}</div>
            <div>${s.text}</div>
          </div>
        `
          )
          .join('')}
      </div>
    </div>
  `;
}

function wireCalcCardEvents(root, list, prefix = 'study') {
  root.querySelectorAll('[data-toggle-sol]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const box = document.getElementById(`sol-${prefix}-${btn.dataset.toggleSol}`);
      if (box) {
        box.classList.toggle('hidden');
        btn.textContent = box.classList.contains('hidden') ? '📖 Xem lời giải chi tiết' : '🙈 Ẩn lời giải';
        typesetMath(box);
      }
    });
  });

  root.querySelectorAll('[data-grade-calc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.gradeCalc;
      const ex = list.find((x) => x.id === id);
      if (!ex) return;
      let okCount = 0;
      ex.checks.forEach((ch) => {
        const inp = root.querySelector(`input[data-check-ex="${id}"][data-check-key="${ch.key}"]`);
        if (!inp) return;
        const val = parseFloat(inp.value.replace(',', '.').trim());
        inp.classList.remove('correct', 'wrong');
        if (!Number.isNaN(val) && Math.abs(val - ch.answer) <= ch.tol) {
          inp.classList.add('correct');
          okCount++;
        } else {
          inp.classList.add('wrong');
        }
      });
      const fb = root.querySelector(`[data-feedback="${id}"]`);
      if (fb) {
        if (okCount === ex.checks.length) {
          fb.style.color = 'var(--emerald)';
          fb.textContent = `Chính xác ${okCount}/${ex.checks.length} ý!`;
          if (!state.solvedCalcs.includes(id)) {
            state.solvedCalcs = [...state.solvedCalcs, id];
            saveState();
            const markBtn = root.querySelector(`[data-mark-calc="${id}"]`);
            if (markBtn) {
              markBtn.className = 'btn-sm btn-success';
              markBtn.textContent = '✓ Đã hoàn thành';
            }
            document.getElementById(`${prefix}-${id}`)?.classList.add('solved');
          }
        } else {
          fb.style.color = 'var(--rose)';
          fb.textContent = `Đúng ${okCount}/${ex.checks.length} ý — kiểm tra lại ô viền đỏ hoặc xem lời giải.`;
        }
      }
    });
  });

  root.querySelectorAll('[data-mark-calc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.markCalc;
      if (state.solvedCalcs.includes(id)) {
        state.solvedCalcs = state.solvedCalcs.filter((x) => x !== id);
      } else {
        state.solvedCalcs = [...state.solvedCalcs, id];
      }
      saveState();
      renderCalcExercises(root);
      typesetMath(root);
    });
  });
}

/* ==================== 4. QUICK CALCULATORS ==================== */
function renderCalculators(root) {
  const active = CALCULATORS.find((c) => c.id === state.activeCalcTool) || CALCULATORS[0];

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">⚡ Máy tính Công thức Nhanh</h1>
        <p class="page-desc">Thử thay đổi số liệu đề bài để kiểm tra lại phép tính GDP, CPI, Tiết kiệm, Số nhân AE, Số nhân tiền và Lãi suất cân bằng.</p>
      </div>
    </div>

    <div class="calc-layout">
      <div class="card">
        <div style="font-weight:700;margin-bottom:10px;">Chọn công cụ tính</div>
        <div class="calc-list">
          ${CALCULATORS.map(
            (c) => `
            <button class="nav-item ${c.id === active.id ? 'active' : ''}" data-pick-calc="${c.id}">
              <span>${c.title}</span>
            </button>
          `
          ).join('')}
        </div>
      </div>

      <div class="card">
        <h2 style="margin:0 0 4px;font-size:1.18rem;">${active.title}</h2>
        <p style="margin:0 0 12px;color:var(--text-muted);font-size:0.9rem;">${active.desc}</p>
        <div class="calc-form-grid">
          ${active.fields
            .map(
              (f) => `
            <div class="field">
              <label for="cf-${f.id}">${f.label}</label>
              <input id="cf-${f.id}" type="number" step="any" value="${f.val}" data-calc-field="${f.id}" />
            </div>
          `
            )
            .join('')}
        </div>
        <div class="calc-output" id="calcOutputArea"></div>
      </div>
    </div>
  `;

  function updateCalcOutput() {
    const values = {};
    active.fields.forEach((f) => {
      const inp = document.getElementById(`cf-${f.id}`);
      values[f.id] = parseFloat(inp?.value || '0') || 0;
    });
    const res = active.compute(values);
    const out = document.getElementById('calcOutputArea');
    if (out) {
      out.innerHTML = `
        <div class="kpi-row">
          ${res.kpis
            .map(
              (k) => `
            <div class="kpi-box">
              <div class="k-label">${k.label}</div>
              <div class="k-val">${k.val}</div>
            </div>
          `
            )
            .join('')}
        </div>
        <div style="font-size:0.88rem;line-height:1.7;">${res.steps}</div>
      `;
    }
  }

  root.querySelectorAll('[data-pick-calc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeCalcTool = btn.dataset.pickCalc;
      saveState();
      renderCalculators(root);
    });
  });

  root.querySelectorAll('[data-calc-field]').forEach((inp) => {
    inp.addEventListener('input', updateCalcOutput);
  });

  updateCalcOutput();
}

/* ==================== 5. INTERACTIVE MODELS LAB ==================== */
function renderModelsLab(root) {
  const m = state.labModel;
  const ls = state.labState;

  let controlsHtml = '';
  let graphCfg = { type: m };
  let analysisHtml = '';

  if (m === 'money') {
    const msS = ls.money.msShift;
    const mdS = ls.money.mdShift;
    graphCfg = { type: 'money', msShift: msS, mdShift: mdS };
    const iEffect = mdS - msS;
    const iText = iEffect > 0 ? 'Lãi suất cân bằng TĂNG (i₁ > i₀)' : iEffect < 0 ? 'Lãi suất cân bằng GIẢM (i₁ < i₀)' : 'Không đổi (hoặc triệt tiêu)';
    controlsHtml = `
      <div style="font-weight:700;">1. Dịch chuyển Cung tiền (MS — Chính sách tiền tệ)</div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button class="btn-outline btn-sm ${msS === -1 ? 'active' : ''}" data-ms="-1">⬅ Bán trái phiếu / ↑rr / ↑ick (MS trái)</button>
        <button class="btn-outline btn-sm ${msS === 0 ? 'active' : ''}" data-ms="0">Ban đầu</button>
        <button class="btn-outline btn-sm ${msS === 1 ? 'active' : ''}" data-ms="1">➡ Mua trái phiếu / ↓rr / ↓ick (MS phải)</button>
      </div>
      <div style="font-weight:700;margin-top:6px;">2. Dịch chuyển Cầu tiền (MD — Thu nhập Y &amp; Giá P)</div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button class="btn-outline btn-sm ${mdS === -1 ? 'active' : ''}" data-md="-1">⬅ P giảm hoặc Y giảm (MD trái)</button>
        <button class="btn-outline btn-sm ${mdS === 0 ? 'active' : ''}" data-md="0">Ban đầu</button>
        <button class="btn-outline btn-sm ${mdS === 1 ? 'active' : ''}" data-md="1">➡ P tăng hoặc Y tăng (MD phải)</button>
      </div>
    `;
    analysisHtml = `
      <strong>Cơ chế trên đồ thị MS–MD:</strong><br>
      • Cung tiền (MS): ${msS === 1 ? 'Dịch chuyển sang PHẢI (tiền nhiều hơn)' : msS === -1 ? 'Dịch chuyển sang TRÁI (hút tiền về)' : 'Giữ nguyên tại MS₀'}.<br>
      • Cầu tiền (MD): ${mdS === 1 ? 'Dịch chuyển sang PHẢI' : mdS === -1 ? 'Dịch chuyển sang TRÁI' : 'Giữ nguyên tại MD₀'}.<br>
      • <strong>Kết luận:</strong> ${iText}.
    `;
  } else if (m === 'adas') {
    const adS = ls.adas.adShift;
    const asS = ls.adas.asShift;
    const lrS = ls.adas.lrasShift;
    graphCfg = { type: 'adas', adShift: adS, asShift: asS, lrasShift: lrS };
    controlsHtml = `
      <div style="font-weight:700;">1. Tổng cầu AD (C, I, G, X cùng chiều; IM ngược chiều)</div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button class="btn-outline btn-sm ${adS === -1 ? 'active' : ''}" data-ad="-1">⬅ Thắt chặt / ↑IM (AD trái)</button>
        <button class="btn-outline btn-sm ${adS === 0 ? 'active' : ''}" data-ad="0">Ban đầu</button>
        <button class="btn-outline btn-sm ${adS === 1 ? 'active' : ''}" data-ad="1">➡ ↑C, I, G, X (AD phải)</button>
      </div>
      <div style="font-weight:700;margin-top:6px;">2. Tổng cung ngắn hạn AS (Chi phí đầu vào &amp; nguồn lực)</div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button class="btn-outline btn-sm ${asS === -1 ? 'active' : ''}" data-as="-1">⬅ Giá nguyên liệu tăng (AS trái)</button>
        <button class="btn-outline btn-sm ${asS === 0 ? 'active' : ''}" data-as="0">Ban đầu</button>
        <button class="btn-outline btn-sm ${asS === 1 ? 'active' : ''}" data-as="1">➡ ↑L, H, K, N, A (AS phải)</button>
      </div>
      <div style="font-weight:700;margin-top:6px;">3. Tổng cung dài hạn LRAS (Sản lượng tiềm năng Y*)</div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button class="btn-outline btn-sm ${lrS === 0 ? 'active' : ''}" data-lr="0">Cố định tại LRAS₀</button>
        <button class="btn-outline btn-sm ${lrS === 1 ? 'active' : ''}" data-lr="1">➡ Tăng trưởng dài hạn (LRAS phải)</button>
      </div>
    `;
    analysisHtml = `
      <strong>Phân tích AD–AS–LRAS:</strong><br>
      • AD: ${adS === 1 ? 'Dịch phải (kích thích Y tăng, P tăng)' : adS === -1 ? 'Dịch trái (hạ nhiệt P, Y giảm)' : 'Giữ nguyên'}.<br>
      • AS ngắn hạn: ${asS === 1 ? 'Dịch phải (Y tăng, P giảm)' : asS === -1 ? 'Dịch trái (suy thoái + lạm phát chi phí đẩy)' : 'Giữ nguyên'}.<br>
      • LRAS: ${lrS === 1 ? 'Dịch phải (mở rộng năng lực sản xuất quốc gia qua L, H, K, N, A)' : 'Giữ nguyên'}.
    `;
  } else if (m === 'loanable') {
    const sS = ls.loanable.sShift;
    const dS = ls.loanable.dShift;
    graphCfg = { type: 'loanable', sShift: sS, dShift: dS };
    controlsHtml = `
      <div style="font-weight:700;">1. Cung vốn Svốn (Tiết kiệm quốc gia SQG = STN + SCP)</div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button class="btn-outline btn-sm ${sS === -1 ? 'active' : ''}" data-ls="-1">⬅ Thâm hụt NS tăng / ↓Tiết kiệm (S trái)</button>
        <button class="btn-outline btn-sm ${sS === 0 ? 'active' : ''}" data-ls="0">Ban đầu</button>
        <button class="btn-outline btn-sm ${sS === 1 ? 'active' : ''}" data-ls="1">➡ Dân gửi tiết kiệm tăng (S phải)</button>
      </div>
      <div style="font-weight:700;margin-top:6px;">2. Cầu vốn Dvốn (Đầu tư doanh nghiệp)</div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button class="btn-outline btn-sm ${dS === -1 ? 'active' : ''}" data-ld="-1">⬅ Giảm đầu tư (D trái)</button>
        <button class="btn-outline btn-sm ${dS === 0 ? 'active' : ''}" data-ld="0">Ban đầu</button>
        <button class="btn-outline btn-sm ${dS === 1 ? 'active' : ''}" data-ld="1">➡ Lạc quan / tăng tồn kho (D phải)</button>
      </div>
    `;
    analysisHtml = `
      <strong>Phân tích Thị trường Vốn vay:</strong><br>
      • Cung vốn (Svốn): ${sS === 1 ? 'Dịch phải → lãi suất thực giảm, lượng vốn vay tăng' : sS === -1 ? 'Dịch trái (lấn át đầu tư) → lãi suất tăng, lượng vốn giảm' : 'Giữ nguyên'}.<br>
      • Cầu vốn (Dvốn): ${dS === 1 ? 'Dịch phải → lãi suất tăng, lượng tiết kiệm &amp; đầu tư cân bằng tăng' : dS === -1 ? 'Dịch trái → lãi suất giảm, lượng vốn giảm' : 'Giữ nguyên'}.
    `;
  } else if (m === 'keynes') {
    const k = ls.keynes;
    const slope0 = 0.55;
    const a0 = 22;
    const slope1 = Math.min(0.85, Math.max(0.25, k.mpc * (1 - k.t) - k.mpm));
    const a1 = a0 + k.dA;
    const mult = 1 / (1 - slope1);
    graphCfg = { type: 'keynes', a0, slope: slope0, a1, slope1 };
    controlsHtml = `
      <div class="slider-group">
        <label><span>Thay đổi chi tiêu tự định (ΔC₀, ΔI, ΔG, ΔX)</span><span>${k.dA >= 0 ? '+' : ''}${k.dA}</span></label>
        <input type="range" min="-12" max="16" step="2" value="${k.dA}" id="kDa" />
      </div>
      <div class="slider-group">
        <label><span>MPC (Xu hướng tiêu dùng cận biên)</span><span>${k.mpc.toFixed(2)}</span></label>
        <input type="range" min="0.5" max="0.9" step="0.05" value="${k.mpc}" id="kMpc" />
      </div>
      <div class="slider-group">
        <label><span>Thuế suất (t)</span><span>${k.t.toFixed(2)}</span></label>
        <input type="range" min="0" max="0.4" step="0.05" value="${k.t}" id="kTax" />
      </div>
      <div class="slider-group">
        <label><span>MPM (Nhập khẩu cận biên)</span><span>${k.mpm.toFixed(2)}</span></label>
        <input type="range" min="0" max="0.3" step="0.05" value="${k.mpm}" id="kMpm" />
      </div>
    `;
    analysisHtml = `
      <strong>Phân tích Giao điểm Keynes (AE – 45°):</strong><br>
      • Độ dốc đường AE₁: <code>MPC(1−t) − MPM = ${slope1.toFixed(3)}</code>.<br>
      • Số nhân chi tiêu mới: <code>m" = ${mult.toFixed(2)}</code>.<br>
      • Quy tắc nhớ nhanh trong tài liệu: <em>"Tăng thì lên trên, giảm thì xuống dưới"</em>.
    `;
  }

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">III. Phòng thí nghiệm 4 Mô hình Tương tác</h1>
        <p class="page-desc">Bấm thử các cú sốc chính sách để quan sát trực quan hướng dịch chuyển đường và điểm cân bằng mới.</p>
      </div>
    </div>

    <div class="filter-bar">
      ${CORE_MODELS.map(
        (cm) => `<button class="btn-outline btn-sm ${m === cm.id ? 'active' : ''}" data-pick-model="${cm.id}">${cm.title}</button>`
      ).join('')}
    </div>

    <div class="model-workspace">
      <div class="svg-stage">
        ${renderMacroGraph(graphCfg)}
      </div>
      <div class="controls-panel">
        ${controlsHtml}
        <div class="chain-box">${analysisHtml}</div>
        <div style="font-size:0.84rem;color:var(--text-muted);">
          <strong>Quy tắc chuẩn trong tài liệu ôn tập:</strong>
          <ul style="margin:6px 0 0;padding-left:18px;">
            ${CORE_MODELS.find((cm) => cm.id === m).shifts.map((s) => `<li>${s}</li>`).join('')}
          </ul>
        </div>
      </div>
    </div>
  `;

  root.querySelectorAll('[data-pick-model]').forEach((b) => {
    b.addEventListener('click', () => {
      state.labModel = b.dataset.pickModel;
      saveState();
      renderModelsLab(root);
    });
  });

  root.querySelectorAll('[data-ms]').forEach((b) =>
    b.addEventListener('click', () => {
      state.labState.money.msShift = Number(b.dataset.ms);
      saveState();
      renderModelsLab(root);
    })
  );
  root.querySelectorAll('[data-md]').forEach((b) =>
    b.addEventListener('click', () => {
      state.labState.money.mdShift = Number(b.dataset.md);
      saveState();
      renderModelsLab(root);
    })
  );
  root.querySelectorAll('[data-ad]').forEach((b) =>
    b.addEventListener('click', () => {
      state.labState.adas.adShift = Number(b.dataset.ad);
      saveState();
      renderModelsLab(root);
    })
  );
  root.querySelectorAll('[data-as]').forEach((b) =>
    b.addEventListener('click', () => {
      state.labState.adas.asShift = Number(b.dataset.as);
      saveState();
      renderModelsLab(root);
    })
  );
  root.querySelectorAll('[data-lr]').forEach((b) =>
    b.addEventListener('click', () => {
      state.labState.adas.lrasShift = Number(b.dataset.lr);
      saveState();
      renderModelsLab(root);
    })
  );
  root.querySelectorAll('[data-ls]').forEach((b) =>
    b.addEventListener('click', () => {
      state.labState.loanable.sShift = Number(b.dataset.ls);
      saveState();
      renderModelsLab(root);
    })
  );
  root.querySelectorAll('[data-ld]').forEach((b) =>
    b.addEventListener('click', () => {
      state.labState.loanable.dShift = Number(b.dataset.ld);
      saveState();
      renderModelsLab(root);
    })
  );

  ['kDa', 'kMpc', 'kTax', 'kMpm'].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', () => {
      const val = parseFloat(el.value);
      if (id === 'kDa') state.labState.keynes.dA = val;
      if (id === 'kMpc') state.labState.keynes.mpc = val;
      if (id === 'kTax') state.labState.keynes.t = val;
      if (id === 'kMpm') state.labState.keynes.mpm = val;
      saveState();

      // Keep this range input in the DOM while dragging; rebuilding the panel here
      // cancels the browser's pointer capture and makes the slider jump.
      const k = state.labState.keynes;
      const slope1 = Math.min(0.85, Math.max(0.25, k.mpc * (1 - k.t) - k.mpm));
      const graph = root.querySelector('.model-workspace .svg-stage');
      if (graph) graph.innerHTML = renderMacroGraph({ type: 'keynes', a0: 22, slope: 0.55, a1: 22 + k.dA, slope1 });

      const valueLabel = el.closest('.slider-group')?.querySelector('label span:last-child');
      if (valueLabel) valueLabel.textContent = id === 'kDa' ? `${val >= 0 ? '+' : ''}${val}` : val.toFixed(2);

      const mult = 1 / (1 - slope1);
      const analysis = root.querySelector('.controls-panel .chain-box');
      if (analysis) {
        analysis.innerHTML = `
          <strong>Phân tích Giao điểm Keynes (AE – 45°):</strong><br>
          • Độ dốc đường AE₁: <code>MPC(1−t) − MPM = ${slope1.toFixed(3)}</code>.<br>
          • Số nhân chi tiêu mới: <code>m" = ${mult.toFixed(2)}</code>.<br>
          • Quy tắc nhớ nhanh trong tài liệu: <em>"Tăng thì lên trên, giảm thì xuống dưới"</em>.
        `;
      }
    });
  });
}

/* ==================== 6. MODEL EXERCISES (16) ==================== */
function renderModelExercises(root) {
  const filters = ['Tất cả', 'Thị trường vốn vay', 'Mô hình AD–AS', 'Thị trường tiền tệ'];
  const list =
    state.modelFilter === 'Tất cả'
      ? MODEL_EXERCISES
      : MODEL_EXERCISES.filter((e) => e.modelLabel === state.modelFilter);

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">16 Bài tập Mô hình &amp; Đồ thị Từng bước</h1>
        <p class="page-desc">Đầy đủ 16 bài phân tích tình huống thực tế (Việt Nam, WB, Nhật Bản). Chọn từng bước để xem đồ thị dịch chuyển và khung bài giải chuẩn điểm tối đa.</p>
      </div>
    </div>

    <div class="filter-bar">
      ${filters
        .map(
          (f) => `<button class="btn-outline btn-sm ${state.modelFilter === f ? 'active' : ''}" data-mfilter="${f}">${f}</button>`
        )
        .join('')}
    </div>

    ${list.map((ex) => renderModelCardHtml(ex)).join('')}
  `;

  root.querySelectorAll('[data-mfilter]').forEach((b) => {
    b.addEventListener('click', () => {
      state.modelFilter = b.dataset.mfilter;
      saveState();
      renderModelExercises(root);
      typesetMath(root);
    });
  });

  wireModelCardEvents(root, list);
}

function renderModelCardHtml(ex, prefix = 'study') {
  const reviewed = state.reviewedModels.includes(ex.id);
  const stageIdx = state.modelStage[ex.id] ?? ex.stages.length - 1;
  const activeStage = ex.stages[stageIdx] || ex.stages[0];

  return `
    <div class="exercise-card ${reviewed ? 'solved' : ''}" id="${prefix}-${ex.id}">
      <div class="ex-header">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="tag tag-violet">Bài ${ex.num}</span>
          <span class="tag tag-blue">${ex.modelLabel}</span>
          <h3 class="ex-title">${ex.title}</h3>
        </div>
        <button class="btn-sm ${reviewed ? 'btn-success' : 'btn-outline'}" data-mark-mod="${ex.id}">
          ${reviewed ? '✓ Đã ôn' : 'Đánh dấu đã ôn'}
        </button>
      </div>

      <div class="ex-prompt">${ex.prompt}</div>

      <div class="model-ex-body">
        <div>
          <div class="stage-pills">
            ${ex.stages
              .map(
                (st, idx) => `
              <button class="btn-outline btn-sm ${idx === stageIdx ? 'active' : ''}" data-stage-ex="${ex.id}" data-stage-idx="${idx}">
                ${st.label}
              </button>
            `
              )
              .join('')}
          </div>
          <div class="svg-stage">
            ${renderMacroGraph(activeStage.config)}
            <div style="font-size:0.83rem;color:var(--text-muted);margin-top:8px;">
              <strong>Trạng thái đồ thị:</strong> ${activeStage.config.note}
            </div>
          </div>
        </div>

        <div>
          <button class="btn-primary btn-sm" data-toggle-msol="${ex.id}">📖 Xem hướng dẫn phân tích chuẩn</button>
          <div class="solution-box" id="msol-${prefix}-${ex.id}" style="margin-top:10px;">
            ${ex.solution
              .map(
                (s) => `
              <div class="solution-step">
                <div class="step-label">${s.label}</div>
                <div style="font-size:0.9rem;">${s.text}</div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

function wireModelCardEvents(root, list, prefix = 'study') {
  root.querySelectorAll('[data-stage-ex]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.modelStage[btn.dataset.stageEx] = Number(btn.dataset.stageIdx);
      saveState();
      renderModelExercises(root);
      typesetMath(root);
    });
  });

  root.querySelectorAll('[data-toggle-msol]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const box = document.getElementById(`msol-${prefix}-${btn.dataset.toggleMsol}`);
      if (box) {
        box.classList.toggle('hidden');
        btn.textContent = box.classList.contains('hidden') ? '📖 Xem hướng dẫn phân tích chuẩn' : '🙈 Ẩn bài giải';
      }
    });
  });

  root.querySelectorAll('[data-mark-mod]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.markMod;
      if (state.reviewedModels.includes(id)) {
        state.reviewedModels = state.reviewedModels.filter((x) => x !== id);
      } else {
        state.reviewedModels = [...state.reviewedModels, id];
      }
      saveState();
      renderModelExercises(root);
      typesetMath(root);
    });
  });
}

/* ==================== MCQ PRACTICE ==================== */
function renderQuizPractice(root) {
  const chapters = [...new Set(MCQ_BANK.map((q) => q.chapter))].sort((a, b) => a - b);
  const questions = state.quizPracticeChapter === 'Tất cả'
    ? MCQ_BANK
    : MCQ_BANK.filter((q) => q.chapter === Number(state.quizPracticeChapter));
  if (!questions.length) return;
  state.quizPracticeIndex = Math.min(Math.max(0, state.quizPracticeIndex), questions.length - 1);
  const q = questions[state.quizPracticeIndex];
  const chosen = state.quizPracticeAnswers[q.id];
  const answered = Number.isInteger(chosen);
  const completed = questions.filter((item) => Number.isInteger(state.quizPracticeAnswers[item.id])).length;

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">Ôn tập trắc nghiệm</h1>
        <p class="page-desc">Luyện từng câu theo chương trong bài giảng. Chọn đáp án để xem kết quả, giải thích và trang slide tham khảo.</p>
      </div>
      <span class="tag tag-blue">${completed}/${questions.length} câu đã thử</span>
    </div>
    <div class="quiz-practice-toolbar">
      <label for="quizChapterSelect"><strong>Chương</strong></label>
      <select id="quizChapterSelect">
        <option value="Tất cả" ${state.quizPracticeChapter === 'Tất cả' ? 'selected' : ''}>Tất cả các chương</option>
        ${chapters.map((chapter) => `<option value="${chapter}" ${String(chapter) === String(state.quizPracticeChapter) ? 'selected' : ''}>Chương ${chapter} — ${QUIZ_CHAPTERS[chapter]}</option>`).join('')}
      </select>
      <span class="quiz-practice-count">Câu ${state.quizPracticeIndex + 1} / ${questions.length}</span>
    </div>
    <div class="mcq-card quiz-practice-card">
      <div class="quiz-topic-label">Chương ${q.chapter} · ${QUIZ_CHAPTERS[q.chapter]}</div>
      <span class="tag tag-blue">${q.topic}</span>
      <h2 class="quiz-question">${q.question}</h2>
      <div class="mcq-options">
        ${q.options.map((opt, oi) => {
          let cls = 'mcq-opt';
          if (!answered && chosen === oi) cls += ' selected';
          if (answered && oi === q.correct) cls += ' correct';
          else if (answered && chosen === oi) cls += ' wrong';
          return `<button class="${cls}" data-practice-opt="${oi}" ${answered ? 'disabled' : ''}>
            <strong>${String.fromCharCode(65 + oi)}.</strong> ${opt}
          </button>`;
        }).join('')}
      </div>
      ${answered ? `
        <div class="quiz-feedback ${chosen === q.correct ? 'quiz-feedback-correct' : 'quiz-feedback-wrong'}">
          <strong>${chosen === q.correct ? 'Chính xác!' : 'Chưa đúng.'}</strong>
          <span>Đáp án đúng: ${String.fromCharCode(65 + q.correct)}.</span>
        </div>
        <div class="quiz-explanation"><strong>Giải thích:</strong> ${q.explain}</div>
        <div class="quiz-source"><strong>Nguồn:</strong> ${q.source}</div>
        <button class="btn-ghost btn-sm" id="retryPracticeQuestion">↺ Thử lại câu này</button>
      ` : '<p class="quiz-hint">Hãy tự chọn đáp án trước khi xem phần giải thích.</p>'}
    </div>
    <div class="quiz-practice-nav">
      <button class="btn-outline" id="quizPrev" ${state.quizPracticeIndex === 0 ? 'disabled' : ''}>← Câu trước</button>
      <button class="btn-outline" id="quizRandom">Câu ngẫu nhiên</button>
      <button class="btn-primary" id="quizNext" ${state.quizPracticeIndex >= questions.length - 1 ? 'disabled' : ''}>Câu tiếp →</button>
    </div>
  `;

  document.getElementById('quizChapterSelect')?.addEventListener('change', (event) => {
    state.quizPracticeChapter = event.target.value;
    state.quizPracticeIndex = 0;
    saveState();
    renderQuizPractice(root);
  });
  root.querySelectorAll('[data-practice-opt]').forEach((button) => {
    button.addEventListener('click', () => {
      state.quizPracticeAnswers[q.id] = Number(button.dataset.practiceOpt);
      saveState();
      renderQuizPractice(root);
    });
  });
  document.getElementById('retryPracticeQuestion')?.addEventListener('click', () => {
    delete state.quizPracticeAnswers[q.id];
    saveState();
    renderQuizPractice(root);
  });
  document.getElementById('quizPrev')?.addEventListener('click', () => {
    state.quizPracticeIndex--;
    renderQuizPractice(root);
  });
  document.getElementById('quizNext')?.addEventListener('click', () => {
    state.quizPracticeIndex++;
    renderQuizPractice(root);
  });
  document.getElementById('quizRandom')?.addEventListener('click', () => {
    if (questions.length < 2) return;
    const candidates = questions.map((_, index) => index).filter((index) => index !== state.quizPracticeIndex);
    state.quizPracticeIndex = candidates[Math.floor(Math.random() * candidates.length)];
    renderQuizPractice(root);
  });
}

/* ==================== 7. MOCK EXAM (STRICT SECTION I FORMAT) ==================== */
function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function startNewExam() {
  stopTimer();
  exam = {
    active: true,
    submitted: false,
    secondsLeft: 90 * 60,
    timerId: null,
    mcqs: shuffle(MCQ_BANK).slice(0, 20), // Strictly 20 MCQs
    mcqAnswers: {},
    modelExs: shuffle(MODEL_EXERCISES).slice(0, 2), // Strictly 2 model exercises
    modelNotes: {},
    calcExs: shuffle(CALC_EXERCISES).slice(0, 2), // Strictly 2 calculation exercises
    calcAnswers: {},
    modelSelfScores: {},
  };
  exam.timerId = setInterval(() => {
    if (!exam.active || exam.submitted) return;
    exam.secondsLeft = Math.max(0, exam.secondsLeft - 1);
    const el = document.getElementById('examClock');
    if (el) el.textContent = formatTime(exam.secondsLeft);
    if (exam.secondsLeft === 0) {
      submitExam();
    }
  }, 1000);
  render();
}

function stopTimer() {
  if (exam.timerId) {
    clearInterval(exam.timerId);
    exam.timerId = null;
  }
}

function submitExam() {
  stopTimer();
  exam.submitted = true;
  // Compute score: 20 MCQs (5.0 pts, 0.25 each) + 2 Calc (2.5 pts) + 2 Model self-check (2.5 pts, default full or updated by self-check)
  render();
  typesetMath(document.getElementById('mainContent'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function cancelExam() {
  stopTimer();
  exam.active = false;
  exam.submitted = false;
  render();
}

function renderMockExam(root) {
  if (!exam.active) {
    root.innerHTML = `
      <div class="card" style="max-width:760px;margin:16px auto;padding:28px;">
        <span class="tag tag-rose" style="margin-bottom:10px;">CHẾ ĐỘ THI THẬT</span>
        <h1 style="margin:0 0 8px;font-size:1.55rem;">Phòng Thi thử Kết thúc Học phần Kinh tế Vĩ mô</h1>
        <p style="color:var(--text-muted);margin:0 0 18px;">
          Đề thi được sinh ngẫu nhiên tuân thủ nghiêm ngặt <strong>I. CẤU TRÚC ĐỀ THI</strong> trong tài liệu ôn tập:
        </p>
        <div style="background:var(--surface-alt);border-radius:12px;padding:16px 20px;margin-bottom:20px;border:1px solid var(--border);">
          <ul style="margin:0;padding-left:20px;display:flex;flex-direction:column;gap:8px;font-weight:600;">
            <li>✅ Phần I: <strong>20 câu trắc nghiệm</strong> (tự động chấm điểm &amp; giải thích chi tiết sau khi nộp bài)</li>
            <li>✅ Phần II: <strong>4 bài tập tự luận</strong>, trong đó có đúng <strong>2 bài mô hình</strong> và <strong>2 bài tính toán</strong></li>
            <li>⏱️ Thời gian làm bài: <strong>90 phút</strong> (đếm ngược tự động nộp bài khi hết giờ)</li>
            <li>🔒 Quy định: <strong>Không sử dụng tài liệu</strong> (khóa toàn bộ sổ tay công thức, máy tính &amp; lời giải trong suốt thời gian làm bài)</li>
          </ul>
        </div>
        <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;">
          <button class="btn-primary" id="startExamBtn">🚀 Bắt đầu làm bài (90:00)</button>
          ${state.bestExamScore !== null ? `<span style="color:var(--text-muted);font-size:0.9rem;">Điểm cao nhất trước đó: <strong>${state.bestExamScore}/10</strong></span>` : ''}
        </div>
      </div>
    `;
    document.getElementById('startExamBtn')?.addEventListener('click', startNewExam);
    return;
  }

  // Active or Submitted Exam View
  let mcqCorrect = 0;
  if (exam.submitted) {
    exam.mcqs.forEach((q) => {
      if (exam.mcqAnswers[q.id] === q.correct) mcqCorrect++;
    });
  }

  let calcTotalChecks = 0;
  let calcCorrectChecks = 0;
  if (exam.submitted) {
    exam.calcExs.forEach((ex) => {
      ex.checks.forEach((ch) => {
        calcTotalChecks++;
        const raw = (exam.calcAnswers[`${ex.id}_${ch.key}`] || '').replace(',', '.').trim();
        const val = parseFloat(raw);
        if (!Number.isNaN(val) && Math.abs(val - ch.answer) <= ch.tol) calcCorrectChecks++;
      });
    });
  }

  let totalScoreDisplay = null;
  if (exam.submitted) {
    const mcqPts = (mcqCorrect / 20) * 5.0; // 5.0 điểm trắc nghiệm (0.25/câu)
    const calcPts = calcTotalChecks ? (calcCorrectChecks / calcTotalChecks) * 2.5 : 0; // 2.5 điểm 2 bài tính toán
    const modelPts = Object.values(exam.modelSelfScores).reduce((a, b) => a + b, 0); // tối đa 2.5 điểm (1.25/bài)
    const total = +(mcqPts + calcPts + modelPts).toFixed(2);
    totalScoreDisplay = { mcqPts: mcqPts.toFixed(2), calcPts: calcPts.toFixed(2), modelPts: modelPts.toFixed(2), total };
    if (state.bestExamScore === null || total > state.bestExamScore) {
      state.bestExamScore = total;
      saveState();
    }
  }

  root.innerHTML = `
    <div class="exam-timer-bar">
      <div>
        <div style="font-weight:800;font-size:1rem;">ĐỀ THI KẾT THÚC HỌC PHẦN KINH TẾ VĨ MÔ</div>
        <div style="font-size:0.8rem;color:var(--text-muted);">20 câu trắc nghiệm · 2 bài mô hình · 2 bài tính toán · ${exam.submitted ? 'Đã nộp bài' : 'Không sử dụng tài liệu'}</div>
      </div>
      <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
        <div class="timer-clock" id="examClock">${formatTime(exam.secondsLeft)}</div>
        ${
          !exam.submitted
            ? `<button class="btn-primary" id="submitExamBtn">📩 Nộp bài</button>
               <button class="btn-outline btn-sm" id="cancelExamBtn">Hủy thi</button>`
            : `<button class="btn-primary" id="retakeExamBtn">🔄 Làm đề mới</button>
               <button class="btn-outline btn-sm" id="exitExamBtn">Thoát phòng thi</button>`
        }
      </div>
    </div>

    ${
      exam.submitted && totalScoreDisplay
        ? `
      <div class="card" style="margin-bottom:20px;border-left:5px solid var(--emerald);">
        <h2 style="margin:0 0 8px;">📊 Kết quả bài thi</h2>
        <div class="kpi-row">
          <div class="kpi-box"><div class="k-label">Trắc nghiệm (20 câu · 5đ)</div><div class="k-val">${mcqCorrect}/20 (${totalScoreDisplay.mcqPts}đ)</div></div>
          <div class="kpi-box"><div class="k-label">2 Bài Tính toán (2,5đ)</div><div class="k-val">${calcCorrectChecks}/${calcTotalChecks} ý (${totalScoreDisplay.calcPts}đ)</div></div>
          <div class="kpi-box"><div class="k-label">2 Bài Mô hình tự chấm (2,5đ)</div><div class="k-val">${totalScoreDisplay.modelPts}/2,50đ</div></div>
          <div class="kpi-box"><div class="k-label">TỔNG ĐIỂM TẠM TÍNH</div><div class="k-val" style="color:var(--emerald);">${totalScoreDisplay.total}/10</div></div>
        </div>
        <div style="font-size:0.84rem;color:var(--text-muted);">Hãy kéo xuống Phần II để tự chấm điểm 2 bài mô hình dựa trên đồ thị SVG và đáp án chuẩn.</div>
      </div>
    `
        : ''
    }

    <h2 style="margin:0 0 12px;">PHẦN I. 20 CÂU TRẮC NGHIỆM</h2>
    ${exam.mcqs
      .map((q, idx) => {
        const chosen = exam.mcqAnswers[q.id];
        return `
          <div class="mcq-card">
            <div style="font-weight:700;">Câu ${idx + 1}: <span style="font-weight:500;">${q.question}</span></div>
            <div class="mcq-options">
              ${q.options
                .map((opt, oi) => {
                  let cls = 'mcq-opt';
                  if (!exam.submitted && chosen === oi) cls += ' selected';
                  if (exam.submitted) {
                    if (oi === q.correct) cls += ' correct';
                    else if (chosen === oi && oi !== q.correct) cls += ' wrong';
                  }
                  return `<button class="${cls}" data-mcq-id="${q.id}" data-mcq-opt="${oi}" ${exam.submitted ? 'disabled' : ''}>
                    <strong>${String.fromCharCode(65 + oi)}.</strong> ${opt}
                  </button>`;
                })
                .join('')}
            </div>
            ${
              exam.submitted
                ? `<div style="margin-top:10px;font-size:0.85rem;padding:8px 10px;border-radius:8px;background:var(--surface-alt);">
                    <strong>Giải thích:</strong> ${q.explain}
                  </div>`
                : ''
            }
          </div>
        `;
      })
      .join('')}

    <h2 style="margin:26px 0 12px;">PHẦN II. 4 BÀI TẬP TỰ LUẬN (2 BÀI MÔ HÌNH + 2 BÀI TÍNH TOÁN)</h2>

    <h3 style="margin:10px 0;color:var(--violet);">A. 2 Bài tập Mô hình</h3>
    ${exam.modelExs
      .map(
        (ex, idx) => `
      <div class="exercise-card">
        <div class="ex-header">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="tag tag-violet">Bài mô hình ${idx + 1}</span>
            <span class="tag tag-blue">${ex.modelLabel}</span>
            <h3 class="ex-title">${ex.title}</h3>
          </div>
        </div>
        <div class="ex-prompt">${ex.prompt}</div>
        <div class="field">
          <label>Bài làm / Nháp phân tích của bạn (xác định đường dịch chuyển, hướng dịch chuyển, kết luận biến số):</label>
          <textarea rows="4" data-ex-model-note="${ex.id}" ${exam.submitted ? 'readonly' : ''} style="width:100%;padding:10px;border-radius:8px;border:1px solid var(--border);background:var(--surface-alt);color:var(--text);font-family:inherit;">${exam.modelNotes[ex.id] || ''}</textarea>
        </div>
        ${
          exam.submitted
            ? `
          <div style="margin-top:14px;">
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
              <strong>Tự chấm điểm bài này (tối đa 1,25đ):</strong>
              ${[0, 0.5, 1.0, 1.25]
                .map(
                  (sc) => `
                <button class="btn-outline btn-sm ${(exam.modelSelfScores[ex.id] ?? 0) === sc ? 'active' : ''}" data-self-score="${ex.id}" data-val="${sc}">${sc}đ</button>
              `
                )
                .join('')}
            </div>
            <div class="model-ex-body">
              <div class="svg-stage">
                ${renderMacroGraph(ex.stages[ex.stages.length - 1].config)}
                <div style="font-size:0.82rem;color:var(--text-muted);margin-top:6px;">${ex.stages[ex.stages.length - 1].config.note}</div>
              </div>
              <div class="solution-box" style="margin-top:0;">
                ${ex.solution
                  .map(
                    (s) => `<div class="solution-step"><div class="step-label">${s.label}</div><div style="font-size:0.88rem;">${s.text}</div></div>`
                  )
                  .join('')}
              </div>
            </div>
          </div>
        `
            : ''
        }
      </div>
    `
      )
      .join('')}

    <h3 style="margin:18px 0 10px;color:var(--emerald);">B. 2 Bài tập Tính toán</h3>
    ${exam.calcExs
      .map(
        (ex, idx) => `
      <div class="exercise-card">
        <div class="ex-header">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="tag tag-green">Bài tính toán ${idx + 1}</span>
            <span class="tag tag-blue">${ex.topic}</span>
            <h3 class="ex-title">${ex.title}</h3>
          </div>
        </div>
        <div class="ex-prompt">${ex.prompt}</div>
        ${
          ex.table
            ? `<div style="overflow-x:auto;"><table class="econ-table">
                <thead><tr>${ex.table.headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
                <tbody>${ex.table.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
              </table></div>`
            : ''
        }
        <div style="margin:8px 0 10px;">${ex.questions.map((q) => `<div>${q}</div>`).join('')}</div>
        <div class="check-grid">
          ${ex.checks
            .map((ch) => {
              const key = `${ex.id}_${ch.key}`;
              const valStr = exam.calcAnswers[key] || '';
              let cls = '';
              if (exam.submitted) {
                const parsed = parseFloat(valStr.replace(',', '.').trim());
                cls = !Number.isNaN(parsed) && Math.abs(parsed - ch.answer) <= ch.tol ? 'correct' : 'wrong';
              }
              return `
              <div class="check-field">
                <label>${ch.label} ${exam.submitted ? `(Đáp án: ${ch.answer})` : ''}</label>
                <div class="check-input-row">
                  <input type="text" class="${cls}" value="${valStr}" ${exam.submitted ? 'readonly' : ''} data-exam-calc="${key}" placeholder="Nhập kết quả..." />
                </div>
              </div>
            `;
            })
            .join('')}
        </div>
        ${
          exam.submitted
            ? `<div class="solution-box">
                ${ex.solution.map((s) => `<div class="solution-step"><div class="step-label">${s.label}</div><div>${s.text}</div></div>`).join('')}
              </div>`
            : ''
        }
      </div>
    `
      )
      .join('')}
  `;

  document.getElementById('submitExamBtn')?.addEventListener('click', submitExam);
  document.getElementById('cancelExamBtn')?.addEventListener('click', cancelExam);
  document.getElementById('retakeExamBtn')?.addEventListener('click', startNewExam);
  document.getElementById('exitExamBtn')?.addEventListener('click', cancelExam);

  root.querySelectorAll('[data-mcq-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (exam.submitted) return;
      exam.mcqAnswers[btn.dataset.mcqId] = Number(btn.dataset.mcqOpt);
      renderMockExam(root);
    });
  });

  root.querySelectorAll('[data-ex-model-note]').forEach((ta) => {
    ta.addEventListener('input', () => {
      exam.modelNotes[ta.dataset.exModelNote] = ta.value;
    });
  });

  root.querySelectorAll('[data-exam-calc]').forEach((inp) => {
    inp.addEventListener('input', () => {
      exam.calcAnswers[inp.dataset.examCalc] = inp.value;
    });
  });

  root.querySelectorAll('[data-self-score]').forEach((btn) => {
    btn.addEventListener('click', () => {
      exam.modelSelfScores[btn.dataset.selfScore] = Number(btn.dataset.val);
      renderMockExam(root);
      typesetMath(root);
    });
  });
}

/* ==================== GLOBAL SEARCH & INIT ==================== */
function handleSearch(query) {
  const banner = document.getElementById('searchResultsBanner');
  if (!banner) return;
  const q = query.trim().toLowerCase();
  if (!q) {
    banner.classList.add('hidden');
    return;
  }
  if (exam.active && !exam.submitted) {
    banner.classList.remove('hidden');
    banner.innerHTML = `<div style="color:var(--rose);font-weight:600;">🔒 Đang trong phòng thi thử (Không sử dụng tài liệu) — tính năng tìm kiếm tạm khóa.</div>`;
    return;
  }

  const hits = [];
  FORMULA_GROUPS.forEach((f) => {
    if ((f.title + ' ' + f.variables + ' ' + f.formulas.map((x) => x.plain).join(' ')).toLowerCase().includes(q)) {
      hits.push({ kind: 'Công thức', title: `Mục ${f.num}: ${f.title}`, tab: 'formulas', anchor: f.id });
    }
  });
  CALC_EXERCISES.forEach((e) => {
    if ((e.title + ' ' + e.prompt).toLowerCase().includes(q)) {
      hits.push({ kind: 'Bài tính toán', title: e.title, tab: 'calc-exercises', anchor: `study-${e.id}` });
    }
  });
  MODEL_EXERCISES.forEach((e) => {
    if ((e.title + ' ' + e.prompt + ' ' + e.modelLabel).toLowerCase().includes(q)) {
      hits.push({ kind: 'Bài mô hình', title: e.title, tab: 'model-exercises', anchor: `study-${e.id}` });
    }
  });

  banner.classList.remove('hidden');
  if (!hits.length) {
    banner.innerHTML = `<div style="color:var(--text-muted);">Không tìm thấy kết quả cho "<strong>${query}</strong>".</div>`;
    return;
  }

  banner.innerHTML = `
    <div style="font-size:0.82rem;font-weight:700;color:var(--text-muted);margin-bottom:6px;">Kết quả tìm kiếm (${hits.length})</div>
    ${hits
      .slice(0, 8)
      .map(
        (h, i) => `
      <div class="search-hit" data-hit-idx="${i}">
        <div><strong>${h.title}</strong></div>
        <span class="tag tag-blue">${h.kind}</span>
      </div>
    `
      )
      .join('')}
  `;

  banner.querySelectorAll('.search-hit').forEach((el) => {
    el.addEventListener('click', () => {
      const hit = hits[Number(el.dataset.hitIdx)];
      if (!hit) return;
      if (hit.tab === 'calc-exercises') state.calcFilter = 'Tất cả';
      if (hit.tab === 'model-exercises') state.modelFilter = 'Tất cả';
      switchTab(hit.tab);
      setTimeout(() => {
        document.getElementById(hit.anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    });
  });
}

function init() {
  applyTheme();
  updateSidebarProgress();

  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.getElementById('mobileMenuBtn')?.addEventListener('click', () => {
    document.getElementById('sidebar')?.classList.toggle('open');
  });

  document.getElementById('themeToggle')?.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
  });

  document.getElementById('flashcardToggleQuick')?.addEventListener('click', () => {
    state.flashcardMode = true;
    switchTab('formulas');
  });

  document.getElementById('resetProgressBtn')?.addEventListener('click', () => {
    state.learnedFormulas = [];
    state.solvedCalcs = [];
    state.reviewedModels = [];
    state.bestExamScore = null;
    saveState();
    render();
  });

  document.getElementById('globalSearch')?.addEventListener('input', (e) => {
    handleSearch(e.target.value);
  });

  switchTab(state.tab);
}

window.addEventListener('DOMContentLoaded', init);

