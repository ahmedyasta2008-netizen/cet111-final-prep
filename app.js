// =========================================================================
// CET111 Final Exam Prep — Interactive Quiz Engine & Exam Simulator
// =========================================================================

const STORAGE_KEY = "cet111_final_prep_v1";
const THEME_KEY = "cet111_theme_v1";

// Persistent state
let progress = loadProgress();

// Practice session state
let practiceList = [];
let practiceIdx = 0;
let practiceAnswers = {}; // qId -> chosenIdx (current session)
let writtenDrafts = {}; // qId -> user's typed code
let writtenGrades = {}; // qId -> last grade result object
let sessionCorrect = 0;
let sessionWrong = 0;
let sessionStreak = 0;
let currentLectureFilter = "all";
let currentTagFilter = "all";
let mistakesOnlyMode = false;

// Exam state
let examQuestions = [];
let examIdx = 0;
let examAnswers = {}; // index -> chosenIdx
let examTimerInterval = null;
let examSecondsLeft = 0;

// Helpers
function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        solved: parsed.solved || {}, // qId -> true (last correct) / false (last wrong)
        mistakes: parsed.mistakes || [], // array of qId
        writtenMastered: parsed.writtenMastered || [] // array of written qId
      };
    }
  } catch (_) {}
  return { solved: {}, mistakes: [], writtenMastered: [] };
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (_) {}
  updateGlobalStats();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getLectureLabel(lecId) {
  const found = LECTURES_META.find(l => l.id === lecId);
  return found ? `${found.label}: ${found.title}` : lecId;
}

function getTypeLabel(type) {
  const map = {
    output: "💻 Find Output",
    error: "🐛 Find Error",
    concept: "📖 مفاهيم ومقارنات",
    written: "✍️ مقالي / كتابة كود"
  };
  return map[type] || type;
}

// ================= NAVIGATION & THEME =================
function switchView(viewName) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  const target = document.getElementById(`view-${viewName}`);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.view === viewName);
  });

  if (viewName === "home") {
    renderHome();
  } else if (viewName === "mistakes") {
    renderMistakesView();
  } else if (viewName === "practice" && practiceList.length === 0) {
    applyPracticeFilters();
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY) || "dark";
  applyTheme(saved);
  document.getElementById("themeToggle").addEventListener("click", () => {
    const isLight = document.body.classList.contains("theme-light");
    const next = isLight ? "dark" : "light";
    applyTheme(next);
    localStorage.setItem(THEME_KEY, next);
  });
}

function applyTheme(mode) {
  const btn = document.getElementById("themeToggle");
  if (mode === "light") {
    document.body.classList.remove("theme-dark");
    document.body.classList.add("theme-light");
    btn.textContent = "🌙";
  } else {
    document.body.classList.remove("theme-light");
    document.body.classList.add("theme-dark");
    btn.textContent = "☀️";
  }
}

// ================= GLOBAL STATS & HOME =================
function updateGlobalStats() {
  const total = QUESTIONS.length;
  const solvedEntries = Object.entries(progress.solved);
  const solvedCount = solvedEntries.length;
  const correctCount = solvedEntries.filter(([, ok]) => ok === true).length;
  const acc = solvedCount > 0 ? Math.round((correctCount / solvedCount) * 100) : 0;
  const mistakesCount = progress.mistakes.length;

  document.getElementById("statTotalQ").textContent = total;
  document.getElementById("statSolved").textContent = solvedCount;
  document.getElementById("statAccuracy").textContent = `${acc}%`;
  document.getElementById("statMistakes").textContent = mistakesCount;
  document.getElementById("mistakesCountBadge").textContent = mistakesCount;
}

function renderHome() {
  updateGlobalStats();
  const grid = document.getElementById("lecturesGrid");
  grid.innerHTML = "";

  LECTURES_META.forEach(lec => {
    const qs = QUESTIONS.filter(q => q.lecture === lec.id);
    const solvedInLec = qs.filter(q => progress.solved[q.id] === true).length;
    const writtenInLec = qs.filter(q => q.type === "written").length;
    const tricksInLec = qs.filter(q => q.trick).length;
    const pct = qs.length ? Math.round((solvedInLec / qs.length) * 100) : 0;

    const card = document.createElement("div");
    card.className = "lecture-card";
    card.innerHTML = `
      <div class="lec-top">
        <span class="lec-tag">${lec.label}</span>
        <span class="lec-count">${qs.length} سؤال${writtenInLec ? ` • ✍️ ${writtenInLec} مقالي` : ` • 🔥 ${tricksInLec} تريكة`}</span>
      </div>
      <h4>${escapeHtml(lec.title)}</h4>
      <p>${escapeHtml(lec.desc)}</p>
      <div class="lec-bar"><div class="lec-bar-fill" style="width:${pct}%"></div></div>
      <div class="muted" style="font-size:0.78rem; display:flex; justify-content:space-between;">
        <span>أتقنت: ${solvedInLec} / ${qs.length}</span>
        <span>${pct}%</span>
      </div>
    `;
    card.addEventListener("click", () => {
      mistakesOnlyMode = false;
      currentLectureFilter = lec.id;
      currentTagFilter = "all";
      document.getElementById("lectureFilter").value = lec.id;
      syncTagChips();
      applyPracticeFilters();
      switchView("practice");
    });
    grid.appendChild(card);
  });
}

// ================= PRACTICE MODE =================
function populateLectureDropdown() {
  const sel = document.getElementById("lectureFilter");
  sel.innerHTML = `<option value="all">كل المحاضرات (${QUESTIONS.length} سؤال)</option>`;
  LECTURES_META.forEach(lec => {
    const count = QUESTIONS.filter(q => q.lecture === lec.id).length;
    const opt = document.createElement("option");
    opt.value = lec.id;
    opt.textContent = `${lec.label}: ${lec.title} (${count})`;
    sel.appendChild(opt);
  });
}

function syncTagChips() {
  document.querySelectorAll("#tagFilters .chip").forEach(ch => {
    ch.classList.toggle("active", ch.dataset.filter === currentTagFilter);
  });
}

function applyPracticeFilters(doShuffle = false) {
  let filtered = [...QUESTIONS];

  if (mistakesOnlyMode) {
    filtered = filtered.filter(q => progress.mistakes.includes(q.id));
  } else {
    if (currentLectureFilter !== "all") {
      filtered = filtered.filter(q => q.lecture === currentLectureFilter);
    }
    if (currentTagFilter === "trick") filtered = filtered.filter(q => q.trick);
    else if (currentTagFilter === "repeated") filtered = filtered.filter(q => q.repeated);
    else if (currentTagFilter === "written") filtered = filtered.filter(q => q.type === "written");
    else if (currentTagFilter === "output") filtered = filtered.filter(q => q.type === "output");
    else if (currentTagFilter === "error") filtered = filtered.filter(q => q.type === "error");
    else if (currentTagFilter === "concept") filtered = filtered.filter(q => q.type === "concept");
    else if (currentTagFilter === "unanswered") filtered = filtered.filter(q => !(q.id in progress.solved));
  }

  if (doShuffle) filtered = shuffleArray(filtered);

  practiceList = filtered;
  practiceIdx = 0;
  practiceAnswers = {};
  sessionCorrect = 0;
  sessionWrong = 0;
  sessionStreak = 0;
  renderPracticeQuestion();
}

function renderPracticeQuestion() {
  const container = document.getElementById("practiceQuizContainer");
  const controls = document.getElementById("practiceControls");

  document.getElementById("sessionCorrect").textContent = sessionCorrect;
  document.getElementById("sessionWrong").textContent = sessionWrong;
  document.getElementById("sessionStreak").textContent = sessionStreak;

  if (practiceList.length === 0) {
    document.getElementById("qCounter").textContent = "لا توجد أسئلة مطابقة";
    document.getElementById("progressFill").style.width = "0%";
    controls.classList.add("hidden");
    container.innerHTML = `
      <div class="empty-state">
        <h3>🎉 مفيش أسئلة في الفلتر ده حالياً!</h3>
        <p style="margin-top:8px;">جرّب تختار فلتر تاني أو اضغط "الكل" عشان تعرض كل الأسئلة.</p>
      </div>
    `;
    return;
  }

  controls.classList.remove("hidden");
  const q = practiceList[practiceIdx];
  const chosen = practiceAnswers[q.id];
  const answered = chosen !== undefined;

  document.getElementById("qCounter").textContent =
    `${mistakesOnlyMode ? "🔁 مراجعة الأخطاء — " : ""}سؤال ${practiceIdx + 1} من ${practiceList.length}`;
  document.getElementById("progressFill").style.width =
    `${Math.round(((practiceIdx + 1) / practiceList.length) * 100)}%`;

  document.getElementById("btnPrevQ").disabled = practiceIdx === 0;
  document.getElementById("btnNextQ").textContent =
    practiceIdx === practiceList.length - 1 ? "إنهاء الجلسة ✓" : "التالي ←";

  container.innerHTML = buildQuestionCardHTML(q, chosen, answered, "practice");

  // Bind interactions (Written vs MCQ)
  if (q.type === "written") {
    const editor = container.querySelector(".code-editor");
    const gradeBtn = container.querySelector(".btn-grade-code");
    const hintBtn = container.querySelector(".btn-toggle-hint");
    const hintBox = container.querySelector(".written-hint-box");
    const solBtn = container.querySelector(".btn-toggle-sol");
    const solBox = container.querySelector(".written-solution-box");

    if (editor) {
      if (writtenDrafts[q.id]) editor.value = writtenDrafts[q.id];
      editor.addEventListener("input", () => {
        writtenDrafts[q.id] = editor.value;
      });
      editor.addEventListener("keydown", e => {
        if (e.key === "Tab") {
          e.preventDefault();
          const start = editor.selectionStart;
          const end = editor.selectionEnd;
          editor.value = editor.value.substring(0, start) + "    " + editor.value.substring(end);
          editor.selectionStart = editor.selectionEnd = start + 4;
          writtenDrafts[q.id] = editor.value;
        }
      });
    }
    if (gradeBtn && editor) {
      gradeBtn.addEventListener("click", () => {
        writtenDrafts[q.id] = editor.value;
        const result = gradeWrittenCode(q, editor.value);
        if (result.empty) {
          alert("اكتب الكود بتاعك في المربع الأول عشان أصححهولك!");
          editor.focus();
          return;
        }
        writtenGrades[q.id] = result;
        handleWrittenSelfGrade(q, result.score >= 80);
      });
    }
    if (hintBtn && hintBox) {
      hintBtn.addEventListener("click", () => hintBox.classList.toggle("hidden"));
    }
    if (solBtn && solBox) {
      solBtn.addEventListener("click", () => {
        solBox.classList.toggle("hidden");
        solBtn.textContent = solBox.classList.contains("hidden")
          ? "📖 عرض الإجابة النموذجية والشرح"
          : "▲ إخفاء الإجابة النموذجية";
      });
    }
    const btnPass = container.querySelector(".btn-written-pass");
    const btnFail = container.querySelector(".btn-written-fail");
    if (btnPass) {
      btnPass.addEventListener("click", () => handleWrittenSelfGrade(q, true));
    }
    if (btnFail) {
      btnFail.addEventListener("click", () => handleWrittenSelfGrade(q, false));
    }
  } else if (!answered) {
    container.querySelectorAll(".option-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        handlePracticeAnswer(q, Number(btn.dataset.idx));
      });
    });
  } else {
    const toggleBtn = container.querySelector(".toggle-exp-btn");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const expEl = container.querySelector(".exp-details-collapsible");
        if (expEl) {
          expEl.classList.toggle("hidden");
          toggleBtn.textContent = expEl.classList.contains("hidden")
            ? "📖 عرض الشرح الكامل والقاعدة الذهبية"
            : "▲ إخفاء الشرح";
        }
      });
    }
  }
}

function handleWrittenSelfGrade(q, isCorrect) {
  const prev = practiceAnswers[q.id];
  if (prev === undefined) {
    if (isCorrect) {
      sessionCorrect++;
      sessionStreak++;
    } else {
      sessionWrong++;
      sessionStreak = 0;
    }
  }
  practiceAnswers[q.id] = isCorrect ? "pass" : "fail";
  if (isCorrect) {
    progress.solved[q.id] = true;
    progress.mistakes = progress.mistakes.filter(id => id !== q.id);
  } else {
    progress.solved[q.id] = false;
    if (!progress.mistakes.includes(q.id)) {
      progress.mistakes.push(q.id);
    }
  }
  saveProgress();
  renderPracticeQuestion();
}

function handlePracticeAnswer(q, chosenIdx) {
  practiceAnswers[q.id] = chosenIdx;
  const isCorrect = chosenIdx === q.answer;

  if (isCorrect) {
    sessionCorrect++;
    sessionStreak++;
    progress.solved[q.id] = true;
    // Remove from mistakes if previously missed
    progress.mistakes = progress.mistakes.filter(id => id !== q.id);
  } else {
    sessionWrong++;
    sessionStreak = 0;
    progress.solved[q.id] = false;
    if (!progress.mistakes.includes(q.id)) {
      progress.mistakes.push(q.id);
    }
  }

  saveProgress();
  renderPracticeQuestion();
}

function buildQuestionCardHTML(q, chosenIdx, isRevealed, mode) {
  const badges = `
    <div class="q-badges">
      <span class="q-badge badge-lec">${escapeHtml(getLectureLabel(q.lecture))}</span>
      <span class="q-badge badge-type">${getTypeLabel(q.type)}</span>
      ${q.marks ? `<span class="q-badge badge-type">📊 ${escapeHtml(q.marks)}</span>` : ""}
      ${q.trick ? '<span class="q-badge badge-trick">🔥 تريكة امتحان</span>' : ""}
      ${q.repeated ? '<span class="q-badge badge-repeated">🔁 متكرر ومهم</span>' : ""}
    </div>
  `;

  const codeBlock = q.code ? `<pre class="q-code">${escapeHtml(q.code)}</pre>` : "";

  // ===== WRITTEN / CODING QUESTION CARD (INLINE WITH MCQ!) =====
  if (q.type === "written") {
    const rubricHtml = (q.rubric || []).map(r => `<li>✔️ ${escapeHtml(r)}</li>`).join("");
    const lastGrade = mode !== "review" ? writtenGrades[q.id] : null;
    // Automatically expand model answer if graded < 100% or in review mode
    const showSolDefault = mode === "review" || (lastGrade && lastGrade.score < 100);
    const statusBadge = chosenIdx === "pass"
      ? '<span class="score-pill" style="margin-right:auto;">✅ ممتاز (ناجح)</span>'
      : chosenIdx === "fail"
        ? '<span class="score-pill wrong" style="margin-right:auto;">❌ محفوظ في أخطائي للمراجعة</span>'
        : "";

    let gradeReportHtml = "";
    if (lastGrade && !lastGrade.empty) {
      const sc = lastGrade.score;
      const tierCls = sc >= 80 ? "grade-high" : sc >= 50 ? "grade-mid" : "grade-low";
      const barColor = sc >= 80 ? "var(--green)" : sc >= 50 ? "var(--amber)" : "var(--red)";
      const verdict = sc === 100
        ? "🏆 كودك صح 100%! عبقري!"
        : sc >= 80
          ? "✅ كودك صح بنسبة ممتازة! (اختصارك مقبول تماماً)"
          : sc >= 50
            ? "⚠️ قريب جداً! شوف النقط اللي ناقصة تحت:"
            : "❌ فيه أخطاء أو خطوات ناقصة — راجع الشرح والكود النموذجي تحت:";

      const checksHtml = lastGrade.checks.map(ch => `
        <li>
          <span>${ch.pass ? "✅" : "❌"} ${escapeHtml(ch.label)}</span>
          <strong style="direction:ltr; color:${ch.pass ? "var(--green)" : "var(--red)"};">${ch.pass ? `+${ch.weight}%` : `0 / ${ch.weight}%`}</strong>
        </li>
      `).join("");

      const allWarnings = [...lastGrade.syntaxIssues, ...lastGrade.trapWarnings];
      const warningsHtml = allWarnings.length > 0
        ? `<div class="grade-warnings">${allWarnings.map(w => `<div>${escapeHtml(w)}</div>`).join("")}</div>`
        : "";

      gradeReportHtml = `
        <div class="grade-report-box ${tierCls}">
          <div class="grade-report-header">
            <strong>${verdict}</strong>
            <span class="grade-pct" style="color:${barColor};">${sc}%</span>
          </div>
          <div class="grade-bar-track">
            <div class="grade-bar-fill" style="width:${sc}%; background:${barColor};"></div>
          </div>
          <ul class="grade-checks">${checksHtml}</ul>
          ${warningsHtml}
        </div>
      `;
    }

    return `
      <div class="question-card">
        ${badges}
        <div class="translate-hint">🌐 مرّر الماوس أو اضغط على أي كلمة إنجليزي في السؤال لترجمتها فوراً</div>
        ${q.title ? `<div class="written-title">${escapeHtml(q.title)}</div>` : ""}
        <div class="q-text" dir="ltr">${wrapTranslatableWords(q.question)}</div>
        ${codeBlock}
        ${mode !== "review" ? `<textarea class="code-editor" placeholder="# Write your Python code here (short or long way — both are accepted! Tab = 4 spaces)"></textarea>` : ""}

        ${mode !== "review" ? `
          <div class="written-actions">
            <button class="btn btn-primary btn-sm btn-grade-code">🧪 صحّح الكود واعرف النسبة %</button>
            <button class="btn btn-outline btn-sm btn-toggle-sol">${showSolDefault ? "▲ إخفاء الإجابة النموذجية" : "📖 عرض الإجابة النموذجية والشرح"}</button>
            <button class="btn btn-outline btn-sm btn-toggle-hint">💡 تلميح (Hint)</button>
            ${statusBadge}
          </div>
          <div class="written-hint-box hidden"><strong>💡 تلميح:</strong> ${escapeHtml(q.hint || "")}</div>
          ${gradeReportHtml}
        ` : ""}

        <div class="written-solution-box ${showSolDefault ? "" : "hidden"}">
          <div class="exp-header">
            <h5 style="margin:0;">✅ الإجابة النموذجية (Model Answer):</h5>
            <span class="exp-source">📌 ${escapeHtml(q.source)}</span>
          </div>
          <pre class="q-code">${escapeHtml(q.modelAnswer)}</pre>

          <h5>🖥️ الناتج المتوقع (Expected Output):</h5>
          <pre class="q-code">${escapeHtml(q.expectedOutput)}</pre>

          ${rubricHtml ? `<h5>📊 توزيع الدرجات (Grading Rubric):</h5><ul class="rubric-list">${rubricHtml}</ul>` : ""}

          <div class="exp-body" style="margin-top:8px;">${q.explanation}</div>
          <div class="exp-rule">💡 القاعدة الذهبية: ${escapeHtml(q.rule)}</div>

          ${mode !== "review" ? `
            <div class="self-grade-bar">
              <button class="btn btn-sm ${chosenIdx === "pass" ? "btn-primary" : "btn-outline"} btn-written-pass">✅ حليته صح</button>
              <button class="btn btn-sm ${chosenIdx === "fail" ? "btn-danger" : "btn-outline"} btn-written-fail">❌ غلطت فيه (أضفه لأخطائي)</button>
            </div>
          ` : ""}
        </div>
      </div>
    `;
  }

  // ===== MCQ QUESTION CARD =====
  const letters = ["A", "B", "C", "D"];

  const optionsHtml = q.options.map((opt, idx) => {
    let cls = "option-btn";
    if (mode === "exam-live") {
      if (chosenIdx === idx) cls += " selected";
    } else if (isRevealed) {
      if (idx === q.answer) cls += " correct";
      else if (idx === chosenIdx && chosenIdx !== q.answer) cls += " wrong";
    }
    const optClass = q.ltrOptions ? "opt-text ltr-opt" : "opt-text";
    return `
      <button class="${cls}" data-idx="${idx}" ${isRevealed && mode !== "exam-live" ? "disabled" : ""}>
        <span class="opt-letter">${letters[idx]}</span>
        <span class="${optClass}">${wrapTranslatableWords(opt)}</span>
      </button>
    `;
  }).join("");

  let explanationHtml = "";
  if (isRevealed && mode !== "exam-live") {
    const isCorrect = chosenIdx === q.answer;
    if (!isCorrect) {
      // ALWAYS show full explanation immediately underneath when WRONG!
      explanationHtml = `
        <div class="explanation-box is-wrong">
          <div class="exp-header">
            <span class="exp-title">❌ إجابة غير صحيحة — إليك الشرح التفصيلي عشان متغلطش فيها تاني:</span>
            <span class="exp-source">📌 ${escapeHtml(q.source)}</span>
          </div>
          <div class="exp-body">${q.explanation}</div>
          <div class="exp-rule">💡 القاعدة الذهبية: ${escapeHtml(q.rule)}</div>
        </div>
      `;
    } else {
      explanationHtml = `
        <div class="explanation-box is-correct">
          <div class="exp-header">
            <span class="exp-title">✅ إجابة صحيحة! أحسنت!</span>
            <span class="exp-source">📌 ${escapeHtml(q.source)}</span>
          </div>
          <button class="toggle-exp-btn">📖 عرض الشرح الكامل والقاعدة الذهبية</button>
          <div class="exp-details-collapsible hidden" style="margin-top:12px;">
            <div class="exp-body">${q.explanation}</div>
            <div class="exp-rule">💡 القاعدة الذهبية: ${escapeHtml(q.rule)}</div>
          </div>
        </div>
      `;
    }
  }

  return `
    <div class="question-card">
      ${badges}
      <div class="translate-hint">🌐 مرّر الماوس أو اضغط على أي كلمة إنجليزي لترجمتها فوراً</div>
      <div class="q-text" dir="ltr">${wrapTranslatableWords(q.question)}</div>
      ${codeBlock}
      <div class="options-list" dir="ltr">${optionsHtml}</div>
      ${explanationHtml}
    </div>
  `;
}

// ================= EXAM SIMULATOR =================
function startExam() {
  const count = Number(document.getElementById("examCountSelect").value);
  const focus = document.getElementById("examFocusSelect").value;
  const minutes = Number(document.getElementById("examTimeSelect").value);

  const mcqPool = QUESTIONS.filter(q => q.type !== "written");
  let pool = [];
  if (focus === "tricks") {
    pool = shuffleArray(mcqPool.filter(q => q.trick || q.type === "error"));
    if (pool.length < count) {
      const rest = shuffleArray(mcqPool.filter(q => !pool.includes(q)));
      pool = pool.concat(rest);
    }
  } else if (focus === "weighted") {
    const highPriority = shuffleArray(mcqPool.filter(q => q.trick || q.repeated));
    const others = shuffleArray(mcqPool.filter(q => !q.trick && !q.repeated));
    const highTake = Math.min(highPriority.length, Math.ceil(count * 0.75));
    pool = shuffleArray([
      ...highPriority.slice(0, highTake),
      ...others.slice(0, Math.max(0, count - highTake)),
      ...highPriority.slice(highTake)
    ]);
  } else {
    pool = shuffleArray(mcqPool);
  }

  examQuestions = pool.slice(0, Math.min(count, mcqPool.length));
  examIdx = 0;
  examAnswers = {};

  document.getElementById("examSetup").classList.add("hidden");
  document.getElementById("examResults").classList.add("hidden");
  document.getElementById("examActive").classList.remove("hidden");

  clearInterval(examTimerInterval);
  const timerEl = document.getElementById("examTimer");
  if (minutes > 0) {
    examSecondsLeft = minutes * 60;
    timerEl.classList.remove("hidden");
    updateExamTimerDisplay();
    examTimerInterval = setInterval(() => {
      examSecondsLeft--;
      updateExamTimerDisplay();
      if (examSecondsLeft <= 0) {
        clearInterval(examTimerInterval);
        finishExam();
      }
    }, 1000);
  } else {
    timerEl.textContent = "⏱️ مفتوح";
  }

  renderExamQuestion();
}

function updateExamTimerDisplay() {
  const m = String(Math.floor(examSecondsLeft / 60)).padStart(2, "0");
  const s = String(examSecondsLeft % 60).padStart(2, "0");
  document.getElementById("examTimer").textContent = `⏱️ ${m}:${s}`;
}

function renderExamQuestion() {
  const q = examQuestions[examIdx];
  const chosen = examAnswers[examIdx];
  const answeredCount = Object.keys(examAnswers).length;

  document.getElementById("examQCounter").textContent = `سؤال ${examIdx + 1} من ${examQuestions.length}`;
  document.getElementById("examAnsweredCount").textContent = `${answeredCount} / ${examQuestions.length}`;

  // Dots
  const dotsEl = document.getElementById("examDots");
  dotsEl.innerHTML = examQuestions.map((_, i) => {
    let cls = "exam-dot";
    if (i === examIdx) cls += " current";
    else if (examAnswers[i] !== undefined) cls += " answered";
    return `<button class="${cls}" data-i="${i}">${i + 1}</button>`;
  }).join("");
  dotsEl.querySelectorAll(".exam-dot").forEach(d => {
    d.addEventListener("click", () => {
      examIdx = Number(d.dataset.i);
      renderExamQuestion();
    });
  });

  // Question
  const container = document.getElementById("examQuestionContainer");
  container.innerHTML = buildQuestionCardHTML(q, chosen, false, "exam-live");
  container.querySelectorAll(".option-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      examAnswers[examIdx] = Number(btn.dataset.idx);
      renderExamQuestion();
    });
  });

  document.getElementById("btnExamPrev").disabled = examIdx === 0;
  document.getElementById("btnExamNext").textContent =
    examIdx === examQuestions.length - 1 ? "تسليم الامتحان ✓" : "التالي ←";
}

function finishExam() {
  clearInterval(examTimerInterval);
  document.getElementById("examActive").classList.add("hidden");
  const resEl = document.getElementById("examResults");
  resEl.classList.remove("hidden");

  let correct = 0;
  const wrongItems = [];

  examQuestions.forEach((q, idx) => {
    const chosen = examAnswers[idx];
    if (chosen === q.answer) {
      correct++;
      progress.solved[q.id] = true;
      progress.mistakes = progress.mistakes.filter(id => id !== q.id);
    } else {
      wrongItems.push({ q, chosen, num: idx + 1 });
      progress.solved[q.id] = false;
      if (!progress.mistakes.includes(q.id)) {
        progress.mistakes.push(q.id);
      }
    }
  });
  saveProgress();

  const pct = Math.round((correct / examQuestions.length) * 100);
  let grade = "F";
  if (pct >= 90) grade = "A (امتياز 🌟)";
  else if (pct >= 80) grade = "B (جيد جداً 🔥)";
  else if (pct >= 70) grade = "C (جيد 👍)";
  else if (pct >= 60) grade = "D (مقبول)";
  else grade = "محتاج تراجع أخطاءك تحت! 💪";

  let html = `
    <div class="results-summary">
      <h2>📊 نتيجة امتحان الفاينل التجريبي</h2>
      <div class="results-score-big ${pct >= 70 ? "accent-green" : "accent-red"}">${correct} / ${examQuestions.length} (${pct}%)</div>
      <p style="font-size:1.1rem; font-weight:800; margin-bottom:18px;">التقدير: ${grade}</p>
      <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
        <button class="btn btn-primary" id="btnRetakeExam">🔄 امتحان جديد</button>
        <button class="btn btn-outline" id="btnGoHomeFromExam">🏠 الرئيسية</button>
      </div>
    </div>
  `;

  if (wrongItems.length === 0) {
    html += `<div class="empty-state"><h3>🏆 إجابة كاملة 100%! ولا غلطة!</h3><p>أنت جاهز تماماً للفاينل!</p></div>`;
  } else {
    html += `<h3 style="margin-bottom:16px;">❌ مراجعة الأسئلة التي أخطأت فيها (${wrongItems.length} سؤال) — الشرح تحت كل سؤال:</h3>`;
    wrongItems.forEach(item => {
      html += buildQuestionCardHTML(item.q, item.chosen, true, "review");
    });
  }

  resEl.innerHTML = html;
  document.getElementById("btnRetakeExam").addEventListener("click", () => {
    resEl.classList.add("hidden");
    document.getElementById("examSetup").classList.remove("hidden");
  });
  document.getElementById("btnGoHomeFromExam").addEventListener("click", () => {
    resEl.classList.add("hidden");
    document.getElementById("examSetup").classList.remove("hidden");
    switchView("home");
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ================= MISTAKES VIEW =================
function renderMistakesView() {
  const listEl = document.getElementById("mistakesList");
  const missedQs = QUESTIONS.filter(q => progress.mistakes.includes(q.id));

  if (missedQs.length === 0) {
    listEl.innerHTML = `
      <div class="empty-state">
        <h3>✨ ممتاز! مفيش أي أخطاء محفوظة حالياً</h3>
        <p style="margin-top:8px;">أي سؤال تغلط فيه في بنك الأسئلة أو الامتحان هيتحفظ هنا تلقائياً مع شرحه.</p>
      </div>
    `;
    return;
  }

  listEl.innerHTML = missedQs.map(q => buildQuestionCardHTML(q, -1, true, "review")).join("");
}

// ================= CHEATSHEET VIEW =================
function renderCheatsheet() {
  const grid = document.getElementById("trapsGrid");
  grid.innerHTML = TOP_TRAPS.map(t => `
    <div class="trap-item">
      <h5>${t.title}</h5>
      <p>${t.body}</p>
    </div>
  `).join("");
}

// ================= WORD TRANSLATION TOOLTIP =================
let activeWordEl = null;

function showWordTooltip(wordEl) {
  const tip = document.getElementById("wordTooltip");
  if (!tip || !wordEl) return;
  const tr = wordEl.dataset.tr;
  if (!tr) return;

  if (activeWordEl && activeWordEl !== wordEl) {
    activeWordEl.classList.remove("active-word");
  }
  activeWordEl = wordEl;
  wordEl.classList.add("active-word");

  tip.innerHTML = `<span class="tt-en">${escapeHtml(wordEl.textContent)}</span><span class="tt-ar">${escapeHtml(tr)}</span>`;
  tip.classList.remove("hidden");

  const rect = wordEl.getBoundingClientRect();
  const tipRect = tip.getBoundingClientRect();

  let top = rect.top - tipRect.height - 10;
  if (top < 10) {
    top = rect.bottom + 10;
  }
  let left = rect.left + rect.width / 2 - tipRect.width / 2;
  if (left < 10) left = 10;
  if (left + tipRect.width > window.innerWidth - 10) {
    left = window.innerWidth - tipRect.width - 10;
  }

  tip.style.top = `${top}px`;
  tip.style.left = `${left}px`;
}

function hideWordTooltip() {
  const tip = document.getElementById("wordTooltip");
  if (tip) tip.classList.add("hidden");
  if (activeWordEl) {
    activeWordEl.classList.remove("active-word");
    activeWordEl = null;
  }
}

function initWordTooltipEvents() {
  const QA_WORD_SELECTOR = ".q-text .trans-word, .options-list .trans-word";

  // Hover ONLY on translatable words inside questions (.q-text) and answers (.options-list)
  document.addEventListener("mouseover", e => {
    const target = e.target.closest(QA_WORD_SELECTOR);
    if (target) showWordTooltip(target);
  });

  document.addEventListener("mouseout", e => {
    const target = e.target.closest(QA_WORD_SELECTOR);
    if (target) hideWordTooltip();
  });

  // Click / tap on a word inside the question text pins/shows tooltip
  document.addEventListener("click", e => {
    const wordInQuestion = e.target.closest(".q-text .trans-word");
    if (wordInQuestion) {
      e.stopPropagation();
      showWordTooltip(wordInQuestion);
      return;
    }
    if (!e.target.closest(QA_WORD_SELECTOR)) {
      hideWordTooltip();
    }
  });

  window.addEventListener("scroll", hideWordTooltip, { passive: true });
}

// ================= INIT & EVENT BINDINGS =================
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initWordTooltipEvents();
  populateLectureDropdown();
  renderCheatsheet();
  renderHome();

  // Main navigation
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      if (btn.dataset.view === "practice") {
        mistakesOnlyMode = false;
      }
      switchView(btn.dataset.view);
    });
  });

  // Hero quick actions
  document.getElementById("btnStartTricks").addEventListener("click", () => {
    mistakesOnlyMode = false;
    currentLectureFilter = "all";
    currentTagFilter = "trick";
    document.getElementById("lectureFilter").value = "all";
    syncTagChips();
    applyPracticeFilters(true);
    switchView("practice");
  });

  document.getElementById("btnStartWritten").addEventListener("click", () => {
    mistakesOnlyMode = false;
    currentLectureFilter = "all";
    currentTagFilter = "written";
    document.getElementById("lectureFilter").value = "all";
    syncTagChips();
    applyPracticeFilters(false);
    switchView("practice");
  });

  document.getElementById("btnStartExam").addEventListener("click", () => {
    switchView("exam");
  });

  document.getElementById("btnStartAll").addEventListener("click", () => {
    mistakesOnlyMode = false;
    currentLectureFilter = "all";
    currentTagFilter = "all";
    document.getElementById("lectureFilter").value = "all";
    syncTagChips();
    applyPracticeFilters(false);
    switchView("practice");
  });

  document.getElementById("btnResetProgress").addEventListener("click", () => {
    if (confirm("هل تريد تصفير كل التقدم والأخطاء المحفوظة؟")) {
      progress = { solved: {}, mistakes: [], writtenMastered: [] };
      saveProgress();
      renderHome();
    }
  });

  // Practice filters
  document.getElementById("lectureFilter").addEventListener("change", e => {
    mistakesOnlyMode = false;
    currentLectureFilter = e.target.value;
    applyPracticeFilters();
  });

  document.querySelectorAll("#tagFilters .chip").forEach(ch => {
    ch.addEventListener("click", () => {
      mistakesOnlyMode = false;
      currentTagFilter = ch.dataset.filter;
      syncTagChips();
      applyPracticeFilters();
    });
  });

  document.getElementById("btnShuffle").addEventListener("click", () => {
    applyPracticeFilters(true);
  });

  document.getElementById("btnPrevQ").addEventListener("click", () => {
    if (practiceIdx > 0) {
      practiceIdx--;
      renderPracticeQuestion();
    }
  });

  document.getElementById("btnNextQ").addEventListener("click", () => {
    if (practiceIdx < practiceList.length - 1) {
      practiceIdx++;
      renderPracticeQuestion();
    } else {
      alert(`أحسنت! أنهيت الجلسة 🎉\n✅ صح: ${sessionCorrect}\n❌ غلط: ${sessionWrong}`);
      switchView("home");
    }
  });

  // Exam controls
  document.getElementById("btnLaunchExam").addEventListener("click", startExam);
  document.getElementById("btnFinishExam").addEventListener("click", () => {
    if (confirm("هل أنت متأكد من إنهاء وتسليم الامتحان الآن؟")) {
      finishExam();
    }
  });
  document.getElementById("btnExamPrev").addEventListener("click", () => {
    if (examIdx > 0) {
      examIdx--;
      renderExamQuestion();
    }
  });
  document.getElementById("btnExamNext").addEventListener("click", () => {
    if (examIdx < examQuestions.length - 1) {
      examIdx++;
      renderExamQuestion();
    } else if (confirm("وصلت لآخر سؤال! هل تريد تسليم الامتحان وعرض النتيجة؟")) {
      finishExam();
    }
  });

  // Mistakes controls
  document.getElementById("btnPracticeMistakes").addEventListener("click", () => {
    if (progress.mistakes.length === 0) {
      alert("مفيش أخطاء محفوظة حالياً!");
      return;
    }
    mistakesOnlyMode = true;
    applyPracticeFilters(true);
    switchView("practice");
  });

  document.getElementById("btnClearMistakes").addEventListener("click", () => {
    if (confirm("مسح قائمة الأخطاء المحفوظة؟")) {
      progress.mistakes = [];
      saveProgress();
      renderMistakesView();
    }
  });

  // Keyboard shortcuts in Practice view
  document.addEventListener("keydown", e => {
    if (e.target && (e.target.tagName === "TEXTAREA" || e.target.tagName === "INPUT")) return;
    const practiceView = document.getElementById("view-practice");
    if (!practiceView.classList.contains("active") || practiceList.length === 0) return;
    const q = practiceList[practiceIdx];
    const answered = practiceAnswers[q.id] !== undefined;

    if (q.type !== "written" && !answered && ["1", "2", "3", "4"].includes(e.key)) {
      const idx = Number(e.key) - 1;
      if (idx < q.options.length) handlePracticeAnswer(q, idx);
    } else if (e.key === "Enter" || e.key === "ArrowLeft") {
      if (practiceIdx < practiceList.length - 1) {
        practiceIdx++;
        renderPracticeQuestion();
      }
    } else if (e.key === "ArrowRight") {
      if (practiceIdx > 0) {
        practiceIdx--;
        renderPracticeQuestion();
      }
    }
  });
});
