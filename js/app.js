import { LESSONS, TYPE_LABELS } from './lessons.js?v=20261215a';
import { QUESTIONS_PART_1 } from './questions-part1.js?v=20261215a';
import { QUESTIONS_PART_2 } from './questions-part2.js?v=20261215a';
import { QUESTIONS_PART_3 } from './questions-part3.js?v=20261215a';
import { QUESTIONS_PART_4 } from './questions-part4.js?v=20261215a';
import { QUESTIONS_PART_5 } from './questions-part5.js?v=20261215a';
import { QUESTIONS_PART_6 } from './questions-part6.js?v=20261215a';
import { QUESTIONS_PART_7 } from './questions-part7.js?v=20261215a';
import { QUESTIONS_PART_8 } from './questions-part8.js?v=20261215a';
import { QUESTIONS_PART_9 } from './questions-part9.js?v=20261215a';
import { QUESTIONS_PART_10 } from './questions-part10.js?v=20261215a';
import { QUESTIONS_PART_11 } from './questions-part11.js?v=20261215a';
import { QUESTIONS_PART_12 } from './questions-part12.js?v=20261215a';
import { renderDermatologyTools } from './tools.js?v=20261215a';

const ALL_QUESTIONS = [
  ...QUESTIONS_PART_1,
  ...QUESTIONS_PART_2,
  ...QUESTIONS_PART_3,
  ...QUESTIONS_PART_4,
  ...QUESTIONS_PART_5,
  ...QUESTIONS_PART_6,
  ...QUESTIONS_PART_7,
  ...QUESTIONS_PART_8,
  ...QUESTIONS_PART_9,
  ...QUESTIONS_PART_10,
  ...QUESTIONS_PART_11,
  ...QUESTIONS_PART_12
];

const QUESTION_MAP = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));
const LESSON_MAP = new Map(LESSONS.map((l) => [l.id, l]));
const STORAGE_KEY = 'da_lieu_progress_v1';
const THEME_KEY = 'da_lieu_theme';
const LETTERS = ['A', 'B', 'C', 'D'];
const LIST_PAGE_SIZE = 40;

const ICON_MOON = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>`;
const ICON_SUN = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`;
const ICON_STAR_OUTLINE = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
const ICON_STAR_FILLED = `<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;

const DEFAULT_STATE = {
  answers: {},
  bookmarks: {},
  activeTab: 'practice',
  selectedLesson: 1,
  typeFilter: 'all',
  statusFilter: 'all',
  searchQuery: '',
  viewMode: 'single',
  revealAllList: false,
  singleIndex: 0,
  listPage: 0,
  exam: null
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      answers: parsed.answers || {},
      bookmarks: parsed.bookmarks || {}
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

let state = loadState();
let examTimerId = null;

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
  updateHeaderStats();
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getFilteredPracticeQuestions() {
  const qNorm = String(state.searchQuery || '').toLowerCase().trim();
  return ALL_QUESTIONS.filter((q) => {
    if (state.selectedLesson !== 0 && q.lesson !== state.selectedLesson) return false;
    if (state.typeFilter !== 'all' && q.type !== state.typeFilter) return false;
    const ans = state.answers[q.id];
    if (state.statusFilter === 'unanswered' && ans) return false;
    if (state.statusFilter === 'wrong' && (!ans || ans.isCorrect)) return false;
    if (state.statusFilter === 'correct' && (!ans || !ans.isCorrect)) return false;
    if (qNorm) {
      const hay = [q.question, ...(q.options || []), q.explanation || ''].join(' ').toLowerCase();
      if (!hay.includes(qNorm)) return false;
    }
    return true;
  });
}

function updateHeaderStats() {
  const totalDone = Object.keys(state.answers).length;
  const overallEl = document.getElementById('overallProgressText');
  if (overallEl) overallEl.textContent = `Đã làm ${totalDone}/${ALL_QUESTIONS.length}`;

  const savedIds = new Set(Object.keys(state.bookmarks));
  for (const [id, ans] of Object.entries(state.answers)) {
    if (!ans.isCorrect) savedIds.add(id);
  }
  const savedBadge = document.getElementById('savedNavCount');
  if (savedBadge) savedBadge.textContent = String(savedIds.size);
}

function renderSidebar() {
  const listEl = document.getElementById('lessonList');
  const selectEl = document.getElementById('mobileLessonSelect');
  const allBtn = document.getElementById('selectAllLessonsBtn');

  allBtn.textContent = `Tất cả (${ALL_QUESTIONS.length})`;
  allBtn.classList.toggle('is-active', state.selectedLesson === 0);

  listEl.innerHTML = LESSONS.map((lesson) => {
    const qs = ALL_QUESTIONS.filter((q) => q.lesson === lesson.id);
    const done = qs.filter((q) => state.answers[q.id]).length;
    const correct = qs.filter((q) => state.answers[q.id]?.isCorrect).length;
    const pct = qs.length ? Math.round((done / qs.length) * 100) : 0;
    const active = state.selectedLesson === lesson.id ? 'is-active' : '';
    return `
      <li>
        <button class="lesson-item-btn ${active}" data-lesson-id="${lesson.id}" type="button">
          <div class="lesson-item-top">
            <span>${escapeHtml(lesson.code)}</span>
            <span>${done}/${qs.length} (${correct} đúng)</span>
          </div>
          <div class="lesson-item-title">${escapeHtml(lesson.title)}</div>
          <div class="lesson-progress-bar"><div class="lesson-progress-fill" style="width:${pct}%"></div></div>
        </button>
      </li>
    `;
  }).join('');

  selectEl.innerHTML = `<option value="0">Tất cả 12 bài (${ALL_QUESTIONS.length} câu)</option>` +
    LESSONS.map((l) => {
      const cnt = ALL_QUESTIONS.filter((q) => q.lesson === l.id).length;
      return `<option value="${l.id}" ${state.selectedLesson === l.id ? 'selected' : ''}>${escapeHtml(l.code)}: ${escapeHtml(l.title)} (${cnt} câu)</option>`;
    }).join('');
  if (state.selectedLesson === 0) selectEl.value = '0';

  listEl.querySelectorAll('[data-lesson-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedLesson = Number(btn.dataset.lessonId);
      state.singleIndex = 0;
      state.listPage = 0;
      saveState();
      renderPractice();
    });
  });
}

function renderBanner() {
  const banner = document.getElementById('lessonBanner');
  if (state.selectedLesson === 0) {
    const done = Object.keys(state.answers).length;
    const correct = Object.values(state.answers).filter((a) => a.isCorrect).length;
    banner.innerHTML = `
      <div class="banner-head">
        <div>
          <div class="banner-code">Tổng hợp 12 bài Da liễu</div>
          <h2 class="banner-title">Toàn bộ kho câu hỏi (${ALL_QUESTIONS.length} câu)</h2>
          <p class="banner-desc">Ôn tập tổng hợp từ Bài 1 (Sang thương da căn bản) đến Bài 12 (Nấm da).</p>
        </div>
        <div class="banner-stats">
          <span class="stat-pill">Đã làm: ${done}/${ALL_QUESTIONS.length}</span>
          <span class="stat-pill">Đúng: ${correct}</span>
        </div>
      </div>
    `;
    return;
  }

  const lesson = LESSON_MAP.get(state.selectedLesson);
  const qs = ALL_QUESTIONS.filter((q) => q.lesson === lesson.id);
  const done = qs.filter((q) => state.answers[q.id]).length;
  const correct = qs.filter((q) => state.answers[q.id]?.isCorrect).length;

  banner.innerHTML = `
    <div class="banner-head">
      <div>
        <div class="banner-code">${escapeHtml(lesson.code)}</div>
        <h2 class="banner-title">${escapeHtml(lesson.title)}</h2>
        <p class="banner-desc">${escapeHtml(lesson.shortDesc)}</p>
      </div>
      <div class="banner-stats">
        <span class="stat-pill">Đã làm: ${done}/${qs.length}</span>
        <span class="stat-pill">Đúng: ${correct}</span>
      </div>
    </div>
    <details class="banner-details">
      <summary>Xem mục tiêu &amp; trọng tâm ${escapeHtml(lesson.code)}</summary>
      <div class="banner-cols">
        <div>
          <strong>Mục tiêu học tập</strong>
          <ul>${lesson.objectives.map((o) => `<li>${escapeHtml(o)}</li>`).join('')}</ul>
        </div>
        <div>
          <strong>Kiến thức cốt lõi</strong>
          <ul>${lesson.keyPoints.map((k) => `<li>${escapeHtml(k)}</li>`).join('')}</ul>
        </div>
      </div>
    </details>
  `;
}

function buildQuestionCardHtml(q, displayIndex, totalCount, opts = {}) {
  const { reveal = false, examMode = false, examChoice = null } = opts;
  const savedAns = state.answers[q.id];
  const isBookmarked = Boolean(state.bookmarks[q.id]);
  const lesson = LESSON_MAP.get(q.lesson);
  const typeLabel = TYPE_LABELS[q.type] || 'Lý thuyết';
  const badgeClass = `badge-${q.type || 'recall'}`;

  let chosen = null;
  let showFeedback = false;
  if (examMode) {
    chosen = examChoice;
    showFeedback = reveal;
  } else if (savedAns) {
    chosen = savedAns.selected;
    showFeedback = true;
  } else if (reveal) {
    showFeedback = true;
  }

  const optionsHtml = q.options.map((opt, idx) => {
    let cls = '';
    if (showFeedback) {
      if (idx === q.answer) cls = 'is-correct';
      else if (chosen === idx) cls = 'is-wrong';
    } else if (examMode && chosen === idx) {
      cls = 'is-selected';
    }
    const disabled = (!examMode && showFeedback) || (examMode && reveal) ? 'disabled' : '';
    return `
      <button class="option-btn ${cls}" data-qid="${q.id}" data-opt="${idx}" type="button" ${disabled}>
        <span class="option-letter">${LETTERS[idx]}</span>
        <span>${escapeHtml(opt)}</span>
      </button>
    `;
  }).join('');

  const explainHtml = showFeedback ? `
    <div class="explain-box ${chosen === q.answer || (chosen === null && reveal) ? 'is-good' : 'is-bad'}">
      <strong>Đáp án đúng: ${LETTERS[q.answer]}.</strong> ${escapeHtml(q.explanation || '')}
    </div>
  ` : '';

  return `
    <article class="question-card" data-card-qid="${q.id}">
      <div class="q-head">
        <div class="q-meta">
          <span class="q-num">Câu ${displayIndex + 1}/${totalCount}</span>
          <span class="badge badge-lesson">${escapeHtml(lesson ? lesson.code : '')}</span>
          <span class="badge ${badgeClass}">${escapeHtml(typeLabel)}</span>
        </div>
        <button class="bookmark-btn ${isBookmarked ? 'is-saved' : ''}" data-bookmark-qid="${q.id}" type="button">
          ${isBookmarked ? ICON_STAR_FILLED : ICON_STAR_OUTLINE}
          <span>${isBookmarked ? 'Đã lưu' : 'Lưu câu'}</span>
        </button>
      </div>
      <p class="q-stem">${escapeHtml(q.question)}</p>
      <div class="options-list">${optionsHtml}</div>
      ${explainHtml}
    </article>
  `;
}

function attachCardEvents(container, rerenderFn, opts = {}) {
  const { examMode = false } = opts;

  container.querySelectorAll('[data-bookmark-qid]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qid = btn.dataset.bookmarkQid;
      if (state.bookmarks[qid]) delete state.bookmarks[qid];
      else state.bookmarks[qid] = true;
      saveState();
      rerenderFn();
    });
  });

  container.querySelectorAll('.option-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qid = btn.dataset.qid;
      const optIdx = Number(btn.dataset.opt);
      const q = QUESTION_MAP.get(qid);
      if (!q) return;

      if (examMode && state.exam && !state.exam.submitted) {
        state.exam.choices[qid] = optIdx;
        saveState();
        rerenderFn();
        return;
      }

      if (!state.answers[qid]) {
        state.answers[qid] = {
          selected: optIdx,
          isCorrect: optIdx === q.answer,
          ts: Date.now()
        };
        saveState();
        renderSidebar();
        renderBanner();
        rerenderFn();
      }
    });
  });
}

function renderPractice() {
  renderSidebar();
  renderBanner();

  const filtered = getFilteredPracticeQuestions();
  const container = document.getElementById('practiceContainer');
  const listToolbar = document.getElementById('listToolbar');

  document.querySelectorAll('[data-view-mode]').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.viewMode === state.viewMode);
  });

  if (!filtered.length) {
    listToolbar.classList.add('is-hidden');
    container.innerHTML = `<div class="empty-state">Không có câu hỏi nào khớp với bộ lọc hiện tại. Hãy thử đổi trạng thái hoặc từ khóa tìm kiếm.</div>`;
    return;
  }

  if (state.viewMode === 'single') {
    listToolbar.classList.add('is-hidden');
    if (state.singleIndex >= filtered.length) state.singleIndex = 0;
    const q = filtered[state.singleIndex];
    const hasAns = Boolean(state.answers[q.id]);

    const dotsHtml = filtered.map((item, idx) => {
      const ans = state.answers[item.id];
      const cls = [
        idx === state.singleIndex ? 'is-current' : '',
        ans ? (ans.isCorrect ? 'is-correct' : 'is-wrong') : ''
      ].filter(Boolean).join(' ');
      return `<button class="dot-btn ${cls}" data-dot-idx="${idx}" type="button">${idx + 1}</button>`;
    }).join('');

    container.innerHTML = `
      ${buildQuestionCardHtml(q, state.singleIndex, filtered.length)}
      <div class="single-nav">
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn-secondary" id="prevQBtn" type="button" ${state.singleIndex === 0 ? 'disabled' : ''}>← Câu trước (P)</button>
          <button class="btn-primary" id="nextQBtn" type="button" ${state.singleIndex >= filtered.length - 1 ? 'disabled' : ''}>Câu tiếp (N) →</button>
        </div>
        ${hasAns ? `<button class="btn-subtle btn-sm" id="retrySingleBtn" type="button">Làm lại câu này</button>` : ''}
      </div>
      <div class="dot-nav">${dotsHtml}</div>
      <div class="kbd-hint">Phím tắt: <kbd>1</kbd>–<kbd>4</kbd> chọn đáp án · <kbd>N</kbd> câu tiếp · <kbd>P</kbd> câu trước · <kbd>S</kbd> lưu câu</div>
    `;

    attachCardEvents(container, renderPractice);

    container.querySelector('#prevQBtn')?.addEventListener('click', () => {
      if (state.singleIndex > 0) {
        state.singleIndex -= 1;
        saveState();
        renderPractice();
      }
    });
    container.querySelector('#nextQBtn')?.addEventListener('click', () => {
      if (state.singleIndex < filtered.length - 1) {
        state.singleIndex += 1;
        saveState();
        renderPractice();
      }
    });
    container.querySelector('#retrySingleBtn')?.addEventListener('click', () => {
      delete state.answers[q.id];
      saveState();
      renderPractice();
    });
    container.querySelectorAll('[data-dot-idx]').forEach((d) => {
      d.addEventListener('click', () => {
        state.singleIndex = Number(d.dataset.dotIdx);
        saveState();
        renderPractice();
      });
    });
  } else {
    listToolbar.classList.remove('is-hidden');
    const totalPages = Math.max(1, Math.ceil(filtered.length / LIST_PAGE_SIZE));
    if (state.listPage >= totalPages) state.listPage = 0;
    const start = state.listPage * LIST_PAGE_SIZE;
    const slice = filtered.slice(start, start + LIST_PAGE_SIZE);

    const cardsHtml = slice.map((q, idx) =>
      buildQuestionCardHtml(q, start + idx, filtered.length, { reveal: state.revealAllList })
    ).join('');

    const pagerHtml = totalPages > 1 ? `
      <div class="single-nav">
        <button class="btn-secondary btn-sm" id="prevPageBtn" type="button" ${state.listPage === 0 ? 'disabled' : ''}>← Trang trước</button>
        <span class="muted-text">Trang ${state.listPage + 1} / ${totalPages}</span>
        <button class="btn-secondary btn-sm" id="nextPageBtn" type="button" ${state.listPage >= totalPages - 1 ? 'disabled' : ''}>Trang sau →</button>
      </div>
    ` : '';

    container.innerHTML = cardsHtml + pagerHtml;
    attachCardEvents(container, renderPractice);

    container.querySelector('#prevPageBtn')?.addEventListener('click', () => {
      state.listPage -= 1; saveState(); renderPractice();
    });
    container.querySelector('#nextPageBtn')?.addEventListener('click', () => {
      state.listPage += 1; saveState(); renderPractice();
    });
  }
}

/* ---------------- TAB 2: THI THỬ ---------------- */
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startExam(title, pool, count, minutes) {
  const picked = shuffleArray(pool).slice(0, Math.min(count, pool.length));
  if (!picked.length) return;
  state.exam = {
    title,
    qIds: picked.map((q) => q.id),
    choices: {},
    secondsLeft: minutes * 60,
    submitted: false
  };
  saveState();
  startExamTimer();
  renderExam();
}

function startExamTimer() {
  if (examTimerId) clearInterval(examTimerId);
  if (!state.exam || state.exam.submitted) return;
  examTimerId = setInterval(() => {
    if (!state.exam || state.exam.submitted) {
      clearInterval(examTimerId);
      return;
    }
    state.exam.secondsLeft -= 1;
    if (state.exam.secondsLeft <= 0) {
      state.exam.secondsLeft = 0;
      submitExam();
      return;
    }
    const timerEl = document.getElementById('examTimerDisplay');
    if (timerEl) timerEl.textContent = formatTime(state.exam.secondsLeft);
    if (state.exam.secondsLeft % 5 === 0) saveState();
  }, 1000);
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function submitExam() {
  if (!state.exam) return;
  state.exam.submitted = true;
  if (examTimerId) clearInterval(examTimerId);
  for (const qid of state.exam.qIds) {
    const chosen = state.exam.choices[qid];
    const q = QUESTION_MAP.get(qid);
    if (q && chosen !== undefined && !state.answers[qid]) {
      state.answers[qid] = { selected: chosen, isCorrect: chosen === q.answer, ts: Date.now() };
    }
  }
  saveState();
  renderSidebar();
  renderExam();
}

function renderExam() {
  const container = document.getElementById('examContainer');

  if (!state.exam) {
    const presets = [
      { id: 'std', title: 'Đề tổng hợp chuẩn (50 câu)', desc: 'Ngẫu nhiên từ toàn bộ 12 bài Da liễu · Thời gian 45 phút.', count: 50, mins: 45, pool: ALL_QUESTIONS },
      { id: 'fast', title: 'Đề ôn nhanh (25 câu)', desc: 'Kiểm tra tốc độ phản xạ lâm sàng · Thời gian 20 phút.', count: 25, mins: 20, pool: ALL_QUESTIONS },
      { id: 'inflam', title: 'Bệnh da viêm & Dị ứng (30 câu)', desc: 'Bài 1–3, 5, 7 (Sang thương, VDCĐ, VDTX, Vảy nến, Mày đay) · 25 phút.', count: 30, mins: 25, pool: ALL_QUESTIONS.filter((q) => [1, 2, 3, 5, 7].includes(q.lesson)) },
      { id: 'infect', title: 'Nhiễm trùng da & LTQĐTD (30 câu)', desc: 'Bài 4, 6, 9–12 (Ghẻ, Zona, Lậu, Phong, Giang mai, Nấm) · 25 phút.', count: 30, mins: 25, pool: ALL_QUESTIONS.filter((q) => [4, 6, 9, 10, 11, 12].includes(q.lesson)) }
    ];

    container.innerHTML = `
      <div class="exam-setup-grid">
        ${presets.map((p) => `
          <article class="exam-preset-card">
            <h3>${escapeHtml(p.title)}</h3>
            <p class="muted-text">${escapeHtml(p.desc)}</p>
            <button class="btn-primary btn-sm" data-preset-id="${p.id}" type="button">Bắt đầu thi</button>
          </article>
        `).join('')}
      </div>

      <section class="card-panel">
        <h3 class="panel-title">Tùy chỉnh đề thi theo bài học</h3>
        <div class="filter-controls" style="margin-top:10px">
          <select id="customExamLesson" class="select-input">
            <option value="0">Tất cả 12 bài (${ALL_QUESTIONS.length} câu)</option>
            ${LESSONS.map((l) => `<option value="${l.id}">${escapeHtml(l.code)}: ${escapeHtml(l.title)}</option>`).join('')}
          </select>
          <select id="customExamCount" class="select-input">
            <option value="15">15 câu (15 phút)</option>
            <option value="25" selected>25 câu (20 phút)</option>
            <option value="40">40 câu (35 phút)</option>
          </select>
          <button class="btn-primary" id="startCustomExamBtn" type="button">Tạo đề thi</button>
        </div>
      </section>
    `;

    container.querySelectorAll('[data-preset-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = presets.find((x) => x.id === btn.dataset.presetId);
        if (p) startExam(p.title, p.pool, p.count, p.mins);
      });
    });

    container.querySelector('#startCustomExamBtn').addEventListener('click', () => {
      const lid = Number(container.querySelector('#customExamLesson').value);
      const cnt = Number(container.querySelector('#customExamCount').value);
      const mins = cnt === 15 ? 15 : cnt === 25 ? 20 : 35;
      const pool = lid === 0 ? ALL_QUESTIONS : ALL_QUESTIONS.filter((q) => q.lesson === lid);
      const title = lid === 0 ? `Đề tổng hợp (${cnt} câu)` : `${LESSON_MAP.get(lid).code}: ${LESSON_MAP.get(lid).title}`;
      startExam(title, pool, cnt, mins);
    });
    return;
  }

  const ex = state.exam;
  const qs = ex.qIds.map((id) => QUESTION_MAP.get(id)).filter(Boolean);
  const answeredCount = qs.filter((q) => ex.choices[q.id] !== undefined).length;

  let resultBanner = '';
  if (ex.submitted) {
    const correctCount = qs.filter((q) => ex.choices[q.id] === q.answer).length;
    const score10 = ((correctCount / qs.length) * 10).toFixed(1);
    resultBanner = `
      <div class="card-panel" style="margin-bottom:14px">
        <div class="result-score-row">
          <span class="result-num">Kết quả: <strong>${correctCount}/${qs.length}</strong> câu đúng (${score10}/10 điểm)</span>
          <span class="result-badge ${Number(score10) >= 5 ? 'is-good' : 'is-bad'}">${Number(score10) >= 8 ? 'Xuất sắc' : Number(score10) >= 5 ? 'Đạt' : 'Cần ôn thêm'}</span>
        </div>
      </div>
    `;
  }

  container.innerHTML = `
    <div class="exam-bar">
      <div>
        <strong>${escapeHtml(ex.title)}</strong>
        <div class="muted-text">Đã chọn: ${answeredCount}/${qs.length} câu</div>
      </div>
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
        <span class="exam-timer" id="examTimerDisplay">${ex.submitted ? 'Đã nộp bài' : formatTime(ex.secondsLeft)}</span>
        ${ex.submitted
          ? `<button class="btn-primary btn-sm" id="exitExamBtn" type="button">Làm đề khác</button>`
          : `<button class="btn-primary btn-sm" id="submitExamBtn" type="button">Nộp bài</button>
             <button class="btn-subtle btn-sm" id="exitExamBtn" type="button">Hủy đề</button>`
        }
      </div>
    </div>
    ${resultBanner}
    ${qs.map((q, idx) => buildQuestionCardHtml(q, idx, qs.length, {
      examMode: true,
      reveal: ex.submitted,
      examChoice: ex.choices[q.id] ?? null
    })).join('')}
  `;

  attachCardEvents(container, renderExam, { examMode: true });
  container.querySelector('#submitExamBtn')?.addEventListener('click', submitExam);
  container.querySelector('#exitExamBtn')?.addEventListener('click', () => {
    if (examTimerId) clearInterval(examTimerId);
    state.exam = null;
    saveState();
    renderExam();
  });
}

/* ---------------- TAB 4: CÂU SAI & ĐÃ LƯU ---------------- */
function renderSaved() {
  const container = document.getElementById('savedContainer');
  const wrongQs = ALL_QUESTIONS.filter((q) => state.answers[q.id] && !state.answers[q.id].isCorrect);
  const bookmarkedQs = ALL_QUESTIONS.filter((q) => state.bookmarks[q.id]);

  const combinedMap = new Map();
  for (const q of wrongQs) combinedMap.set(q.id, q);
  for (const q of bookmarkedQs) combinedMap.set(q.id, q);
  const list = [...combinedMap.values()];

  if (!list.length) {
    container.innerHTML = `<div class="empty-state">Bạn chưa có câu làm sai hoặc câu đã đánh dấu nào.</div>`;
    return;
  }

  container.innerHTML = `
    <div class="list-toolbar">
      <span>Tổng cộng <strong>${list.length}</strong> câu (${wrongQs.length} câu sai · ${bookmarkedQs.length} câu đã lưu)</span>
      <button class="btn-subtle btn-sm" id="retryAllWrongBtn" type="button">Xóa trạng thái câu sai để làm lại</button>
    </div>
    ${list.map((q, idx) => buildQuestionCardHtml(q, idx, list.length)).join('')}
  `;

  attachCardEvents(container, renderSaved);
  container.querySelector('#retryAllWrongBtn')?.addEventListener('click', () => {
    for (const q of wrongQs) delete state.answers[q.id];
    saveState();
    renderSidebar();
    renderSaved();
  });
}

/* ---------------- TABS, THEME, MODALS, PWA ---------------- */
function switchTab(tabName) {
  state.activeTab = tabName;
  saveState();
  document.querySelectorAll('.nav-btn').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.tab === tabName);
  });
  document.querySelectorAll('.tab-panel').forEach((p) => {
    p.classList.toggle('is-active', p.id === `tab-${tabName}`);
  });
  if (tabName === 'practice') renderPractice();
  else if (tabName === 'exam') renderExam();
  else if (tabName === 'cram') {
    const cramEl = document.getElementById('cramContainer');
    if (!cramEl.dataset.rendered) {
      renderDermatologyTools(cramEl, openImageModal);
      cramEl.dataset.rendered = '1';
    }
  } else if (tabName === 'saved') renderSaved();
}

function openImageModal(src, caption) {
  const modal = document.getElementById('imageModal');
  const img = document.getElementById('imageModalImg');
  const cap = document.getElementById('imageModalCaption');
  img.src = src;
  img.alt = caption || '';
  cap.textContent = caption || 'Hình ảnh giáo trình';
  modal.classList.remove('is-hidden');
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_KEY, theme);
  const meta = document.getElementById('metaThemeColor');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#0e1116' : '#f7f6f4');
  const iconEl = document.getElementById('themeIcon');
  const labelEl = document.getElementById('themeLabel');
  if (iconEl) iconEl.innerHTML = theme === 'dark' ? ICON_SUN : ICON_MOON;
  if (labelEl) labelEl.textContent = theme === 'dark' ? 'Sáng' : 'Tối';
}

function initBackupModal() {
  const modal = document.getElementById('backupModal');
  const openBtn = document.getElementById('backupBtn');
  const closeBtn = document.getElementById('closeBackupModal');
  const statusMsg = document.getElementById('backupStatusMsg');

  function showStatus(msg) {
    statusMsg.textContent = msg;
    statusMsg.classList.remove('is-hidden');
  }

  openBtn.addEventListener('click', () => {
    const done = Object.keys(state.answers).length;
    const correct = Object.values(state.answers).filter((a) => a.isCorrect).length;
    const saved = Object.keys(state.bookmarks).length;
    document.getElementById('modalStatsSummary').innerHTML = `
      <div class="modal-stat-box"><strong>${done}</strong><div class="muted-text">Đã làm</div></div>
      <div class="modal-stat-box"><strong>${correct}</strong><div class="muted-text">Làm đúng</div></div>
      <div class="modal-stat-box"><strong>${saved}</strong><div class="muted-text">Đã lưu</div></div>
    `;
    statusMsg.classList.add('is-hidden');
    modal.classList.remove('is-hidden');
  });

  closeBtn.addEventListener('click', () => modal.classList.add('is-hidden'));

  document.getElementById('exportProgressBtn').addEventListener('click', () => {
    const payload = JSON.stringify({ answers: state.answers, bookmarks: state.bookmarks }, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `da-lieu-tien-do-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showStatus('Đã tải file sao lưu tiến độ (.json).');
  });

  document.getElementById('importProgressInput').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      state.answers = data.answers || {};
      state.bookmarks = data.bookmarks || {};
      saveState();
      switchTab(state.activeTab);
      showStatus('Đã khôi phục tiến độ thành công!');
    } catch {
      showStatus('File sao lưu không hợp lệ.');
    }
  });

  document.getElementById('copyTransferCodeBtn').addEventListener('click', async () => {
    const code = btoa(unescape(encodeURIComponent(JSON.stringify({ answers: state.answers, bookmarks: state.bookmarks }))));
    document.getElementById('transferCodeInput').value = code;
    try {
      await navigator.clipboard.writeText(code);
      showStatus('Đã sao chép mã tiến độ vào bộ nhớ tạm.');
    } catch {
      showStatus('Đã tạo mã tiến độ trong ô nhập liệu.');
    }
  });

  document.getElementById('applyTransferCodeBtn').addEventListener('click', () => {
    const raw = document.getElementById('transferCodeInput').value.trim();
    if (!raw) return;
    try {
      const data = JSON.parse(decodeURIComponent(escape(atob(raw))));
      state.answers = data.answers || {};
      state.bookmarks = data.bookmarks || {};
      saveState();
      switchTab(state.activeTab);
      showStatus('Đã áp dụng mã chuyển tiến độ!');
    } catch {
      showStatus('Mã tiến độ không hợp lệ.');
    }
  });

  document.getElementById('clearAllProgressBtn').addEventListener('click', () => {
    state.answers = {};
    state.bookmarks = {};
    state.exam = null;
    saveState();
    switchTab(state.activeTab);
    showStatus('Đã xóa toàn bộ tiến độ trên trình duyệt này.');
  });
}

function init() {
  document.getElementById('brandSub').textContent = `12 bài trọng tâm · ${ALL_QUESTIONS.length} câu hỏi`;

  const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
  applyTheme(currentTheme);

  document.getElementById('themeToggleBtn').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });

  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.getElementById('selectAllLessonsBtn').addEventListener('click', () => {
    state.selectedLesson = 0; state.singleIndex = 0; state.listPage = 0;
    saveState(); renderPractice();
  });

  document.getElementById('mobileLessonSelect').addEventListener('change', (e) => {
    state.selectedLesson = Number(e.target.value);
    state.singleIndex = 0; state.listPage = 0;
    saveState(); renderPractice();
  });

  document.getElementById('searchInput').value = state.searchQuery;
  document.getElementById('searchInput').addEventListener('input', (e) => {
    state.searchQuery = e.target.value; state.singleIndex = 0; state.listPage = 0;
    saveState(); renderPractice();
  });

  document.getElementById('filterType').value = state.typeFilter;
  document.getElementById('filterType').addEventListener('change', (e) => {
    state.typeFilter = e.target.value; state.singleIndex = 0; state.listPage = 0;
    saveState(); renderPractice();
  });

  document.getElementById('filterStatus').value = state.statusFilter;
  document.getElementById('filterStatus').addEventListener('change', (e) => {
    state.statusFilter = e.target.value; state.singleIndex = 0; state.listPage = 0;
    saveState(); renderPractice();
  });

  document.querySelectorAll('[data-view-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.viewMode = btn.dataset.viewMode;
      saveState(); renderPractice();
    });
  });

  document.getElementById('revealAllListToggle').checked = state.revealAllList;
  document.getElementById('revealAllListToggle').addEventListener('change', (e) => {
    state.revealAllList = e.target.checked;
    saveState(); renderPractice();
  });

  document.getElementById('resetScopeBtn').addEventListener('click', () => {
    const filtered = getFilteredPracticeQuestions();
    for (const q of filtered) delete state.answers[q.id];
    saveState(); renderPractice();
  });

  // Keyboard shortcuts in single mode
  document.addEventListener('keydown', (e) => {
    if (state.activeTab !== 'practice' || state.viewMode !== 'single') return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    const key = e.key.toLowerCase();
    if (key === 'n') document.getElementById('nextQBtn')?.click();
    else if (key === 'p') document.getElementById('prevQBtn')?.click();
    else if (key === 's') document.querySelector('[data-bookmark-qid]')?.click();
    else if (['1', '2', '3', '4'].includes(key)) {
      const idx = Number(key) - 1;
      document.querySelectorAll('.option-btn')[idx]?.click();
    }
  });

  // Modals
  initBackupModal();
  document.getElementById('closeImageModal').addEventListener('click', () => {
    document.getElementById('imageModal').classList.add('is-hidden');
  });

  const installModal = document.getElementById('installModal');
  let deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
  });
  document.getElementById('installAppBtn').addEventListener('click', async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
    } else {
      installModal.classList.remove('is-hidden');
    }
  });
  document.getElementById('closeInstallModal').addEventListener('click', () => installModal.classList.add('is-hidden'));
  document.getElementById('okInstallModal').addEventListener('click', () => installModal.classList.add('is-hidden'));

  // Service Worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  updateHeaderStats();
  if (state.exam && !state.exam.submitted) startExamTimer();
  switchTab(state.activeTab || 'practice');
}

init();
