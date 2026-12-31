(function () {
  "use strict";

  const STORAGE_KEY = "iti_fitter_progress_v2";
  const THEME_KEY = "iti_fitter_theme_v1";
  const SHORTCUTS_KEY = "iti_fitter_shortcuts_v1";
  const REMINDER_KEY = "iti_fitter_reminder_v1";
  const PREFS_KEY = "iti_fitter_prefs_v1";
  const YEAR_FILTER_KEY = "iti_fitter_year_v1";
  const LAST_BACKUP_KEY = "iti_fitter_last_backup_v1";

  function loadYearFilter() {
    try {
      const v = localStorage.getItem(YEAR_FILTER_KEY);
      return v === "y1" || v === "y2" || v === "mix" ? v : "y1";
    } catch {
      return "y1";
    }
  }

  function saveYearFilter(val) {
    try {
      localStorage.setItem(YEAR_FILTER_KEY, val);
    } catch {}
  }
  const APP_VERSION = window.ITI_APP_VERSION || "v69";
  const REPORT_GITHUB_ISSUES_URL = "https://github.com/ghost666ak/iti-fitter/issues/new";

  const SHORTCUT_CATALOG = [
    { view: "dashboard", shortLabel: "होम", label: "डैशबोर्ड (Home)", icon: () => IC.home },
    { view: "notes-current", shortLabel: "नोट्स", label: "अध्याय नोट्स (Notes)", icon: () => IC.book },
    { view: "qbank", shortLabel: "बैंक", label: "Official प्रश्न बैंक", icon: () => IC.library },
    { view: "pyqbank", shortLabel: "PYQ", label: "CBT PYQ प्रैक्टिस बैंक", icon: () => IC.noteDoc },
    { view: "quiz", shortLabel: "क्विज़", label: "CBT क्विज़ / Mock Test", icon: () => IC.quiz },
    { view: "flashcards", shortLabel: "रिवाइज़", label: "फ्लैशकार्ड (Flashcards)", icon: () => IC.cards },
    { view: "cheatsheet", shortLabel: "फॉर्मूला", label: "फॉर्मूला शीट (Cheat Sheet)", icon: () => IC.ruler },
    { view: "tools", shortLabel: "लैब", label: "इंटरैक्टिव टूल्स लैब (Tools Lab)", icon: () => IC.tool },
    { view: "syllabus", shortLabel: "सिलेबस", label: "सिलेबस रोडमैप", icon: () => IC.listCheck },
    { view: "settings", shortLabel: "सेटिंग्स", label: "सेटिंग्स (Settings)", icon: () => IC.settings }
  ];
  const DEFAULT_SHORTCUTS = ["dashboard", "notes-current", "qbank", "quiz", "flashcards"];

  function loadShortcuts() {
    try {
      const raw = localStorage.getItem(SHORTCUTS_KEY);
      if (raw) {
        const arr = JSON.parse(raw);
        const valid = new Set(SHORTCUT_CATALOG.map((s) => s.view));
        if (Array.isArray(arr)) {
          const unique = [];
          arr.forEach((v) => {
            if (valid.has(v) && !unique.includes(v) && unique.length < 5) unique.push(v);
          });
          DEFAULT_SHORTCUTS.concat(SHORTCUT_CATALOG.map((s) => s.view)).forEach((v) => {
            if (!unique.includes(v) && unique.length < 5) unique.push(v);
          });
          return unique;
        }
      }
    } catch {}
    return [...DEFAULT_SHORTCUTS];
  }

  function saveShortcuts(arr) {
    try {
      localStorage.setItem(SHORTCUTS_KEY, JSON.stringify(arr));
    } catch {}
  }

  const DEFAULT_REMINDER_TITLE = "ITI Fitter — पढ़ाई का समय!";
  const REMINDER_ICON_OPTIONS = [
    { id: "default", label: "App Icon", symbol: "" },
    { id: "book", label: "नोट्स", symbol: "📚" },
    { id: "tool", label: "ट्रेड", symbol: "🛠️" },
    { id: "quiz", label: "क्विज़", symbol: "📝" },
    { id: "bolt", label: "रिवीज़न", symbol: "⚡" },
    { id: "target", label: "लक्ष्य", symbol: "🎯" }
  ];
  const REMINDER_FOCUS_OPTIONS = [
    { id: "mixed", shortLabel: "Flashcards", label: "Flashcards / Mixed Revision" },
    { id: "notes", shortLabel: "Notes", label: "Notes पढ़ें (जारी रखें)" },
    { id: "TT", shortLabel: "Theory", label: "Trade Theory Quiz" },
    { id: "ES", shortLabel: "ES", label: "Employability Skills Quiz" },
    { id: "WCS", shortLabel: "WCS+ED", label: "WCS + Engg. Drawing Quiz" },
    { id: "full_mock", shortLabel: "Full Mock", label: "Full NCVT Mock Test (75 Qs)" },
    { id: "pyq", shortLabel: "PYQ", label: "CBT PYQ Practice Bank" },
    { id: "qbank", shortLabel: "Q-Bank", label: "Official Question Bank" },
    { id: "mistakes", shortLabel: "Mistakes", label: "Mistake Book Quiz" },
    { id: "quiz", shortLabel: "Custom Sets", label: "Custom Quiz / Saved Sets" },
    { id: "cheatsheet", shortLabel: "Formulas", label: "Formula Cheat Sheet" },
    { id: "syllabus", shortLabel: "Syllabus", label: "Syllabus Checklist" }
  ];

  function createDefaultReminderItem(overrides) {
    return {
      id: `rem_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      enabled: false,
      time: "20:00",
      days: [0, 1, 2, 3, 4, 5, 6],
      focus: "mixed",
      title: "",
      icon: "default",
      message: "ITI Fitter Revision Time! आज का एक टॉपिक पढ़ें और 10 CBT प्रश्न हल करें।",
      lastNotifiedDate: "",
      dismissedDate: "",
      ...(overrides || {})
    };
  }

  function getDefaultReminder() {
    return createDefaultReminderItem({ id: "rem_primary" });
  }

  function normalizeReminderList(raw) {
    let arr = null;
    if (Array.isArray(raw)) {
      arr = raw;
    } else if (raw && typeof raw === "object") {
      arr = Array.isArray(raw.reminders) ? raw.reminders : [raw];
    }
    if (!arr) return [getDefaultReminder()];
    return arr
      .filter((item) => item && typeof item === "object")
      .map((item, idx) =>
        createDefaultReminderItem({
          id: item.id ? String(item.id) : idx === 0 ? "rem_primary" : `rem_${idx}_${Date.now()}`,
          enabled: Boolean(item.enabled),
          time: /^\d{2}:\d{2}$/.test(String(item.time || "")) ? String(item.time) : "20:00",
          days: (() => {
            const validDays = Array.isArray(item.days)
              ? [...new Set(item.days.map(Number).filter((d) => Number.isInteger(d) && d >= 0 && d <= 6))]
              : [];
            return validDays.length ? validDays : [0, 1, 2, 3, 4, 5, 6];
          })(),
          focus: REMINDER_FOCUS_OPTIONS.some((o) => o.id === item.focus) ? item.focus : "mixed",
          title: typeof item.title === "string" ? item.title : "",
          icon: REMINDER_ICON_OPTIONS.some((o) => o.id === item.icon) ? item.icon : "default",
          message: typeof item.message === "string" && item.message.trim() ? item.message : createDefaultReminderItem().message,
          lastNotifiedDate: typeof item.lastNotifiedDate === "string" ? item.lastNotifiedDate : "",
          dismissedDate: typeof item.dismissedDate === "string" ? item.dismissedDate : ""
        })
      );
  }

  function loadReminders() {
    try {
      const raw = localStorage.getItem(REMINDER_KEY);
      if (raw !== null) {
        return normalizeReminderList(JSON.parse(raw));
      }
    } catch {}
    return [getDefaultReminder()];
  }

  function saveReminders(list) {
    try {
      localStorage.setItem(REMINDER_KEY, JSON.stringify(normalizeReminderList(list)));
    } catch {}
  }

  function getReminderDisplayMeta(rem, isTest) {
    const iconObj = REMINDER_ICON_OPTIONS.find((o) => o.id === (rem && rem.icon)) || REMINDER_ICON_OPTIONS[0];
    const customTitle = rem && typeof rem.title === "string" ? rem.title.trim() : "";
    const baseTitle = customTitle || DEFAULT_REMINDER_TITLE;
    const prefix = iconObj.symbol ? `${iconObj.symbol} ` : "";
    return {
      iconSymbol: iconObj.symbol,
      baseTitle,
      displayTitle: isTest ? `${prefix}${baseTitle} (Test)` : `${prefix}${baseTitle}`,
      bannerTitle: customTitle || "पढ़ाई रिमाइंडर (Study Reminder)"
    };
  }

  function getDefaultPrefs() {
    return {
      defaultStudyMode: "remember", // remember | normal | exam
      lastExamMode: false,
      examHideDetail: false,
      autoMarkReadOnNext: true,
      notesFontSize: "normal", // small | normal | large
      reduceMotion: false,
      showStreakBadge: true,
      quizDefaultSource: "all", // official | pyq | all
      quizDefaultTotalQ: 20,
      quizDefaultTimerOn: true,
      quizDefaultTimerMin: 15,
      quizDefaultMarks: 1,
      quizDefaultNegMarks: 0,
      quizDefaultHints: true,
      quizDefaultInstant: true
    };
  }

  function getDailyGoalGP(stats) {
    const st = stats || (state && state.progress && state.progress.studyStats);
    if (!st || st.dailyGoal === undefined || st.dailyGoal === null || st.dailyGoal === "") return 15;
    const n = Number(st.dailyGoal);
    return Number.isFinite(n) ? Math.max(0, Math.floor(n)) : 15;
  }

  function getStreakMinGP() {
    return getDailyGoalGP();
  }

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (raw) return { ...getDefaultPrefs(), ...JSON.parse(raw) };
    } catch {}
    return getDefaultPrefs();
  }

  function savePrefs(prefs) {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch {}
  }

  function applyPrefsToDOM(prefs) {
    const p = prefs || loadPrefs();
    document.documentElement.setAttribute("data-font", p.notesFontSize || "normal");
    document.body.classList.toggle("exam-hide-detail", Boolean(p.examHideDetail));
    document.body.classList.toggle("reduce-motion", Boolean(p.reduceMotion));
  }

  function applyQuizDefaultsToBuilder(prefs) {
    const p = prefs || loadPrefs();
    state.builder.source = p.quizDefaultSource || "all";
    const tot = Number(p.quizDefaultTotalQ);
    state.builder.totalQ = Number.isFinite(tot) && p.quizDefaultTotalQ !== undefined ? Math.max(1, tot) : 20;
    state.builder.timerOn = p.quizDefaultTimerOn !== false;
    const tmin = Number(p.quizDefaultTimerMin);
    state.builder.timerMin = Number.isFinite(tmin) && p.quizDefaultTimerMin !== undefined ? Math.max(1, tmin) : 15;
    state.builder.marksCorrect = Number(p.quizDefaultMarks) || 1;
    state.builder.negMarks = Number(p.quizDefaultNegMarks) || 0;
    state.builder.hintsEnabled = p.quizDefaultHints !== false;
    state.builder.instantFeedback = Boolean(p.quizDefaultInstant);
  }

  const STATUS_LABELS = {
    not_started: "Not Started (बाकी)",
    learning: "Learning (पढ़ रहे हैं)",
    needs_revision: "Needs Revision (दोहराना है)",
    practised: "Practised (अभ्यास किया)",
    mastered: "Mastered (पक्का याद)"
  };

  const IC = window.ITI_ICONS;
  const ICON_PREV = IC.prev;
  const ICON_NEXT = IC.next;

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function dedupeQuestions(list) {
    const seen = new Set();
    return list.filter((q) => {
      const key = `${(q.q || "").trim().toLowerCase()}||${q.img || ""}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  function getQuestionYear(q) {
    if (q && (q.year === 2 || q.year === 1)) return q.year;
    return /Year 2/i.test(`${(q && q.topic) || ""} ${(q && q.examTag) || ""}`) ? 2 : 1;
  }

  function getFlashcardYear(f) {
    if (f && (f.year === 2 || f.year === 1)) return f.year;
    return /^Year 2/i.test((f && f.q) || "") ? 2 : 1;
  }

  function filterByYearMode(items, getYrFn) {
    if (state.yearFilter === "y1") return items.filter((x) => getYrFn(x) === 1);
    if (state.yearFilter === "y2") return items.filter((x) => getYrFn(x) === 2);
    return items;
  }

  function getYearModeLabel() {
    if (state.yearFilter === "y1") return "Year 1";
    if (state.yearFilter === "y2") return "Year 2";
    return "Year 1 + Year 2 (Mix)";
  }

  function syncHeaderBrandSub() {
    const el = document.querySelector(".brand-sub");
    if (!el) return;
    el.textContent = `DGT / NCVT ${getYearModeLabel()} CBT • Offline PWA`;
  }

  function syncYearFilterPills() {
    const yearSwitch = document.getElementById("yearFilterSwitch");
    if (!yearSwitch) return;
    yearSwitch.querySelectorAll(".year-pill").forEach((b) => {
      const active = b.getAttribute("data-year") === state.yearFilter;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function setYearFilterAndRefresh(nextY) {
    if (!nextY || (nextY !== "y1" && nextY !== "y2" && nextY !== "mix")) return;
    if (nextY === state.yearFilter) return;
    state.yearFilter = nextY;
    saveYearFilter(nextY);
    state.flashcardTag = "ALL";
    state.flashcardFilterMode = "all";
    state.flashcardBrowseMode = false;
    state.flashcardOrderIds = null;
    state.flashcardIdx = 0;
    state.flashcardFlipped = false;
    state.flashcardList = filterByYearMode(getAllFlashcardsMerged(), getFlashcardYear);
    state.selectMode = false;
    state.selectedChapters = {};
    state.qbankFilter.page = 1;
    state.qbankFilter.picked = {};
    state.qbankFilter.revealed = {};
    state.qbankFilter.hintsOpen = {};
    state.pyqFilter.page = 1;
    state.pyqFilter.picked = {};
    state.pyqFilter.revealed = {};
    state.pyqFilter.hintsOpen = {};
    syncYearFilterPills();
    syncHeaderBrandSub();
    renderSubjectTree();
    updateSidebarProgress();
    const mainEl = document.getElementById("mainContent");
    if (state.view === "dashboard") renderDashboard(mainEl);
    else if (state.view === "qbank") renderQuestionBank(mainEl);
    else if (state.view === "pyqbank") renderPyqBank(mainEl);
    else if (state.view === "quiz" && !state.quiz) renderQuizHome(mainEl);
    else if (state.view === "flashcards") renderFlashcards(mainEl);
    else if (state.view === "cheatsheet") renderCheatsheet(mainEl);
    else if (state.view === "syllabus") renderSyllabus(mainEl);
    else if (state.view === "settings") renderSettings(mainEl);
    else if (state.view === "notes" && state.currentChapterId) {
      const visChs = getVisibleChaptersFlat();
      if (visChs.some((c) => c.id === state.currentChapterId)) {
        renderChapter(mainEl, state.currentChapterId, state.currentSubSectionId);
      } else if (visChs.length) {
        openChapter(visChs[0].id, null);
      } else {
        switchView("dashboard");
      }
    }
  }

  function getQuestionBank() {
    return [...(window.ITI_QUIZZES || []), ...(window.ITI_OFFICIAL_AITT || [])];
  }

  function getPyqBank() {
    return [...(window.ITI_PYQ_BANK || [])];
  }

  function getCustomQuestions() {
    return Array.isArray(state.progress && state.progress.customQuestions)
      ? state.progress.customQuestions.map((q) => ({ ...q, custom: true }))
      : [];
  }

  function getQuizBuilderBank(source) {
    let pool = [];
    if (source === "pyq") pool = dedupeQuestions(getPyqBank());
    else if (source === "custom") pool = dedupeQuestions(getCustomQuestions());
    else if (source === "all") pool = dedupeQuestions([...getQuestionBank(), ...getPyqBank(), ...getCustomQuestions()]);
    else pool = dedupeQuestions(getQuestionBank());
    return filterByYearMode(pool, getQuestionYear);
  }

  window.handleDiagramError = function (imgEl, src) {
    if (!imgEl || !imgEl.parentElement) return;
    if (!imgEl.dataset.retried) {
      imgEl.dataset.retried = "1";
      imgEl.src = src + (src.includes("?") ? "&" : "?") + "t=" + Date.now();
      return;
    }
    const wrap = imgEl.parentElement;
    wrap.innerHTML = "";
    const msg = document.createElement("div");
    msg.style.cssText = "font-size:0.84rem;color:var(--text-muted);padding:6px;";
    msg.textContent = "चित्र लोड नहीं हो सका। ";
    const retryBtn = document.createElement("button");
    retryBtn.type = "button";
    retryBtn.className = "btn btn-sm";
    retryBtn.textContent = "पुनः प्रयास करें";
    retryBtn.addEventListener("click", () => {
      wrap.innerHTML = "";
      const fresh = document.createElement("img");
      fresh.className = "q-figure-img";
      fresh.alt = "Question diagram";
      fresh.src = `${src}?t=${Date.now()}`;
      fresh.addEventListener("click", () => window.openImageZoom && window.openImageZoom(src, "Question Diagram"));
      fresh.addEventListener("error", () => window.handleDiagramError(fresh, src));
      wrap.appendChild(fresh);
    });
    msg.appendChild(retryBtn);
    wrap.appendChild(msg);
  };

  function renderQuestionFigure(q) {
    if (!q || !q.img) return "";
    const safeSrc = escapeHtml(String(q.img));
    return `<div class="q-figure-wrap"><img class="q-figure-img" src="${safeSrc}" data-diag-src="${safeSrc}" data-zoom-cap="Question Diagram" alt="Question diagram" decoding="async" /></div>`;
  }

  function renderOptionFigure(q, oi, allowZoom) {
    if (!q || !q.optionImgs || !q.optionImgs[oi]) return "";
    const safeSrc = escapeHtml(String(q.optionImgs[oi]));
    const lbl = `Option ${String.fromCharCode(65 + oi)}`;
    const zoomAttr = allowZoom ? ` data-zoomable="1" data-zoom-cap="${escapeHtml(lbl + " Diagram")}"` : "";
    return `<img class="opt-figure-img" src="${safeSrc}" data-diag-src="${safeSrc}" alt="${escapeHtml(lbl)}" decoding="async"${zoomAttr} />`;
  }

  document.addEventListener("error", (ev) => {
    const img = ev.target;
    if (!(img instanceof HTMLImageElement)) return;
    const src = img.getAttribute("data-diag-src");
    if (src && window.handleDiagramError) window.handleDiagramError(img, src);
  }, true);

  document.addEventListener("click", (ev) => {
    const img = ev.target instanceof Element ? ev.target.closest("img[data-diag-src]") : null;
    if (!img) return;
    if (img.classList.contains("opt-figure-img") && img.getAttribute("data-zoomable") !== "1") return;
    if (img.classList.contains("opt-figure-img")) ev.stopPropagation();
    const src = img.getAttribute("data-diag-src");
    const cap = img.getAttribute("data-zoom-cap") || "Diagram";
    if (src && window.openImageZoom) window.openImageZoom(src, cap);
  });

  let deferredInstallPrompt = null;
  let isRestoringHistory = false;
  let suppressNextPopstate = false;
  let lastNonSettingsSnapshot = null;

  let popOverlayTimer = null;
  function popOverlayHistoryEntry() {
    if (!history.state || !history.state.overlay) return;
    isRestoringHistory = true;
    suppressNextPopstate = true;
    try { history.back(); } catch {}
    if (popOverlayTimer) clearTimeout(popOverlayTimer);
    popOverlayTimer = setTimeout(() => {
      isRestoringHistory = false;
      suppressNextPopstate = false;
      popOverlayTimer = null;
    }, 300);
  }

  function pushNavHistory(entry) {
    if (isRestoringHistory) return;
    try {
      const cur = history.state;
      if (
        cur &&
        cur.view === entry.view &&
        cur.chapterId === entry.chapterId &&
        (cur.subSectionId || null) === (entry.subSectionId || null) &&
        cur.quizActive === entry.quizActive &&
        cur.overlay === entry.overlay
      ) {
        return;
      }
      if (cur && cur.overlay && !entry.overlay) {
        history.replaceState(entry, "");
        return;
      }
      history.pushState(entry, "");
    } catch {}
  }

  function replaceNavHistory(entry) {
    try {
      history.replaceState(entry, "");
    } catch {}
  }

  // App State
  let state = {
    view: "dashboard",
    yearFilter: loadYearFilter(),
    currentChapterId: "tt_1_safety",
    currentSubSectionId: null,
    fastTrackMode: false,
    selectMode: false,
    selectedChapters: {},
    expandedChapters: {},
    collapsedSubjects: {},
    progress: loadProgress(),
    quiz: null,
    qbankFilter: {
      subject: "ALL",
      topic: "ALL",
      year: "ALL",
      search: "",
      page: 1,
      revealed: {},
      picked: {},
      hintsOpen: {}
    },
    pyqFilter: {
      subject: "ALL",
      topic: "ALL",
      year: "ALL",
      search: "",
      page: 1,
      revealed: {},
      picked: {},
      hintsOpen: {}
    },
    builder: {
      source: "all", // official | pyq | all
      subjects: ["TT", "ES", "WCS", "ED"],
      chapters: [], // empty = all chapters in selected subjects
      topic: "ALL",
      totalQ: 20,
      distMode: "auto", // auto | pct | count
      pct: { TT: 50, ES: 30, WCS: 10, ED: 10 },
      counts: { TT: 10, ES: 6, WCS: 2, ED: 2 },
      timerOn: true,
      timerMin: 15,
      marksCorrect: 1,
      negMarks: 0,
      hintsEnabled: true,
      instantFeedback: true
    },
    flashcardIdx: 0,
    flashcardFlipped: false,
    flashcardTag: "ALL",
    flashcardFilterMode: "all", // all | due | review | starred | known | custom
    flashcardBrowseMode: false,
    flashcardSearch: "",
    flashcardOrderIds: null,
    flashcardList: [...(window.ITI_FLASHCARDS || [])]
  };

  function getDefaultStudyStats() {
    return {
      streak: 0,
      bestStreak: 0,
      lastActiveDate: "",
      dailyDate: "",
      dailyQuestions: 0,
      dailyTopics: 0,
      dailyGoal: 15,
      awardedKeys: []
    };
  }

  function getDefaultProgress() {
    const map = {};
    window.ITI_SYLLABUS.subjects.forEach((sub) => {
      sub.chapters.forEach((ch) => {
        map[ch.id] = "not_started";
      });
    });
    return {
      hasStarted: false,
      lastChapterId: null,
      lastSubSectionId: null,
      chapters: map,
      subSections: {},
      flashcards: {},
      flashcardStars: {},
      customFlashcards: [],
      customQuestions: [],
      savedQuizSets: [],
      customQuizCategories: [],
      questionBookmarks: {},
      wrongQuestionIds: {},
      chapterNotes: {},
      questionReports: [],
      studyStats: getDefaultStudyStats(),
      lastScore: null,
      quizHistory: [],
      checklistChecks: {}
    };
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return getDefaultProgress();
      const parsed = JSON.parse(raw);
      const def = getDefaultProgress();
      return {
        hasStarted: Boolean(parsed.hasStarted),
        lastChapterId: parsed.lastChapterId || null,
        lastSubSectionId: parsed.lastSubSectionId || null,
        chapters: { ...def.chapters, ...(parsed.chapters || {}) },
        subSections: parsed.subSections && typeof parsed.subSections === "object" ? parsed.subSections : {},
        flashcards: parsed.flashcards && typeof parsed.flashcards === "object" ? parsed.flashcards : {},
        flashcardStars: parsed.flashcardStars && typeof parsed.flashcardStars === "object" ? parsed.flashcardStars : {},
        customFlashcards: Array.isArray(parsed.customFlashcards) ? parsed.customFlashcards : [],
        customQuestions: Array.isArray(parsed.customQuestions) ? parsed.customQuestions : [],
        savedQuizSets: Array.isArray(parsed.savedQuizSets) ? parsed.savedQuizSets : [],
        customQuizCategories: Array.isArray(parsed.customQuizCategories) ? parsed.customQuizCategories : [],
        questionBookmarks: parsed.questionBookmarks && typeof parsed.questionBookmarks === "object" ? parsed.questionBookmarks : {},
        wrongQuestionIds: parsed.wrongQuestionIds && typeof parsed.wrongQuestionIds === "object" ? parsed.wrongQuestionIds : {},
        chapterNotes: parsed.chapterNotes && typeof parsed.chapterNotes === "object" ? parsed.chapterNotes : {},
        questionReports: Array.isArray(parsed.questionReports) ? parsed.questionReports : [],
        studyStats: { ...getDefaultStudyStats(), ...(parsed.studyStats && typeof parsed.studyStats === "object" ? parsed.studyStats : {}) },
        lastScore: parsed.lastScore || null,
        quizHistory: Array.isArray(parsed.quizHistory) ? parsed.quizHistory : [],
        checklistChecks: parsed.checklistChecks || {}
      };
    } catch {
      return getDefaultProgress();
    }
  }

  function getSyncedStudyStats() {
    if (!state.progress.studyStats || typeof state.progress.studyStats !== "object") {
      state.progress.studyStats = getDefaultStudyStats();
    }
    const st = state.progress.studyStats;
    const today = getLocalDateStr();
    const yest = new Date();
    yest.setDate(yest.getDate() - 1);
    const yestStr = getLocalDateStr(yest);
    let changed = false;

    if (st.dailyDate !== today) {
      st.dailyDate = today;
      st.dailyQuestions = 0;
      st.dailyTopics = 0;
      st.awardedKeys = [];
      awardedTopicKeysToday.clear();
      awardedFcIdsToday.clear();
      changed = true;
    }
    if (!Array.isArray(st.awardedKeys)) st.awardedKeys = [];
    st.awardedKeys.forEach((k) => {
      if (typeof k === "string") {
        if (k.startsWith(`${today}::topic::`)) awardedTopicKeysToday.add(k.slice(`${today}::topic::`.length));
        else if (k.startsWith(`${today}::fc::`)) awardedFcIdsToday.add(k.slice(`${today}::fc::`.length));
      }
    });
    if (st.lastActiveDate && st.lastActiveDate !== today && st.lastActiveDate !== yestStr && st.streak !== 0) {
      st.streak = 0;
      changed = true;
    }
    st.streak = Math.max(0, Math.floor(Number(st.streak) || 0));
    st.bestStreak = Math.max(0, Math.floor(Number(st.bestStreak) || 0), st.streak);
    st.dailyQuestions = Math.max(0, Math.floor(Number(st.dailyQuestions) || 0));
    st.dailyTopics = Math.max(0, Math.floor(Number(st.dailyTopics) || 0));

    // One-time migration: unify old separate prefs.streakMinGP into single st.dailyGoal
    const rawPrefs = loadPrefs();
    if (rawPrefs.streakMinGP !== undefined || rawPrefs.streakRequireGoal !== undefined) {
      if (rawPrefs.streakMinGP !== undefined) {
        const oldMin = Math.max(0, Math.floor(Number(rawPrefs.streakMinGP) || 0));
        if (oldMin !== 15 && getDailyGoalGP(st) === 15) {
          st.dailyGoal = oldMin;
        }
      }
      delete rawPrefs.streakMinGP;
      delete rawPrefs.streakRequireGoal;
      savePrefs(rawPrefs);
      changed = true;
    }

    const cleanGoal = getDailyGoalGP(st);
    if (st.dailyGoal !== cleanGoal) {
      st.dailyGoal = cleanGoal;
      changed = true;
    }
    if (cleanGoal > 0 && awardStreakIfGoalMet(st)) {
      changed = true;
    }
    if (changed) saveProgress();
    return st;
  }

  const awardedTopicKeysToday = new Set();
  const awardedFcIdsToday = new Set();
  let suppressAutoVisitStreak = false;

  function awardStreakIfGoalMet(st) {
    if (!st) return false;
    const today = getLocalDateStr();
    if (st.lastActiveDate === today) return false;
    const goalVal = getDailyGoalGP(st);
    if (goalVal === 0 && suppressAutoVisitStreak) return false;
    const totalToday = (Number(st.dailyQuestions) || 0) + (Number(st.dailyTopics) || 0);
    if (totalToday < goalVal) return false;
    const yest = new Date();
    yest.setDate(yest.getDate() - 1);
    const yestStr = getLocalDateStr(yest);
    st.streak = st.lastActiveDate === yestStr ? (Number(st.streak) || 0) + 1 : 1;
    st.lastActiveDate = today;
    st.bestStreak = Math.max(Number(st.bestStreak) || 0, st.streak);
    return true;
  }

  function maybeAwardZeroThresholdStreak() {
    if (suppressAutoVisitStreak) return;
    const st = getSyncedStudyStats();
    if (getDailyGoalGP(st) !== 0) return;
    if (awardStreakIfGoalMet(st)) saveProgress();
  }

  function hasDailyAwardKey(prefix, rawKey) {
    const st = getSyncedStudyStats();
    const today = getLocalDateStr();
    const full = `${today}::${prefix}::${String(rawKey)}`;
    return Array.isArray(st.awardedKeys) && st.awardedKeys.includes(full);
  }

  function markDailyAwardKey(prefix, rawKey) {
    const st = getSyncedStudyStats();
    const today = getLocalDateStr();
    const full = `${today}::${prefix}::${String(rawKey)}`;
    if (!Array.isArray(st.awardedKeys)) st.awardedKeys = [];
    if (!st.awardedKeys.includes(full)) {
      st.awardedKeys.push(full);
      if (st.awardedKeys.length > 400) st.awardedKeys = st.awardedKeys.slice(-400);
    }
  }

  function recordStudyActivity(kind, amount) {
    const rawAmt = Number(amount);
    if (!Number.isFinite(rawAmt) || rawAmt <= 0) return;
    const st = getSyncedStudyStats();
    suppressAutoVisitStreak = false;

    const delta = Math.max(1, Math.floor(rawAmt));
    if (kind === "topic") st.dailyTopics = (Number(st.dailyTopics) || 0) + delta;
    else st.dailyQuestions = (Number(st.dailyQuestions) || 0) + delta;

    awardStreakIfGoalMet(st);
    saveProgress();
    syncTopbarStreakUI();
  }

  function getStreakMeta() {
    const stStats = getSyncedStudyStats();
    const goalVal = getDailyGoalGP(stStats);
    const doneUnits = (Number(stStats.dailyQuestions) || 0) + (Number(stStats.dailyTopics) || 0);
    const securedToday = stStats.lastActiveDate === getLocalDateStr();
    const goalDone = goalVal === 0 ? securedToday : doneUnits >= goalVal;
    const goalPct = goalVal === 0 ? 100 : Math.min(100, Math.round((doneUnits / goalVal) * 100));
    const remainForStreak = Math.max(0, goalVal - doneUnits);
    const goalText = goalVal === 0 ? `${doneUnits} पाठ` : `${doneUnits} / ${goalVal} पाठ`;
    const icon = goalDone ? "🎯" : "🔥";
    const statusText = securedToday
      ? "✓ आज पक्का"
      : (stStats.streak > 0 || doneUnits > 0) && remainForStreak > 0
      ? `📖 ${remainForStreak} पाठ बाकी`
      : "";
    return { stStats, goalVal, minGP: goalVal, doneUnits, goalPct, goalText, securedToday, goalDone, remainForStreak, icon, statusText };
  }

  function closeTopbarStreakPopover() {
    const pop = document.getElementById("topbarStreakPopover");
    const btn = document.getElementById("topbarStreakBtn");
    if (pop) pop.classList.add("hidden");
    if (btn) btn.setAttribute("aria-expanded", "false");
  }

  function renderTopbarStreakPopover() {
    const pop = document.getElementById("topbarStreakPopover");
    if (!pop) return;
    const m = getStreakMeta();
    const popStatus = m.statusText || "";
    const headRight = popStatus
      ? `<span class="streak-state-chip ${m.securedToday ? "is-done" : "is-pending"}">${popStatus}</span>`
      : `<span class="meta-pill-muted">🏆 Best: ${m.stStats.bestStreak} दिन</span>`;
    const metaRight = m.goalDone
      ? `<span class="badge badge-green">🎯 पूरा!</span>`
      : popStatus
      ? `<span class="meta-pill-muted">🏆 Best: ${m.stStats.bestStreak}</span>`
      : "";
    pop.innerHTML = `
      <div class="streak-pop-head">
        <span class="streak-pill-badge ${m.goalDone ? "is-goal-done" : ""}">${m.icon} ${m.stStats.streak} दिन Streak</span>
        ${headRight}
      </div>
      <div class="streak-pop-meta">
        <span>${m.goalVal === 0 ? "आज:" : "लक्ष्य:"} <strong>${m.goalText}</strong></span>
        ${metaRight}
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="width:${m.goalPct}%;"></div>
      </div>
      <div class="streak-pop-foot">
        <span>${m.stStats.dailyQuestions} प्रश्न • ${m.stStats.dailyTopics} टॉपिक</span>
        <button type="button" class="btn btn-sm" id="streakPopSettingsBtn" style="min-height:28px;padding:2px 8px;font-size:0.75rem;">${IC.settings} सेटिंग्स</button>
      </div>
    `;
    document.getElementById("streakPopSettingsBtn")?.addEventListener("click", () => {
      closeTopbarStreakPopover();
      activeSettingsTab = "streak";
      switchView("settings");
    });
  }

  function syncTopbarStreakUI() {
    const wrap = document.getElementById("topbarStreakWrap");
    const btn = document.getElementById("topbarStreakBtn");
    const icoEl = document.getElementById("topbarStreakIcon");
    const numEl = document.getElementById("topbarStreakNum");
    const pop = document.getElementById("topbarStreakPopover");
    if (!wrap || !btn) return;
    const showBadge = loadPrefs().showStreakBadge !== false;
    wrap.classList.toggle("hidden", !showBadge);
    if (!showBadge) {
      closeTopbarStreakPopover();
      return;
    }
    const m = getStreakMeta();
    if (icoEl) icoEl.textContent = m.icon;
    if (numEl) numEl.textContent = String(m.stStats.streak);
    btn.classList.toggle("is-goal-done", m.goalDone);
    btn.setAttribute(
      "title",
      `${m.icon} ${m.stStats.streak} दिन Streak • आज: ${m.goalText}${m.goalDone ? " (लक्ष्य पूरा!)" : ""}`
    );
    if (pop && !pop.classList.contains("hidden")) {
      renderTopbarStreakPopover();
    }
  }

  function recordQuestionOutcome(qid, isCorrect) {
    if (qid == null) return;
    if (!state.progress.wrongQuestionIds || typeof state.progress.wrongQuestionIds !== "object") {
      state.progress.wrongQuestionIds = {};
    }
    const key = String(qid);
    if (isCorrect) {
      delete state.progress.wrongQuestionIds[key];
    } else {
      state.progress.wrongQuestionIds[key] = (Number(state.progress.wrongQuestionIds[key]) || 0) + 1;
    }
  }

  function toggleQuestionBookmark(qid) {
    if (qid == null) return false;
    if (!state.progress.questionBookmarks || typeof state.progress.questionBookmarks !== "object") {
      state.progress.questionBookmarks = {};
    }
    const key = String(qid);
    if (state.progress.questionBookmarks[key]) {
      delete state.progress.questionBookmarks[key];
    } else {
      state.progress.questionBookmarks[key] = true;
    }
    saveProgress();
    return Boolean(state.progress.questionBookmarks[key]);
  }

  function getAllQuestionsPoolUnique() {
    return dedupeQuestions([...getQuestionBank(), ...getPyqBank(), ...getCustomQuestions()]);
  }

  function getAllQuestionsByIdUnique() {
    const seen = new Set();
    const out = [];
    [...getCustomQuestions(), ...getQuestionBank(), ...getPyqBank()].forEach((q) => {
      const sid = String(q.id);
      if (!seen.has(sid)) {
        seen.add(sid);
        out.push(q);
      }
    });
    return out;
  }

  function getMistakeQuestions() {
    const map = state.progress.wrongQuestionIds || {};
    return filterByYearMode(
      getAllQuestionsByIdUnique().filter((q) => Boolean(map[String(q.id)])),
      getQuestionYear
    );
  }

  function getBookmarkedQuestions() {
    const map = state.progress.questionBookmarks || {};
    return filterByYearMode(
      getAllQuestionsByIdUnique().filter((q) => Boolean(map[String(q.id)])),
      getQuestionYear
    );
  }

  function openQuestionReportModal(q, quizId) {
    if (!q) return;
    if (!Array.isArray(state.progress.questionReports)) state.progress.questionReports = [];
    const correctTxt = q.options && q.options[q.ans] ? `(${String.fromCharCode(65 + q.ans)}) ${q.options[q.ans]}` : "";
    const srcStr = `${q.examYear || ""} ${q.examTag || ""}`.trim();
    const optsSummary = Array.isArray(q.options)
      ? q.options.map((o, oi) => `(${String.fromCharCode(65 + oi)}) ${o}`).join(" | ")
      : "";
    const baseLines = [
      `QID: ${q.id}`,
      quizId ? `Quiz ID: ${quizId}` : null,
      `Subject: ${q.subject} | Topic: ${q.topic || "General"}`,
      srcStr ? `Source: ${srcStr}` : null,
      `Question: ${q.q}`,
      optsSummary ? `Options: ${optsSummary}` : null,
      `App Answer: ${correctTxt}`
    ].filter(Boolean);

    const issueTags = ["गलत उत्तर (Wrong Answer)", "हिंदी अनुवाद त्रुटि", "डायग्राम/चित्र समस्या", "टाइपिंग/अन्य संदेह"];

    document.getElementById("photoModalTitle").textContent = `प्रश्न रिपोर्ट / Doubt (QID: ${q.id})`;
    const body = document.getElementById("photoModalBody");
    body.innerHTML = `
      <div class="callout tip" style="margin-top:0;margin-bottom:10px;font-size:0.84rem;">
        <strong>कहाँ रिपोर्ट होगा?</strong> यह रिपोर्ट सीधे ऐप डेवलपर के <strong>GitHub Issues (ghost666ak/iti-fitter)</strong> पर जाएगी। अगर आप ऑफ़लाइन हैं, तो नीचे <strong>ऑफ़लाइन सेव</strong> या <strong>कॉपी</strong> कर सकते हैं।
      </div>
      <div class="report-preview-box">
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
          <span class="badge badge-purple">QID: ${escapeHtml(String(q.id))}</span>
          ${quizId ? `<span class="badge badge-blue">Quiz ID: ${escapeHtml(quizId)}</span>` : ""}
          <span class="meta-pill-muted">${escapeHtml(q.subject)} • ${escapeHtml(q.topic || "General")}</span>
        </div>
        <div style="font-weight:700;font-size:0.94rem;margin-bottom:6px;white-space:pre-line;">${escapeHtml(q.q)}</div>
        <div style="font-size:0.84rem;color:var(--success);font-weight:600;">ऐप उत्तर: ${escapeHtml(correctTxt)}</div>
      </div>
      <div class="chip-row" style="margin-top:10px;">
        ${issueTags.map((t) => `<button type="button" class="check-chip" data-rep-tag="${escapeHtml(t)}">${escapeHtml(t)}</button>`).join("")}
      </div>
      <label class="field-label" style="margin-top:8px;">समस्या / संदेह लिखें (Error or Doubt Note):
        <textarea id="reportNoteInp" class="field-input cust-fc-textarea" rows="3" placeholder="जैसे: सही उत्तर विकल्प B होना चाहिए / हिंदी अनुवाद में त्रुटि है..."></textarea>
      </label>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
        <a class="btn btn-primary btn-sm" id="ghReportLink" target="_blank" rel="noopener noreferrer">${IC.share} GitHub Issue पर रिपोर्ट करें</a>
        <button type="button" class="btn btn-sm" id="saveLocalReportBtn">${IC.download} ऑफ़लाइन सेव करें</button>
        <button type="button" class="btn btn-sm" id="copyReportTextBtn">${IC.copy} कॉपी करें</button>
      </div>
      <div id="reportCopyStatus" style="font-size:0.82rem;color:var(--success);margin-top:8px;"></div>
      <div id="savedReportsListWrap" style="margin-top:12px;"></div>
    `;

    function buildFullReport() {
      const note = (document.getElementById("reportNoteInp")?.value || "").trim();
      return ["=== ITI Fitter Question Report ===", ...baseLines, `Issue / Doubt: ${note || "(यहाँ विवरण लिखें)"}`].join("\n");
    }

    function syncGhLink() {
      const gh = document.getElementById("ghReportLink");
      if (!gh) return;
      const note = (document.getElementById("reportNoteInp")?.value || "").trim();
      const title = `Question Report: ${q.id}${quizId ? " (" + quizId + ")" : ""}${note ? " — " + note.slice(0, 45) : ""}`;
      let bodyTxt = buildFullReport();
      if (bodyTxt.length > 900) {
        bodyTxt = bodyTxt.slice(0, 880) + "\n...(truncated — full text copied if needed)";
      }
      gh.href = `${REPORT_GITHUB_ISSUES_URL}?title=${encodeURIComponent(title)}&body=${encodeURIComponent(bodyTxt)}`;
    }

    function renderSavedReportsList() {
      const wrap = document.getElementById("savedReportsListWrap");
      if (!wrap) return;
      const list = state.progress.questionReports || [];
      if (!list.length) {
        wrap.innerHTML = "";
        return;
      }
      wrap.innerHTML = `
        <div style="border-top:1px solid var(--border);padding-top:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
            <strong style="font-size:0.84rem;">सेव की गई ऑफ़लाइन रिपोर्ट्स (${list.length})</strong>
            <button type="button" class="btn btn-sm" id="copyAllSavedRepBtn" style="min-height:30px;padding:3px 10px;font-size:0.76rem;">${IC.copy} सभी कॉपी</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:6px;max-height:160px;overflow-y:auto;">
            ${list
              .slice()
              .reverse()
              .map((r, rIdx) => {
                const origIdx = list.length - 1 - rIdx;
                return `
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 8px;background:var(--surface-alt);border:1px solid var(--border);border-radius:8px;font-size:0.8rem;">
                    <div style="min-width:0;flex:1;">
                      <strong>${escapeHtml(String(r.qid))}</strong>${r.quizId ? ` (${escapeHtml(r.quizId)})` : ""}: ${escapeHtml(r.note || "No note")}
                      <span style="color:var(--text-muted);"> • ${escapeHtml(r.date || "")}</span>
                    </div>
                    <button type="button" class="btn btn-sm" data-del-saved-rep="${origIdx}" style="min-height:28px;padding:2px 8px;" aria-label="हटाएँ">${IC.trash}</button>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      `;
      document.getElementById("copyAllSavedRepBtn")?.addEventListener("click", async () => {
        const allTxt = (state.progress.questionReports || []).map((r) => r.text).join("\n\n");
        const ok = await copyTextSafe(allTxt);
        const stEl = document.getElementById("reportCopyStatus");
        if (stEl) stEl.textContent = ok ? "✅ सभी सेव की गई रिपोर्ट्स कॉपी हो गईं!" : "⚠️ कॉपी नहीं हो सका।";
      });
      wrap.querySelectorAll("[data-del-saved-rep]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-del-saved-rep"));
          state.progress.questionReports.splice(idx, 1);
          saveProgress();
          renderSavedReportsList();
        });
      });
    }

    syncGhLink();
    renderSavedReportsList();

    body.querySelectorAll("[data-rep-tag]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const inp = document.getElementById("reportNoteInp");
        const tag = btn.getAttribute("data-rep-tag");
        if (inp) {
          const clean = inp.value.replace(/^([^—\n]+—\s*)/, "").trim();
          inp.value = clean ? `${tag} — ${clean}` : `${tag} — `;
          inp.focus();
          syncGhLink();
        }
      });
    });

    document.getElementById("reportNoteInp")?.addEventListener("input", syncGhLink);
    document.getElementById("saveLocalReportBtn")?.addEventListener("click", () => {
      const note = (document.getElementById("reportNoteInp")?.value || "").trim() || "Marked for review";
      const dup = state.progress.questionReports.some((r) => String(r.qid) === String(q.id) && r.note === note);
      if (dup) {
        const stEl = document.getElementById("reportCopyStatus");
        if (stEl) stEl.textContent = "ℹ️ यह रिपोर्ट पहले से सेव है।";
        return;
      }
      state.progress.questionReports.push({
        id: `REP-${Date.now()}`,
        qid: q.id,
        quizId: quizId || null,
        subject: q.subject,
        topic: q.topic,
        note,
        text: buildFullReport(),
        date: new Date().toLocaleDateString("hi-IN")
      });
      if (state.progress.questionReports.length > 50) {
        state.progress.questionReports = state.progress.questionReports.slice(-50);
      }
      saveProgress();
      renderSavedReportsList();
      const stEl = document.getElementById("reportCopyStatus");
      if (stEl) stEl.textContent = "✅ रिपोर्ट ऐप में ऑफ़लाइन सेव हो गई! (इंटरनेट मिलने पर GitHub या कॉपी से भेज सकते हैं)";
    });
    document.getElementById("copyReportTextBtn")?.addEventListener("click", async () => {
      const ok = await copyTextSafe(buildFullReport());
      const stEl = document.getElementById("reportCopyStatus");
      if (stEl) stEl.textContent = ok ? "✅ रिपोर्ट टेक्स्ट क्लिपबोर्ड पर कॉपी हो गया!" : "⚠️ कॉपी नहीं हो सका।";
    });
    showPhotoModalDialog({ focusSelector: "#reportNoteInp" });
  }

  function getAllFlashcardsMerged() {
    const builtIn = window.ITI_FLASHCARDS || [];
    const custom = Array.isArray(state.progress && state.progress.customFlashcards)
      ? state.progress.customFlashcards.map((c) => ({ ...c, custom: true }))
      : [];
    return [...custom, ...builtIn];
  }

  let quotaWarnShown = false;
  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch (e) {
      console.warn("Could not save progress:", e);
      if (!quotaWarnShown) {
        quotaWarnShown = true;
        showToast("⚠️ ब्राउज़र स्टोरेज भर गया है — बैकअप JSON डाउनलोड करके पुराना इतिहास साफ़ करें।");
      }
    }
    updateSidebarProgress();
  }

  function getAllChaptersFlat() {
    const arr = [];
    window.ITI_SYLLABUS.subjects.forEach((s) => {
      s.chapters.forEach((c) => arr.push({ ...c, subjectTitle: s.title, subjectId: s.id }));
    });
    return arr;
  }

  function getVisibleSubjects() {
    const subjects = window.ITI_SYLLABUS.subjects || [];
    if (state.yearFilter === "y1") return subjects.filter((s) => (s.year || 1) === 1);
    if (state.yearFilter === "y2") return subjects.filter((s) => s.year === 2);
    return subjects;
  }

  function getVisibleChaptersFlat() {
    const arr = [];
    getVisibleSubjects().forEach((s) => {
      s.chapters.forEach((c) => arr.push({ ...c, subjectTitle: s.title, subjectId: s.id }));
    });
    return arr;
  }

  function getNextTopicRecommendation() {
    const all = getVisibleChaptersFlat();
    if (!all.length) return getAllChaptersFlat()[0];
    if (!state.progress.hasStarted) {
      return { ...all[0], subSectionId: null, subTitle: null };
    }
    if (!state.fastTrackMode) {
      const curChId = state.view === "notes" ? state.currentChapterId : null;
      const curSubId = state.view === "notes" ? state.currentSubSectionId : null;
      for (const ch of all) {
        const chSt = state.progress.chapters[ch.id] || "not_started";
        if (chSt === "practised" || chSt === "mastered") continue;
        const subs = getChapterSubSections(ch.id);
        if (subs.length) {
          const hasAnyDone = subs.some((s) => getSubSectionState(ch.id, s.id) === "done");
          if (chSt === "not_started" && !hasAnyDone && !(curChId === ch.id && !curSubId)) {
            return { ...ch, subSectionId: null, subTitle: null };
          }
          const nextSub = subs.find((s) => {
            if (getSubSectionState(ch.id, s.id) === "done") return false;
            if (curChId === ch.id && curSubId === s.id) return false;
            return true;
          });
          if (nextSub) {
            return { ...ch, subSectionId: nextSub.id, subTitle: nextSub.title };
          }
          continue;
        }
        if (chSt === "not_started" || chSt === "learning" || chSt === "needs_revision") {
          return { ...ch, subSectionId: null, subTitle: null };
        }
      }
    }
    const lastIdx = state.progress.lastChapterId
      ? all.findIndex((c) => c.id === state.progress.lastChapterId)
      : -1;
    const firstNotStarted = all.find((c) => (state.progress.chapters[c.id] || "not_started") === "not_started");
    if (firstNotStarted) return { ...firstNotStarted, subSectionId: null, subTitle: null };
    const needsRev = all.find((c) => ["learning", "needs_revision"].includes(state.progress.chapters[c.id]));
    if (needsRev) return { ...needsRev, subSectionId: null, subTitle: null };
    if (lastIdx >= 0 && lastIdx + 1 < all.length) return { ...all[lastIdx + 1], subSectionId: null, subTitle: null };
    return { ...all[0], subSectionId: null, subTitle: null };
  }

  // Theme (System Auto when THEME_KEY is null/empty/"system", explicit Light/Dark once user picks)
  function getSystemTheme() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function getThemePref() {
    try {
      const val = localStorage.getItem(THEME_KEY);
      if (val === "light" || val === "dark") return val;
    } catch {}
    return "system";
  }

  function applyTheme() {
    const pref = getThemePref();
    const resolved = pref === "system" ? getSystemTheme() : pref;
    document.documentElement.setAttribute("data-theme", resolved);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", resolved === "dark" ? "#0f172a" : "#1d4ed8");
  }

  function setThemePref(pref) {
    try {
      if (pref === "light" || pref === "dark") {
        localStorage.setItem(THEME_KEY, pref);
      } else {
        localStorage.removeItem(THEME_KEY);
      }
    } catch {}
    applyTheme();
  }

  function initTheme() {
    applyTheme();
    if (window.matchMedia) {
      const mq = window.matchMedia("(prefers-color-scheme: dark)");
      const onSysChange = () => {
        if (getThemePref() === "system") applyTheme();
      };
      if (mq.addEventListener) mq.addEventListener("change", onSysChange);
      else if (mq.addListener) mq.addListener(onSysChange);
    }
  }

  function renderMobileBottomNav() {
    const nav = document.getElementById("mobileBottomNav");
    if (!nav) return;
    const shortcuts = loadShortcuts();
    nav.innerHTML = shortcuts
      .map((viewKey) => {
        const meta = SHORTCUT_CATALOG.find((s) => s.view === viewKey) || SHORTCUT_CATALOG[0];
        return `<button class="mnav-btn" data-view="${meta.view}">${meta.icon()}<span>${meta.shortLabel}</span></button>`;
      })
      .join("");
    nav.querySelectorAll(".mnav-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchView(btn.getAttribute("data-view"));
        closeMobileSidebar(false);
      });
    });
    setActiveNavTabs();
  }

  // Helpers: Toast, Subsections, Share, Kebab Menu & Quiz Redirect
  let toastTimerId = null;
  function showToast(message) {
    let el = document.getElementById("appToastBanner");
    if (!el) {
      el = document.createElement("div");
      el.id = "appToastBanner";
      el.className = "app-toast";
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.remove("hidden");
    if (toastTimerId) clearTimeout(toastTimerId);
    toastTimerId = setTimeout(() => {
      el.classList.add("hidden");
    }, 2400);
  }

  function getChapterSubSections(chapterId) {
    const note = window.ITI_NOTES[chapterId];
    return note && Array.isArray(note.subSections) ? note.subSections : [];
  }

  function getSubSectionKey(chapterId, subId) {
    return `${chapterId}::${subId}`;
  }

  function getSubSectionState(chapterId, subId) {
    return (state.progress.subSections && state.progress.subSections[getSubSectionKey(chapterId, subId)]) || "none";
  }

  function setSubSectionState(chapterId, subId, val) {
    if (!state.progress.subSections) state.progress.subSections = {};
    const key = getSubSectionKey(chapterId, subId);
    const prev = state.progress.subSections[key];
    if (!val || val === "none") delete state.progress.subSections[key];
    else state.progress.subSections[key] = val;
    state.progress.hasStarted = true;
    saveProgress();
    if (val === "done" && prev !== "done") {
      const awardKey = `${getLocalDateStr()}::${key}`;
      if (!awardedTopicKeysToday.has(awardKey) && !hasDailyAwardKey("topic", awardKey)) {
        awardedTopicKeysToday.add(awardKey);
        markDailyAwardKey("topic", awardKey);
        recordStudyActivity("topic", 1);
      }
    }
  }

  function stripHtmlToPlain(html) {
    const tmp = document.createElement("div");
    tmp.innerHTML = html || "";
    return (tmp.textContent || tmp.innerText || "").replace(/\s+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  }

  const LIVE_SITE_URL = "https://iti-fitter.vercel.app/";

  function getShareLink(chapterId, subSectionId) {
    const base =
      location.protocol === "http:" || location.protocol === "https:"
        ? `${location.origin}${location.pathname}`
        : LIVE_SITE_URL;
    const params = new URLSearchParams();
    if (chapterId) params.set("ch", chapterId);
    if (subSectionId) params.set("sub", subSectionId);
    const qs = params.toString();
    return qs ? `${base}?${qs}` : base;
  }

  function openShareModal(title, fullText, shareUrl) {
    const modal = document.getElementById("photoModal");
    if (!modal) return;
    document.getElementById("photoModalTitle").textContent = "शेयर करें (Share)";
    const waHref = `https://wa.me/?text=${encodeURIComponent(fullText)}`;
    const tgHref = `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(fullText)}`;
    const body = document.getElementById("photoModalBody");
    body.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:10px;">
        <div style="font-size:0.86rem;color:var(--text-muted);">नीचे दिए गए विकल्प से पूरा टेक्स्ट व लिंक शेयर करें:</div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <a class="btn btn-success btn-sm" href="${waHref}" target="_blank" rel="noopener noreferrer">${IC.share} WhatsApp पर भेजें</a>
          <a class="btn btn-primary btn-sm" href="${tgHref}" target="_blank" rel="noopener noreferrer">${IC.share} Telegram पर भेजें</a>
          <button type="button" class="btn btn-sm" id="shareModalCopyBtn">${IC.copy} Text कॉपी करें</button>
        </div>
        <textarea id="sharePreviewArea" readonly style="width:100%;min-height:190px;padding:10px;border-radius:8px;border:1px solid var(--border);background:var(--surface-alt);color:var(--text);font-size:0.84rem;line-height:1.5;resize:vertical;"></textarea>
      </div>
    `;
    const ta = document.getElementById("sharePreviewArea");
    if (ta) ta.value = fullText;
    document.getElementById("shareModalCopyBtn")?.addEventListener("click", async () => {
      const ok = await copyTextSafe(fullText);
      showToast(ok ? "टेक्स्ट कॉपी हो गया!" : "कॉपी नहीं हो सका।");
    });
    showPhotoModalDialog();
  }

  async function shareNotesText(title, bodyText, shareUrl) {
    const link = shareUrl || LIVE_SITE_URL;
    const fullText = `${title}\n\n${bodyText}\n\n🔗 ऑनलाइन पढ़ें: ${link}\n— ITI Fitter Study Portal`;
    if (navigator.share) {
      try {
        await navigator.share({ title, text: fullText });
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }
    openShareModal(title, fullText, link);
  }

  function buildChapterShareText(chapterId, subSectionId) {
    const note = window.ITI_NOTES[chapterId];
    const shareUrl = getShareLink(chapterId, subSectionId);
    if (!note) return { title: "ITI Fitter Notes", text: "", shareUrl };
    if (subSectionId) {
      const sub = getChapterSubSections(chapterId).find((s) => s.id === subSectionId);
      if (sub) {
        const text = (sub.sections || [])
          .map((sec) => `${sec.heading}\n${stripHtmlToPlain(sec.html)}`)
          .join("\n\n");
        return { title: `${note.title} — ${sub.title}`, text: text.slice(0, 3200), shareUrl };
      }
    }
    const text = `${note.summary}\n\n` + (note.sections || [])
      .map((sec) => `${sec.heading}\n${stripHtmlToPlain(sec.html)}`)
      .join("\n\n");
    return { title: `${note.title} [Summary]`, text: text.slice(0, 3200), shareUrl };
  }

  function normalizeQuizSubjectId(subId) {
    if (subId === "ES" || subId === "ES2") return "ES";
    if (subId === "WCS" || subId === "WCS2") return "WCS";
    if (subId === "ED" || subId === "ED2") return "ED";
    return "TT";
  }

  function redirectToQuizBuilder({ subjects, chapters, topic }) {
    closeKebabMenu();
    if (state.quiz && !state.quiz.submitted) {
      const hasAns = state.quiz.answers.some((a) => a !== null);
      if (hasAns && !window.confirm("एक क्विज़ अभी चल रहा है — क्या आप उसे छोड़कर Manual Quiz Builder खोलना चाहते हैं?")) {
        return;
      }
      if (state.quiz.timerId) clearInterval(state.quiz.timerId);
      state.quiz = null;
    } else if (state.quiz && state.quiz.submitted) {
      state.quiz = null;
    }

    const chList = Array.isArray(chapters) ? [...chapters] : [];
    const hasY2Target =
      (Array.isArray(subjects) && subjects.some((s) => /^(TT2|ES2|WCS2|ED2|PR2)$/.test(s))) ||
      chList.some((cid) => /^(tt2|es2|wcs2|ed2|pr2)_/.test(cid));
    const hasY1Target =
      (Array.isArray(subjects) && subjects.some((s) => /^(TT|ES|WCS|ED|PR1)$/.test(s))) ||
      chList.some((cid) => !/^(tt2|es2|wcs2|ed2|pr2)_/.test(cid));

    if (hasY2Target && state.yearFilter === "y1") {
      state.yearFilter = "y2";
      saveYearFilter("y2");
      syncYearFilterPills();
      syncHeaderBrandSub();
      renderSubjectTree();
      updateSidebarProgress();
    } else if (hasY1Target && !hasY2Target && state.yearFilter === "y2" && chList.length) {
      state.yearFilter = "y1";
      saveYearFilter("y1");
      syncYearFilterPills();
      syncHeaderBrandSub();
      renderSubjectTree();
      updateSidebarProgress();
    }

    if (Array.isArray(subjects) && subjects.length) {
      state.builder.subjects = Array.from(new Set(subjects.map(normalizeQuizSubjectId)));
    }
    state.builder.chapters = chList;
    state.builder.topic = topic || "ALL";
    state.builder.distMode = "auto";
    activeQuizTab = "builder";
    builderAdvOpen = Boolean(chList.length || (topic && topic !== "ALL"));
    state.selectMode = false;
    state.selectedChapters = {};
    closeMobileSidebar(false);
    switchView("quiz");
    showToast("Manual Quiz Builder चुने हुए विकल्प के साथ तैयार है!");
  }

  function closeKebabMenu() {
    const existing = document.getElementById("sidebarKebabMenu");
    if (existing) existing.remove();
  }

  function positionKebabMenu(menu, anchorEl) {
    const rect = anchorEl.getBoundingClientRect();
    menu.style.top = "0px";
    menu.style.left = "0px";
    document.body.appendChild(menu);
    const mw = menu.offsetWidth || 225;
    const mh = menu.offsetHeight || 220;
    let left = Math.min(rect.right - mw + 6, window.innerWidth - mw - 10);
    if (left < 10) left = Math.max(10, Math.min(rect.left, window.innerWidth - mw - 10));
    let top = rect.bottom + 4;
    if (top + mh > window.innerHeight - 10) {
      top = Math.max(10, rect.top - mh - 4);
    }
    menu.style.left = `${left}px`;
    menu.style.top = `${top}px`;
  }

  function openKebabMenu(type, payload, anchorEl) {
    const prev = document.getElementById("sidebarKebabMenu");
    const sameKey = `${type}:${payload.id}:${payload.subId || ""}`;
    if (prev && prev.dataset.menuKey === sameKey) {
      prev.remove();
      return;
    }
    closeKebabMenu();

    const menu = document.createElement("div");
    menu.id = "sidebarKebabMenu";
    menu.className = "kebab-menu";
    menu.dataset.menuKey = sameKey;
    menu.setAttribute("role", "menu");

    if (type === "subject") {
      const sub = window.ITI_SYLLABUS.subjects.find((s) => s.id === payload.id);
      if (!sub) return;
      const hasAnySubs = sub.chapters.some((c) => getChapterSubSections(c.id).length > 0);
      menu.innerHTML = `
        <button class="kebab-menu-item" data-act="sub-quiz">${IC.zap} Quick Test (Quiz Builder)</button>
        <button class="kebab-menu-item" data-act="sub-select">${IC.checkSquare} Select Chapters</button>
        ${!state.fastTrackMode && hasAnySubs ? `
          <div class="kebab-menu-sep"></div>
          <button class="kebab-menu-item" data-act="sub-expand-all">${IC.chevronDown} सभी Topics खोलें</button>
          <button class="kebab-menu-item" data-act="sub-collapse-all">${IC.chevronRight} सभी Topics समेटें</button>
        ` : ""}
      `;
      menu.querySelector('[data-act="sub-quiz"]').addEventListener("click", () => {
        const chIds = /^(PR1|PR2|TT2|ES2|WCS2|ED2)$/.test(sub.id) ? sub.chapters.map((c) => c.id) : [];
        redirectToQuizBuilder({ subjects: [sub.id], chapters: chIds, topic: "ALL" });
      });
      menu.querySelector('[data-act="sub-select"]').addEventListener("click", () => {
        closeKebabMenu();
        state.selectMode = true;
        state.collapsedSubjects[sub.id] = false;
        renderSubjectTree();
      });
      menu.querySelector('[data-act="sub-expand-all"]')?.addEventListener("click", () => {
        closeKebabMenu();
        state.collapsedSubjects[sub.id] = false;
        sub.chapters.forEach((c) => {
          if (getChapterSubSections(c.id).length) state.expandedChapters[c.id] = true;
        });
        renderSubjectTree();
      });
      menu.querySelector('[data-act="sub-collapse-all"]')?.addEventListener("click", () => {
        closeKebabMenu();
        sub.chapters.forEach((c) => { state.expandedChapters[c.id] = false; });
        renderSubjectTree();
      });
    } else if (type === "chapter") {
      const chId = payload.id;
      const subId = payload.subId;
      const hasSubs = getChapterSubSections(chId).length > 0;
      const curSt = state.progress.chapters[chId] || "not_started";
      const statusShort = {
        not_started: "बाकी",
        learning: "पढ़ रहे",
        needs_revision: "Revision",
        practised: "Practised",
        mastered: "Mastered"
      };
      menu.innerHTML = `
        ${!state.fastTrackMode && hasSubs ? `<button class="kebab-menu-item" data-act="ch-summary">${IC.book} Summary खोलें</button>` : ""}
        <button class="kebab-menu-item" data-act="ch-quiz">${IC.zap} Quick Test (Quiz Builder)</button>
        <button class="kebab-menu-item" data-act="ch-select">${IC.checkSquare} Select</button>
        <button class="kebab-menu-item" data-act="ch-share">${IC.share} Share Summary</button>
        <div class="kebab-menu-sep"></div>
        <div class="kebab-status-label">Mark for Status</div>
        <div class="kebab-status-chips">
          ${Object.entries(statusShort)
            .map(([k, lbl]) => `<button class="kebab-status-chip ${k === curSt ? "active" : ""}" data-ch-st="${k}">${lbl}</button>`)
            .join("")}
        </div>
      `;
      menu.querySelector('[data-act="ch-summary"]')?.addEventListener("click", () => {
        closeKebabMenu();
        openChapter(chId, null);
        closeMobileSidebar();
      });
      menu.querySelector('[data-act="ch-quiz"]').addEventListener("click", () => {
        redirectToQuizBuilder({ subjects: [subId], chapters: [chId], topic: "ALL" });
      });
      menu.querySelector('[data-act="ch-select"]').addEventListener("click", () => {
        closeKebabMenu();
        state.selectMode = true;
        state.selectedChapters[chId] = true;
        renderSubjectTree();
      });
      menu.querySelector('[data-act="ch-share"]').addEventListener("click", () => {
        closeKebabMenu();
        const { title, text, shareUrl } = buildChapterShareText(chId, null);
        shareNotesText(title, text, shareUrl);
      });
      menu.querySelectorAll("[data-ch-st]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const nextSt = btn.getAttribute("data-ch-st");
          state.progress.chapters[chId] = nextSt;
          state.progress.hasStarted = true;
          saveProgress();
          closeKebabMenu();
          renderSubjectTree();
          if (state.view === "notes" && state.currentChapterId === chId) {
            renderChapter(document.getElementById("mainContent"), chId, state.currentSubSectionId);
          }
          showToast(`स्थिति अपडेट: ${STATUS_LABELS[nextSt] || nextSt}`);
        });
      });
    } else if (type === "topic") {
      const chId = payload.id;
      const subId = payload.subId;
      const subjectCode = payload.subjectCode;
      const curState = getSubSectionState(chId, subId);
      menu.innerHTML = `
        <button class="kebab-menu-item" data-act="tp-done">${IC.check} ${curState === "done" ? "Unread करें" : "पढ़ा गया (Mark Done)"}</button>
        <button class="kebab-menu-item" data-act="tp-rev">${IC.star} ${curState === "revision" ? "Revision हटाएँ" : "Mark for Revision"}</button>
        <button class="kebab-menu-item" data-act="tp-quiz">${IC.zap} Quick Test (Quiz Builder)</button>
        <button class="kebab-menu-item" data-act="tp-share">${IC.share} Share Topic</button>
      `;
      menu.querySelector('[data-act="tp-done"]').addEventListener("click", () => {
        setSubSectionState(chId, subId, curState === "done" ? "none" : "done");
        closeKebabMenu();
        renderSubjectTree();
        if (state.view === "notes" && state.currentChapterId === chId) {
          renderChapter(document.getElementById("mainContent"), chId, state.currentSubSectionId);
        }
      });
      menu.querySelector('[data-act="tp-rev"]').addEventListener("click", () => {
        setSubSectionState(chId, subId, curState === "revision" ? "none" : "revision");
        closeKebabMenu();
        renderSubjectTree();
        if (state.view === "notes" && state.currentChapterId === chId) {
          renderChapter(document.getElementById("mainContent"), chId, state.currentSubSectionId);
        }
      });
      menu.querySelector('[data-act="tp-quiz"]').addEventListener("click", () => {
        redirectToQuizBuilder({ subjects: [subjectCode], chapters: [chId], topic: "ALL" });
      });
      menu.querySelector('[data-act="tp-share"]').addEventListener("click", () => {
        closeKebabMenu();
        const { title, text, shareUrl } = buildChapterShareText(chId, subId);
        shareNotesText(title, text, shareUrl);
      });
    }

    positionKebabMenu(menu, anchorEl);
  }

  // Sidebar & Navigation
  function renderSubjectTree() {
    const tree = document.getElementById("subjectTree");
    if (!tree) return;
    const nextRec = state.progress.hasStarted ? getNextTopicRecommendation() : null;
    const expandedMap = state.expandedChapters || {};
    const collapsedSubs = state.collapsedSubjects || {};

    const subjectsHtml = getVisibleSubjects()
      .map((sub) => {
        const chaptersHtml = sub.chapters
          .map((ch) => {
            const st = state.progress.chapters[ch.id] || "not_started";
            const dot = `<span class="status-dot ${st}" title="${STATUS_LABELS[st] || st}"></span>`;
            const subs = getChapterSubSections(ch.id);
            const hasSubs = subs.length > 0;
            const showSubs = !state.fastTrackMode && hasSubs;
            const isExpanded = Boolean(expandedMap[ch.id]);
            const isChActive = state.view === "notes" && state.currentChapterId === ch.id;
            const isSummaryActive = isChActive && !state.currentSubSectionId;
            const nextTag = nextRec && nextRec.id === ch.id && !nextRec.subSectionId ? `<span class="badge badge-amber">NEXT</span>` : "";
            const nbTag = ch.notebookSynced ? `<span title="हस्तलिखित नोट्स उपलब्ध" style="color:var(--text-muted);display:inline-flex;vertical-align:middle;">${IC.noteDoc}</span>` : "";

            if (state.selectMode) {
              const checked = Boolean(state.selectedChapters[ch.id]);
              return `
                <div class="chapter-item-wrap">
                  <div class="chapter-row ${checked ? "active" : ""}">
                    <input type="checkbox" class="sidebar-select-chk" data-select-ch="${ch.id}" ${checked ? "checked" : ""} aria-label="Select ${ch.title}" />
                    <button type="button" class="chapter-main-btn" data-toggle-select-row="${ch.id}">
                      <span style="display:flex;align-items:center;gap:5px;min-width:0;">${dot}<span class="chapter-title-text">${ch.title}</span></span>
                    </button>
                  </div>
                </div>
              `;
            }

            const subListHtml =
              showSubs && isExpanded
                ? `<div class="subsection-list">
                    ${subs
                      .map((sec) => {
                        const subSt = getSubSectionState(ch.id, sec.id);
                        const markIcon =
                          subSt === "done"
                            ? `<span class="sub-state-icon done" title="पढ़ा गया">✓</span>`
                            : subSt === "revision"
                            ? `<span class="sub-state-icon revision" title="Revision के लिए चिह्नित">★</span>`
                            : `<span class="sub-state-icon none">•</span>`;
                        const subActive = isChActive && state.currentSubSectionId === sec.id ? "active" : "";
                        const subNextTag =
                          nextRec && nextRec.id === ch.id && nextRec.subSectionId === sec.id
                            ? `<span class="badge badge-amber">NEXT</span>`
                            : "";
                        return `
                          <div class="subsection-row ${subActive}">
                            <button type="button" class="subsection-main-btn" data-open-sub="${ch.id}::${sec.id}">
                              ${markIcon}
                              <span class="chapter-title-text" style="flex:1;">${sec.title}</span>
                              ${subNextTag}
                            </button>
                            <button type="button" class="kebab-btn" data-kebab-topic="${ch.id}::${sec.id}::${sub.id}" aria-label="Topic Options" title="Topic विकल्प">
                              ${IC.moreVertical}
                            </button>
                          </div>
                        `;
                      })
                      .join("")}
                  </div>`
                : "";

            return `
              <div class="chapter-item-wrap">
                <div class="chapter-row ${isChActive && (!showSubs || isSummaryActive) ? "active" : ""}">
                  ${
                    showSubs
                      ? `<button type="button" class="expand-btn" data-expand-ch="${ch.id}" aria-label="Toggle Topics" aria-expanded="${isExpanded}">
                          ${isExpanded ? IC.chevronDown : IC.chevronRight}
                        </button>`
                      : ""
                  }
                  <button type="button" class="chapter-main-btn" data-chapter-row="${ch.id}">
                    <span style="display:flex;align-items:center;gap:5px;min-width:0;">${dot}<span class="chapter-title-text">${ch.title}</span> ${nbTag}</span>
                    ${nextTag}
                  </button>
                  <button type="button" class="kebab-btn" data-kebab-chapter="${ch.id}::${sub.id}" aria-label="Chapter Options" title="अध्याय विकल्प">
                    ${IC.moreVertical}
                  </button>
                </div>
                ${subListHtml}
              </div>
            `;
          })
          .join("");

        return `
          <div class="subject-group">
            <div class="subject-row">
              <button type="button" class="subject-header" data-toggle-subject="${sub.id}">
                <span>${sub.title}</span>
                <span class="badge ${sub.badgeClass}">${sub.badge}</span>
              </button>
              <button type="button" class="kebab-btn" data-kebab-subject="${sub.id}" aria-label="Subject Options" title="विषय विकल्प">
                ${IC.moreVertical}
              </button>
            </div>
            <div class="subject-chapters ${collapsedSubs[sub.id] ? "hidden" : ""}" id="sub-list-${sub.id}">
              ${chaptersHtml}
            </div>
          </div>
        `;
      })
      .join("");

    const selectedIds = Object.keys(state.selectedChapters).filter((k) => state.selectedChapters[k]);
    const selectBarHtml = state.selectMode
      ? `
      <div class="sidebar-select-bar">
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.82rem;">
          <strong>${selectedIds.length} अध्याय चयनित</strong>
          <button type="button" class="btn btn-sm" id="selectAllChBtn" style="min-height:28px;padding:3px 8px;font-size:0.74rem;">All / Clear</button>
        </div>
        <div class="sidebar-select-actions">
          <button type="button" class="btn btn-sm btn-primary" id="selQuickTestBtn" ${selectedIds.length ? "" : "disabled"}>${IC.zap} Quick Test</button>
          <select id="selBulkStatus" class="status-select" style="min-height:36px;padding:4px 8px;font-size:0.78rem;flex:1;" ${selectedIds.length ? "" : "disabled"}>
            <option value="">Mark Status...</option>
            ${Object.entries(STATUS_LABELS).map(([k, lbl]) => `<option value="${k}">${lbl}</option>`).join("")}
          </select>
          <button type="button" class="btn btn-sm" id="selCancelBtn">रद्द</button>
        </div>
      </div>
    `
      : "";

    tree.innerHTML = subjectsHtml + selectBarHtml;

    if (state.selectMode) {
      tree.querySelectorAll("[data-select-ch]").forEach((cb) => {
        cb.addEventListener("change", () => {
          const cid = cb.getAttribute("data-select-ch");
          state.selectedChapters[cid] = cb.checked;
          renderSubjectTree();
        });
      });
      tree.querySelectorAll("[data-toggle-select-row]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const cid = btn.getAttribute("data-toggle-select-row");
          state.selectedChapters[cid] = !state.selectedChapters[cid];
          renderSubjectTree();
        });
      });
      document.getElementById("selectAllChBtn")?.addEventListener("click", () => {
        const all = getVisibleChaptersFlat();
        const allChecked = all.every((c) => state.selectedChapters[c.id]);
        all.forEach((c) => { state.selectedChapters[c.id] = !allChecked; });
        renderSubjectTree();
      });
      document.getElementById("selQuickTestBtn")?.addEventListener("click", () => {
        if (!selectedIds.length) return;
        const subSet = new Set();
        getAllChaptersFlat().forEach((c) => {
          if (selectedIds.includes(c.id)) subSet.add(normalizeQuizSubjectId(c.subjectId));
        });
        redirectToQuizBuilder({ subjects: Array.from(subSet), chapters: selectedIds, topic: "ALL" });
      });
      document.getElementById("selBulkStatus")?.addEventListener("change", (e) => {
        const st = e.target.value;
        if (!st || !selectedIds.length) return;
        selectedIds.forEach((cid) => { state.progress.chapters[cid] = st; });
        state.progress.hasStarted = true;
        saveProgress();
        state.selectMode = false;
        state.selectedChapters = {};
        renderSubjectTree();
        showToast(`${selectedIds.length} अध्यायों की स्थिति अपडेट की गई!`);
      });
      document.getElementById("selCancelBtn")?.addEventListener("click", () => {
        state.selectMode = false;
        state.selectedChapters = {};
        renderSubjectTree();
      });
    } else {
      tree.querySelectorAll("[data-expand-ch]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const chId = btn.getAttribute("data-expand-ch");
          state.expandedChapters[chId] = !state.expandedChapters[chId];
          renderSubjectTree();
        });
      });

      tree.querySelectorAll("[data-chapter-row]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const chId = btn.getAttribute("data-chapter-row");
          const subs = getChapterSubSections(chId);
          if (!state.fastTrackMode && subs.length) {
            state.expandedChapters[chId] = !state.expandedChapters[chId];
            renderSubjectTree();
          } else {
            openChapter(chId, null);
            closeMobileSidebar();
          }
        });
      });

      tree.querySelectorAll("[data-open-sub]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const [chId, subId] = btn.getAttribute("data-open-sub").split("::");
          openChapter(chId, subId);
          closeMobileSidebar();
        });
      });

      tree.querySelectorAll("[data-kebab-subject]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          openKebabMenu("subject", { id: btn.getAttribute("data-kebab-subject") }, btn);
        });
      });

      tree.querySelectorAll("[data-kebab-chapter]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const [id, subId] = btn.getAttribute("data-kebab-chapter").split("::");
          openKebabMenu("chapter", { id, subId }, btn);
        });
      });

      tree.querySelectorAll("[data-kebab-topic]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const [id, subId, subjectCode] = btn.getAttribute("data-kebab-topic").split("::");
          openKebabMenu("topic", { id, subId, subjectCode }, btn);
        });
      });
    }

    tree.querySelectorAll("[data-toggle-subject]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-toggle-subject");
        state.collapsedSubjects[id] = !state.collapsedSubjects[id];
        const box = document.getElementById(`sub-list-${id}`);
        if (box) box.classList.toggle("hidden", Boolean(state.collapsedSubjects[id]));
      });
    });
  }

  function updateSidebarProgress() {
    const all = getVisibleChaptersFlat();
    const done = all.filter((c) => {
      const s = state.progress.chapters[c.id];
      return s === "practised" || s === "mastered";
    }).length;
    const pct = all.length ? Math.round((done / all.length) * 100) : 0;
    const lblEl = document.getElementById("sidebarProgressLabel");
    const pctEl = document.getElementById("sidebarProgressPct");
    const barEl = document.getElementById("sidebarProgressBar");
    if (lblEl) {
      lblEl.textContent =
        state.yearFilter === "y1"
          ? "Year 1 तैयारी (Practised/Mastered)"
          : state.yearFilter === "y2"
            ? "Year 2 तैयारी (Practised/Mastered)"
            : "कुल तैयारी (Year 1 + Year 2)";
    }
    if (pctEl) pctEl.textContent = `${pct}% (${done}/${all.length})`;
    if (barEl) barEl.style.width = `${pct}%`;
  }

  function setActiveNavTabs() {
    document.querySelectorAll(".nav-pill, .mnav-btn").forEach((b) => {
      const v = b.getAttribute("data-view");
      const match = v === state.view || (v === "notes-current" && state.view === "notes");
      b.classList.toggle("active", match);
    });
    const settingsBtn = document.getElementById("settingsTopBtn");
    if (settingsBtn) {
      settingsBtn.style.background = state.view === "settings" ? "var(--primary-soft)" : "";
      settingsBtn.style.borderColor = state.view === "settings" ? "var(--primary)" : "";
      settingsBtn.style.color = state.view === "settings" ? "var(--primary)" : "";
    }
  }

  function confirmLeaveActiveQuiz(targetView) {
    if (!state.quiz || targetView === "settings" || targetView === "quiz") return true;
    if (!state.quiz.submitted) {
      const hasAnswers = state.quiz.answers.some((a) => a !== null);
      if (hasAnswers && !window.confirm("क्विज़ अभी चल रहा है — क्या आप इसे छोड़कर आगे जाना चाहते हैं?")) {
        return false;
      }
    }
    if (state.quiz.timerId) clearInterval(state.quiz.timerId);
    state.quiz = null;
    return true;
  }

  function startQuizTimerInterval() {
    if (!state.quiz || !state.quiz.timerOn || state.quiz.submitted) return;
    if (state.quiz.timerId) clearInterval(state.quiz.timerId);
    state.quiz.timerId = setInterval(() => {
      if (!state.quiz || state.quiz.submitted) return;
      state.quiz.remainingSec--;
      const tEl = document.getElementById("quizTimerText");
      if (tEl) tEl.textContent = formatTime(state.quiz.remainingSec);
      if (state.quiz.remainingSec <= 0) submitQuiz();
    }, 1000);
  }

  function leaveSettings() {
    activeShortcutSlot = null;
    lastShortcutStatusMsg = "";
    expandedReminderId = null;
    streakInfoOpen = false;
    if (history.state && history.state.view === "settings" && lastNonSettingsSnapshot) {
      try {
        history.back();
        return;
      } catch {}
    }
    if (lastNonSettingsSnapshot) {
      const snap = lastNonSettingsSnapshot;
      if (snap.quizActive && state.quiz) {
        state.view = "quiz";
        setActiveNavTabs();
        renderSubjectTree();
        startQuizTimerInterval();
        renderActiveQuiz(document.getElementById("mainContent"));
        return;
      }
      if (snap.view === "notes" && snap.chapterId) {
        openChapter(snap.chapterId, snap.subSectionId || null);
        return;
      }
      switchView(snap.view || "dashboard");
      return;
    }
    switchView("dashboard");
  }

  function switchView(viewName) {
    closeKebabMenu();
    closeTopbarStreakPopover();
    if (fcAnimTimerId) {
      clearTimeout(fcAnimTimerId);
      fcAnimTimerId = null;
      isFcAnimating = false;
    }
    if (viewName === "notes-current") {
      const chId = state.progress.lastChapterId || state.currentChapterId || "tt_1_safety";
      const subId = state.fastTrackMode ? null : state.progress.lastSubSectionId || null;
      openChapter(chId, subId);
      return;
    }
    if (!isRestoringHistory && !confirmLeaveActiveQuiz(viewName)) return;
    if (state.view === "settings" && viewName !== "settings") {
      activeShortcutSlot = null;
      lastShortcutStatusMsg = "";
    }
    if (viewName === "settings" && state.view !== "settings") {
      if (state.quiz && state.quiz.timerId) {
        clearInterval(state.quiz.timerId);
        state.quiz.timerId = null;
      }
      lastNonSettingsSnapshot = {
        view: state.view || "dashboard",
        chapterId: state.view === "notes" ? state.currentChapterId : null,
        subSectionId: state.view === "notes" ? state.currentSubSectionId : null,
        quizActive: Boolean(state.view === "quiz" && state.quiz && !state.quiz.submitted)
      };
    } else if (viewName !== "settings") {
      lastNonSettingsSnapshot = { view: viewName, chapterId: null, subSectionId: null, quizActive: false };
    }
    state.view = viewName;
    pushNavHistory({ view: viewName, chapterId: null, subSectionId: null, quizActive: false, overlay: null });
    setActiveNavTabs();
    renderSubjectTree();

    const main = document.getElementById("mainContent");
    if (viewName === "dashboard") renderDashboard(main);
    else if (viewName === "qbank") renderQuestionBank(main);
    else if (viewName === "pyqbank") renderPyqBank(main);
    else if (viewName === "quiz") {
      if (state.quiz && state.quiz.timerOn && !state.quiz.submitted && !state.quiz.timerId) {
        startQuizTimerInterval();
      }
      renderQuizHome(main);
    }
    else if (viewName === "flashcards") renderFlashcards(main);
    else if (viewName === "cheatsheet") renderCheatsheet(main);
    else if (viewName === "tools") renderToolsHub(main);
    else if (viewName === "syllabus") renderSyllabus(main);
    else if (viewName === "settings") renderSettings(main);

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openChapter(chapterId, subSectionId, opts) {
    closeKebabMenu();
    if (fcAnimTimerId) {
      clearTimeout(fcAnimTimerId);
      fcAnimTimerId = null;
      isFcAnimating = false;
    }
    if (state.view === "settings") {
      activeShortcutSlot = null;
      lastShortcutStatusMsg = "";
    }
    if (!isRestoringHistory && !confirmLeaveActiveQuiz("notes")) return;
    const subs = getChapterSubSections(chapterId);
    let resolvedSubId = !state.fastTrackMode && subSectionId && subs.some((s) => s.id === subSectionId)
      ? subSectionId
      : null;

    if (!state.fastTrackMode && resolvedSubId) {
      state.expandedChapters[chapterId] = true;
    }

    lastNonSettingsSnapshot = { view: "notes", chapterId, subSectionId: resolvedSubId, quizActive: false };
    state.view = "notes";
    state.currentChapterId = chapterId;
    state.currentSubSectionId = resolvedSubId;
    pushNavHistory({ view: "notes", chapterId, subSectionId: resolvedSubId, quizActive: false, overlay: null });
    state.progress.hasStarted = true;
    state.progress.lastChapterId = chapterId;
    state.progress.lastSubSectionId = resolvedSubId;
    if ((state.progress.chapters[chapterId] || "not_started") === "not_started") {
      state.progress.chapters[chapterId] = "learning";
    }
    saveProgress();
    setActiveNavTabs();
    renderSubjectTree();
    const mainEl = document.getElementById("mainContent");
    renderChapter(mainEl, chapterId, resolvedSubId);
    const scrollToolId = opts && opts.scrollToTool ? String(opts.scrollToTool) : "";
    if (scrollToolId) {
      const legacyMap = { vernier: "#vernierSimMount", micrometer: "#micrometerSimMount", bevel: "#bevelSimMount" };
      const targetEl = mainEl.querySelector(`[data-tool-widget="${scrollToolId}"]`) || (legacyMap[scrollToolId] ? mainEl.querySelector(legacyMap[scrollToolId]) : null);
      if (targetEl && typeof targetEl.scrollIntoView === "function") {
        setTimeout(() => {
          try { targetEl.scrollIntoView({ behavior: "smooth", block: "center" }); } catch {}
        }, 40);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==================== DASHBOARD VIEW ====================
  function renderDashboard(container) {
    const all = getVisibleChaptersFlat();
    const counts = { mastered: 0, practised: 0, learning: 0, needs_revision: 0, not_started: 0 };
    all.forEach((c) => {
      const s = state.progress.chapters[c.id] || "not_started";
      counts[s] = (counts[s] || 0) + 1;
    });
    const completedCount = counts.mastered + counts.practised;
    const pat = window.ITI_SYLLABUS.cbtPattern;

    const nextTopic = getNextTopicRecommendation();
    const lastCh = state.progress.lastChapterId
      ? all.find((c) => c.id === state.progress.lastChapterId)
      : null;

    const firstCh = all[0] || { id: state.currentChapterId || "tt_1_safety", title: "अध्याय" };
    const nextIsSummary = !nextTopic.subTitle && !state.fastTrackMode && getChapterSubSections(nextTopic.id).length > 0;
    const primaryCtaHtml = !state.progress.hasStarted
      ? `<button class="btn btn-primary" data-open-ch="${firstCh.id}" data-open-sub="">${IC.play} शुरू करें (${firstCh.title} Summary)</button>`
      : `<button class="btn btn-primary" data-open-ch="${nextTopic.id}" data-open-sub="${nextTopic.subSectionId || ""}">${IC.zap} ${nextTopic.subTitle ? `अगला टॉपिक: ${nextTopic.subTitle}` : `अगला अध्याय: ${nextTopic.title}${nextIsSummary ? " (Summary)" : ""}`}</button>`;

    const resumeCtaHtml =
      state.progress.hasStarted && lastCh && (lastCh.id !== nextTopic.id || (state.progress.lastSubSectionId || null) !== (nextTopic.subSectionId || null))
        ? `<button class="btn" data-open-ch="${lastCh.id}" data-open-sub="${state.fastTrackMode ? "" : (state.progress.lastSubSectionId || "")}">${IC.book} जारी रखें</button>`
        : "";

    const weightageHtml = pat.breakdown
      .map(
        (b) => `
      <div style="margin-bottom:10px;">
        <div style="display:flex;justify-content:space-between;font-size:0.86rem;font-weight:600;">
          <span>${b.name}</span>
          <span>${b.questions} प्रश्न (${b.marks} Marks — ${b.pct}%)</span>
        </div>
        <div class="progress-track" style="height:10px;margin-top:4px;">
          <div style="width:${b.pct}%;height:100%;background:${b.color};border-radius:999px;"></div>
        </div>
      </div>
    `
      )
      .join("");

    const sprintList =
      state.yearFilter === "y2"
        ? (window.ITI_SYLLABUS.fastTrackPlanYear2 || [])
        : state.yearFilter === "mix"
          ? [
              ...(window.ITI_SYLLABUS.fastTrackPlan || []).map((x) => ({ ...x, day: `Y1 ${x.day}` })),
              ...(window.ITI_SYLLABUS.fastTrackPlanYear2 || []).map((x) => ({ ...x, day: `Y2 ${x.day}` }))
            ]
          : (window.ITI_SYLLABUS.fastTrackPlan || []);

    const sprintHtml = sprintList
      .map((item) => {
        const btns = item.targets
          .map((tid) => {
            const note = window.ITI_NOTES[tid];
            if (!note) return "";
            return `<button class="btn btn-sm" data-open-ch="${tid}">${IC.book} ${note.title.split(":")[0]}</button>`;
          })
          .join(" ");
        const mockBtnLabel = item.day.startsWith("Y2") ? "Year 2 Practice Mock" : "75-Q Mock Test";
        return `
        <div class="stat-box" style="margin-bottom:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
            <strong>${item.day}: ${item.focus}</strong>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">${btns || `<button class="btn btn-sm btn-primary" data-sprint-mock="${item.day.startsWith("Y2") ? "Y2_FULL" : "FULL_MOCK"}">${IC.quiz} ${mockBtnLabel}</button>`}</div>
          </div>
          <div style="font-size:0.84rem;color:var(--text-muted);margin-top:6px;">${IC.bulb} ${item.tip}</div>
        </div>
      `;
      })
      .join("");

    const totalBankCount = filterByYearMode(getQuestionBank(), getQuestionYear).length;
    const totalPyqCount = state.yearFilter === "y2" ? 0 : getPyqBank().length;
    const yrLabel = getYearModeLabel();
    const dashHeading =
      state.yearFilter === "y2"
        ? "ITI Fitter Year 2 CBT — संपूर्ण अध्ययन व परीक्षा तैयारी"
        : state.yearFilter === "mix"
          ? "ITI Fitter (Year 1 + Year 2) — संपूर्ण अध्ययन पोर्टल"
          : "ITI Fitter Year 1 CBT — संपूर्ण अध्ययन व परीक्षा तैयारी";
    const toolShortcutTarget = state.yearFilter === "y2" ? "sine-bar" : "micrometer";
    const toolShortcutLbl = state.yearFilter === "y2" ? "Sine Bar &amp; Slip Gauge Simulator (Year 2)" : "Micrometer (0.01 mm Simulator)";
    const mockBtnTitle = state.yearFilter === "y2" ? "Year 2 Practice Mock Test" : "75-प्रश्न Full CBT Mock Test";
    const sprintTitle =
      state.yearFilter === "y2"
        ? "7-Day Year 2 Exam Sprint Plan"
        : state.yearFilter === "mix"
          ? "14-Day Combined (Year 1 + Year 2) Study Plan"
          : "7-Day Year 1 Fast-Track Exam Sprint Plan";
    const rems = loadReminders();
    const todayStr = getLocalDateStr();
    const dueBanners = rems.filter((r) => r.enabled && r.lastNotifiedDate === todayStr && r.dismissedDate !== todayStr);
    const reminderBannerHtml = dueBanners
      .map((rem) => {
        const meta = getReminderDisplayMeta(rem, false);
        const leadIcon = meta.iconSymbol ? `<span aria-hidden="true">${meta.iconSymbol}</span>` : IC.bell;
        return `
      <div class="reminder-banner" data-rem-banner-id="${escapeHtml(String(rem.id))}">
        <div>
          <strong style="display:flex;align-items:center;gap:6px;">${leadIcon} ${escapeHtml(meta.bannerTitle)}</strong>
          <div style="font-size:0.88rem;margin-top:2px;">${escapeHtml(rem.message)}</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-sm btn-primary" data-rem-start-id="${escapeHtml(String(rem.id))}">${IC.play} अभी शुरू करें</button>
          <button class="btn btn-sm" data-rem-dismiss-id="${escapeHtml(String(rem.id))}">ठीक है (Dismiss)</button>
        </div>
      </div>
    `;
      })
      .join("");

    const mistakeCount = getMistakeQuestions().length;
    const bookmarkCount = getBookmarkedQuestions().length;

    container.innerHTML = `
      ${reminderBannerHtml}
      <section class="hero-card">
        <span class="badge badge-amber" style="margin-bottom:8px;">DGT / NCVT ITI Fitter (NSQF Level 4) — ${yrLabel}</span>
        <h1>${dashHeading}</h1>
        <p>सरल हिंदी + अंग्रेज़ी नोट्स, डायग्राम, आधिकारिक <strong>NIMI / AITT प्रश्न बैंक</strong>, कस्टम CBT क्विज़ और ऑफ़लाइन फ्लैशकार्ड।</p>
        <div class="hero-cta-row" style="display:flex;flex-wrap:wrap;gap:10px;">
          ${primaryCtaHtml}
          ${resumeCtaHtml}
          <button class="btn btn-accent" id="dashQBankBtn">${IC.library} प्रश्न बैंक (${totalBankCount})</button>
          ${totalPyqCount ? `<button class="btn" id="dashPyqBankBtn">${IC.library} PYQ (${totalPyqCount})</button>` : ""}
          <button class="btn" id="dashCustomQuizBtn">${IC.sliders} Custom Quiz</button>
          <button class="btn" id="dashFlashBtn">${IC.cards} Flashcards</button>
        </div>
      </section>

      <div class="grid-4" style="margin-bottom:18px;">
        <div class="stat-box">
          <div class="stat-label">तैयार अध्याय (Practised/Mastered)</div>
          <div class="stat-val" style="color:var(--success);">${completedCount} / ${all.length}</div>
          <div class="stat-sub">प्रगति लोकल ब्राउज़र में सेव</div>
        </div>
        <div class="stat-box">
          <div class="stat-label">पढ़ रहे हैं (Learning)</div>
          <div class="stat-val" style="color:var(--accent);">${counts.learning}</div>
          <div class="stat-sub">अधूरे / अभ्यास हेतु</div>
        </div>
        <div class="stat-box">
          <div class="stat-label">बाकी अध्याय (Pending)</div>
          <div class="stat-val" style="color:var(--primary);">${counts.not_started + counts.needs_revision}</div>
          <div class="stat-sub">कुल ${all.length} अध्याय</div>
        </div>
        <div class="stat-box">
          <div class="stat-label">अंतिम CBT स्कोर</div>
          <div class="stat-val">${state.progress.lastScore ? escapeHtml(String(state.progress.lastScore.pct)) + "%" : "—"}</div>
          <div class="stat-sub">${state.progress.lastScore ? escapeHtml(state.progress.lastScore.label) : "अभी टेस्ट नहीं दिया"}</div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h2 class="title-with-icon" style="margin-top:0;font-size:1.1rem;">${IC.chart} <span>${yrLabel} CBT परीक्षा पैटर्न (कुल 150 अंक)</span></h2>
          <p style="font-size:0.86rem;color:var(--text-muted);margin-top:0;">
            कुल प्रश्न: <strong>${pat.totalQuestions}</strong> | समय: <strong>${pat.durationMinutes} मिनट (2 घंटे)</strong> | Negative Marking: <strong>${pat.negativeMarking}</strong>
          </p>
          ${weightageHtml}
          <div class="callout tip" style="margin-bottom:0;">
            <div class="callout-title">${IC.bulb} हाई स्कोर रणनीति</div>
            <strong>Trade Theory (76 Marks) + Employability Skills (50 Marks) = 126 / 150 Marks (84%)!</strong><br/>
            पहले TT और ES को मज़बूत करें — ES के प्रश्न बहुत सरल व स्कोरिंग होते हैं।
          </div>
        </div>

        <div class="card">
          <h2 class="title-with-icon" style="margin-top:0;font-size:1.1rem;">${IC.tool} <span>अध्ययन टूल्स व बैकअप</span></h2>
          <p style="font-size:0.86rem;color:var(--text-muted);margin-top:0;">मोबाइल पर ऑफ़लाइन पढ़ें, प्रगति का बैकअप लें या अगले टॉपिक से शुरू करें:</p>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <button class="btn btn-primary" id="dashToolsLabBtn">${IC.tool} इंटरैक्टिव टूल्स लैब (11 सिम्युलेटर व कैलकुलेटर)</button>
            <button class="btn" id="dashQuickToolBtn">${IC.ruler} ${toolShortcutLbl}</button>
            <button class="btn" id="dashReadingChallengeBtn">${IC.zap} Scale Reading Challenge (Vernier / Micrometer / Bevel)</button>
            <button class="btn" id="dashStartMockBtn">${IC.award} ${mockBtnTitle}</button>
            <button class="btn" id="dashCheatBtn">${IC.noteDoc} Master Formula Cheat Sheet</button>
            ${mistakeCount ? `<button class="btn btn-danger-outline" id="dashMistakeQuizBtn">❌ Mistake Book Quiz (${mistakeCount})</button>` : ""}
            ${bookmarkCount ? `<button class="btn" id="dashBookmarkQuizBtn">${IC.star} Bookmarked Questions Quiz (${bookmarkCount})</button>` : ""}
          </div>
          <div style="margin-top:12px;display:flex;flex-wrap:wrap;gap:8px;">
            <button class="btn btn-sm btn-primary" id="copySummaryBtn">${IC.copy} Progress Summary कॉपी</button>
            <button class="btn btn-sm" id="dashBackupSettingsBtn">${IC.settings} Backup / Restore &amp; Settings</button>
          </div>
          <div id="summaryStatusMsg" style="font-size:0.8rem;color:var(--success);margin-top:6px;"></div>
        </div>
      </div>

      <div class="card">
        <h2 class="title-with-icon" style="margin-top:0;font-size:1.15rem;">${IC.zap} <span>${sprintTitle}</span></h2>
        <p style="font-size:0.86rem;color:var(--text-muted);margin-top:0;">चुने गए सत्र (${yrLabel}) के अनुसार विषयवार तेज़ तैयारी योजना:</p>
        ${sprintHtml}
      </div>
    `;

    container.querySelectorAll("[data-open-ch]").forEach((b) => {
      b.addEventListener("click", () => openChapter(b.getAttribute("data-open-ch"), b.getAttribute("data-open-sub") || null));
    });
    document.getElementById("dashQBankBtn")?.addEventListener("click", () => switchView("qbank"));
    document.getElementById("dashPyqBankBtn")?.addEventListener("click", () => switchView("pyqbank"));
    document.getElementById("dashCustomQuizBtn").addEventListener("click", () => switchView("quiz"));
    container.querySelectorAll("[data-rem-start-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const rid = btn.getAttribute("data-rem-start-id");
        const list = loadReminders();
        const target = list.find((r) => String(r.id) === String(rid));
        if (target) {
          target.dismissedDate = getLocalDateStr();
          saveReminders(list);
          const f = target.focus;
          if (f === "notes") switchView("notes-current");
          else if (f === "pyq") switchView("pyqbank");
          else if (f === "qbank") switchView("qbank");
          else if (f === "cheatsheet") switchView("cheatsheet");
          else if (f === "syllabus") switchView("syllabus");
          else if (f === "quiz") switchView("quiz");
          else if (f === "full_mock") startPresetQuiz(state.yearFilter === "y2" ? "Y2_FULL" : "FULL_MOCK");
          else if (f === "TT" || f === "ES") startPresetQuiz(state.yearFilter === "y2" ? `Y2_${f}` : f);
          else if (f === "WCS") startPresetQuiz(state.yearFilter === "y2" ? "Y2_WCS" : "WCS");
          else if (f === "mistakes") {
            if (getMistakeQuestions().length) launchSpecialQuestionPoolQuiz("mistakes");
            else {
              switchView("quiz");
              showToast("Mistake Book अभी खाली है — Quiz खोल दिया गया।");
            }
          } else switchView("flashcards");
        }
      });
    });
    container.querySelectorAll("[data-rem-dismiss-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const rid = btn.getAttribute("data-rem-dismiss-id");
        const list = loadReminders();
        const target = list.find((r) => String(r.id) === String(rid));
        if (target) {
          target.dismissedDate = getLocalDateStr();
          saveReminders(list);
          renderDashboard(container);
        }
      });
    });
    document.getElementById("dashToolsLabBtn")?.addEventListener("click", () => switchView("tools"));
    document.getElementById("dashQuickToolBtn")?.addEventListener("click", () => {
      activeToolsLabCategory = "all";
      activeToolsLabSelected = toolShortcutTarget;
      switchView("tools");
    });
    document.getElementById("dashReadingChallengeBtn")?.addEventListener("click", () => openReadingChallengeModal("vernier"));
    document.getElementById("dashMistakeQuizBtn")?.addEventListener("click", () => launchSpecialQuestionPoolQuiz("mistakes"));
    document.getElementById("dashBookmarkQuizBtn")?.addEventListener("click", () => launchSpecialQuestionPoolQuiz("bookmarks"));
    document.getElementById("dashStartMockBtn").addEventListener("click", () => startPresetQuiz(state.yearFilter === "y2" ? "Y2_FULL" : "FULL_MOCK"));
    container.querySelectorAll("[data-sprint-mock]").forEach((b) => {
      b.addEventListener("click", () => startPresetQuiz(b.getAttribute("data-sprint-mock")));
    });
    document.getElementById("dashFlashBtn").addEventListener("click", () => switchView("flashcards"));
    document.getElementById("dashCheatBtn").addEventListener("click", () => switchView("cheatsheet"));
    document.getElementById("copySummaryBtn").addEventListener("click", copyProgressSummary);
    document.getElementById("dashBackupSettingsBtn")?.addEventListener("click", () => switchView("settings"));
  }

  // ==================== QUESTION BANK VIEWS (SHARED RENDERER) ====================
  function renderQuestionBank(container) {
    const filteredBank = filterByYearMode([...getCustomQuestions(), ...getQuestionBank()], getQuestionYear);
    const yrLabel = getYearModeLabel();
    renderBankView(container, {
      bank: filteredBank,
      filterState: state.qbankFilter,
      title: `Official NIMI &amp; AITT Question Bank (${yrLabel})`,
      subtitleHtml: (n) =>
        `चुने गए सत्र (<strong>${yrLabel}</strong>) के <strong>${n}</strong> प्रश्न — परीक्षा वर्ष/स्रोत टैग, Hint और व्याख्या सहित। (सभी प्रश्न देखने के लिए साइडबार में Mix चुनें)`,
      yearLabel: "परीक्षा वर्ष / स्रोत (Exam Year)",
      yearAllLabel: "सभी वर्ष / NIMI QB",
      quizPrefix: `Question Bank (${yrLabel})`,
      allowAddCustom: true,
      rerender: () => renderQuestionBank(container)
    });
  }

  function renderPyqBank(container) {
    const yrNotice =
      state.yearFilter === "y2"
        ? `<div class="callout tip" style="margin-top:10px;margin-bottom:0;"><strong>नोट (Year 2 सक्रिय है):</strong> यह CBT PYQ Archive मुख्यतः Year 1 पिछली परीक्षाओं के प्रश्नों का है — बुनियादी अभ्यास के लिए नीचे दिखाया जा रहा है। Year 2 के प्रश्न <strong>Official Question Bank</strong> व <strong>CBT क्विज़</strong> में उपलब्ध हैं।</div>`
        : "";
    renderBankView(container, {
      bank: getPyqBank(),
      filterState: state.pyqFilter,
      title: "CBT PYQ Practice Bank (Year 1 Archive)",
      subtitleHtml: (n) =>
        `मुख्य प्रश्न बैंक से अलग <strong>${n}</strong> पिछले वर्षों के CBT प्रश्न (Trade Theory, WCS, Engg. Drawing और Employability Skills) — डायग्राम व उत्तर कुंजी सहित।${yrNotice}`,
      yearLabel: "PYQ सेक्शन (Section)",
      yearAllLabel: "सभी सेक्शन (All)",
      quizPrefix: "CBT PYQ Bank",
      rerender: () => renderPyqBank(container)
    });
  }

  const BANK_TOPIC_LABELS = {
    tt_1_safety: "01. Safety & Occupational Health",
    tt_2_tools_overview: "02. Fitter Tools Overview",
    tt_3_steel_rule: "03. Measuring: Steel Rule",
    tt_4_calipers: "04. Measuring: Calipers",
    tt_5_micrometer: "05. Measuring: Micrometer",
    tt_6_marking: "06. Marking & Angular Tools",
    tt_7_basic_fitting: "07. Basic Fitting (Vice, File, Hacksaw, Chisel)",
    tt_8_materials: "08. Materials & Heat Treatment",
    tt_9_sheet_metal: "09. Sheet Metal, Soldering & Brazing",
    tt_10_welding: "10. Arc & Gas Welding",
    tt_11_drilling_threads: "11. Drilling, Reaming & Threads",
    tt_12_fits_grinding: "12. Fits, Gauges, Grinding & Scraping",
    tt_13_lathe_maint: "13. Lathe Turning & Maintenance",
    es_1_comm_soft: "01. Intro to ES, Comm & English",
    es_2_digital_ai: "02. Essential Digital Skills & AI",
    es_3_finance_career: "03. Financial & Legal Literacy",
    es_4_values_diversity: "04. Values, Diversity & 21st C. Skills",
    es_5_entrepreneur_customer: "05. Entrepreneurship & Customer Service",
    es_6_career_apprenticeship: "06. Career, NAPS & Job Readiness",
    wcs_1_math: "01. Units, Ratio, Trig & Mensuration",
    wcs_2_science: "02. Mass, Heat, Electricity & Levers",
    ed_1_basics: "01. Drawing Instruments, Sheets & Lines",
    ed_2_projections: "02. Scales, Polygons & Projections"
  };

  function getBankDisplayTopic(q) {
    if (q && q.custom) return q.topic || "Custom";
    if (q && getQuestionYear(q) === 1) {
      let cid = null;
      if (q.subject === "TT") cid = getStrictTTChapterId(q);
      else if (q.subject === "ES") cid = getStrictESChapterId(q);
      else if (q.subject === "WCS") cid = getStrictWCSChapterId(q);
      else if (q.subject === "ED") cid = getStrictEDChapterId(q);
      if (cid && BANK_TOPIC_LABELS[cid]) return BANK_TOPIC_LABELS[cid];
    }
    return (q && q.topic) || "General";
  }

  function renderBankView(container, cfg) {
    const bank = cfg.bank;
    const f = cfg.filterState;
    const PAGE_SIZE = 50;

    const subjects = ["ALL", "TT", "ES", "WCS", "ED"];
    const subOrder = { TT: 1, ES: 2, WCS: 3, ED: 4 };
    const years = ["ALL", ...Array.from(new Set(bank.map((q) => q.examYear).filter((y) => y != null && String(y).trim() !== "")))];
    const topicsPool = f.subject === "ALL" ? bank : bank.filter((q) => q.subject === f.subject);
    const topicRankMap = new Map();
    topicsPool.forEach((q) => {
      const lbl = getBankDisplayTopic(q);
      if (!topicRankMap.has(lbl)) {
        const sRank = subOrder[q.subject] || 9;
        const yrRank = getQuestionYear(q) === 2 ? 500 : 0;
        const numMatch = lbl.match(/^(\d+)\./);
        const chNum = numMatch ? Number(numMatch[1]) : 99;
        topicRankMap.set(lbl, sRank * 1000 + yrRank + chNum);
      }
    });
    const sortedTopics = Array.from(topicRankMap.keys()).sort((a, b) => {
      const diff = topicRankMap.get(a) - topicRankMap.get(b);
      return diff !== 0 ? diff : a.localeCompare(b);
    });
    const topics = ["ALL", ...sortedTopics];
    if (!topics.includes(f.topic)) f.topic = "ALL";
    if (!years.includes(f.year)) f.year = "ALL";
    if (!Array.isArray(f.sessionKeptIds)) f.sessionKeptIds = [];
    if (!Array.isArray(f.countedIds)) f.countedIds = [];

    function hasAnyActiveFilter() {
      return (
        f.subject !== "ALL" ||
        f.topic !== "ALL" ||
        f.year !== "ALL" ||
        Boolean(f.diagramOnly) ||
        Boolean(f.bookmarkedOnly) ||
        Boolean(f.mistakesOnly) ||
        Boolean(f.search.trim())
      );
    }

    function getFiltered() {
      const s = f.search.trim().toLowerCase();
      const bmMap = state.progress.questionBookmarks || {};
      const wrongMap = state.progress.wrongQuestionIds || {};
      const keptSet = new Set(f.sessionKeptIds.map(String));
      return bank.filter((q) => {
        const sid = String(q.id);
        if (f.subject !== "ALL" && q.subject !== f.subject) return false;
        const dispTopic = getBankDisplayTopic(q);
        if (f.topic !== "ALL" && dispTopic !== f.topic) return false;
        if (f.year !== "ALL" && q.examYear !== f.year) return false;
        if (f.diagramOnly && !q.img && !(Array.isArray(q.optionImgs) && q.optionImgs.some(Boolean))) return false;
        if (f.bookmarkedOnly && !bmMap[sid] && !keptSet.has(sid)) return false;
        if (f.mistakesOnly && !wrongMap[sid] && !keptSet.has(sid)) return false;
        if (s) {
          const hay = `${q.q || ""} ${q.topic || ""} ${dispTopic} ${q.examTag || ""} ${(q.options || []).join(" ")} ${q.exp || ""}`.toLowerCase();
          if (!hay.includes(s)) return false;
        }
        return true;
      });
    }

    function syncFilterMetaBadges() {
      const bmMap = state.progress.questionBookmarks || {};
      const wrongMap = state.progress.wrongQuestionIds || {};
      const bmEl = document.getElementById("qbBookmarkCount");
      const wrEl = document.getElementById("qbMistakeCount");
      if (bmEl) bmEl.textContent = String(bank.filter((q) => bmMap[String(q.id)]).length);
      if (wrEl) wrEl.textContent = String(bank.filter((q) => wrongMap[String(q.id)]).length);
      const rstBtn = document.getElementById("qbResetFiltersBtn");
      if (rstBtn) rstBtn.classList.toggle("hidden", !hasAnyActiveFilter());
    }

    const bmMap = state.progress.questionBookmarks || {};
    const wrongMap = state.progress.wrongQuestionIds || {};
    const bmInBankCount = bank.filter((q) => bmMap[String(q.id)]).length;
    const wrongInBankCount = bank.filter((q) => wrongMap[String(q.id)]).length;

    container.innerHTML = `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;">
          <div>
            <h1 class="title-with-icon" style="margin:0;font-size:1.4rem;">${IC.library} <span>${cfg.title}</span></h1>
            <p style="margin:4px 0 0;color:var(--text-muted);font-size:0.88rem;">
              ${cfg.subtitleHtml(bank.length)}
            </p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            ${cfg.allowAddCustom ? `<button type="button" class="btn btn-primary btn-sm" id="qbAddCustomQBtn">${IC.plus} Custom प्रश्न जोड़ें</button>` : ""}
            <button type="button" class="btn btn-sm" id="qbSaveFilteredSetBtn">${IC.bookmark} Category में सेव करें</button>
            <button class="btn btn-accent btn-sm" id="qbStartFilteredQuiz"></button>
          </div>
        </div>

        <div class="control-grid">
          <label class="field-label">विषय (Subject)
            <select id="qbSubSel" class="field-select">
              ${subjects.map((s) => `<option value="${escapeHtml(s)}" ${f.subject === s ? "selected" : ""}>${s === "ALL" ? "सभी विषय (All)" : escapeHtml(s)}</option>`).join("")}
            </select>
          </label>
          <label class="field-label">टॉपिक (Topic)
            <select id="qbTopSel" class="field-select">
              ${topics.map((t) => `<option value="${escapeHtml(t)}" ${f.topic === t ? "selected" : ""}>${t === "ALL" ? "सभी टॉपिक (All)" : escapeHtml(t)}</option>`).join("")}
            </select>
          </label>
          <label class="field-label">${cfg.yearLabel}
            <select id="qbYearSel" class="field-select">
              ${years.map((y) => `<option value="${escapeHtml(y)}" ${f.year === y ? "selected" : ""}>${y === "ALL" ? cfg.yearAllLabel : escapeHtml(y)}</option>`).join("")}
            </select>
          </label>
          <label class="field-label">खोजें (Search)
            <input type="search" id="qbSearchInp" class="field-input" value="${escapeHtml(f.search)}" placeholder="जैसे: Micrometer, Ohm, 118°..." />
          </label>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <label class="check-chip" style="min-height:38px;">
            <input type="checkbox" id="qbDiagramOnlyChk" ${f.diagramOnly ? "checked" : ""} />
            <span>🖼️ केवल डायग्राम</span>
          </label>
          <label class="check-chip" style="min-height:38px;">
            <input type="checkbox" id="qbBookmarkedOnlyChk" ${f.bookmarkedOnly ? "checked" : ""} />
            <span>★ Bookmarked (<span id="qbBookmarkCount">${bmInBankCount}</span>)</span>
          </label>
          <label class="check-chip" style="min-height:38px;">
            <input type="checkbox" id="qbMistakesOnlyChk" ${f.mistakesOnly ? "checked" : ""} />
            <span>❌ Mistake Book (<span id="qbMistakeCount">${wrongInBankCount}</span>)</span>
          </label>
          <button class="btn btn-sm" id="qbShowAllBtn">${IC.eye} इस पेज के उत्तर खोलें</button>
          <button class="btn btn-sm" id="qbHideAllBtn">${IC.eyeOff} सभी उत्तर छिपाएँ</button>
          <button class="btn btn-sm ${hasAnyActiveFilter() ? "" : "hidden"}" id="qbResetFiltersBtn">${IC.refresh} फ़िल्टर रीसेट</button>
          <span style="font-size:0.84rem;color:var(--text-muted);">मिलने वाले प्रश्न: <strong id="qbMatchCount">0</strong></span>
        </div>
      </div>

      <div id="qbResultsArea"></div>
    `;

    let lastPageItems = [];
    let lastFiltered = [];

    function renderBankResults() {
      syncFilterMetaBadges();
      const filtered = getFiltered();
      lastFiltered = filtered;
      const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
      if (!f.page || f.page < 1) f.page = 1;
      if (f.page > totalPages) f.page = totalPages;
      const startIdx = (f.page - 1) * PAGE_SIZE;
      const pageItems = filtered.slice(startIdx, startIdx + PAGE_SIZE);
      lastPageItems = pageItems;

      const countEl = document.getElementById("qbMatchCount");
      if (countEl) countEl.textContent = String(filtered.length);
      const startQuizBtn = document.getElementById("qbStartFilteredQuiz");
      if (startQuizBtn) {
        startQuizBtn.innerHTML = `${IC.play} इन ${filtered.length} प्रश्नों का क्विज़ शुरू करें`;
        startQuizBtn.disabled = filtered.length === 0;
      }
      const saveFiltBtn = document.getElementById("qbSaveFilteredSetBtn");
      if (saveFiltBtn) saveFiltBtn.disabled = filtered.length === 0;

      const cardsHtml = pageItems.length
        ? pageItems
            .map((q, idx) => {
              if (!f.picked) f.picked = {};
              const sid = String(q.id);
              const safeSid = escapeHtml(sid);
              const pickedIdx = f.picked[sid] !== undefined ? f.picked[sid] : null;
              const isRev = Boolean(f.revealed[sid]) || pickedIdx !== null;
              const isHint = Boolean(f.hintsOpen[sid]);
              const isPickedRight = pickedIdx !== null && pickedIdx === q.ans;
              const optsHtml = q.options
                .map((opt, oi) => {
                  const isAns = oi === q.ans;
                  const isPicked = pickedIdx === oi;
                  let cls = "";
                  if (isRev) {
                    if (isAns) cls = "correct";
                    else if (isPicked) cls = "wrong";
                  }
                  const pickTag = isRev
                    ? isAns
                      ? `<span class="opt-pick-tag">${isPicked ? "आपका उत्तर ✓" : "सही उत्तर"}</span>`
                      : isPicked
                      ? `<span class="opt-pick-tag">आपका उत्तर ✗</span>`
                      : ""
                    : "";
                  const reasonTxt = isRev && q.wrongReasons && q.wrongReasons[oi]
                    ? `<div style="font-size:0.82rem;color:${isAns ? "var(--success)" : isPicked ? "var(--danger)" : "var(--text-muted)"};margin-top:3px;">${escapeHtml(q.wrongReasons[oi])}</div>`
                    : "";
                  return `
                    <div class="quiz-option ${cls}" data-qb-qid="${safeSid}" data-qb-opt="${oi}" role="button" tabindex="0" aria-pressed="${isPicked ? "true" : "false"}" style="flex-direction:column;gap:2px;">
                      <div class="opt-row">
                        <strong class="opt-letter">(${String.fromCharCode(65 + oi)})</strong>
                        <span class="opt-text">${escapeHtml(opt)}${renderOptionFigure(q, oi, true)}</span>
                        ${pickTag}
                      </div>
                      ${reasonTxt}
                    </div>
                  `;
                })
                .join("");

              const hasExp = Boolean(q.exp && String(q.exp).trim());
              const expLine = hasExp ? `<div><strong>विस्तृत व्याख्या:</strong> ${escapeHtml(q.exp)}</div>` : "";
              const expBannerHtml = isRev
                ? pickedIdx !== null
                  ? `<div class="callout ${isPickedRight ? "tip" : "exam"}" style="margin-bottom:8px;">
                      <div class="callout-title">${isPickedRight ? `${IC.checkCircle} बिल्कुल सही!` : `${IC.xCircle} गलत! सही उत्तर (${String.fromCharCode(65 + q.ans)}): ${escapeHtml(q.options[q.ans])}`}</div>
                      ${expLine}
                    </div>`
                  : hasExp
                  ? `<div class="callout tip" style="margin-bottom:8px;"><strong>विस्तृत व्याख्या:</strong> ${escapeHtml(q.exp)}</div>`
                  : ""
                : "";

              return `
                <div class="card">
                  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
                    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">
                      <span class="badge badge-blue">${escapeHtml(q.subject)} • ${escapeHtml(getBankDisplayTopic(q))}</span>
                      ${q.custom ? `<span class="badge badge-purple">Custom</span>` : ""}
                      <span class="meta-pill-muted">${escapeHtml(q.examYear || "Custom")} • ${escapeHtml(q.examTag || "Practice")}</span>
                    </div>
                    <span style="font-size:0.78rem;color:var(--text-muted);">#${startIdx + idx + 1}</span>
                  </div>
                  <div style="font-weight:700;font-size:1rem;margin-bottom:10px;white-space:pre-line;">${escapeHtml(q.q)}</div>
                  ${renderQuestionFigure(q)}
                  ${isHint && q.hint ? `<div class="hint-box"><strong>Hint:</strong> ${escapeHtml(q.hint)}</div>` : ""}
                  ${optsHtml}
                  ${expBannerHtml}
                  <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;">
                    ${q.hint ? `<button class="btn btn-sm" data-qb-hint="${safeSid}">${isHint ? IC.eyeOff + " Hint छिपाएँ" : IC.bulb + " Hint देखें"}</button>` : ""}
                    <button class="btn btn-sm btn-primary" data-qb-rev="${safeSid}">${isRev ? IC.eyeOff + " उत्तर छिपाएँ" : IC.eye + (hasExp ? " उत्तर व व्याख्या" : " उत्तर देखें")}</button>
                    <button class="btn btn-sm ${state.progress.questionBookmarks && state.progress.questionBookmarks[sid] ? "btn-accent" : ""}" data-qb-star="${safeSid}" title="बुकमार्क / सेव करें">${IC.star} ${state.progress.questionBookmarks && state.progress.questionBookmarks[sid] ? "Saved ★" : "Save"}</button>
                    <button class="btn btn-sm" data-qb-addset="${safeSid}" title="किसी Custom Category / Saved Set में जोड़ें">${IC.bookmark} Category+</button>
                    <button class="btn btn-sm" data-qb-copy="${safeSid}" title="प्रश्न व उत्तर कॉपी करें">${IC.copy} कॉपी</button>
                    ${q.custom ? `<button class="btn btn-sm" data-qb-edit="${safeSid}" title="कस्टम प्रश्न संपादित करें">${IC.edit}</button><button class="btn btn-sm" data-qb-del="${safeSid}" title="कस्टम प्रश्न हटाएँ">${IC.trash}</button>` : ""}
                    <button class="btn btn-sm" data-qb-report="${safeSid}" title="गलती या संदेह रिपोर्ट करें">🚩 रिपोर्ट</button>
                  </div>
                </div>
              `;
            })
            .join("")
        : `<div class="card">कोई प्रश्न इस फ़िल्टर से मेल नहीं खाया।</div>`;

      const pagerHtml =
        totalPages > 1
          ? `
          <div class="card pager-card">
            <button class="btn btn-sm" data-qb-page="${f.page - 1}" ${f.page <= 1 ? "disabled" : ""}>${ICON_PREV} पिछला पेज</button>
            <span class="pager-info">पेज <strong>${f.page}</strong> / ${totalPages} (प्रश्न ${startIdx + 1}–${Math.min(startIdx + PAGE_SIZE, filtered.length)})</span>
            <button class="btn btn-sm" data-qb-page="${f.page + 1}" ${f.page >= totalPages ? "disabled" : ""}>अगला पेज ${ICON_NEXT}</button>
          </div>
        `
          : "";

      const resultsEl = document.getElementById("qbResultsArea");
      if (!resultsEl) return;
      resultsEl.innerHTML = `${pagerHtml}${cardsHtml}${pagerHtml}`;

      resultsEl.querySelectorAll("[data-qb-page]").forEach((b) => {
        b.addEventListener("click", () => {
          const nextP = Number(b.getAttribute("data-qb-page"));
          if (nextP >= 1 && nextP <= totalPages) {
            f.page = nextP;
            renderBankResults();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        });
      });
      resultsEl.querySelectorAll("[data-qb-hint]").forEach((b) => {
        b.addEventListener("click", () => {
          const id = b.getAttribute("data-qb-hint");
          f.hintsOpen[id] = !f.hintsOpen[id];
          renderBankResults();
        });
      });
      resultsEl.querySelectorAll("[data-qb-qid][data-qb-opt]").forEach((optEl) => {
        const pick = () => {
          const qid = optEl.getAttribute("data-qb-qid");
          const oi = Number(optEl.getAttribute("data-qb-opt"));
          if (!f.picked) f.picked = {};
          f.picked[qid] = oi;
          f.revealed[qid] = true;
          const qObj = pageItems.find((x) => String(x.id) === String(qid));
          if (qObj) {
            if (f.mistakesOnly && oi === qObj.ans && !f.sessionKeptIds.includes(String(qid))) {
              f.sessionKeptIds.push(String(qid));
            }
            recordQuestionOutcome(qObj.id, oi === qObj.ans);
            if (!f.countedIds.includes(String(qid)) && !hasDailyAwardKey("qb", qid)) {
              f.countedIds.push(String(qid));
              markDailyAwardKey("qb", qid);
              recordStudyActivity("question", 1);
            } else {
              saveProgress();
            }
          }
          renderBankResults();
        };
        optEl.addEventListener("click", pick);
        optEl.addEventListener("keydown", (ev) => {
          if (ev.key === "Enter" || ev.key === " ") {
            ev.preventDefault();
            pick();
          }
        });
      });
      resultsEl.querySelectorAll("[data-qb-rev]").forEach((b) => {
        b.addEventListener("click", () => {
          const id = b.getAttribute("data-qb-rev");
          const nextRev = !f.revealed[id];
          f.revealed[id] = nextRev;
          if (!nextRev && f.picked) delete f.picked[id];
          renderBankResults();
        });
      });
      resultsEl.querySelectorAll("[data-qb-copy]").forEach((b) => {
        b.addEventListener("click", async () => {
          const id = b.getAttribute("data-qb-copy");
          const item = pageItems.find((x) => String(x.id) === String(id));
          if (!item) return;
          const optsTxt = item.options.map((o, oi) => `(${String.fromCharCode(65 + oi)}) ${o}`).join("\n");
          const txt = `${item.q}\n${optsTxt}\nसही उत्तर: (${String.fromCharCode(65 + item.ans)}) ${item.options[item.ans]}${item.exp ? `\nव्याख्या: ${item.exp}` : ""}`;
          const ok = await copyTextSafe(txt);
          showToast(ok ? "प्रश्न क्लिपबोर्ड पर कॉपी हो गया!" : "कॉपी नहीं हो सका।");
        });
      });
      resultsEl.querySelectorAll("[data-qb-star]").forEach((b) => {
        b.addEventListener("click", () => {
          const id = b.getAttribute("data-qb-star");
          const on = toggleQuestionBookmark(id);
          if (f.bookmarkedOnly && !on && !f.sessionKeptIds.includes(String(id))) {
            f.sessionKeptIds.push(String(id));
          }
          showToast(on ? "★ प्रश्न बुकमार्क किया गया!" : "बुकमार्क हटाया गया।");
          renderBankResults();
        });
      });
      resultsEl.querySelectorAll("[data-qb-addset]").forEach((b) => {
        b.addEventListener("click", () => {
          const id = b.getAttribute("data-qb-addset");
          const item = pageItems.find((x) => String(x.id) === String(id));
          if (!item) return;
          openSaveSetModal({
            name: `${item.subject} — ${item.topic || "Custom Collection"}`,
            category: DEFAULT_SAVED_SET_CATEGORIES[0],
            questions: [item],
            preferExisting: (state.progress.savedQuizSets || []).length > 0
          });
        });
      });
      resultsEl.querySelectorAll("[data-qb-report]").forEach((b) => {
        b.addEventListener("click", () => {
          const id = b.getAttribute("data-qb-report");
          const item = pageItems.find((x) => String(x.id) === String(id));
          if (item) openQuestionReportModal(item, null);
        });
      });
      resultsEl.querySelectorAll("[data-qb-edit]").forEach((b) => {
        b.addEventListener("click", () => {
          openCustomQuizAddModal({ editQuestionId: b.getAttribute("data-qb-edit"), onDone: () => cfg.rerender() });
        });
      });
      resultsEl.querySelectorAll("[data-qb-del]").forEach((b) => {
        b.addEventListener("click", () => {
          const id = b.getAttribute("data-qb-del");
          if (!window.confirm("क्या आप यह कस्टम प्रश्न हटाना चाहते हैं?")) return;
          if (f.picked) delete f.picked[id];
          if (f.revealed) delete f.revealed[id];
          if (f.hintsOpen) delete f.hintsOpen[id];
          deleteCustomQuestionById(id);
          showToast("कस्टम प्रश्न हटा दिया गया।");
          cfg.rerender();
        });
      });
    }

    document.getElementById("qbAddCustomQBtn")?.addEventListener("click", () => {
      openCustomQuizAddModal({ targetSetId: "__NONE__", onDone: () => cfg.rerender() });
    });
    document.getElementById("qbSaveFilteredSetBtn")?.addEventListener("click", () => {
      if (!lastFiltered.length) return;
      const p = loadPrefs();
      openSaveSetModal({
        name: `${cfg.quizPrefix}${f.subject !== "ALL" ? ` - ${f.subject}` : ""}${f.topic !== "ALL" ? ` (${f.topic})` : ""} (${lastFiltered.length} Qs)`,
        category: DEFAULT_SAVED_SET_CATEGORIES[0],
        questions: lastFiltered,
        preferExisting: false,
        config: {
          timerOn: p.quizDefaultTimerOn !== false,
          timerMin: Math.max(5, Math.min(180, lastFiltered.length)),
          marksCorrect: Number(p.quizDefaultMarks) || 1,
          negMarks: Number(p.quizDefaultNegMarks) || 0,
          hintsEnabled: p.quizDefaultHints !== false,
          instantFeedback: Boolean(p.quizDefaultInstant)
        }
      });
    });

    renderBankResults();

    document.getElementById("qbSubSel").addEventListener("change", (e) => {
      f.subject = e.target.value;
      f.topic = "ALL";
      f.sessionKeptIds = [];
      f.page = 1;
      cfg.rerender();
    });
    document.getElementById("qbTopSel").addEventListener("change", (e) => {
      f.topic = e.target.value;
      f.sessionKeptIds = [];
      f.page = 1;
      renderBankResults();
    });
    document.getElementById("qbYearSel").addEventListener("change", (e) => {
      f.year = e.target.value;
      f.sessionKeptIds = [];
      f.page = 1;
      renderBankResults();
    });

    let searchDebounceTimer = null;
    document.getElementById("qbSearchInp").addEventListener("input", (e) => {
      f.search = e.target.value;
      f.sessionKeptIds = [];
      f.page = 1;
      if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
      searchDebounceTimer = setTimeout(renderBankResults, 120);
    });

    document.getElementById("qbDiagramOnlyChk")?.addEventListener("change", (e) => {
      f.diagramOnly = e.target.checked;
      f.sessionKeptIds = [];
      f.page = 1;
      renderBankResults();
    });
    document.getElementById("qbBookmarkedOnlyChk")?.addEventListener("change", (e) => {
      f.bookmarkedOnly = e.target.checked;
      f.sessionKeptIds = [];
      f.page = 1;
      renderBankResults();
    });
    document.getElementById("qbMistakesOnlyChk")?.addEventListener("change", (e) => {
      f.mistakesOnly = e.target.checked;
      f.sessionKeptIds = [];
      f.page = 1;
      renderBankResults();
    });

    document.getElementById("qbResetFiltersBtn")?.addEventListener("click", () => {
      f.subject = "ALL";
      f.topic = "ALL";
      f.year = "ALL";
      f.search = "";
      f.diagramOnly = false;
      f.bookmarkedOnly = false;
      f.mistakesOnly = false;
      f.sessionKeptIds = [];
      f.page = 1;
      cfg.rerender();
    });

    document.getElementById("qbShowAllBtn").addEventListener("click", () => {
      lastPageItems.forEach((q) => (f.revealed[String(q.id)] = true));
      renderBankResults();
    });
    document.getElementById("qbHideAllBtn").addEventListener("click", () => {
      f.revealed = {};
      f.picked = {};
      f.hintsOpen = {};
      renderBankResults();
    });

    document.getElementById("qbStartFilteredQuiz").addEventListener("click", () => {
      if (!lastFiltered.length) return;
      const p = loadPrefs();
      launchQuizWithConfig({
        questions: shuffle(lastFiltered),
        label: `${cfg.quizPrefix} (${f.subject}/${f.year})`,
        timerOn: p.quizDefaultTimerOn !== false,
        timerMin: Math.max(5, Math.min(180, lastFiltered.length)),
        marksCorrect: Number(p.quizDefaultMarks) || 1,
        negMarks: Number(p.quizDefaultNegMarks) || 0,
        hintsEnabled: p.quizDefaultHints !== false,
        instantFeedback: Boolean(p.quizDefaultInstant)
      });
    });
  }

  const CHAPTER_QUIZ_MAP = {
    tt_1_safety: { sub: "TT", topics: ["Safety"] },
    tt_2_tools_overview: { sub: "TT", topics: ["Hand & Marking Tools", "Basic Fitting"], kw: /tool|hammer|vice|file|chisel|caliper|rule|hacksaw|spanner|औजार|हथौड़ा|रेती|छेनी/i },
    tt_3_steel_rule: { sub: "TT", topics: ["Steel Rule & Calipers", "Measuring Instruments"], kw: /steel rule|shrink rule|hook rule|0\.5\s*mm|स्टील रूल/i },
    tt_4_calipers: { sub: "TT", topics: ["Steel Rule & Calipers", "Measuring Instruments"], kw: /caliper|vernier|jenny|odd.?leg|कैलीपर|वर्नियर/i },
    tt_5_micrometer: { sub: "TT", topics: ["Micrometer", "Measuring Instruments"], kw: /micrometer|thimble|ratchet|anvil|spindle|0\.01\s*mm|माइक्रोमीटर/i },
    tt_6_marking: { sub: "TT", topics: ["Marking Tools", "Hand & Marking Tools"], kw: /punch|scriber|surface plate|angle plate|v-block|bevel|divider|trammel|try square|marking|पंच|स्क्राइबर|मार्किंग|ट्राई स्क्वायर/i },
    tt_7_basic_fitting: { sub: "TT", topics: ["Basic Fitting", "Hand & Marking Tools"] },
    tt_8_materials: { sub: "TT", topics: ["Materials", "Engineering Materials"], kw: /steel|iron|cast|brass|bronze|copper|aluminium|alloy|anneal|temper|harden|normaliz|case harden|heat treat|metal|carbon|hss|toughness|malleability|ductility|hardness|brittleness|इस्पात|धातु|ताँबा|पीतल|ऊष्मा उपचार/i },
    tt_9_sheet_metal: { sub: "TT", topics: ["Sheet Metal", "Sheet Metal & Soldering", "Sheet Metal & Heat Treatment"], kw: /sheet|snip|stake|seam|hem|notch|rivet|solder|braz|flux|swg|tinman|रिवेट|सोल्डर|चादर|स्टेक|स्निप्स/i },
    tt_10_welding: { sub: "TT", topics: ["Welding"], kw: /weld|arc|gas|electrode|acetylene|oxygen|braz|solder|flux|वेल्ड|सोल्डर|ब्रेज/i },
    tt_11_drilling_threads: { sub: "TT", topics: ["Drilling & Threads", "Drilling & Fasteners"], kw: /drill|tap|die|thread|ream|counter|ड्रिल|टैप|थ्रेड/i },
    tt_12_fits_grinding: { sub: "TT", topics: ["Fits & Gauges"], kw: /grind|scrap|fit|tolerance|clearance|gauge|feeler|plug|slip|ग्राइंड|गेज|फिट/i },
    tt_13_lathe_maint: { sub: "TT", topics: ["Lathe"], kw: /lathe|chuck|tailstock|carriage|lubric|bearing|maintenance|belt|pulley|लेथ|चक|बेयरिंग/i },
    es_1_comm_soft: { sub: "ES", topics: ["Intro to ES", "Communication", "Basic English", "English & Communication"], kw: /communicat|english|grammar|verb|noun|tense|pronoun|article|preposition|listening|7c|netiquette|संचार|अंग्रेजी|शिष्टाचार/i },
    es_2_digital_ai: { sub: "ES", topics: ["ICT & Digital", "ICT & AI"], kw: /computer|internet|email|excel|word|paint|browser|wifi|bluetooth|network|lan|wan|ram|rom|shortcut|ctrl|cloud|digilocker|cyber|phishing|कंप्यूटर|इंटरनेट|ईमेल/i },
    es_3_finance_career: { sub: "ES", topics: ["Financial Literacy", "Legal Literacy"], kw: /bank|gst|upi|kyc|neft|rtgs|imps|budget|saving|loan|cibil|epf|esi|wage|factory|posh|salary|बैंक|वेतन|बचत/i },
    es_4_values_diversity: { sub: "ES", topics: ["Self-Management", "Workplace Ethics", "Ethics & Etiquette", "Environment"], kw: /constitution|preamble|diversity|equity|inclusion|dei|bias|stereotype|pwd|self.?manag|swot|stress|kaizen|5s|quality|fishbone|environment|pollution|3r|sdg|स्वच्छता|पर्यावरण|संविधान/i },
    es_5_entrepreneur_customer: { sub: "ES", topics: ["Entrepreneurship"], kw: /entrepreneur|4m|4p|mudra|pmegp|udyam|break.?even|customer|fab|probing|angry|complaint|उद्यमी|ग्राहक/i },
    es_6_career_apprenticeship: { sub: "ES", topics: ["Career & Resume", "Career & Interview"], kw: /resume|cv|cover letter|interview|star|naps|ncs|cits|apprentice|smart goal|करियर|रिज्यूमे|इंटरव्यू/i },
    wcs_1_math: { sub: "WCS", topics: ["Units", "Units & Fractions", "Square Root", "Pythagoras", "Mensuration", "Maths & Mensuration", "Mensuration & Trig", "HCF & LCM", "Ratio & Percentage", "Trigonometry"], kw: /inch|mm|mks|cgs|fps|fraction|decimal|percentage|square root|hcf|lcm|ratio|proportion|pythagoras|trigonometry|sin|cos|tan|area|perimeter|volume|triangle|square|rectangle|circle|इंच|भिन्न|दशमलव|प्रतिशत|वर्गमूल|क्षेत्रफल|परिमाप|आयत|वर्ग/i },
    wcs_2_science: { sub: "WCS", topics: ["Power", "Heat", "Electricity", "Density", "Levers", "Work, Power & Machines", "Heat & Electricity", "Simple Machines & Metals", "Speed & Velocity", "Pressure & Friction"], kw: /mass|weight|density|specific gravity|speed|velocity|force|work|power|watt|hp|heat|temperature|specific heat|pressure|friction|lubric|ohm|current|voltage|resistance|conductor|insulator|lever|mechanical advantage|efficiency|घनत्व|ऊष्मा|तापमान|दाब|घर्षण|लीवर|उत्तोलक|करंट/i },
    ed_1_basics: { sub: "ED", topics: ["Sheets", "Title Block", "Lines", "Dimensioning", "Instruments", "Sheets & Dimensioning", "Tools & Geometry"], kw: /sheet|title block|lettering|pencil|drawing board|t-square|mini drafter|set square|line|arrowhead|dimension|aligned|unidirectional|शीट|पेंसिल|रेखा|आयाम/i },
    ed_2_projections: { sub: "ED", topics: ["Projections", "Isometric", "Polygons", "Material Symbols", "Engineering Drawing", "Projections & Geometry"], kw: /projection|orthographic|isometric|1st angle|3rd angle|polygon|hexagon|pentagon|prism|pyramid|section|symbol|fastener|bolt|nut|rivet|प्रक्षेपण|प्रिज्म|षट्भुज|प्रतीक/i },
    pr_1_bench_fitting: { sub: "TT", topics: ["Safety", "Basic Fitting", "Hand & Marking Tools", "Drilling & Threads", "Drilling & Fasteners"], kw: /bench vice|file|hacksaw|chisel|punch|drill|tap|ream|marking|वाइस|फाइल|हैकसॉ|छेनी|ड्रिल|टैप/i },
    pr_2_sheet_weld_lathe: { sub: "TT", topics: ["Sheet Metal", "Welding", "Lathe"], kw: /sheet|rivet|solder|braz|weld|lathe|facing|turning|maintenance|शीट|वेल्ड|सोल्डर|लेथ|रखरखाव/i },
    tt2_1_adv_fitting: { sub: "TT", topics: ["Basic Fitting", "Year 2 Fitting & Keys"], kw: /key|cotter|circlip|torque|dovetail|blue match|चाबी|कॉटर|टॉर्क/i },
    tt2_2_precision_surface: { sub: "TT", topics: ["Fits & Gauges", "Year 2 Precision & Bearings"], kw: /lapp|hon|scrap|sine bar|dial|bore gauge|bearing|seal|लैप|होनिंग|बेयरिंग|साइन बार/i },
    tt2_3_pipes_valves_jigs: { sub: "TT", topics: ["Drilling & Threads", "Year 2 Pipes & Jigs"], kw: /pipe|valve|bsp|union|jig|fixture|bush|3-2-1|पाइप|वाल्व|जिग|फिक्स्चर/i },
    tt2_4_power_hydraulics: { sub: "TT", topics: ["Lathe", "Year 2 Power & Hydraulics"], kw: /belt|pulley|gear|module|clutch|pneumatic|hydraulic|frl|dcv|बेल्ट|गियर|पुल्ली|हाइड्रॉलिक/i },
    tt2_5_maint_erection_cnc: { sub: "TT", topics: ["Lathe", "Year 2 Maintenance & CNC"], kw: /maintenance|tpm|overhaul|spirit level|mandrel|foundation|grout|cnc|g00|m03|मेंटेनेंस|फाउंडेशन|सीएनसी/i },
    es2_1_comm_career: { sub: "ES", topics: ["Communication", "Career & Interview", "Career & Resume", "Year 2 ES"], kw: /handover|meeting|negotiat|email|report|naps|cits|ctc|career|interview|रिपोर्ट|ईमेल|करियर|इंटरव्यू/i },
    es2_2_digital_future: { sub: "ES", topics: ["ICT & Digital", "ICT & AI", "Year 2 ES"], kw: /excel|vlookup|countif|chart|cloud|linkedin|e-commerce|gem|industry 4|iot|green job|एक्सेल|क्लाउड|ग्रीन/i },
    es2_3_entrepreneur_finance: { sub: "ES", topics: ["Entrepreneurship", "Financial Literacy", "Workplace Ethics", "Year 2 ES"], kw: /4ps|marketing|pitch|fixed cost|gst|pmegp|mudra|leader|dei|gender|उद्यमी|विपणन|लीडर/i },
    wcs2_1_algebra_geo: { sub: "WCS", topics: ["Pressure & Friction", "Mensuration", "Year 2 WCS"], kw: /friction|repose|centre of gravity|semicircle|cutout|ring|sector|algebra|indices|घर्षण|गुरुत्व केंद्र|बीजगणित/i },
    wcs2_2_strength_heat_cost: { sub: "WCS", topics: ["Heat", "Power", "Year 2 WCS"], kw: /stress|strain|young|hooke|elastic|factor of safety|thermal expansion|profit|interest|estimation|प्रतिबल|विकृति|प्रसार|लागत/i },
    ed2_1_fasteners_joints: { sub: "ED", topics: ["Projections", "Engineering Drawing", "Year 2 ED"], kw: /thread|knuckle|stud|castle nut|cotter|flanged coupling|foundation bolt|थ्रेड|स्टड|कॉटर|कपलिंग/i },
    ed2_2_pipes_assemblies: { sub: "ED", topics: ["Material Symbols", "Engineering Drawing", "Year 2 ED"], kw: /pipe|valve|gate valve|globe valve|roughness|ra|gear|bearing|assembly|bom|plummer|रफनेस|पाइप|वाल्व|असेंबली/i },
    pr2_1_adv_fitting_pipes: { sub: "TT", topics: ["Fits & Gauges", "Year 2 Fitting & Keys", "Year 2 Precision & Bearings", "Year 2 Pipes & Jigs"], kw: /dovetail|blue match|snap gauge|pipe|bsp|valve|gland|डवटेल|पाइप|वाल्व|गेज/i },
    pr2_2_jigs_power_erection: { sub: "TT", topics: ["Year 2 Pipes & Jigs", "Year 2 Power & Hydraulics", "Year 2 Maintenance & CNC"], kw: /jig|bush|pulley|coupling|pneumatic|frl|spirit level|mandrel|foundation|grout|जिग|पुल्ली|फाउंडेशन/i }
  };

  const CHAPTER_QUIZ_MAX_QS = 20;

  const STRICT_TT_ID_MAP = {
    aitt_s1_q4: "tt_7_basic_fitting",
    aitt_s1_q21: "tt_1_safety",
    aitt_s1_q36: "tt_4_calipers",
    aitt_s2_q26: "tt_13_lathe_maint",
    aitt_s2_q30: "tt_5_micrometer",
    aitt_s2_q32: "tt_11_drilling_threads",
    aitt_s2_q33: "tt_6_marking",
    aitt_s3_q1: "tt_5_micrometer",
    aitt_s3_q6: "tt_9_sheet_metal",
    aitt_s3_q12: "tt_9_sheet_metal",
    aitt_s3_q13: "tt_9_sheet_metal",
    aitt_s3_q21: "tt_9_sheet_metal",
    aitt_s3_q26: "tt_9_sheet_metal",
    aitt_s3_q28: "tt_6_marking",
    aitt_s2_q25: "tt_8_materials",
    pyq_tt_q1: "tt_11_drilling_threads",
    pyq_tt_q2: "tt_10_welding",
    pyq_tt_q5: "tt_13_lathe_maint",
    pyq_tt_q10: "tt_11_drilling_threads",
    pyq_tt_q11: "tt_13_lathe_maint",
    pyq_tt_q21: "tt_13_lathe_maint",
    pyq_tt_q25: "tt_12_fits_grinding",
    pyq_tt_q27: "tt_9_sheet_metal",
    pyq_tt_q37: "tt_9_sheet_metal",
    pyq_tt_q49: "tt_13_lathe_maint",
    pyq_tt_q50: "tt_13_lathe_maint",
    pyq_tt_q53: "tt_7_basic_fitting",
    pyq_tt_q72: "tt_10_welding",
    pyq_tt_q73: "tt_13_lathe_maint",
    pyq_tt_q75: "tt_13_lathe_maint",
    pyq_tt_q82: "tt_4_calipers",
    pyq_tt_q88: "tt_9_sheet_metal",
    pyq_tt_q89: "tt_13_lathe_maint",
    pyq_tt_q93: "tt_5_micrometer",
    pyq_tt_q103: "tt_12_fits_grinding",
    pyq_tt_q105: "tt_10_welding",
    pyq_tt_q106: "tt_13_lathe_maint",
    pyq_tt_q110: "tt_8_materials",
    pyq_tt_q119: "tt_9_sheet_metal",
    pyq_tt_q122: "tt_6_marking",
    pyq_tt_q127: "tt_13_lathe_maint",
    pyq_tt_q128: "tt_5_micrometer",
    pyq_tt_q135: "tt_12_fits_grinding",
    pyq_tt_q145: "tt_12_fits_grinding",
    pyq_tt_q153: "tt_9_sheet_metal",
    pyq_tt_q162: "tt_13_lathe_maint",
    pyq_tt_q176: "tt_7_basic_fitting",
    pyq_tt_q195: "tt_6_marking",
    pyq_tt_q199: "tt_13_lathe_maint",
    pyq_tt_q204: "tt_8_materials",
    pyq_tt_q205: "tt_11_drilling_threads",
    pyq_tt_q208: "tt_9_sheet_metal",
    pyq_tt_q209: "tt_5_micrometer",
    pyq_tt_q211: "tt_10_welding",
    pyq_tt_q219: "tt_13_lathe_maint",
    pyq_tt_q222: "tt_13_lathe_maint",
    pyq_tt_q225: "tt_5_micrometer",
    pyq_tt_q226: "tt_9_sheet_metal",
    pyq_tt_q227: "tt_13_lathe_maint",
    pyq_tt_q235: "tt_6_marking"
  };

  function getStrictTTChapterId(q) {
    if (!q || q.subject !== "TT") return null;
    if (q.chapterId) return q.chapterId;
    if (getQuestionYear(q) !== 1) return null;
    if (q.id && STRICT_TT_ID_MAP[q.id]) return STRICT_TT_ID_MAP[q.id];

    const qt = String(q.q || "");
    const tp = String(q.topic || "");
    if (/soft skill|सॉफ्ट स्किल/i.test(qt)) return "NON_TT";

    // Exact custom topic mappings from quizzes.js
    if (tp === "Safety") return "tt_1_safety";
    if (tp === "Fitter Tools Overview") return "tt_2_tools_overview";
    if (tp === "Steel Rule") return "tt_3_steel_rule";
    if (tp === "Steel Rule & Calipers") return /steel rule|स्टील रूल/i.test(qt) ? "tt_3_steel_rule" : "tt_4_calipers";
    if (tp === "Micrometer") return "tt_5_micrometer";
    if (tp === "Marking Tools") return "tt_6_marking";
    if (tp === "Materials") return "tt_8_materials";
    if (tp === "Sheet Metal") return "tt_9_sheet_metal";
    if (tp === "Welding") return "tt_10_welding";
    if (tp === "Drilling & Threads") return "tt_11_drilling_threads";
    if (tp === "Fits & Gauges") return "tt_12_fits_grinding";
    if (tp === "Lathe") return "tt_13_lathe_maint";

    // Strict question-stem classification for broad AITT / PYQ buckets (avoids wrong-option & explanation leaks)
    if (/fire|extinguisher|safety sign|mandatory|prohibition|warning sign|first aid|abc of|golden hour|bleeding|5s|seiri|seiton|seiso|loto|waste|bin colour|personal safety|accident|hazard|composting|life-saving|safety apparel|अग्नि|सुरक्षा|प्राथमिक चिकित्सा|अपशिष्ट/i.test(qt)) return "tt_1_safety";
    if (/steel rule|shrink rule|hook rule|narrow rule|keyway seat|स्टील रूल|श्रिंक रूल/i.test(qt)) return "tt_3_steel_rule";
    if (/vernier caliper|dial caliper|digital caliper|outside caliper|inside caliper|odd.?leg|jenny|hermaphrodite|ordinary caliper|which caliper|कैलीपर|वर्नियर कैलीपर/i.test(qt)) return "tt_4_calipers";
    if (/micrometer|thimble|ratchet|माइक्रोमीटर|थिम्बल|रैचेट/i.test(qt)) return "tt_5_micrometer";
    if (/surface plate|angle plate|parallel block|v.?block|vee.?block|“v” block|‘v’ block|"v" block|'v' block|marking media|prussian blue|whitewash|copper sulphate|scriber|prick punch|dot punch|centre punch|witness mark|try square|divider|trammel|surface gauge|height gauge|fine adjusting slide|bevel protractor|bevel gauge|angular measuring instrument|combination set|sine bar|dial test indicator|stylus|सरफेस प्लेट|एंगल प्लेट|वी-ब्लॉक|ट्राई स्क्वायर|स्क्राइबर|पंच|डिवाइडर|बेवल|प्रोट्रैक्टर|मार्किंग मीडिया|सरफेस गेज/i.test(qt)) return "tt_6_marking";
    if (/bench vice|pipe vice|hand vice|pin vice|which vice|chisel|hacksaw|metal.?cutting saw|file\b|files|filing|pinning of file|hammer|peen|mallet|oil grooves|vee groove|वाइस|रेती|फाइल|हैकसॉ|छेनी|हथौड़ा|कटिंग सॉ/i.test(qt)) return "tt_7_basic_fitting";
    if (/weld|arc length|electrode|acetylene|oxygen cylinder|oxidizing|neutral flame|carburizing|flashback|backfire|slag|undercut|porosity|spatter|polarity|dcen|dcep|वेल्ड|इलेक्ट्रोड|एसिटिलीन|ज्वाला/i.test(qt)) return "tt_10_welding";
    if (/drill|reamer|reaming|tap drill|tapping|bottoming tap|taper tap|die\b|diestock|die nut|counterbor|countersink|spot fac|enlarges the hole|broken stud|three wire|screw thread|metric.*thread|bsw|acme|buttress|ड्रिल|टैप|रीमर|डाई|थ्रेड|स्टड/i.test(qt)) return "tt_11_drilling_threads";
    if (/grind|abrasive|silicon carbide|aluminium oxide|glazing|loading|dressing|truing|scrap(?:e|ing)|high spots|limit gauge|plug gauge|snap gauge|ring gauge|feeler gauge|radius gauge|pitch gauge|telescopic|slip gauge|wringing|taylor|tolerance|maximum limit|lower limit|deviation|basic size|mass production|mating parts|fit\b|ग्राइंड|स्क्रैप|गेज|टॉलरेंस|फिट\b/i.test(qt)) return "tt_12_fits_grinding";
    if (/lathe|chuck|tailstock|carriage|apron|compound rest|knurling|facing|parting|turning operation|rake angle|cutting fluid|soluble oil|sulphurized oil|preventive maintenance|breakdown maintenance|autonomous maintenance|overhauling|maintenance record|availability percentage|oiling symbol|v-belt|dowel|woodruff|feather key|gib-head|castle nut|cotter pin|bolt with clearance|ball bearing|roller bearing|लेथ|चक|टेलस्टॉक|नर्लिंग|बेयरिंग|मेंटेनेंस|टर्निंग|ओवरहॉलिंग/i.test(qt)) return "tt_13_lathe_maint";
    if (/sheet metal|shearing machine|guillotine|snip|upper blade|lower blade|stake\b|groover|seam\b|hem\b|notch\b|rivet|semi-permanent fastener|dolly|solder|braz|spelter|borax|flux|swg|tinman|wing compass|pattern development|zinc coated|galvanized|acid tank|lead sheet|thin sheets|शीट मेटल|शीट|स्निप्स|स्टेक|रिवेट|सोल्डर|ब्रेज|चादर|शियरिंग/i.test(qt)) return "tt_9_sheet_metal";
    if (/hss|18-4-1|high carbon steel|mild steel|wrought iron|cast iron|pig iron|purest form of an iron|blast furnace|cupola|puddling|tuyeres|carbides|powder metallurgy|ore\b|brass|bronze|gun metal|babbitt|duralumin|stainless steel|annealing|normalizing|hardening|tempering|case hardening|carburizing|nitriding|metal property|mechanical property|ductility|malleability|brittleness|toughness|elasticity|fusibility|melting|specific gravity|wear and abrasion|conductor of heat|raw material|इस्पात|धातु|ताँबा|पीतल|ऊष्मा उपचार|हार्डनिंग|एनीलिंग|एल्यूमीनियम/i.test(qt)) return "tt_8_materials";
    return null;
  }

  const STRICT_ES_ID_MAP = {
    aitt_s1_q51: "es_6_career_apprenticeship", pyq_es_q22: "es_6_career_apprenticeship",
    aitt_s1_q54: "es_6_career_apprenticeship", pyq_es_q31: "es_6_career_apprenticeship",
    aitt_s1_q57: "es_4_values_diversity", pyq_es_q131: "es_4_values_diversity",
    aitt_s1_q58: "es_4_values_diversity", pyq_es_q47: "es_4_values_diversity",
    aitt_s1_q60: "es_6_career_apprenticeship", pyq_es_q156: "es_6_career_apprenticeship",
    aitt_s1_q61: "es_6_career_apprenticeship", pyq_es_q90: "es_6_career_apprenticeship",
    aitt_s1_q63: "es_4_values_diversity", pyq_es_q109: "es_4_values_diversity",
    aitt_s1_q66: "es_6_career_apprenticeship", pyq_es_q36: "es_6_career_apprenticeship",
    aitt_s1_q70: "es_1_comm_soft", pyq_es_q39: "es_1_comm_soft",
    aitt_s1_q73: "es_6_career_apprenticeship", pyq_es_q114: "es_6_career_apprenticeship",
    aitt_s2_q51: "es_1_comm_soft", pyq_es_q173: "es_1_comm_soft",
    aitt_s2_q59: "es_1_comm_soft", pyq_es_q191: "es_1_comm_soft",
    aitt_s2_q64: "es_1_comm_soft", pyq_es_q146: "es_1_comm_soft",
    aitt_s2_q69: "es_2_digital_ai",
    aitt_s3_q53: "es_1_comm_soft", pyq_es_q165: "es_1_comm_soft",
    aitt_s3_q58: "es_1_comm_soft", pyq_es_q15: "es_1_comm_soft",
    aitt_s3_q59: "es_1_comm_soft", pyq_es_q38: "es_1_comm_soft",
    aitt_s3_q60: "es_1_comm_soft", pyq_es_q206: "es_1_comm_soft",
    aitt_s3_q62: "es_1_comm_soft", pyq_es_q138: "es_1_comm_soft",
    aitt_s3_q64: "es_4_values_diversity", aitt_s3_q65: "es_4_values_diversity", pyq_es_q178: "es_4_values_diversity",
    pyq_es_q1: "es_2_digital_ai", pyq_es_q4: "es_4_values_diversity", pyq_es_q6: "es_2_digital_ai",
    pyq_es_q17: "es_3_finance_career", pyq_es_q141: "es_3_finance_career",
    pyq_es_q20: "es_4_values_diversity", pyq_es_q130: "es_4_values_diversity", pyq_es_q202: "es_4_values_diversity",
    pyq_es_q24: "es_5_entrepreneur_customer", pyq_es_q26: "es_3_finance_career", pyq_es_q67: "es_3_finance_career",
    pyq_es_q127: "es_1_comm_soft", pyq_es_q132: "es_2_digital_ai", pyq_es_q169: "es_4_values_diversity", pyq_es_q181: "es_3_finance_career",
    pyq_es_q33: "es_2_digital_ai", pyq_es_q76: "es_2_digital_ai", pyq_es_q41: "es_4_values_diversity",
    pyq_es_q51: "es_4_values_diversity", pyq_es_q69: "es_6_career_apprenticeship", pyq_es_q83: "es_4_values_diversity",
    pyq_es_q91: "es_5_entrepreneur_customer", pyq_es_q95: "es_2_digital_ai", pyq_es_q103: "es_4_values_diversity", pyq_es_q113: "es_2_digital_ai",
    pyq_es_q123: "es_5_entrepreneur_customer", pyq_es_q135: "es_2_digital_ai", pyq_es_q150: "es_6_career_apprenticeship",
    pyq_es_q151: "es_1_comm_soft", pyq_es_q158: "es_2_digital_ai", pyq_es_q160: "es_4_values_diversity", pyq_es_q161: "es_5_entrepreneur_customer",
    pyq_es_q171: "es_3_finance_career", pyq_es_q172: "es_4_values_diversity", pyq_es_q177: "es_4_values_diversity",
    pyq_es_q179: "es_4_values_diversity", pyq_es_q180: "es_4_values_diversity", pyq_es_q185: "es_3_finance_career",
    pyq_es_q189: "es_4_values_diversity", pyq_es_q190: "es_4_values_diversity", pyq_es_q199: "es_2_digital_ai",
    pyq_es_q204: "es_4_values_diversity", pyq_es_q207: "es_4_values_diversity"
  };

  function getStrictESChapterId(q) {
    if (!q || q.subject !== "ES" || getQuestionYear(q) !== 1) return null;
    if (q.chapterId && /^es_\d+_/.test(q.chapterId)) return q.chapterId;
    if (q.id && STRICT_ES_ID_MAP[q.id]) return STRICT_ES_ID_MAP[q.id];
    const t = String(q.topic || "");
    if (["Intro to ES", "Communication", "Basic English", "English & Communication"].includes(t)) return "es_1_comm_soft";
    if (["ICT & Digital", "ICT & AI"].includes(t)) return "es_2_digital_ai";
    if (["Financial Literacy", "Legal Literacy"].includes(t)) return "es_3_finance_career";
    if (["Self-Management", "Workplace Ethics", "Ethics & Etiquette", "Environment"].includes(t)) return "es_4_values_diversity";
    if (t === "Entrepreneurship") return "es_5_entrepreneur_customer";
    if (["Career & Resume", "Career & Interview"].includes(t)) return "es_6_career_apprenticeship";

    const s = String(q.q || "");
    if (/cyber|phishing|password|\botp\b|information security|online payment|digilocker|excel|ms-?word|ms paint|powerpoint|spreadsheet|worksheet|workbook|\bcell\b|formula|shortcut key|ctrl\s*\+|function key|\bcpu\b|\bram\b|\brom\b|\bbyte\b|\bbit\b|hardware|software|low level language|input device|output device|storage device|printer|joystick|modem|telephone line to a pc|network|\blan\b|\bwan\b|wi-?fi|bluetooth|internet|web browser|search engine|social networking|e-?mail|email|attachment|\bcc\b|\bbcc\b|windows|folder|deleted files|recycle bin|machine language|virus|thesaurus|computer|\bdigital\b/i.test(s)) return "es_2_digital_ai";
    if (/resume|\bcv\b|curriculum vitae|interview|\bnaps\b|\bncs\b|apprentice|job search|online job|finding jobs|entry level|career|wage employ|gets paid|migration|better jobs|21st century workplace|hard skill/i.test(s)) return "es_6_career_apprenticeship";
    if (/entrepreneur|business|small scale|large scale|enterprise|\bmsme\b|\bsido\b|\bgdp\b|working capital|joint venture|foreign markets|sales pitch|4ps|4ms|customer|probing|marketers/i.test(s)) return "es_5_entrepreneur_customer";
    if (/bank|\batm\b|debit card|credit|kyc|\bupi\b|\bneft\b|\brtgs\b|\bimps\b|\bpin\b|financial literacy|money is saved|\brti\b|\bposh\b|factories act|wage|salary|budget|expense|saving|tax|\bgst\b/i.test(s)) return "es_3_finance_career";
    if (/constitution|preamble|secular|discrimination|treated differently|equality|gender stereotype|\bswot\b|\bsmart\b|growth mindset|self awareness|weakness|strength|stress|mindfulness|habit|motivation|ethics|right and wrong|values|attitude|time management|goal|achieve success|decision|problem solving|quality tool|green house|global warming|environment|pollution|\b5s\b|kaizen/i.test(s)) return "es_4_values_diversity";
    if (/communicat|oral|verbal|non.?verbal|listening|speaking|speak to a person|pitch of voice|pronunciation|vowel|consonant|silent letter|article|conjunction|preposition|pronoun|adjective|describing word|tense|active voice|passive voice|exclamatory|punctuation|capital letter|homophone|re-arrange|greeting|greet|thank you|discussion|public speaking|3p's|role playing|body language|gesture|tone of voice|feedback|barrier|noise.*discomfort|telephone call|fill in the blank|question word|asking questions|word 'when'|suitable|response|welder|odd word/i.test(s)) return "es_1_comm_soft";
    return null;
  }

  const STRICT_WCS_ID_MAP = {
    aitt_s2_q39: "wcs_2_science", aitt_s2_q40: "wcs_2_science", aitt_s2_q41: "wcs_2_science",
    aitt_s2_q43: "wcs_2_science", aitt_s2_q44: "wcs_2_science", aitt_s3_q40: "wcs_2_science",
    pyq_wcs_q2: "wcs_2_science", pyq_wcs_q9: "wcs_2_science", pyq_wcs_q25: "wcs_2_science",
    pyq_wcs_q28: "wcs_2_science", pyq_wcs_q33: "wcs_2_science"
  };

  function getStrictWCSChapterId(q) {
    if (!q || q.subject !== "WCS" || getQuestionYear(q) !== 1) return null;
    if (q.chapterId && /^wcs_\d+_/.test(q.chapterId)) return q.chapterId;
    if (q.id && STRICT_WCS_ID_MAP[q.id]) return STRICT_WCS_ID_MAP[q.id];
    const t = String(q.topic || "");
    if (["Units", "Units & Fractions", "Square Root", "Pythagoras", "Mensuration", "Mensuration & Trig", "Maths & Mensuration", "HCF & LCM", "Ratio & Percentage", "Trigonometry"].includes(t)) return "wcs_1_math";
    if (["Power", "Heat", "Electricity", "Density", "Levers", "Work, Power & Machines", "Heat & Electricity", "Simple Machines & Metals", "Speed & Velocity", "Pressure & Friction"].includes(t)) return "wcs_2_science";
    return null;
  }

  const STRICT_ED_ID_MAP = {
    aitt_s1_q47: "ed_1_basics", aitt_s1_q48: "ed_1_basics", aitt_s1_q49: "ed_1_basics", aitt_s1_q50: "ed_1_basics",
    aitt_s2_q48: "ed_1_basics", aitt_s2_q49: "ed_1_basics", aitt_s2_q50: "ed_2_projections",
    aitt_s3_q45: "ed_1_basics", aitt_s3_q46: "ed_1_basics", aitt_s3_q47: "ed_1_basics",
    aitt_s3_q48: "ed_1_basics", aitt_s3_q49: "ed_1_basics", aitt_s3_q50: "ed_1_basics",
    pyq_ed_q5: "ed_1_basics", pyq_ed_q6: "ed_1_basics", pyq_ed_q8: "ed_1_basics", pyq_ed_q9: "ed_2_projections",
    pyq_ed_q11: "ed_2_projections", pyq_ed_q12: "ed_2_projections", pyq_ed_q13: "ed_1_basics", pyq_ed_q14: "ed_1_basics",
    pyq_ed_q15: "ed_1_basics", pyq_ed_q16: "ed_1_basics", pyq_ed_q17: "ed_2_projections", pyq_ed_q18: "ed_1_basics",
    pyq_ed_q19: "ed_2_projections", pyq_ed_q21: "ed_1_basics", pyq_ed_q24: "ed_1_basics"
  };

  function getStrictEDChapterId(q) {
    if (!q || q.subject !== "ED" || getQuestionYear(q) !== 1) return null;
    if (q.chapterId && /^ed_\d+_/.test(q.chapterId)) return q.chapterId;
    if (q.id && STRICT_ED_ID_MAP[q.id]) return STRICT_ED_ID_MAP[q.id];
    const t = String(q.topic || "");
    if (["Sheets", "Title Block", "Lines", "Dimensioning", "Instruments", "Sheets & Dimensioning"].includes(t)) return "ed_1_basics";
    if (["Projections", "Isometric", "Polygons", "Material Symbols", "Projections & Geometry"].includes(t)) return "ed_2_projections";
    return null;
  }

  function matchesChapterFilter(q, chapterId) {
    if (/^tt_\d+_/.test(chapterId)) {
      return getStrictTTChapterId(q) === chapterId;
    }
    if (/^es_\d+_/.test(chapterId)) {
      return getStrictESChapterId(q) === chapterId;
    }
    if (/^wcs_\d+_/.test(chapterId)) {
      return getStrictWCSChapterId(q) === chapterId;
    }
    if (/^ed_\d+_/.test(chapterId)) {
      return getStrictEDChapterId(q) === chapterId;
    }
    if (chapterId === "pr_1_bench_fitting") {
      if (q.chapterId === "pr_1_bench_fitting") return true;
      return ["tt_6_marking", "tt_7_basic_fitting", "tt_11_drilling_threads"].includes(getStrictTTChapterId(q));
    }
    if (chapterId === "pr_2_sheet_weld_lathe") {
      if (q.chapterId === "pr_2_sheet_weld_lathe") return true;
      return ["tt_9_sheet_metal", "tt_10_welding", "tt_13_lathe_maint"].includes(getStrictTTChapterId(q));
    }
    const cfg = CHAPTER_QUIZ_MAP[chapterId];
    if (!cfg) return true;
    if (q.subject !== cfg.sub) return false;
    const inTopic = cfg.topics.includes(q.topic);
    if (!cfg.kw) return inTopic;
    const text = `${q.q} ${q.options.join(" ")} ${q.exp || ""}`;
    if (inTopic && cfg.topics.length === 1) return true;
    return inTopic || cfg.kw.test(text);
  }

  function getChapterQuizQuestions(chapterId, customBank) {
    const bank = customBank || dedupeQuestions([...getQuestionBank(), ...getPyqBank()]);
    const cfg = CHAPTER_QUIZ_MAP[chapterId];
    if (!cfg) return bank;
    const subPool = bank.filter((q) => q.subject === cfg.sub);
    const matched = subPool.filter((q) => matchesChapterFilter(q, chapterId));
    if (!matched.length) return subPool;
    const isY2Chapter = /^(tt2|es2|wcs2|ed2|pr2)_/.test(chapterId);
    const yrMatched = matched.filter((q) => getQuestionYear(q) === (isY2Chapter ? 2 : 1));
    return yrMatched.length ? yrMatched : matched;
  }

  // ==================== NOTES READER VIEW ====================
  function renderChapter(container, chapterId, subSectionId) {
    const note = window.ITI_NOTES[chapterId];
    if (!note) {
      container.innerHTML = `<div class="card"><h2>अध्याय नहीं मिला</h2></div>`;
      return;
    }

    const subs = getChapterSubSections(chapterId);
    const activeSub = !state.fastTrackMode && subSectionId ? subs.find((s) => s.id === subSectionId) : null;
    const isSubView = Boolean(activeSub);
    const subIdx = isSubView ? subs.findIndex((s) => s.id === activeSub.id) : -1;
    const isLastSub = isSubView && subIdx === subs.length - 1;
    const showChapterQuizCard = !isSubView || isLastSub;

    const visAll = getVisibleChaptersFlat();
    const all = visAll.some((c) => c.id === chapterId) ? visAll : getAllChaptersFlat();
    const idx = all.findIndex((c) => c.id === chapterId);
    const prevCh = idx > 0 ? all[idx - 1] : null;
    const nextCh = idx >= 0 && idx < all.length - 1 ? all[idx + 1] : null;
    const curStatus = state.progress.chapters[chapterId] || "not_started";
    const nextRec = getNextTopicRecommendation();
    const subCode = /^es2?_/.test(chapterId) ? "ES" : /^wcs2?_/.test(chapterId) ? "WCS" : /^ed2?_/.test(chapterId) ? "ED" : "TT";
    const chapterPool = getChapterQuizQuestions(chapterId);
    const chapterQuizCount = Math.min(CHAPTER_QUIZ_MAX_QS, chapterPool.length);

    const statusOptions = Object.entries(STATUS_LABELS)
      .map(([k, v]) => `<option value="${k}" ${k === curStatus ? "selected" : ""}>${v}</option>`)
      .join("");

    const activeSections = isSubView ? activeSub.sections || [] : note.sections || [];
    const sectionsHtml = activeSections
      .map(
        (sec) => `
      <div class="section-block card">
        <h2>${sec.heading}</h2>
        ${sec.html}
      </div>
    `
      )
      .join("");

    const photoBtn =
      note.photos && note.photos.length
        ? `<button class="btn btn-sm" id="viewPhotosBtn">${IC.camera} हस्तलिखित रेफरेंस पेज देखें (${note.photos.length})</button>`
        : "";

    const modeBadge = isSubView
      ? `<span class="badge badge-purple">Detailed Topic (${subIdx + 1}/${subs.length})</span>`
      : subs.length
      ? `<span class="badge badge-amber">${state.fastTrackMode ? "Exam Mode Summary" : "Chapter Summary"}</span>`
      : "";

    const subToolbarHtml = isSubView
      ? (() => {
          const curSubSt = getSubSectionState(chapterId, activeSub.id);
          return `
            <div class="subsection-toolbar">
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" class="btn btn-sm" id="backToSummaryBtn">${ICON_PREV} Chapter Summary देखें</button>
                <button type="button" class="btn btn-sm ${curSubSt === "done" ? "btn-success" : ""}" id="toggleSubDoneBtn">
                  ${IC.check} ${curSubSt === "done" ? "पढ़ा गया (Done)" : "Mark Read"}
                </button>
                <button type="button" class="btn btn-sm ${curSubSt === "revision" ? "btn-accent" : ""}" id="toggleSubRevBtn">
                  ${IC.star} ${curSubSt === "revision" ? "Revision Marked" : "Needs Revision"}
                </button>
              </div>
              <button type="button" class="btn btn-sm" id="shareCurrentNoteBtn">${IC.share} Share</button>
            </div>
          `;
        })()
      : !state.fastTrackMode && subs.length
      ? `
        <div class="subsection-toolbar" style="justify-content:flex-end;">
          <button type="button" class="btn btn-sm" id="shareCurrentNoteBtn">${IC.share} Share Summary</button>
        </div>
      `
      : "";

    const subCardsHtml =
      !isSubView && !state.fastTrackMode && subs.length
        ? `
      <div class="card subsection-cards-section">
        <h2 style="margin-top:0;margin-bottom:10px;font-size:1.1rem;color:var(--primary);">📚 विस्तृत अध्ययन — Topics</h2>
        <div class="subsection-cards-grid">
          ${subs
            .map((sec) => {
              const st = getSubSectionState(chapterId, sec.id);
              const isNextSub = nextRec && nextRec.id === chapterId && nextRec.subSectionId === sec.id;
              const badge =
                st === "done"
                  ? `<span class="badge badge-green">✓ पढ़ा गया</span>`
                  : isNextSub
                  ? `<span class="badge badge-amber">NEXT</span>`
                  : st === "revision"
                  ? `<span class="badge badge-amber">★ Revision</span>`
                  : `<span class="badge badge-blue">विस्तार पढ़ें →</span>`;
              return `
                <button type="button" class="subsection-card-btn" data-jump-sub="${sec.id}">
                  <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px;">
                    <strong style="font-size:0.9rem;">${sec.title}</strong>
                    ${badge}
                  </div>
                  ${sec.summary ? `<span style="font-size:0.8rem;color:var(--text-muted);">${sec.summary}</span>` : ""}
                </button>
              `;
            })
            .join("")}
        </div>
      </div>
    `
        : "";

    let footerNavHtml = "";
    if (isSubView) {
      const prevSub = subIdx > 0 ? subs[subIdx - 1] : null;
      const nextSub = subIdx >= 0 && subIdx < subs.length - 1 ? subs[subIdx + 1] : null;
      const curSubSt = getSubSectionState(chapterId, activeSub.id);
      const doneFooterBtn = `<button type="button" class="btn ${curSubSt === "done" ? "btn-success" : ""}" id="toggleSubDoneFooterBtn">${IC.check} ${curSubSt === "done" ? "पढ़ा गया (Done)" : "Mark Read"}</button>`;
      footerNavHtml = `
        <div class="chapter-footer-nav">
          ${
            prevSub
              ? `<button class="btn" id="prevSubBtn">${ICON_PREV} पिछला टॉपिक: ${prevSub.title}</button>`
              : `<button class="btn" id="prevSubSummaryBtn">${ICON_PREV} Summary</button>`
          }
          <div class="chapter-footer-right">
            ${doneFooterBtn}
            ${
              nextSub
                ? `<button class="btn btn-primary" id="nextSubBtn">अगला टॉपिक: ${nextSub.title} ${ICON_NEXT}</button>`
                : nextCh
                ? `<button class="btn btn-primary" id="nextChBtn">अगला अध्याय: ${nextCh.title} ${ICON_NEXT}</button>`
                : ""
            }
          </div>
        </div>
      `;
    } else {
      const firstSub = !state.fastTrackMode && subs.length ? subs[0] : null;
      footerNavHtml = `
        <div class="chapter-footer-nav">
          ${prevCh ? `<button class="btn" id="prevChBtn">${ICON_PREV} पिछला: ${prevCh.title}</button>` : ""}
          ${
            firstSub
              ? `<button class="btn btn-primary" id="nextSubFromSummaryBtn" style="${!prevCh ? "margin-left:auto;" : ""}">अगला टॉपिक: ${firstSub.title} ${ICON_NEXT}</button>`
              : nextCh
              ? `<button class="btn btn-primary" id="nextChBtn" style="${!prevCh ? "margin-left:auto;" : ""}">अगला: ${nextCh.title} ${ICON_NEXT}</button>`
              : ""
          }
        </div>
      `;
    }

    const personalNoteVal = (state.progress.chapterNotes && state.progress.chapterNotes[chapterId]) || "";
    const personalNoteHtml = `
      <div class="card personal-note-box" id="chapterPersonalNoteCard">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
          <strong style="font-size:0.94rem;">📝 मेरा शॉर्ट नोट (Personal Note — ${escapeHtml(note.title.split(":")[0])})</strong>
          <div style="display:flex;align-items:center;gap:8px;">
            <span id="personalNoteStatus" style="font-size:0.78rem;color:var(--success);"></span>
            <button type="button" class="btn btn-sm ${personalNoteVal.trim() ? "" : "hidden"}" id="clearPersonalNoteBtn" style="min-height:28px;padding:2px 8px;font-size:0.75rem;">साफ़ करें</button>
          </div>
        </div>
        <textarea id="chapterPersonalNoteInp" class="field-input cust-fc-textarea" rows="2" placeholder="इस अध्याय के लिए अपने शॉर्टकट, सूत्र या क्लास पॉइंट्स यहाँ लिखें (ऑटो-सेव)...">${escapeHtml(personalNoteVal)}</textarea>
      </div>
    `;

    container.innerHTML = `
      <div class="card">
        <div class="chapter-header">
          <div>
            <div class="chapter-meta">
              <span class="badge badge-blue">${note.subject}</span>
              ${modeBadge}
              ${note.notebookSynced ? `<span class="badge badge-green">Handwritten Notes</span>` : ""}
            </div>
            <h1 class="chapter-title">${isSubView ? activeSub.title : note.title}</h1>
            ${isSubView ? `<div style="font-size:0.84rem;color:var(--text-muted);margin-top:3px;">अध्याय: ${note.title}</div>` : ""}
          </div>
          ${
            !isSubView || photoBtn
              ? `<div class="chapter-header-actions">
                  ${
                    !isSubView
                      ? `<select id="chapterStatusSelect" class="status-select" aria-label="Chapter Status">
                          ${statusOptions}
                        </select>`
                      : ""
                  }
                  ${photoBtn}
                </div>`
              : ""
          }
        </div>
        <p style="margin:0;color:var(--text-muted);font-size:0.92rem;">${isSubView && activeSub.summary ? activeSub.summary : note.summary}</p>
        ${subToolbarHtml}
      </div>

      ${subCardsHtml}
      ${sectionsHtml}

      ${
        showChapterQuizCard
          ? `
      <div class="card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <div>
          <strong>पूरा अध्याय अभ्यास (Complete Chapter Test):</strong> ${chapterPool.length > chapterQuizCount ? `इस अध्याय के ${chapterPool.length} उपलब्ध प्रश्नों में से ${chapterQuizCount} प्रश्नों का चैप्टर टेस्ट या Custom Test में पूरा बैंक हल करें।` : `पूरे अध्याय (${chapterQuizCount} प्रश्न) या पूरे विषय के CBT प्रश्न हल करें।`}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <button class="btn btn-primary btn-sm" id="chapterQuizBtn">${IC.quiz} इस अध्याय का क्विज़ (${chapterQuizCount} प्रश्न)</button>
          <button class="btn btn-sm" id="chapterBuilderBtn">${IC.sliders} Custom Test में खोलें</button>
          <button class="btn btn-sm" id="subjectQuizBtn">पूरा ${subCode} क्विज़</button>
          <button class="btn btn-sm" onclick="window.print()">${IC.print} Print Notes</button>
          ${
            isLastSub
              ? `<select id="chapterStatusFooterSelect" class="status-select" aria-label="Chapter Status" title="पूरे अध्याय का स्टेटस">${statusOptions}</select>`
              : ""
          }
        </div>
      </div>
      `
          : ""
      }

      ${personalNoteHtml}
      ${footerNavHtml}
    `;

    const pNoteInp = document.getElementById("chapterPersonalNoteInp");
    const pNoteStatus = document.getElementById("personalNoteStatus");
    const pClearBtn = document.getElementById("clearPersonalNoteBtn");
    let pNoteTimer = null;
    function commitPersonalNote() {
      if (!pNoteInp) return;
      if (!state.progress.chapterNotes || typeof state.progress.chapterNotes !== "object") {
        state.progress.chapterNotes = {};
      }
      const val = pNoteInp.value;
      if (val.trim()) state.progress.chapterNotes[chapterId] = val;
      else delete state.progress.chapterNotes[chapterId];
      saveProgress();
      if (pClearBtn) pClearBtn.classList.toggle("hidden", !val.trim());
      if (pNoteStatus) pNoteStatus.textContent = val.trim() ? "✓ सेव हो गया" : "";
    }
    pNoteInp?.addEventListener("input", () => {
      if (pClearBtn) pClearBtn.classList.toggle("hidden", !pNoteInp.value.trim());
      if (pNoteTimer) clearTimeout(pNoteTimer);
      pNoteTimer = setTimeout(commitPersonalNote, 250);
    });
    pNoteInp?.addEventListener("blur", () => {
      if (pNoteTimer) {
        clearTimeout(pNoteTimer);
        pNoteTimer = null;
        commitPersonalNote();
      }
    });
    pClearBtn?.addEventListener("click", () => {
      if (pNoteInp && pNoteInp.value.trim() && !window.confirm("क्या आप इस अध्याय का Personal Note साफ़ करना चाहते हैं?")) return;
      if (pNoteTimer) {
        clearTimeout(pNoteTimer);
        pNoteTimer = null;
      }
      if (pNoteInp) pNoteInp.value = "";
      if (state.progress.chapterNotes) delete state.progress.chapterNotes[chapterId];
      saveProgress();
      pClearBtn.classList.add("hidden");
      if (pNoteStatus) pNoteStatus.textContent = "";
      showToast("अध्याय नोट साफ़ कर दिया गया।");
    });

    container.querySelectorAll(".diagram-card").forEach((card) => {
      if (card.querySelector("button, a, input, select, textarea")) return;
      if (!card.hasAttribute("tabindex")) card.setAttribute("tabindex", "0");
      if (!card.hasAttribute("role")) card.setAttribute("role", "button");
    });

    function handleChapterStatusChange(e) {
      state.progress.chapters[chapterId] = e.target.value;
      state.progress.hasStarted = true;
      saveProgress();
      renderSubjectTree();
    }
    document.getElementById("chapterStatusSelect")?.addEventListener("change", handleChapterStatusChange);
    document.getElementById("chapterStatusFooterSelect")?.addEventListener("change", handleChapterStatusChange);

    if (photoBtn) {
      document.getElementById("viewPhotosBtn").addEventListener("click", () => {
        openPhotoModal(note.title, note.photos);
      });
    }

    function handleToggleSubDone() {
      const cur = getSubSectionState(chapterId, activeSub.id);
      setSubSectionState(chapterId, activeSub.id, cur === "done" ? "none" : "done");
      renderSubjectTree();
      renderChapter(container, chapterId, activeSub.id);
    }

    document.getElementById("backToSummaryBtn")?.addEventListener("click", () => openChapter(chapterId, null));
    document.getElementById("toggleSubDoneBtn")?.addEventListener("click", handleToggleSubDone);
    document.getElementById("toggleSubDoneFooterBtn")?.addEventListener("click", handleToggleSubDone);
    document.getElementById("toggleSubRevBtn")?.addEventListener("click", () => {
      const cur = getSubSectionState(chapterId, activeSub.id);
      setSubSectionState(chapterId, activeSub.id, cur === "revision" ? "none" : "revision");
      renderSubjectTree();
      renderChapter(container, chapterId, activeSub.id);
    });
    document.getElementById("shareCurrentNoteBtn")?.addEventListener("click", () => {
      const { title, text, shareUrl } = buildChapterShareText(chapterId, isSubView ? activeSub.id : null);
      shareNotesText(title, text, shareUrl);
    });

    container.querySelectorAll("[data-jump-sub]").forEach((btn) => {
      btn.addEventListener("click", () => openChapter(chapterId, btn.getAttribute("data-jump-sub")));
    });

    document.getElementById("chapterQuizBtn")?.addEventListener("click", () => {
      const p = loadPrefs();
      const quizSubset = shuffle(chapterPool).slice(0, CHAPTER_QUIZ_MAX_QS);
      launchQuizWithConfig({
        questions: quizSubset,
        label: `${note.title} — Chapter Quiz`,
        chapterId,
        timerOn: p.quizDefaultTimerOn !== false,
        timerMin: Math.max(10, quizSubset.length),
        marksCorrect: Number(p.quizDefaultMarks) || 1,
        negMarks: Number(p.quizDefaultNegMarks) || 0,
        hintsEnabled: p.quizDefaultHints !== false,
        instantFeedback: Boolean(p.quizDefaultInstant)
      });
    });

    document.getElementById("chapterBuilderBtn")?.addEventListener("click", () => {
      redirectToQuizBuilder({ subjects: [subCode], chapters: [chapterId], topic: "ALL" });
    });

    document.getElementById("subjectQuizBtn")?.addEventListener("click", () => {
      const isY2Chapter = /^(tt2|es2|wcs2|ed2|pr2)_/.test(chapterId);
      if (isY2Chapter) {
        startPresetQuiz(subCode === "ES" ? "Y2_ES" : subCode === "WCS" || subCode === "ED" ? "Y2_WCS" : "Y2_TT");
      } else {
        startPresetQuiz(`Y1_${subCode}`);
      }
    });

    if (isSubView) {
      const prevSub = subIdx > 0 ? subs[subIdx - 1] : null;
      const nextSub = subIdx >= 0 && subIdx < subs.length - 1 ? subs[subIdx + 1] : null;
      if (prevSub) document.getElementById("prevSubBtn")?.addEventListener("click", () => openChapter(chapterId, prevSub.id));
      document.getElementById("prevSubSummaryBtn")?.addEventListener("click", () => openChapter(chapterId, null));
      if (nextSub) {
        document.getElementById("nextSubBtn")?.addEventListener("click", () => {
          if (loadPrefs().autoMarkReadOnNext) {
            setSubSectionState(chapterId, activeSub.id, "done");
          }
          openChapter(chapterId, nextSub.id);
        });
      }
    }

    if (prevCh) document.getElementById("prevChBtn")?.addEventListener("click", () => openChapter(prevCh.id, null));
    document.getElementById("nextSubFromSummaryBtn")?.addEventListener("click", () => {
      if (subs.length) openChapter(chapterId, subs[0].id);
    });
    if (nextCh) {
      document.getElementById("nextChBtn")?.addEventListener("click", () => {
        if (isSubView && activeSub && loadPrefs().autoMarkReadOnNext) {
          setSubSectionState(chapterId, activeSub.id, "done");
        }
        openChapter(nextCh.id, null);
      });
    }

    mountChapterInteractiveTools(container);
  }

  function mountChapterInteractiveTools(container) {
    if (!container) return;
    const vMount = container.querySelector("#vernierSimMount");
    if (vMount) mountToolWidget(vMount, "vernier");
    const mMount = container.querySelector("#micrometerSimMount");
    if (mMount) mountToolWidget(mMount, "micrometer");
    const bMount = container.querySelector("#bevelSimMount");
    if (bMount) mountToolWidget(bMount, "bevel");
    container.querySelectorAll("[data-tool-widget]").forEach((el) => {
      const tid = el.getAttribute("data-tool-widget");
      if (tid) mountToolWidget(el, tid);
    });
  }

  function renderVernierSvgHtml(m, v, hideLegend) {
    const leftX = 28;
    const pxPerMm = 4.55;
    const totalPosMm = m + v * 0.02;
    const vZeroX = leftX + totalPosMm * pxPerMm;
    const matchMm = m + v;

    let mainTicks = "";
    for (let i = 0; i <= 114; i++) {
      const x = leftX + i * pxPerMm;
      const isTen = i % 10 === 0;
      const isFive = i % 5 === 0;
      const h = isTen ? 24 : (isFive ? 16 : 9);
      const isMsr = !hideLegend && i === m;
      const isMatch = !hideLegend && i === matchMm;
      const col = isMatch ? "#dc2626" : (isMsr ? "#15803d" : "#0f172a");
      mainTicks += `<line x1="${x.toFixed(1)}" y1="60" x2="${x.toFixed(1)}" y2="${60 - h}" stroke="${col}" stroke-width="${isMatch || isMsr ? 2.2 : (isTen ? 2.1 : isFive ? 1.45 : 0.95)}"/>`;
      if (isTen) {
        mainTicks += `<text x="${x.toFixed(1)}" y="31" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">${i}</text>`;
      }
    }

    let vTicks = "";
    for (let k = 0; k <= 50; k++) {
      const x = vZeroX + k * 0.98 * pxPerMm;
      const isTen = k % 10 === 0;
      const isFive = k % 5 === 0;
      const isMatch = !hideLegend && k === v;
      const h = isTen ? 19 : (isFive ? 14 : 9);
      const col = isMatch ? "#dc2626" : (k === 0 ? "#15803d" : "#0f172a");
      vTicks += `<line x1="${x.toFixed(1)}" y1="66" x2="${x.toFixed(1)}" y2="${66 + h}" stroke="${col}" stroke-width="${isMatch || k === 0 ? 2.2 : (isTen ? 1.9 : isFive ? 1.35 : 0.85)}"/>`;
      if (isTen) {
        vTicks += `<text x="${x.toFixed(1)}" y="97" text-anchor="middle" font-size="8.5" font-weight="800" fill="${k === 0 ? "#15803d" : "#0f172a"}">${k}</text>`;
      }
    }

    // Zoom A: 0-mark MSR Loupe (left box: x=16..268, center=142)
    const zeroLoupePx = 24;
    const zeroCenterX = 142;
    const zeroCenterMm = m + 0.5;
    let zeroMain = "";
    for (let i = Math.max(0, m - 4); i <= Math.min(114, m + 4); i++) {
      const lx = zeroCenterX + (i - zeroCenterMm) * zeroLoupePx;
      if (lx < 24 || lx > 260) continue;
      const isTen = i % 10 === 0;
      const isFive = i % 5 === 0;
      const isMsr = !hideLegend && i === m;
      const col = isMsr ? "#15803d" : "#0f172a";
      zeroMain += `<line x1="${lx.toFixed(1)}" y1="158" x2="${lx.toFixed(1)}" y2="${isTen ? 136 : isFive ? 142 : 148}" stroke="${col}" stroke-width="${isMsr ? 2.3 : (isTen ? 2.2 : isFive ? 1.6 : 1.15)}"/>`;
      if (isFive || isMsr) {
        zeroMain += `<text x="${lx.toFixed(1)}" y="133" text-anchor="middle" font-size="8.5" font-weight="800" fill="${col}">${i}</text>`;
      }
    }
    let zeroVern = "";
    for (let k = 0; k <= 4; k++) {
      const lx = zeroCenterX + (totalPosMm + k * 0.98 - zeroCenterMm) * zeroLoupePx;
      if (lx < 24 || lx > 260) continue;
      const col = k === 0 ? "#15803d" : "#1d4ed8";
      zeroVern += `<line x1="${lx.toFixed(1)}" y1="162" x2="${lx.toFixed(1)}" y2="${k === 0 ? 182 : 175}" stroke="${col}" stroke-width="${k === 0 ? 2.3 : 1.3}"/>`;
      if (k === 0) {
        zeroVern += `<text x="${lx.toFixed(1)}" y="191" text-anchor="middle" font-size="8.5" font-weight="800" fill="#15803d">0</text>`;
      }
    }

    // Zoom B: High-magnification Coincidence Loupe (right box: x=284..564, center=424)
    const centerShift = hideLegend ? (((m + v) % 3) - 1) : 0;
    const loupeCenterK = Math.min(48, Math.max(2, v + centerShift));
    const loupeCenterMm = totalPosMm + loupeCenterK * 0.98;
    const loupePxPerMm = 54;
    const loupeCenterX = 424;
    const minVisibleMm = Math.max(0, Math.floor(loupeCenterMm - 2.6));
    const maxVisibleMm = Math.min(114, Math.ceil(loupeCenterMm + 2.6));
    let loupeMain = "";
    for (let i = minVisibleMm; i <= maxVisibleMm; i++) {
      const lx = loupeCenterX + (i - loupeCenterMm) * loupePxPerMm;
      if (lx < 292 || lx > 556) continue;
      const isTen = i % 10 === 0;
      const isFive = i % 5 === 0;
      const col = !hideLegend && i === matchMm ? "#dc2626" : "#0f172a";
      loupeMain += `<line x1="${lx.toFixed(1)}" y1="158" x2="${lx.toFixed(1)}" y2="${isTen ? 136 : isFive ? 142 : 148}" stroke="${col}" stroke-width="${!hideLegend && i === matchMm ? 2.3 : (isTen ? 2.2 : isFive ? 1.6 : 1.25)}"/>`;
      if (isFive || (!hideLegend && i === matchMm)) {
        loupeMain += `<text x="${lx.toFixed(1)}" y="133" text-anchor="middle" font-size="8.5" font-weight="800" fill="${col}">${i}</text>`;
      }
    }
    let loupeVernier = "";
    const kStart = Math.max(0, loupeCenterK - 2);
    const kEnd = Math.min(50, loupeCenterK + 2);
    for (let k = kStart; k <= kEnd; k++) {
      const vPosMm = totalPosMm + k * 0.98;
      const lx = loupeCenterX + (vPosMm - loupeCenterMm) * loupePxPerMm;
      if (lx < 292 || lx > 556) continue;
      const isMatch = !hideLegend && k === v;
      const isFive = k % 5 === 0;
      const col = isMatch ? "#dc2626" : "#1d4ed8";
      loupeVernier += `<line x1="${lx.toFixed(1)}" y1="162" x2="${lx.toFixed(1)}" y2="${isFive ? 180 : 174}" stroke="${col}" stroke-width="${isMatch ? 2.4 : (isFive ? 1.9 : 1.35)}"/>`;
      loupeVernier += `<text x="${lx.toFixed(1)}" y="191" text-anchor="middle" font-size="8.5" font-weight="${isMatch || isFive ? "800" : "700"}" fill="${col}">${k}</text>`;
    }

    const matchX = vZeroX + v * 0.98 * pxPerMm;
    const footerLine = hideLegend
      ? `<text x="290" y="116" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">LC = 0.02 mm • Zoom A में '0' से पहले का Main mm + Zoom B में सीध मिलने वाली Vernier लाइन पढ़ें</text>`
      : `<text x="290" y="116" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Green = 0 mark (MSR: ${m} mm) | Red = Coinciding VSD (${v} × 0.02 = ${(v * 0.02).toFixed(2)} mm)</text>`;

    return `
      <svg viewBox="0 0 580 202" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto;display:block;margin:0 auto;color-scheme:only light;">
        <rect x="0" y="0" width="580" height="202" rx="6" fill="#ffffff"/>
        <rect x="14" y="8" width="552" height="52" rx="4" fill="#f1f5f9" stroke="#334155" stroke-width="1.5"/>
        <text x="558" y="20" text-anchor="end" font-size="8.5" font-weight="700" fill="#475569">Main Scale (mm)</text>
        ${mainTicks}
        <rect x="${(vZeroX - 10).toFixed(1)}" y="66" width="${(50 * 0.98 * pxPerMm + 22).toFixed(1)}" height="39" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.5"/>
        ${vTicks}
        <line x1="${vZeroX.toFixed(1)}" y1="59" x2="${vZeroX.toFixed(1)}" y2="68" stroke="#15803d" stroke-width="2" stroke-dasharray="2,2"/>
        ${hideLegend ? "" : `<line x1="${matchX.toFixed(1)}" y1="36" x2="${matchX.toFixed(1)}" y2="88" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3,2"/>`}
        ${footerLine}
        <rect x="16" y="122" width="252" height="75" rx="8" fill="#ffffff" stroke="#15803d" stroke-width="1.4"/>
        <text x="24" y="135" font-size="8" font-weight="800" fill="#15803d">🔍 A: '0' Mark</text>
        <line x1="22" y1="160" x2="262" y2="160" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
        ${zeroMain}
        ${zeroVern}
        <rect x="284" y="122" width="280" height="75" rx="8" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.4"/>
        <text x="292" y="135" font-size="8" font-weight="800" fill="#1d4ed8">🔍 B: Coinciding (10×)</text>
        <line x1="290" y1="160" x2="558" y2="160" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
        ${loupeMain}
        ${loupeVernier}
      </svg>
    `;
  }

  function renderMicrometerSvgHtml(s, t, hideLegend) {
    const cleanS = Math.max(0, Math.min(24.5, Math.round(Number(s) * 2) / 2));
    const cleanT = ((Math.round(Number(t)) % 50) + 50) % 50;
    const totalMm = Math.min(25, cleanS + cleanT * 0.01);

    // Left side: C-Frame, Anvil & Moving Spindle (opens proportionally with totalMm)
    const anvilRightX = 32;
    const gapPx = totalMm * 1.65; // 0..41.25 px opening
    const spindleTipX = anvilRightX + gapPx;

    // Right side: Sleeve + Moving Thimble (larger pxPerMm for NIMI-clear reading)
    const sleeveStartX = 126;
    const pxPerMm = 13.4;
    const zeroMarkX = sleeveStartX + 10;
    const thimbleX = zeroMarkX + totalMm * pxPerMm;
    const maxMm = Math.floor(cleanS + 0.0001);
    const hasHalf = Math.abs((cleanS % 1) - 0.5) < 0.01;

    let ticks = "";
    for (let i = 0; i <= 25; i++) {
      const x = zeroMarkX + i * pxPerMm;
      if (x > thimbleX + 0.05) break;
      const isFive = i % 5 === 0;
      // NIMI standard: labeled 5/10 marks are tallest & boldest (25 px), 1 mm marks are 13 px
      const h = isFive ? 25 : 13;
      const isActiveMain = !hideLegend && i === maxMm;
      const col = isActiveMain ? "#15803d" : "#0f172a";
      ticks += `<line x1="${x.toFixed(2)}" y1="68" x2="${x.toFixed(2)}" y2="${68 - h}" stroke="${col}" stroke-width="${isActiveMain ? 2.4 : (isFive ? 2.3 : 1.45)}"/>`;
      if (isFive) {
        ticks += `<text x="${x.toFixed(2)}" y="37" text-anchor="middle" font-size="10.5" font-weight="800" fill="${isActiveMain ? "#15803d" : "#0f172a"}">${i}</text>`;
      } else if (isActiveMain) {
        ticks += `<text x="${x.toFixed(2)}" y="26" text-anchor="middle" font-size="9" font-weight="800" fill="#15803d">${i}</text>`;
      }
      // 0.5 mm half-divisions below datum line (shorter than 1 mm marks: 10 px)
      const halfX = x + pxPerMm * 0.5;
      if (i < 25 && halfX <= thimbleX + 0.05) {
        const isLastHalf = !hideLegend && hasHalf && i === maxMm;
        ticks += `<line x1="${halfX.toFixed(2)}" y1="68" x2="${halfX.toFixed(2)}" y2="78" stroke="${isLastHalf ? "#dc2626" : "#0f172a"}" stroke-width="${isLastHalf ? 2.3 : 1.5}"/>`;
      }
    }

    // NIMI Thimble: 5-step marks (0, 5, 10...) are long & bold; other divisions are uniform short (no spoiler lengthening!)
    let thLines = "";
    for (let off = -5; off <= 5; off++) {
      const div = (cleanT + off + 50) % 50;
      const y = 68 - off * 7.6;
      const isCenter = off === 0;
      const isFive = div % 5 === 0;
      const col = !hideLegend && isCenter ? "#dc2626" : "#0f172a";
      const txtCol = !hideLegend && isCenter ? "#dc2626" : "#0f172a";
      const lineLen = isFive ? 25 : 15;
      thLines += `<line x1="${(thimbleX + 1.5).toFixed(2)}" y1="${y}" x2="${(thimbleX + lineLen).toFixed(2)}" y2="${y}" stroke="${col}" stroke-width="${(!hideLegend && isCenter) || isFive ? 2.1 : 1.25}"/>`;
      if ((!hideLegend && isCenter) || isFive) {
        thLines += `<text x="${(thimbleX + 30).toFixed(2)}" y="${y + 3.5}" font-size="${!hideLegend && isCenter ? 10.5 : 9.5}" font-weight="800" fill="${txtCol}">${div}</text>`;
      }
    }

    const sleeveRectW = Math.max(12, thimbleX - sleeveStartX);
    const footerHint = hideLegend
      ? `LC = 0.01 mm • Sleeve के ऊपर mm, नीचे 0.5 mm और Datum Line से मिलने वाला Thimble निशान पढ़ें`
      : `Gap = ${totalMm.toFixed(2)} mm | Sleeve = ${cleanS.toFixed(2)} mm | Thimble = ${cleanT} × 0.01 mm`;

    return `
      <svg viewBox="0 0 600 148" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto;display:block;margin:0 auto;color-scheme:only light;">
        <rect x="0" y="0" width="600" height="148" rx="6" fill="#ffffff"/>
        <!-- C-Frame -->
        <path d="M20,60 C6,60 6,124 62,126 C112,128 120,92 120,76 L104,76 C104,90 94,112 62,110 C26,108 22,76 30,76 Z" fill="#94a3b8" stroke="#1e293b" stroke-width="1.8"/>
        <!-- Fixed Anvil -->
        <rect x="20" y="59" width="12" height="18" fill="#475569" stroke="#1e293b" stroke-width="1.6"/>
        <!-- Moving Spindle -->
        <rect x="${spindleTipX.toFixed(2)}" y="61" width="${(sleeveStartX - 12 - spindleTipX).toFixed(2)}" height="14" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.6"/>
        ${totalMm >= 0.4 ? `<line x1="${anvilRightX}" y1="53" x2="${spindleTipX.toFixed(2)}" y2="53" stroke="#1d4ed8" stroke-width="1.5"/>` : ""}
        <text x="56" y="47" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1d4ed8">${hideLegend ? "?" : `${totalMm.toFixed(2)} mm`}</text>
        <!-- Lock Nut Ring -->
        <rect x="114" y="54" width="12" height="28" rx="2" fill="#64748b" stroke="#1e293b" stroke-width="1.5"/>
        <!-- Sleeve / Barrel -->
        <rect x="${sleeveStartX}" y="26" width="${sleeveRectW.toFixed(2)}" height="84" fill="#f1f5f9" stroke="#334155" stroke-width="1.6"/>
        <line x1="${sleeveStartX}" y1="68" x2="${thimbleX.toFixed(2)}" y2="68" stroke="#0f172a" stroke-width="2"/>
        ${ticks}
        <!-- Thimble -->
        <polygon points="${thimbleX.toFixed(2)},24 ${(thimbleX + 26).toFixed(2)},18 ${(thimbleX + 94).toFixed(2)},18 ${(thimbleX + 94).toFixed(2)},118 ${(thimbleX + 26).toFixed(2)},118 ${thimbleX.toFixed(2)},112" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.6"/>
        ${thLines}
        <rect x="${(thimbleX + 54).toFixed(2)}" y="18" width="40" height="100" fill="#94a3b8" stroke="#1e293b" stroke-width="1.5"/>
        <text x="${(thimbleX + 74).toFixed(2)}" y="71" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Thimble</text>
        <!-- Ratchet Stop -->
        <rect x="${(thimbleX + 94).toFixed(2)}" y="56" width="20" height="24" rx="3" fill="#475569" stroke="#1e293b" stroke-width="1.5"/>
        <text x="300" y="141" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">${footerHint}</text>
      </svg>
    `;
  }

  function renderBevelSvgHtml(d, mIdx, hideLegend) {
    const pxPerDeg = 9.5;
    let mainTicks = "";
    const minDeg = Math.max(0, d - 16);
    const maxDeg = Math.min(115, d + 26);
    for (let deg = minDeg; deg <= maxDeg; deg++) {
      const x = 280 - (d + (mIdx * 5) / 60 - deg) * pxPerDeg;
      if (x < 24 || x > 536) continue;
      const dispDeg = deg <= 90 ? deg : 180 - deg;
      const isMajor = dispDeg % 10 === 0;
      const isMid = dispDeg % 5 === 0;
      const isCoincide = !hideLegend && deg === d + 2 * mIdx;
      const col = isCoincide ? "#dc2626" : "#0f172a";
      mainTicks += `<line x1="${x.toFixed(1)}" y1="48" x2="${x.toFixed(1)}" y2="${isMajor ? 22 : isMid ? 30 : 38}" stroke="${col}" stroke-width="${isCoincide || isMajor ? 2.1 : isMid ? 1.45 : 1.05}"/>`;
      if (isMajor) {
        mainTicks += `<text x="${x.toFixed(1)}" y="18" text-anchor="middle" font-size="10.5" font-weight="800" fill="${isCoincide ? "#dc2626" : "#0f172a"}">${dispDeg}°</text>`;
      }
    }
    const vStartX = 280;
    let verTicks = "";
    for (let v = -12; v <= 12; v++) {
      const vx = vStartX + v * (23 / 12) * pxPerDeg;
      if (vx < 24 || vx > 536) continue;
      const isMatch = !hideLegend && v === mIdx;
      const isLabeled = Math.abs(v) % 3 === 0;
      const col = isMatch ? "#dc2626" : (v === 0 ? "#15803d" : "#1d4ed8");
      verTicks += `<line x1="${vx.toFixed(1)}" y1="52" x2="${vx.toFixed(1)}" y2="${isMatch ? 82 : v === 0 ? 80 : isLabeled ? 75 : 67}" stroke="${col}" stroke-width="${isMatch || v === 0 ? 2.2 : isLabeled ? 1.85 : 1.15}"/>`;
      if (isLabeled) {
        verTicks += `<text x="${vx.toFixed(1)}" y="95" text-anchor="middle" font-size="9.5" font-weight="${isMatch || v === 0 || isLabeled ? "800" : "700"}" fill="${col}">${Math.abs(v) * 5}</text>`;
      }
    }

    // 3.5x Zoom Coincidence Loupe centered near matching Vernier line (with jitter in Challenge mode)
    const bevelCenterV = hideLegend ? Math.min(10, Math.max(2, mIdx + (((d + mIdx) % 3) - 1))) : mIdx;
    const bevelCenterDeg = d + (mIdx * 5) / 60 + bevelCenterV * (23 / 12);
    const bevelLoupePx = 34;
    const bevelCenterX = 280;
    let bLoupeMain = "";
    for (let deg = Math.max(0, Math.floor(bevelCenterDeg - 4)); deg <= Math.min(115, Math.ceil(bevelCenterDeg + 4)); deg++) {
      const lx = bevelCenterX + (deg - bevelCenterDeg) * bevelLoupePx;
      if (lx < 155 || lx > 405) continue;
      const dispDeg = deg <= 90 ? deg : 180 - deg;
      const isMajor = dispDeg % 10 === 0;
      const isMid = dispDeg % 5 === 0;
      const isMatchM = !hideLegend && deg === d + 2 * mIdx;
      const col = isMatchM ? "#dc2626" : "#0f172a";
      bLoupeMain += `<line x1="${lx.toFixed(1)}" y1="154" x2="${lx.toFixed(1)}" y2="${isMajor ? 133 : isMid ? 138 : 144}" stroke="${col}" stroke-width="${isMatchM || isMajor ? 2.2 : isMid ? 1.65 : 1.25}"/>`;
      if (isMid || isMatchM) {
        bLoupeMain += `<text x="${lx.toFixed(1)}" y="131" text-anchor="middle" font-size="8.5" font-weight="800" fill="${col}">${dispDeg}°</text>`;
      }
    }
    let bLoupeVer = "";
    const bvStart = Math.max(0, bevelCenterV - 2);
    const bvEnd = Math.min(12, bevelCenterV + 2);
    for (let v = bvStart; v <= bvEnd; v++) {
      const vDeg = d + (mIdx * 5) / 60 + v * (23 / 12);
      const lx = bevelCenterX + (vDeg - bevelCenterDeg) * bevelLoupePx;
      if (lx < 155 || lx > 405) continue;
      const isMatchV = !hideLegend && v === mIdx;
      const isLabeled = v % 3 === 0;
      const col = isMatchV ? "#dc2626" : (v === 0 ? "#15803d" : "#1d4ed8");
      bLoupeVer += `<line x1="${lx.toFixed(1)}" y1="158" x2="${lx.toFixed(1)}" y2="${isLabeled ? 176 : 172}" stroke="${col}" stroke-width="${isMatchV ? 2.4 : isLabeled ? 1.9 : 1.3}"/>`;
      bLoupeVer += `<text x="${lx.toFixed(1)}" y="187" text-anchor="middle" font-size="8.5" font-weight="${isMatchV || isLabeled ? "800" : "700"}" fill="${col}">${v * 5}'</text>`;
    }

    return `
      <svg viewBox="0 0 560 198" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto;display:block;margin:0 auto;color-scheme:only light;">
        <rect x="0" y="0" width="560" height="198" rx="6" fill="#ffffff"/>
        <rect x="16" y="6" width="528" height="42" rx="4" fill="#f1f5f9" stroke="#334155" stroke-width="1.5"/>
        <rect x="16" y="52" width="528" height="48" rx="4" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
        <line x1="16" y1="50" x2="544" y2="50" stroke="#0f172a" stroke-width="1.5"/>
        ${mainTicks}
        ${verTicks}
        <text x="280" y="114" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">Vernier (23° = 12 भाग • LC = 5') — Green '0' के Main ° + Zoom में सीध मिलने वाले मिनट पढ़िए</text>
        <rect x="145" y="121" width="270" height="71" rx="8" fill="#ffffff" stroke="#3b82f6" stroke-width="1.4"/>
        <text x="154" y="134" font-size="8" font-weight="800" fill="#1d4ed8">🔍 Zoom</text>
        <line x1="152" y1="156" x2="408" y2="156" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
        ${bLoupeMain}
        ${bLoupeVer}
      </svg>
    `;
  }

  function openReadingChallengeModal(initialTool) {
    let tool = initialTool === "micrometer" ? "micrometer" : initialTool === "bevel" ? "bevel" : initialTool === "depth" ? "depth" : "vernier";
    let score = 0;
    let attempts = 0;

    function buildRound() {
      let svgHtml = "";
      let revealSvgHtml = "";
      let answerStr = "";
      let explain = "";
      let distractors = [];

      if (tool === "vernier") {
        const m = 5 + Math.floor(Math.random() * 45);
        const v = 5 + Math.floor(Math.random() * 40);
        const val = m + v * 0.02;
        answerStr = `${val.toFixed(2)} mm`;
        explain = `MSR = ${m} mm | VSD = ${v} × 0.02 = ${(v * 0.02).toFixed(2)} mm ⇒ ${m} + ${(v * 0.02).toFixed(2)} = ${answerStr}`;
        svgHtml = renderVernierSvgHtml(m, v, true);
        revealSvgHtml = renderVernierSvgHtml(m, v, false);
        distractors = [
          `${(val + 0.04).toFixed(2)} mm`,
          `${Math.max(0.02, val - 0.04).toFixed(2)} mm`,
          `${(m + 1 + v * 0.02).toFixed(2)} mm`,
          `${(m + v * 0.01).toFixed(2)} mm`
        ];
      } else if (tool === "bevel") {
        const d = 10 + Math.floor(Math.random() * 70);
        const mIdx = 2 + Math.floor(Math.random() * 9);
        const mins = mIdx * 5;
        answerStr = `${d}° ${mins}'`;
        explain = `Main Scale = ${d}° | Vernier Coinciding Line = ${mIdx} × 5' = ${mins}' ⇒ ${answerStr}`;
        svgHtml = renderBevelSvgHtml(d, mIdx, true);
        revealSvgHtml = renderBevelSvgHtml(d, mIdx, false);
        const altM1 = ((mIdx + 1) % 12) * 5;
        const altM2 = ((mIdx + 11) % 12) * 5;
        distractors = [
          `${d}° ${altM1}'`,
          `${d}° ${altM2}'`,
          `${d + 1}° ${mins}'`,
          `${Math.max(0, d - 1)}° ${mins}'`
        ];
      } else if (tool === "depth") {
        const rodBase = [0, 25, 50][Math.floor(Math.random() * 3)];
        const s = (2 + Math.floor(Math.random() * 38)) * 0.5;
        const t = 10 + Math.floor(Math.random() * 39);
        const dVal = s + t * 0.01;
        const total = rodBase + dVal;
        answerStr = `${total.toFixed(2)} mm`;
        explain = `Rod Base = ${rodBase}.00 mm | Thimble द्वारा ढँका स्केल = ${s.toFixed(2)} mm | Thimble = ${t} × 0.01 = ${(t * 0.01).toFixed(2)} mm ⇒ ${answerStr}`;
        svgHtml = renderDepthMicrometerSvgHtml(dVal, rodBase, true);
        revealSvgHtml = renderDepthMicrometerSvgHtml(dVal, rodBase, false);
        const altHalf = s % 1 === 0 ? s + 0.5 : s - 0.5;
        distractors = [
          `${(rodBase + altHalf + t * 0.01).toFixed(2)} mm`,
          `${(total + 1.00).toFixed(2)} mm`,
          `${Math.max(0.01, total - 0.50).toFixed(2)} mm`,
          `${(rodBase + s + (50 - t) * 0.01).toFixed(2)} mm`
        ];
      } else {
        const s = (2 + Math.floor(Math.random() * 38)) * 0.5;
        const t = 10 + Math.floor(Math.random() * 39);
        const val = s + t * 0.01;
        answerStr = `${val.toFixed(2)} mm`;
        explain = `Sleeve = ${s.toFixed(2)} mm | Thimble = ${t} × 0.01 = ${(t * 0.01).toFixed(2)} mm ⇒ ${s.toFixed(2)} + ${(t * 0.01).toFixed(2)} = ${answerStr}`;
        svgHtml = renderMicrometerSvgHtml(s, t, true);
        revealSvgHtml = renderMicrometerSvgHtml(s, t, false);
        const altHalf = s % 1 === 0 ? s + 0.5 : s - 0.5;
        distractors = [
          `${(altHalf + t * 0.01).toFixed(2)} mm`,
          `${(val + 0.05).toFixed(2)} mm`,
          `${Math.max(0.01, val - 0.02).toFixed(2)} mm`,
          `${(s + t * 0.02).toFixed(2)} mm`
        ];
      }

      const optsSet = new Set([answerStr]);
      distractors.forEach((d) => { if (optsSet.size < 4) optsSet.add(d); });
      const opts = shuffle(Array.from(optsSet));
      return { svgHtml, revealSvgHtml, answerStr, explain, opts };
    }

    let round = buildRound();

    function renderChallengeBody() {
      document.getElementById("photoModalTitle").textContent = "Interactive Scale Reading Challenge";
      const body = document.getElementById("photoModalBody");
      body.innerHTML = `
        <div class="reading-challenge-box">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <div class="segmented-group" role="group" aria-label="Tool Select">
              <button type="button" class="seg-btn ${tool === "vernier" ? "active" : ""}" data-rc-tool="vernier">Vernier (0.02)</button>
              <button type="button" class="seg-btn ${tool === "micrometer" ? "active" : ""}" data-rc-tool="micrometer">Micrometer (0.01)</button>
              <button type="button" class="seg-btn ${tool === "depth" ? "active" : ""}" data-rc-tool="depth">Depth (Reverse)</button>
              <button type="button" class="seg-btn ${tool === "bevel" ? "active" : ""}" data-rc-tool="bevel">Bevel (5')</button>
            </div>
            <span class="badge badge-blue" id="rcScoreBadge">स्कोर: ${score} / ${attempts}</span>
          </div>
          <div id="rcSvgWrap" style="background:#ffffff;color-scheme:only light;border:1px solid var(--border);border-radius:10px;padding:10px;margin-bottom:12px;overflow-x:auto;">
            ${round.svgHtml}
          </div>
          <div style="font-weight:700;font-size:0.94rem;margin-bottom:8px;">ऊपर दिए गए स्केल की सही रीडिंग चुनें:</div>
          <div class="grid-2" id="rcOptsGrid">
            ${round.opts.map((o, idx) => `<button type="button" class="quiz-option" data-rc-opt="${escapeHtml(o)}"><strong>(${String.fromCharCode(65 + idx)})</strong> <span>${escapeHtml(o)}</span></button>`).join("")}
          </div>
          <div id="rcFeedback" style="margin-top:10px;"></div>
          <div style="display:flex;justify-content:flex-end;margin-top:10px;">
            <button type="button" class="btn btn-primary btn-sm" id="rcNextBtn">🎲 अगला स्केल प्रश्न</button>
          </div>
        </div>
      `;

      body.querySelectorAll("[data-rc-tool]").forEach((b) => {
        b.addEventListener("click", () => {
          const nextTool = b.getAttribute("data-rc-tool");
          if (nextTool === tool) return;
          tool = nextTool;
          round = buildRound();
          renderChallengeBody();
          body.querySelector(`[data-rc-tool="${tool}"]`)?.focus();
        });
      });

      let answered = false;
      body.querySelectorAll("[data-rc-opt]").forEach((b) => {
        b.addEventListener("click", () => {
          if (answered) return;
          answered = true;
          attempts++;
          const picked = b.getAttribute("data-rc-opt");
          const isRight = picked === round.answerStr;
          if (isRight) score++;
          recordStudyActivity("question", 1);

          const svgWrap = document.getElementById("rcSvgWrap");
          if (svgWrap && round.revealSvgHtml) {
            svgWrap.innerHTML = round.revealSvgHtml;
          }

          body.querySelectorAll("[data-rc-opt]").forEach((ob) => {
            const v = ob.getAttribute("data-rc-opt");
            ob.disabled = true;
            ob.setAttribute("aria-disabled", "true");
            if (ob === b) ob.setAttribute("aria-pressed", "true");
            if (v === round.answerStr) ob.classList.add("correct");
            else if (ob === b && !isRight) ob.classList.add("wrong");
          });
          const sb = document.getElementById("rcScoreBadge");
          if (sb) sb.textContent = `स्कोर: ${score} / ${attempts}`;
          const fb = document.getElementById("rcFeedback");
          if (fb) {
            fb.innerHTML = `<div class="callout ${isRight ? "tip" : "exam"}" style="margin:0;"><strong>${isRight ? "✅ बिल्कुल सही!" : `❌ गलत! सही उत्तर: ${escapeHtml(round.answerStr)}`}</strong><br/>${escapeHtml(round.explain)}</div>`;
          }
          document.getElementById("rcNextBtn")?.focus();
        });
      });

      document.getElementById("rcNextBtn")?.addEventListener("click", () => {
        round = buildRound();
        renderChallengeBody();
        document.getElementById("rcNextBtn")?.focus();
      });
    }

    renderChallengeBody();
    showPhotoModalDialog();
  }

  function computeSlipGaugeStack(targetH) {
    const target = Math.round(Number(targetH) * 1000) / 1000;
    if (!Number.isFinite(target) || target <= 0) return { pieces: [], residual: target };
    const pieces = [];
    let rem = Math.round(target * 1000); // thousandths of mm (microns)

    // Standard M112 Metric Set: 1.005, 1.01..1.49, 0.5..24.5 (step 0.5), 25, 50, 75, 100
    const thousandths = rem % 10;
    if (thousandths === 5 && rem >= 1005) {
      pieces.push(1.005);
      rem -= 1005;
    }
    const hundredths = rem % 100;
    if (hundredths > 0 && rem >= 1000 + hundredths) {
      const p = (1000 + hundredths) / 1000;
      pieces.push(p);
      rem -= 1000 + hundredths;
    }
    // Check 1.00..1.49 tenths/hundredths if rem ends in non-500 tenths
    const tenthsPart = rem % 500;
    if (tenthsPart > 0) {
      if (rem >= 1000 + tenthsPart) {
        pieces.push((1000 + tenthsPart) / 1000);
        rem -= 1000 + tenthsPart;
      } else {
        const tens = [1.4, 1.3, 1.2, 1.1, 1.0];
        for (const tVal of tens) {
          const tMic = Math.round(tVal * 1000);
          if (rem >= tMic && (rem - tMic) % 500 === 0) {
            pieces.push(tVal);
            rem -= tMic;
            break;
          }
        }
      }
    }
    // Large blocks: 100, 75, 50, 25
    for (const blk of [100, 75, 50, 25]) {
      const bMic = blk * 1000;
      if (rem >= bMic && (rem - bMic >= 500 || rem === bMic)) {
        pieces.push(blk);
        rem -= bMic;
      }
    }
    // 0.5..24.5 mm blocks (prefer single piece if <= 24.5 mm)
    for (let v = 24500; v >= 500; v -= 500) {
      if (rem >= v) {
        pieces.push(v / 1000);
        rem -= v;
      }
    }
    return { pieces, residual: rem / 1000 };
  }

  function renderDepthMicrometerSvgHtml(depthMm, rodBase, hideLegend) {
    const clean = Math.max(0, Math.min(25, Number(depthMm) || 0));
    const s = Math.floor(clean * 2) / 2;
    const t = Math.round((clean - s) * 100) % 50;
    const scaleTopY = 46;
    const pxPerMm = 3.2;
    const thimbleBottomY = scaleTopY + clean * pxPerMm;
    const thimbleTopY = thimbleBottomY - 38;
    const sleeveBottomY = 136;
    const rodExtendPx = clean * 1.4;

    let ticks = "";
    // Reverse scale: 0 at top -> 25 at bottom; thimble covers from top down!
    for (let i = 0; i <= 25; i++) {
      const ty = scaleTopY + i * pxPerMm;
      if (ty < thimbleBottomY - 0.01) continue; // hidden by thimble!
      if (ty > sleeveBottomY - 4) break;
      const isFive = i % 5 === 0;
      ticks += `<line x1="156" y1="${ty.toFixed(1)}" x2="${isFive ? 180 : 169}" y2="${ty.toFixed(1)}" stroke="#0f172a" stroke-width="${isFive ? 2.1 : 1.25}"/>`;
      if (isFive) {
        ticks += `<text x="184" y="${(ty + 3).toFixed(1)}" font-size="9" font-weight="800" fill="#0f172a">${i}</text>`;
      }
      const halfTy = ty + pxPerMm * 0.5;
      if (i < 25 && halfTy >= thimbleBottomY - 0.01 && halfTy <= sleeveBottomY - 4) {
        ticks += `<line x1="147" y1="${halfTy.toFixed(1)}" x2="156" y2="${halfTy.toFixed(1)}" stroke="#0f172a" stroke-width="1.3"/>`;
      }
    }

    // Thimble: 5-step marks long & bold; others uniform short (no spoiler lengthening!)
    let thTicks = "";
    for (let off = -4; off <= 4; off++) {
      const div = (t + off + 50) % 50;
      const x = 156 - off * 7.4;
      const isC = !hideLegend && off === 0;
      const isFive = div % 5 === 0;
      const col = isC ? "#dc2626" : "#0f172a";
      thTicks += `<line x1="${x.toFixed(1)}" y1="${(thimbleBottomY - 1.5).toFixed(1)}" x2="${x.toFixed(1)}" y2="${(thimbleBottomY - (isFive ? 18 : 11)).toFixed(1)}" stroke="${col}" stroke-width="${isC || isFive ? 2.0 : 1.15}"/>`;
      if (isC || isFive) {
        thTicks += `<text x="${x.toFixed(1)}" y="${(thimbleBottomY - 22).toFixed(1)}" text-anchor="middle" font-size="8.5" font-weight="800" fill="${col}">${div}</text>`;
      }
    }

    // 4x Zoom Loupe of Thimble Edge & Covered Scale (right side box: x=302..488, y=88..194)
    const zPxPerMm = 13;
    const zDatumY = 136;
    let zTicks = "";
    for (let i = 0; i <= 25; i++) {
      const zy = zDatumY + (i - clean) * zPxPerMm;
      if (zy >= zDatumY - 0.01 && zy <= 188) {
        const isFive = i % 5 === 0;
        zTicks += `<line x1="395" y1="${zy.toFixed(1)}" x2="${isFive ? 430 : 414}" y2="${zy.toFixed(1)}" stroke="#0f172a" stroke-width="${isFive ? 2.2 : 1.45}"/>`;
        zTicks += `<text x="${isFive ? 435 : 419}" y="${(zy + 3.5).toFixed(1)}" font-size="${isFive ? 9.5 : 8.5}" font-weight="${isFive ? "800" : "700"}" fill="#0f172a">${i}</text>`;
      }
      const halfZy = zDatumY + (i + 0.5 - clean) * zPxPerMm;
      if (i < 25 && halfZy >= zDatumY - 0.01 && halfZy <= 188) {
        zTicks += `<line x1="378" y1="${halfZy.toFixed(1)}" x2="395" y2="${halfZy.toFixed(1)}" stroke="#0f172a" stroke-width="1.5"/>`;
      }
    }
    let zThTicks = "";
    for (let off = -3; off <= 3; off++) {
      const div = (t + off + 50) % 50;
      const zx = 395 - off * 11;
      const isC = !hideLegend && off === 0;
      const isFive = div % 5 === 0;
      const col = isC ? "#dc2626" : "#0f172a";
      zThTicks += `<line x1="${zx.toFixed(1)}" y1="${zDatumY}" x2="${zx.toFixed(1)}" y2="${zDatumY - (isFive ? 18 : 11)}" stroke="${col}" stroke-width="${isC || isFive ? 2.1 : 1.25}"/>`;
      if (isC || isFive) {
        zThTicks += `<text x="${zx.toFixed(1)}" y="${zDatumY - 20}" text-anchor="middle" font-size="8.5" font-weight="800" fill="${col}">${div}</text>`;
      }
    }

    return `
      <svg viewBox="0 0 500 202" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto;display:block;margin:0 auto;color-scheme:only light;">
        <rect x="0" y="0" width="500" height="202" rx="6" fill="#ffffff"/>
        <!-- Workpiece surface & blind slot -->
        <path d="M18,146 L125,146 L125,186 L195,186 L195,146 L288,146 L288,194 L18,194 Z" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
        <!-- Hardened Base (Stock) -->
        <rect x="72" y="134" width="168" height="12" rx="2" fill="#475569" stroke="#0f172a" stroke-width="1.6"/>
        <text x="84" y="143" font-size="8" font-weight="700" fill="#ffffff">Stock Base</text>
        <!-- Sleeve -->
        <rect x="132" y="42" width="66" height="92" fill="#f1f5f9" stroke="#334155" stroke-width="1.5"/>
        <line x1="156" y1="42" x2="156" y2="134" stroke="#0f172a" stroke-width="1.6"/>
        ${ticks}
        <!-- Protruding Measuring Rod -->
        <rect x="154" y="146" width="5" height="${Math.max(2, rodExtendPx).toFixed(1)}" fill="#1d4ed8"/>
        <!-- Thimble (slides downward as depth increases, covering 0->25!) -->
        <rect x="120" y="${thimbleTopY.toFixed(1)}" width="74" height="38" rx="3" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.6"/>
        ${thTicks}
        <rect x="142" y="${(thimbleTopY - 10).toFixed(1)}" width="30" height="10" rx="2" fill="#64748b" stroke="#1e293b" stroke-width="1.4"/>
        <!-- Explanation labels -->
        <text x="302" y="24" font-size="10" font-weight="800" fill="#dc2626">Reverse Scale (0→25)</text>
        <text x="302" y="40" font-size="8.8" fill="#334155">${hideLegend ? "Thimble ने कितना ढँका?" : `0 से ${s.toFixed(1)} mm ढँका है`}</text>
        <text x="302" y="56" font-size="9" font-weight="700" fill="#1e293b">Extension Rod: ${rodBase}–${rodBase + 25} mm</text>
        <text x="302" y="74" font-size="10.5" font-weight="800" fill="#15803d">${hideLegend ? "गहराई = ? mm" : `कुल गहराई: ${(rodBase + clean).toFixed(2)} mm`}</text>
        <!-- 4x Zoom Loupe -->
        <rect x="302" y="88" width="186" height="106" rx="8" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.4"/>
        <text x="310" y="101" font-size="8" font-weight="800" fill="#1d4ed8">🔍 4× Zoom (Thimble Edge)</text>
        <rect x="330" y="107" width="130" height="${zDatumY - 107}" fill="#e2e8f0" stroke="#334155" stroke-width="1.2"/>
        <rect x="352" y="${zDatumY}" width="96" height="53" fill="#f1f5f9" stroke="#334155" stroke-width="1.2"/>
        <line x1="395" y1="${zDatumY}" x2="395" y2="188" stroke="#0f172a" stroke-width="1.6"/>
        <line x1="326" y1="${zDatumY}" x2="462" y2="${zDatumY}" stroke="#1e293b" stroke-width="1.6"/>
        ${zTicks}
        ${zThTicks}
      </svg>
    `;
  }

  function renderSineBarSvgHtml(angleDeg, lengthMm, heightMm) {
    const thetaRad = (Math.min(50, Math.max(0.5, angleDeg)) * Math.PI) / 180;
    const drawLen = 220;
    const rLeftX = 85;
    const rBaseY = 148;
    const rRightX = rLeftX + drawLen * Math.cos(thetaRad);
    const rRightY = rBaseY - drawLen * Math.sin(thetaRad);
    const slipH = Math.max(4, rBaseY + 14 - (rRightY + 14));
    const warnCol = angleDeg > 45 ? "#dc2626" : "#15803d";

    return `
      <svg viewBox="0 0 460 185" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto;display:block;margin:0 auto;">
        <rect x="24" y="162" width="380" height="16" rx="3" fill="#64748b" stroke="#0f172a" stroke-width="1.5"/>
        <text x="150" y="173" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">Surface Plate</text>
        <!-- Slip Gauge Stack -->
        <rect x="${(rRightX - 20).toFixed(1)}" y="${(rRightY + 14).toFixed(1)}" width="40" height="${slipH.toFixed(1)}" fill="#fde68a" stroke="#b45309" stroke-width="1.6"/>
        <text x="${(rRightX + 28).toFixed(1)}" y="${(rRightY + 14 + slipH / 2 + 3).toFixed(1)}" font-size="9.5" font-weight="700" fill="#92400e">H = ${heightMm.toFixed(2)} mm</text>
        <!-- Rollers -->
        <circle cx="${rLeftX}" cy="${rBaseY}" r="14" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
        <circle cx="${rRightX.toFixed(1)}" cy="${rRightY.toFixed(1)}" r="14" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
        <!-- Sine Bar Body -->
        <g transform="translate(${rLeftX},${rBaseY}) rotate(${(-angleDeg).toFixed(2)})">
          <rect x="-12" y="-30" width="244" height="18" rx="3" fill="#94a3b8" stroke="#0f172a" stroke-width="1.8"/>
          <circle cx="55" cy="-21" r="4" fill="#ffffff" stroke="#334155" stroke-width="1.2"/>
          <circle cx="110" cy="-21" r="4" fill="#ffffff" stroke="#334155" stroke-width="1.2"/>
          <circle cx="165" cy="-21" r="4" fill="#ffffff" stroke="#334155" stroke-width="1.2"/>
          <text x="110" y="-35" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">L = ${lengthMm} mm</text>
        </g>
        <text x="390" y="30" text-anchor="middle" font-size="11" font-weight="800" fill="${warnCol}">θ = ${angleDeg.toFixed(2)}°</text>
        ${angleDeg > 45 ? `<text x="390" y="45" text-anchor="middle" font-size="8.5" font-weight="700" fill="#dc2626">⚠️ &gt;45° अशुद्ध!</text>` : ""}
      </svg>
    `;
  }

  function renderDtiSvgHtml(valMm, modeType) {
    // 1 full revolution = 1.00 mm (100 divisions of 0.01 mm)
    const revDeg = (valMm * 360) % 360;
    const rad = ((revDeg - 90) * Math.PI) / 180;
    const px = 110 + 52 * Math.cos(rad);
    const py = 90 + 52 * Math.sin(rad);
    const revCount = Math.trunc(valMm);
    const smallDeg = (valMm * 36) - 90;
    const sRad = (smallDeg * Math.PI) / 180;
    const sx = 110 + 13 * Math.cos(sRad);
    const sy = 116 + 13 * Math.sin(sRad);

    let dialTicks = "";
    for (let i = 0; i < 100; i += 2) {
      const a = ((i * 3.6 - 90) * Math.PI) / 180;
      const isTen = i % 10 === 0;
      const r1 = 62;
      const r2 = isTen ? 51 : 57;
      dialTicks += `<line x1="${(110 + r1 * Math.cos(a)).toFixed(1)}" y1="${(90 + r1 * Math.sin(a)).toFixed(1)}" x2="${(110 + r2 * Math.cos(a)).toFixed(1)}" y2="${(90 + r2 * Math.sin(a)).toFixed(1)}" stroke="#0f172a" stroke-width="${isTen ? 1.6 : 0.9}"/>`;
      if (isTen) {
        dialTicks += `<text x="${(110 + 42 * Math.cos(a)).toFixed(1)}" y="${(93 + 42 * Math.sin(a)).toFixed(1)}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e293b">${i}</text>`;
      }
    }

    return `
      <svg viewBox="0 0 360 185" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto;display:block;margin:0 auto;">
        <circle cx="110" cy="90" r="68" fill="#ffffff" stroke="#334155" stroke-width="3"/>
        <circle cx="110" cy="90" r="64" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
        ${dialTicks}
        <!-- Small Revolution Counter -->
        <circle cx="110" cy="116" r="16" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
        <line x1="110" y1="116" x2="${sx.toFixed(1)}" y2="${sy.toFixed(1)}" stroke="#1d4ed8" stroke-width="2"/>
        <!-- Main Pointer -->
        <line x1="110" y1="90" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="#dc2626" stroke-width="2.4"/>
        <circle cx="110" cy="90" r="4" fill="#0f172a"/>
        <!-- Plunger / Stylus indicator -->
        <rect x="105" y="158" width="10" height="18" fill="#64748b" stroke="#0f172a" stroke-width="1.3"/>
        <text x="260" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">${modeType === "lever" ? "Lever Type DTI" : "Plunger Type DTI"}</text>
        <text x="260" y="72" text-anchor="middle" font-size="9.5" fill="#475569">${modeType === "lever" ? "(Lever & Scroll)" : "(Rack & Pinion)"}</text>
        <text x="260" y="102" text-anchor="middle" font-size="15" font-weight="800" fill="#dc2626">${valMm >= 0 ? "+" : ""}${valMm.toFixed(2)} mm</text>
        <text x="260" y="122" text-anchor="middle" font-size="9.5" fill="#334155">पूर्ण चक्कर: ${Math.abs(revCount)} • भाग: ${Math.abs(Math.round((valMm * 100) % 100))}</text>
        <text x="260" y="140" text-anchor="middle" font-size="8.5" fill="#475569">बॉडी धातु: Invar Steel</text>
      </svg>
    `;
  }

  function renderLimitsFitsSvgHtml(basic, hMin, hMax, sMin, sMax, fitType) {
    const allVals = [basic, hMin, hMax, sMin, sMax];
    const lo = Math.min(...allVals) - 0.01;
    const hi = Math.max(...allVals) + 0.01;
    const span = Math.max(0.02, hi - lo);
    const mapY = (v) => 145 - ((v - lo) / span) * 105;
    const zeroY = mapY(basic);
    const hTopY = mapY(hMax);
    const hBotY = mapY(hMin);
    const sTopY = mapY(sMax);
    const sBotY = mapY(sMin);
    const fitColor = fitType === "Clearance" ? "#15803d" : fitType === "Interference" ? "#dc2626" : "#b45309";

    return `
      <svg viewBox="0 0 380 170" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto;display:block;margin:0 auto;">
        <line x1="36" y1="${zeroY.toFixed(1)}" x2="345" y2="${zeroY.toFixed(1)}" stroke="#0f172a" stroke-width="1.5" stroke-dasharray="4,3"/>
        <text x="348" y="${(zeroY + 3).toFixed(1)}" font-size="8.5" font-weight="700" fill="#0f172a">Basic ${basic}</text>
        <!-- Hole Zone -->
        <rect x="80" y="${hTopY.toFixed(1)}" width="85" height="${Math.max(4, hBotY - hTopY).toFixed(1)}" fill="rgba(29,78,216,0.22)" stroke="#1d4ed8" stroke-width="1.8"/>
        <text x="122" y="${(hTopY - 5).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">HOLE (${hMin.toFixed(3)}–${hMax.toFixed(3)})</text>
        <!-- Shaft Zone -->
        <rect x="200" y="${sTopY.toFixed(1)}" width="85" height="${Math.max(4, sBotY - sTopY).toFixed(1)}" fill="rgba(220,38,38,0.2)" stroke="#dc2626" stroke-width="1.8"/>
        <text x="242" y="${(sBotY + 13).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">SHAFT (${sMin.toFixed(3)}–${sMax.toFixed(3)})</text>
        <text x="190" y="20" text-anchor="middle" font-size="11.5" font-weight="800" fill="${fitColor}">${fitType} Fit</text>
      </svg>
    `;
  }

  const TOOL_CATALOG = [
    { id: "micrometer", cat: "measuring", ch: "tt_5_micrometer", sub: "5.3", title: "Outside Micrometer (0.01 mm)", desc: "Spindle, Sleeve, Thimble घुमाव व 47–49 Trap प्रैक्टिस", badge: "Year 1 • TT Ch.5" },
    { id: "vernier", cat: "measuring", ch: "tt_4_calipers", sub: "4.2", title: "Vernier Caliper (0.02 mm)", desc: "10× Zoom Loupe व Zero Error सुधार सहित", badge: "Year 1 • TT Ch.4" },
    { id: "bevel", cat: "measuring", ch: "tt_6_marking", sub: "6.5", title: "Vernier Bevel Protractor (5')", desc: "Acute व Obtuse (180°−R) कोण सिम्युलेटर", badge: "Year 1 • TT Ch.6" },
    { id: "depth-micrometer", cat: "measuring", ch: "tt_5_micrometer", sub: "5.5", title: "Depth Micrometer (Reverse Scale)", desc: "उल्टा स्केल (0→25) व Extension Rods (0–150 mm)", badge: "Year 1 • TT Ch.5" },
    { id: "sine-bar", cat: "measuring", ch: "tt_6_marking", sub: "6.6", y2Ch: "tt2_2_precision_surface", y2Sub: "2.2.1", title: "Sine Bar + Slip Gauge Builder", desc: "sin θ = H/L व M112 Slip Gauge ब्लॉक जोड़ें", badge: "Y1/Y2 • TT Ch.6/2.2" },
    { id: "dti", cat: "measuring", ch: "tt_6_marking", sub: "6.6", y2Ch: "tt2_2_precision_surface", y2Sub: "2.2.1", title: "Dial Test Indicator (DTI 0.01 mm)", desc: "Plunger/Lever डायल सुई व Runout (TIR) जाँच", badge: "Y1/Y2 • TT Ch.6/2.2" },
    { id: "tap-drill", cat: "calc", ch: "tt_11_drilling_threads", sub: "11.3", title: "Tap Drill, Die & Reamer Calculator", desc: "Metric (D−P), BSW (D−1/TPI), Die Blank (D−0.1P)", badge: "Year 1 • TT Ch.11" },
    { id: "turning-taper", cat: "calc", ch: "tt_13_lathe_maint", sub: "13.2", title: "Lathe RPM, Taper & Change Gear", desc: "V=πDN/1000, Tailstock Setover व DR/DN गियर", badge: "Year 1 • TT Ch.13" },
    { id: "limits-fits", cat: "calc", ch: "tt_12_fits_grinding", sub: "12.3", title: "Limits, Fits & Tolerance Visualizer", desc: "H7/g6, H7/p6, Clearance/Interference ज़ोन चार्ट", badge: "Year 1 • TT Ch.12" },
    { id: "grinding-wheel", cat: "decoder", ch: "tt_12_fits_grinding", sub: "12.1", title: "Grinding Wheel BIS Code Decoder", desc: "IS: 551 7-अंकीय कोड (51 A 46 L 5 V 23) डिकोडर", badge: "Year 1 • TT Ch.12" },
    { id: "gear-belt", cat: "decoder", ch: "tt2_4_power_hydraulics", sub: "2.4.2", title: "Gear Module & Pulley RPM (Year 2)", desc: "m = PCD/T, OD, Centre Distance व N₁D₁ = N₂D₂", badge: "Year 2 • TT2 Ch.4" }
  ];

  function mountToolWidget(mount, toolId) {
    if (!mount) return;
    const q = (sel) => mount.querySelector(sel);

    if (toolId === "vernier") {
      mount.innerHTML = `
        <div class="sim-box">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <strong>🧮 Interactive Vernier Caliper Practice (LC = 0.02 mm)</strong>
            <button type="button" class="btn btn-sm" data-v-rand>🎲 Random Practice</button>
          </div>
          <div class="sim-svg-stage" data-v-svg></div>
          <div class="sim-controls">
            <label>Main Scale Reading (MSR mm):
              <input type="range" data-v-msr min="0" max="60" value="24" />
              <span data-v-msr-val>24 mm</span>
            </label>
            <label>Vernier Scale Division (VSD 0–49):
              <input type="range" data-v-vsr min="0" max="49" value="15" />
              <span data-v-vsr-val>15</span>
            </label>
            <label>Zero Error (mm):
              <select data-v-zero class="status-select">
                <option value="0">No Zero Error (0.00)</option>
                <option value="0.04">+0.04 mm (Positive)</option>
                <option value="-0.04">-0.04 mm (Negative)</option>
              </select>
            </label>
          </div>
          <div class="sim-output" data-v-out></div>
        </div>
      `;
      const msrEl = q("[data-v-msr]"), vsrEl = q("[data-v-vsr]"), zeEl = q("[data-v-zero]"), svgWrap = q("[data-v-svg]");
      const updateV = () => {
        const m = Number(msrEl.value), v = Number(vsrEl.value), z = Number(zeEl.value);
        q("[data-v-msr-val]").textContent = `${m} mm`;
        q("[data-v-vsr-val]").textContent = `${v}`;
        const observed = m + v * 0.02;
        const corrected = observed - z;
        const zeroTxt = z === 0 ? "" : ` | Zero Error (${z > 0 ? "+" : ""}${z.toFixed(2)}) सुधार के बाद: <strong>${corrected.toFixed(2)} mm</strong>`;
        q("[data-v-out]").innerHTML = `Observed = ${m} + (${v} × 0.02) = <strong>${observed.toFixed(2)} mm</strong>${zeroTxt}`;
        svgWrap.innerHTML = renderVernierSvgHtml(m, v, false);
      };
      msrEl.addEventListener("input", updateV);
      vsrEl.addEventListener("input", updateV);
      zeEl.addEventListener("change", updateV);
      q("[data-v-rand]").addEventListener("click", () => {
        msrEl.value = String(Math.floor(Math.random() * 55));
        vsrEl.value = String(Math.floor(Math.random() * 50));
        zeEl.value = ["0", "0", "0.04", "-0.04"][Math.floor(Math.random() * 4)];
        updateV();
      });
      updateV();
      return;
    }

    if (toolId === "micrometer") {
      mount.innerHTML = `
        <div class="sim-box">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <strong>🧮 Interactive Outside Micrometer (0–25 mm, LC = 0.01 mm)</strong>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn btn-sm" data-m-preset="10.00">10.00 mm</button>
              <button type="button" class="btn btn-sm" data-m-preset="10.49">10.49 mm (Trap)</button>
              <button type="button" class="btn btn-sm" data-m-rand>🎲 Random</button>
            </div>
          </div>
          <div class="sim-svg-stage" data-m-svg></div>
          <div class="sim-controls">
            <label>सीधी रीडिंग (Fine 0.00–24.99 mm):
              <input type="range" data-m-total min="0" max="24.99" step="0.01" value="12.66" />
              <span data-m-total-val>12.66 mm</span>
            </label>
            <label>Sleeve Reading (mm):
              <input type="range" data-m-sleeve min="0" max="24.5" step="0.5" value="12.5" />
              <span data-m-sleeve-val>12.5 mm</span>
            </label>
            <label>Thimble घुमाएँ (0–49):
              <input type="range" data-m-thimble min="0" max="49" step="1" value="16" />
              <span data-m-thimble-val>16</span>
            </label>
            <label>Zero Error (mm):
              <select data-m-zero class="status-select">
                <option value="0">No Zero Error (0.00)</option>
                <option value="0.02">+0.02 mm (Positive)</option>
                <option value="-0.02">-0.02 mm (Negative)</option>
              </select>
            </label>
          </div>
          <div class="sim-stepper-row" style="margin-bottom:8px;">
            <span style="font-size:0.8rem;font-weight:700;color:var(--text-muted);">Thimble Turn:</span>
            <button type="button" class="btn btn-sm" data-m-step="-50">−0.50</button>
            <button type="button" class="btn btn-sm" data-m-step="-5">−0.05</button>
            <button type="button" class="btn btn-sm" data-m-step="-1">−0.01</button>
            <button type="button" class="btn btn-sm btn-primary" data-m-step="1">+0.01</button>
            <button type="button" class="btn btn-sm" data-m-step="5">+0.05</button>
            <button type="button" class="btn btn-sm" data-m-step="50">+0.50</button>
          </div>
          <div class="sim-output" data-m-out></div>
        </div>
      `;
      const totEl = q("[data-m-total]"), slEl = q("[data-m-sleeve]"), thEl = q("[data-m-thimble]"), zeEl = q("[data-m-zero]"), svgWrap = q("[data-m-svg]");
      let curHundredths = 1266;
      const renderFromHundredths = (hVal) => {
        curHundredths = Math.max(0, Math.min(2499, Math.round(hVal)));
        const s = Math.floor(curHundredths / 50) * 0.5;
        const t = curHundredths % 50;
        const z = Number(zeEl.value);
        const observed = curHundredths / 100;
        const corrected = observed - z;
        totEl.value = observed.toFixed(2);
        slEl.value = s.toFixed(1);
        thEl.value = String(t);
        q("[data-m-total-val]").textContent = `${observed.toFixed(2)} mm`;
        q("[data-m-sleeve-val]").textContent = `${s.toFixed(1)} mm`;
        q("[data-m-thimble-val]").textContent = `${t}`;
        const zeroTxt = z === 0 ? "" : ` | Zero Error (${z > 0 ? "+" : ""}${z.toFixed(2)}) सुधार: <strong>${corrected.toFixed(2)} mm</strong>`;
        q("[data-m-out]").innerHTML = `Observed = ${s.toFixed(2)} + (${t} × 0.01) = <strong>${observed.toFixed(2)} mm</strong>${zeroTxt}`;
        svgWrap.innerHTML = renderMicrometerSvgHtml(s, t, false);
      };
      totEl.addEventListener("input", () => renderFromHundredths(Math.round(Number(totEl.value) * 100)));
      slEl.addEventListener("input", () => renderFromHundredths(Math.round(Number(slEl.value) * 100) + Number(thEl.value)));
      thEl.addEventListener("input", () => renderFromHundredths(Math.round(Number(slEl.value) * 100) + Number(thEl.value)));
      zeEl.addEventListener("change", () => renderFromHundredths(curHundredths));
      mount.querySelectorAll("[data-m-step]").forEach((btn) => {
        btn.addEventListener("click", () => renderFromHundredths(curHundredths + Number(btn.getAttribute("data-m-step"))));
      });
      mount.querySelectorAll("[data-m-preset]").forEach((btn) => {
        btn.addEventListener("click", () => renderFromHundredths(Math.round(Number(btn.getAttribute("data-m-preset")) * 100)));
      });
      q("[data-m-rand]").addEventListener("click", () => {
        zeEl.value = ["0", "0", "0.02", "-0.02"][Math.floor(Math.random() * 4)];
        renderFromHundredths(Math.floor(Math.random() * 2500));
      });
      renderFromHundredths(1266);
      return;
    }

    if (toolId === "bevel") {
      mount.innerHTML = `
        <div class="sim-box">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <strong>📐 Interactive Vernier Bevel Protractor Practice (LC = 5')</strong>
            <button type="button" class="btn btn-sm" data-b-rand>🎲 Random Angle</button>
          </div>
          <div class="sim-svg-stage" data-b-svg></div>
          <div class="sim-controls">
            <label>Main Scale Degree (0°–89°):
              <input type="range" data-b-deg min="0" max="89" step="1" value="41" />
              <span data-b-deg-val>41°</span>
            </label>
            <label>Vernier Coinciding Line (0–11 × 5'):
              <input type="range" data-b-min min="0" max="11" step="1" value="10" />
              <span data-b-min-val>10 (50')</span>
            </label>
            <label>Angle Mode:
              <select data-b-mode class="status-select">
                <option value="acute">Acute Angle (&lt; 90°)</option>
                <option value="obtuse">Obtuse Angle (180° − Reading)</option>
              </select>
            </label>
          </div>
          <div class="sim-output" data-b-out></div>
        </div>
      `;
      const degEl = q("[data-b-deg]"), minEl = q("[data-b-min]"), modeEl = q("[data-b-mode]"), svgWrap = q("[data-b-svg]");
      const updateB = () => {
        const d = Number(degEl.value), mIdx = Number(minEl.value), mins = mIdx * 5, mode = modeEl.value;
        q("[data-b-deg-val]").textContent = `${d}°`;
        q("[data-b-min-val]").textContent = `${mIdx} (${mins}')`;
        if (mode === "acute") {
          q("[data-b-out]").innerHTML = `Acute Reading = ${d}° + (${mIdx} × 5') = <strong>${d}° ${mins}'</strong>`;
        } else {
          const totalMin = 180 * 60 - (d * 60 + mins);
          q("[data-b-out]").innerHTML = `Scale = ${d}° ${mins}' &nbsp;|&nbsp; Obtuse Angle = 180° − ${d}° ${mins}' = <strong>${Math.floor(totalMin / 60)}° ${totalMin % 60}'</strong>`;
        }
        svgWrap.innerHTML = renderBevelSvgHtml(d, mIdx, false);
      };
      degEl.addEventListener("input", updateB);
      minEl.addEventListener("input", updateB);
      modeEl.addEventListener("change", updateB);
      q("[data-b-rand]").addEventListener("click", () => {
        degEl.value = String(Math.floor(Math.random() * 90));
        minEl.value = String(Math.floor(Math.random() * 12));
        modeEl.value = Math.random() < 0.35 ? "obtuse" : "acute";
        updateB();
      });
      updateB();
      return;
    }

    if (toolId === "depth-micrometer") {
      mount.innerHTML = `
        <div class="sim-box">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <strong>📏 Interactive Depth Micrometer (Reverse Scale 0→25 mm + Extension Rods)</strong>
            <button type="button" class="btn btn-sm" data-dm-rand>🎲 Random</button>
          </div>
          <div class="sim-svg-stage" data-dm-svg></div>
          <div class="sim-controls">
            <label>Extension Rod चुनें:
              <select data-dm-rod class="status-select">
                <option value="0">0 – 25 mm (Base 0)</option>
                <option value="25">25 – 50 mm (Base +25)</option>
                <option value="50">50 – 75 mm (Base +50)</option>
                <option value="75">75 – 100 mm (Base +75)</option>
              </select>
            </label>
            <label>Thimble द्वारा ढँकी गहराई (0–24.99 mm):
              <input type="range" data-dm-val min="0" max="24.99" step="0.01" value="8.53" />
              <span data-dm-val-txt>8.53 mm</span>
            </label>
          </div>
          <div class="sim-output" data-dm-out></div>
        </div>
      `;
      const rodEl = q("[data-dm-rod]"), valEl = q("[data-dm-val]"), svgWrap = q("[data-dm-svg]");
      const updateDM = () => {
        const rodBase = Number(rodEl.value) || 0;
        const d = Number(valEl.value) || 0;
        const s = Math.floor(d * 2) / 2;
        const t = Math.round((d - s) * 100);
        q("[data-dm-val-txt]").textContent = `${d.toFixed(2)} mm`;
        q("[data-dm-out]").innerHTML = `गहराई = Rod Base (${rodBase}.00) + Sleeve ढँका (${s.toFixed(2)}) + Thimble (${t} × 0.01) = <strong>${(rodBase + d).toFixed(2)} mm</strong>`;
        svgWrap.innerHTML = renderDepthMicrometerSvgHtml(d, rodBase);
      };
      rodEl.addEventListener("change", updateDM);
      valEl.addEventListener("input", updateDM);
      q("[data-dm-rand]").addEventListener("click", () => {
        rodEl.value = ["0", "25", "50", "75"][Math.floor(Math.random() * 4)];
        valEl.value = (Math.floor(Math.random() * 2499) / 100).toFixed(2);
        updateDM();
      });
      updateDM();
      return;
    }

    if (toolId === "sine-bar") {
      mount.innerHTML = `
        <div class="sim-box">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <strong>📐 Sine Bar &amp; M112 Slip Gauge Stack Builder (sin θ = H / L)</strong>
            <button type="button" class="btn btn-sm" data-sb-rand>🎲 Random Angle</button>
          </div>
          <div class="sim-svg-stage" data-sb-svg></div>
          <div class="sim-controls">
            <label>Sine Bar लंबाई (L):
              <select data-sb-len class="status-select">
                <option value="100">100 mm</option>
                <option value="200" selected>200 mm</option>
                <option value="250">250 mm</option>
              </select>
            </label>
            <label>कोण θ (0.5° – 50°):
              <input type="range" data-sb-deg min="0.5" max="50" step="0.5" value="15" />
              <span data-sb-deg-val>15.0°</span>
            </label>
          </div>
          <div class="sim-output" data-sb-out></div>
        </div>
      `;
      const lenEl = q("[data-sb-len]"), degEl = q("[data-sb-deg]"), svgWrap = q("[data-sb-svg]");
      const updateSB = () => {
        const L = Number(lenEl.value) || 200;
        const deg = Number(degEl.value) || 15;
        const H = L * Math.sin((deg * Math.PI) / 180);
        const hRound = Math.round(H * 200) / 200; // nearest 0.005 mm for M112 slip gauges
        const stack = computeSlipGaugeStack(hRound);
        q("[data-sb-deg-val]").textContent = `${deg.toFixed(1)}°`;
        const warnTxt = deg > 45 ? ` <span style="color:var(--danger);">⚠️ 45° से ऊपर सटीकता घटती है!</span>` : "";
        const stackHtml = stack.pieces.length ? stack.pieces.map((p) => `<code>${p}</code>`).join(" + ") : "—";
        q("[data-sb-out]").innerHTML = `H = ${L} × sin(${deg.toFixed(1)}°) = <strong>${H.toFixed(3)} mm</strong>${warnTxt}<br/><span style="font-size:0.84rem;font-weight:600;color:var(--text-muted);">M112 Slip Gauge Wringing (${hRound.toFixed(3)} mm): ${stackHtml}${stack.residual > 0.001 ? ` (शेष: ${stack.residual.toFixed(3)} mm)` : ""}</span>`;
        svgWrap.innerHTML = renderSineBarSvgHtml(deg, L, H);
      };
      lenEl.addEventListener("change", updateSB);
      degEl.addEventListener("input", updateSB);
      q("[data-sb-rand]").addEventListener("click", () => {
        degEl.value = String((Math.floor(Math.random() * 84) + 2) * 0.5);
        updateSB();
      });
      updateSB();
      return;
    }

    if (toolId === "dti") {
      mount.innerHTML = `
        <div class="sim-box">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <strong>⏱️ Dial Test Indicator (DTI — LC = 0.01 mm) &amp; Runout Simulator</strong>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn btn-sm" data-dti-zero>Zero Bezel (0.00)</button>
              <button type="button" class="btn btn-sm" data-dti-runout>🎲 Runout Check</button>
            </div>
          </div>
          <div class="sim-svg-stage" data-dti-svg></div>
          <div class="sim-controls">
            <label>DTI प्रकार (Mechanism):
              <select data-dti-type class="status-select">
                <option value="plunger">Plunger Type (Rack &amp; Pinion)</option>
                <option value="lever">Lever Type (Lever &amp; Scroll)</option>
              </select>
            </label>
            <label>विचलन / Deflection (−2.00 से +2.00 mm):
              <input type="range" data-dti-val min="-2" max="2" step="0.01" value="0.34" />
              <span data-dti-val-txt>+0.34 mm</span>
            </label>
          </div>
          <div class="sim-output" data-dti-out></div>
        </div>
      `;
      const typeEl = q("[data-dti-type]"), valEl = q("[data-dti-val]"), svgWrap = q("[data-dti-svg]");
      let zeroRef = 0;
      const updateDTI = () => {
        const raw = Number(valEl.value) || 0;
        const rel = raw - zeroRef;
        q("[data-dti-val-txt]").textContent = `${rel >= 0 ? "+" : ""}${rel.toFixed(2)} mm`;
        q("[data-dti-out]").innerHTML = `पठन = <strong>${rel >= 0 ? "+" : ""}${rel.toFixed(2)} mm</strong> | TIR (Total Indicator Reading यदि ± बराबर हो) ≈ <strong>${(Math.abs(rel) * 2).toFixed(2)} mm</strong>`;
        svgWrap.innerHTML = renderDtiSvgHtml(rel, typeEl.value);
      };
      typeEl.addEventListener("change", updateDTI);
      valEl.addEventListener("input", updateDTI);
      q("[data-dti-zero]").addEventListener("click", () => {
        zeroRef = Number(valEl.value) || 0;
        updateDTI();
      });
      q("[data-dti-runout]").addEventListener("click", () => {
        zeroRef = 0;
        const minR = -(Math.floor(Math.random() * 25) / 100);
        const maxR = (Math.floor(Math.random() * 35) + 5) / 100;
        valEl.value = maxR.toFixed(2);
        updateDTI();
        q("[data-dti-out]").innerHTML = `शाफ्ट घुमाने पर Min: <strong>${minR.toFixed(2)} mm</strong>, Max: <strong>+${maxR.toFixed(2)} mm</strong> ⇒ <strong>TIR (Runout) = ${(maxR - minR).toFixed(2)} mm</strong> | Eccentricity = ${((maxR - minR) / 2).toFixed(3)} mm`;
      });
      updateDTI();
      return;
    }

    if (toolId === "tap-drill") {
      mount.innerHTML = `
        <div class="sim-box">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <strong>🔩 Tap Drill Size (TDS), Die Blank &amp; Reamer Drill Calculator</strong>
            <div style="display:flex;gap:5px;flex-wrap:wrap;">
              <button type="button" class="btn btn-sm" data-tds-pre="10,1.5">M10×1.5</button>
              <button type="button" class="btn btn-sm" data-tds-pre="12,1.75">M12×1.75</button>
              <button type="button" class="btn btn-sm" data-tds-pre="16,2">M16×2.0</button>
            </div>
          </div>
          <div class="sim-controls">
            <label>Major Diameter D (mm):
              <input type="number" data-tds-d class="field-input" min="1" max="100" step="0.5" value="10" />
            </label>
            <label>Thread Pitch P (mm):
              <input type="number" data-tds-p class="field-input" min="0.2" max="6" step="0.05" value="1.5" />
            </label>
            <label>Inch BSW/BSF TPI (Optional, 0 = Metric):
              <input type="number" data-tds-tpi class="field-input" min="0" max="60" step="1" value="0" />
            </label>
          </div>
          <div class="sim-output" data-tds-out></div>
        </div>
      `;
      const dEl = q("[data-tds-d]"), pEl = q("[data-tds-p]"), tpiEl = q("[data-tds-tpi]");
      const updateTDS = () => {
        const D = Math.max(0.5, Number(dEl.value) || 10);
        const P = Math.max(0.1, Number(pEl.value) || 1.5);
        const tpi = Math.max(0, Number(tpiEl.value) || 0);
        if (tpi > 0) {
          const inchPitchMm = 25.4 / tpi;
          const bswTds = D - inchPitchMm;
          q("[data-tds-out]").innerHTML = `BSW/BSF (${tpi} TPI, Pitch ≈ ${inchPitchMm.toFixed(2)} mm): <strong>TDS = D − 1/TPI = ${bswTds.toFixed(2)} mm</strong>`;
          return;
        }
        const workshopTds = D - P;
        const minor100 = D - 1.2268 * P;
        const dieBlank = D - 0.1 * P;
        const reamerDrill = D <= 5 ? D - 0.1 : D <= 20 ? D - 0.2 : D - 0.3;
        q("[data-tds-out]").innerHTML = `
          <div>• <strong>मानक वर्कशॉप Tap Drill (D − P):</strong> <code>${workshopTds.toFixed(2)} mm</code> &nbsp;|&nbsp; 100% Minor Dia (D − 1.2268P): <code>${minor100.toFixed(2)} mm</code></div>
          <div style="font-size:0.86rem;color:var(--text-muted);margin-top:4px;">• <strong>Die Blank Size (D − 0.1P):</strong> <code>${dieBlank.toFixed(3)} mm</code> &nbsp;|&nbsp; <strong>Hand Reamer हेतु Drill:</strong> <code>${reamerDrill.toFixed(2)} mm</code></div>
        `;
      };
      [dEl, pEl, tpiEl].forEach((el) => el.addEventListener("input", updateTDS));
      mount.querySelectorAll("[data-tds-pre]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const [dv, pv] = btn.getAttribute("data-tds-pre").split(",");
          dEl.value = dv;
          pEl.value = pv;
          tpiEl.value = "0";
          updateTDS();
        });
      });
      updateTDS();
      return;
    }

    if (toolId === "turning-taper") {
      mount.innerHTML = `
        <div class="sim-box">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <strong>⚙️ Lathe Speed/RPM, Taper Setover &amp; Change Gear Calculator</strong>
            <div class="segmented-group" role="group">
              <button type="button" class="seg-btn active" data-lt-tab="rpm">RPM / Speed</button>
              <button type="button" class="seg-btn" data-lt-tab="taper">Taper &amp; Offset</button>
              <button type="button" class="seg-btn" data-lt-tab="gear">Thread Gear</button>
            </div>
          </div>
          <div data-lt-body></div>
          <div class="sim-output" data-lt-out></div>
        </div>
      `;
      let tab = "rpm";
      const bodyEl = q("[data-lt-body]"), outEl = q("[data-lt-out]");
      const renderLt = () => {
        mount.querySelectorAll("[data-lt-tab]").forEach((b) => b.classList.toggle("active", b.getAttribute("data-lt-tab") === tab));
        if (tab === "rpm") {
          bodyEl.innerHTML = `
            <div class="sim-controls">
              <label>जॉब / ड्रिल व्यास D (mm): <input type="number" data-lt-d class="field-input" min="1" max="500" value="40" /></label>
              <label>Cutting Speed V (m/min): <input type="number" data-lt-v class="field-input" min="1" max="300" value="30" /></label>
              <label>Feed f (mm/rev) व लंबाई L (mm): <input type="number" data-lt-l class="field-input" min="1" max="1000" value="120" /></label>
            </div>
          `;
          const calc = () => {
            const D = Math.max(0.5, Number(q("[data-lt-d]").value) || 40);
            const V = Math.max(1, Number(q("[data-lt-v]").value) || 30);
            const L = Math.max(1, Number(q("[data-lt-l]").value) || 120);
            const N = (1000 * V) / (Math.PI * D);
            const T = L / (0.2 * N);
            outEl.innerHTML = `Spindle Speed <strong>N = (1000×V)/(π×D) = ${Math.round(N)} RPM</strong> &nbsp;|&nbsp; Turning Time (f = 0.2 mm/rev): <strong>${T.toFixed(2)} min</strong>`;
          };
          bodyEl.querySelectorAll("input").forEach((i) => i.addEventListener("input", calc));
          calc();
        } else if (tab === "taper") {
          bodyEl.innerHTML = `
            <div class="sim-controls">
              <label>बड़ा व्यास D (mm): <input type="number" data-tp-big class="field-input" value="42" /></label>
              <label>छोटा व्यास d (mm): <input type="number" data-tp-sm class="field-input" value="36" /></label>
              <label>Taper लंबाई l (mm): <input type="number" data-tp-len class="field-input" value="150" /></label>
              <label>कुल जॉब लंबाई L (mm): <input type="number" data-tp-tot class="field-input" value="300" /></label>
            </div>
          `;
          const calc = () => {
            const D = Number(q("[data-tp-big]").value) || 42;
            const d = Number(q("[data-tp-sm]").value) || 36;
            const l = Math.max(1, Number(q("[data-tp-len]").value) || 150);
            const L = Math.max(l, Number(q("[data-tp-tot]").value) || 300);
            const halfRad = Math.atan((D - d) / (2 * l));
            const halfDeg = (halfRad * 180) / Math.PI;
            const offset = ((D - d) / 2) * (L / l);
            outEl.innerHTML = `Compound Slide Half-Angle (α/2) = <strong>${halfDeg.toFixed(2)}°</strong> (Total ${ (halfDeg * 2).toFixed(2)}°) &nbsp;|&nbsp; Tailstock Offset = <strong>${offset.toFixed(2)} mm</strong>`;
          };
          bodyEl.querySelectorAll("input").forEach((i) => i.addEventListener("input", calc));
          calc();
        } else {
          bodyEl.innerHTML = `
            <div class="sim-controls">
              <label>जॉब पर काटनी है Pitch (mm): <input type="number" data-cg-w class="field-input" step="0.25" value="1.5" /></label>
              <label>Lead Screw Pitch (mm): <input type="number" data-cg-l class="field-input" step="0.5" value="5" /></label>
            </div>
          `;
          const calc = () => {
            const w = Math.max(0.1, Number(q("[data-cg-w]").value) || 1.5);
            const l = Math.max(0.5, Number(q("[data-cg-l]").value) || 5);
            const ratio = w / l;
            // Find best standard 5-tooth-step gear pair (20..120)
            let bestDr = 30, bestDn = 100, bestErr = 999;
            for (let dr = 20; dr <= 120; dr += 5) {
              for (let dn = 20; dn <= 120; dn += 5) {
                const err = Math.abs(dr / dn - ratio);
                if (err < bestErr) {
                  bestErr = err;
                  bestDr = dr;
                  bestDn = dn;
                }
              }
            }
            outEl.innerHTML = `DR / DN = ${w} / ${l} = <strong>${ratio.toFixed(4)}</strong> &nbsp;|&nbsp; मानक Simple Gear Pair (5T steps): <strong>Driver = ${bestDr}T / Driven = ${bestDn}T</strong>`;
          };
          bodyEl.querySelectorAll("input").forEach((i) => i.addEventListener("input", calc));
          calc();
        }
      };
      mount.querySelectorAll("[data-lt-tab]").forEach((b) => {
        b.addEventListener("click", () => {
          tab = b.getAttribute("data-lt-tab");
          renderLt();
        });
      });
      renderLt();
      return;
    }

    if (toolId === "limits-fits") {
      mount.innerHTML = `
        <div class="sim-box">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <strong>📊 Limits, Fits &amp; Tolerance Zone Visualizer</strong>
            <div style="display:flex;gap:5px;flex-wrap:wrap;">
              <button type="button" class="btn btn-sm" data-lf-pre="20,0.021,0,-0.007,-0.020">20 H7/g6 (Clearance)</button>
              <button type="button" class="btn btn-sm" data-lf-pre="25,0.021,0,0.035,0.022">25 H7/p6 (Interference)</button>
              <button type="button" class="btn btn-sm" data-lf-pre="30,0.021,0,0.015,0.002">30 H7/k6 (Transition)</button>
            </div>
          </div>
          <div class="sim-svg-stage" data-lf-svg></div>
          <div class="sim-controls">
            <label>Basic Size (mm): <input type="number" data-lf-b class="field-input" value="20" /></label>
            <label>Hole Upper Dev (+mm): <input type="number" data-lf-hu class="field-input" step="0.001" value="0.021" /></label>
            <label>Hole Lower Dev (mm): <input type="number" data-lf-hl class="field-input" step="0.001" value="0" /></label>
            <label>Shaft Upper Dev (mm): <input type="number" data-lf-su class="field-input" step="0.001" value="-0.007" /></label>
            <label>Shaft Lower Dev (mm): <input type="number" data-lf-sl class="field-input" step="0.001" value="-0.020" /></label>
          </div>
          <div class="sim-output" data-lf-out></div>
        </div>
      `;
      const bEl = q("[data-lf-b]"), huEl = q("[data-lf-hu]"), hlEl = q("[data-lf-hl]"), suEl = q("[data-lf-su]"), slEl = q("[data-lf-sl]"), svgWrap = q("[data-lf-svg]");
      const updateLF = () => {
        const b = Number(bEl.value) || 20;
        const hU = Number(huEl.value) || 0, hL = Number(hlEl.value) || 0;
        const sU = Number(suEl.value) || 0, sL = Number(slEl.value) || 0;
        const hMax = b + Math.max(hU, hL), hMin = b + Math.min(hU, hL);
        const sMax = b + Math.max(sU, sL), sMin = b + Math.min(sU, sL);
        const hTol = hMax - hMin, sTol = sMax - sMin;
        const minCl = hMin - sMax, maxCl = hMax - sMin;
        let fitType = "Transition";
        if (minCl >= 0) fitType = "Clearance";
        else if (maxCl <= 0) fitType = "Interference";
        svgWrap.innerHTML = renderLimitsFitsSvgHtml(b, hMin, hMax, sMin, sMax, fitType);
        const detail = fitType === "Clearance"
          ? `Min Clearance (Allowance) = <strong>${minCl.toFixed(3)} mm</strong> | Max Clearance = <strong>${maxCl.toFixed(3)} mm</strong>`
          : fitType === "Interference"
          ? `Min Interference = <strong>${(-maxCl).toFixed(3)} mm</strong> | Max Interference = <strong>${(-minCl).toFixed(3)} mm</strong>`
          : `Max Clearance = <strong>+${maxCl.toFixed(3)} mm</strong> | Max Interference = <strong>${(-minCl).toFixed(3)} mm</strong>`;
        q("[data-lf-out]").innerHTML = `<div><strong>Fit: ${fitType} Fit</strong> | Hole Tol: <code>${hTol.toFixed(3)} mm</code> | Shaft Tol: <code>${sTol.toFixed(3)} mm</code></div><div style="font-size:0.86rem;margin-top:4px;">${detail}</div>`;
      };
      [bEl, huEl, hlEl, suEl, slEl].forEach((el) => el.addEventListener("input", updateLF));
      mount.querySelectorAll("[data-lf-pre]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const [b, hu, hl, su, sl] = btn.getAttribute("data-lf-pre").split(",");
          bEl.value = b; huEl.value = hu; hlEl.value = hl; suEl.value = su; slEl.value = sl;
          updateLF();
        });
      });
      updateLF();
      return;
    }

    if (toolId === "grinding-wheel") {
      mount.innerHTML = `
        <div class="sim-box">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <strong>💠 BIS IS: 551 Grinding Wheel Marking Decoder</strong>
            <span class="wheel-code-pill" data-gw-code>51 A 46 L 5 V 23</span>
          </div>
          <div class="wheel-slots-grid">
            <label class="field-label">1. Abrasive
              <select data-gw-abr class="field-select">
                <option value="A">A (Al₂O₃ — Steel/HSS)</option>
                <option value="AA">AA (White Al₂O₃ — Tool Steel)</option>
                <option value="C">C (SiC — Cast Iron/Brass)</option>
                <option value="GC">GC (Green SiC — Carbide)</option>
              </select>
            </label>
            <label class="field-label">2. Grain Size
              <select data-gw-gr class="field-select">
                <option value="16">16 (Coarse — रफ)</option>
                <option value="46" selected>46 (Medium — सामान्य)</option>
                <option value="100">100 (Fine — फ़िनिश)</option>
                <option value="320">320 (Very Fine — हॉन/लैप)</option>
              </select>
            </label>
            <label class="field-label">3. Grade (Hardness)
              <select data-gw-hd class="field-select">
                <option value="F">F (Soft — कठोर धातु हेतु!)</option>
                <option value="L" selected>L (Medium — सामान्य कार्य)</option>
                <option value="S">S (Hard — नरम धातु हेतु!)</option>
              </select>
            </label>
            <label class="field-label">4. Structure
              <select data-gw-st class="field-select">
                <option value="5" selected>5 (Dense 0–7: कठोर धातु)</option>
                <option value="10">10 (Open 8–16: नरम धातु)</option>
              </select>
            </label>
            <label class="field-label">5. Bond
              <select data-gw-bd class="field-select">
                <option value="V" selected>V (Vitrified — मानक)</option>
                <option value="B">B (Resinoid — हाई स्पीड)</option>
                <option value="R">R (Rubber — पतले कट-ऑफ)</option>
                <option value="S">S (Silicate — कम गर्मी)</option>
                <option value="E">E (Shellac — उच्च फिनिश)</option>
              </select>
            </label>
          </div>
          <div class="sim-output" data-gw-out></div>
        </div>
      `;
      const abrEl = q("[data-gw-abr]"), grEl = q("[data-gw-gr]"), hdEl = q("[data-gw-hd]"), stEl = q("[data-gw-st]"), bdEl = q("[data-gw-bd]");
      const updateGW = () => {
        const code = `51 ${abrEl.value} ${grEl.value} ${hdEl.value} ${stEl.value} ${bdEl.value} 23`;
        q("[data-gw-code]").textContent = code;
        const abrDesc = abrEl.value.startsWith("A") ? "उच्च तनन धातु (Mild Steel / HSS)" : "कम तनन/भंगुर धातु (Cast Iron / Brass / Carbide)";
        const hdDesc = hdEl.value === "F" ? "Soft Wheel → Hard Material के लिए" : hdEl.value === "S" ? "Hard Wheel → Soft Material के लिए" : "Medium Grade → सामान्य ग्राइंडिंग";
        q("[data-gw-out]").innerHTML = `<strong>डिकोड (${code}):</strong> ${abrDesc} • ${hdDesc} • Bond: ${bdEl.options[bdEl.selectedIndex].text}`;
      };
      [abrEl, grEl, hdEl, stEl, bdEl].forEach((el) => el.addEventListener("change", updateGW));
      updateGW();
      return;
    }

    if (toolId === "gear-belt") {
      mount.innerHTML = `
        <div class="sim-box">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <strong>⚙️ Year 2: Spur Gear Module &amp; Belt Pulley RPM Calculator</strong>
          </div>
          <div class="sim-controls">
            <label>Gear Module m (mm): <input type="number" data-gb-m class="field-input" min="0.5" step="0.5" value="2" /></label>
            <label>Gear 1 दाँते T₁: <input type="number" data-gb-t1 class="field-input" min="10" value="24" /></label>
            <label>Gear 2 दाँते T₂: <input type="number" data-gb-t2 class="field-input" min="10" value="48" /></label>
            <label>Pulley D₁ (mm) @ N₁ RPM: <input type="number" data-gb-d1 class="field-input" value="100" /></label>
            <label>Motor N₁ (RPM): <input type="number" data-gb-n1 class="field-input" value="1400" /></label>
            <label>Driven Pulley D₂ (mm): <input type="number" data-gb-d2 class="field-input" value="200" /></label>
          </div>
          <div class="sim-output" data-gb-out></div>
        </div>
      `;
      const updateGB = () => {
        const m = Math.max(0.5, Number(q("[data-gb-m]").value) || 2);
        const t1 = Math.max(6, Number(q("[data-gb-t1]").value) || 24);
        const t2 = Math.max(6, Number(q("[data-gb-t2]").value) || 48);
        const d1 = Math.max(10, Number(q("[data-gb-d1]").value) || 100);
        const n1 = Math.max(1, Number(q("[data-gb-n1]").value) || 1400);
        const d2 = Math.max(10, Number(q("[data-gb-d2]").value) || 200);
        const pcd1 = m * t1, od1 = m * (t1 + 2), cd = (m * (t1 + t2)) / 2;
        const n2 = (n1 * d1) / d2;
        q("[data-gb-out]").innerHTML = `
          <div><strong>Gear:</strong> PCD₁ = <code>${pcd1.toFixed(1)} mm</code> | OD₁ = m(T+2) = <code>${od1.toFixed(1)} mm</code> | Centre Distance = <code>${cd.toFixed(1)} mm</code></div>
          <div style="font-size:0.86rem;margin-top:4px;"><strong>Belt Pulley (N₁D₁ = N₂D₂):</strong> Driven Speed N₂ = <strong>${Math.round(n2)} RPM</strong> (Ratio = ${(n1 / n2).toFixed(2)}:1)</div>
        `;
      };
      mount.querySelectorAll("input").forEach((el) => el.addEventListener("input", updateGB));
      updateGB();
    }
  }

  let activeToolsLabCategory = "all";
  let activeToolsLabSelected = "micrometer";

  function renderToolsHub(container) {
    if (!container) return;
    const cats = [
      { id: "all", label: `सभी टूल्स (${TOOL_CATALOG.length})` },
      { id: "measuring", label: "📏 मापन सिम्युलेटर (6)" },
      { id: "calc", label: "🧮 वर्कशॉप कैलकुलेटर (3)" },
      { id: "decoder", label: "💠 डिकोडर व Year 2 (2)" }
    ];
    const visibleTools = activeToolsLabCategory === "all"
      ? TOOL_CATALOG
      : TOOL_CATALOG.filter((t) => t.cat === activeToolsLabCategory);
    if (!visibleTools.some((t) => t.id === activeToolsLabSelected) && visibleTools.length) {
      activeToolsLabSelected = visibleTools[0].id;
    }

    container.innerHTML = `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;">
          <div>
            <h1 class="title-with-icon" style="margin:0;font-size:1.38rem;">${IC.tool} <span>इंटरैक्टिव टूल्स लैब (ITI Fitter Workshop Lab)</span></h1>
            <p style="margin:4px 0 0;color:var(--text-muted);font-size:0.88rem;">बिना कोई अध्याय खोले सीधे सभी मापन सिम्युलेटर, रीडिंग चैलेंज और वर्कशॉप कैलकुलेटर यहाँ चलाएँ।</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm" id="toolsOpenNotesBtn">${IC.book} संबंधित नोट्स में पढ़ें</button>
            <button type="button" class="btn btn-primary btn-sm" id="toolsOpenChallengeBtn">${IC.zap} Scale Reading Challenge</button>
          </div>
        </div>
        <div class="settings-tabs" role="tablist" aria-label="Tools Category">
          ${cats.map((c) => `<button type="button" class="settings-tab-btn ${activeToolsLabCategory === c.id ? "active" : ""}" role="tab" aria-selected="${activeToolsLabCategory === c.id ? "true" : "false"}" data-tools-cat="${c.id}">${c.label}</button>`).join("")}
        </div>
      </div>

      <div id="toolsActiveMount"></div>

      <div class="tools-hub-grid">
        ${visibleTools.map((t) => `
          <button type="button" class="tool-hub-card ${activeToolsLabSelected === t.id ? "active" : ""}" data-select-tool="${t.id}">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
                <span class="badge badge-blue">${escapeHtml(t.badge)}</span>
                ${activeToolsLabSelected === t.id ? `<span class="badge badge-green">सक्रिय</span>` : ""}
              </div>
              <strong style="font-size:0.96rem;display:block;">${escapeHtml(t.title)}</strong>
              <div style="font-size:0.82rem;color:var(--text-muted);margin-top:4px;">${escapeHtml(t.desc)}</div>
            </div>
          </button>
        `).join("")}
      </div>
    `;

    const activeMount = document.getElementById("toolsActiveMount");
    mountToolWidget(activeMount, activeToolsLabSelected);

    document.getElementById("toolsOpenNotesBtn")?.addEventListener("click", () => {
      const meta = TOOL_CATALOG.find((t) => t.id === activeToolsLabSelected);
      if (!meta || !meta.ch) return;
      const targetCh = state.yearFilter === "y2" && meta.y2Ch ? meta.y2Ch : meta.ch;
      const targetSub = state.yearFilter === "y2" && meta.y2Sub ? meta.y2Sub : meta.sub;
      const isY2 = /^(tt2|es2|wcs2|ed2|pr2)_/.test(targetCh);
      if ((isY2 && state.yearFilter === "y1") || (!isY2 && state.yearFilter === "y2")) {
        setYearFilterAndRefresh("mix");
      }
      openChapter(targetCh, targetSub || null, { scrollToTool: meta.id });
    });

    document.getElementById("toolsOpenChallengeBtn")?.addEventListener("click", () => {
      const rcTool = activeToolsLabSelected === "vernier" ? "vernier" : activeToolsLabSelected === "bevel" ? "bevel" : activeToolsLabSelected === "depth-micrometer" ? "depth" : "micrometer";
      openReadingChallengeModal(rcTool);
    });

    const catBtns = Array.from(container.querySelectorAll("[data-tools-cat]"));
    bindTablistArrowKeys(catBtns, (b) => {
      activeToolsLabCategory = b.getAttribute("data-tools-cat") || "all";
      renderToolsHub(container);
    });

    container.querySelectorAll("[data-select-tool]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeToolsLabSelected = btn.getAttribute("data-select-tool");
        renderToolsHub(container);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  function bindTablistArrowKeys(tabBtns, onSelect) {
    tabBtns.forEach((btn, idx) => {
      btn.addEventListener("click", () => onSelect(btn));
      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          const nextIdx = (idx + (e.key === "ArrowRight" ? 1 : -1) + tabBtns.length) % tabBtns.length;
          onSelect(tabBtns[nextIdx]);
          tabBtns[nextIdx]?.focus();
        }
      });
    });
  }

  // ==================== PHOTO & DIAGRAM ZOOM MODAL ====================
  let lastModalTrigger = null;
  let pendingModalCloseReturn = null;
  function showPhotoModalDialog(opts) {
    const modal = document.getElementById("photoModal");
    if (!modal) return;
    pendingModalCloseReturn = opts && typeof opts.onCloseReturn === "function" ? opts.onCloseReturn : null;
    if (!lastModalTrigger && document.activeElement instanceof HTMLElement) {
      lastModalTrigger = document.activeElement;
    }
    const wasOpen = !modal.classList.contains("hidden");
    modal.classList.remove("hidden");
    document.body.classList.add("overlay-open");
    setTimeout(() => {
      const targetEl = opts && opts.focusSelector ? document.querySelector(opts.focusSelector) : null;
      (targetEl || document.getElementById("closePhotoModalBtn"))?.focus();
    }, 0);
    if (!wasOpen) {
      pushNavHistory({ view: state.view, chapterId: state.currentChapterId, subSectionId: state.currentSubSectionId, quizActive: Boolean(state.quiz), overlay: "modal" });
    }
  }

  function renderZoomableModal(caption, contentEl, opts) {
    const o = opts || {};
    document.getElementById("photoModalTitle").textContent = caption;
    const body = document.getElementById("photoModalBody");
    body.innerHTML = `
      <div class="zoom-toolbar">
        ${typeof o.onBack === "function" ? `<button type="button" class="btn btn-sm" id="zoomBackBtn">${ICON_PREV} ${escapeHtml(o.backLabel || "वापस")}</button>` : ""}
        <button type="button" class="btn btn-sm" id="zoomOutBtn" aria-label="Zoom Out">−</button>
        <button type="button" class="btn btn-sm" id="zoomResetBtn" title="Reset Zoom">100%</button>
        <button type="button" class="btn btn-sm" id="zoomInBtn" aria-label="Zoom In">+</button>
      </div>
      <div class="zoom-stage" id="zoomStage">
        <div class="zoom-target" id="zoomTarget"></div>
      </div>
    `;
    const target = document.getElementById("zoomTarget");
    if (target && contentEl) target.appendChild(contentEl);

    if (typeof o.onBack === "function") {
      document.getElementById("zoomBackBtn")?.addEventListener("click", () => o.onBack());
    }

    let scale = 100;
    const applyScale = () => {
      if (target) target.style.width = `${scale}%`;
      const resetBtn = document.getElementById("zoomResetBtn");
      if (resetBtn) resetBtn.textContent = `${scale}%`;
      const outBtn = document.getElementById("zoomOutBtn");
      const inBtn = document.getElementById("zoomInBtn");
      const outDis = scale <= 100;
      const inDis = scale >= 250;
      if ((outDis && document.activeElement === outBtn) || (inDis && document.activeElement === inBtn)) {
        resetBtn?.focus();
      }
      if (outBtn) outBtn.disabled = outDis;
      if (inBtn) inBtn.disabled = inDis;
    };
    document.getElementById("zoomInBtn")?.addEventListener("click", () => {
      scale = Math.min(250, scale + 50);
      applyScale();
    });
    document.getElementById("zoomOutBtn")?.addEventListener("click", () => {
      scale = Math.max(100, scale - 50);
      applyScale();
    });
    document.getElementById("zoomResetBtn")?.addEventListener("click", () => {
      scale = 100;
      applyScale();
    });
    applyScale();
    showPhotoModalDialog();
  }

  window.openImageZoom = function (src, caption, opts) {
    const img = document.createElement("img");
    img.src = src;
    img.alt = caption || "Diagram";
    img.className = "zoom-modal-img";
    renderZoomableModal(caption || "Diagram", img, opts);
  };

  window.openSvgZoom = function (svgEl, caption, opts) {
    if (!svgEl) return;
    const title = caption || svgEl.getAttribute("aria-label") || "Diagram View";
    const wrap = document.createElement("div");
    wrap.className = "diagram-zoom-svg-wrap";
    const clone = svgEl.cloneNode(true);
    if (!clone.getAttribute("viewBox")) {
      const rect = svgEl.getBoundingClientRect();
      const rawW = svgEl.getAttribute("width");
      const rawH = svgEl.getAttribute("height");
      const w = (rawW && !/%$/.test(rawW) ? parseFloat(rawW) : 0) || (rect.width > 50 ? rect.width : 720);
      const h = (rawH && !/%$/.test(rawH) ? parseFloat(rawH) : 0) || (rect.height > 50 ? rect.height : 300);
      clone.setAttribute("viewBox", `0 0 ${w} ${h}`);
    }
    clone.removeAttribute("width");
    clone.removeAttribute("height");
    clone.style.width = "100%";
    clone.style.maxWidth = "100%";
    clone.style.height = "auto";
    clone.style.display = "block";
    clone.style.margin = "0 auto";
    wrap.appendChild(clone);
    renderZoomableModal(title, wrap, opts);
  };

  function handleDiagramCardOpen(ev) {
    if (ev.target.closest("#photoModal")) return;
    if (ev.target.closest("button, a, input, select, textarea, label")) return;
    const card = ev.target.closest(".diagram-card");
    if (!card) return;
    const clickedSvg = ev.target.closest("svg");
    if (clickedSvg) {
      const cap = card.querySelector(".diagram-caption")?.textContent?.trim() || clickedSvg.getAttribute("aria-label") || "Diagram";
      window.openSvgZoom(clickedSvg, cap);
      return;
    }
    const img = card.querySelector("img");
    if (img) {
      if (ev.target.closest("img[onclick]")) return;
      const src = img.getAttribute("src") || img.src;
      if (!src) return;
      const cap = card.querySelector(".diagram-caption")?.textContent?.trim() || img.getAttribute("alt") || "Diagram";
      window.openImageZoom(src, cap);
      return;
    }
    const svg = card.querySelector("svg");
    if (svg) {
      const cap = card.querySelector(".diagram-caption")?.textContent?.trim() || svg.getAttribute("aria-label") || "Diagram";
      window.openSvgZoom(svg, cap);
    }
  }
  document.addEventListener("click", handleDiagramCardOpen);
  document.addEventListener("keydown", (ev) => {
    if ((ev.key === "Enter" || ev.key === " ") && ev.target instanceof Element && ev.target.classList.contains("diagram-card")) {
      ev.preventDefault();
      handleDiagramCardOpen(ev);
    }
  });

  function openPhotoModal(title, photos) {
    document.getElementById("photoModalTitle").textContent = `${title} — हस्तलिखित रेफरेंस नोट्स`;
    document.getElementById("photoModalBody").innerHTML = `
      <div class="photo-grid">
        ${photos
          .map(
            (p, i) => `
          <div class="photo-card" role="button" tabindex="0" data-zoom-src="${escapeHtml(p)}" data-zoom-cap="${escapeHtml(title)} — पेज ${i + 1}">
            <img src="${escapeHtml(p)}" alt="Reference page ${i + 1}" loading="lazy" />
            <span>पेज ${i + 1}: ${escapeHtml(p.split("/").pop())}</span>
          </div>
        `
          )
          .join("")}
      </div>
    `;
    document.getElementById("photoModalBody").querySelectorAll("[data-zoom-src]").forEach((card) => {
      const openIt = () =>
        window.openImageZoom &&
        window.openImageZoom(card.getAttribute("data-zoom-src"), card.getAttribute("data-zoom-cap"), {
          backLabel: "सभी पेज",
          onBack: () => openPhotoModal(title, photos)
        });
      card.addEventListener("click", openIt);
      card.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          openIt();
        }
      });
    });
    showPhotoModalDialog();
  }

  function getBuilderFilteredPool(bank, b) {
    const activeChapters = Array.isArray(b.chapters) ? b.chapters : [];
    return bank.filter((q) => {
      if (!b.subjects.includes(q.subject)) return false;
      if (activeChapters.length > 0 && !activeChapters.some((cid) => matchesChapterFilter(q, cid))) return false;
      if (b.topic !== "ALL" && q.topic !== b.topic) return false;
      return true;
    });
  }

  function generateQuizId() {
    const dt = new Date();
    const ymd = `${String(dt.getFullYear()).slice(-2)}${String(dt.getMonth() + 1).padStart(2, "0")}${String(dt.getDate()).padStart(2, "0")}`;
    const rand = Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, "0");
    return `QZ-${ymd}-${rand}`;
  }

  function resolveQuestionsByIds(ids) {
    return resolveQuestionPairsByIds(ids).map((x) => x.q);
  }

  function resolveQuestionPairsByIds(ids) {
    if (!Array.isArray(ids) || !ids.length) return [];
    const byId = new Map();
    [...getQuestionBank(), ...getPyqBank(), ...getCustomQuestions()].forEach((q) => {
      byId.set(String(q.id), q);
    });
    const out = [];
    ids.forEach((id, origIdx) => {
      const found = byId.get(String(id));
      if (found) out.push({ q: found, origIdx });
    });
    return out;
  }

  function launchSpecialQuestionPoolQuiz(kind) {
    const pool = kind === "bookmarks" ? getBookmarkedQuestions() : getMistakeQuestions();
    if (!pool.length) {
      showToast(kind === "bookmarks" ? "अभी कोई Bookmarked प्रश्न नहीं है।" : "Mistake Book अभी खाली है!");
      return;
    }
    const p = loadPrefs();
    const isMistake = kind !== "bookmarks";

    function startWithSelection(selectedPool, limitVal, orderMode) {
      const wrongMap = state.progress.wrongQuestionIds || {};
      let arranged = orderMode === "most_missed" && isMistake
        ? [...selectedPool].sort((a, b) => (Number(wrongMap[String(b.id)]) || 0) - (Number(wrongMap[String(a.id)]) || 0))
        : shuffle(selectedPool);
      const count = limitVal === "ALL" ? arranged.length : Math.min(arranged.length, Math.max(1, Number(limitVal) || 20));
      const chosen = arranged.slice(0, count);
      launchQuizWithConfig({
        questions: chosen,
        label: isMistake ? `Mistake Book Practice (${chosen.length} Qs)` : `Bookmarked Questions (${chosen.length} Qs)`,
        timerOn: p.quizDefaultTimerOn !== false,
        timerMin: Math.max(5, Math.min(180, chosen.length)),
        marksCorrect: Number(p.quizDefaultMarks) || 1,
        negMarks: Number(p.quizDefaultNegMarks) || 0,
        hintsEnabled: p.quizDefaultHints !== false,
        instantFeedback: isMistake ? true : Boolean(p.quizDefaultInstant)
      });
    }

    if (pool.length <= 20) {
      startWithSelection(pool, pool.length, isMistake ? "most_missed" : "shuffle");
      return;
    }

    const titleText = isMistake
      ? `❌ Mistake Book सेट करें (${pool.length} प्रश्न उपलब्ध)`
      : `★ Bookmarked क्विज़ सेट करें (${pool.length} प्रश्न उपलब्ध)`;
    document.getElementById("photoModalTitle").textContent = titleText;
    const body = document.getElementById("photoModalBody");

    const subCounts = {
      ALL: pool.length,
      TT: pool.filter((q) => q.subject === "TT").length,
      ES: pool.filter((q) => q.subject === "ES").length,
      WCS: pool.filter((q) => q.subject === "WCS").length,
      ED: pool.filter((q) => q.subject === "ED").length
    };
    const defaultCount = [10, 20, 25, 50].includes(Number(p.quizDefaultTotalQ)) ? Number(p.quizDefaultTotalQ) : 20;

    body.innerHTML = `
      <p style="margin-top:0;font-size:0.88rem;color:var(--text-muted);">
        सूची में <strong>${pool.length}</strong> प्रश्न हैं — एक साथ सभी हल करने के बजाय छोटे सेट (10–25 प्रश्न) चुनना बेहतर रहता है:
      </p>
      <div class="control-grid">
        <label class="field-label">विषय चुनें (Subject)
          <select id="spPoolSubSel" class="field-select">
            <option value="ALL">सभी विषय (${subCounts.ALL})</option>
            ${["TT", "ES", "WCS", "ED"]
              .filter((s) => subCounts[s] > 0)
              .map((s) => `<option value="${s}">${s} (${subCounts[s]})</option>`)
              .join("")}
          </select>
        </label>
        <label class="field-label">प्रश्नों की संख्या (Batch Size)
          <select id="spPoolLimitSel" class="field-select">
            <option value="10" ${defaultCount === 10 ? "selected" : ""}>10 प्रश्न (Quick Drill)</option>
            <option value="20" ${defaultCount === 20 ? "selected" : ""}>20 प्रश्न (Recommended)</option>
            <option value="25" ${defaultCount === 25 ? "selected" : ""}>25 प्रश्न</option>
            <option value="50" ${defaultCount === 50 ? "selected" : ""}>50 प्रश्न</option>
            <option value="ALL">सभी उपलब्ध प्रश्न</option>
          </select>
        </label>
        ${isMistake ? `
          <label class="field-label">प्रश्नों का क्रम (Order)
            <select id="spPoolOrderSel" class="field-select">
              <option value="most_missed">सबसे ज़्यादा गलत हुए पहले</option>
              <option value="shuffle">रैंडम मिक्स (Shuffle)</option>
            </select>
          </label>
        ` : ""}
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-top:14px;">
        ${isMistake ? `<button type="button" class="btn btn-sm btn-danger-outline" id="spClearPoolBtn">🗑️ Mistake Book साफ़ करें</button>` : `<span></span>`}
        <button type="button" class="btn btn-primary" id="spStartPoolBtn">${IC.play} क्विज़ शुरू करें</button>
      </div>
    `;

    function getSubFilteredPool() {
      const subVal = document.getElementById("spPoolSubSel")?.value || "ALL";
      return subVal === "ALL" ? pool : pool.filter((q) => q.subject === subVal);
    }

    function syncStartBtnLabel() {
      const subPool = getSubFilteredPool();
      const limVal = document.getElementById("spPoolLimitSel")?.value || "20";
      const actual = limVal === "ALL" ? subPool.length : Math.min(subPool.length, Number(limVal) || 20);
      const btn = document.getElementById("spStartPoolBtn");
      if (btn) {
        btn.disabled = actual === 0;
        btn.innerHTML = `${IC.play} ${actual} प्रश्नों का क्विज़ शुरू करें`;
      }
    }

    document.getElementById("spPoolSubSel")?.addEventListener("change", syncStartBtnLabel);
    document.getElementById("spPoolLimitSel")?.addEventListener("change", syncStartBtnLabel);
    document.getElementById("spStartPoolBtn")?.addEventListener("click", () => {
      const subPool = getSubFilteredPool();
      const limVal = document.getElementById("spPoolLimitSel")?.value || "20";
      const ordVal = document.getElementById("spPoolOrderSel")?.value || "shuffle";
      if (!subPool.length) return;
      closePhotoModal(false);
      startWithSelection(subPool, limVal, ordVal);
    });
    document.getElementById("spClearPoolBtn")?.addEventListener("click", () => {
      if (!window.confirm("क्या आप Mistake Book के सभी प्रश्न साफ़ करना चाहते हैं?")) return;
      state.progress.wrongQuestionIds = {};
      saveProgress();
      closePhotoModal(true);
      if (state.view === "dashboard") renderDashboard(document.getElementById("mainContent"));
      else if (state.view === "quiz" && !state.quiz) renderQuizHome(document.getElementById("mainContent"));
      showToast("Mistake Book साफ़ कर दी गई।");
    });

    syncStartBtnLabel();
    showPhotoModalDialog();
  }

  function getQuizResultTier(pct) {
    const p = Number(pct) || 0;
    function tierSvg(cls, body) {
      return `<svg class="ui-icon result-tier-svg ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
    }
    if (p >= 100) {
      return {
        key: "perfect",
        label: "Perfect (100%)",
        svg: tierSvg("tier-perfect", '<path d="M3 7l4.5 4.5L12 5l4.5 6.5L21 7l-2 11H5L3 7z"/><line x1="5" y1="21" x2="19" y2="21"/>')
      };
    }
    if (p > 90) {
      return {
        key: "platinum",
        label: "Platinum (>90%)",
        svg: tierSvg("tier-platinum", '<polygon points="12 2 19 8 12 22 5 8 12 2"/><line x1="5" y1="8" x2="19" y2="8"/><polyline points="12 2 9 8 12 22 15 8 12 2"/>')
      };
    }
    if (p > 70) {
      return {
        key: "gold",
        label: "Gold (>70%)",
        svg: tierSvg("tier-gold", '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/>')
      };
    }
    if (p >= 33) {
      return {
        key: "silver",
        label: "Silver (33%–70%)",
        svg: tierSvg("tier-silver", '<circle cx="12" cy="9" r="6"/><polyline points="8.21 13.89 7 22 12 19 17 22 15.79 13.88"/><polyline points="9.5 9 11 10.5 14.5 7.5"/>')
      };
    }
    return {
      key: "practice",
      label: "कमज़ोर प्रदर्शन (<33%)",
      svg: tierSvg("tier-practice", '<path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17"/>')
    };
  }

  let showAllQuizHistory = false;
  let selectedSavedSetCategory = "ALL";
  let showCustomQuestionsManager = false;
  let activeQuizTab = "builder"; // builder | sets | mocks
  let builderAdvOpen = false;

  const DEFAULT_SAVED_SET_CATEGORIES = [
    "Mock Test",
    "अभ्यास (Practice)",
    "कमज़ोर विषय (Weak Topics)",
    "अंतिम दोहराव (Revision)"
  ];

  function ensureCustomQuizStores() {
    if (!Array.isArray(state.progress.customQuestions)) state.progress.customQuestions = [];
    if (!Array.isArray(state.progress.savedQuizSets)) state.progress.savedQuizSets = [];
    if (!Array.isArray(state.progress.customQuizCategories)) state.progress.customQuizCategories = [];
  }

  function getAllSavedSetCategories() {
    ensureCustomQuizStores();
    const out = [];
    const seen = new Set();
    const addCat = (c) => {
      const clean = String(c || "").trim();
      if (!clean) return;
      const key = clean.toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      out.push(clean);
    };
    DEFAULT_SAVED_SET_CATEGORIES.forEach(addCat);
    state.progress.customQuizCategories.forEach(addCat);
    state.progress.savedQuizSets.forEach((s) => addCat(s && s.category));
    return out;
  }

  function ensureSavedSetCategory(catName) {
    ensureCustomQuizStores();
    const clean = String(catName || "").trim();
    if (!clean) return DEFAULT_SAVED_SET_CATEGORIES[0];
    const all = getAllSavedSetCategories();
    const existing = all.find((c) => c.toLowerCase() === clean.toLowerCase());
    if (existing) return existing;
    state.progress.customQuizCategories.push(clean);
    return clean;
  }

  function isCustomSavedCategory(catName) {
    const clean = String(catName || "").trim().toLowerCase();
    return !DEFAULT_SAVED_SET_CATEGORIES.some((d) => d.toLowerCase() === clean);
  }

  function normalizeCustomCategoryStore() {
    ensureCustomQuizStores();
    const seen = new Set();
    state.progress.customQuizCategories = state.progress.customQuizCategories
      .map((c) => String(c || "").trim())
      .filter((c) => {
        if (!c || !isCustomSavedCategory(c)) return false;
        const key = c.toLowerCase();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
  }

  function renderCategorySelectOptionsHtml(selectedCat) {
    const cats = getAllSavedSetCategories();
    const selLower = String(selectedCat || "").trim().toLowerCase();
    return [
      ...cats.map((c) => {
        const isSel = c.toLowerCase() === selLower;
        return `<option value="${escapeHtml(c)}" ${isSel ? "selected" : ""}>${escapeHtml(c)}${isCustomSavedCategory(c) ? " (Custom)" : ""}</option>`;
      }),
      `<option value="__NEW__">+ नई Custom Category बनाएँ...</option>`
    ].join("");
  }

  function bindCategoryPickerPair(selId, newWrapId, newInpId) {
    const sel = document.getElementById(selId);
    const wrap = document.getElementById(newWrapId);
    const inp = document.getElementById(newInpId);
    if (!sel || !wrap) return () => "";
    const sync = () => {
      const isNew = sel.value === "__NEW__";
      wrap.classList.toggle("hidden", !isNew);
      if (isNew && inp) setTimeout(() => inp.focus(), 20);
    };
    sel.addEventListener("change", sync);
    sync();
    return (commit = true) => {
      if (sel.value === "__NEW__") {
        const customVal = (inp ? inp.value : "").trim();
        if (!customVal) return "";
        return commit ? ensureSavedSetCategory(customVal) : customVal;
      }
      return commit ? ensureSavedSetCategory(sel.value) : String(sel.value || "").trim();
    };
  }

  function deleteCustomQuestionById(qid) {
    ensureCustomQuizStores();
    const sid = String(qid);
    state.progress.customQuestions = state.progress.customQuestions.filter((q) => String(q.id) !== sid);
    state.progress.savedQuizSets.forEach((setObj) => {
      if (Array.isArray(setObj.questionIds)) {
        setObj.questionIds = setObj.questionIds.filter((id) => String(id) !== sid);
      }
    });
    if (state.progress.questionBookmarks) delete state.progress.questionBookmarks[sid];
    if (state.progress.wrongQuestionIds) delete state.progress.wrongQuestionIds[sid];
    saveProgress();
  }

  function selectQuestionsFromBuilder(b) {
    const bank = getQuizBuilderBank(b.source);
    const pool = getBuilderFilteredPool(bank, b);
    if (!pool.length) return [];

    let chosen = [];
    if (b.distMode === "auto") {
      chosen = shuffle(pool).slice(0, Math.min(Math.max(1, Number(b.totalQ) || 1), pool.length));
    } else if (b.distMode === "count") {
      b.subjects.forEach((s) => {
        const subPool = shuffle(pool.filter((q) => q.subject === s));
        const want = Math.min(Math.max(0, Number(b.counts[s]) || 0), subPool.length);
        chosen.push(...subPool.slice(0, want));
      });
    } else if (b.distMode === "pct") {
      const totalTarget = Math.min(Math.max(1, Number(b.totalQ) || 1), pool.length);
      const activeSubs = b.subjects.filter((s) => (Number(b.pct[s]) || 0) > 0);
      const sumPct = activeSubs.reduce((acc, s) => acc + (Number(b.pct[s]) || 0), 0);
      if (!sumPct) return [];
      const pickedIds = new Set();
      activeSubs.forEach((s) => {
        const share = Math.round((totalTarget * (Number(b.pct[s]) || 0)) / sumPct);
        const subPool = shuffle(pool.filter((q) => q.subject === s));
        subPool.slice(0, share).forEach((q) => {
          if (chosen.length < totalTarget && !pickedIds.has(String(q.id))) {
            chosen.push(q);
            pickedIds.add(String(q.id));
          }
        });
      });
      if (chosen.length < totalTarget) {
        const positiveSubPool = pool.filter((q) => activeSubs.includes(q.subject) && !pickedIds.has(String(q.id)));
        shuffle(positiveSubPool)
          .slice(0, totalTarget - chosen.length)
          .forEach((q) => {
            chosen.push(q);
            pickedIds.add(String(q.id));
          });
      }
    }
    return chosen;
  }

  function getBuilderSelectedCount(b, pool) {
    if (!pool.length) return 0;
    if (b.distMode === "count") {
      return b.subjects.reduce((sum, s) => {
        const subLen = pool.filter((q) => q.subject === s).length;
        return sum + Math.min(Math.max(0, Number(b.counts[s]) || 0), subLen);
      }, 0);
    }
    if (b.distMode === "pct") {
      const sumPct = b.subjects.reduce((acc, s) => acc + Math.max(0, Number(b.pct[s]) || 0), 0);
      if (sumPct <= 0) return 0;
    }
    return Math.min(Math.max(1, Number(b.totalQ) || 1), pool.length);
  }

  function openManageCategoriesModal(onChanged) {
    ensureCustomQuizStores();
    document.getElementById("photoModalTitle").textContent = "🏷️ Saved Set Categories";
    const body = document.getElementById("photoModalBody");

    function renderModalInner() {
      normalizeCustomCategoryStore();
      const sets = state.progress.savedQuizSets || [];
      const customCats = getAllSavedSetCategories().filter((c) => isCustomSavedCategory(c));
      const countByCat = (cat) => sets.filter((s) => (s.category || "").toLowerCase() === cat.toLowerCase()).length;

      body.innerHTML = `
        <p style="margin-top:0;font-size:0.84rem;color:var(--text-muted);">
          अपने Saved Quiz Sets के लिए नई Custom Category जोड़ें, नाम बदलें या हटाएँ।
        </p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0 14px;">
          <input type="text" id="newCatMgrInp" class="field-input" style="flex:1;min-width:180px;" placeholder="जैसे: NIMI Final, Workshop Viva, Chapter 5..." />
          <button type="button" class="btn btn-primary btn-sm" id="addCatMgrBtn">${IC.plus} जोड़ें</button>
        </div>
        <div style="font-weight:700;font-size:0.84rem;margin-bottom:6px;">डिफ़ॉल्ट Categories:</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px;">
          ${DEFAULT_SAVED_SET_CATEGORIES.map((c) => `<span class="badge badge-blue">${escapeHtml(c)} (${countByCat(c)})</span>`).join("")}
        </div>
        <div style="font-weight:700;font-size:0.84rem;margin-bottom:6px;">Custom Categories (${customCats.length}):</div>
        <div class="saved-sets-list">
          ${
            customCats.length
              ? customCats
                  .map(
                    (c, idx) => `
                  <div class="cq-cat-row">
                    <input type="text" class="field-input" data-rename-cat-inp="${idx}" value="${escapeHtml(c)}" style="flex:1;min-width:150px;min-height:36px;padding:6px 10px;" />
                    <span class="meta-pill-muted">${countByCat(c)} सेट</span>
                    <button type="button" class="btn btn-sm" data-rename-cat-btn="${idx}" data-old-cat="${escapeHtml(c)}">${IC.check} बदलें</button>
                    <button type="button" class="btn btn-sm btn-danger-outline" data-del-cat-btn="${escapeHtml(c)}" title="हटाएँ">${IC.trash}</button>
                  </div>
                `
                  )
                  .join("")
              : `<div style="font-size:0.85rem;color:var(--text-muted);">अभी कोई Custom Category नहीं जोड़ी गई है।</div>`
          }
        </div>
        <div id="catMgrMsg" style="font-size:0.83rem;color:var(--danger);margin-top:8px;"></div>
      `;

      const addNewCat = () => {
        const val = (document.getElementById("newCatMgrInp")?.value || "").trim();
        const msgEl = document.getElementById("catMgrMsg");
        if (!val) {
          if (msgEl) msgEl.textContent = "कृपया Category का नाम लिखें।";
          return;
        }
        const finalCat = ensureSavedSetCategory(val);
        normalizeCustomCategoryStore();
        saveProgress();
        renderModalInner();
        if (onChanged) onChanged();
        showToast(`✅ Category "${finalCat}" जोड़ दी गई!`);
      };

      document.getElementById("addCatMgrBtn")?.addEventListener("click", addNewCat);
      document.getElementById("newCatMgrInp")?.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          addNewCat();
        }
      });

      body.querySelectorAll("[data-rename-cat-btn]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = btn.getAttribute("data-rename-cat-btn");
          const oldName = btn.getAttribute("data-old-cat");
          const inp = body.querySelector(`[data-rename-cat-inp="${idx}"]`);
          const newNameRaw = (inp ? inp.value : "").trim();
          const msgEl = document.getElementById("catMgrMsg");
          if (!newNameRaw) {
            if (msgEl) msgEl.textContent = "नया नाम खाली नहीं हो सकता।";
            return;
          }
          const existingMatch = getAllSavedSetCategories().find((c) => c.toLowerCase() === newNameRaw.toLowerCase());
          const finalName = existingMatch && existingMatch.toLowerCase() !== oldName.toLowerCase() ? existingMatch : newNameRaw;
          state.progress.customQuizCategories = state.progress.customQuizCategories.map((c) =>
            c.toLowerCase() === oldName.toLowerCase() ? finalName : c
          );
          (state.progress.savedQuizSets || []).forEach((s) => {
            if ((s.category || "").toLowerCase() === oldName.toLowerCase()) s.category = finalName;
          });
          if (selectedSavedSetCategory.toLowerCase() === oldName.toLowerCase()) {
            selectedSavedSetCategory = finalName;
          }
          normalizeCustomCategoryStore();
          saveProgress();
          renderModalInner();
          if (onChanged) onChanged();
          showToast(`Category "${finalName}" अपडेट हो गई।`);
        });
      });

      body.querySelectorAll("[data-del-cat-btn]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const delName = btn.getAttribute("data-del-cat-btn");
          if (!window.confirm(`क्या आप Custom Category "${delName}" हटाना चाहते हैं?`)) return;
          state.progress.customQuizCategories = (state.progress.customQuizCategories || []).filter(
            (c) => c.toLowerCase() !== delName.toLowerCase()
          );
          (state.progress.savedQuizSets || []).forEach((s) => {
            if ((s.category || "").toLowerCase() === delName.toLowerCase()) {
              s.category = "अभ्यास (Practice)";
            }
          });
          if (selectedSavedSetCategory.toLowerCase() === delName.toLowerCase()) {
            selectedSavedSetCategory = "ALL";
          }
          normalizeCustomCategoryStore();
          saveProgress();
          renderModalInner();
          if (onChanged) onChanged();
          showToast(`Category "${delName}" हटा दी गई।`);
        });
      });
    }

    renderModalInner();
    showPhotoModalDialog();
  }

  function addQuestionIdsToSavedSet(setObj, newIds) {
    if (!setObj) return 0;
    if (!Array.isArray(setObj.questionIds)) setObj.questionIds = [];
    const seen = new Set(setObj.questionIds.map(String));
    let added = 0;
    (newIds || []).forEach((id) => {
      const sid = String(id);
      if (!seen.has(sid)) {
        seen.add(sid);
        setObj.questionIds.push(id);
        added++;
      }
    });
    setObj.updatedAt = Date.now();
    return added;
  }

  function resolveDirectIdsOrQuizId(rawText) {
    const tokens = String(rawText || "")
      .split(/[\s,;]+/)
      .map((t) => t.trim())
      .filter(Boolean);
    if (!tokens.length) return [];

    const byId = new Map();
    [...getQuestionBank(), ...getPyqBank(), ...getCustomQuestions()].forEach((q) => {
      byId.set(String(q.id).toLowerCase(), q);
    });
    const histList = state.progress.quizHistory || [];
    const out = [];
    const seen = new Set();

    tokens.forEach((tok) => {
      const low = tok.toLowerCase();
      if (low.startsWith("qz-")) {
        const histMatch = histList.find((h) => String(h.quizId || "").toLowerCase() === low);
        if (histMatch && Array.isArray(histMatch.questionIds)) {
          resolveQuestionsByIds(histMatch.questionIds).forEach((q) => {
            if (!seen.has(String(q.id))) {
              seen.add(String(q.id));
              out.push(q);
            }
          });
        }
      } else {
        const q = byId.get(low);
        if (q && !seen.has(String(q.id))) {
          seen.add(String(q.id));
          out.push(q);
        }
      }
    });
    return out;
  }

  function renderQuestionFinderPanel(rootEl, opts) {
    if (!rootEl) return { refreshMatches: () => {} };
    const o = opts || {};
    let finderSrc = "all";
    let finderSub = "ALL";
    let finderQuery = "";

    function getPoolForSource() {
      const offSet = new Set(getQuestionBank().map((q) => String(q.id)));
      const pyqSet = new Set(getPyqBank().map((q) => String(q.id)));
      const custSet = new Set(getCustomQuestions().map((q) => String(q.id)));
      let pool = [];
      if (finderSrc === "official") pool = dedupeQuestions(getQuestionBank());
      else if (finderSrc === "pyq") pool = dedupeQuestions(getPyqBank());
      else if (finderSrc === "custom") pool = dedupeQuestions(getCustomQuestions());
      else pool = getAllQuestionsPoolUnique();

      return pool.map((q) => {
        const sid = String(q.id);
        const srcTag = custSet.has(sid) ? "Custom" : pyqSet.has(sid) && !offSet.has(sid) ? "PYQ" : "Official";
        return { q, srcTag };
      });
    }

    function getExistingIdSet() {
      return typeof o.getExistingIds === "function" ? o.getExistingIds() : new Set();
    }

    rootEl.innerHTML = `
      <div class="finder-id-bar">
        <input type="text" id="finderDirectIdInp" class="field-input" placeholder="⚡ QID या Quiz ID (जैसे: tt12, pyq5, QZ-...)" />
        <button type="button" class="btn btn-primary btn-sm" id="finderAddByIdBtn">${IC.plus} ID जोड़ें</button>
      </div>
      <div id="finderIdMsg" style="font-size:0.8rem;color:var(--text-muted);margin-bottom:6px;"></div>

      <div class="control-grid" style="margin-top:0;">
        <label class="field-label">स्रोत (Bank)
          <select id="finderSrcSel" class="field-select">
            <option value="all">सभी (Official + PYQ + Custom)</option>
            <option value="official">Official NIMI &amp; AITT</option>
            <option value="pyq">CBT PYQ Bank</option>
            <option value="custom">मेरे Custom प्रश्न</option>
          </select>
        </label>
        <label class="field-label">विषय (Subject)
          <select id="finderSubSel" class="field-select">
            <option value="ALL">सभी विषय</option>
            <option value="TT">Trade Theory (TT)</option>
            <option value="ES">Employability Skills (ES)</option>
            <option value="WCS">WCS</option>
            <option value="ED">Engg. Drawing (ED)</option>
          </select>
        </label>
        <label class="field-label">खोजें (Keyword / QID)
          <input type="search" id="finderSearchInp" class="field-input" placeholder="Micrometer, Lathe, QID..." />
        </label>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin:6px 0 8px;">
        <span id="finderCountLbl" style="font-size:0.82rem;color:var(--text-muted);"></span>
        <button type="button" class="btn btn-sm" id="finderAddBulkBtn">${IC.plus} नए जोड़ें</button>
      </div>
      <div id="finderResultsWrap" style="display:flex;flex-direction:column;gap:6px;max-height:280px;overflow-y:auto;"></div>
    `;

    let lastMatches = [];

    function renderMatches() {
      const existing = getExistingIdSet();
      const qStr = finderQuery.trim().toLowerCase();
      const all = getPoolForSource().filter(({ q }) => {
        if (finderSub !== "ALL" && q.subject !== finderSub) return false;
        if (qStr) {
          const hay = `${q.id} ${q.q} ${q.topic || ""} ${q.examTag || ""} ${(q.options || []).join(" ")}`.toLowerCase();
          if (!hay.includes(qStr)) return false;
        }
        return true;
      });
      lastMatches = all.slice(0, 25);
      const newMatches = lastMatches.filter(({ q }) => !existing.has(String(q.id)));

      const cntLbl = document.getElementById("finderCountLbl");
      if (cntLbl) {
        cntLbl.textContent = all.length > 25
          ? `${all.length} में से पहले 25 प्रश्न`
          : `${all.length} प्रश्न`;
      }
      const bulkBtn = document.getElementById("finderAddBulkBtn");
      if (bulkBtn) {
        bulkBtn.disabled = newMatches.length === 0;
        bulkBtn.innerHTML = newMatches.length
          ? `${IC.plus} ${newMatches.length} नए जोड़ें`
          : `${IC.check} सभी जोड़े गए`;
      }

      const wrap = document.getElementById("finderResultsWrap");
      if (!wrap) return;
      wrap.innerHTML = lastMatches.length
        ? lastMatches
            .map(({ q, srcTag }, idx) => {
              const inSet = existing.has(String(q.id));
              return `
                <div class="saved-q-pick-row">
                  <div style="min-width:0;flex:1;">
                    <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;margin-bottom:3px;">
                      <span class="badge ${srcTag === "PYQ" ? "badge-amber" : srcTag === "Custom" ? "badge-purple" : "badge-blue"}">${srcTag}</span>
                      <span class="meta-pill-muted">${escapeHtml(q.subject)} • Y${getQuestionYear(q)} • ${escapeHtml(String(q.id))}</span>
                    </div>
                    <div>${escapeHtml(q.q.length > 105 ? q.q.slice(0, 105) + "…" : q.q)}</div>
                  </div>
                  <button type="button" class="btn btn-sm ${inSet ? "" : "btn-primary"}" data-finder-pick="${idx}" ${inSet ? "disabled" : ""} style="min-height:30px;padding:3px 10px;flex-shrink:0;">
                    ${inSet ? "✓ जोड़ा गया" : "+ जोड़ें"}
                  </button>
                </div>
              `;
            })
            .join("")
        : `<div style="font-size:0.84rem;color:var(--text-muted);padding:8px;">कोई प्रश्न नहीं मिला।</div>`;

      wrap.querySelectorAll("[data-finder-pick]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-finder-pick"));
          const hit = lastMatches[idx];
          if (!hit || typeof o.onAddQuestions !== "function") return;
          if (o.onAddQuestions([hit.q])) renderMatches();
        });
      });
    }

    const triggerDirectIdAdd = () => {
      const raw = document.getElementById("finderDirectIdInp")?.value || "";
      const msgEl = document.getElementById("finderIdMsg");
      const matched = resolveDirectIdsOrQuizId(raw);
      if (!matched.length) {
        if (msgEl) {
          msgEl.style.color = "var(--danger)";
          msgEl.textContent = "कोई मान्य QID या Quiz ID (QZ-...) नहीं मिला।";
        }
        return;
      }
      if (typeof o.onAddQuestions === "function" && o.onAddQuestions(matched)) {
        document.getElementById("finderDirectIdInp").value = "";
        if (msgEl) {
          msgEl.style.color = "var(--success)";
          msgEl.textContent = `✓ ${matched.length} प्रश्न जोड़े गए।`;
        }
        renderMatches();
      }
    };

    document.getElementById("finderAddByIdBtn")?.addEventListener("click", triggerDirectIdAdd);
    document.getElementById("finderDirectIdInp")?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        triggerDirectIdAdd();
      }
    });

    document.getElementById("finderSrcSel")?.addEventListener("change", (e) => {
      finderSrc = e.target.value;
      renderMatches();
    });
    document.getElementById("finderSubSel")?.addEventListener("change", (e) => {
      finderSub = e.target.value;
      renderMatches();
    });
    let finderTimer = null;
    document.getElementById("finderSearchInp")?.addEventListener("input", (e) => {
      finderQuery = e.target.value;
      if (finderTimer) clearTimeout(finderTimer);
      finderTimer = setTimeout(renderMatches, 140);
    });
    document.getElementById("finderAddBulkBtn")?.addEventListener("click", () => {
      const existing = getExistingIdSet();
      const newMatches = lastMatches.filter(({ q }) => !existing.has(String(q.id)));
      if (!newMatches.length || typeof o.onAddQuestions !== "function") return;
      if (o.onAddQuestions(newMatches.map((x) => x.q))) renderMatches();
    });

    renderMatches();
    return { refreshMatches: renderMatches };
  }

  function openSaveSetModal(opts) {
    ensureCustomQuizStores();
    const qs = Array.isArray(opts && opts.questions) ? opts.questions : [];
    if (!qs.length) {
      showToast("सेव करने के लिए कम से कम 1 प्रश्न होना आवश्यक है।");
      return;
    }
    const existingSets = state.progress.savedQuizSets || [];
    const defaultName = (opts && opts.name) || `Custom Set (${qs.length} Qs)`;
    const defaultCat = (opts && opts.category) || DEFAULT_SAVED_SET_CATEGORIES[0];
    const cfg = (opts && opts.config) || {};
    let mode = opts && opts.preferExisting && existingSets.length ? "existing" : "new";

    document.getElementById("photoModalTitle").textContent = "🔖 Saved Set में सेव करें";
    const body = document.getElementById("photoModalBody");
    body.innerHTML = `
      <p style="margin-top:0;font-size:0.86rem;color:var(--text-muted);">
        <strong>${qs.length} प्रश्न</strong> चुने गए हैं — इन्हें नए सेट में सेव करें या मौजूदा सेट में जोड़ें।
      </p>
      ${
        existingSets.length
          ? `<div class="filter-pill-row" style="margin:10px 0;">
              <button type="button" class="settings-tab-btn ${mode === "new" ? "active" : ""}" id="saveModeNewBtn">+ नया सेट बनाएँ</button>
              <button type="button" class="settings-tab-btn ${mode === "existing" ? "active" : ""}" id="saveModeExistingBtn">मौजूदा सेट में जोड़ें (${existingSets.length})</button>
            </div>`
          : ""
      }
      <div id="saveExistingSetWrap" class="${mode === "existing" ? "" : "hidden"}">
        <label class="field-label">किस सेट में जोड़ें?
          <select id="saveExistingSetSel" class="field-select">
            ${existingSets.map((s) => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.name)} [${escapeHtml(s.category || "Practice")}] (${(s.questionIds || []).length} Qs)</option>`).join("")}
          </select>
        </label>
      </div>
      <div id="saveNewSetWrap" class="${mode === "new" ? "" : "hidden"}">
        <label class="field-label" style="margin-top:6px;">सेट का नाम (Set Name) *
          <input type="text" id="saveSetNameInp" class="field-input" value="${escapeHtml(defaultName)}" placeholder="जैसे: PYQ Micrometer Collection" />
        </label>
        <label class="field-label" style="margin-top:10px;">Category *
          <select id="saveSetCatSel" class="field-select">
            ${renderCategorySelectOptionsHtml(defaultCat)}
          </select>
        </label>
        <div id="saveSetNewCatWrap" class="hidden" style="margin-top:8px;">
          <label class="field-label">नई Custom Category का नाम *
            <input type="text" id="saveSetNewCatInp" class="field-input" placeholder="जैसे: PYQ Special, Viva Revision..." />
          </label>
        </div>
      </div>
      <div id="saveSetErr" style="font-size:0.83rem;color:var(--danger);margin-top:8px;"></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
        <button type="button" class="btn btn-primary btn-sm" id="confirmSaveSetBtn">${IC.check} सेव करें</button>
        <button type="button" class="btn btn-sm" id="cancelSaveSetBtn">रद्द करें</button>
      </div>
    `;

    const existingWrap = document.getElementById("saveExistingSetWrap");
    const newWrap = document.getElementById("saveNewSetWrap");
    const btnNew = document.getElementById("saveModeNewBtn");
    const btnEx = document.getElementById("saveModeExistingBtn");
    const errEl = document.getElementById("saveSetErr");
    const clearErr = () => { if (errEl) errEl.textContent = ""; };

    const syncMode = (nextMode) => {
      mode = nextMode;
      clearErr();
      if (existingWrap) existingWrap.classList.toggle("hidden", mode !== "existing");
      if (newWrap) newWrap.classList.toggle("hidden", mode !== "new");
      if (btnNew) btnNew.classList.toggle("active", mode === "new");
      if (btnEx) btnEx.classList.toggle("active", mode === "existing");
    };
    btnNew?.addEventListener("click", () => syncMode("new"));
    btnEx?.addEventListener("click", () => syncMode("existing"));

    const resolveCategory = bindCategoryPickerPair("saveSetCatSel", "saveSetNewCatWrap", "saveSetNewCatInp");
    document.getElementById("saveSetNameInp")?.addEventListener("input", clearErr);
    document.getElementById("saveSetNewCatInp")?.addEventListener("input", clearErr);
    document.getElementById("saveSetCatSel")?.addEventListener("change", clearErr);
    document.getElementById("cancelSaveSetBtn")?.addEventListener("click", () => closePhotoModal(true));

    const handleConfirmSave = () => {
      if (mode === "existing") {
        const sid = document.getElementById("saveExistingSetSel")?.value;
        const target = state.progress.savedQuizSets.find((s) => String(s.id) === String(sid));
        if (!target) {
          if (errEl) errEl.textContent = "कृपया एक मान्य सेट चुनें।";
          return;
        }
        const added = addQuestionIdsToSavedSet(target, qs.map((q) => q.id));
        saveProgress();
        closePhotoModal(true);
        selectedSavedSetCategory = target.category || "ALL";
        if (opts && typeof opts.onSaved === "function") opts.onSaved(target);
        if (state.view === "quiz" && !state.quiz) renderQuizHome(document.getElementById("mainContent"));
        showToast(added ? `✅ "${target.name}" (${target.category}) में ${added} प्रश्न जोड़े गए!` : `ये सभी प्रश्न पहले से "${target.name}" में मौजूद हैं।`);
        return;
      }

      const nameVal = (document.getElementById("saveSetNameInp")?.value || "").trim();
      const catPreview = resolveCategory(false);
      if (!nameVal) {
        if (errEl) errEl.textContent = "⚠️ कृपया Saved Set का नाम लिखें।";
        document.getElementById("saveSetNameInp")?.focus();
        return;
      }
      if (!catPreview) {
        if (errEl) errEl.textContent = "⚠️ कृपया Custom Category का नाम लिखें।";
        document.getElementById("saveSetNewCatInp")?.focus();
        return;
      }
      const catVal = resolveCategory(true);
      const uniqueIds = Array.from(new Map(qs.map((q) => [String(q.id), q.id])).values());
      const newSet = {
        id: `SET_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        name: nameVal,
        category: catVal,
        questionIds: uniqueIds,
        config: {
          timerOn: cfg.timerOn !== false,
          timerMin: Number(cfg.timerMin) || Math.max(5, uniqueIds.length),
          marksCorrect: Number(cfg.marksCorrect) || 1,
          negMarks: Number(cfg.negMarks) || 0,
          hintsEnabled: cfg.hintsEnabled !== false,
          instantFeedback: Boolean(cfg.instantFeedback)
        },
        createdAt: Date.now(),
        updatedAt: Date.now()
      };
      state.progress.savedQuizSets.unshift(newSet);
      saveProgress();
      closePhotoModal(true);
      selectedSavedSetCategory = catVal;
      if (opts && typeof opts.onSaved === "function") opts.onSaved(newSet);
      if (state.view === "quiz" && !state.quiz) {
        renderQuizHome(document.getElementById("mainContent"));
      }
      showToast(`✅ "${nameVal}" (${catVal}) Saved Sets में सेव हो गया!`);
    };

    document.getElementById("confirmSaveSetBtn")?.addEventListener("click", handleConfirmSave);
    [document.getElementById("saveSetNameInp"), document.getElementById("saveSetNewCatInp")].forEach((inp) => {
      inp?.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          handleConfirmSave();
        }
      });
    });
    showPhotoModalDialog();
  }

  function openEditSavedSetModal(setId, onUpdated, initialDraft) {
    ensureCustomQuizStores();
    const setObj = state.progress.savedQuizSets.find((s) => String(s.id) === String(setId));
    if (!setObj) return;

    const draft = initialDraft
      ? {
          name: initialDraft.name,
          category: initialDraft.category,
          questionIds: [...(initialDraft.questionIds || [])],
          config: { ...(initialDraft.config || {}) }
        }
      : {
          name: setObj.name,
          category: setObj.category || DEFAULT_SAVED_SET_CATEGORIES[0],
          questionIds: [...(setObj.questionIds || [])],
          config: { ...(setObj.config || {}) }
        };

    document.getElementById("photoModalTitle").textContent = "✏️ Saved Set संपादित करें";
    const body = document.getElementById("photoModalBody");

    function renderEditModalBody() {
      const resolvedQs = resolveQuestionsByIds(draft.questionIds || []);
      const cfg = draft.config || {};
      const timerLabel = cfg.timerOn !== false ? `${Number(cfg.timerMin) || 15} मिनट` : "No Timer";
      const markLabel = `+${Number(cfg.marksCorrect) || 1} / ${Number(cfg.negMarks) ? `-${Number(cfg.negMarks)}` : "0"}`;

      body.innerHTML = `
        <div class="control-grid" style="margin-top:0;">
          <label class="field-label">सेट का नाम (Set Name) *
            <input type="text" id="editSetNameInp" class="field-input" value="${escapeHtml(draft.name)}" />
          </label>
          <label class="field-label">Category *
            <select id="editSetCatSel" class="field-select">
              ${renderCategorySelectOptionsHtml(draft.category || DEFAULT_SAVED_SET_CATEGORIES[0])}
            </select>
          </label>
        </div>
        <div id="editSetNewCatWrap" class="hidden" style="margin-bottom:8px;">
          <label class="field-label">नई Custom Category का नाम *
            <input type="text" id="editSetNewCatInp" class="field-input" placeholder="नई Custom Category लिखें..." />
          </label>
        </div>

        <details class="cq-adv-details">
          <summary>
            <span>⚙️ टाइमर व मार्किंग सेटिंग्स</span>
            <span class="meta-pill-muted">${timerLabel} • ${markLabel}${cfg.instantFeedback ? " • Instant" : ""}</span>
          </summary>
          <div class="control-grid" style="margin-top:4px;">
            <label class="field-label">टाइमर (Timer)
              <select id="editSetTimerOnSel" class="field-select">
                <option value="1" ${cfg.timerOn !== false ? "selected" : ""}>Timer ON</option>
                <option value="0" ${cfg.timerOn === false ? "selected" : ""}>No Timer</option>
              </select>
            </label>
            <label class="field-label">समय (मिनट)
              <input type="number" id="editSetTimerMinInp" class="field-input" min="1" max="180" value="${Number(cfg.timerMin) || 15}" />
            </label>
            <label class="field-label">सही अंक (Marks/Q)
              <select id="editSetMarksSel" class="field-select">
                <option value="1" ${(!cfg.marksCorrect || Number(cfg.marksCorrect) === 1) ? "selected" : ""}>+1 Mark (NIMI Drill)</option>
                <option value="2" ${Number(cfg.marksCorrect) === 2 ? "selected" : ""}>+2 Marks (NCVT CBT)</option>
                <option value="4" ${Number(cfg.marksCorrect) === 4 ? "selected" : ""}>+4 Marks</option>
              </select>
            </label>
            <label class="field-label">Negative Marking
              <select id="editSetNegSel" class="field-select">
                <option value="0" ${!cfg.negMarks ? "selected" : ""}>0 (No Negative)</option>
                <option value="0.25" ${Number(cfg.negMarks) === 0.25 ? "selected" : ""}>-0.25</option>
                <option value="0.33" ${Number(cfg.negMarks) === 0.33 ? "selected" : ""}>-0.33</option>
                <option value="0.5" ${Number(cfg.negMarks) === 0.5 ? "selected" : ""}>-0.50</option>
                <option value="1" ${Number(cfg.negMarks) === 1 ? "selected" : ""}>-1.00</option>
              </select>
            </label>
          </div>
          <div class="chip-row" style="margin-bottom:10px;">
            <label class="check-chip">
              <input type="checkbox" id="editSetHintsChk" ${cfg.hintsEnabled !== false ? "checked" : ""} />
              <span>${IC.bulb} Hints उपलब्ध</span>
            </label>
            <label class="check-chip">
              <input type="checkbox" id="editSetInstantChk" ${cfg.instantFeedback ? "checked" : ""} />
              <span>${IC.zap} Instant Feedback</span>
            </label>
          </div>
        </details>

        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin:10px 0 6px;">
          <strong>सेट के प्रश्न (<span id="editSetQCount">${resolvedQs.length}</span>)</strong>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm" id="editSetFindFromBankBtn">${IC.search} Bank / ID से जोड़ें</button>
            <button type="button" class="btn btn-sm" id="editSetAddCustomQBtn">${IC.plus} नया प्रश्न लिखें</button>
          </div>
        </div>
        <div id="editSetFinderWrap" class="hidden" style="margin-bottom:10px;padding:10px;border:1px solid var(--border);border-radius:10px;"></div>
        <div id="editSetQuestionsWrap" style="display:flex;flex-direction:column;gap:6px;max-height:220px;overflow-y:auto;"></div>
        <div id="editSetErr" style="font-size:0.83rem;color:var(--danger);margin-top:8px;"></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
          <button type="button" class="btn btn-primary btn-sm" id="saveEditSetBtn">${IC.check} बदलाव सेव करें</button>
          <button type="button" class="btn btn-sm" id="cancelEditSetBtn">रद्द करें</button>
        </div>
      `;

      function renderSetQuestionsList() {
        const listQs = resolveQuestionsByIds(draft.questionIds || []);
        const cntEl = document.getElementById("editSetQCount");
        if (cntEl) cntEl.textContent = String(listQs.length);
        const listEl = document.getElementById("editSetQuestionsWrap");
        if (!listEl) return;
        listEl.innerHTML = listQs.length
          ? listQs
              .map(
                (q, qi) => `
              <div class="saved-q-pick-row">
                <div style="min-width:0;flex:1;">
                  <span class="badge badge-blue" style="margin-right:4px;">Q${qi + 1} • ${escapeHtml(q.subject)}</span>
                  ${q.custom ? `<span class="badge badge-purple" style="margin-right:4px;">Custom</span>` : ""}
                  <span>${escapeHtml(q.q.length > 90 ? q.q.slice(0, 90) + "…" : q.q)}</span>
                </div>
                <button type="button" class="btn btn-sm" data-rm-set-qid="${escapeHtml(String(q.id))}" title="सेट से हटाएँ" style="min-height:28px;padding:2px 8px;">✕</button>
              </div>
            `
              )
              .join("")
          : `<div style="font-size:0.84rem;color:var(--text-muted);">इस सेट में अभी कोई प्रश्न नहीं है — ऊपर "+ नया प्रश्न लिखें" या "Bank / ID से जोड़ें" उपयोग करें।</div>`;
        listEl.querySelectorAll("[data-rm-set-qid]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const rmId = btn.getAttribute("data-rm-set-qid");
            draft.questionIds = (draft.questionIds || []).filter((id) => String(id) !== String(rmId));
            renderSetQuestionsList();
            if (finderApi) finderApi.refreshMatches();
          });
        });
      }

      let finderApi = null;
      renderSetQuestionsList();

      const resolveCat = bindCategoryPickerPair("editSetCatSel", "editSetNewCatWrap", "editSetNewCatInp");
      const errEl = document.getElementById("editSetErr");
      const clearErr = () => { if (errEl) errEl.textContent = ""; };
      document.getElementById("editSetNameInp")?.addEventListener("input", clearErr);
      document.getElementById("editSetNewCatInp")?.addEventListener("input", clearErr);
      document.getElementById("editSetCatSel")?.addEventListener("change", clearErr);

      const snapshotDraftEdits = () => {
        const draftName = (document.getElementById("editSetNameInp")?.value || "").trim();
        const draftCat = resolveCat(false);
        if (draftName) draft.name = draftName;
        if (draftCat) draft.category = draftCat;
        draft.config = {
          timerOn: document.getElementById("editSetTimerOnSel")?.value === "1",
          timerMin: Math.min(180, Math.max(1, Number(document.getElementById("editSetTimerMinInp")?.value) || 15)),
          marksCorrect: Number(document.getElementById("editSetMarksSel")?.value) || 1,
          negMarks: Number(document.getElementById("editSetNegSel")?.value) || 0,
          hintsEnabled: Boolean(document.getElementById("editSetHintsChk")?.checked),
          instantFeedback: Boolean(document.getElementById("editSetInstantChk")?.checked)
        };
      };

      document.getElementById("cancelEditSetBtn")?.addEventListener("click", () => closePhotoModal(true));
      document.getElementById("editSetFindFromBankBtn")?.addEventListener("click", () => {
        const finderWrap = document.getElementById("editSetFinderWrap");
        if (!finderWrap) return;
        const opening = finderWrap.classList.contains("hidden");
        finderWrap.classList.toggle("hidden", !opening);
        if (opening) {
          finderApi = renderQuestionFinderPanel(finderWrap, {
            getExistingIds: () => new Set((draft.questionIds || []).map(String)),
            onAddQuestions: (qsToAdd) => {
              const seen = new Set(draft.questionIds.map(String));
              let added = 0;
              qsToAdd.forEach((q) => {
                if (!seen.has(String(q.id))) {
                  seen.add(String(q.id));
                  draft.questionIds.push(q.id);
                  added++;
                }
              });
              renderSetQuestionsList();
              showToast(added ? `✅ ${added} प्रश्न सूची में जोड़े गए ("बदलाव सेव करें" दबाएँ)।` : "ये प्रश्न पहले से सूची में हैं।");
              return true;
            }
          });
        }
      });
      document.getElementById("editSetAddCustomQBtn")?.addEventListener("click", () => {
        snapshotDraftEdits();
        openCustomQuizAddModal({
          targetSetId: "__NONE__",
          hideSetSelector: true,
          onDone: (savedQId) => {
            if (savedQId && !draft.questionIds.map(String).includes(String(savedQId))) {
              draft.questionIds.push(savedQId);
            }
          },
          onCloseReturn: () => openEditSavedSetModal(setObj.id, onUpdated, draft)
        });
      });
      document.getElementById("saveEditSetBtn")?.addEventListener("click", () => {
        const nameVal = (document.getElementById("editSetNameInp")?.value || "").trim();
        const catPreview = resolveCat(false);
        if (!nameVal) {
          if (errEl) errEl.textContent = "⚠️ कृपया सेट का नाम लिखें।";
          document.getElementById("editSetNameInp")?.focus();
          return;
        }
        if (!catPreview) {
          if (errEl) errEl.textContent = "⚠️ कृपया Custom Category का नाम लिखें।";
          document.getElementById("editSetNewCatInp")?.focus();
          return;
        }
        const catVal = resolveCat(true);
        setObj.name = nameVal;
        setObj.category = catVal;
        setObj.questionIds = [...draft.questionIds];
        setObj.config = {
          timerOn: document.getElementById("editSetTimerOnSel")?.value === "1",
          timerMin: Math.min(180, Math.max(1, Number(document.getElementById("editSetTimerMinInp")?.value) || 15)),
          marksCorrect: Number(document.getElementById("editSetMarksSel")?.value) || 1,
          negMarks: Number(document.getElementById("editSetNegSel")?.value) || 0,
          hintsEnabled: Boolean(document.getElementById("editSetHintsChk")?.checked),
          instantFeedback: Boolean(document.getElementById("editSetInstantChk")?.checked)
        };
        setObj.updatedAt = Date.now();
        saveProgress();
        closePhotoModal(true);
        if (onUpdated) onUpdated();
        showToast(`✅ "${nameVal}" अपडेट हो गया!`);
      });
    }

    renderEditModalBody();
    showPhotoModalDialog();
  }

  function openCustomQuizAddModal(opts) {
    ensureCustomQuizStores();
    const o = opts || {};
    const editId = o.editQuestionId || null;
    const editingQ = editId
      ? state.progress.customQuestions.find((q) => String(q.id) === String(editId))
      : null;

    let activeTargetSetId = o.targetSetId || (state.progress.savedQuizSets.length ? state.progress.savedQuizSets[0].id : "__NEW__");
    let modalTab = !editingQ && o.initialTab === "find" ? "find" : "write";
    let addedCountInSession = 0;
    const draftNewSet = { name: "", cat: DEFAULT_SAVED_SET_CATEGORIES[0], newCat: "" };
    const draftWrite = {
      sub: editingQ ? editingQ.subject : "TT",
      yr: editingQ ? getQuestionYear(editingQ) : (state.yearFilter === "y2" ? 2 : 1),
      topic: editingQ ? (editingQ.topic || "") : "",
      q: editingQ ? editingQ.q : "",
      opts: editingQ && Array.isArray(editingQ.options) ? [...editingQ.options] : ["", "", "", ""],
      ans: editingQ ? editingQ.ans : 0,
      hint: editingQ ? (editingQ.hint || "") : "",
      exp: editingQ ? (editingQ.exp || "") : ""
    };

    function snapshotCurrentInputs() {
      const sn = document.getElementById("cqSetNameInp");
      const sc = document.getElementById("cqSetCatSel");
      const snc = document.getElementById("cqNewCatInp");
      if (sn) draftNewSet.name = sn.value;
      if (sc) draftNewSet.cat = sc.value;
      if (snc) draftNewSet.newCat = snc.value;
      const qInp = document.getElementById("cqQuestionInp");
      if (qInp) {
        draftWrite.sub = document.getElementById("cqSubSel")?.value || draftWrite.sub;
        draftWrite.yr = Number(document.getElementById("cqYearSel")?.value) === 2 ? 2 : 1;
        draftWrite.topic = document.getElementById("cqTopicInp")?.value || "";
        draftWrite.q = qInp.value;
        draftWrite.opts = [
          document.getElementById("cqOpt0")?.value || "",
          document.getElementById("cqOpt1")?.value || "",
          document.getElementById("cqOpt2")?.value || "",
          document.getElementById("cqOpt3")?.value || ""
        ];
        draftWrite.ans = Math.min(3, Math.max(0, Number(document.getElementById("cqAnsSel")?.value) || 0));
        draftWrite.hint = document.getElementById("cqHintInp")?.value || "";
        draftWrite.exp = document.getElementById("cqExpInp")?.value || "";
      }
    }

    function closeOrReturn() {
      if (typeof o.onCloseReturn === "function") o.onCloseReturn();
      else closePhotoModal(true);
    }

    document.getElementById("photoModalTitle").textContent = editingQ
      ? "✏️ कस्टम प्रश्न संपादित करें"
      : "➕ Custom Quiz / प्रश्न जोड़ें";
    const body = document.getElementById("photoModalBody");

    function ensureTargetSetExists(resolveNewSetCatFn, errEl) {
      if (activeTargetSetId === "__NEW__") {
        const setNameInp = document.getElementById("cqSetNameInp");
        const newCatInp = document.getElementById("cqNewCatInp");
        const setName = (setNameInp?.value || "").trim();
        const catPreview = resolveNewSetCatFn(false);
        if (!setName) {
          if (errEl) errEl.textContent = "⚠️ कृपया नए Saved Set का नाम लिखें।";
          setNameInp?.focus();
          showToast("⚠️ पहले नए Set का नाम लिखें।");
          return null;
        }
        if (!catPreview) {
          if (errEl) errEl.textContent = "⚠️ कृपया नई Custom Category का नाम लिखें।";
          newCatInp?.focus();
          showToast("⚠️ पहले Custom Category का नाम लिखें।");
          return null;
        }
        const setCat = resolveNewSetCatFn(true);
        const created = {
          id: `SET_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          name: setName,
          category: setCat,
          questionIds: [],
          config: {
            timerOn: true,
            timerMin: 15,
            marksCorrect: Number(loadPrefs().quizDefaultMarks) || 1,
            negMarks: Number(loadPrefs().quizDefaultNegMarks) || 0,
            hintsEnabled: true,
            instantFeedback: false
          },
          createdAt: Date.now(),
          updatedAt: Date.now()
        };
        state.progress.savedQuizSets.unshift(created);
        activeTargetSetId = created.id;
        selectedSavedSetCategory = setCat;
        return created;
      }
      if (activeTargetSetId === "__NONE__") return false;
      return state.progress.savedQuizSets.find((s) => String(s.id) === String(activeTargetSetId)) || null;
    }

    function renderForm() {
      const sets = state.progress.savedQuizSets || [];
      const curSet = sets.find((s) => String(s.id) === String(activeTargetSetId));
      const defaultYr = draftWrite.yr;
      const qOpts = draftWrite.opts;

      const modeTabsHtml = editingQ || o.hideSetSelector
        ? ""
        : `
          <div class="filter-pill-row" style="margin-bottom:10px;">
            <button type="button" class="settings-tab-btn ${modalTab === "write" ? "active" : ""}" id="cqTabWriteBtn">✍️ नया प्रश्न लिखें</button>
            <button type="button" class="settings-tab-btn ${modalTab === "find" ? "active" : ""}" id="cqTabFindBtn">${IC.search} Bank / PYQ / ID से जोड़ें</button>
          </div>
        `;

      const setSectionHtml = editingQ || o.hideSetSelector
        ? ""
        : `
          <div style="padding:10px 12px;border-radius:10px;background:var(--surface-alt);border:1px solid var(--border);margin-bottom:10px;">
            <label class="field-label">किस Saved Set में जोड़ें?
              <select id="cqTargetSetSel" class="field-select">
                <option value="__NEW__" ${activeTargetSetId === "__NEW__" ? "selected" : ""}>+ नया Saved Set बनाएँ</option>
                ${sets.map((s) => `<option value="${escapeHtml(s.id)}" ${String(activeTargetSetId) === String(s.id) ? "selected" : ""}>${escapeHtml(s.name)} [${escapeHtml(s.category || "Practice")}] (${(s.questionIds || []).length} Qs)</option>`).join("")}
                ${modalTab === "write" ? `<option value="__NONE__" ${activeTargetSetId === "__NONE__" ? "selected" : ""}>सिर्फ Custom Bank में सेव करें (बिना Set)</option>` : ""}
              </select>
            </label>
            <div id="cqNewSetFields" class="${activeTargetSetId === "__NEW__" ? "" : "hidden"}" style="margin-top:8px;">
              <div class="control-grid" style="margin-top:0;">
                <label class="field-label">सेट का नाम (Set Name) *
                  <input type="text" id="cqSetNameInp" class="field-input" value="${escapeHtml(draftNewSet.name)}" placeholder="जैसे: मेरी PYQ + NIMI Special Quiz" />
                </label>
                <label class="field-label">Category *
                  <select id="cqSetCatSel" class="field-select">
                    ${renderCategorySelectOptionsHtml(draftNewSet.cat === "__NEW__" ? DEFAULT_SAVED_SET_CATEGORIES[0] : draftNewSet.cat)}
                  </select>
                </label>
              </div>
              <div id="cqNewCatWrap" class="${draftNewSet.cat === "__NEW__" ? "" : "hidden"}" style="margin-top:6px;">
                <label class="field-label">नई Custom Category लिखें *
                  <input type="text" id="cqNewCatInp" class="field-input" value="${escapeHtml(draftNewSet.newCat)}" placeholder="जैसे: Exam Booster, PYQ Revision..." />
                </label>
              </div>
            </div>
          </div>
        `;

      const writeBodyHtml = `
        <div class="control-grid" style="margin-top:0;">
          <label class="field-label">विषय (Subject)
            <select id="cqSubSel" class="field-select">
              <option value="TT" ${draftWrite.sub === "TT" ? "selected" : ""}>Trade Theory (TT)</option>
              <option value="ES" ${draftWrite.sub === "ES" ? "selected" : ""}>Employability Skills (ES)</option>
              <option value="WCS" ${draftWrite.sub === "WCS" ? "selected" : ""}>WCS</option>
              <option value="ED" ${draftWrite.sub === "ED" ? "selected" : ""}>Engg. Drawing (ED)</option>
            </select>
          </label>
          <label class="field-label">वर्ष (Year)
            <select id="cqYearSel" class="field-select">
              <option value="1" ${defaultYr === 1 ? "selected" : ""}>Year 1</option>
              <option value="2" ${defaultYr === 2 ? "selected" : ""}>Year 2</option>
            </select>
          </label>
          <label class="field-label">टॉपिक / टैग (Topic)
            <input type="text" id="cqTopicInp" class="field-input" value="${escapeHtml(draftWrite.topic)}" placeholder="जैसे: Micrometer, Lathe..." />
          </label>
        </div>

        <label class="field-label" style="margin-top:8px;">प्रश्न लिखें (Question) *
          <textarea id="cqQuestionInp" class="field-input cust-fc-textarea" rows="2" placeholder="जैसे: बाहरी माइक्रोमीटर (Outside Micrometer) का अल्पतमांक (Least Count) क्या होता है?">${escapeHtml(draftWrite.q)}</textarea>
        </label>

        <div class="cq-opt-grid">
          <label class="field-label">विकल्प A *
            <input type="text" id="cqOpt0" class="field-input" value="${escapeHtml(qOpts[0] || "")}" placeholder="Option A" />
          </label>
          <label class="field-label">विकल्प B *
            <input type="text" id="cqOpt1" class="field-input" value="${escapeHtml(qOpts[1] || "")}" placeholder="Option B" />
          </label>
          <label class="field-label">विकल्प C *
            <input type="text" id="cqOpt2" class="field-input" value="${escapeHtml(qOpts[2] || "")}" placeholder="Option C" />
          </label>
          <label class="field-label">विकल्प D *
            <input type="text" id="cqOpt3" class="field-input" value="${escapeHtml(qOpts[3] || "")}" placeholder="Option D" />
          </label>
        </div>

        <div class="control-grid" style="margin-top:4px;">
          <label class="field-label">सही उत्तर *
            <select id="cqAnsSel" class="field-select">
              <option value="0" ${draftWrite.ans === 0 ? "selected" : ""}>विकल्प A</option>
              <option value="1" ${draftWrite.ans === 1 ? "selected" : ""}>विकल्प B</option>
              <option value="2" ${draftWrite.ans === 2 ? "selected" : ""}>विकल्प C</option>
              <option value="3" ${draftWrite.ans === 3 ? "selected" : ""}>विकल्प D</option>
            </select>
          </label>
          <label class="field-label">Hint (वैकल्पिक)
            <input type="text" id="cqHintInp" class="field-input" value="${escapeHtml(draftWrite.hint)}" placeholder="संकेत..." />
          </label>
        </div>

        <label class="field-label" style="margin-top:6px;">सही व्याख्या (Explanation — वैकल्पिक)
          <input type="text" id="cqExpInp" class="field-input" value="${escapeHtml(draftWrite.exp)}" placeholder="क्यों सही है इसकी संक्षिप्त व्याख्या..." />
        </label>

        <div id="cqFormErr" style="font-size:0.83rem;color:var(--danger);margin-top:8px;"></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
          ${!editingQ ? `<button type="button" class="btn btn-accent btn-sm" id="cqSaveAddAnotherBtn">${IC.plus} सेव व एक और</button>` : ""}
          <button type="button" class="btn btn-primary btn-sm" id="cqSaveCloseBtn">${IC.check} ${editingQ ? "बदलाव सेव करें" : "सेव करके बंद करें"}</button>
          <button type="button" class="btn btn-sm" id="cqCancelBtn">${typeof o.onCloseReturn === "function" ? `${ICON_PREV} वापस सेट पर` : "बंद करें"}</button>
        </div>
      `;

      const findBodyHtml = `
        <div id="cqFormErr" style="font-size:0.83rem;color:var(--danger);margin-bottom:8px;"></div>
        <div id="cqBankFinderWrap"></div>
        <div style="display:flex;justify-content:flex-end;margin-top:12px;">
          <button type="button" class="btn btn-primary btn-sm" id="cqFinderDoneBtn">${IC.check} ${typeof o.onCloseReturn === "function" ? "वापस सेट पर" : "हो गया"}</button>
        </div>
      `;

      body.innerHTML = `
        <div id="cqAddedBanner" class="callout tip ${addedCountInSession > 0 ? "" : "hidden"}" style="margin-top:0;margin-bottom:10px;">
          ${addedCountInSession > 0 ? `✅ <strong>${addedCountInSession} प्रश्न</strong> सेव हो चुके हैं${curSet ? ` ("${escapeHtml(curSet.name)}")` : ""}।` : ""}
        </div>
        ${modeTabsHtml}
        ${setSectionHtml}
        ${modalTab === "find" && !editingQ ? findBodyHtml : writeBodyHtml}
      `;

      let finderCtrl = null;
      const errEl = document.getElementById("cqFormErr");
      const clearErr = () => { if (errEl) errEl.textContent = ""; };

      document.getElementById("cqTabWriteBtn")?.addEventListener("click", () => {
        snapshotCurrentInputs();
        modalTab = "write";
        renderForm();
      });
      document.getElementById("cqTabFindBtn")?.addEventListener("click", () => {
        snapshotCurrentInputs();
        modalTab = "find";
        if (activeTargetSetId === "__NONE__") {
          activeTargetSetId = state.progress.savedQuizSets.length ? state.progress.savedQuizSets[0].id : "__NEW__";
        }
        renderForm();
      });

      const targetSel = document.getElementById("cqTargetSetSel");
      const newSetWrap = document.getElementById("cqNewSetFields");
      let resolveNewSetCat = () => DEFAULT_SAVED_SET_CATEGORIES[0];
      if (targetSel && newSetWrap) {
        const catSelEl = document.getElementById("cqSetCatSel");
        if (catSelEl && draftNewSet.cat === "__NEW__") catSelEl.value = "__NEW__";
        resolveNewSetCat = bindCategoryPickerPair("cqSetCatSel", "cqNewCatWrap", "cqNewCatInp");
        document.getElementById("cqSetNameInp")?.addEventListener("input", clearErr);
        document.getElementById("cqNewCatInp")?.addEventListener("input", clearErr);
        document.getElementById("cqSetCatSel")?.addEventListener("change", clearErr);
        targetSel.addEventListener("change", () => {
          activeTargetSetId = targetSel.value;
          clearErr();
          newSetWrap.classList.toggle("hidden", activeTargetSetId !== "__NEW__");
          if (finderCtrl) finderCtrl.refreshMatches();
        });
      }

      if (modalTab === "find" && !editingQ) {
        document.getElementById("cqFinderDoneBtn")?.addEventListener("click", closeOrReturn);
        finderCtrl = renderQuestionFinderPanel(document.getElementById("cqBankFinderWrap"), {
          getExistingIds: () => {
            const target = state.progress.savedQuizSets.find((s) => String(s.id) === String(activeTargetSetId));
            return new Set((target && target.questionIds ? target.questionIds : []).map(String));
          },
          onAddQuestions: (qsToAdd) => {
            clearErr();
            const targetSet = ensureTargetSetExists(resolveNewSetCat, errEl);
            if (!targetSet) return false;
            const added = addQuestionIdsToSavedSet(targetSet, qsToAdd.map((q) => q.id));
            addedCountInSession += added;
            saveProgress();
            const banner = document.getElementById("cqAddedBanner");
            if (banner && addedCountInSession > 0) {
              banner.classList.remove("hidden");
              banner.innerHTML = `✅ <strong>${addedCountInSession} प्रश्न</strong> सेव हो चुके हैं ("${escapeHtml(targetSet.name)}")।`;
            }
            if (typeof o.onDone === "function") o.onDone(null, targetSet);
            if (state.view === "quiz" && !state.quiz) {
              renderQuizHome(document.getElementById("mainContent"));
            }
            showToast(added ? `✅ "${targetSet.name}" (${targetSet.category}) में ${added} प्रश्न जोड़े गए!` : `ये प्रश्न पहले से "${targetSet.name}" में हैं।`);
            if (newSetWrap && activeTargetSetId !== "__NEW__") {
              newSetWrap.classList.add("hidden");
            }
            if (targetSel) {
              let opt = Array.from(targetSel.options).find((item) => item.value === targetSet.id);
              if (!opt) {
                opt = document.createElement("option");
                opt.value = targetSet.id;
                targetSel.insertBefore(opt, targetSel.options[1] || null);
              }
              opt.textContent = `${targetSet.name} [${targetSet.category}] (${targetSet.questionIds.length} Qs)`;
              targetSel.value = targetSet.id;
            }
            return true;
          }
        });
        return;
      }

      document.getElementById("cqCancelBtn")?.addEventListener("click", closeOrReturn);
      ["cqQuestionInp", "cqOpt0", "cqOpt1", "cqOpt2", "cqOpt3"].forEach((id) => {
        document.getElementById(id)?.addEventListener("input", clearErr);
      });

      function saveEntry(keepAddingAnother) {
        clearErr();
        const qTxt = (document.getElementById("cqQuestionInp")?.value || "").trim();
        const o0 = (document.getElementById("cqOpt0")?.value || "").trim();
        const o1 = (document.getElementById("cqOpt1")?.value || "").trim();
        const o2 = (document.getElementById("cqOpt2")?.value || "").trim();
        const o3 = (document.getElementById("cqOpt3")?.value || "").trim();

        if (!qTxt || !o0 || !o1 || !o2 || !o3) {
          if (errEl) errEl.textContent = "⚠️ कृपया प्रश्न और चारों विकल्प (A, B, C, D) भरें।";
          return;
        }

        let targetSet = null;
        if (!editingQ) {
          const resSet = ensureTargetSetExists(resolveNewSetCat, errEl);
          if (resSet === null) return;
          targetSet = resSet || null;
        }

        const sub = document.getElementById("cqSubSel")?.value || "TT";
        const yr = Number(document.getElementById("cqYearSel")?.value) === 2 ? 2 : 1;
        const topicRaw = (document.getElementById("cqTopicInp")?.value || "").trim();
        const topicFinal = topicRaw || (targetSet && targetSet.category) || "Custom";
        const ans = Math.min(3, Math.max(0, Number(document.getElementById("cqAnsSel")?.value) || 0));
        const hintTxt = (document.getElementById("cqHintInp")?.value || "").trim();
        const expTxt = (document.getElementById("cqExpInp")?.value || "").trim();

        let savedQId = editingQ ? editingQ.id : `CQ_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
        if (editingQ) {
          editingQ.subject = sub;
          editingQ.year = yr;
          editingQ.topic = topicFinal;
          editingQ.q = qTxt;
          editingQ.options = [o0, o1, o2, o3];
          editingQ.ans = ans;
          editingQ.hint = hintTxt;
          editingQ.exp = expTxt || `सही उत्तर विकल्प (${String.fromCharCode(65 + ans)}) है।`;
          editingQ.custom = true;
          editingQ.examYear = "Custom";
          editingQ.examTag = "My Question";
        } else {
          state.progress.customQuestions.unshift({
            id: savedQId,
            subject: sub,
            topic: topicFinal,
            year: yr,
            examYear: "Custom",
            examTag: "My Question",
            q: qTxt,
            options: [o0, o1, o2, o3],
            ans,
            hint: hintTxt,
            exp: expTxt || `सही उत्तर विकल्प (${String.fromCharCode(65 + ans)}) है।`,
            custom: true,
            createdAt: Date.now()
          });
          if (targetSet) {
            addQuestionIdsToSavedSet(targetSet, [savedQId]);
          }
        }

        saveProgress();
        if (typeof o.onDone === "function") o.onDone(savedQId, targetSet);
        const switchedToMix = (yr === 2 && state.yearFilter === "y1") || (yr === 1 && state.yearFilter === "y2");
        if (switchedToMix) {
          setYearFilterAndRefresh("mix");
        } else if (state.view === "quiz" && !state.quiz) {
          renderQuizHome(document.getElementById("mainContent"));
        }

        if (keepAddingAnother && !editingQ) {
          addedCountInSession++;
          draftWrite.q = "";
          draftWrite.opts = ["", "", "", ""];
          draftWrite.hint = "";
          draftWrite.exp = "";
          renderForm();
          setTimeout(() => document.getElementById("cqQuestionInp")?.focus(), 20);
          showToast("✅ प्रश्न सेव हो गया! अगला प्रश्न जोड़ें।");
        } else {
          closeOrReturn();
          showToast(
            editingQ
              ? "✅ कस्टम प्रश्न अपडेट हो गया!"
              : switchedToMix
                ? "✅ प्रश्न सेव हो गया (दिखाने हेतु सत्र Mix किया गया)!"
                : "✅ कस्टम प्रश्न सेव हो गया!"
          );
        }
      }

      document.getElementById("cqSaveAddAnotherBtn")?.addEventListener("click", () => saveEntry(true));
      document.getElementById("cqSaveCloseBtn")?.addEventListener("click", () => saveEntry(false));
    }

    renderForm();
    showPhotoModalDialog({ onCloseReturn: typeof o.onCloseReturn === "function" ? o.onCloseReturn : null });
  }

  // ==================== MANUAL QUIZ BUILDER & CBT ENGINE ====================
  function renderQuizHome(container) {
    if (state.quiz) {
      renderActiveQuiz(container);
      return;
    }

    const b = state.builder;
    if (!Array.isArray(b.chapters)) b.chapters = [];
    const bank = getQuizBuilderBank(b.source);
    const pyqLen = getPyqBank().length;
    const subNames = { TT: "Trade Theory", ES: "Employability Skills", WCS: "WCS", ED: "Engg. Drawing" };
    const availBySub = {
      TT: bank.filter((q) => q.subject === "TT").length,
      ES: bank.filter((q) => q.subject === "ES").length,
      WCS: bank.filter((q) => q.subject === "WCS").length,
      ED: bank.filter((q) => q.subject === "ED").length
    };
    const allChapters = getVisibleChaptersFlat();
    b.chapters = b.chapters.filter((cid) => {
      const ch = allChapters.find((c) => c.id === cid);
      return ch && b.subjects.includes(normalizeQuizSubjectId(ch.subjectId));
    });
    const selectedPool = getBuilderFilteredPool(bank, b);
    const poolAvailBySub = {
      TT: selectedPool.filter((q) => q.subject === "TT").length,
      ES: selectedPool.filter((q) => q.subject === "ES").length,
      WCS: selectedPool.filter((q) => q.subject === "WCS").length,
      ED: selectedPool.filter((q) => q.subject === "ED").length
    };
    const pickerChapters = allChapters.filter((c) => b.subjects.includes(normalizeQuizSubjectId(c.subjectId)));
    const allTopics = ["ALL", ...Array.from(new Set(bank.filter((q) => b.subjects.includes(q.subject) && q.topic).map((q) => String(q.topic).trim()).filter(Boolean)))];
    if (!allTopics.includes(b.topic)) b.topic = "ALL";
    const chQuery = (b.chapterSearch || "").trim().toLowerCase();

    function renderChapterPickerListHtml(items) {
      if (!items.length) {
        return `<div style="padding:10px;font-size:0.84rem;color:var(--text-muted);">कोई अध्याय नहीं मिला।</div>`;
      }
      return items
        .map((c) => {
          const isChk = b.chapters.includes(c.id);
          return `
            <label class="ch-picker-item ${isChk ? "checked" : ""}">
              <input type="checkbox" data-picker-ch="${escapeHtml(c.id)}" ${isChk ? "checked" : ""} />
              <span><strong>${escapeHtml(c.subjectId)}:</strong> ${escapeHtml(c.title)}</span>
            </label>
          `;
        })
        .join("");
    }
    const visiblePickerChapters = chQuery
      ? pickerChapters.filter((c) => `${c.subjectId} ${c.title}`.toLowerCase().includes(chQuery))
      : pickerChapters;

    const y1Presets = [
      { key: "FULL_MOCK", title: "Full NIMI CBT Mock (75 Qs | 150 Marks)", desc: "38 TT + 25 ES + 6 WCS + 6 ED • 120 मिनट • कोई Negative Marking नहीं", primary: true },
      { key: "AITT_SET_1", title: "Official AITT Paper Set-1 (75 Qs)", desc: "आधिकारिक DGT/NIMI Set-1 (Bilingual + Figures)" },
      { key: "AITT_SET_2", title: "Official AITT Paper Set-2 (75 Qs)", desc: "आधिकारिक DGT/NIMI Set-2 (Bilingual + Figures)" },
      { key: "AITT_SET_3", title: "Official AITT Paper Set-3 (75 Qs)", desc: "आधिकारिक DGT/NIMI Set-3 (Bilingual + Figures)" },
      { key: "PYQ_FULL_MOCK", title: `CBT PYQ Bank Mock (75 Qs)`, desc: `अलग PYQ प्रैक्टिस बैंक (${pyqLen} Qs) से 38 TT + 25 ES + 6 WCS + 6 ED` },
      { key: "PYQ_TT", title: "PYQ Bank — Trade Theory (240 Qs)", desc: "अलग PYQ संग्रह से सभी Fitter Theory प्रश्न (डायग्राम सहित)" },
      { key: "PYQ_ES", title: "PYQ Bank — Employability Skills (210 Qs)", desc: "अलग PYQ संग्रह से सभी ES 1st Year CBT प्रश्न" },
      { key: "PYQ_WCS", title: "PYQ Bank — WCS + Engg. Drawing (59 Qs)", desc: "अलग PYQ संग्रह से 34 WCS + 25 ED प्रश्न (डायग्राम सहित)" },
      { key: "TT", title: "Year 1 Bank — Trade Theory", desc: `मुख्य बैंक के Year 1 TT प्रश्न` },
      { key: "ES", title: "Year 1 Bank — Employability Skills", desc: `मुख्य बैंक के Year 1 ES प्रश्न` },
      { key: "WCS", title: "Year 1 Bank — WCS + Engg. Drawing", desc: `मुख्य बैंक के Year 1 WCS व ED प्रश्न` }
    ];
    const y2Count = getQuestionBank().filter((q) => getQuestionYear(q) === 2).length;
    const y2Presets = [
      { key: "Y2_FULL", title: `Year 2 Complete Practice Mock (${y2Count} Qs)`, desc: "Year 2 के सभी TT, ES, WCS, ED व Practical प्रश्नों का संयुक्त अभ्यास टेस्ट", primary: true },
      { key: "Y2_TT", title: "Year 2 — Trade Theory & Practical (TT2/PR2)", desc: "Keys, Cotters, Sine Bar, Lapping, Pipes, Valves, Jigs, Gears व CNC" },
      { key: "Y2_ES", title: "Year 2 — Employability Skills (ES2)", desc: "NAPS/NAC, Shift Handover, Fixed Cost, Industry 4.0, Marketing 4Ps व GeM" },
      { key: "Y2_WCS", title: "Year 2 — WCS + Engg. Drawing", desc: "Centre of Gravity, Stress/Strain, α:β:γ, Knuckle Joint व Surface Roughness" }
    ];
    const presetBtns =
      state.yearFilter === "y2"
        ? y2Presets
        : state.yearFilter === "mix"
          ? [...y2Presets, ...y1Presets]
          : y1Presets;

    const pctSum = b.subjects.reduce((acc, s) => acc + Math.max(0, Number(b.pct[s]) || 0), 0);
    const distDetailHtml =
      b.distMode === "pct"
        ? `
        <div class="control-grid">
          ${["TT", "ES", "WCS", "ED"]
            .filter((s) => b.subjects.includes(s))
            .map(
              (s) => `
            <label class="field-label">${subNames[s]} % (फ़िल्टर उपलब्ध: ${poolAvailBySub[s]})
              <input type="number" class="field-input" data-pct-sub="${s}" min="0" max="100" value="${Number(b.pct[s]) || 0}" />
            </label>
          `
            )
            .join("")}
        </div>
        <div style="font-size:0.82rem;color:var(--text-muted);">कुल प्रतिशत: <strong id="bldPctSumVal">${pctSum}%</strong> (अनुपात स्वतः समायोजित होगा)</div>
      `
        : b.distMode === "count"
        ? `
        <div class="control-grid">
          ${["TT", "ES", "WCS", "ED"]
            .filter((s) => b.subjects.includes(s))
            .map(
              (s) => `
            <label class="field-label">${subNames[s]} संख्या (Max ${poolAvailBySub[s]})
              <input type="number" class="field-input" data-cnt-sub="${s}" min="0" max="${poolAvailBySub[s]}" value="${Math.min(Math.max(0, Number(b.counts[s]) || 0), poolAvailBySub[s])}" />
            </label>
          `
            )
            .join("")}
        </div>
      `
        : "";

    const histList = state.progress.quizHistory || [];
    const visibleHist = (showAllQuizHistory ? histList : histList.slice(-5)).slice().reverse();
    const historyHtml = visibleHist.length
      ? visibleHist
          .map((h, revIdx) => {
            const origIdx = histList.length - 1 - revIdx;
            const qid = h.quizId || `QZ-LEG-${origIdx + 1}`;
            const savedPairs = resolveQuestionPairsByIds(h.questionIds);
            const hasSavedQs = savedPairs.length > 0;
            const wrongCount = hasSavedQs && Array.isArray(h.answers)
              ? savedPairs.filter(({ q, origIdx: qi }) => h.answers[qi] !== q.ans).length
              : 0;
            const histTier = getQuizResultTier(h.pct);
            return `
              <div class="quiz-history-item">
                <div class="quiz-history-top">
                  <div style="min-width:0;flex:1;">
                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                      <span class="badge badge-purple quiz-id-pill">${escapeHtml(qid)}</span>
                      <span class="badge ${Number(h.pct) >= 33 ? "badge-green" : "badge-red"}">${escapeHtml(String(h.pct))}%</span>
                      <span class="result-tier-badge tier-${histTier.key}">${histTier.svg} <span>${histTier.label}</span></span>
                      <span class="meta-pill-muted">${escapeHtml(h.scoreText || (h.score + "/" + h.total))} • ${escapeHtml(h.date || "")}</span>
                    </div>
                    <strong style="font-size:0.92rem;display:block;">${escapeHtml(h.label)}</strong>
                  </div>
                  <div class="quiz-history-actions">
                    ${hasSavedQs ? `<button type="button" class="btn btn-sm" data-hist-review="${origIdx}" title="उत्तर व गलतियाँ देखें">${IC.eye} समीक्षा</button>` : ""}
                    ${hasSavedQs ? `<button type="button" class="btn btn-sm btn-primary" data-hist-retake="${origIdx}" title="यही क्विज़ फिर से दें">${IC.refresh} फिर से दें</button>` : ""}
                    ${hasSavedQs && wrongCount > 0 ? `<button type="button" class="btn btn-sm btn-accent" data-hist-retry-wrong="${origIdx}" title="इस क्विज़ के केवल गलत/छोड़े प्रश्न दोहराएँ">${IC.zap} गलत (${wrongCount})</button>` : ""}
                    ${hasSavedQs ? `<button type="button" class="btn btn-sm" data-hist-addcat="${origIdx}" title="Saved Set में सेव करें">${IC.bookmark} Set+</button>` : ""}
                    <button type="button" class="btn btn-sm" data-hist-del="${origIdx}" aria-label="इतिहास से हटाएँ" title="हटाएँ">${IC.trash}</button>
                  </div>
                </div>
              </div>
            `;
          })
          .join("")
      : `<div style="color:var(--text-muted);font-size:0.9rem;">अभी कोई क्विज़ पूरा नहीं किया गया है।</div>`;

    ensureCustomQuizStores();
    const savedSets = state.progress.savedQuizSets || [];
    const customQs = state.progress.customQuestions || [];
    const savedSetCategories = getAllSavedSetCategories().filter(
      (c) =>
        isCustomSavedCategory(c) ||
        savedSets.some((s) => (s.category || "").toLowerCase() === c.toLowerCase())
    );
    if (
      selectedSavedSetCategory !== "ALL" &&
      !savedSetCategories.some((c) => c.toLowerCase() === selectedSavedSetCategory.toLowerCase())
    ) {
      selectedSavedSetCategory = "ALL";
    }
    const visibleSavedSets =
      selectedSavedSetCategory === "ALL"
        ? savedSets
        : savedSets.filter((s) => (s.category || "").toLowerCase() === selectedSavedSetCategory.toLowerCase());

    const savedSetsHtml = visibleSavedSets.length
      ? visibleSavedSets
          .map((setObj) => {
            const setQs = resolveQuestionsByIds(setObj.questionIds || []);
            const hasCustom = setQs.some((q) => q.custom);
            const cfg = setObj.config || {};
            const catLbl = setObj.category || "अभ्यास (Practice)";
            return `
              <div class="saved-set-item">
                <div class="saved-set-top">
                  <div style="min-width:0;flex:1;">
                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                      <span class="badge ${isCustomSavedCategory(catLbl) ? "badge-purple" : "badge-blue"}">${IC.tag} ${escapeHtml(catLbl)}</span>
                      <span class="badge ${setQs.length ? "badge-green" : "badge-amber"}">${setQs.length} प्रश्न</span>
                      ${hasCustom ? `<span class="badge badge-amber">Custom Qs</span>` : ""}
                      <span class="meta-pill-muted">${cfg.timerOn !== false ? `${Number(cfg.timerMin) || 15} मिनट` : "No Timer"} • +${Number(cfg.marksCorrect) || 1}${Number(cfg.negMarks) ? ` / -${Number(cfg.negMarks)}` : ""}</span>
                    </div>
                    <strong style="font-size:0.94rem;display:block;">${escapeHtml(setObj.name)}</strong>
                    ${!setQs.length ? `<div style="font-size:0.78rem;color:var(--text-muted);margin-top:2px;">खाली सेट — "+ जोड़ें" से प्रश्न डालें।</div>` : ""}
                  </div>
                  <div class="saved-set-actions">
                    <button type="button" class="btn btn-sm btn-primary" data-saved-start="${escapeHtml(setObj.id)}" ${setQs.length ? "" : "disabled"} title="यह सेट शुरू करें">${IC.play} शुरू करें</button>
                    <button type="button" class="btn btn-sm" data-saved-addq="${escapeHtml(setObj.id)}" title="इस सेट में नया या Bank का प्रश्न जोड़ें">${IC.plus} जोड़ें</button>
                    <button type="button" class="btn btn-sm" data-saved-edit="${escapeHtml(setObj.id)}" title="नाम, Category व प्रश्न बदलें">${IC.edit}</button>
                    <button type="button" class="btn btn-sm" data-saved-del="${escapeHtml(setObj.id)}" aria-label="सेट हटाएँ" title="हटाएँ">${IC.trash}</button>
                  </div>
                </div>
              </div>
            `;
          })
          .join("")
      : `<div style="color:var(--text-muted);font-size:0.88rem;">${
          savedSets.length
            ? "इस Category में अभी कोई Saved Set नहीं है।"
            : "अभी कोई Saved Set नहीं है — '+ नया Set' से बनाएँ या Custom Quiz से सेव करें।"
        }</div>`;

    const customQListHtml = customQs.length
      ? customQs
          .map((q) => {
            const ansTxt = q.options && q.options[q.ans] ? `(${String.fromCharCode(65 + q.ans)}) ${q.options[q.ans]}` : "";
            return `
              <div class="custom-q-item">
                <div class="custom-q-top">
                  <div style="min-width:0;flex:1;">
                    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:4px;">
                      <span class="badge badge-purple">${escapeHtml(q.subject)} • Y${getQuestionYear(q)}</span>
                      <span class="badge badge-blue">${escapeHtml(q.topic || "Custom")}</span>
                    </div>
                    <strong style="font-size:0.9rem;display:block;">${escapeHtml(q.q)}</strong>
                    <div style="font-size:0.8rem;color:var(--success);margin-top:3px;">उत्तर: ${escapeHtml(ansTxt)}</div>
                  </div>
                  <div class="custom-q-actions">
                    <button type="button" class="btn btn-sm" data-cq-addset="${escapeHtml(String(q.id))}" title="किसी Saved Set में जोड़ें">${IC.bookmark} Set+</button>
                    <button type="button" class="btn btn-sm" data-cq-edit="${escapeHtml(String(q.id))}" title="संपादित करें">${IC.edit}</button>
                    <button type="button" class="btn btn-sm" data-cq-del="${escapeHtml(String(q.id))}" title="हटाएँ">${IC.trash}</button>
                  </div>
                </div>
              </div>
            `;
          })
          .join("")
      : `<div style="color:var(--text-muted);font-size:0.88rem;">अभी कोई कस्टम प्रश्न नहीं जोड़ा गया है।</div>`;

    const plannedCount = getBuilderSelectedCount(b, selectedPool);
    const hasAdvFilters = b.chapters.length > 0 || b.topic !== "ALL" || b.distMode !== "auto";
    const advIsOpen = builderAdvOpen || hasAdvFilters || b.chapterPickerOpen;
    const advSummaryParts = [
      b.chapters.length ? `${b.chapters.length} अध्याय` : "सभी अध्याय",
      b.topic === "ALL" ? "सभी टॉपिक" : b.topic,
      `+${b.marksCorrect}/${b.negMarks > 0 ? `-${b.negMarks}` : "0"}`,
      b.instantFeedback ? "Instant" : null
    ].filter(Boolean);

    const tabDefs = [
      { id: "builder", label: "🛠️ Custom Quiz" },
      { id: "sets", label: `🔖 Saved Sets (${savedSets.length})` },
      { id: "mocks", label: `📝 Mock Tests & इतिहास` }
    ];

    const builderTabHtml = `
      <div class="card" style="border:2px solid var(--primary-soft);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <h2 class="title-with-icon" style="margin:0;color:var(--primary);font-size:1.15rem;">${IC.sliders} <span>Custom Quiz बनाएँ</span></h2>
          ${hasAdvFilters ? `<button type="button" class="btn btn-sm" id="resetBuilderFiltersBtn">${IC.refresh} फ़िल्टर रीसेट</button>` : ""}
        </div>

        <label class="field-label" style="margin-bottom:8px;">प्रश्न स्रोत (Source)
          <select id="bldSourceSel" class="field-select">
            <option value="official" ${b.source === "official" ? "selected" : ""}>Official NIMI &amp; AITT (${getQuizBuilderBank("official").length} Qs — ${getYearModeLabel()})</option>
            <option value="pyq" ${b.source === "pyq" ? "selected" : ""}>CBT PYQ Bank (${getQuizBuilderBank("pyq").length} Qs${state.yearFilter === "y2" ? " — केवल Year 1 में" : ` — ${getYearModeLabel()}`})</option>
            <option value="custom" ${b.source === "custom" ? "selected" : ""}>मेरे कस्टम प्रश्न (${getQuizBuilderBank("custom").length} Qs — ${getYearModeLabel()})</option>
            <option value="all" ${b.source === "all" ? "selected" : ""}>Combined All (${getQuizBuilderBank("all").length} Qs — ${getYearModeLabel()})</option>
          </select>
        </label>

        ${
          state.yearFilter === "y2" && b.source === "pyq"
            ? `<div class="callout warn" style="margin:8px 0;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                <span>CBT PYQ Bank के प्रश्न Year 1 सत्र के हैं।</span>
                <button type="button" class="btn btn-sm" id="bldSwitchMixForPyqBtn">Mix (All) पर स्विच करें</button>
              </div>`
            : ""
        }

        <div style="font-weight:700;font-size:0.86rem;margin:10px 0 4px;">विषय चुनें (Subjects):</div>
        <div class="chip-row">
          ${["TT", "ES", "WCS", "ED"]
            .map(
              (s) => `
            <label class="check-chip">
              <input type="checkbox" data-bld-sub="${s}" ${b.subjects.includes(s) ? "checked" : ""} />
              <span>${subNames[s]} (${availBySub[s]})</span>
            </label>
          `
            )
            .join("")}
        </div>

        <div class="control-grid" style="margin-bottom:4px;">
          ${
            b.distMode !== "count"
              ? `
            <label class="field-label">प्रश्नों की संख्या (Max ${selectedPool.length})
              <input type="number" id="bldTotalQ" class="field-input" min="1" max="${Math.max(1, selectedPool.length)}" value="${Math.min(Math.max(1, b.totalQ), Math.max(1, selectedPool.length))}" />
            </label>
          `
              : ""
          }
          <label class="field-label">टाइमर (Timer)
            <select id="bldTimerOn" class="field-select">
              <option value="1" ${b.timerOn ? "selected" : ""}>⏱️ Timer ON</option>
              <option value="0" ${!b.timerOn ? "selected" : ""}>♾️ No Timer</option>
            </select>
          </label>
          ${
            b.timerOn
              ? `
            <label class="field-label">समय (मिनट में)
              <input type="number" id="bldTimerMin" class="field-input" min="1" max="180" value="${b.timerMin}" />
            </label>
          `
              : ""
          }
        </div>

        <div class="builder-adv-box">
          <button type="button" class="builder-adv-toggle" id="toggleBuilderAdvBtn" aria-expanded="${advIsOpen ? "true" : "false"}">
            <span>⚙️ अध्याय, टॉपिक, विभाजन व अंक (Advanced)</span>
            <span class="builder-adv-meta">${escapeHtml(advSummaryParts.join(" • "))} ${advIsOpen ? IC.chevronDown : IC.chevronRight}</span>
          </button>
          <div class="builder-adv-body ${advIsOpen ? "" : "hidden"}" id="builderAdvBody">
            <div style="margin:10px 0 4px;">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                <span style="font-weight:700;font-size:0.84rem;">अध्याय फ़िल्टर (Optional):</span>
                ${b.chapters.length ? `<button type="button" class="btn btn-sm" id="bldClearChaptersBtn" style="min-height:28px;padding:2px 8px;font-size:0.75rem;">Clear</button>` : ""}
              </div>
              <div class="chip-row" id="bldChChipsRow">
                ${
                  b.chapters.length
                    ? b.chapters
                        .map((cid) => {
                          const chObj = allChapters.find((c) => c.id === cid);
                          const lbl = chObj ? chObj.title : cid;
                          return `<button type="button" class="check-chip" data-remove-bld-ch="${escapeHtml(cid)}" title="फ़िल्टर हटाएँ" style="background:var(--primary-soft);border-color:var(--primary);color:var(--primary);">${escapeHtml(lbl)} ✕</button>`;
                        })
                        .join("")
                    : `<span style="font-size:0.8rem;color:var(--text-muted);">सभी चुने गए विषयों के अध्याय शामिल हैं।</span>`
                }
                ${
                  pickerChapters.length
                    ? `<div class="ch-picker" id="bldChapterPicker">
                        <button type="button" class="field-select ch-picker-trigger" id="bldChapterPickerBtn" aria-expanded="${b.chapterPickerOpen ? "true" : "false"}" aria-haspopup="listbox">
                          <span>${b.chapters.length ? `+ अध्याय (${b.chapters.length})` : "+ अध्याय चुनें..."}</span>
                          ${IC.chevronDown}
                        </button>
                        <div class="ch-picker-dropdown ${b.chapterPickerOpen ? "" : "hidden"}" id="bldChapterDropdown" role="listbox" aria-multiselectable="true">
                          <div class="ch-picker-toolbar">
                            <input type="search" id="bldChSearchInp" class="field-input" value="${escapeHtml(b.chapterSearch || "")}" placeholder="अध्याय खोजें..." autocomplete="off" />
                            <button type="button" class="btn btn-sm" id="bldChDoneBtn">ठीक है</button>
                          </div>
                          <div class="ch-picker-list" id="bldChList">
                            ${renderChapterPickerListHtml(visiblePickerChapters)}
                          </div>
                        </div>
                      </div>`
                    : ""
                }
              </div>
            </div>

            <div class="control-grid">
              <label class="field-label">टॉपिक फ़िल्टर (Topic)
                <select id="bldTopicSel" class="field-select">
                  ${allTopics.map((t) => `<option value="${escapeHtml(t)}" ${b.topic === t ? "selected" : ""}>${t === "ALL" ? "सभी टॉपिक (All)" : escapeHtml(t)}</option>`).join("")}
                </select>
              </label>

              <label class="field-label">विभाजन तरीका (Distribution)
                <select id="bldDistMode" class="field-select">
                  <option value="auto" ${b.distMode === "auto" ? "selected" : ""}>Auto Mix (समानुपातिक)</option>
                  <option value="pct" ${b.distMode === "pct" ? "selected" : ""}>Subject-wise % (प्रतिशत)</option>
                  <option value="count" ${b.distMode === "count" ? "selected" : ""}>Subject-wise संख्या (Count)</option>
                </select>
              </label>

              <label class="field-label">सही अंक (Marks/Q)
                <select id="bldMarksPos" class="field-select">
                  <option value="1" ${b.marksCorrect === 1 ? "selected" : ""}>+1 Mark (NIMI Drill)</option>
                  <option value="2" ${b.marksCorrect === 2 ? "selected" : ""}>+2 Marks (NCVT CBT)</option>
                  <option value="4" ${b.marksCorrect === 4 ? "selected" : ""}>+4 Marks</option>
                </select>
              </label>

              <label class="field-label">Negative Marking
                <select id="bldMarksNeg" class="field-select">
                  <option value="0" ${b.negMarks === 0 ? "selected" : ""}>0 (No Negative)</option>
                  <option value="0.25" ${b.negMarks === 0.25 ? "selected" : ""}>-0.25</option>
                  <option value="0.33" ${b.negMarks === 0.33 ? "selected" : ""}>-0.33</option>
                  <option value="0.5" ${b.negMarks === 0.5 ? "selected" : ""}>-0.50</option>
                  <option value="1" ${b.negMarks === 1 ? "selected" : ""}>-1.00</option>
                </select>
              </label>
            </div>

            ${distDetailHtml}

            <div class="chip-row" style="margin-bottom:0;">
              <label class="check-chip">
                <input type="checkbox" id="bldHintsChk" ${b.hintsEnabled ? "checked" : ""} />
                <span>${IC.bulb} Hints</span>
              </label>
              <label class="check-chip">
                <input type="checkbox" id="bldInstantChk" ${b.instantFeedback ? "checked" : ""} />
                <span>${IC.zap} Instant Practice</span>
              </label>
            </div>
          </div>
        </div>

        <div class="builder-summary-bar">
          <div class="builder-summary-meta" id="bldLiveSummary"></div>
          <div style="display:flex;align-items:center;flex-wrap:wrap;gap:8px;">
            <button type="button" class="btn" id="saveBuilderSetBtn" ${plannedCount ? "" : "disabled"}>
              ${IC.bookmark} Set में सेव करें
            </button>
            <button type="button" class="btn btn-primary" id="startCustomQuizBtn" ${plannedCount ? "" : "disabled"}>
              ${IC.play} क्विज़ शुरू करें
            </button>
          </div>
        </div>
        ${!selectedPool.length ? `<div style="margin-top:8px;font-size:0.84rem;color:var(--danger);font-weight:600;">${b.source === "custom" ? "इस सत्र/स्रोत में अभी कस्टम प्रश्न नहीं हैं — ऊपर '+ Custom Quiz / प्रश्न जोड़ें' से जोड़ें।" : "कृपया कम से कम 1 विषय चुनें या फ़िल्टर बदलें।"}</div>` : ""}
      </div>
    `;

    const setsTabHtml = `
      <div class="card" id="savedQuizSetsCard">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <h2 class="title-with-icon" style="margin:0;font-size:1.12rem;">${IC.bookmark} <span>मेरे Saved Quiz Sets (${savedSets.length})</span></h2>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm btn-primary" id="savedCardAddCustomBtn">${IC.plus} नया Set</button>
            <button type="button" class="btn btn-sm" id="savedCardManageCatsBtn">${IC.tag} Categories</button>
          </div>
        </div>
        <div class="filter-pill-row" style="margin-bottom:10px;">
          <button type="button" class="settings-tab-btn ${selectedSavedSetCategory === "ALL" ? "active" : ""}" data-saved-cat-filter="ALL">सभी (${savedSets.length})</button>
          ${savedSetCategories
            .map((cat) => {
              const cnt = savedSets.filter((s) => (s.category || "").toLowerCase() === cat.toLowerCase()).length;
              const isAct = selectedSavedSetCategory.toLowerCase() === cat.toLowerCase();
              return `<button type="button" class="settings-tab-btn ${isAct ? "active" : ""}" data-saved-cat-filter="${escapeHtml(cat)}">${escapeHtml(cat)} (${cnt})</button>`;
            })
            .join("")}
        </div>
        <div class="saved-sets-list">${savedSetsHtml}</div>
      </div>

      <div class="card" id="customQuestionsCard">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <h3 class="title-with-icon" style="margin:0;">${IC.edit} <span>मेरे कस्टम प्रश्न (${customQs.length})</span></h3>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${customQs.length ? `<button type="button" class="btn btn-sm btn-primary" id="startAllCustomQsBtn">${IC.play} अभ्यास करें</button><button type="button" class="btn btn-sm" id="saveAllCustomQsSetBtn">${IC.bookmark} Set में सेव</button>` : ""}
            <button type="button" class="btn btn-sm" id="toggleCustomQsBtn">${showCustomQuestionsManager ? "सूची छिपाएँ" : `सूची देखें (${customQs.length})`}</button>
            <button type="button" class="btn btn-sm btn-accent" id="addCustomQStandaloneBtn">${IC.plus} नया प्रश्न</button>
          </div>
        </div>
        ${showCustomQuestionsManager ? `<div class="custom-q-list" style="margin-top:10px;">${customQListHtml}</div>` : ""}
      </div>
    `;

    const mocksTabHtml = `
      ${(() => {
        const mLen = getMistakeQuestions().length;
        const bLen = getBookmarkedQuestions().length;
        if (!mLen && !bLen) return "";
        return `
          <div class="grid-2">
            ${mLen ? `
              <div class="card" style="border-left:4px solid var(--danger);display:flex;flex-direction:column;justify-content:space-between;">
                <div>
                  <h3 style="margin-top:0;">❌ Mistake Book (${mLen} प्रश्न)</h3>
                  <p style="font-size:0.86rem;color:var(--text-muted);">गलत हुए प्रश्नों का रिवीज़न टेस्ट (सही हल करने पर स्वतः हटते हैं)।</p>
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  <button type="button" class="btn btn-danger-outline" id="qbMistakeQuizBtn" style="flex:1;">${IC.zap} Mistake Book क्विज़ शुरू करें</button>
                  <button type="button" class="btn btn-sm" id="qbClearMistakesBtn" title="Mistake Book साफ़ करें">${IC.trash}</button>
                </div>
              </div>
            ` : ""}
            ${bLen ? `
              <div class="card" style="border-left:4px solid var(--accent);display:flex;flex-direction:column;justify-content:space-between;">
                <div>
                  <h3 style="margin-top:0;">★ Bookmarked Questions (${bLen} प्रश्न)</h3>
                  <p style="font-size:0.86rem;color:var(--text-muted);">Save ★ किए गए महत्वपूर्ण प्रश्नों का अभ्यास सेट।</p>
                </div>
                <button type="button" class="btn btn-accent" id="qbBookmarkQuizBtn">${IC.star} Bookmarked क्विज़ शुरू करें</button>
              </div>
            ` : ""}
          </div>
        `;
      })()}
      <div class="grid-2">
        ${presetBtns
          .map(
            (t) => `
          <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <h3 style="margin-top:0;">${t.title}</h3>
              <p style="font-size:0.86rem;color:var(--text-muted);">${t.desc}</p>
            </div>
            <button class="btn ${t.primary ? "btn-accent" : ""}" data-start-preset="${t.key}">${IC.play} तुरंत शुरू करें</button>
          </div>
        `
          )
          .join("")}
      </div>

      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <h3 class="title-with-icon" style="margin:0;">${IC.chart} <span>क्विज़ स्कोर इतिहास (${histList.length})</span></h3>
          ${histList.length > 5 ? `<button type="button" class="btn btn-sm" id="toggleAllHistBtn">${showAllQuizHistory ? "केवल हाल के 5 दिखाएँ" : `सभी ${histList.length} दिखाएँ`}</button>` : ""}
        </div>
        <div class="quiz-history-list">${historyHtml}</div>
      </div>
    `;

    container.innerHTML = `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;">
          <div style="flex:1;min-width:220px;">
            <h1 class="title-with-icon" style="margin:0;font-size:1.35rem;">${IC.quiz} <span>CBT क्विज़ व Custom Sets (${getYearModeLabel()})</span></h1>
            <p style="color:var(--text-muted);margin:4px 0 0;font-size:0.88rem;">Custom Quiz बनाएँ, अपने Saved Sets व्यवस्थित करें, या NIMI/PYQ Mock Tests दें।</p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="openCustomQuizAddBtn">${IC.plus} Custom Quiz / प्रश्न जोड़ें</button>
        </div>
        <div class="settings-tabs" role="tablist" aria-label="Quiz Center Tabs">
          ${tabDefs
            .map(
              (t) => `<button type="button" class="settings-tab-btn ${activeQuizTab === t.id ? "active" : ""}" id="quizTabBtn-${t.id}" role="tab" aria-controls="quizTabPanel" aria-selected="${activeQuizTab === t.id ? "true" : "false"}" data-quiz-tab="${t.id}">${t.label}</button>`
            )
            .join("")}
        </div>
      </div>

      <div id="quizTabPanel" role="tabpanel" aria-labelledby="quizTabBtn-${activeQuizTab}">
        ${activeQuizTab === "builder" ? builderTabHtml : activeQuizTab === "sets" ? setsTabHtml : mocksTabHtml}
      </div>
    `;

    const quizTabBtns = Array.from(container.querySelectorAll("[data-quiz-tab]"));
    quizTabBtns.forEach((btn, tIdx) => {
      btn.addEventListener("click", () => {
        activeQuizTab = btn.getAttribute("data-quiz-tab") || "builder";
        renderQuizHome(container);
      });
      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          const nextIdx = (tIdx + (e.key === "ArrowRight" ? 1 : -1) + quizTabBtns.length) % quizTabBtns.length;
          const nextTab = quizTabBtns[nextIdx].getAttribute("data-quiz-tab") || "builder";
          activeQuizTab = nextTab;
          renderQuizHome(container);
          document.getElementById(`quizTabBtn-${nextTab}`)?.focus();
        }
      });
    });

    document.getElementById("openCustomQuizAddBtn")?.addEventListener("click", () => {
      openCustomQuizAddModal({
        targetSetId: "__NEW__",
        onDone: () => {
          activeQuizTab = "sets";
        }
      });
    });

    function getLivePool() {
      return getBuilderFilteredPool(bank, b);
    }

    function syncBuilderSummaryUI() {
      const livePool = getLivePool();
      const cnt = getBuilderSelectedCount(b, livePool);
      const sumEl = document.getElementById("bldLiveSummary");
      if (sumEl) {
        sumEl.innerHTML = `
          <span class="badge badge-blue">उपलब्ध: ${livePool.length}</span>
          <span class="badge ${cnt > 0 ? "badge-green" : "badge-red"}">चुने गए: ${cnt} प्रश्न</span>
          <span class="meta-pill-muted">${b.timerOn ? `${b.timerMin} मिनट` : "No Timer"} • +${b.marksCorrect}/${b.negMarks > 0 ? `-${b.negMarks}` : "0"}</span>
        `;
      }
      const advMeta = document.querySelector("#toggleBuilderAdvBtn .builder-adv-meta");
      if (advMeta) {
        const parts = [
          b.chapters.length ? `${b.chapters.length} अध्याय` : "सभी अध्याय",
          b.topic === "ALL" ? "सभी टॉपिक" : b.topic,
          `+${b.marksCorrect}/${b.negMarks > 0 ? `-${b.negMarks}` : "0"}`,
          b.instantFeedback ? "Instant" : null
        ].filter(Boolean);
        advMeta.innerHTML = `${escapeHtml(parts.join(" • "))} ${advIsOpen ? IC.chevronDown : IC.chevronRight}`;
      }
      const startBtn = document.getElementById("startCustomQuizBtn");
      const saveBtn = document.getElementById("saveBuilderSetBtn");
      if (startBtn) startBtn.disabled = cnt === 0;
      if (saveBtn) saveBtn.disabled = cnt === 0;
      const pctEl = document.getElementById("bldPctSumVal");
      if (pctEl) {
        const curPctSum = b.subjects.reduce((acc, s) => acc + Math.max(0, Number(b.pct[s]) || 0), 0);
        pctEl.textContent = `${curPctSum}%`;
      }
    }

    if (activeQuizTab === "builder") {
      syncBuilderSummaryUI();

      document.getElementById("bldSourceSel")?.addEventListener("change", (e) => {
        b.source = e.target.value;
        b.topic = "ALL";
        renderQuizHome(container);
      });
      document.getElementById("bldSwitchMixForPyqBtn")?.addEventListener("click", () => {
        setYearFilterAndRefresh("mix");
      });
      document.getElementById("resetBuilderFiltersBtn")?.addEventListener("click", () => {
        b.chapters = [];
        b.topic = "ALL";
        b.distMode = "auto";
        b.chapterPickerOpen = false;
        b.chapterSearch = "";
        renderQuizHome(container);
      });
      document.getElementById("toggleBuilderAdvBtn")?.addEventListener("click", () => {
        builderAdvOpen = !advIsOpen;
        renderQuizHome(container);
      });

      container.querySelectorAll("[data-bld-sub]").forEach((cb) => {
        cb.addEventListener("change", () => {
          const s = cb.getAttribute("data-bld-sub");
          if (cb.checked && !b.subjects.includes(s)) b.subjects.push(s);
          else if (!cb.checked) b.subjects = b.subjects.filter((x) => x !== s);
          renderQuizHome(container);
        });
      });
      document.getElementById("bldClearChaptersBtn")?.addEventListener("click", () => {
        b.chapters = [];
        renderQuizHome(container);
      });
      container.querySelectorAll("[data-remove-bld-ch]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const cid = btn.getAttribute("data-remove-bld-ch");
          b.chapters = b.chapters.filter((x) => x !== cid);
          renderQuizHome(container);
        });
      });
      document.getElementById("bldChapterPickerBtn")?.addEventListener("click", (e) => {
        e.stopPropagation();
        b.chapterPickerOpen = !b.chapterPickerOpen;
        renderQuizHome(container);
        if (b.chapterPickerOpen) {
          setTimeout(() => document.getElementById("bldChSearchInp")?.focus(), 20);
        }
      });
      document.getElementById("bldChDoneBtn")?.addEventListener("click", () => {
        b.chapterPickerOpen = false;
        renderQuizHome(container);
      });
      function syncChapterChipsWithoutWipingDropdown() {
        const pickerTrigSpan = document.querySelector("#bldChapterPickerBtn > span");
        if (pickerTrigSpan) {
          pickerTrigSpan.textContent = b.chapters.length ? `+ अध्याय (${b.chapters.length})` : "+ अध्याय चुनें...";
        }
        const chipsRow = document.getElementById("bldChChipsRow");
        const pickerEl = document.getElementById("bldChapterPicker");
        if (chipsRow) {
          chipsRow.querySelectorAll("[data-remove-bld-ch], .bld-all-ch-hint").forEach((n) => n.remove());
          if (b.chapters.length) {
            b.chapters.forEach((cid) => {
              const chObj = allChapters.find((c) => c.id === cid);
              const lbl = chObj ? chObj.title : cid;
              const chipBtn = document.createElement("button");
              chipBtn.type = "button";
              chipBtn.className = "check-chip";
              chipBtn.setAttribute("data-remove-bld-ch", cid);
              chipBtn.title = "फ़िल्टर हटाएँ";
              chipBtn.style.cssText = "background:var(--primary-soft);border-color:var(--primary);color:var(--primary);";
              chipBtn.textContent = `${lbl} ✕`;
              chipBtn.addEventListener("click", () => {
                b.chapters = b.chapters.filter((x) => x !== cid);
                renderQuizHome(container);
              });
              chipsRow.insertBefore(chipBtn, pickerEl || null);
            });
          } else {
            const hintSpan = document.createElement("span");
            hintSpan.className = "bld-all-ch-hint";
            hintSpan.style.cssText = "font-size:0.8rem;color:var(--text-muted);";
            hintSpan.textContent = "सभी चुने गए विषयों के अध्याय शामिल हैं।";
            chipsRow.insertBefore(hintSpan, pickerEl || null);
          }
        }
        const livePool = getLivePool();
        const totInp = document.getElementById("bldTotalQ");
        if (totInp) {
          totInp.max = String(Math.max(1, livePool.length));
        }
        syncBuilderSummaryUI();
      }
      function bindPickerCheckboxes(rootEl) {
        if (!rootEl) return;
        rootEl.querySelectorAll("[data-picker-ch]").forEach((cb) => {
          cb.addEventListener("change", () => {
            const cid = cb.getAttribute("data-picker-ch");
            if (cb.checked && !b.chapters.includes(cid)) b.chapters.push(cid);
            else if (!cb.checked) b.chapters = b.chapters.filter((x) => x !== cid);
            cb.closest(".ch-picker-item")?.classList.toggle("checked", cb.checked);
            b.chapterPickerOpen = true;
            syncChapterChipsWithoutWipingDropdown();
          });
        });
      }
      document.getElementById("bldChSearchInp")?.addEventListener("input", (e) => {
        b.chapterSearch = e.target.value;
        const q = b.chapterSearch.trim().toLowerCase();
        const listEl = document.getElementById("bldChList");
        if (!listEl) return;
        const filtered = q
          ? pickerChapters.filter((c) => `${c.subjectId} ${c.title}`.toLowerCase().includes(q))
          : pickerChapters;
        listEl.innerHTML = renderChapterPickerListHtml(filtered);
        bindPickerCheckboxes(listEl);
      });
      bindPickerCheckboxes(document.getElementById("bldChList"));

      document.getElementById("bldTopicSel")?.addEventListener("change", (e) => {
        b.topic = e.target.value;
        renderQuizHome(container);
      });
      document.getElementById("bldDistMode")?.addEventListener("change", (e) => {
        b.distMode = e.target.value;
        builderAdvOpen = true;
        renderQuizHome(container);
      });

      const totEl = document.getElementById("bldTotalQ");
      if (totEl) {
        totEl.addEventListener("input", (e) => {
          const maxQ = Math.max(1, getLivePool().length);
          const raw = Number(e.target.value);
          if (Number.isFinite(raw) && raw > 0) {
            b.totalQ = Math.min(maxQ, Math.floor(raw));
            syncBuilderSummaryUI();
          }
        });
        totEl.addEventListener("change", (e) => {
          const maxQ = Math.max(1, getLivePool().length);
          b.totalQ = Math.min(maxQ, Math.max(1, Math.floor(Number(e.target.value) || 1)));
          e.target.value = String(b.totalQ);
          syncBuilderSummaryUI();
        });
      }

      container.querySelectorAll("[data-pct-sub]").forEach((inp) => {
        inp.addEventListener("input", (e) => {
          b.pct[inp.getAttribute("data-pct-sub")] = Math.max(0, Number(e.target.value) || 0);
          syncBuilderSummaryUI();
        });
      });
      container.querySelectorAll("[data-cnt-sub]").forEach((inp) => {
        inp.addEventListener("input", (e) => {
          const sub = inp.getAttribute("data-cnt-sub");
          const maxSub = poolAvailBySub[sub] || 0;
          b.counts[sub] = Math.min(maxSub, Math.max(0, Math.floor(Number(e.target.value) || 0)));
          syncBuilderSummaryUI();
        });
        inp.addEventListener("change", (e) => {
          const sub = inp.getAttribute("data-cnt-sub");
          const maxSub = poolAvailBySub[sub] || 0;
          const clamped = Math.min(maxSub, Math.max(0, Math.floor(Number(e.target.value) || 0)));
          b.counts[sub] = clamped;
          e.target.value = String(clamped);
          syncBuilderSummaryUI();
        });
      });

      document.getElementById("bldTimerOn")?.addEventListener("change", (e) => {
        b.timerOn = e.target.value === "1";
        renderQuizHome(container);
      });
      const tmEl = document.getElementById("bldTimerMin");
      if (tmEl) {
        tmEl.addEventListener("input", (e) => {
          const raw = Number(e.target.value);
          if (Number.isFinite(raw) && raw > 0) {
            b.timerMin = Math.min(180, Math.floor(raw));
            syncBuilderSummaryUI();
          }
        });
        tmEl.addEventListener("change", (e) => {
          b.timerMin = Math.min(180, Math.max(1, Math.floor(Number(e.target.value) || 10)));
          e.target.value = String(b.timerMin);
          syncBuilderSummaryUI();
        });
      }

      document.getElementById("bldMarksPos")?.addEventListener("change", (e) => {
        b.marksCorrect = Number(e.target.value);
        syncBuilderSummaryUI();
      });
      document.getElementById("bldMarksNeg")?.addEventListener("change", (e) => {
        b.negMarks = Number(e.target.value);
        syncBuilderSummaryUI();
      });
      document.getElementById("bldHintsChk")?.addEventListener("change", (e) => {
        b.hintsEnabled = e.target.checked;
        syncBuilderSummaryUI();
      });
      document.getElementById("bldInstantChk")?.addEventListener("change", (e) => {
        b.instantFeedback = e.target.checked;
        syncBuilderSummaryUI();
      });

      document.getElementById("startCustomQuizBtn")?.addEventListener("click", startCustomQuizFromBuilder);
      document.getElementById("saveBuilderSetBtn")?.addEventListener("click", () => {
        const chosen = selectQuestionsFromBuilder(b);
        if (!chosen.length) {
          showToast("कोई प्रश्न नहीं मिला — कृपया विषय/फ़िल्टर जाँचें।");
          return;
        }
        const subLbl = b.subjects.join("+") || "Mix";
        openSaveSetModal({
          name: `Custom ${subLbl} (${chosen.length} Qs)`,
          category: DEFAULT_SAVED_SET_CATEGORIES[0],
          questions: chosen,
          config: {
            timerOn: b.timerOn,
            timerMin: b.timerMin,
            marksCorrect: b.marksCorrect,
            negMarks: b.negMarks,
            hintsEnabled: b.hintsEnabled,
            instantFeedback: b.instantFeedback
          },
          onSaved: () => {
            activeQuizTab = "sets";
          }
        });
      });
    }

    if (activeQuizTab === "sets") {
      document.getElementById("savedCardAddCustomBtn")?.addEventListener("click", () => {
        openCustomQuizAddModal({ targetSetId: "__NEW__" });
      });
      document.getElementById("savedCardManageCatsBtn")?.addEventListener("click", () => {
        openManageCategoriesModal(() => renderQuizHome(container));
      });
      document.getElementById("addCustomQStandaloneBtn")?.addEventListener("click", () => {
        openCustomQuizAddModal({ targetSetId: "__NONE__" });
      });
      document.getElementById("startAllCustomQsBtn")?.addEventListener("click", () => {
        if (!customQs.length) return;
        const p = loadPrefs();
        launchQuizWithConfig({
          questions: shuffle(customQs),
          label: `मेरे कस्टम प्रश्न (${customQs.length} Qs)`,
          chapterId: null,
          timerOn: p.quizDefaultTimerOn !== false,
          timerMin: Math.max(5, Math.min(180, customQs.length)),
          marksCorrect: Number(p.quizDefaultMarks) || 1,
          negMarks: Number(p.quizDefaultNegMarks) || 0,
          hintsEnabled: p.quizDefaultHints !== false,
          instantFeedback: Boolean(p.quizDefaultInstant)
        });
      });
      document.getElementById("saveAllCustomQsSetBtn")?.addEventListener("click", () => {
        if (!customQs.length) return;
        const p = loadPrefs();
        openSaveSetModal({
          name: `मेरे कस्टम प्रश्न (${customQs.length} Qs)`,
          category: DEFAULT_SAVED_SET_CATEGORIES[0],
          questions: customQs,
          preferExisting: false,
          config: {
            timerOn: p.quizDefaultTimerOn !== false,
            timerMin: Math.max(5, Math.min(180, customQs.length)),
            marksCorrect: Number(p.quizDefaultMarks) || 1,
            negMarks: Number(p.quizDefaultNegMarks) || 0,
            hintsEnabled: p.quizDefaultHints !== false,
            instantFeedback: Boolean(p.quizDefaultInstant)
          }
        });
      });
      document.getElementById("toggleCustomQsBtn")?.addEventListener("click", () => {
        showCustomQuestionsManager = !showCustomQuestionsManager;
        renderQuizHome(container);
      });

      container.querySelectorAll("[data-saved-cat-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedSavedSetCategory = btn.getAttribute("data-saved-cat-filter") || "ALL";
          renderQuizHome(container);
        });
      });
      container.querySelectorAll("[data-saved-start]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const sid = btn.getAttribute("data-saved-start");
          const setObj = (state.progress.savedQuizSets || []).find((s) => String(s.id) === String(sid));
          if (!setObj) return;
          const setQs = resolveQuestionsByIds(setObj.questionIds || []);
          if (!setQs.length) {
            showToast("इस सेट में कोई सक्रिय प्रश्न नहीं मिला।");
            return;
          }
          const cfg = setObj.config || {};
          launchQuizWithConfig({
            questions: shuffle(setQs),
            label: `${setObj.name} [${setObj.category || "Saved"}]`,
            chapterId: null,
            timerOn: cfg.timerOn !== false,
            timerMin: Number(cfg.timerMin) || Math.max(5, setQs.length),
            marksCorrect: Number(cfg.marksCorrect) || 1,
            negMarks: Number(cfg.negMarks) || 0,
            hintsEnabled: cfg.hintsEnabled !== false,
            instantFeedback: Boolean(cfg.instantFeedback)
          });
        });
      });
      container.querySelectorAll("[data-saved-addq]").forEach((btn) => {
        btn.addEventListener("click", () => {
          openCustomQuizAddModal({ targetSetId: btn.getAttribute("data-saved-addq") });
        });
      });
      container.querySelectorAll("[data-saved-edit]").forEach((btn) => {
        btn.addEventListener("click", () => {
          openEditSavedSetModal(btn.getAttribute("data-saved-edit"), () => renderQuizHome(container));
        });
      });
      container.querySelectorAll("[data-saved-del]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const sid = btn.getAttribute("data-saved-del");
          if (!window.confirm("क्या आप यह Saved Quiz Set हटाना चाहते हैं?")) return;
          state.progress.savedQuizSets = (state.progress.savedQuizSets || []).filter((s) => String(s.id) !== String(sid));
          saveProgress();
          renderQuizHome(container);
          showToast("Saved Set हटा दिया गया।");
        });
      });
      container.querySelectorAll("[data-cq-addset]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const qid = btn.getAttribute("data-cq-addset");
          const qObj = (state.progress.customQuestions || []).find((q) => String(q.id) === String(qid));
          if (!qObj) return;
          openSaveSetModal({
            name: `${qObj.subject} — ${qObj.topic || "Custom Pick"}`,
            category: DEFAULT_SAVED_SET_CATEGORIES[0],
            questions: [qObj],
            preferExisting: (state.progress.savedQuizSets || []).length > 0
          });
        });
      });
      container.querySelectorAll("[data-cq-edit]").forEach((btn) => {
        btn.addEventListener("click", () => {
          openCustomQuizAddModal({ editQuestionId: btn.getAttribute("data-cq-edit") });
        });
      });
      container.querySelectorAll("[data-cq-del]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const qid = btn.getAttribute("data-cq-del");
          if (!window.confirm("क्या आप यह कस्टम प्रश्न हटाना चाहते हैं?")) return;
          deleteCustomQuestionById(qid);
          renderQuizHome(container);
          showToast("कस्टम प्रश्न हटा दिया गया।");
        });
      });
    }

    if (activeQuizTab === "mocks") {
      document.getElementById("qbMistakeQuizBtn")?.addEventListener("click", () => launchSpecialQuestionPoolQuiz("mistakes"));
      document.getElementById("qbClearMistakesBtn")?.addEventListener("click", () => {
        if (!window.confirm("क्या आप Mistake Book के सभी प्रश्न साफ़ करना चाहते हैं?")) return;
        state.progress.wrongQuestionIds = {};
        saveProgress();
        renderQuizHome(container);
        showToast("Mistake Book साफ़ कर दी गई।");
      });
      document.getElementById("qbBookmarkQuizBtn")?.addEventListener("click", () => launchSpecialQuestionPoolQuiz("bookmarks"));
      container.querySelectorAll("[data-start-preset]").forEach((btn) => {
        btn.addEventListener("click", () => startPresetQuiz(btn.getAttribute("data-start-preset")));
      });
      document.getElementById("toggleAllHistBtn")?.addEventListener("click", () => {
        showAllQuizHistory = !showAllQuizHistory;
        renderQuizHome(container);
      });

      container.querySelectorAll("[data-hist-review]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-hist-review"));
          const h = (state.progress.quizHistory || [])[idx];
          const savedPairs = h ? resolveQuestionPairsByIds(h.questionIds) : [];
          if (!h || !savedPairs.length) {
            showToast("इस पुराने क्विज़ के प्रश्न सेव नहीं हैं।");
            return;
          }
          const savedQs = savedPairs.map((x) => x.q);
          const alignedAnswers = Array.isArray(h.answers)
            ? savedPairs.map(({ origIdx }) => (h.answers[origIdx] !== undefined ? h.answers[origIdx] : null))
            : new Array(savedQs.length).fill(null);
          const cfg = h.config || {};
          state.quiz = {
            quizId: h.quizId || `QZ-LEG-${idx + 1}`,
            label: h.label,
            chapterId: cfg.chapterId || null,
            autoStatusUpdate: null,
            suggestRevision: false,
            questions: savedQs,
            answers: alignedAnswers,
            flagged: new Array(savedQs.length).fill(false),
            hintShown: new Array(savedQs.length).fill(false),
            inspectedOpts: new Array(savedQs.length).fill(null).map(() => ({})),
            resultExpanded: {},
            resultFilter: "all",
            idx: 0,
            submitted: true,
            timerOn: Boolean(cfg.timerOn),
            timerMin: Number(cfg.timerMin) || Math.max(5, savedQs.length),
            remainingSec: 0,
            marksCorrect: Number(cfg.marksCorrect) || 1,
            negMarks: Number(cfg.negMarks) || 0,
            hintsEnabled: cfg.hintsEnabled !== false,
            instantFeedback: Boolean(cfg.instantFeedback),
            legacyScoreText: !h.config ? h.scoreText : null,
            legacyPct: !h.config && h.pct !== undefined ? h.pct : null,
            paletteOpen: false,
            timerId: null
          };
          state.view = "quiz";
          pushNavHistory({ view: "quiz", chapterId: null, quizActive: true, overlay: null });
          setActiveNavTabs();
          renderQuizResult(container);
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      });

      container.querySelectorAll("[data-hist-retake]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-hist-retake"));
          const h = (state.progress.quizHistory || [])[idx];
          const savedQs = h ? resolveQuestionsByIds(h.questionIds) : [];
          if (!h || !savedQs.length) return;
          const cfg = h.config || {};
          launchQuizWithConfig({
            questions: savedQs,
            label: h.label,
            chapterId: cfg.chapterId || null,
            timerOn: cfg.timerOn !== false,
            timerMin: Number(cfg.timerMin) || Math.max(5, savedQs.length),
            marksCorrect: Number(cfg.marksCorrect) || 1,
            negMarks: Number(cfg.negMarks) || 0,
            hintsEnabled: cfg.hintsEnabled !== false,
            instantFeedback: Boolean(cfg.instantFeedback)
          });
        });
      });

      container.querySelectorAll("[data-hist-retry-wrong]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-hist-retry-wrong"));
          const h = (state.progress.quizHistory || [])[idx];
          const savedPairs = h ? resolveQuestionPairsByIds(h.questionIds) : [];
          if (!h || !savedPairs.length) return;
          const wrongQs = Array.isArray(h.answers)
            ? savedPairs.filter(({ q, origIdx }) => h.answers[origIdx] !== q.ans).map((x) => x.q)
            : [];
          if (!wrongQs.length) return;
          const cfg = h.config || {};
          launchQuizWithConfig({
            questions: shuffle(wrongQs),
            label: `${h.label} — Weak Review (${wrongQs.length} Qs)`,
            chapterId: null,
            timerOn: Boolean(cfg.timerOn),
            timerMin: Math.max(5, wrongQs.length),
            marksCorrect: Number(cfg.marksCorrect) || 1,
            negMarks: Number(cfg.negMarks) || 0,
            hintsEnabled: cfg.hintsEnabled !== false,
            instantFeedback: true
          });
        });
      });

      container.querySelectorAll("[data-hist-addcat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-hist-addcat"));
          const h = (state.progress.quizHistory || [])[idx];
          const savedQs = h ? resolveQuestionsByIds(h.questionIds) : [];
          if (!h || !savedQs.length) return;
          const cfg = h.config || {};
          openSaveSetModal({
            name: h.label || `Quiz Set (${savedQs.length} Qs)`,
            category: DEFAULT_SAVED_SET_CATEGORIES[0],
            questions: savedQs,
            config: cfg
          });
        });
      });

      container.querySelectorAll("[data-hist-del]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-hist-del"));
          if (!window.confirm("क्या आप यह क्विज़ इतिहास से हटाना चाहते हैं?")) return;
          state.progress.quizHistory.splice(idx, 1);
          saveProgress();
          renderQuizHome(container);
          showToast("क्विज़ इतिहास से हटा दिया गया।");
        });
      });
    }
  }

  function startCustomQuizFromBuilder() {
    const b = state.builder;
    const chosen = selectQuestionsFromBuilder(b);
    if (!chosen.length) {
      showToast("कम से कम 1 प्रश्न चुनें।");
      return;
    }

    launchQuizWithConfig({
      questions: shuffle(chosen),
      label: `Custom Quiz (${chosen.length} Qs)`,
      timerOn: b.timerOn,
      timerMin: b.timerMin,
      marksCorrect: b.marksCorrect,
      negMarks: b.negMarks,
      hintsEnabled: b.hintsEnabled,
      instantFeedback: b.instantFeedback
    });
  }

  function startPresetQuiz(mode) {
    const bank = getQuestionBank();
    const pyq = getPyqBank();
    let questions = [];
    let label = "";
    let timerMin = 20;

    if (mode === "Y2_FULL") {
      questions = shuffle(bank.filter((q) => getQuestionYear(q) === 2));
      label = `Year 2 Complete Practice (${questions.length} Qs)`;
      timerMin = Math.max(20, questions.length);
    } else if (mode === "Y2_TT") {
      questions = shuffle(bank.filter((q) => getQuestionYear(q) === 2 && q.subject === "TT"));
      label = `Year 2 — Trade Theory (${questions.length} Qs)`;
      timerMin = 15;
    } else if (mode === "Y2_ES") {
      questions = shuffle(bank.filter((q) => getQuestionYear(q) === 2 && q.subject === "ES"));
      label = `Year 2 — Employability Skills (${questions.length} Qs)`;
      timerMin = 15;
    } else if (mode === "Y2_WCS") {
      questions = shuffle(bank.filter((q) => getQuestionYear(q) === 2 && (q.subject === "WCS" || q.subject === "ED")));
      label = `Year 2 — WCS + ED (${questions.length} Qs)`;
      timerMin = 15;
    } else if (mode === "FULL_MOCK") {
      const y1Bank = bank.filter((q) => getQuestionYear(q) === 1);
      const tt = shuffle(y1Bank.filter((q) => q.subject === "TT")).slice(0, 38);
      const es = shuffle(y1Bank.filter((q) => q.subject === "ES")).slice(0, 25);
      const wcs = shuffle(y1Bank.filter((q) => q.subject === "WCS")).slice(0, 6);
      const ed = shuffle(y1Bank.filter((q) => q.subject === "ED")).slice(0, 6);
      questions = [...tt, ...es, ...wcs, ...ed];
      label = "Full NIMI CBT Mock (75 Qs)";
      timerMin = 120;
    } else if (mode === "PYQ_FULL_MOCK") {
      const tt = shuffle(pyq.filter((q) => q.subject === "TT")).slice(0, 38);
      const es = shuffle(pyq.filter((q) => q.subject === "ES")).slice(0, 25);
      const wcs = shuffle(pyq.filter((q) => q.subject === "WCS")).slice(0, 6);
      const ed = shuffle(pyq.filter((q) => q.subject === "ED")).slice(0, 6);
      questions = [...tt, ...es, ...wcs, ...ed];
      label = "CBT PYQ Mock (75 Qs)";
      timerMin = 120;
    } else if (mode === "PYQ_TT") {
      questions = shuffle(pyq.filter((q) => q.subject === "TT"));
      label = `PYQ Bank — Trade Theory (${questions.length} Qs)`;
      timerMin = 90;
    } else if (mode === "PYQ_ES") {
      questions = shuffle(pyq.filter((q) => q.subject === "ES"));
      label = `PYQ Bank — Employability Skills (${questions.length} Qs)`;
      timerMin = 90;
    } else if (mode === "PYQ_WCS") {
      questions = shuffle(pyq.filter((q) => q.subject === "WCS" || q.subject === "ED"));
      label = `PYQ Bank — WCS + ED (${questions.length} Qs)`;
      timerMin = 60;
    } else if (mode === "AITT_SET_1" || mode === "AITT_SET_2" || mode === "AITT_SET_3") {
      const sn = mode.split("_")[2];
      questions = bank.filter((q) => q.examYear === `AITT Set-${sn}`);
      label = `Official AITT Paper Set-${sn} (75 Qs)`;
      timerMin = 120;
    } else if (mode === "Y1_TT" || mode === "Y1_ES" || mode === "Y1_WCS" || mode === "Y1_ED") {
      const targetSub = mode.slice(3);
      const y1SubPool = dedupeQuestions([...bank, ...pyq]).filter(
        (q) => getQuestionYear(q) === 1 && q.subject === targetSub && !(targetSub === "TT" && getStrictTTChapterId(q) === "NON_TT")
      );
      const cap = targetSub === "TT" ? 38 : 25;
      questions = shuffle(y1SubPool).slice(0, Math.min(cap, y1SubPool.length));
      label = `Year 1 — ${targetSub} Quiz (${questions.length} Qs)`;
      timerMin = Math.max(20, questions.length);
    } else if (mode === "WCS") {
      questions = shuffle(filterByYearMode(bank, getQuestionYear).filter((q) => q.subject === "WCS" || q.subject === "ED"));
      label = `WCS + Engineering Drawing (${getYearModeLabel()})`;
      timerMin = 25;
    } else {
      questions = shuffle(filterByYearMode(bank, getQuestionYear).filter((q) => q.subject === mode));
      label = `${mode} Practice Quiz (${getYearModeLabel()})`;
      timerMin = Math.max(15, Math.min(90, questions.length));
    }

    const isOfficialMock = mode === "FULL_MOCK" || mode === "PYQ_FULL_MOCK" || mode === "AITT_SET_1" || mode === "AITT_SET_2" || mode === "AITT_SET_3";
    launchQuizWithConfig({
      questions,
      label,
      timerOn: true,
      timerMin,
      marksCorrect: isOfficialMock ? 2 : (Number(loadPrefs().quizDefaultMarks) || 1),
      negMarks: isOfficialMock ? 0 : (Number(loadPrefs().quizDefaultNegMarks) || 0),
      hintsEnabled: true,
      instantFeedback: false
    });
  }

  function launchQuizWithConfig(cfg) {
    if (state.quiz && state.quiz.timerId) clearInterval(state.quiz.timerId);
    state.quiz = {
      quizId: cfg.quizId || generateQuizId(),
      label: cfg.label,
      chapterId: cfg.chapterId || null,
      autoStatusUpdate: null,
      suggestRevision: false,
      questions: cfg.questions,
      answers: new Array(cfg.questions.length).fill(null),
      flagged: new Array(cfg.questions.length).fill(false),
      hintShown: new Array(cfg.questions.length).fill(false),
      inspectedOpts: new Array(cfg.questions.length).fill(null).map(() => ({})),
      resultExpanded: {},
      resultFilter: "all",
      idx: 0,
      submitted: false,
      timerOn: cfg.timerOn,
      timerMin: cfg.timerMin,
      remainingSec: cfg.timerMin * 60,
      marksCorrect: cfg.marksCorrect,
      negMarks: cfg.negMarks,
      hintsEnabled: cfg.hintsEnabled,
      instantFeedback: cfg.instantFeedback,
      paletteOpen: cfg.questions.length <= 25,
      timerId: null
    };

    state.view = "quiz";
    pushNavHistory({ view: "quiz", chapterId: null, quizActive: true, overlay: null });
    setActiveNavTabs();

    if (cfg.timerOn) {
      startQuizTimerInterval();
    }

    renderActiveQuiz(document.getElementById("mainContent"));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function formatTime(sec) {
    const m = Math.floor(Math.max(0, sec) / 60);
    const s = Math.max(0, sec) % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function renderActiveQuiz(container, restoreFocusSelector) {
    const qz = state.quiz;
    if (!qz) return;
    if (qz.submitted) {
      renderQuizResult(container);
      return;
    }

    const item = qz.questions[qz.idx];
    const selected = qz.answers[qz.idx];
    const answeredCount = qz.answers.filter((a) => a !== null).length;
    if (!Array.isArray(qz.flagged)) qz.flagged = new Array(qz.questions.length).fill(false);
    const isFlagged = Boolean(qz.flagged[qz.idx]);
    const flaggedCount = qz.flagged.filter(Boolean).length;
    const progressPct = qz.questions.length ? Math.round((answeredCount / qz.questions.length) * 100) : 0;
    const showInstant = qz.instantFeedback && selected !== null;
    if (!qz.inspectedOpts) qz.inspectedOpts = new Array(qz.questions.length).fill(null).map(() => ({}));
    const inspectedMap = qz.inspectedOpts[qz.idx] || {};

    const optionsHtml = item.options
      .map((opt, i) => {
        let cls = selected === i ? "selected" : "";
        if (showInstant) {
          if (i === item.ans) cls = "correct";
          else if (selected === i && i !== item.ans) cls = "wrong";
          else if (inspectedMap[i]) cls = "inspected";
        }
        const pickTag = showInstant
          ? i === item.ans
            ? `<span class="opt-pick-tag">${selected === i ? "आपका उत्तर ✓" : "सही उत्तर"}</span>`
            : selected === i
            ? `<span class="opt-pick-tag">आपका उत्तर</span>`
            : ""
          : "";
        const isInspected = showInstant && i !== item.ans && Boolean(inspectedMap[i]);
        const wrongText = item.wrongReasons && item.wrongReasons[i]
          ? item.wrongReasons[i]
          : "यह विकल्प इस प्रश्न के सही तकनीकी तथ्य/सूत्र से मेल नहीं खाता।";
        const whyBoxHtml = isInspected
          ? `<div class="opt-why-wrong"><strong>(${String.fromCharCode(65 + i)}) गलत क्यों है:</strong> ${escapeHtml(wrongText)}</div>`
          : "";
        const isLockedCorrect = showInstant && i === item.ans;
        const interactiveAttrs = isLockedCorrect
          ? `style="flex-direction:column;cursor:default;"`
          : `role="button" tabindex="0" aria-pressed="${selected === i ? "true" : "false"}"${showInstant && i !== item.ans ? ` aria-expanded="${isInspected ? "true" : "false"}"` : ""} style="flex-direction:column;"`;
        return `
          <div class="quiz-option ${cls}" data-opt="${i}" ${interactiveAttrs}>
            <div class="opt-row">
              <strong class="opt-letter">(${String.fromCharCode(65 + i)})</strong>
              <span class="opt-text">${escapeHtml(opt)}</span>
              ${pickTag}
            </div>
            ${renderOptionFigure(item, i, false)}
            ${whyBoxHtml}
          </div>
        `;
      })
      .join("");

    let instantFeedbackHtml = "";
    if (showInstant) {
      const isRight = selected === item.ans;
      instantFeedbackHtml = `
        <div class="callout ${isRight ? "tip" : "exam"}" style="margin-top:10px;">
          <div class="callout-title">${isRight ? IC.checkCircle + " बिल्कुल सही!" : `${IC.checkCircle} सही उत्तर (${String.fromCharCode(65 + item.ans)}): ${escapeHtml(item.options[item.ans])}`}</div>
          <div>${escapeHtml(item.exp)}</div>
        </div>
      `;
    }

    const hintHtml =
      qz.hintsEnabled && qz.hintShown[qz.idx] && item.hint
        ? `<div class="hint-box"><strong>Hint:</strong> ${escapeHtml(item.hint)}</div>`
        : "";

    const paletteHtml = qz.questions
      .map((_, i) => {
        const isFlg = Boolean(qz.flagged && qz.flagged[i]);
        const cls = [
          i === qz.idx ? "current" : "",
          isFlg ? "flagged" : qz.answers[i] !== null ? "answered" : ""
        ]
          .filter(Boolean)
          .join(" ");
        const stLbl = i === qz.idx ? "वर्तमान प्रश्न" : isFlg ? "समीक्षा हेतु चिह्नित" : qz.answers[i] !== null ? "उत्तर दिया" : "अनुत्तरित";
        return `<button class="q-num-btn ${cls}" data-jump="${i}" ${i === qz.idx ? 'aria-current="step"' : ""} aria-label="प्रश्न ${i + 1} (${stLbl})">${i + 1}</button>`;
      })
      .join("");

    const timerBadge = qz.timerOn
      ? `<span class="badge badge-amber" style="font-size:0.88rem;display:inline-flex;align-items:center;gap:4px;">${IC.clock} <span id="quizTimerText">${formatTime(qz.remainingSec)}</span></span>`
      : `<span class="badge badge-green">No Timer</span>`;

    const markingInfo = `+${qz.marksCorrect} / ${qz.negMarks > 0 ? "-" + qz.negMarks : "No -ve"}`;

    container.innerHTML = `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">
              <span class="badge badge-blue">${escapeHtml(item.subject)} • ${escapeHtml(item.topic)}</span>
              <span class="meta-pill-muted">${escapeHtml(item.examYear)} • ${markingInfo}</span>
              <span class="meta-pill-muted">Quiz: ${escapeHtml(qz.quizId || "—")} • QID: ${escapeHtml(String(item.id))}</span>
            </div>
            <h2 style="margin:6px 0 0;font-size:1.08rem;">${escapeHtml(qz.label)} — प्रश्न ${qz.idx + 1} / ${qz.questions.length}</h2>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            ${timerBadge}
            <button class="btn btn-sm" id="quitQuizBtn">${IC.close} बाहर निकलें</button>
          </div>
        </div>
        <div class="progress-track quiz-progress-track" style="margin-top:10px;height:6px;" title="पूर्ण: ${answeredCount}/${qz.questions.length}">
          <div class="progress-fill" style="width:${progressPct}%;"></div>
        </div>
      </div>

      <div class="card">
        <div class="quiz-q-header">
          <div class="quiz-q-text">Q${qz.idx + 1}. ${escapeHtml(item.q)}</div>
          <div class="quiz-q-actions">
            <button class="btn btn-sm ${state.progress.questionBookmarks && state.progress.questionBookmarks[String(item.id)] ? "btn-accent" : ""}" id="toggleQuizStarBtn" title="प्रश्न बुकमार्क करें">${IC.bookmark} ${state.progress.questionBookmarks && state.progress.questionBookmarks[String(item.id)] ? "Saved" : "Save"}</button>
            <button class="btn btn-sm ${isFlagged ? "btn-accent" : ""}" id="toggleQuizFlagBtn" aria-pressed="${isFlagged ? "true" : "false"}" title="बाद में समीक्षा के लिए मार्क करें">${IC.star} ${isFlagged ? "Review Marked" : "Review"}</button>
            ${qz.hintsEnabled && item.hint ? `<button class="btn btn-sm" id="toggleQuizHintBtn" style="white-space:nowrap;">${qz.hintShown[qz.idx] ? IC.eyeOff + " Hint छिपाएँ" : IC.bulb + " Hint"}</button>` : ""}
          </div>
        </div>
        ${renderQuestionFigure(item)}
        ${hintHtml}
        ${optionsHtml}
        ${instantFeedbackHtml}

        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-top:16px;">
          <button class="btn" id="prevQBtn" ${qz.idx === 0 ? "disabled" : ""}>${ICON_PREV} पिछला</button>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <button class="btn" id="clearOptBtn" ${qz.instantFeedback && selected !== null ? 'disabled title="Instant Practice में उत्तर लॉक रहता है"' : ""}>साफ़ करें</button>
            ${
              qz.idx < qz.questions.length - 1
                ? `<button class="btn btn-primary" id="nextQBtn">अगला ${ICON_NEXT}</button>`
                : `<button class="btn btn-success" id="submitQuizBtn">${IC.checkCircle} सबमिट करें (${answeredCount}/${qz.questions.length})</button>`
            }
          </div>
        </div>
      </div>

      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <button type="button" class="btn btn-sm" id="togglePaletteBtn" aria-expanded="${qz.paletteOpen ? "true" : "false"}">
            Question Palette (${answeredCount} / ${qz.questions.length}${flaggedCount ? ` • ${flaggedCount} Review` : ""}) ${qz.paletteOpen ? IC.chevronDown : IC.chevronRight}
          </button>
          <button class="btn btn-success btn-sm" id="submitQuizBtnTop">${IC.checkCircle} सबमिट करें</button>
        </div>
        <div class="q-palette ${qz.paletteOpen ? "" : "hidden"}">${paletteHtml}</div>
      </div>
    `;

    container.querySelectorAll("[data-opt]").forEach((el) => {
      const pickOpt = () => {
        const optIdx = Number(el.getAttribute("data-opt"));
        if (qz.instantFeedback && qz.answers[qz.idx] !== null) {
          if (optIdx === item.ans) return;
          if (!qz.inspectedOpts) qz.inspectedOpts = new Array(qz.questions.length).fill(null).map(() => ({}));
          if (!qz.inspectedOpts[qz.idx]) qz.inspectedOpts[qz.idx] = {};
          qz.inspectedOpts[qz.idx][optIdx] = !qz.inspectedOpts[qz.idx][optIdx];
          renderActiveQuiz(container, `[data-opt="${optIdx}"]`);
          return;
        }
        qz.answers[qz.idx] = optIdx;
        if (qz.instantFeedback) {
          if (!qz.inspectedOpts) qz.inspectedOpts = new Array(qz.questions.length).fill(null).map(() => ({}));
          if (!qz.inspectedOpts[qz.idx]) qz.inspectedOpts[qz.idx] = {};
          if (optIdx !== item.ans) qz.inspectedOpts[qz.idx][optIdx] = true;
        }
        renderActiveQuiz(container, qz.instantFeedback && optIdx === item.ans ? "#nextQBtn, #submitQuizBtn" : `[data-opt="${optIdx}"]`);
      };
      el.addEventListener("click", pickOpt);
      el.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          pickOpt();
        }
      });
    });

    document.getElementById("toggleQuizStarBtn")?.addEventListener("click", () => {
      const on = toggleQuestionBookmark(item.id);
      showToast(on ? "★ प्रश्न बुकमार्क किया गया!" : "बुकमार्क हटाया गया।");
      renderActiveQuiz(container, "#toggleQuizStarBtn");
    });

    document.getElementById("toggleQuizFlagBtn")?.addEventListener("click", () => {
      if (!Array.isArray(qz.flagged)) qz.flagged = new Array(qz.questions.length).fill(false);
      qz.flagged[qz.idx] = !qz.flagged[qz.idx];
      renderActiveQuiz(container, "#toggleQuizFlagBtn");
    });

    const hBtn = document.getElementById("toggleQuizHintBtn");
    if (hBtn) {
      hBtn.addEventListener("click", () => {
        qz.hintShown[qz.idx] = !qz.hintShown[qz.idx];
        renderActiveQuiz(container, "#toggleQuizHintBtn");
      });
    }

    container.querySelectorAll("[data-jump]").forEach((b) => {
      b.addEventListener("click", () => {
        const jIdx = Number(b.getAttribute("data-jump"));
        qz.idx = jIdx;
        renderActiveQuiz(container, `[data-jump="${jIdx}"]`);
      });
    });

    document.getElementById("togglePaletteBtn")?.addEventListener("click", () => {
      qz.paletteOpen = !qz.paletteOpen;
      renderActiveQuiz(container, "#togglePaletteBtn");
    });
    const pBtn = document.getElementById("prevQBtn");
    if (pBtn) pBtn.addEventListener("click", () => { if (qz.idx > 0) { qz.idx--; renderActiveQuiz(container); } });
    const nBtn = document.getElementById("nextQBtn");
    if (nBtn) nBtn.addEventListener("click", () => { if (qz.idx < qz.questions.length - 1) { qz.idx++; renderActiveQuiz(container); } });
    document.getElementById("clearOptBtn").addEventListener("click", () => {
      if (qz.instantFeedback && qz.answers[qz.idx] !== null) return;
      qz.answers[qz.idx] = null;
      renderActiveQuiz(container, "#clearOptBtn");
    });
    if (restoreFocusSelector) {
      container.querySelector(restoreFocusSelector)?.focus();
    }
    function confirmSubmitQuiz() {
      const unanswered = qz.answers.filter((a) => a === null).length;
      if (unanswered > 0 && !window.confirm(`अभी ${unanswered} प्रश्न बाकी हैं। क्या आप वाकई टेस्ट सबमिट करना चाहते हैं?`)) {
        return;
      }
      submitQuiz();
    }
    const s1 = document.getElementById("submitQuizBtn");
    if (s1) s1.addEventListener("click", confirmSubmitQuiz);
    document.getElementById("submitQuizBtnTop").addEventListener("click", confirmSubmitQuiz);
    document.getElementById("quitQuizBtn").addEventListener("click", () => {
      const hasAnswers = qz.answers.some((a) => a !== null);
      if (hasAnswers && !window.confirm("क्विज़ अभी चल रहा है — क्या आप वाकई बाहर निकलना चाहते हैं?")) {
        return;
      }
      if (qz.timerId) clearInterval(qz.timerId);
      state.quiz = null;
      if (history.state && history.state.quizActive) {
        try { history.back(); } catch { renderQuizHome(container); }
      } else {
        renderQuizHome(container);
      }
    });
  }

  function submitQuiz() {
    const qz = state.quiz;
    if (!qz) return;
    if (qz.timerId) clearInterval(qz.timerId);
    qz.submitted = true;

    let correct = 0;
    let wrong = 0;
    qz.questions.forEach((q, i) => {
      if (qz.answers[i] === null) return;
      const isRight = qz.answers[i] === q.ans;
      if (isRight) correct++;
      else wrong++;
      recordQuestionOutcome(q.id, isRight);
    });
    const attemptedCount = correct + wrong;
    if (attemptedCount > 0) {
      recordStudyActivity("question", attemptedCount);
    }

    const marksPerQ = Math.max(0.25, Number(qz.marksCorrect) || 1);
    const negPerQ = Math.max(0, Number(qz.negMarks) || 0);
    const rawMarks = correct * marksPerQ - wrong * negPerQ;
    const maxMarks = Math.max(1, qz.questions.length * marksPerQ);
    const pct = Math.max(0, Math.round((rawMarks / maxMarks) * 100));

    if (!qz.quizId) qz.quizId = generateQuizId();
    state.progress.hasStarted = true;
    state.progress.lastScore = { pct, label: `${rawMarks.toFixed(2).replace(/\.00$/, "")}/${maxMarks} (${qz.label})` };
    state.progress.quizHistory.push({
      quizId: qz.quizId,
      label: qz.label,
      score: correct,
      total: qz.questions.length,
      scoreText: `${rawMarks.toFixed(2).replace(/\.00$/, "")}/${maxMarks} Marks`,
      pct,
      date: new Date().toLocaleDateString("hi-IN"),
      questionIds: qz.questions.map((q) => q.id),
      answers: [...qz.answers],
      config: {
        chapterId: qz.chapterId || null,
        timerOn: Boolean(qz.timerOn),
        timerMin: Number(qz.timerMin) || Math.max(5, qz.questions.length),
        marksCorrect: Number(qz.marksCorrect) || 1,
        negMarks: Number(qz.negMarks) || 0,
        hintsEnabled: qz.hintsEnabled !== false,
        instantFeedback: Boolean(qz.instantFeedback)
      }
    });
    if (state.progress.quizHistory.length > 50) {
      state.progress.quizHistory = state.progress.quizHistory.slice(-50);
    }
    if (qz.chapterId) {
      const curSt = state.progress.chapters[qz.chapterId] || "not_started";
      if (pct === 100) {
        if (curSt !== "mastered") {
          state.progress.chapters[qz.chapterId] = "mastered";
          qz.autoStatusUpdate = "mastered";
        }
      } else if (pct >= 80) {
        if (curSt !== "mastered" && curSt !== "practised") {
          state.progress.chapters[qz.chapterId] = "practised";
          qz.autoStatusUpdate = "practised";
        }
      } else if (pct >= 33) {
        if (curSt === "not_started" || curSt === "learning") {
          state.progress.chapters[qz.chapterId] = "needs_revision";
          qz.autoStatusUpdate = "needs_revision";
        } else if (curSt === "practised" || curSt === "mastered") {
          qz.suggestRevision = true;
        }
      } else {
        if (curSt === "not_started") {
          state.progress.chapters[qz.chapterId] = "learning";
          qz.autoStatusUpdate = "learning";
        } else if (curSt === "practised" || curSt === "mastered") {
          qz.suggestRevision = true;
        }
      }
    }
    saveProgress();
    renderSubjectTree();

    renderQuizResult(document.getElementById("mainContent"));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderQuizResult(container) {
    const qz = state.quiz;
    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    const subStats = {};
    const weakTopics = new Set();

    qz.questions.forEach((q, i) => {
      if (!subStats[q.subject]) subStats[q.subject] = { total: 0, right: 0 };
      subStats[q.subject].total++;
      if (qz.answers[i] === q.ans) {
        correct++;
        subStats[q.subject].right++;
      } else if (qz.answers[i] === null) {
        skipped++;
        weakTopics.add(`${q.subject}: ${q.topic}`);
      } else {
        wrong++;
        weakTopics.add(`${q.subject}: ${q.topic}`);
      }
    });

    const total = qz.questions.length;
    const marksPerQ = Math.max(0.25, Number(qz.marksCorrect) || 1);
    const negPerQ = Math.max(0, Number(qz.negMarks) || 0);
    const marks = correct * marksPerQ - wrong * negPerQ;
    const maxMarks = Math.max(1, total * marksPerQ);
    const calcPct = Math.max(0, Math.round((marks / maxMarks) * 100));
    const pct = qz.legacyPct !== null && qz.legacyPct !== undefined ? Number(qz.legacyPct) : calcPct;
    const scoreDisplayText = qz.legacyScoreText ? qz.legacyScoreText : `${marks.toFixed(2).replace(/\.00$/, "")} / ${maxMarks} Marks`;

    const subHtml = Object.entries(subStats)
      .map(([k, v]) => `<span class="badge badge-blue">${k}: ${v.right}/${v.total}</span>`)
      .join(" ");

    if (!qz.resultExpanded) qz.resultExpanded = {};
    if (!qz.resultFilter) qz.resultFilter = "all";
    const wrongOrSkippedQs = qz.questions.filter((q, i) => qz.answers[i] !== q.ans);

    const reviewEntries = qz.questions
      .map((q, i) => ({ q, i, userAns: qz.answers[i], isRight: qz.answers[i] === q.ans }))
      .filter((entry) => {
        if (qz.resultFilter === "wrong") return !entry.isRight;
        if (qz.resultFilter === "correct") return entry.isRight;
        return true;
      });

    const reviewHtml = reviewEntries.length
      ? reviewEntries
          .map(({ q, i, userAns, isRight }) => {
        const isExpanded = Boolean(qz.resultExpanded[i]);
        const badgeText = isRight
          ? `सही (+${marksPerQ})`
          : userAns === null
          ? "छोड़ा (0)"
          : `गलत (${negPerQ > 0 ? "-" + negPerQ : "0"})`;

        const wrongWhyHtml =
          !isRight && userAns !== null && q.wrongReasons && q.wrongReasons[userAns]
            ? `<div class="wrong-reason-box"><strong>आपका चुना विकल्प (${String.fromCharCode(65 + userAns)}) गलत क्यों है:</strong> ${escapeHtml(q.wrongReasons[userAns])}</div>`
            : "";

        const allOptsHtml = isExpanded
          ? `<div class="res-options-list">
              ${q.options
                .map((opt, oi) => {
                  const isAnsOpt = oi === q.ans;
                  const isUserWrong = userAns === oi && !isAnsOpt;
                  const cls = isAnsOpt ? "correct" : isUserWrong ? "wrong" : "";
                  const tag = isAnsOpt
                    ? `<span class="opt-pick-tag">${userAns === oi ? "आपका उत्तर ✓" : "सही उत्तर"}</span>`
                    : isUserWrong
                    ? `<span class="opt-pick-tag">आपका उत्तर</span>`
                    : "";
                  const reasonTxt = q.wrongReasons && q.wrongReasons[oi]
                    ? `<div class="opt-why-wrong" style="color:${isAnsOpt ? "var(--success)" : "var(--text-muted)"};">${escapeHtml(q.wrongReasons[oi])}</div>`
                    : "";
                  return `
                    <div class="quiz-option ${cls}" style="cursor:default;flex-direction:column;gap:2px;">
                      <div class="opt-row">
                        <strong class="opt-letter">(${String.fromCharCode(65 + oi)})</strong>
                        <span class="opt-text">${escapeHtml(opt)}${renderOptionFigure(q, oi, true)}</span>
                        ${tag}
                      </div>
                      ${reasonTxt}
                    </div>
                  `;
                })
                .join("")}
            </div>`
          : "";

        return `
        <div class="card" style="border-left:5px solid ${isRight ? "var(--success)" : userAns === null ? "var(--text-muted)" : "var(--danger)"};">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                <span class="badge badge-purple">${escapeHtml(q.examTag)} (${escapeHtml(q.examYear)})</span>
                <span class="meta-pill-muted">QID: ${escapeHtml(String(q.id))}</span>
              </div>
              <strong style="display:block;margin-top:4px;white-space:pre-line;">Q${i + 1}. ${escapeHtml(q.q)}</strong>
            </div>
            <span class="badge ${isRight ? "badge-green" : "badge-red"}" style="flex-shrink:0;">${badgeText}</span>
          </div>
          ${renderQuestionFigure(q)}
          <div style="font-size:0.9rem;">
            ${!isRight && userAns !== null ? `<div>आपका उत्तर: <span style="color:var(--danger);font-weight:700;">(${String.fromCharCode(65 + userAns)}) ${escapeHtml(q.options[userAns])}</span></div>` : ""}
            <div>सही उत्तर: <span style="color:var(--success);font-weight:700;">(${String.fromCharCode(65 + q.ans)}) ${escapeHtml(q.options[q.ans])}</span>${renderOptionFigure(q, q.ans, true)}</div>
            ${!isExpanded ? wrongWhyHtml : ""}
            <div style="margin-top:8px;color:var(--text-muted);background:var(--surface-alt);padding:8px 10px;border-radius:8px;"><strong>सही व्याख्या:</strong> ${escapeHtml(q.exp)}</div>
            ${allOptsHtml}
            <div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-sm" data-res-toggle="${i}" aria-expanded="${isExpanded ? "true" : "false"}">
                ${isExpanded ? IC.eyeOff + " विकल्प छिपाएँ" : IC.eye + " सभी विकल्प व गलत कारण देखें"}
              </button>
              <button type="button" class="btn btn-sm ${state.progress.questionBookmarks && state.progress.questionBookmarks[String(q.id)] ? "btn-accent" : ""}" data-res-star="${q.id}">${IC.star} ${state.progress.questionBookmarks && state.progress.questionBookmarks[String(q.id)] ? "Saved ★" : "Save"}</button>
              <button type="button" class="btn btn-sm" data-res-addset="${i}" title="किसी Custom Category / Set में जोड़ें">${IC.bookmark} Category+</button>
              <button type="button" class="btn btn-sm" data-res-report="${i}">🚩 रिपोर्ट</button>
            </div>
          </div>
        </div>
      `;
      })
      .join("")
      : `<div class="card" style="color:var(--text-muted);">इस फ़िल्टर श्रेणी में कोई प्रश्न नहीं है।</div>`;

    let statusBannerHtml = "";
    if (qz.autoStatusUpdate === "mastered") {
      statusBannerHtml = `<div class="callout tip" style="margin-bottom:12px;">🏆 <strong>100% स्कोर!</strong> इस अध्याय का स्टेटस अपने-आप <strong>Mastered (पक्का याद)</strong> हो गया है।</div>`;
    } else if (qz.autoStatusUpdate === "practised") {
      statusBannerHtml = `<div class="callout tip" style="margin-bottom:12px;">🎉 <strong>80%+ स्कोर!</strong> इस अध्याय का स्टेटस अपने-आप <strong>Practised (अभ्यास किया)</strong> हो गया है।</div>`;
    } else if (qz.autoStatusUpdate === "needs_revision") {
      statusBannerHtml = `<div class="callout warn" style="margin-bottom:12px;">📝 स्कोर 33%–79% के बीच है — अध्याय का स्टेटस <strong>Needs Revision (दोहराना है)</strong> अपडेट किया गया है।</div>`;
    } else if (qz.autoStatusUpdate === "learning") {
      statusBannerHtml = `<div class="callout warn" style="margin-bottom:12px;">📖 स्कोर 33% से कम है — स्टेटस <strong>Learning (पढ़ रहे हैं)</strong> पर है, पहले अध्याय के नोट्स पढ़ें।</div>`;
    } else if (qz.suggestRevision && qz.chapterId) {
      const curStLabel = STATUS_LABELS[state.progress.chapters[qz.chapterId]] || "Practised/Mastered";
      statusBannerHtml = `
        <div class="callout warn" style="margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <span>रीटेस्ट स्कोर 80% से कम रहा, पर आपका स्टेटस <strong>${curStLabel}</strong> सुरक्षित रखा गया है।</span>
          <button class="btn btn-sm" id="markNeedsRevBtn">Needs Revision मार्क करें</button>
        </div>
      `;
    }

    const resTier = getQuizResultTier(pct);
    container.innerHTML = `
      <div class="hero-card tier-${resTier.key}">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="badge badge-purple quiz-id-pill">Quiz ID: ${escapeHtml(qz.quizId || "—")}</span>
            <span class="result-tier-badge tier-${resTier.key}">${resTier.svg} <span>${resTier.label}</span></span>
          </div>
          <button type="button" class="btn btn-sm" id="copyQuizFeedbackBtn">${IC.copy} Quiz ID व रिपोर्ट कॉपी</button>
        </div>
        <h1 class="title-with-icon" style="margin-top:0;">${resTier.svg} <span>परिणाम: ${escapeHtml(scoreDisplayText)} (${pct}%)</span></h1>
        <p>सही: <strong>${correct}</strong> | गलत: <strong>${wrong}</strong> | छोड़े गए: <strong>${skipped}</strong> &nbsp;|&nbsp; ${pct >= 33 ? "पासिंग सीमा (33%) से ऊपर!" : "अभी 33% से कम है — कमजोर टॉपिक दोहराएँ!"}</p>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">${subHtml}</div>
        ${statusBannerHtml}
        ${weakTopics.size ? `<div class="callout warn"><strong>दोहराने योग्य टॉपिक:</strong> ${escapeHtml(Array.from(weakTopics).join(" • "))}</div>` : ""}
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;">
          <button class="btn btn-primary" id="retakeQuizBtn">${IC.refresh} फिर से टेस्ट दें</button>
          ${wrongOrSkippedQs.length ? `<button class="btn btn-accent" id="retryWrongQuizBtn">${IC.zap} केवल गलत/छोड़े (${wrongOrSkippedQs.length}) दोहराएँ</button>` : ""}
          <button type="button" class="btn" id="saveResultAsSetBtn">${IC.bookmark} Saved Set में सेव करें</button>
          ${qz.chapterId ? `<button class="btn" id="backChapterBtn">${IC.book} अध्याय पर वापस जाएं</button>` : ""}
          <button class="btn" id="backQuizHomeBtn">${IC.sliders} Quiz Builder / अन्य टेस्ट</button>
        </div>
      </div>

      <div class="card" style="padding:12px 16px;">
        <div class="filter-pill-row" role="tablist" aria-label="Result Review Filter">
          <button type="button" class="settings-tab-btn ${qz.resultFilter === "all" ? "active" : ""}" data-res-filter="all">सभी प्रश्न (${total})</button>
          <button type="button" class="settings-tab-btn ${qz.resultFilter === "wrong" ? "active" : ""}" data-res-filter="wrong">गलत / छोड़े गए (${wrong + skipped})</button>
          <button type="button" class="settings-tab-btn ${qz.resultFilter === "correct" ? "active" : ""}" data-res-filter="correct">सही (${correct})</button>
        </div>
      </div>
      ${reviewHtml}
    `;

    bindTablistArrowKeys(Array.from(container.querySelectorAll("[data-res-filter]")), (btn) => {
      qz.resultFilter = btn.getAttribute("data-res-filter") || "all";
      renderQuizResult(container);
    });

    document.getElementById("copyQuizFeedbackBtn")?.addEventListener("click", async () => {
      const wrongIds = wrongOrSkippedQs.map((q) => q.id);
      const txt = `Quiz ID: ${qz.quizId || "—"} | ${qz.label} | Score: ${marks.toFixed(2).replace(/\.00$/, "")}/${maxMarks} (${pct}%) | QIDs (${qz.questions.length}): ${qz.questions.map((q) => q.id).join(", ")}${wrongIds.length ? ` | Wrong/Skipped QIDs: ${wrongIds.join(", ")}` : ""}`;
      const ok = await copyTextSafe(txt);
      showToast(ok ? `Quiz ID (${qz.quizId}) और विवरण कॉपी हो गया!` : "कॉपी नहीं हो सका।");
    });

    document.getElementById("saveResultAsSetBtn")?.addEventListener("click", () => {
      openSaveSetModal({
        name: qz.label || `Quiz Set (${qz.questions.length} Qs)`,
        category: DEFAULT_SAVED_SET_CATEGORIES[0],
        questions: qz.questions,
        config: {
          timerOn: qz.timerOn,
          timerMin: qz.timerMin || Math.max(5, qz.questions.length),
          marksCorrect: qz.marksCorrect,
          negMarks: qz.negMarks,
          hintsEnabled: qz.hintsEnabled,
          instantFeedback: qz.instantFeedback
        }
      });
    });

    document.getElementById("retryWrongQuizBtn")?.addEventListener("click", () => {
      launchQuizWithConfig({
        questions: shuffle(wrongOrSkippedQs),
        label: `${qz.label} — Weak Review (${wrongOrSkippedQs.length} Qs)`,
        chapterId: null,
        timerOn: qz.timerOn,
        timerMin: Math.max(5, wrongOrSkippedQs.length),
        marksCorrect: qz.marksCorrect,
        negMarks: qz.negMarks,
        hintsEnabled: qz.hintsEnabled,
        instantFeedback: true
      });
    });

    container.querySelectorAll("[data-res-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-res-toggle"));
        qz.resultExpanded[idx] = !qz.resultExpanded[idx];
        renderQuizResult(container);
      });
    });

    container.querySelectorAll("[data-res-star]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.getAttribute("data-res-star");
        const on = toggleQuestionBookmark(qid);
        showToast(on ? "★ प्रश्न बुकमार्क किया गया!" : "बुकमार्क हटाया गया।");
        renderQuizResult(container);
      });
    });

    container.querySelectorAll("[data-res-addset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-res-addset"));
        const qObj = qz.questions[idx];
        if (!qObj) return;
        openSaveSetModal({
          name: `${qObj.subject} — ${qObj.topic || "Custom Pick"}`,
          category: DEFAULT_SAVED_SET_CATEGORIES[0],
          questions: [qObj],
          preferExisting: (state.progress.savedQuizSets || []).length > 0
        });
      });
    });

    container.querySelectorAll("[data-res-report]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-res-report"));
        const qObj = qz.questions[idx];
        if (qObj) openQuestionReportModal(qObj, qz.quizId || null);
      });
    });

    const markRevBtn = document.getElementById("markNeedsRevBtn");
    if (markRevBtn && qz.chapterId) {
      markRevBtn.addEventListener("click", () => {
        state.progress.chapters[qz.chapterId] = "needs_revision";
        qz.suggestRevision = false;
        qz.autoStatusUpdate = "needs_revision";
        saveProgress();
        renderSubjectTree();
        renderQuizResult(container);
      });
    }

    document.getElementById("retakeQuizBtn").addEventListener("click", () => {
      launchQuizWithConfig({
        questions: shuffle(qz.questions),
        label: qz.label,
        chapterId: qz.chapterId || null,
        timerOn: qz.timerOn,
        timerMin: qz.timerMin || Math.max(5, Math.ceil(qz.questions.length)),
        marksCorrect: qz.marksCorrect,
        negMarks: qz.negMarks,
        hintsEnabled: qz.hintsEnabled,
        instantFeedback: qz.instantFeedback
      });
    });
    const backChBtn = document.getElementById("backChapterBtn");
    if (backChBtn && qz.chapterId) {
      backChBtn.addEventListener("click", () => {
        const ch = qz.chapterId;
        state.quiz = null;
        openChapter(ch);
      });
    }
    document.getElementById("backQuizHomeBtn").addEventListener("click", () => {
      state.quiz = null;
      if (history.state && history.state.quizActive) {
        replaceNavHistory({ view: "quiz", chapterId: null, subSectionId: null, quizActive: false, overlay: null });
      }
      renderQuizHome(container);
    });
  }

  // ==================== FLASHCARDS ====================
  let customFcFormOpen = false;
  let editingCustomFcId = null;

  function getActiveFlashcardsDeck() {
    const yearPool = filterByYearMode(getAllFlashcardsMerged(), getFlashcardYear);
    const fcStatusMap = state.progress.flashcards || {};
    const fcStarsMap = state.progress.flashcardStars || {};

    let orderedPool = [...yearPool];
    if (Array.isArray(state.flashcardOrderIds) && state.flashcardOrderIds.length) {
      const byId = new Map(yearPool.map((c) => [String(c.id), c]));
      const arranged = [];
      const used = new Set();
      state.flashcardOrderIds.forEach((id) => {
        const key = String(id);
        if (byId.has(key) && !used.has(key)) {
          arranged.push(byId.get(key));
          used.add(key);
        }
      });
      yearPool.forEach((c) => {
        const key = String(c.id);
        if (!used.has(key)) arranged.push(c);
      });
      orderedPool = arranged;
    }

    const tags = ["ALL", ...Array.from(new Set(yearPool.map((f) => f.tag)))];
    if (!tags.includes(state.flashcardTag)) state.flashcardTag = "ALL";
    const tagPool = state.flashcardTag === "ALL" ? orderedPool : orderedPool.filter((f) => f.tag === state.flashcardTag);

    const knownCount = yearPool.filter((c) => fcStatusMap[c.id] === "known").length;
    const reviewCount = yearPool.filter((c) => fcStatusMap[c.id] === "review").length;
    const starredCount = yearPool.filter((c) => Boolean(fcStarsMap[c.id])).length;
    const customCount = yearPool.filter((c) => Boolean(c.custom)).length;

    const modeCounts = {
      all: tagPool.length,
      due: tagPool.filter((c) => fcStatusMap[c.id] !== "known").length,
      review: tagPool.filter((c) => fcStatusMap[c.id] === "review").length,
      starred: tagPool.filter((c) => Boolean(fcStarsMap[c.id])).length,
      known: tagPool.filter((c) => fcStatusMap[c.id] === "known").length,
      custom: tagPool.filter((c) => Boolean(c.custom)).length
    };

    const mode = state.flashcardFilterMode || "all";
    const list = tagPool.filter((c) => {
      if (mode === "due") return fcStatusMap[c.id] !== "known";
      if (mode === "review") return fcStatusMap[c.id] === "review";
      if (mode === "starred") return Boolean(fcStarsMap[c.id]);
      if (mode === "known") return fcStatusMap[c.id] === "known";
      if (mode === "custom") return Boolean(c.custom);
      return true;
    });

    state.flashcardList = list;
    return {
      yearPool,
      tags,
      list,
      fcStatusMap,
      fcStarsMap,
      stats: { total: yearPool.length, known: knownCount, review: reviewCount, starred: starredCount, custom: customCount },
      modeCounts
    };
  }

  function flipFlashcardDOM() {
    const card3d = document.getElementById("fcCard3d");
    if (!card3d) return false;
    state.flashcardFlipped = !state.flashcardFlipped;
    card3d.classList.toggle("is-flipped", state.flashcardFlipped);
    card3d.setAttribute("aria-pressed", state.flashcardFlipped ? "true" : "false");
    const flipBtn = document.getElementById("fcFlipBtn");
    if (flipBtn) {
      flipBtn.innerHTML = `${IC.refresh} ${state.flashcardFlipped ? "प्रश्न देखें (Front)" : "उत्तर देखें (Flip)"}`;
    }
    return true;
  }

  function toggleFlashcardStar(cardId, container) {
    if (!state.progress.flashcardStars) state.progress.flashcardStars = {};
    if (state.progress.flashcardStars[cardId]) delete state.progress.flashcardStars[cardId];
    else state.progress.flashcardStars[cardId] = true;
    saveProgress();
    const isStarred = Boolean(state.progress.flashcardStars[cardId]);
    if (state.flashcardFilterMode === "starred" && !isStarred) {
      state.flashcardFlipped = false;
      renderFlashcards(container);
      return;
    }
    document.querySelectorAll("[data-fc-star-btn]").forEach((btn) => {
      btn.classList.toggle("starred", isStarred);
      btn.setAttribute("aria-pressed", isStarred ? "true" : "false");
      btn.title = isStarred ? "Star हटाएँ" : "Star करें (Important)";
    });
    const starBadge = document.getElementById("fcStatStarCount");
    if (starBadge) {
      const { stats } = getActiveFlashcardsDeck();
      starBadge.textContent = String(stats.starred);
    }
    showToast(isStarred ? "★ कार्ड बुकमार्क (Starred) किया गया" : "बुकमार्क हटाया गया");
  }

  const FLASHCARD_TAG_FALLBACK = {
    Safety: "tt_1_safety",
    Measuring: "tt_4_calipers",
    Micrometer: "tt_5_micrometer",
    Marking: "tt_6_marking",
    Fitting: "tt_7_basic_fitting",
    Materials: "tt_8_materials",
    "Sheet/Weld": "tt_9_sheet_metal",
    Drilling: "tt_11_drilling_threads",
    Gauges: "tt_12_fits_grinding",
    "Lathe & Maint": "tt_13_lathe_maint",
    "Practical (PR1)": "pr_1_bench_fitting",
    WCS: "wcs_1_math",
    ED: "ed_1_basics",
    ES: "es_1_comm_soft"
  };

  function getFlashcardNoteTarget(card) {
    if (card && card.custom && !card.ch && !FLASHCARD_TAG_FALLBACK[card.tag]) {
      return null;
    }
    const ch = (card && card.ch && window.ITI_NOTES[card.ch]) ? card.ch : (FLASHCARD_TAG_FALLBACK[card && card.tag] || "tt_1_safety");
    const sub = card && card.sub ? card.sub : null;
    const note = window.ITI_NOTES[ch];
    const subObj = note && sub && Array.isArray(note.subSections) ? note.subSections.find((s) => s.id === sub) : null;
    const label = subObj ? subObj.title : (note ? note.title : "Detailed Notes");
    return { ch, sub: subObj ? subObj.id : null, label };
  }

  function openFlashcardDetailedNotes(ch, sub) {
    if (!ch || !window.ITI_NOTES[ch]) return;
    const isY2 = /^(tt2|es2|wcs2|ed2|pr2)_/.test(ch);
    if ((isY2 && state.yearFilter === "y1") || (!isY2 && state.yearFilter === "y2")) {
      state.yearFilter = "mix";
      saveYearFilter("mix");
      syncYearFilterPills();
      syncHeaderBrandSub();
      updateSidebarProgress();
    }
    openChapter(ch, sub || null);
  }

  function getFlashcardShareLink(cardId) {
    const base =
      location.protocol === "http:" || location.protocol === "https:"
        ? `${location.origin}${location.pathname}`
        : LIVE_SITE_URL;
    return `${base}?view=flashcards&fc=${encodeURIComponent(cardId)}`;
  }

  async function copyFlashcard(card) {
    if (!card) return;
    const txt = `[${card.tag}] ${card.q}\nउत्तर: ${card.a}`;
    const ok = await copyTextSafe(txt);
    showToast(ok ? "फ्लैशकार्ड कॉपी हो गया!" : "कॉपी नहीं हो सका।");
  }

  function shareFlashcard(card) {
    if (!card) return;
    shareNotesText(
      `ITI Fitter Flashcard (${card.tag})`,
      `प्रश्न: ${card.q}\n\nउत्तर: ${card.a}`,
      getFlashcardShareLink(card.id)
    );
  }

  let isFcAnimating = false;
  let fcAnimTimerId = null;

  function navigateFlashcard(dir, container, customDelayMs) {
    const { list } = getActiveFlashcardsDeck();
    if (!list.length) return;
    if (list.length === 1) {
      state.flashcardFlipped = false;
      renderFlashcards(container);
      return;
    }
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const motionBox = document.getElementById("fcMotionBox");
    const stage = motionBox ? motionBox.closest(".fc-stage") : null;
    const stepDelta = dir === "prev" ? -1 : 1;

    const commitStep = () => {
      isFcAnimating = false;
      fcAnimTimerId = null;
      state.flashcardIdx = (state.flashcardIdx + stepDelta + list.length) % list.length;
      state.flashcardFlipped = false;
      state.flashcardEnterDir = dir;
      renderFlashcards(container);
    };

    if (reduced || !motionBox || customDelayMs === 0) {
      if (fcAnimTimerId) clearTimeout(fcAnimTimerId);
      commitStep();
      return;
    }
    if (isFcAnimating) return;
    isFcAnimating = true;
    motionBox.style.transition = "";
    motionBox.style.transform = "";
    motionBox.classList.remove("fc-enter-next", "fc-enter-prev");
    motionBox.classList.add(dir === "prev" ? "fc-exit-prev" : "fc-exit-next");
    if (stage && dir === "next") stage.classList.add("is-advancing");
    fcAnimTimerId = setTimeout(commitStep, typeof customDelayMs === "number" ? customDelayMs : 155);
  }

  function rateCurrentFlashcard(cardId, rating, container) {
    if (isFcAnimating) return;
    if (!state.progress.flashcards) state.progress.flashcards = {};
    state.progress.flashcards[cardId] = rating;
    state.progress.hasStarted = true;
    saveProgress();
    const fcAwardKey = `${getLocalDateStr()}::${cardId}`;
    if (!awardedFcIdsToday.has(fcAwardKey) && !hasDailyAwardKey("fc", fcAwardKey)) {
      awardedFcIdsToday.add(fcAwardKey);
      markDailyAwardKey("fc", fcAwardKey);
      recordStudyActivity("question", 1);
    }

    const prevLen = state.flashcardList.length;
    const motionBox = document.getElementById("fcMotionBox");
    const stage = motionBox ? motionBox.closest(".fc-stage") : null;
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const commitRate = () => {
      isFcAnimating = false;
      fcAnimTimerId = null;
      state.flashcardFlipped = false;
      const { list } = getActiveFlashcardsDeck();
      if (list.length === prevLen && list.length > 0) {
        state.flashcardIdx = (state.flashcardIdx + 1) % list.length;
      } else if (state.flashcardIdx >= list.length) {
        state.flashcardIdx = 0;
      }
      state.flashcardEnterDir = "next";
      renderFlashcards(container);
    };

    if (reduced || !motionBox) {
      commitRate();
      return;
    }
    isFcAnimating = true;
    motionBox.style.transition = "";
    motionBox.style.transform = "";
    motionBox.classList.remove("fc-enter-next", "fc-enter-prev");
    motionBox.classList.add("fc-exit-next");
    if (stage) stage.classList.add("is-advancing");
    fcAnimTimerId = setTimeout(commitRate, 155);
  }

  function renderFlashcards(container) {
    const deck = getActiveFlashcardsDeck();
    const { yearPool, tags, list, fcStatusMap, fcStarsMap, stats, modeCounts } = deck;
    if (!yearPool.length) return;
    if (state.flashcardIdx >= list.length) state.flashcardIdx = 0;
    if (state.flashcardIdx < 0) state.flashcardIdx = 0;

    const masteryPct = stats.total ? Math.round((stats.known / stats.total) * 100) : 0;
    const modes = [
      { id: "all", label: "सभी", count: modeCounts.all },
      { id: "due", label: "अभ्यास बाकी", count: modeCounts.due },
      { id: "review", label: "दोहराएँ", count: modeCounts.review },
      { id: "starred", label: "★ Starred", count: modeCounts.starred },
      { id: "known", label: "✓ पक्का याद", count: modeCounts.known },
      { id: "custom", label: "मेरे कार्ड (Custom)", count: modeCounts.custom }
    ];

    const editingCard = editingCustomFcId
      ? (state.progress.customFlashcards || []).find((c) => String(c.id) === String(editingCustomFcId))
      : null;
    const tagSuggestions = Array.from(new Set(["Custom", "Formula", "Safety", "Micrometer", "WCS", "ED", "ES", ...tags.filter((t) => t !== "ALL")]));
    const chOptions = getAllChaptersFlat();

    const customEditorHtml = customFcFormOpen
      ? `
      <div class="card custom-fc-editor" id="customFcEditorCard">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
          <h2 class="title-with-icon" style="margin:0;font-size:1.1rem;color:var(--primary);">
            ${editingCard ? IC.edit : IC.plus}
            <span>${editingCard ? "कस्टम फ्लैशकार्ड संपादित करें (Edit)" : "नया कस्टम फ्लैशकार्ड बनाएँ (Create Custom Card)"}</span>
          </h2>
          <button type="button" class="icon-btn" id="closeCustomFcFormBtn" aria-label="बंद करें">${IC.close}</button>
        </div>
        <div class="control-grid" style="margin-top:0;">
          <label class="field-label">प्रश्न / सामने का भाग (Front — Question) *
            <textarea id="custFcQInp" class="field-input cust-fc-textarea" rows="2" placeholder="जैसे: Vernier Bevel Protractor का Least Count कितना होता है?">${escapeHtml(editingCard ? editingCard.q : "")}</textarea>
          </label>
          <label class="field-label">उत्तर / पीछे का भाग (Back — Answer) *
            <textarea id="custFcAInp" class="field-input cust-fc-textarea" rows="2" placeholder="जैसे: 5 मिनट (5') — Main scale 1° और Vernier 23° को 12 भागों में बाँटा जाता है।">${escapeHtml(editingCard ? editingCard.a : "")}</textarea>
          </label>
        </div>
        <div class="control-grid">
          <label class="field-label">टैग / श्रेणी (Tag)
            <input type="text" id="custFcTagInp" class="field-input" list="custFcTagList" value="${escapeHtml(editingCard ? editingCard.tag : (state.flashcardTag !== "ALL" ? state.flashcardTag : "Custom"))}" placeholder="Custom, Formula, Micrometer..." />
            <datalist id="custFcTagList">
              ${tagSuggestions.map((t) => `<option value="${escapeHtml(t)}"></option>`).join("")}
            </datalist>
          </label>
          <label class="field-label">वर्ष (Year)
            <select id="custFcYearSel" class="field-select">
              <option value="1" ${(editingCard ? editingCard.year : (state.yearFilter === "y2" ? 2 : 1)) === 1 ? "selected" : ""}>Year 1</option>
              <option value="2" ${(editingCard ? editingCard.year : (state.yearFilter === "y2" ? 2 : 1)) === 2 ? "selected" : ""}>Year 2</option>
            </select>
          </label>
          <label class="field-label">संबंधित अध्याय (Link Chapter — Optional)
            <select id="custFcChSel" class="field-select">
              <option value="">कोई नहीं (Optional)</option>
              ${chOptions.map((c) => `<option value="${escapeHtml(c.id)}" ${editingCard && editingCard.ch === c.id ? "selected" : ""}>${escapeHtml(c.subjectId)}: ${escapeHtml(c.title)}</option>`).join("")}
            </select>
          </label>
        </div>
        <div id="custFcFormErr" style="font-size:0.82rem;color:var(--danger);margin-bottom:8px;"></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary btn-sm" id="saveCustomFcBtn">${IC.check} ${editingCard ? "बदलाव सेव करें" : "कार्ड सेव करें"}</button>
          <button type="button" class="btn btn-sm" id="cancelCustomFcBtn">रद्द करें</button>
        </div>
      </div>
    `
      : "";

    let bodyHtml = "";
    if (state.flashcardBrowseMode) {
      bodyHtml = `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <strong>डेक सूची (<span id="fcBrowseCount">${list.length}</span> कार्ड) — किसी भी कार्ड पर क्लिक कर अभ्यास खोलें</strong>
            <input type="search" id="fcBrowseSearchInp" class="field-input" style="max-width:280px;min-height:38px;padding:6px 12px;" value="${escapeHtml(state.flashcardSearch || "")}" placeholder="कार्ड खोजें..." />
          </div>
          <div id="fcBrowseListWrap"></div>
        </div>
      `;
    } else if (!list.length) {
      const modeTitle =
        state.flashcardFilterMode === "custom"
          ? "आपने अभी कोई कस्टम फ्लैशकार्ड नहीं बनाया है!"
          : state.flashcardFilterMode === "due"
          ? "इस विषय के सभी कार्ड पक्के याद (Mastered) हो चुके हैं!"
          : state.flashcardFilterMode === "review"
          ? "दोहराने (Needs Revision) के लिए कोई कार्ड बाकी नहीं है!"
          : state.flashcardFilterMode === "starred"
          ? "अभी कोई Starred ★ कार्ड नहीं है।"
          : "इस श्रेणी में कोई कार्ड नहीं है।";
      bodyHtml = `
        <div class="flashcard-wrap">
          <div class="card" style="text-align:center;padding:28px 20px;">
            <div style="color:var(--success);margin-bottom:8px;">${IC.award}</div>
            <h2 style="margin:0 0 8px;font-size:1.2rem;">${modeTitle}</h2>
            <p style="margin:0 0 16px;color:var(--text-muted);font-size:0.9rem;">${state.flashcardFilterMode === "custom" ? "अपने खुद के सूत्र, टूल परिभाषा या याद रखने वाले बिंदु कार्ड के रूप में जोड़ें।" : "आप \"सभी\" फ़िल्टर पर जाकर पूरा डेक दोबारा रिवाइज़ कर सकते हैं।"}</p>
            <div style="display:flex;justify-content:center;flex-wrap:wrap;gap:8px;">
              ${state.flashcardFilterMode === "custom" ? `<button type="button" class="btn btn-primary" id="fcEmptyCreateCustomBtn">${IC.plus} नया कार्ड बनाएँ</button>` : ""}
              <button type="button" class="btn ${state.flashcardFilterMode === "custom" ? "" : "btn-primary"}" id="fcEmptyShowAllBtn">${IC.cards} सभी कार्ड देखें (${modeCounts.all})</button>
              ${state.flashcardTag !== "ALL" ? `<button type="button" class="btn" id="fcEmptyAllTagsBtn">सभी विषय चुनें</button>` : ""}
            </div>
          </div>
        </div>
      `;
    } else {
      const card = list[state.flashcardIdx];
      const nextCard = list.length > 1 ? list[(state.flashcardIdx + 1) % list.length] : null;
      const noteTarget = getFlashcardNoteTarget(card);
      const curSt = fcStatusMap[card.id];
      const isStarred = Boolean(fcStarsMap[card.id]);
      const stChip =
        curSt === "known"
          ? `<span class="badge badge-green">✓ पक्का याद</span>`
          : curSt === "review"
          ? `<span class="badge badge-amber">↻ दोहराना है</span>`
          : `<span class="badge badge-blue">नया कार्ड</span>`;
      const customChip = card.custom ? `<span class="badge badge-purple">Custom</span>` : "";
      const customCardBtns = card.custom
        ? `<button type="button" class="fc-icon-btn" data-fc-edit-id="${escapeHtml(String(card.id))}" aria-label="Edit flashcard" title="संपादित करें">${IC.edit}</button>
           <button type="button" class="fc-icon-btn fc-del-btn" data-fc-del-id="${escapeHtml(String(card.id))}" aria-label="Delete flashcard" title="हटाएँ">${IC.trash}</button>`
        : "";
      const posPct = list.length ? Math.round(((state.flashcardIdx + 1) / list.length) * 100) : 100;
      const enterCls = state.flashcardEnterDir === "next" ? "fc-enter-next" : state.flashcardEnterDir === "prev" ? "fc-enter-prev" : "";
      state.flashcardEnterDir = null;

      const peekHtml = nextCard
        ? `
          <div class="fc-peek-next" id="fcPeekNext" role="button" tabindex="0" aria-label="अगला कार्ड खोलें: ${escapeHtml(nextCard.q)}" title="अगले कार्ड पर जाएँ">
            <div class="fc-peek-bar">
              <span class="fc-peek-label">Next:</span>
              <span class="fc-peek-tag">${escapeHtml(nextCard.tag)}</span>
              <span class="fc-peek-q">${escapeHtml(nextCard.q)}</span>
              <span>${ICON_NEXT}</span>
            </div>
          </div>
        `
        : "";

      const notesLinkHtml = noteTarget
        ? `<button type="button" class="fc-notes-link-btn" data-fc-open-notes="${escapeHtml(noteTarget.ch)}::${escapeHtml(noteTarget.sub || "")}" title="${escapeHtml(noteTarget.label)}">${IC.book} विस्तृत नोट्स पढ़ें ${ICON_NEXT}</button>`
        : "";

      bodyHtml = `
        <div class="flashcard-wrap">
          <div class="fc-stage ${list.length > 1 ? "has-stack" : ""}">
            ${list.length > 2 ? `<div class="fc-deck-shadow back-2" aria-hidden="true"></div>` : ""}
            ${peekHtml}
            <div class="fc-motion-box ${enterCls}" id="fcMotionBox">
              <div class="fc-card-3d ${state.flashcardFlipped ? "is-flipped" : ""}" id="fcCard3d" role="button" tabindex="0" aria-pressed="${state.flashcardFlipped ? "true" : "false"}" aria-label="फ्लैशकार्ड पलटें">
              <!-- Front: Question -->
              <div class="fc-face fc-front">
                <div class="fc-card-top">
                  <div class="fc-card-meta">
                    <span class="badge badge-blue">${escapeHtml(card.tag)}</span>
                    ${customChip}
                    ${stChip}
                  </div>
                  <div class="fc-card-counter-wrap">
                    <span class="fc-counter">${state.flashcardIdx + 1} / ${list.length}</span>
                    ${customCardBtns}
                    <button type="button" class="fc-icon-btn" data-fc-copy-btn aria-label="Copy flashcard" title="कॉपी करें">${IC.copy}</button>
                    <button type="button" class="fc-icon-btn" data-fc-share-btn aria-label="Share flashcard" title="शेयर करें">${IC.share}</button>
                    <button type="button" class="fc-star-btn ${isStarred ? "starred" : ""}" data-fc-star-btn aria-label="Star card" aria-pressed="${isStarred ? "true" : "false"}" title="${isStarred ? "Star हटाएँ" : "Star करें (Important)"}">
                      ${IC.star}
                    </button>
                  </div>
                </div>
                <div class="fc-card-body">
                  <div class="flashcard-text">${escapeHtml(card.q)}</div>
                </div>
                <div class="fc-card-footer">
                  ${notesLinkHtml}
                </div>
              </div>

              <!-- Back: Answer -->
              <div class="fc-face fc-back">
                <div class="fc-card-top">
                  <div class="fc-card-meta">
                    <span class="badge badge-green">उत्तर (Answer)</span>
                    <span class="badge badge-purple">${escapeHtml(card.tag)}</span>
                    ${customChip}
                  </div>
                  <div class="fc-card-counter-wrap">
                    <span class="fc-counter">${state.flashcardIdx + 1} / ${list.length}</span>
                    ${customCardBtns}
                    <button type="button" class="fc-icon-btn" data-fc-copy-btn aria-label="Copy flashcard" title="कॉपी करें">${IC.copy}</button>
                    <button type="button" class="fc-icon-btn" data-fc-share-btn aria-label="Share flashcard" title="शेयर करें">${IC.share}</button>
                    <button type="button" class="fc-star-btn ${isStarred ? "starred" : ""}" data-fc-star-btn aria-label="Star card" aria-pressed="${isStarred ? "true" : "false"}" title="${isStarred ? "Star हटाएँ" : "Star करें (Important)"}">
                      ${IC.star}
                    </button>
                  </div>
                </div>
                <div class="fc-card-body">
                  <div class="fc-q-reminder">${escapeHtml(card.q)}</div>
                  <div class="flashcard-text">${escapeHtml(card.a)}</div>
                </div>
                <div class="fc-card-footer">
                  ${notesLinkHtml}
                </div>
              </div>
            </div>
            </div>
          </div>

          <div class="fc-confidence-row">
            <button type="button" class="fc-rate-btn review ${curSt === "review" ? "active" : ""}" id="fcMarkReviewBtn">
              ${IC.refresh} फिर से दोहराएँ
            </button>
            <button type="button" class="fc-rate-btn known ${curSt === "known" ? "active" : ""}" id="fcMarkKnownBtn">
              ${IC.check} याद हो गया (Got It)
            </button>
          </div>

          <div class="fc-actions">
            <button type="button" class="btn" id="fcPrevBtn">${ICON_PREV} पिछला</button>
            <button type="button" class="btn btn-primary" id="fcFlipBtn">${IC.refresh} ${state.flashcardFlipped ? "प्रश्न देखें (Front)" : "उत्तर देखें (Flip)"}</button>
            <button type="button" class="btn" id="fcNextBtn">अगला ${ICON_NEXT}</button>
          </div>

          <div class="fc-pos-track" title="Deck position ${state.flashcardIdx + 1} of ${list.length}">
            <div class="fc-pos-fill" style="width:${posPct}%"></div>
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="card fc-hero">
        <div class="fc-hero-top">
          <div>
            <h1 class="title-with-icon" style="margin:0;font-size:1.38rem;">${IC.cards} <span>Active Recall Flashcards (${getYearModeLabel()})</span></h1>
          </div>
          <div class="fc-hero-actions">
            <button type="button" class="btn btn-primary btn-sm" id="openAddCustomFcBtn">${IC.plus} नया कार्ड बनाएँ</button>
            <button type="button" class="btn btn-sm" id="shuffleFcBtn">${IC.shuffle} Shuffle</button>
            <button type="button" class="btn btn-sm ${state.flashcardBrowseMode ? "btn-primary" : ""}" id="toggleFcBrowseBtn">${IC.listCheck} ${state.flashcardBrowseMode ? "कार्ड मोड" : "सूची (List)"}</button>
            <button type="button" class="btn btn-sm" id="resetFcProgBtn" title="इस सत्र की Flashcard प्रगति रीसेट करें">${IC.refresh} रीसेट</button>
          </div>
        </div>

        <div class="fc-stats-row">
          <span class="badge badge-green">✓ Mastered: ${stats.known} / ${stats.total} (${masteryPct}%)</span>
          <span class="badge badge-amber">↻ दोहराएँ: ${stats.review}</span>
          <span class="badge badge-purple">★ Starred:&nbsp;<span id="fcStatStarCount">${stats.starred}</span></span>
          ${stats.custom ? `<span class="badge badge-blue">✎ मेरे कार्ड: ${stats.custom}</span>` : ""}
        </div>
        <div class="fc-mastery-track">
          <div class="fc-mastery-fill" style="width:${masteryPct}%"></div>
        </div>

        <div class="fc-mode-tabs" role="tablist" aria-label="Flashcard Study Mode">
          ${modes
            .map(
              (m) => `<button type="button" class="fc-mode-pill ${state.flashcardFilterMode === m.id ? "active" : ""}" data-fc-mode="${m.id}">${m.label} (${m.count})</button>`
            )
            .join("")}
        </div>

        <div class="fc-tag-strip" role="group" aria-label="Topic Filter">
          ${tags
            .map((t) => {
              const cnt = t === "ALL" ? yearPool.length : yearPool.filter((f) => f.tag === t).length;
              return `<button type="button" class="fc-tag-pill ${state.flashcardTag === t ? "active" : ""}" data-fc-tag="${escapeHtml(t)}">${escapeHtml(t)} (${cnt})</button>`;
            })
            .join("")}
        </div>
      </div>

      ${customEditorHtml}
      ${bodyHtml}
    `;

    // Custom Flashcard Create / Edit / Delete handlers
    function openCustomForm(editId) {
      editingCustomFcId = editId || null;
      customFcFormOpen = true;
      renderFlashcards(container);
      setTimeout(() => document.getElementById("custFcQInp")?.focus(), 20);
    }

    document.getElementById("openAddCustomFcBtn")?.addEventListener("click", () => {
      if (customFcFormOpen && !editingCustomFcId) {
        customFcFormOpen = false;
        renderFlashcards(container);
      } else {
        openCustomForm(null);
      }
    });
    document.getElementById("fcEmptyCreateCustomBtn")?.addEventListener("click", () => openCustomForm(null));
    document.getElementById("closeCustomFcFormBtn")?.addEventListener("click", () => {
      customFcFormOpen = false;
      editingCustomFcId = null;
      renderFlashcards(container);
    });
    document.getElementById("cancelCustomFcBtn")?.addEventListener("click", () => {
      customFcFormOpen = false;
      editingCustomFcId = null;
      renderFlashcards(container);
    });
    document.getElementById("saveCustomFcBtn")?.addEventListener("click", () => {
      const qVal = (document.getElementById("custFcQInp")?.value || "").trim();
      const aVal = (document.getElementById("custFcAInp")?.value || "").trim();
      const tagVal = (document.getElementById("custFcTagInp")?.value || "").trim() || "Custom";
      const yrVal = Number(document.getElementById("custFcYearSel")?.value) === 2 ? 2 : 1;
      const chVal = document.getElementById("custFcChSel")?.value || "";
      const errEl = document.getElementById("custFcFormErr");
      if (!qVal || !aVal) {
        if (errEl) errEl.textContent = "⚠️ कृपया प्रश्न (Front) और उत्तर (Back) दोनों लिखें।";
        return;
      }
      if (!Array.isArray(state.progress.customFlashcards)) state.progress.customFlashcards = [];

      let targetId = editingCustomFcId;
      if (editingCustomFcId) {
        const idx = state.progress.customFlashcards.findIndex((c) => String(c.id) === String(editingCustomFcId));
        if (idx >= 0) {
          state.progress.customFlashcards[idx] = {
            ...state.progress.customFlashcards[idx],
            q: qVal,
            a: aVal,
            tag: tagVal,
            year: yrVal,
            ch: chVal || undefined,
            custom: true
          };
        }
      } else {
        targetId = `cust_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
        state.progress.customFlashcards.unshift({
          id: targetId,
          q: qVal,
          a: aVal,
          tag: tagVal,
          year: yrVal,
          ch: chVal || undefined,
          custom: true,
          createdAt: Date.now()
        });
      }
      saveProgress();
      customFcFormOpen = false;
      const wasEditing = Boolean(editingCustomFcId);
      editingCustomFcId = null;
      if ((yrVal === 2 && state.yearFilter === "y1") || (yrVal === 1 && state.yearFilter === "y2")) {
        state.yearFilter = "mix";
        saveYearFilter("mix");
        syncYearFilterPills();
        syncHeaderBrandSub();
        renderSubjectTree();
        updateSidebarProgress();
      }
      state.flashcardTag = "ALL";
      if (state.flashcardFilterMode === "known" || state.flashcardFilterMode === "starred" || state.flashcardFilterMode === "review") {
        state.flashcardFilterMode = "all";
      }
      state.flashcardFlipped = false;
      const { list: nextList } = getActiveFlashcardsDeck();
      const newIdx = nextList.findIndex((c) => String(c.id) === String(targetId));
      if (newIdx >= 0) state.flashcardIdx = newIdx;
      renderFlashcards(container);
      showToast(wasEditing ? "✅ कस्टम फ्लैशकार्ड अपडेट हो गया!" : "✅ नया कस्टम फ्लैशकार्ड सेव हो गया!");
    });

    container.querySelectorAll("[data-fc-edit-id]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openCustomForm(btn.getAttribute("data-fc-edit-id"));
      });
    });

    container.querySelectorAll("[data-fc-del-id]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const delId = btn.getAttribute("data-fc-del-id");
        if (!window.confirm("क्या आप यह कस्टम फ्लैशकार्ड हटाना चाहते हैं?")) return;
        state.progress.customFlashcards = (state.progress.customFlashcards || []).filter((c) => String(c.id) !== String(delId));
        if (state.progress.flashcards) delete state.progress.flashcards[delId];
        if (state.progress.flashcardStars) delete state.progress.flashcardStars[delId];
        if (String(editingCustomFcId) === String(delId)) {
          customFcFormOpen = false;
          editingCustomFcId = null;
        }
        saveProgress();
        state.flashcardFlipped = false;
        renderFlashcards(container);
        showToast("कस्टम फ्लैशकार्ड हटा दिया गया।");
      });
    });

    // Mode, Tag & Header Actions
    container.querySelectorAll("[data-fc-mode]").forEach((b) => {
      b.addEventListener("click", () => {
        state.flashcardFilterMode = b.getAttribute("data-fc-mode");
        state.flashcardIdx = 0;
        state.flashcardFlipped = false;
        renderFlashcards(container);
      });
    });

    container.querySelectorAll("[data-fc-tag]").forEach((b) => {
      b.addEventListener("click", () => {
        state.flashcardTag = b.getAttribute("data-fc-tag");
        state.flashcardIdx = 0;
        state.flashcardFlipped = false;
        renderFlashcards(container);
      });
    });

    document.getElementById("shuffleFcBtn").addEventListener("click", () => {
      const shuffled = shuffle(yearPool);
      state.flashcardOrderIds = shuffled.map((c) => c.id);
      state.flashcardIdx = 0;
      state.flashcardFlipped = false;
      renderFlashcards(container);
      showToast("कार्ड्स शफ़ल (Shuffle) किए गए!");
    });

    document.getElementById("toggleFcBrowseBtn").addEventListener("click", () => {
      state.flashcardBrowseMode = !state.flashcardBrowseMode;
      renderFlashcards(container);
    });

    document.getElementById("resetFcProgBtn").addEventListener("click", () => {
      if (!window.confirm("क्या आप इन फ्लैशकार्ड्स की Mastered/Revise प्रगति रीसेट करना चाहते हैं?")) return;
      yearPool.forEach((c) => {
        if (state.progress.flashcards) delete state.progress.flashcards[c.id];
      });
      state.flashcardOrderIds = null;
      state.flashcardIdx = 0;
      state.flashcardFlipped = false;
      saveProgress();
      renderFlashcards(container);
      showToast("फ्लैशकार्ड प्रगति रीसेट हो गई।");
    });

    if (state.flashcardBrowseMode) {
      const bindEditDelBtns = (rootEl) => {
        if (!rootEl) return;
        rootEl.querySelectorAll("[data-fc-edit-id]").forEach((btn) => {
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            openCustomForm(btn.getAttribute("data-fc-edit-id"));
          });
        });
        rootEl.querySelectorAll("[data-fc-del-id]").forEach((btn) => {
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const delId = btn.getAttribute("data-fc-del-id");
            if (!window.confirm("क्या आप यह कस्टम फ्लैशकार्ड हटाना चाहते हैं?")) return;
            state.progress.customFlashcards = (state.progress.customFlashcards || []).filter((c) => String(c.id) !== String(delId));
            if (state.progress.flashcards) delete state.progress.flashcards[delId];
            if (state.progress.flashcardStars) delete state.progress.flashcardStars[delId];
            if (String(editingCustomFcId) === String(delId)) {
              customFcFormOpen = false;
              editingCustomFcId = null;
            }
            saveProgress();
            state.flashcardFlipped = false;
            renderFlashcards(container);
            showToast("कस्टम फ्लैशकार्ड हटा दिया गया।");
          });
        });
      };

      const renderBrowseList = () => {
        const wrap = document.getElementById("fcBrowseListWrap");
        const cntEl = document.getElementById("fcBrowseCount");
        const q = (state.flashcardSearch || "").trim().toLowerCase();
        const browseItems = q
          ? list.filter((c) => `${c.q} ${c.a} ${c.tag}`.toLowerCase().includes(q))
          : list;
        if (cntEl) cntEl.textContent = String(browseItems.length);
        if (!wrap) return;
        wrap.innerHTML = browseItems.length
          ? browseItems
              .map((c) => {
                const st = fcStatusMap[c.id];
                const star = fcStarsMap[c.id];
                const stBadge =
                  st === "known"
                    ? `<span class="badge badge-green">✓ याद</span>`
                    : st === "review"
                    ? `<span class="badge badge-amber">↻ दोहराएँ</span>`
                    : `<span class="badge badge-blue">नया</span>`;
                const customActions = c.custom
                  ? `<button type="button" class="fc-icon-btn" data-fc-edit-id="${escapeHtml(String(c.id))}" aria-label="Edit flashcard" title="संपादित करें">${IC.edit}</button>
                     <button type="button" class="fc-icon-btn fc-del-btn" data-fc-del-id="${escapeHtml(String(c.id))}" aria-label="Delete flashcard" title="हटाएँ">${IC.trash}</button>`
                  : "";
                const nt = getFlashcardNoteTarget(c);
                return `
                  <div class="fc-browse-item" data-fc-jump-id="${escapeHtml(String(c.id))}" role="button" tabindex="0">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;">
                      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                        <span class="badge badge-purple">${escapeHtml(c.tag)}</span>
                        ${c.custom ? `<span class="badge badge-amber">Custom</span>` : ""}
                        ${stBadge}
                      </div>
                      ${star ? `<span style="color:#f59e0b;font-weight:800;">★</span>` : ""}
                    </div>
                    <div style="font-weight:700;font-size:0.94rem;margin-bottom:4px;">${escapeHtml(c.q)}</div>
                    <div style="font-size:0.84rem;color:var(--text-muted);margin-bottom:8px;">${escapeHtml(c.a)}</div>
                    <div style="display:flex;justify-content:flex-end;align-items:center;gap:6px;flex-wrap:wrap;">
                      ${customActions}
                      <button type="button" class="fc-icon-btn" data-fc-copy-id="${escapeHtml(String(c.id))}" aria-label="Copy flashcard" title="कॉपी करें">${IC.copy}</button>
                      <button type="button" class="fc-icon-btn" data-fc-share-id="${escapeHtml(String(c.id))}" aria-label="Share flashcard" title="शेयर करें">${IC.share}</button>
                      ${nt ? `<button type="button" class="fc-notes-link-btn" data-fc-open-notes="${escapeHtml(nt.ch)}::${escapeHtml(nt.sub || "")}" title="${escapeHtml(nt.label)}">${IC.book} विस्तृत नोट्स</button>` : ""}
                    </div>
                  </div>
                `;
              })
              .join("")
          : `<div style="color:var(--text-muted);padding:12px 0;">इस फ़िल्टर में कोई कार्ड नहीं मिला।</div>`;

        bindEditDelBtns(wrap);
        wrap.querySelectorAll("[data-fc-copy-id]").forEach((btn) => {
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const cid = btn.getAttribute("data-fc-copy-id");
            const cObj = getAllFlashcardsMerged().find((x) => String(x.id) === String(cid));
            copyFlashcard(cObj);
          });
        });
        wrap.querySelectorAll("[data-fc-share-id]").forEach((btn) => {
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const cid = btn.getAttribute("data-fc-share-id");
            const cObj = getAllFlashcardsMerged().find((x) => String(x.id) === String(cid));
            shareFlashcard(cObj);
          });
        });
        wrap.querySelectorAll("[data-fc-open-notes]").forEach((btn) => {
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const [ch, sub] = (btn.getAttribute("data-fc-open-notes") || "").split("::");
            openFlashcardDetailedNotes(ch, sub || null);
          });
        });
        wrap.querySelectorAll("[data-fc-jump-id]").forEach((el) => {
          const jump = (e) => {
            if (e && e.target && e.target.closest && e.target.closest("[data-fc-open-notes], [data-fc-copy-id], [data-fc-share-id], [data-fc-edit-id], [data-fc-del-id]")) return;
            const id = el.getAttribute("data-fc-jump-id");
            const idx = list.findIndex((c) => String(c.id) === String(id));
            if (idx >= 0) state.flashcardIdx = idx;
            state.flashcardBrowseMode = false;
            state.flashcardFlipped = false;
            renderFlashcards(container);
          };
          el.addEventListener("click", jump);
          el.addEventListener("keydown", (ev) => {
            if (ev.target && ev.target.closest && ev.target.closest("[data-fc-open-notes], [data-fc-copy-id], [data-fc-share-id], [data-fc-edit-id], [data-fc-del-id]")) return;
            if (ev.key === "Enter" || ev.key === " ") {
              ev.preventDefault();
              ev.stopPropagation();
              jump(ev);
            }
          });
        });
      };

      renderBrowseList();
      const bSearch = document.getElementById("fcBrowseSearchInp");
      if (bSearch) {
        bSearch.addEventListener("input", (e) => {
          state.flashcardSearch = e.target.value;
          renderBrowseList();
        });
      }
      return;
    }

    if (!list.length) {
      document.getElementById("fcEmptyShowAllBtn")?.addEventListener("click", () => {
        state.flashcardFilterMode = "all";
        state.flashcardIdx = 0;
        state.flashcardFlipped = false;
        renderFlashcards(container);
      });
      document.getElementById("fcEmptyAllTagsBtn")?.addEventListener("click", () => {
        state.flashcardTag = "ALL";
        state.flashcardFilterMode = "all";
        state.flashcardIdx = 0;
        state.flashcardFlipped = false;
        renderFlashcards(container);
      });
      return;
    }

    const activeCard = list[state.flashcardIdx];
    const motionBox = document.getElementById("fcMotionBox");
    const card3d = document.getElementById("fcCard3d");
    let suppressNextClick = false;
    let touchStartX = 0;
    let touchStartY = 0;
    let isSwiping = false;

    if (motionBox) {
      motionBox.addEventListener("animationend", () => {
        motionBox.classList.remove("fc-enter-next", "fc-enter-prev");
      }, { once: true });
    }

    if (card3d) {
      card3d.addEventListener("click", (e) => {
        if (e.target.closest("[data-fc-star-btn], [data-fc-copy-btn], [data-fc-share-btn], [data-fc-open-notes], [data-fc-edit-id], [data-fc-del-id]")) return;
        if (suppressNextClick) {
          suppressNextClick = false;
          return;
        }
        flipFlashcardDOM();
      });
      card3d.addEventListener("keydown", (e) => {
        if (e.target.closest("[data-fc-star-btn], [data-fc-copy-btn], [data-fc-share-btn], [data-fc-open-notes], [data-fc-edit-id], [data-fc-del-id]")) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          e.stopPropagation();
          flipFlashcardDOM();
        }
      });

      card3d.addEventListener("touchstart", (e) => {
        if (isFcAnimating || !e.touches || e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        isSwiping = false;
      }, { passive: true });

      card3d.addEventListener("touchmove", (e) => {
        if (isFcAnimating || !motionBox || !e.touches || e.touches.length !== 1) return;
        const dx = e.touches[0].clientX - touchStartX;
        const dy = e.touches[0].clientY - touchStartY;
        if (!isSwiping && Math.abs(dx) > 14 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          isSwiping = true;
          motionBox.style.transition = "none";
        }
        if (isSwiping) {
          motionBox.style.transform = `translateX(${dx * 0.48}px) rotateZ(${dx * 0.035}deg)`;
        }
      }, { passive: true });

      card3d.addEventListener("touchend", (e) => {
        if (!isSwiping || !motionBox) return;
        const endX = (e.changedTouches && e.changedTouches[0] ? e.changedTouches[0].clientX : touchStartX);
        const dx = endX - touchStartX;
        motionBox.style.transition = "";
        motionBox.style.transform = "";
        isSwiping = false;
        suppressNextClick = true;
        setTimeout(() => { suppressNextClick = false; }, 120);
        if (dx < -55) {
          navigateFlashcard("next", container, 110);
        } else if (dx > 55) {
          navigateFlashcard("prev", container, 110);
        }
      });
    }

    container.querySelectorAll("[data-fc-star-btn]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleFlashcardStar(activeCard.id, container);
      });
    });

    container.querySelectorAll("[data-fc-copy-btn]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        copyFlashcard(activeCard);
      });
    });

    container.querySelectorAll("[data-fc-share-btn]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        shareFlashcard(activeCard);
      });
    });

    container.querySelectorAll("[data-fc-open-notes]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const [ch, sub] = (btn.getAttribute("data-fc-open-notes") || "").split("::");
        openFlashcardDetailedNotes(ch, sub || null);
      });
    });

    const peekNextEl = document.getElementById("fcPeekNext");
    if (peekNextEl) {
      peekNextEl.addEventListener("click", () => navigateFlashcard("next", container));
      peekNextEl.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          ev.stopPropagation();
          navigateFlashcard("next", container);
        }
      });
    }

    document.getElementById("fcMarkReviewBtn")?.addEventListener("click", () => rateCurrentFlashcard(activeCard.id, "review", container));
    document.getElementById("fcMarkKnownBtn")?.addEventListener("click", () => rateCurrentFlashcard(activeCard.id, "known", container));
    document.getElementById("fcFlipBtn")?.addEventListener("click", flipFlashcardDOM);
    document.getElementById("fcPrevBtn")?.addEventListener("click", () => navigateFlashcard("prev", container));
    document.getElementById("fcNextBtn")?.addEventListener("click", () => navigateFlashcard("next", container));
  }

  // ==================== MASTER FORMULA CHEAT SHEET ====================
  let cheatsheetSearchQuery = "";

  function renderCheatsheet(container) {
    const visibleSheets = filterByYearMode(window.ITI_CHEATSHEET || [], (s) => s.year || 1);

    function renderCheatCards(query) {
      const q = (query || "").trim().toLowerCase();
      let totalRows = 0;
      const cardsHtml = visibleSheets
        .map((sec) => {
          const titleMatches = !q || sec.title.toLowerCase().includes(q);
          const matchedItems = titleMatches
            ? sec.items
            : sec.items.filter(([k, v]) => `${k} ${v}`.toLowerCase().includes(q));
          if (!matchedItems.length) return "";
          totalRows += matchedItems.length;
          return `
            <div class="card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
                <h2 style="margin:0;font-size:1.15rem;color:var(--primary);">${sec.title}</h2>
                <span class="meta-pill-muted">${matchedItems.length} सूत्र</span>
              </div>
              <div class="table-wrap">
                <table>
                  <tbody>
                    ${matchedItems.map(([k, v]) => `<tr><th style="width:42%;">${k}</th><td><strong>${v}</strong></td></tr>`).join("")}
                  </tbody>
                </table>
              </div>
            </div>
          `;
        })
        .join("");

      const area = document.getElementById("csCardsArea");
      const cntEl = document.getElementById("csMatchCount");
      const clrBtn = document.getElementById("csClearSearchBtn");
      if (cntEl) cntEl.textContent = String(totalRows);
      if (clrBtn) clrBtn.classList.toggle("hidden", !(query || "").trim());
      if (area) {
        area.innerHTML = cardsHtml || `<div class="card" style="color:var(--text-muted);">"${escapeHtml(query)}" से मेल खाने वाला कोई सूत्र नहीं मिला।</div>`;
      }
    }

    container.innerHTML = `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;">
          <div>
            <h1 class="title-with-icon" style="margin:0;font-size:1.4rem;">${IC.ruler} <span>Master Formula &amp; Constants Cheat Sheet (${getYearModeLabel()})</span></h1>
            <p style="margin:4px 0 0;color:var(--text-muted);font-size:0.88rem;">चुने गए सत्र (<strong>${getYearModeLabel()}</strong>) के सभी मुख्य Least Count, कोण, सूत्र व कोड एक ही पेज पर।</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm" id="csCopyAllBtn">${IC.copy} सभी सूत्र कॉपी</button>
            <button type="button" class="btn btn-primary btn-sm" onclick="window.print()">${IC.print} Print Cheat Sheet</button>
          </div>
        </div>
        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:12px;">
          <input type="search" id="csSearchInp" class="field-input" style="max-width:340px;" value="${escapeHtml(cheatsheetSearchQuery)}" placeholder="फ़ॉर्मूला खोजें (जैसे: 0.01, Ohm, Sine, G00)..." />
          <span style="font-size:0.84rem;color:var(--text-muted);">मिलने वाले सूत्र: <strong id="csMatchCount">0</strong></span>
          <button type="button" class="btn btn-sm ${cheatsheetSearchQuery ? "" : "hidden"}" id="csClearSearchBtn">${IC.close} साफ़ करें</button>
        </div>
      </div>
      <div id="csCardsArea"></div>
    `;

    renderCheatCards(cheatsheetSearchQuery);

    document.getElementById("csSearchInp")?.addEventListener("input", (e) => {
      cheatsheetSearchQuery = e.target.value;
      renderCheatCards(cheatsheetSearchQuery);
    });
    document.getElementById("csClearSearchBtn")?.addEventListener("click", () => {
      cheatsheetSearchQuery = "";
      const inp = document.getElementById("csSearchInp");
      if (inp) {
        inp.value = "";
        inp.focus();
      }
      renderCheatCards("");
    });
    document.getElementById("csCopyAllBtn")?.addEventListener("click", async () => {
      const q = (cheatsheetSearchQuery || "").trim().toLowerCase();
      const lines = [`=== ITI Fitter Formula Cheat Sheet (${getYearModeLabel()}) ===`];
      visibleSheets.forEach((sec) => {
        const items = !q || sec.title.toLowerCase().includes(q)
          ? sec.items
          : sec.items.filter(([k, v]) => `${k} ${v}`.toLowerCase().includes(q));
        if (items.length) {
          lines.push(`\n[${sec.title}]`);
          items.forEach(([k, v]) => lines.push(`- ${k}: ${v}`));
        }
      });
      const ok = await copyTextSafe(lines.join("\n"));
      showToast(ok ? "फॉर्मूला शीट क्लिपबोर्ड पर कॉपी हो गई!" : "कॉपी नहीं हो सका।");
    });
  }

  // ==================== SYLLABUS CHECKLIST VIEW ====================
  let syllabusFilterMode = "all"; // all | pending | done

  function renderSyllabus(container) {
    const meta = window.ITI_SYLLABUS.meta;
    const chks = window.ITI_SYLLABUS.officialChecklists;
    const activeBlocks = [];
    if (state.yearFilter !== "y2") {
      activeBlocks.push(
        { keyPrefix: "tt1", title: "Year 1 — Trade Theory (15 मॉड्यूल)", items: chks.ttYear1 },
        { keyPrefix: "es1", title: "Year 1 — Employability Skills (11 मॉड्यूल)", items: chks.esChecklist },
        { keyPrefix: "wcs1", title: "Year 1 — Workshop Calculation & Science (17 विषय)", items: chks.wcsChecklist },
        { keyPrefix: "ed1", title: "Year 1 — Engineering Drawing (13 विषय)", items: chks.edChecklist },
        { keyPrefix: "pr1", title: "Year 1 — Trade Practical (वर्कशॉप अभ्यास सूची)", items: chks.practicalYear1 }
      );
    }
    if (state.yearFilter !== "y1") {
      activeBlocks.push({ keyPrefix: "tt2", title: "Year 2 — Trade Theory रोडमैप (15 मॉड्यूल)", items: chks.ttYear2 });
      if (chks.practicalYear2) {
        activeBlocks.push({ keyPrefix: "pr2", title: "Year 2 — Trade Practical (10 उन्नत वर्कशॉप अभ्यास)", items: chks.practicalYear2 });
      }
    }

    let totalItems = 0;
    let doneItems = 0;
    activeBlocks.forEach((b) => {
      b.items.forEach((_, i) => {
        totalItems++;
        if (state.progress.checklistChecks[`${b.keyPrefix}_${i}`]) doneItems++;
      });
    });
    const pct = totalItems ? Math.round((doneItems / totalItems) * 100) : 0;

    function buildChecklistBlock({ keyPrefix, title, items }) {
      const blkDone = items.filter((_, i) => Boolean(state.progress.checklistChecks[`${keyPrefix}_${i}`])).length;
      const filtered = items
        .map((txt, i) => ({ txt, i, checked: Boolean(state.progress.checklistChecks[`${keyPrefix}_${i}`]) }))
        .filter((item) => {
          if (syllabusFilterMode === "pending") return !item.checked;
          if (syllabusFilterMode === "done") return item.checked;
          return true;
        });

      if (!filtered.length) return "";
      return `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
            <h3 style="margin:0;color:var(--primary);">${title}</h3>
            <span class="badge ${blkDone >= items.length ? "badge-green" : "badge-blue"}">${blkDone} / ${items.length} पूर्ण</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));gap:6px;">
            ${filtered
              .map(({ txt, i, checked }) => {
                const k = `${keyPrefix}_${i}`;
                return `
                  <label style="display:flex;gap:8px;align-items:flex-start;font-size:0.88rem;padding:7px 9px;border-radius:8px;background:var(--surface-alt);cursor:pointer;border:1px solid ${checked ? "var(--success)" : "transparent"};">
                    <input type="checkbox" data-chk-key="${k}" ${checked ? "checked" : ""} style="margin-top:4px;" />
                    <span style="${checked ? "text-decoration:line-through;opacity:0.78;" : ""}">${txt}</span>
                  </label>
                `;
              })
              .join("")}
          </div>
        </div>
      `;
    }

    const blocksHtml = activeBlocks.map(buildChecklistBlock).join("");

    container.innerHTML = `
      <div class="card">
        <h1 class="title-with-icon" style="margin-top:0;font-size:1.4rem;">${IC.listCheck} <span>आधिकारिक DGT / NCVT ITI Fitter सिलेबस रोडमैप</span></h1>
        <p style="font-size:0.9rem;color:var(--text-muted);">
          <strong>ट्रेड:</strong> ${meta.trade} | <strong>योजना:</strong> ${meta.scheme} | <strong>अवधि:</strong> ${meta.duration} | <strong>मानक:</strong> ${meta.revision}
        </p>

        <div class="syllabus-progress-card">
          <div class="progress-row" style="margin-bottom:6px;">
            <span><strong>सिलेबस तैयारी प्रगति (${getYearModeLabel()}):</strong> <span id="sylCountTxt">${doneItems} / ${totalItems}</span> मॉड्यूल</span>
            <strong id="sylPctTxt">${pct}%</strong>
          </div>
          <div class="progress-track">
            <div id="sylProgBar" class="progress-fill" style="width:${pct}%;"></div>
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-top:12px;">
          <div class="filter-pill-row" role="tablist" aria-label="Syllabus Filter">
            <button type="button" class="settings-tab-btn ${syllabusFilterMode === "all" ? "active" : ""}" data-syl-filter="all">सभी (${totalItems})</button>
            <button type="button" class="settings-tab-btn ${syllabusFilterMode === "pending" ? "active" : ""}" data-syl-filter="pending">बाकी (${totalItems - doneItems})</button>
            <button type="button" class="settings-tab-btn ${syllabusFilterMode === "done" ? "active" : ""}" data-syl-filter="done">पूर्ण (${doneItems})</button>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${meta.sources.map((s) => `<a class="btn btn-sm" href="${s.url}" target="_blank" rel="noopener noreferrer">${s.label}</a>`).join("")}
          </div>
        </div>

        <div class="callout warn" style="margin-bottom:0;">
          <div class="callout-title">महत्वपूर्ण अंतर (Theory Study vs Official Practical/Exam)</div>
          ये वेब नोट्स केवल अध्ययन और CBT अभ्यास के लिए हैं। वास्तविक वर्कशॉप प्रैक्टिकल और आधिकारिक परीक्षा पात्रता संस्थान व DGT पोर्टल के नियमों से तय होती है।
        </div>
      </div>

      ${blocksHtml || `<div class="card" style="color:var(--text-muted);">इस फ़िल्टर श्रेणी में कोई मॉड्यूल नहीं है।</div>`}
    `;

    bindTablistArrowKeys(Array.from(container.querySelectorAll("[data-syl-filter]")), (btn) => {
      syllabusFilterMode = btn.getAttribute("data-syl-filter") || "all";
      renderSyllabus(container);
    });

    container.querySelectorAll("[data-chk-key]").forEach((cb) => {
      cb.addEventListener("change", () => {
        state.progress.checklistChecks[cb.getAttribute("data-chk-key")] = cb.checked;
        saveProgress();
        renderSyllabus(container);
      });
    });
  }

  // ==================== SETTINGS & REMINDERS ====================
  function getLocalDateStr(d) {
    const dt = d || new Date();
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
  }

  function showStudyWebNotification(rem, isTest) {
    const meta = getReminderDisplayMeta(rem, isTest);
    const title = meta.displayTitle;
    const body = (rem && rem.message) || "आज का एक टॉपिक पढ़ें और 10 CBT प्रश्न हल करें।";
    const opts = {
      body,
      icon: "icons/icon-192.png",
      badge: "icons/icon-192.png",
      tag: `iti-fitter-rem-${(rem && rem.id) || "default"}`,
      renotify: true
    };
    if ("Notification" in window && Notification.permission === "granted") {
      if ("serviceWorker" in navigator) {
        navigator.serviceWorker.ready
          .then((reg) => {
            if (reg && reg.showNotification) return reg.showNotification(title, opts);
            new Notification(title, opts);
          })
          .catch(() => {
            try { new Notification(title, opts); } catch {}
          });
      } else {
        try { new Notification(title, opts); } catch {}
      }
      return true;
    }
    return false;
  }

  function checkStudyReminder() {
    const list = loadReminders();
    if (!list.length) return;
    const now = new Date();
    const day = now.getDay();
    const nowHHMM = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    const today = getLocalDateStr(now);
    let anyTriggered = false;
    list.forEach((rem) => {
      if (!rem.enabled) return;
      if (!Array.isArray(rem.days) || !rem.days.includes(day)) return;
      if (nowHHMM >= (rem.time || "20:00") && rem.lastNotifiedDate !== today) {
        rem.lastNotifiedDate = today;
        anyTriggered = true;
        showStudyWebNotification(rem, false);
      }
    });
    if (anyTriggered) {
      saveReminders(list);
      if (state.view === "dashboard") {
        renderDashboard(document.getElementById("mainContent"));
      }
    }
  }

  function startReminderScheduler() {
    checkStudyReminder();
    setInterval(checkStudyReminder, 30000);
  }

  function escapeIcsText(str) {
    return String(str || "")
      .replace(/\\/g, "\\\\")
      .replace(/;/g, "\\;")
      .replace(/,/g, "\\,")
      .replace(/\r?\n/g, " ");
  }

  function downloadReminderIcs(remInput) {
    const rawList = Array.isArray(remInput) ? remInput : remInput ? [remInput] : loadReminders();
    const enabledList = rawList.filter((r) => r.enabled);
    const events = enabledList.length ? enabledList : rawList.slice(0, 1);
    if (!events.length) return;
    const now = new Date();
    const stampYmd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
    const dayCodes = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];
    const vevents = events.flatMap((rem, idx) => {
      const [hh, mm] = (rem.time || "20:00").split(":");
      const remDays = rem.days && rem.days.length ? rem.days : [0, 1, 2, 3, 4, 5, 6];
      const byDay = remDays.map((d) => dayCodes[d]).join(",");
      let startOffset = 0;
      for (let off = 0; off < 7; off++) {
        if (remDays.includes((now.getDay() + off) % 7)) {
          startOffset = off;
          break;
        }
      }
      const startDt = new Date(now.getFullYear(), now.getMonth(), now.getDate() + startOffset);
      const startYmd = `${startDt.getFullYear()}${String(startDt.getMonth() + 1).padStart(2, "0")}${String(startDt.getDate()).padStart(2, "0")}`;
      const meta = getReminderDisplayMeta(rem, false);
      const safeSum = escapeIcsText(`${meta.iconSymbol ? meta.iconSymbol + " " : ""}${meta.baseTitle}`);
      const safeDesc = escapeIcsText(rem.message || "ITI Fitter Revision Time");
      return [
        "BEGIN:VEVENT",
        `UID:iti-fitter-rem-${rem.id || idx}-${Date.now()}@local`,
        `DTSTAMP:${stampYmd}T000000Z`,
        `DTSTART:${startYmd}T${hh}${mm}00`,
        "DURATION:PT15M",
        `RRULE:FREQ=WEEKLY;BYDAY=${byDay}`,
        `SUMMARY:${safeSum}`,
        `DESCRIPTION:${safeDesc}`,
        "BEGIN:VALARM",
        "TRIGGER:-PT0M",
        "ACTION:DISPLAY",
        `DESCRIPTION:${safeDesc}`,
        "END:VALARM",
        "END:VEVENT"
      ];
    });
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//ITI Fitter Study Portal//Reminder//EN",
      ...vevents,
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const a = document.createElement("a");
    const blobUrl = URL.createObjectURL(blob);
    a.href = blobUrl;
    a.download = "iti_fitter_study_reminder.ics";
    a.click();
    setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
  }

  function getLocalStorageUsageKB() {
    try {
      let bytes = 0;
      [STORAGE_KEY, THEME_KEY, SHORTCUTS_KEY, REMINDER_KEY, PREFS_KEY, YEAR_FILTER_KEY, LAST_BACKUP_KEY].forEach((k) => {
        const v = localStorage.getItem(k);
        if (v) bytes += (k.length + v.length) * 2;
      });
      return (bytes / 1024).toFixed(1);
    } catch {
      return "—";
    }
  }

  function getLastBackupLabel() {
    try {
      const iso = localStorage.getItem(LAST_BACKUP_KEY);
      if (!iso) return "अभी तक नहीं लिया गया";
      const dt = new Date(iso);
      if (Number.isNaN(dt.getTime())) return "अभी तक नहीं लिया गया";
      return dt.toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
    } catch {
      return "अभी तक नहीं लिया गया";
    }
  }

  function importProgressJsonText(rawText, restoreSettingsToo) {
    const parsed = JSON.parse(rawText);
    if (!parsed || typeof parsed !== "object" || !parsed.chapters || typeof parsed.chapters !== "object" || Array.isArray(parsed.chapters)) {
      throw new Error("अमान्य बैकअप फ़ाइल प्रारूप");
    }
    const def = getDefaultProgress();
    state.progress = {
      hasStarted: Boolean(parsed.hasStarted),
      lastChapterId: parsed.lastChapterId || null,
      lastSubSectionId: parsed.lastSubSectionId || null,
      chapters: { ...def.chapters, ...(parsed.chapters || {}) },
      subSections: parsed.subSections && typeof parsed.subSections === "object" ? parsed.subSections : {},
      flashcards: parsed.flashcards && typeof parsed.flashcards === "object" ? parsed.flashcards : {},
      flashcardStars: parsed.flashcardStars && typeof parsed.flashcardStars === "object" ? parsed.flashcardStars : {},
      customFlashcards: Array.isArray(parsed.customFlashcards)
        ? parsed.customFlashcards.filter((c) => c && typeof c === "object" && typeof c.q === "string" && typeof c.a === "string")
        : [],
      customQuestions: Array.isArray(parsed.customQuestions)
        ? parsed.customQuestions.filter((q) => q && typeof q === "object" && typeof q.q === "string" && Array.isArray(q.options) && q.options.length >= 2)
        : [],
      savedQuizSets: Array.isArray(parsed.savedQuizSets)
        ? parsed.savedQuizSets.filter((s) => s && typeof s === "object" && typeof s.name === "string" && Array.isArray(s.questionIds))
        : [],
      customQuizCategories: Array.isArray(parsed.customQuizCategories)
        ? parsed.customQuizCategories.filter((c) => typeof c === "string" && c.trim())
        : [],
      questionBookmarks: parsed.questionBookmarks && typeof parsed.questionBookmarks === "object" ? parsed.questionBookmarks : {},
      wrongQuestionIds: parsed.wrongQuestionIds && typeof parsed.wrongQuestionIds === "object" ? parsed.wrongQuestionIds : {},
      chapterNotes: parsed.chapterNotes && typeof parsed.chapterNotes === "object" ? parsed.chapterNotes : {},
      questionReports: Array.isArray(parsed.questionReports)
        ? parsed.questionReports.filter((r) => r && typeof r === "object")
        : [],
      studyStats: { ...getDefaultStudyStats(), ...(parsed.studyStats && typeof parsed.studyStats === "object" ? parsed.studyStats : {}) },
      lastScore: parsed.lastScore || null,
      quizHistory: Array.isArray(parsed.quizHistory)
        ? parsed.quizHistory.filter((h) => h && typeof h === "object" && typeof h.label === "string")
        : [],
      checklistChecks: parsed.checklistChecks && typeof parsed.checklistChecks === "object" ? parsed.checklistChecks : {}
    };
    saveProgress();

    let restoredSettings = false;
    if (restoreSettingsToo && parsed.settings && typeof parsed.settings === "object") {
      const s = parsed.settings;
      if (s.theme) setThemePref(s.theme);
      if (s.yearFilter === "y1" || s.yearFilter === "y2" || s.yearFilter === "mix") {
        state.yearFilter = s.yearFilter;
        saveYearFilter(s.yearFilter);
        syncYearFilterPills();
        syncHeaderBrandSub();
      }
      if (s.prefs && typeof s.prefs === "object") {
        const mergedPrefs = { ...getDefaultPrefs(), ...s.prefs };
        savePrefs(mergedPrefs);
        applyPrefsToDOM(mergedPrefs);
        applyQuizDefaultsToBuilder(mergedPrefs);
        state.fastTrackMode = mergedPrefs.defaultStudyMode === "exam" || (mergedPrefs.defaultStudyMode === "remember" && Boolean(mergedPrefs.lastExamMode));
        document.body.classList.toggle("fast-track", state.fastTrackMode);
        const fastBtn = document.getElementById("fastTrackToggleBtn");
        if (fastBtn) {
          fastBtn.classList.toggle("active", state.fastTrackMode);
          fastBtn.setAttribute("aria-pressed", state.fastTrackMode ? "true" : "false");
        }
      }
      if (Array.isArray(s.shortcuts)) {
        saveShortcuts(s.shortcuts);
        renderMobileBottomNav();
      }
      if (s.reminder !== undefined && s.reminder !== null) {
        saveReminders(normalizeReminderList(s.reminder));
      }
      restoredSettings = true;
    }

    renderSubjectTree();
    syncTopbarStreakUI();
    return { restoredSettings };
  }

  let activeSettingsTab = "all";
  let activeShortcutSlot = null;
  let lastShortcutStatusMsg = "";
  let expandedReminderId = null;
  let streakInfoOpen = false;

  function renderSettings(container) {
    const themePref = getThemePref();
    const sysTheme = getSystemTheme();
    const prefs = loadPrefs();
    const shortcuts = loadShortcuts();
    const reminders = loadReminders();
    const notifSupported = "Notification" in window;
    const notifPerm = notifSupported ? Notification.permission : "unsupported";
    const dayLabels = ["रवि", "सोम", "मंगल", "बुध", "गुरु", "शुक्र", "शनि"];
    const isStandalone = window.matchMedia && (window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone);
    const visChs = getVisibleChaptersFlat();
    const visDoneChs = visChs.filter((c) => ["practised", "mastered"].includes(state.progress.chapters[c.id])).length;
    const allChs = getAllChaptersFlat();
    const allDoneChs = allChs.filter((c) => ["practised", "mastered"].includes(state.progress.chapters[c.id])).length;
    const readTopicsCount = Object.values(state.progress.subSections || {}).filter((v) => v === "done").length;
    const knownFcCount = Object.values(state.progress.flashcards || {}).filter((v) => v === "known").length;
    const starredFcCount = Object.values(state.progress.flashcardStars || {}).filter(Boolean).length;
    const checkedSyllabusCount = Object.values(state.progress.checklistChecks || {}).filter(Boolean).length;
    const storageKB = getLocalStorageUsageKB();
    const lastBackupStr = getLastBackupLabel();
    const stStats = getSyncedStudyStats();
    const streakDoneUnits = (Number(stStats.dailyQuestions) || 0) + (Number(stStats.dailyTopics) || 0);
    const streakGoalVal = getDailyGoalGP(stStats);
    const streakGoalOptions = Array.from(new Set([0, 1, 3, 5, 10, 15, 20, 25, 30, 50, 75, 100, streakGoalVal])).sort((a, b) => a - b);
    const streakSecuredToday = stStats.lastActiveDate === getLocalDateStr();
    const streakRemainGP = Math.max(0, streakGoalVal - streakDoneUnits);
    const streakTodayText = streakGoalVal === 0 ? `${streakDoneUnits} पाठ` : `${streakDoneUnits} / ${streakGoalVal} पाठ`;

    function renderToggleRow({ id, title, desc, checked, icon, disabled }) {
      return `
        <label class="setting-row" for="${id}" style="${disabled ? "opacity:0.55;" : ""}">
          <div class="setting-row-text">
            <div class="setting-row-title">${icon ? icon + " " : ""}<span>${title}</span></div>
            ${desc ? `<div class="setting-row-desc">${desc}</div>` : ""}
          </div>
          <span class="toggle-switch">
            <input type="checkbox" id="${id}" ${checked ? "checked" : ""} ${disabled ? "disabled" : ""} />
            <span class="toggle-slider" aria-hidden="true"></span>
          </span>
        </label>
      `;
    }

    function permBadgeMeta(perm) {
      if (perm === "granted") return { cls: "badge-green", text: "Allowed (चालू)" };
      if (perm === "denied") return { cls: "badge-red", text: "Blocked (बंद)" };
      if (perm === "default") return { cls: "badge-amber", text: "Not Asked (लंबित)" };
      return { cls: "badge-amber", text: "Unsupported" };
    }
    const pBadge = permBadgeMeta(notifPerm);

    const previewNavHtml = shortcuts
      .map((viewKey, idx) => {
        const meta = SHORTCUT_CATALOG.find((s) => s.view === viewKey) || SHORTCUT_CATALOG[0];
        const isSel = activeShortcutSlot === idx;
        return `
          <button type="button" class="mnav-preview-item ${isSel ? "active-slot" : ""}" data-mnav-slot="${idx}" draggable="true" aria-pressed="${isSel ? "true" : "false"}" title="क्रम बदलने के लिए खींचें (Drag) या बदलने के लिए क्लिक करें">
            <span class="mnav-drag-dots" aria-hidden="true">⋮⋮</span>
            ${meta.icon()}
            <span class="mnav-preview-lbl">${meta.shortLabel}</span>
          </button>
        `;
      })
      .join("");

    const activeSlotMeta = activeShortcutSlot !== null
      ? SHORTCUT_CATALOG.find((s) => s.view === shortcuts[activeShortcutSlot]) || SHORTCUT_CATALOG[0]
      : null;

    const replaceTrayHtml = activeShortcutSlot !== null && activeSlotMeta
      ? `
        <div class="mnav-replace-tray" id="mnavReplaceTray">
          <div class="mnav-replace-head">
            <span><strong>"${activeSlotMeta.shortLabel}"</strong> (स्लॉट ${activeShortcutSlot + 1}) की जगह चुनें:</span>
            <button type="button" class="btn btn-sm" id="closeMnavTrayBtn" style="min-height:30px;padding:3px 10px;font-size:0.76rem;">${IC.close} बंद करें</button>
          </div>
          <div class="mnav-replace-grid">
            ${SHORTCUT_CATALOG.map((opt) => {
              const usedAt = shortcuts.indexOf(opt.view);
              const isCur = usedAt === activeShortcutSlot;
              const subHint = isCur ? "वर्तमान" : usedAt !== -1 ? `स्लॉट ${usedAt + 1} से Swap` : "उपलब्ध";
              return `
                <button type="button" class="mnav-replace-opt ${isCur ? "current" : ""}" data-mnav-replace="${opt.view}">
                  <span class="mnav-replace-ico">${opt.icon()}</span>
                  <span class="mnav-replace-txt">
                    <strong>${opt.shortLabel}</strong>
                    <small>${subHint}</small>
                  </span>
                </button>
              `;
            }).join("")}
          </div>
        </div>
      `
      : "";

    const tabDefs = [
      { id: "all", label: "सभी (All)" },
      { id: "study", label: "थीम व अध्ययन" },
      { id: "streak", label: "स्ट्रीक व लक्ष्य" },
      { id: "quiz", label: "क्विज़ डिफ़ॉल्ट्स" },
      { id: "data", label: "डेटा व बैकअप" },
      { id: "shortcuts", label: `<span class="mobile-only-setting">शॉर्टकट्स व </span>रिमाइंडर` },
      { id: "app", label: "ऑफ़लाइन व ऐप" }
    ];

    const secHidden = (sec) => (activeSettingsTab !== "all" && activeSettingsTab !== sec ? "hidden" : "");

    container.innerHTML = `
      <div class="card settings-header-card">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
          <div style="display:flex;align-items:center;gap:10px;">
            <button class="icon-btn" id="settingsBackBtn" aria-label="वापस जाएं" title="वापस जाएं">${ICON_PREV}</button>
            <div>
              <h1 class="title-with-icon" style="margin:0;font-size:1.35rem;">${IC.settings} <span>सेटिंग्स (Settings)</span></h1>
              <div style="font-size:0.82rem;color:var(--text-muted);margin-top:2px;">सक्रिय सत्र: <strong>${getYearModeLabel()}</strong> • थीम: <strong>${themePref === "system" ? "Auto (" + sysTheme + ")" : themePref}</strong></div>
            </div>
          </div>
          <span class="badge badge-blue" style="padding:5px 10px;">${APP_VERSION} • ${isStandalone ? "PWA App" : "Web"}</span>
        </div>
        <div class="settings-tabs" role="tablist" aria-label="Settings Categories">
          ${tabDefs
            .map(
              (t) => `<button type="button" class="settings-tab-btn ${activeSettingsTab === t.id ? "active" : ""}" role="tab" aria-selected="${activeSettingsTab === t.id ? "true" : "false"}" data-settings-tab="${t.id}">${t.label}</button>`
            )
            .join("")}
        </div>
      </div>

      <!-- Theme, Session & Reading Preferences -->
      <div class="card settings-section ${secHidden("study")}" data-settings-sec="study">
        <h2 class="title-with-icon" style="margin-top:0;font-size:1.12rem;">${IC.sun} <span>सत्र, थीम व पढ़ने का अनुभव (Session, Theme &amp; Reading)</span></h2>

        <div style="font-size:0.84rem;font-weight:700;margin-bottom:6px;">पढ़ाई का सत्र चुनें (Trade Year Mode)</div>
        <div class="segmented-group" role="group" aria-label="Trade Year Mode" style="margin-bottom:14px;">
          <button type="button" class="seg-btn ${state.yearFilter === "y1" ? "active" : ""}" data-settings-year="y1">Year 1</button>
          <button type="button" class="seg-btn ${state.yearFilter === "y2" ? "active" : ""}" data-settings-year="y2">Year 2</button>
          <button type="button" class="seg-btn ${state.yearFilter === "mix" ? "active" : ""}" data-settings-year="mix">Mix (Year 1 + 2)</button>
        </div>

        <div style="font-size:0.84rem;font-weight:700;margin-bottom:4px;">रंग थीम (Theme Mode)</div>
        <p style="font-size:0.82rem;color:var(--text-muted);margin-top:0;margin-bottom:8px;">
          <strong>System (Auto)</strong> चुनने पर डिवाइस के हिसाब से Light/Dark बदलता है (सिस्टम: <strong>${sysTheme === "dark" ? "Dark" : "Light"}</strong>)।
        </p>
        <div class="segmented-group" role="group" aria-label="Theme Mode" style="margin-bottom:14px;">
          <button type="button" class="seg-btn ${themePref === "system" ? "active" : ""}" data-theme-pref="system">${IC.smartphone} System (Auto)</button>
          <button type="button" class="seg-btn ${themePref === "light" ? "active" : ""}" data-theme-pref="light">${IC.sun} Light</button>
          <button type="button" class="seg-btn ${themePref === "dark" ? "active" : ""}" data-theme-pref="dark">${IC.moon} Dark</button>
        </div>

        <div class="control-grid">
          <label class="field-label">नोट्स फ़ॉन्ट साइज (Notes Text Size)
            <select id="prefFontSizeSel" class="field-select">
              <option value="small" ${prefs.notesFontSize === "small" ? "selected" : ""}>छोटा (Compact)</option>
              <option value="normal" ${prefs.notesFontSize === "normal" ? "selected" : ""}>सामान्य (Default)</option>
              <option value="large" ${prefs.notesFontSize === "large" ? "selected" : ""}>बड़ा (Easy Reading)</option>
            </select>
          </label>
          <label class="field-label">शुरुआती अध्ययन मोड (Startup Study Mode)
            <select id="prefStudyModeSel" class="field-select">
              <option value="remember" ${prefs.defaultStudyMode === "remember" ? "selected" : ""}>अंतिम चुना मोड याद रखें (Remember)</option>
              <option value="normal" ${prefs.defaultStudyMode === "normal" ? "selected" : ""}>हमेशा Normal Mode (विस्तृत)</option>
              <option value="exam" ${prefs.defaultStudyMode === "exam" ? "selected" : ""}>हमेशा Exam Mode (Summary)</option>
            </select>
          </label>
        </div>

        <div class="notes-font-preview">
          <div style="font-size:0.74rem;color:var(--text-muted);font-weight:700;margin-bottom:4px;">लाइव नोट्स प्रीव्यू (Live Preview)</div>
          <div><strong>Exam Point:</strong> <strong>Micrometer</strong> का Least Count <code>0.01 mm</code> होता है (Spindle pitch 0.5 mm ÷ 50 divisions)।</div>
          <div class="non-exam-detail" style="margin-top:4px;color:var(--text-muted);">सामान्य व्याख्या: Ratchet stop मापते समय समान दबाव सुनिश्चित करता है।</div>
        </div>

        <div class="setting-rows-list">
          ${renderToggleRow({
            id: "prefExamHideDetailChk",
            title: "Exam Mode में सामान्य थ्योरी छिपाएँ",
            desc: "Exam Mode ON होने पर केवल Exam/Formula बॉक्स और हाई-यील्ड बिंदु दिखेंगे।",
            checked: Boolean(prefs.examHideDetail)
          })}
          ${renderToggleRow({
            id: "prefAutoMarkNextChk",
            title: "Next Topic पर अपने-आप Read (✓) मार्क हो",
            desc: "अगला टॉपिक बटन दबाने पर वर्तमान टॉपिक स्वतः पूर्ण मार्क हो जाएगा।",
            checked: Boolean(prefs.autoMarkReadOnNext),
            icon: IC.check
          })}
          ${renderToggleRow({
            id: "prefReduceMotionChk",
            title: "कम एनिमेशन (Reduce Motion)",
            desc: "स्लो डिवाइस या बैटरी बचाने के लिए ट्रांज़िशन व स्क्रॉल एनिमेशन बंद करें।",
            checked: Boolean(prefs.reduceMotion)
          })}
        </div>
      </div>

      <!-- Dedicated Streaks & Daily Goal Section -->
      <div class="card settings-section ${secHidden("streak")}" data-settings-sec="streak">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <div style="display:flex;align-items:center;gap:8px;">
            <h2 class="title-with-icon" style="margin:0;font-size:1.12rem;">${IC.zap} <span>स्ट्रीक व दैनिक लक्ष्य (Streaks &amp; पाठ पॉइंट्स)</span></h2>
            <button type="button" class="icon-btn" id="streakInfoBtn" style="width:28px;height:28px;font-size:0.86rem;font-weight:800;" aria-expanded="${streakInfoOpen ? "true" : "false"}" title="पाठ पॉइंट्स व Streak नियम जानें">ⓘ</button>
          </div>
          <span class="badge ${streakSecuredToday ? "badge-green" : "badge-amber"}" style="padding:4px 10px;">
            ${streakSecuredToday ? "✓ आज की Streak पक्की" : streakGoalVal === 0 ? "⚡ आज ऐप सक्रिय करें" : `📖 ${streakRemainGP} पाठ बाकी`}
          </span>
        </div>

        <div id="streakInfoBox" class="callout tip ${streakInfoOpen ? "" : "hidden"}" style="margin-top:0;margin-bottom:10px;font-size:0.83rem;">
          <strong>पाठ पॉइंट्स (पाठ) कैसे मिलते हैं? (+1 पाठ प्रत्येक)</strong>
          <ul style="margin:4px 0 8px 18px;padding:0;">
            <li>CBT Quiz: हर हल किया गया प्रश्न (Skipped छोड़कर)</li>
            <li>Question Bank / PYQ Bank: हर नया प्रश्न हल करने पर</li>
            <li>Flashcards: हर नया कार्ड Rate करने पर</li>
            <li>Scale Reading Challenge: हर प्रयास पर</li>
            <li>Notes: किसी टॉपिक को Read (✓) मार्क करने पर</li>
          </ul>
          <strong>Streak नियम:</strong> रोज़ तय <strong>दैनिक लक्ष्य (Daily Goal पाठ)</strong> (<code>0</code> = सिर्फ़ ऐप खोलने पर) पूरे होते ही आज की Streak अपने-आप <code>+1</code> बढ़कर पक्की हो जाती है। 1 दिन चूकने पर Current Streak <code>0</code> होता है, पर <strong>Best Streak</strong> सुरक्षित रहता है।
        </div>

        <div class="chip-row" style="margin-top:0;margin-bottom:12px;">
          <span class="meta-pill-muted">🔥 वर्तमान Streak: <strong>${stStats.streak} दिन</strong></span>
          <span class="meta-pill-muted">🏆 सर्वश्रेष्ठ Streak: <strong>${stStats.bestStreak} दिन</strong></span>
          <span class="meta-pill-muted">📊 आज: <strong>${streakTodayText}</strong> (${stStats.dailyQuestions} प्रश्न • ${stStats.dailyTopics} टॉपिक)</span>
        </div>

        <div class="setting-rows-list" style="margin-bottom:12px;">
          ${renderToggleRow({
            id: "prefShowStreakBadgeChk",
            title: "🔥 Streaks Service",
            desc: "Topbar का Streak आइकन और Dashboard बैज दिखाएँ।",
            checked: prefs.showStreakBadge !== false
          })}
        </div>

        <label class="field-label" style="margin-bottom:10px;">दैनिक लक्ष्य व Streak सीमा (Daily Goal)
          <select id="prefDailyGoalSel" class="field-select">
            ${streakGoalOptions.map((g) => `<option value="${g}" ${streakGoalVal === g ? "selected" : ""}>${g === 0 ? "0 पाठ (सिर्फ़ ऐप खोलने पर Streak)" : `${g} पाठ / दिन`}</option>`).join("")}
          </select>
        </label>

        <div style="margin-top:12px;display:flex;justify-content:flex-end;">
          <button type="button" class="btn btn-sm btn-danger-outline" id="setResetStreakBtn">${IC.refresh} सिर्फ Streak व आज के पाठ पॉइंट्स रीसेट करें</button>
        </div>
      </div>

      <!-- Default Quiz Preferences -->
      <div class="card settings-section ${secHidden("quiz")}" data-settings-sec="quiz">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
          <h2 class="title-with-icon" style="margin:0;font-size:1.12rem;">${IC.quiz} <span>डिफ़ॉल्ट क्विज़ सेटिंग्स (Quiz Builder Defaults)</span></h2>
          <button type="button" class="btn btn-sm" id="setOpenQuizBuilderBtn">${IC.sliders} Quiz Builder खोलें</button>
        </div>
        <p style="font-size:0.84rem;color:var(--text-muted);margin-top:0;">Manual Quiz Builder खोलते समय ये सभी मान पहले से चुने रहेंगे:</p>
        <div class="control-grid">
          <label class="field-label">डिफ़ॉल्ट प्रश्न बैंक (Default Source)
            <select id="prefQuizSourceSel" class="field-select">
              <option value="official" ${prefs.quizDefaultSource === "official" ? "selected" : ""}>Official NIMI &amp; AITT</option>
              <option value="pyq" ${prefs.quizDefaultSource === "pyq" ? "selected" : ""}>CBT PYQ Bank</option>
              <option value="all" ${prefs.quizDefaultSource === "all" ? "selected" : ""}>Combined All</option>
              <option value="custom" ${prefs.quizDefaultSource === "custom" ? "selected" : ""}>मेरे कस्टम प्रश्न (Custom)</option>
            </select>
          </label>
          <label class="field-label">डिफ़ॉल्ट प्रश्न संख्या (Default Questions)
            <select id="prefQuizTotalQSel" class="field-select">
              ${[10, 15, 20, 25, 38, 50, 75]
                .map((n) => `<option value="${n}" ${Number(prefs.quizDefaultTotalQ || 20) === n ? "selected" : ""}>${n} प्रश्न</option>`)
                .join("")}
            </select>
          </label>
          <label class="field-label">डिफ़ॉल्ट टाइमर समय (Minutes)
            <select id="prefQuizTimerMinSel" class="field-select">
              ${[10, 15, 20, 25, 30, 45, 60, 120]
                .map((m) => `<option value="${m}" ${Number(prefs.quizDefaultTimerMin || 15) === m ? "selected" : ""}>${m} मिनट</option>`)
                .join("")}
            </select>
          </label>
          <label class="field-label">डिफ़ॉल्ट अंक प्रति प्रश्न (Marks/Q)
            <select id="prefQuizMarksSel" class="field-select">
              <option value="1" ${Number(prefs.quizDefaultMarks) === 1 ? "selected" : ""}>+1 Mark (NIMI Drill)</option>
              <option value="2" ${Number(prefs.quizDefaultMarks) === 2 ? "selected" : ""}>+2 Marks (NCVT CBT)</option>
              <option value="4" ${Number(prefs.quizDefaultMarks) === 4 ? "selected" : ""}>+4 Marks</option>
            </select>
          </label>
          <label class="field-label">डिफ़ॉल्ट Negative Marking
            <select id="prefQuizNegSel" class="field-select">
              <option value="0" ${Number(prefs.quizDefaultNegMarks || 0) === 0 ? "selected" : ""}>No Negative (0) — NCVT CBT</option>
              <option value="0.25" ${Number(prefs.quizDefaultNegMarks) === 0.25 ? "selected" : ""}>-0.25 Mark</option>
              <option value="0.33" ${Number(prefs.quizDefaultNegMarks) === 0.33 ? "selected" : ""}>-0.33 (1/3) Mark</option>
              <option value="0.5" ${Number(prefs.quizDefaultNegMarks) === 0.5 ? "selected" : ""}>-0.50 Mark</option>
              <option value="1" ${Number(prefs.quizDefaultNegMarks) === 1 ? "selected" : ""}>-1.00 Mark</option>
            </select>
          </label>
        </div>
        <div class="setting-rows-list">
          ${renderToggleRow({
            id: "prefQuizTimerOnChk",
            title: "टाइमर डिफ़ॉल्ट रूप से ON रखें",
            desc: "बिना टाइमर प्रैक्टिस के लिए इसे OFF कर सकते हैं।",
            checked: prefs.quizDefaultTimerOn !== false,
            icon: IC.clock
          })}
          ${renderToggleRow({
            id: "prefQuizHintsChk",
            title: "Hints डिफ़ॉल्ट रूप से ON रखें",
            desc: "क्विज़ में प्रश्न हल करते समय Hint बटन उपलब्ध रहेगा।",
            checked: prefs.quizDefaultHints !== false,
            icon: IC.bulb
          })}
          ${renderToggleRow({
            id: "prefQuizInstantChk",
            title: "Instant Practice Feedback डिफ़ॉल्ट ON रखें",
            desc: "विकल्प चुनते ही तुरंत सही उत्तर और व्याख्या दिखेगी।",
            checked: Boolean(prefs.quizDefaultInstant),
            icon: IC.zap
          })}
        </div>
      </div>

      <!-- Data Backup, Restore & Safe Reset -->
      <div class="card settings-section ${secHidden("data")}" data-settings-sec="data">
        <h2 class="title-with-icon" style="margin-top:0;font-size:1.12rem;">${IC.download} <span>डेटा बैकअप, रीस्टोर व रीसेट (Data &amp; Backup)</span></h2>

        <div class="settings-stats-grid">
          <div class="settings-stat-pill">
            <span class="stat-label">${getYearModeLabel()} अध्याय</span>
            <strong>${visDoneChs} / ${visChs.length}</strong>
            <small>कुल: ${allDoneChs}/${allChs.length}</small>
          </div>
          <div class="settings-stat-pill">
            <span class="stat-label">टॉपिक व सिलेबस</span>
            <strong>${readTopicsCount} टॉपिक</strong>
            <small>${checkedSyllabusCount} सिलेबस चेक</small>
          </div>
          <div class="settings-stat-pill">
            <span class="stat-label">फ्लैशकार्ड्स</span>
            <strong>${knownFcCount} याद</strong>
            <small>${starredFcCount} स्टार (★)</small>
          </div>
          <div class="settings-stat-pill">
            <span class="stat-label">क्विज़ व स्टोरेज</span>
            <strong>${state.progress.quizHistory.length} टेस्ट • ${(state.progress.savedQuizSets || []).length} सेट</strong>
            <small>${(state.progress.customQuestions || []).length} Custom Qs • ${storageKB} KB</small>
          </div>
        </div>

        <p style="font-size:0.82rem;color:var(--text-muted);margin:10px 0;">
          अंतिम बैकअप: <strong>${escapeHtml(lastBackupStr)}</strong> • बैकअप फ़ाइल में प्रगति के साथ आपकी थीम, शॉर्टकट्स, क्विज़ डिफ़ॉल्ट्स और रिमाइंडर भी सेव होते हैं।
        </p>

        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <button type="button" class="btn btn-primary btn-sm" id="setExportJsonBtn">${IC.download} Full Backup JSON डाउनलोड</button>
          <label class="btn btn-sm" style="cursor:pointer;">
            ${IC.upload || IC.copy} Backup JSON रीस्टोर (Import)
            <input type="file" id="setImportJsonInp" accept=".json,application/json" style="display:none;" />
          </label>
          <button type="button" class="btn btn-sm" id="setCopySummaryBtn">${IC.copy} Progress Summary कॉपी</button>
        </div>

        <label class="check-chip" style="margin-bottom:12px;">
          <input type="checkbox" id="setImportSettingsChk" checked />
          <span>बैकअप रीस्टोर करते समय सेटिंग्स (थीम, शॉर्टकट्स, रिमाइंडर) भी लागू करें</span>
        </label>

        <div id="backupStatusMsg" style="font-size:0.83rem;color:var(--success);margin-bottom:10px;"></div>

        <div class="danger-zone">
          <div class="danger-zone-title">रीसेट विकल्प (Reset Zone — सावधानी से उपयोग करें)</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" class="btn btn-sm" id="setResetPrefsBtn">${IC.sliders} सिर्फ सेटिंग्स डिफ़ॉल्ट करें</button>
            <button type="button" class="btn btn-sm btn-danger-outline" id="setResetQuizHistBtn">${IC.refresh} सिर्फ क्विज़ इतिहास रीसेट</button>
            <button type="button" class="btn btn-sm btn-danger-outline" id="setResetNotesProgBtn">${IC.refresh} सिर्फ नोट्स प्रगति रीसेट</button>
            <button type="button" class="btn btn-sm btn-danger-outline" id="setResetAllBtn">${IC.refresh} पूरी प्रगति रीसेट करें</button>
          </div>
        </div>
      </div>

      <!-- Customizable Shortcuts (Mobile / <=900px only) -->
      <div class="card settings-section mobile-only-setting ${secHidden("shortcuts")}" data-settings-sec="shortcuts" id="mobileShortcutsSettingsCard">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <h2 class="title-with-icon" style="margin:0;font-size:1.12rem;">${IC.sliders} <span>मोबाइल बॉटम बार कस्टमाइज़ करें (Mobile Bottom Bar)</span></h2>
          <button type="button" class="btn btn-sm" id="resetShortcutsBtn">${IC.refresh} डिफ़ॉल्ट करें</button>
        </div>
        <p style="font-size:0.84rem;color:var(--text-muted);margin-bottom:10px;">
          आइटम को <strong>खींचकर (Drag &amp; Drop)</strong> क्रम बदलें, या किसी प्रीव्यू बटन पर <strong>क्लिक</strong> करके विकल्प बदलें:
        </p>

        <div class="mnav-preview" id="mnavPreviewBar" aria-label="Mobile Bottom Bar Live Preview">
          ${previewNavHtml}
        </div>

        ${replaceTrayHtml}

        <div class="chip-row" style="margin:12px 0 0;">
          <button type="button" class="btn btn-sm" data-shortcut-preset="default">🎯 Default</button>
          <button type="button" class="btn btn-sm" data-shortcut-preset="exam">📝 Exam Focus (PYQ + Mock)</button>
          <button type="button" class="btn btn-sm" data-shortcut-preset="study">📖 Notes Focus (Notes + Formula)</button>
        </div>

        <div id="shortcutStatusMsg" style="font-size:0.82rem;color:var(--success);margin-top:8px;">${escapeHtml(lastShortcutStatusMsg)}</div>
      </div>

      <!-- Optional & Customisable Study Reminder Notifications -->
      <div class="card settings-section ${secHidden("shortcuts")}" data-settings-sec="shortcuts">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
          <h2 class="title-with-icon" style="margin:0;font-size:1.12rem;">${IC.bell} <span>पढ़ाई रिमाइंडर (${reminders.length})</span></h2>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <span id="remPermBadge" class="badge ${pBadge.cls}" style="padding:4px 9px;">${pBadge.text}</span>
            <button type="button" class="btn btn-primary btn-sm" id="remAddBtn">${IC.plus} नया जोड़ें</button>
          </div>
        </div>
        <p style="font-size:0.82rem;color:var(--text-muted);margin-top:0;margin-bottom:10px;">किसी रिमाइंडर पर क्लिक करके समय, कस्टम शीर्षक (optional), आइकन व संदेश बदलें।</p>

        <div class="rem-list-wrap" id="remListWrap">
          ${
            reminders.length
              ? reminders
                  .map((r) => {
                    const meta = getReminderDisplayMeta(r, false);
                    const isExp = String(expandedReminderId) === String(r.id);
                    const focusObj = REMINDER_FOCUS_OPTIONS.find((f) => f.id === r.focus) || REMINDER_FOCUS_OPTIONS[0];
                    const daysTxt = r.days.length === 7 ? "रोज़ाना" : r.days.length === 5 && !r.days.includes(0) && !r.days.includes(6) ? "सोम–शुक्र" : r.days.map((d) => dayLabels[d]).join(", ");
                    const titleText = (r.title || "").trim() || "पढ़ाई रिमाइंडर";
                    return `
                      <div class="rem-compact-item" data-rem-item="${escapeHtml(String(r.id))}">
                        <div class="rem-compact-head">
                          <button type="button" class="rem-compact-summary" data-rem-toggle-edit="${escapeHtml(String(r.id))}" aria-expanded="${isExp ? "true" : "false"}">
                            <span class="rem-compact-title">
                              <span>${meta.iconSymbol || "🔔"}</span>
                              <span>${escapeHtml(titleText)}</span>
                              <span class="meta-pill-muted">${escapeHtml(r.time || "20:00")} • ${daysTxt} • ${escapeHtml(focusObj.shortLabel)}</span>
                            </span>
                            <span class="rem-compact-meta">${escapeHtml(r.message)}</span>
                          </button>
                          <div class="rem-compact-actions">
                            <label class="toggle-switch" title="चालू/बंद करें">
                              <input type="checkbox" data-rem-enable-id="${escapeHtml(String(r.id))}" ${r.enabled ? "checked" : ""} aria-label="Enable reminder" />
                              <span class="toggle-slider" aria-hidden="true"></span>
                            </label>
                            <button type="button" class="icon-btn" style="width:32px;height:32px;" data-rem-toggle-edit="${escapeHtml(String(r.id))}" title="${isExp ? "समेकित करें" : "संपादित करें"}">${isExp ? IC.close : IC.edit}</button>
                            <button type="button" class="icon-btn" style="width:32px;height:32px;color:var(--danger);" data-rem-del-id="${escapeHtml(String(r.id))}" title="हटाएँ">${IC.trash}</button>
                          </div>
                        </div>
                        ${
                          isExp
                            ? `
                          <div class="rem-expand-body" id="remEditBody">
                            <div class="control-grid" style="margin-top:0;">
                              <label class="field-label">समय (Time)
                                <input type="time" id="remTimeInp" class="field-input" value="${escapeHtml(r.time || "20:00")}" />
                              </label>
                              <label class="field-label">रिविज़न फोकस (Activity)
                                <select id="remFocusSel" class="field-select">
                                  ${REMINDER_FOCUS_OPTIONS.map((opt) => `<option value="${opt.id}" ${r.focus === opt.id ? "selected" : ""}>${escapeHtml(opt.label)}</option>`).join("")}
                                </select>
                              </label>
                            </div>
                            <label class="field-label" style="margin-top:8px;">कस्टम शीर्षक (Title — Optional, खाली छोड़ें = डिफ़ॉल्ट)
                              <input type="text" id="remTitleInp" class="field-input" value="${escapeHtml(r.title || "")}" placeholder="डिफ़ॉल्ट: ${escapeHtml(DEFAULT_REMINDER_TITLE)}" />
                            </label>
                            <div style="margin-top:8px;">
                              <span style="font-size:0.82rem;font-weight:700;">आइकन चुनें (Optional):</span>
                              <div class="rem-icon-strip" id="remIconStrip">
                                ${REMINDER_ICON_OPTIONS.map((opt) => `<button type="button" class="rem-icon-opt ${(r.icon || "default") === opt.id ? "active" : ""}" data-rem-icon="${opt.id}">${opt.symbol ? `${opt.symbol} ${opt.label}` : opt.label}</button>`).join("")}
                              </div>
                            </div>
                            <label class="field-label" style="margin-top:8px;">संदेश (Message)
                              <input type="text" id="remMsgInp" class="field-input" value="${escapeHtml(r.message)}" />
                            </label>
                            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-top:10px;">
                              <span style="font-weight:600;font-size:0.82rem;">दिन (Repeat):</span>
                              <div style="display:flex;gap:6px;">
                                <button type="button" class="btn btn-sm" id="remDaysAllBtn" style="min-height:28px;padding:2px 9px;font-size:0.74rem;">रोज़ाना</button>
                                <button type="button" class="btn btn-sm" id="remDaysWeekBtn" style="min-height:28px;padding:2px 9px;font-size:0.74rem;">सोम–शुक्र</button>
                              </div>
                            </div>
                            <div class="chip-row">
                              ${dayLabels
                                .map(
                                  (lbl, dIdx) => `
                                <label class="check-chip">
                                  <input type="checkbox" data-rem-day="${dIdx}" ${r.days.includes(dIdx) ? "checked" : ""} />
                                  <span>${lbl}</span>
                                </label>
                              `
                                )
                                .join("")}
                            </div>
                            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;">
                              <button type="button" class="btn btn-primary btn-sm" id="remSaveBtn">${IC.checkCircle} सेव करें</button>
                              <button type="button" class="btn btn-sm" id="remTestBtn">${IC.bell} Test भेजें</button>
                              <button type="button" class="btn btn-sm" id="remCollapseBtn">बंद करें</button>
                            </div>
                          </div>
                        `
                            : ""
                        }
                      </div>
                    `;
                  })
                  .join("")
              : `<div style="font-size:0.85rem;color:var(--text-muted);padding:8px 0;">अभी कोई रिमाइंडर नहीं है — "+ नया जोड़ें" दबाकर बनाएँ।</div>`
          }
        </div>

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-top:10px;">
          <button type="button" class="btn btn-sm" id="remIcsBtn" ${reminders.length ? "" : "disabled"}>${IC.download} Phone Calendar (.ics) डाउनलोड</button>
          <span style="font-size:0.76rem;color:var(--text-muted);">बंद फ़ोन अलार्म के लिए .ics उपयोग करें</span>
        </div>
        <div id="remStatusMsg" style="font-size:0.83rem;color:var(--success);margin-top:6px;"></div>
      </div>

      <!-- Offline Diagram Cache, Keyboard Shortcuts & App Info -->
      <div class="card settings-section ${secHidden("app")}" data-settings-sec="app">
        <h2 class="title-with-icon" style="margin-top:0;font-size:1.12rem;">${IC.smartphone} <span>ऑफ़लाइन कैश, शॉर्टकट व ऐप जानकारी (Offline &amp; App Info)</span></h2>
        <p style="font-size:0.84rem;color:var(--text-muted);margin-top:0;">
          ऐप वर्ज़न: <strong>${APP_VERSION}</strong> | मोड: <strong>${isStandalone ? "Installed PWA App" : "Web Browser"}</strong> | लोकल डेटा: <strong>${storageKB} KB</strong>
        </p>
        <div class="progress-row" style="margin-bottom:6px;">
          <span id="offlineMediaStatusText">जाँच हो रही है...</span>
          <strong id="offlineMediaPct">0%</strong>
        </div>
        <div class="progress-track" style="margin-bottom:12px;">
          <div id="offlineMediaBar" class="progress-fill" style="width: 0%"></div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button type="button" class="btn btn-primary btn-sm" id="cacheAllDiagramsBtn">${IC.download} सभी Diagrams Offline सेव करें</button>
          <button type="button" class="btn btn-sm" id="clearDiagramsCacheBtn">${IC.refresh} डायग्राम कैश रीफ्रेश</button>
          <button type="button" class="btn btn-sm" id="checkAppUpdateBtn">${IC.refresh} App Update चेक करें</button>
          ${deferredInstallPrompt ? `<button type="button" class="btn btn-accent btn-sm" id="settingsInstallPwaBtn">${IC.download} App इंस्टॉल करें</button>` : ""}
        </div>
        <div id="appCacheStatusMsg" style="font-size:0.82rem;color:var(--text-muted);margin-top:8px;"></div>

        <div class="kbd-hints-box">
          <div style="font-weight:700;font-size:0.84rem;margin-bottom:6px;">⌨️ कीबोर्ड शॉर्टकट्स (Desktop / Tablet)</div>
          <div class="kbd-hints-grid">
            <span><kbd>←</kbd> / <kbd>→</kbd> क्विज़ व फ्लैशकार्ड नेविगेशन</span>
            <span><kbd>Space</kbd> / <kbd>↑</kbd> फ्लैशकार्ड पलटें (Flip)</span>
            <span><kbd>1</kbd> / <kbd>2</kbd> फ्लैशकार्ड Review / Known</span>
            <span><kbd>S</kbd> स्टार (★) | <kbd>Esc</kbd> मोडल/सर्च बंद</span>
          </div>
        </div>
      </div>
    `;

    // Back button
    const backBtn = document.getElementById("settingsBackBtn");
    if (backBtn) backBtn.addEventListener("click", leaveSettings);

    // Category filter tabs (instant toggle without re-rendering full DOM + arrow keys)
    bindTablistArrowKeys(Array.from(container.querySelectorAll("[data-settings-tab]")), (tabBtn) => {
      activeSettingsTab = tabBtn.getAttribute("data-settings-tab") || "all";
      container.querySelectorAll("[data-settings-tab]").forEach((b) => {
        const isAct = b.getAttribute("data-settings-tab") === activeSettingsTab;
        b.classList.toggle("active", isAct);
        b.setAttribute("aria-selected", isAct ? "true" : "false");
      });
      container.querySelectorAll("[data-settings-sec]").forEach((sec) => {
        const key = sec.getAttribute("data-settings-sec");
        sec.classList.toggle("hidden", activeSettingsTab !== "all" && activeSettingsTab !== key);
      });
    });

    // Trade Year Mode inside Settings
    container.querySelectorAll("[data-settings-year]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextY = btn.getAttribute("data-settings-year");
        if (nextY && nextY !== state.yearFilter) {
          setYearFilterAndRefresh(nextY);
          showToast(`सत्र बदला गया: ${getYearModeLabel()}`);
        }
      });
    });

    // Theme & Reading Preference listeners
    container.querySelectorAll("[data-theme-pref]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setThemePref(btn.getAttribute("data-theme-pref"));
        renderSettings(container);
      });
    });

    document.getElementById("prefFontSizeSel").addEventListener("change", (e) => {
      const next = { ...loadPrefs(), notesFontSize: e.target.value };
      savePrefs(next);
      applyPrefsToDOM(next);
      showToast("नोट्स फ़ॉन्ट साइज अपडेट हो गया!");
    });

    document.getElementById("prefStudyModeSel").addEventListener("change", (e) => {
      const val = e.target.value;
      const next = { ...loadPrefs(), defaultStudyMode: val };
      savePrefs(next);
      if (val === "normal" || val === "exam") {
        const wantExam = val === "exam";
        if (state.fastTrackMode !== wantExam) {
          document.getElementById("fastTrackToggleBtn")?.click();
        }
      }
      showToast("शुरुआती अध्ययन मोड सेव हो गया!");
    });

    document.getElementById("prefExamHideDetailChk").addEventListener("change", (e) => {
      const next = { ...loadPrefs(), examHideDetail: e.target.checked };
      savePrefs(next);
      applyPrefsToDOM(next);
      showToast(e.target.checked ? "Exam Mode में सामान्य थ्योरी अब पूरी तरह छिपेगी।" : "Exam Mode में सामान्य थ्योरी हल्की दिखेगी।");
    });

    document.getElementById("prefAutoMarkNextChk").addEventListener("change", (e) => {
      const next = { ...loadPrefs(), autoMarkReadOnNext: e.target.checked };
      savePrefs(next);
      showToast(e.target.checked ? "Next Topic दबाने पर टॉपिक अपने-आप Read (✓) मार्क होगा।" : "Auto Mark Read बंद कर दिया गया।");
    });

    document.getElementById("prefReduceMotionChk").addEventListener("change", (e) => {
      const next = { ...loadPrefs(), reduceMotion: e.target.checked };
      savePrefs(next);
      applyPrefsToDOM(next);
      showToast(e.target.checked ? "कम एनिमेशन मोड चालू किया गया।" : "सामान्य एनिमेशन चालू किया गया।");
    });

    document.getElementById("streakInfoBtn")?.addEventListener("click", () => {
      streakInfoOpen = !streakInfoOpen;
      const box = document.getElementById("streakInfoBox");
      const btn = document.getElementById("streakInfoBtn");
      if (box) box.classList.toggle("hidden", !streakInfoOpen);
      if (btn) btn.setAttribute("aria-expanded", streakInfoOpen ? "true" : "false");
    });

    document.getElementById("prefDailyGoalSel")?.addEventListener("change", (e) => {
      const val = Math.max(0, Math.floor(Number(e.target.value) || 0));
      const st = getSyncedStudyStats();
      st.dailyGoal = val;
      suppressAutoVisitStreak = false;
      awardStreakIfGoalMet(st);
      saveProgress();
      syncTopbarStreakUI();
      renderSettings(container);
      showToast(val === 0 ? "अब सिर्फ़ ऐप खोलने पर भी Streak बढ़ेगी।" : `दैनिक लक्ष्य व Streak सीमा ${val} पाठ सेट की गई।`);
    });

    document.getElementById("prefShowStreakBadgeChk")?.addEventListener("change", (e) => {
      const next = { ...loadPrefs(), showStreakBadge: e.target.checked };
      savePrefs(next);
      syncTopbarStreakUI();
      showToast(e.target.checked ? "🔥 Streak बैज चालू किया गया।" : "Streak बैज छिपाया गया।");
    });

    document.getElementById("setResetStreakBtn")?.addEventListener("click", () => {
      if (!window.confirm("क्या आप अपना Streak, Best Streak और आज के पाठ पॉइंट्स रीसेट करना चाहते हैं?")) return;
      suppressAutoVisitStreak = true;
      awardedTopicKeysToday.clear();
      awardedFcIdsToday.clear();
      if (state.qbankFilter) state.qbankFilter.countedIds = [];
      if (state.pyqFilter) state.pyqFilter.countedIds = [];
      const keepGoal = getSyncedStudyStats().dailyGoal;
      state.progress.studyStats = { ...getDefaultStudyStats(), dailyGoal: keepGoal };
      saveProgress();
      syncTopbarStreakUI();
      renderSettings(container);
      showToast("Streak व आज के पाठ पॉइंट्स रीसेट हो गए।");
    });

    // Quiz Defaults listeners
    document.getElementById("setOpenQuizBuilderBtn")?.addEventListener("click", () => switchView("quiz"));
    document.getElementById("prefQuizSourceSel").addEventListener("change", (e) => {
      const next = { ...loadPrefs(), quizDefaultSource: e.target.value };
      savePrefs(next);
      applyQuizDefaultsToBuilder(next);
      showToast("डिफ़ॉल्ट प्रश्न बैंक सेव हो गया!");
    });
    document.getElementById("prefQuizTotalQSel").addEventListener("change", (e) => {
      const next = { ...loadPrefs(), quizDefaultTotalQ: Number(e.target.value) };
      savePrefs(next);
      applyQuizDefaultsToBuilder(next);
      showToast("डिफ़ॉल्ट प्रश्न संख्या सेव हो गई!");
    });
    document.getElementById("prefQuizTimerMinSel").addEventListener("change", (e) => {
      const next = { ...loadPrefs(), quizDefaultTimerMin: Number(e.target.value) };
      savePrefs(next);
      applyQuizDefaultsToBuilder(next);
      showToast("डिफ़ॉल्ट टाइमर समय सेव हो गया!");
    });
    document.getElementById("prefQuizMarksSel").addEventListener("change", (e) => {
      const next = { ...loadPrefs(), quizDefaultMarks: Number(e.target.value) };
      savePrefs(next);
      applyQuizDefaultsToBuilder(next);
      showToast("डिफ़ॉल्ट अंक सेव हो गए!");
    });
    document.getElementById("prefQuizNegSel").addEventListener("change", (e) => {
      const next = { ...loadPrefs(), quizDefaultNegMarks: Number(e.target.value) };
      savePrefs(next);
      applyQuizDefaultsToBuilder(next);
      showToast("डिफ़ॉल्ट Negative Marking सेव हो गई!");
    });
    document.getElementById("prefQuizTimerOnChk").addEventListener("change", (e) => {
      const next = { ...loadPrefs(), quizDefaultTimerOn: e.target.checked };
      savePrefs(next);
      applyQuizDefaultsToBuilder(next);
      showToast(e.target.checked ? "डिफ़ॉल्ट टाइमर ON रखा गया।" : "डिफ़ॉल्ट टाइमर OFF रखा गया।");
    });
    document.getElementById("prefQuizHintsChk").addEventListener("change", (e) => {
      const next = { ...loadPrefs(), quizDefaultHints: e.target.checked };
      savePrefs(next);
      applyQuizDefaultsToBuilder(next);
    });
    document.getElementById("prefQuizInstantChk").addEventListener("change", (e) => {
      const next = { ...loadPrefs(), quizDefaultInstant: e.target.checked };
      savePrefs(next);
      applyQuizDefaultsToBuilder(next);
    });

    // Data Backup, Import & Safe Reset listeners
    const bkpMsg = document.getElementById("backupStatusMsg");
    document.getElementById("setExportJsonBtn").addEventListener("click", () => {
      exportProgressJson();
      renderSettings(container);
      const msg = document.getElementById("backupStatusMsg");
      if (msg) {
        msg.style.color = "var(--success)";
        msg.textContent = "✅ Full Backup JSON फ़ाइल डाउनलोड शुरू हो गई।";
      }
    });
    document.getElementById("setImportJsonInp").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const restoreSettingsToo = Boolean(document.getElementById("setImportSettingsChk")?.checked);
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const res = importProgressJsonText(String(reader.result || ""), restoreSettingsToo);
          renderSettings(container);
          const msg = document.getElementById("backupStatusMsg");
          if (msg) {
            msg.style.color = "var(--success)";
            msg.textContent = res.restoredSettings
              ? "✅ प्रगति और सेटिंग्स दोनों सफलतापूर्वक रीस्टोर हो गए!"
              : "✅ अध्ययन प्रगति सफलतापूर्वक रीस्टोर हो गई!";
          }
          showToast("✅ बैकअप सफलतापूर्वक रीस्टोर हो गया!");
        } catch {
          if (bkpMsg) {
            bkpMsg.style.color = "var(--danger)";
            bkpMsg.textContent = "⚠️ अमान्य JSON बैकअप फ़ाइल — कृपया सही बैकअप चुनें।";
          }
        } finally {
          e.target.value = "";
        }
      };
      reader.readAsText(file);
    });
    document.getElementById("setCopySummaryBtn").addEventListener("click", () => {
      copyProgressSummary("backupStatusMsg");
    });
    document.getElementById("setResetPrefsBtn").addEventListener("click", () => {
      if (!window.confirm("क्या आप केवल सेटिंग्स (थीम, फ़ॉन्ट, क्विज़ डिफ़ॉल्ट, शॉर्टकट्स, रिमाइंडर) को डिफ़ॉल्ट करना चाहते हैं? (आपकी पढ़ाई की प्रगति सुरक्षित रहेगी)")) return;
      const defPrefs = getDefaultPrefs();
      savePrefs(defPrefs);
      applyPrefsToDOM(defPrefs);
      applyQuizDefaultsToBuilder(defPrefs);
      setThemePref("system");
      saveShortcuts([...DEFAULT_SHORTCUTS]);
      renderMobileBottomNav();
      saveReminders([getDefaultReminder()]);
      syncTopbarStreakUI();
      if (state.fastTrackMode) {
        state.fastTrackMode = false;
        document.body.classList.remove("fast-track");
        const fb = document.getElementById("fastTrackToggleBtn");
        if (fb) {
          fb.classList.remove("active");
          fb.setAttribute("aria-pressed", "false");
        }
      }
      renderSettings(container);
      showToast("सभी सेटिंग्स डिफ़ॉल्ट पर रीसेट हो गईं।");
    });
    document.getElementById("setResetQuizHistBtn").addEventListener("click", () => {
      if (!window.confirm("क्या आप केवल क्विज़ इतिहास और अंतिम स्कोर हटाना चाहते हैं? (नोट्स की प्रगति सुरक्षित रहेगी)")) return;
      state.progress.quizHistory = [];
      state.progress.lastScore = null;
      saveProgress();
      renderSettings(container);
      showToast("क्विज़ इतिहास साफ़ कर दिया गया।");
    });
    document.getElementById("setResetNotesProgBtn").addEventListener("click", () => {
      if (!window.confirm("क्या आप सभी अध्याय व टॉपिक की प्रगति (Not Started / Done / Revision) रीसेट करना चाहते हैं?")) return;
      const def = getDefaultProgress();
      state.progress.chapters = def.chapters;
      state.progress.subSections = {};
      state.progress.lastChapterId = null;
      state.progress.lastSubSectionId = null;
      state.progress.hasStarted = false;
      saveProgress();
      renderSubjectTree();
      renderSettings(container);
      showToast("नोट्स प्रगति रीसेट कर दी गई।");
    });
    document.getElementById("setResetAllBtn").addEventListener("click", () => {
      if (!window.confirm("क्या आप वाकई अपनी पूरी प्रगति (अध्याय स्टेटस, टॉपिक्स, कस्टम प्रश्न, कस्टम फ्लैशकार्ड्स, सेव्ड सेट्स, श्रेणियाँ, नोट्स, बुकमार्क्स, Mistake Book, स्टडी स्टैट्स, क्विज़ इतिहास और सिलेबस चेकलिस्ट) रीसेट करना चाहते हैं?")) return;
      awardedTopicKeysToday.clear();
      awardedFcIdsToday.clear();
      if (state.qbankFilter) state.qbankFilter.countedIds = [];
      if (state.pyqFilter) state.pyqFilter.countedIds = [];
      state.progress = getDefaultProgress();
      saveProgress();
      renderSubjectTree();
      syncTopbarStreakUI();
      renderSettings(container);
      showToast("सभी प्रगति रीसेट हो गई।");
    });

    // Shortcuts listeners (Preview tap-to-replace + Drag & Drop + Quick Presets)
    function reorderShortcuts(fromIdx, toIdx) {
      if (fromIdx === toIdx || fromIdx < 0 || toIdx < 0 || fromIdx >= 5 || toIdx >= 5) return;
      const next = loadShortcuts();
      const [moved] = next.splice(fromIdx, 1);
      next.splice(toIdx, 0, moved);
      activeShortcutSlot = null;
      lastShortcutStatusMsg = `✅ क्रम अपडेट हो गया!`;
      saveShortcuts(next);
      renderMobileBottomNav();
      renderSettings(container);
    }

    let dragFromIdx = null;
    let touchDragIdx = null;
    let touchStartX = 0;
    let touchStartY = 0;
    let isTouchDragging = false;
    let suppressSlotClick = false;

    container.querySelectorAll("[data-mnav-slot]").forEach((btn) => {
      const slotIdx = Number(btn.getAttribute("data-mnav-slot"));

      btn.addEventListener("click", () => {
        if (suppressSlotClick) {
          suppressSlotClick = false;
          return;
        }
        activeShortcutSlot = activeShortcutSlot === slotIdx ? null : slotIdx;
        lastShortcutStatusMsg = "";
        renderSettings(container);
      });

      // Mouse / HTML5 Drag & Drop
      btn.addEventListener("dragstart", (e) => {
        dragFromIdx = slotIdx;
        btn.classList.add("dragging");
        if (e.dataTransfer) {
          e.dataTransfer.effectAllowed = "move";
          e.dataTransfer.setData("text/plain", String(slotIdx));
        }
      });
      btn.addEventListener("dragover", (e) => {
        e.preventDefault();
        if (dragFromIdx !== null && dragFromIdx !== slotIdx) {
          btn.classList.add("drag-over");
        }
      });
      btn.addEventListener("dragleave", () => {
        btn.classList.remove("drag-over");
      });
      btn.addEventListener("drop", (e) => {
        e.preventDefault();
        btn.classList.remove("drag-over");
        const rawFrom = e.dataTransfer ? e.dataTransfer.getData("text/plain") : "";
        const fromIdx = dragFromIdx !== null ? dragFromIdx : (rawFrom !== "" ? Number(rawFrom) : -1);
        dragFromIdx = null;
        reorderShortcuts(fromIdx, slotIdx);
      });
      btn.addEventListener("dragend", () => {
        dragFromIdx = null;
        container.querySelectorAll("[data-mnav-slot]").forEach((el) => el.classList.remove("dragging", "drag-over"));
      });

      // Touch Drag & Drop for mobile
      btn.addEventListener("touchstart", (e) => {
        if (!e.touches || e.touches.length !== 1) return;
        touchDragIdx = slotIdx;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        isTouchDragging = false;
      }, { passive: true });

      btn.addEventListener("touchmove", (e) => {
        if (touchDragIdx === null || !e.touches || e.touches.length !== 1) return;
        const t = e.touches[0];
        const dx = Math.abs(t.clientX - touchStartX);
        const dy = Math.abs(t.clientY - touchStartY);
        if (!isTouchDragging && dx > 12 && dx > dy) {
          isTouchDragging = true;
          btn.classList.add("dragging");
        }
        if (isTouchDragging) {
          e.preventDefault();
          const targetEl = document.elementFromPoint(t.clientX, t.clientY)?.closest("[data-mnav-slot]");
          container.querySelectorAll("[data-mnav-slot]").forEach((el) => {
            el.classList.toggle("drag-over", el === targetEl && Number(el.getAttribute("data-mnav-slot")) !== touchDragIdx);
          });
        }
      }, { passive: false });

      btn.addEventListener("touchend", (e) => {
        if (touchDragIdx === null) return;
        const fromIdx = touchDragIdx;
        touchDragIdx = null;
        if (!isTouchDragging) return;
        isTouchDragging = false;
        suppressSlotClick = true;
        setTimeout(() => { suppressSlotClick = false; }, 120);
        const t = (e.changedTouches && e.changedTouches[0]) || { clientX: touchStartX, clientY: touchStartY };
        const targetEl = document.elementFromPoint(t.clientX, t.clientY)?.closest("[data-mnav-slot]");
        container.querySelectorAll("[data-mnav-slot]").forEach((el) => el.classList.remove("dragging", "drag-over"));
        if (targetEl) {
          const toIdx = Number(targetEl.getAttribute("data-mnav-slot"));
          reorderShortcuts(fromIdx, toIdx);
        }
      });
    });

    document.getElementById("closeMnavTrayBtn")?.addEventListener("click", () => {
      activeShortcutSlot = null;
      renderSettings(container);
    });

    container.querySelectorAll("[data-mnav-replace]").forEach((optBtn) => {
      optBtn.addEventListener("click", () => {
        if (activeShortcutSlot === null) return;
        const idx = activeShortcutSlot;
        const next = loadShortcuts();
        const prevVal = next[idx];
        const newVal = optBtn.getAttribute("data-mnav-replace");
        const dupIdx = next.indexOf(newVal);
        if (dupIdx !== -1 && dupIdx !== idx) {
          next[dupIdx] = prevVal;
          lastShortcutStatusMsg = `🔄 स्लॉट ${idx + 1} और स्लॉट ${dupIdx + 1} आपस में बदल दिए गए।`;
        } else {
          lastShortcutStatusMsg = "✅ बॉटम बार आइटम अपडेट हो गया!";
        }
        next[idx] = newVal;
        activeShortcutSlot = null;
        saveShortcuts(next);
        renderMobileBottomNav();
        renderSettings(container);
      });
    });

    const SHORTCUT_PRESETS = {
      default: [...DEFAULT_SHORTCUTS],
      exam: ["dashboard", "pyqbank", "quiz", "flashcards", "qbank"],
      study: ["dashboard", "notes-current", "cheatsheet", "syllabus", "quiz"]
    };
    container.querySelectorAll("[data-shortcut-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-shortcut-preset");
        const arr = SHORTCUT_PRESETS[key] || DEFAULT_SHORTCUTS;
        activeShortcutSlot = null;
        lastShortcutStatusMsg = "✅ बॉटम बार प्रीसेट लागू हो गया!";
        saveShortcuts([...arr]);
        renderMobileBottomNav();
        renderSettings(container);
      });
    });
    document.getElementById("resetShortcutsBtn").addEventListener("click", () => {
      activeShortcutSlot = null;
      lastShortcutStatusMsg = "✅ डिफ़ॉल्ट बॉटम बार लागू हो गया।";
      saveShortcuts([...DEFAULT_SHORTCUTS]);
      renderMobileBottomNav();
      renderSettings(container);
    });

    // Multi-reminder listeners (compact expandable UI)
    function syncRemPermissionBadge() {
      const badge = document.getElementById("remPermBadge");
      if (!badge) return;
      const perm = "Notification" in window ? Notification.permission : "unsupported";
      const meta = permBadgeMeta(perm);
      badge.className = `badge ${meta.cls}`;
      badge.textContent = meta.text;
    }

    function collectExpandedRem(baseItem) {
      const days = [];
      container.querySelectorAll("[data-rem-day]").forEach((cb) => {
        if (cb.checked) days.push(Number(cb.getAttribute("data-rem-day")));
      });
      const activeIconBtn = document.getElementById("remIconStrip")?.querySelector(".rem-icon-opt.active");
      const iconId = activeIconBtn ? activeIconBtn.getAttribute("data-rem-icon") : baseItem.icon || "default";
      return {
        ...baseItem,
        time: document.getElementById("remTimeInp")?.value || baseItem.time || "20:00",
        focus: document.getElementById("remFocusSel")?.value || baseItem.focus || "mixed",
        title: (document.getElementById("remTitleInp")?.value || "").trim(),
        icon: iconId || "default",
        message: (document.getElementById("remMsgInp")?.value || "").trim() || createDefaultReminderItem().message,
        days: days.length ? days : [0, 1, 2, 3, 4, 5, 6]
      };
    }

    function flushExpandedReminderDraft(list) {
      if (!expandedReminderId || !document.getElementById("remEditBody")) return false;
      const idx = list.findIndex((r) => String(r.id) === String(expandedReminderId));
      if (idx < 0) return false;
      list[idx] = collectExpandedRem(list[idx]);
      return true;
    }

    document.getElementById("remAddBtn")?.addEventListener("click", async () => {
      if ("Notification" in window && Notification.permission === "default") {
        try { await Notification.requestPermission(); } catch {}
      }
      const list = loadReminders();
      flushExpandedReminderDraft(list);
      const newRem = createDefaultReminderItem({ enabled: true });
      list.push(newRem);
      saveReminders(list);
      expandedReminderId = newRem.id;
      renderSettings(container);
      setTimeout(() => document.getElementById("remTitleInp")?.focus(), 20);
    });

    container.querySelectorAll("[data-rem-toggle-edit]").forEach((el) => {
      el.addEventListener("click", () => {
        const rid = el.getAttribute("data-rem-toggle-edit");
        const list = loadReminders();
        if (flushExpandedReminderDraft(list)) saveReminders(list);
        expandedReminderId = String(expandedReminderId) === String(rid) ? null : rid;
        renderSettings(container);
      });
    });

    container.querySelectorAll("[data-rem-enable-id]").forEach((cb) => {
      cb.addEventListener("change", async (e) => {
        const rid = cb.getAttribute("data-rem-enable-id");
        if (e.target.checked && "Notification" in window && Notification.permission === "default") {
          try { await Notification.requestPermission(); } catch {}
        }
        syncRemPermissionBadge();
        const list = loadReminders();
        flushExpandedReminderDraft(list);
        const item = list.find((r) => String(r.id) === String(rid));
        if (item) {
          item.enabled = Boolean(e.target.checked);
          saveReminders(list);
          if (item.enabled) checkStudyReminder();
          showToast(item.enabled ? "रिमाइंडर चालू हो गया।" : "रिमाइंडर बंद कर दिया गया।");
        }
      });
    });

    container.querySelectorAll("[data-rem-del-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const rid = btn.getAttribute("data-rem-del-id");
        const list = loadReminders().filter((r) => String(r.id) !== String(rid));
        saveReminders(list);
        if (String(expandedReminderId) === String(rid)) expandedReminderId = null;
        renderSettings(container);
        showToast("रिमाइंडर हटा दिया गया।");
      });
    });

    document.getElementById("remIconStrip")?.querySelectorAll("[data-rem-icon]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.getElementById("remIconStrip")?.querySelectorAll("[data-rem-icon]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });

    document.getElementById("remDaysAllBtn")?.addEventListener("click", () => {
      container.querySelectorAll("[data-rem-day]").forEach((cb) => { cb.checked = true; });
    });
    document.getElementById("remDaysWeekBtn")?.addEventListener("click", () => {
      container.querySelectorAll("[data-rem-day]").forEach((cb) => {
        const d = Number(cb.getAttribute("data-rem-day"));
        cb.checked = d >= 1 && d <= 5;
      });
    });

    document.getElementById("remCollapseBtn")?.addEventListener("click", () => {
      expandedReminderId = null;
      renderSettings(container);
    });

    document.getElementById("remSaveBtn")?.addEventListener("click", async () => {
      const list = loadReminders();
      const idx = list.findIndex((r) => String(r.id) === String(expandedReminderId));
      if (idx < 0) return;
      const updated = collectExpandedRem(list[idx]);
      updated.lastNotifiedDate = "";
      updated.dismissedDate = "";
      list[idx] = updated;
      if (updated.enabled && "Notification" in window && Notification.permission === "default") {
        try { await Notification.requestPermission(); } catch {}
      }
      saveReminders(list);
      expandedReminderId = null;
      renderSettings(container);
      const msg = document.getElementById("remStatusMsg");
      if (msg) msg.textContent = "✅ रिमाइंडर सेव हो गया!";
      checkStudyReminder();
    });

    document.getElementById("remTestBtn")?.addEventListener("click", async () => {
      const list = loadReminders();
      const item = list.find((r) => String(r.id) === String(expandedReminderId));
      if (!item) return;
      const next = collectExpandedRem(item);
      if ("Notification" in window && Notification.permission === "default") {
        try { await Notification.requestPermission(); } catch {}
      }
      syncRemPermissionBadge();
      const sent = showStudyWebNotification(next, true);
      const msg = document.getElementById("remStatusMsg");
      if (msg) {
        msg.textContent = sent
          ? "🔔 Test notification भेजा गया!"
          : "⚠️ Browser notification अनुमति नहीं मिली — ऐप के अंदर डैशबोर्ड बैनर या .ics कैलेंडर अलार्म उपयोग करें।";
      }
    });

    document.getElementById("remIcsBtn")?.addEventListener("click", () => {
      const list = loadReminders();
      if (expandedReminderId) {
        const idx = list.findIndex((r) => String(r.id) === String(expandedReminderId));
        if (idx >= 0) {
          list[idx] = collectExpandedRem(list[idx]);
          saveReminders(list);
        }
      }
      downloadReminderIcs(list);
    });

    // Offline media status, cache clear & app update check
    async function refreshOfflineMediaUI() {
      const txtEl = document.getElementById("offlineMediaStatusText");
      const pctEl = document.getElementById("offlineMediaPct");
      const barEl = document.getElementById("offlineMediaBar");
      const btnEl = document.getElementById("cacheAllDiagramsBtn");
      if (!txtEl || !pctEl || !barEl) return;
      const st = await getOfflineMediaStatus();
      if (!st.supported) {
        txtEl.textContent = "HTTP/HTTPS या PWA मोड में ऑफ़लाइन कैश उपलब्ध होता है।";
        pctEl.textContent = "—";
        if (btnEl) btnEl.disabled = true;
        return;
      }
      const pct = st.total ? Math.round((st.cached / st.total) * 100) : 100;
      txtEl.textContent = st.cached >= st.total
        ? `✅ सभी ${st.total} डायग्राम ऑफ़लाइन सेव हैं`
        : `सेव किए गए: ${st.cached} / ${st.total} डायग्राम`;
      pctEl.textContent = `${pct}%`;
      barEl.style.width = `${pct}%`;
      if (btnEl) {
        btnEl.disabled = st.cached >= st.total;
        btnEl.innerHTML = st.cached >= st.total ? `${IC.check} 100% Offline Ready` : `${IC.download} सभी Diagrams Offline सेव करें`;
      }
    }

    refreshOfflineMediaUI();
    const cacheBtn = document.getElementById("cacheAllDiagramsBtn");
    if (cacheBtn) {
      cacheBtn.addEventListener("click", async () => {
        cacheBtn.disabled = true;
        cacheBtn.textContent = "सेव हो रहा है...";
        const res = await precacheAllDiagrams((done, total) => {
          const txtEl = document.getElementById("offlineMediaStatusText");
          const pctEl = document.getElementById("offlineMediaPct");
          const barEl = document.getElementById("offlineMediaBar");
          const pct = total ? Math.round((done / total) * 100) : 100;
          if (txtEl) txtEl.textContent = `डाउनलोड हो रहा है: ${done} / ${total}`;
          if (pctEl) pctEl.textContent = `${pct}%`;
          if (barEl) barEl.style.width = `${pct}%`;
        });
        await refreshOfflineMediaUI();
        const msgEl = document.getElementById("appCacheStatusMsg");
        if (msgEl && res && res.failed > 0) {
          msgEl.textContent = `⚠️ ${res.failed} डायग्राम अभी डाउनलोड नहीं हो सके (इंटरनेट कनेक्शन जाँचें)।`;
        }
      });
    }

    document.getElementById("clearDiagramsCacheBtn")?.addEventListener("click", async () => {
      const msgEl = document.getElementById("appCacheStatusMsg");
      if ("caches" in window) {
        await caches.delete(MEDIA_CACHE_NAME);
        await refreshOfflineMediaUI();
        if (msgEl) msgEl.textContent = "🗑️ डायग्राम कैश साफ़ हो गया — आप फिर से Offline सेव कर सकते हैं।";
      } else if (msgEl) {
        msgEl.textContent = "इस मोड में कैश उपलब्ध नहीं है।";
      }
    });

    document.getElementById("checkAppUpdateBtn")?.addEventListener("click", async () => {
      const msgEl = document.getElementById("appCacheStatusMsg");
      if (location.protocol !== "http:" && location.protocol !== "https:") {
        if (msgEl) msgEl.textContent = "Live site (HTTPS) पर App Update चेक उपलब्ध होता है।";
        return;
      }
      if (typeof navigator !== "undefined" && navigator.onLine === false) {
        if (msgEl) msgEl.textContent = "अपडेट जाँचने के लिए इंटरनेट कनेक्शन आवश्यक है (अभी Offline हैं)।";
        return;
      }
      try {
        let waitingSw = null;
        if ("serviceWorker" in navigator) {
          const reg = await navigator.serviceWorker.getRegistration();
          if (reg) {
            await reg.update();
            waitingSw = reg.waiting;
            if (!waitingSw && reg.installing) {
              waitingSw = await new Promise((resolve) => {
                const inst = reg.installing;
                const timer = setTimeout(() => resolve(reg.waiting || null), 5000);
                inst.addEventListener("statechange", () => {
                  if (inst.state === "installed") {
                    clearTimeout(timer);
                    resolve(reg.waiting || inst);
                  } else if (inst.state === "redundant") {
                    clearTimeout(timer);
                    resolve(null);
                  }
                });
              });
            }
          }
        }
        if (waitingSw) {
          const swVer = await querySwWorkerVersion(waitingSw);
          if (swVer && swVer === APP_VERSION) {
            waitingSw.postMessage({ type: "SKIP_WAITING" });
            if (msgEl) msgEl.textContent = `✅ आपका ऐप पहले से नवीनतम वर्ज़न (${APP_VERSION}) पर है।`;
            return;
          }
          if (msgEl) msgEl.textContent = "🔄 नया वर्ज़न तैयार है — पेज रीलोड हो रहा है...";
          activateWaitingSwAndReload(waitingSw);
        } else {
          if (msgEl) msgEl.textContent = `✅ आपका ऐप पहले से नवीनतम वर्ज़न (${APP_VERSION}) पर है।`;
        }
      } catch {
        if (msgEl) msgEl.textContent = "अपडेट जाँचने में त्रुटि आई।";
      }
    });

    document.getElementById("settingsInstallPwaBtn")?.addEventListener("click", () => {
      document.getElementById("installPwaBtn")?.click();
    });
  }

  // ==================== SEARCH, PWA & UTILITIES ====================
  function setupSearch() {
    const box = document.getElementById("topbarSearchBox");
    const input = document.getElementById("globalSearchInput");
    const drop = document.getElementById("searchResultsDropdown");
    const openMobBtn = document.getElementById("mobileSearchBtn");
    const closeMobBtn = document.getElementById("closeMobileSearchBtn");
    if (!input || !drop) return;

    function closeMobileSearch(popHistory) {
      if (box) box.classList.remove("mobile-open");
      drop.classList.add("hidden");
      if (popHistory && history.state && history.state.overlay === "search") {
        popOverlayHistoryEntry();
      }
    }

    if (openMobBtn && box) {
      openMobBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        closeKebabMenu();
        const sidebar = document.getElementById("sidebar");
        if (sidebar && sidebar.classList.contains("open")) {
          closeMobileSidebar(false);
        }
        const isOpen = box.classList.toggle("mobile-open");
        if (isOpen) {
          pushNavHistory({ view: state.view, chapterId: state.currentChapterId, quizActive: Boolean(state.quiz), overlay: "search" });
          setTimeout(() => input.focus(), 40);
          if (input.value.trim()) drop.classList.remove("hidden");
        } else {
          closeMobileSearch(true);
        }
      });
    }

    if (closeMobBtn) {
      closeMobBtn.addEventListener("click", () => {
        input.value = "";
        closeMobileSearch(true);
      });
    }

    let activeIdx = -1;
    let currentResults = [];

    function runSearchAction(m) {
      if (!m) return;
      const rawQ = input.value.trim();
      input.value = "";
      if (box) box.classList.remove("mobile-open");
      drop.classList.add("hidden");
      activeIdx = -1;
      if (m.kind === "tool") {
        activeToolsLabCategory = "all";
        activeToolsLabSelected = m.toolId;
        switchView("tools");
      } else if (m.kind === "note") {
        openChapter(m.id, m.subId || null);
      } else if (m.kind === "formula") {
        cheatsheetSearchQuery = m.query || rawQ;
        switchView("cheatsheet");
      } else if (m.kind === "flashcard") {
        const fcObj = getAllFlashcardsMerged().find((f) => String(f.id) === String(m.fcId));
        if (fcObj) {
          const fcYr = getFlashcardYear(fcObj);
          if ((fcYr === 2 && state.yearFilter === "y1") || (fcYr === 1 && state.yearFilter === "y2")) {
            setYearFilterAndRefresh("mix");
          }
          state.flashcardTag = "ALL";
          state.flashcardFilterMode = "all";
          state.flashcardBrowseMode = false;
          const { list } = getActiveFlashcardsDeck();
          const idx = list.findIndex((f) => String(f.id) === String(m.fcId));
          state.flashcardIdx = idx >= 0 ? idx : 0;
          state.flashcardFlipped = false;
        }
        switchView("flashcards");
      } else if (m.kind === "qbank" || m.kind === "pyqbank") {
        const fs = m.kind === "pyqbank" ? state.pyqFilter : state.qbankFilter;
        fs.subject = "ALL";
        fs.topic = "ALL";
        fs.year = "ALL";
        fs.diagramOnly = false;
        fs.search = rawQ;
        fs.page = 1;
        switchView(m.kind);
      }
    }

    function syncActiveSearchItem() {
      drop.querySelectorAll(".search-item[data-search-idx]").forEach((el) => {
        const idx = Number(el.getAttribute("data-search-idx"));
        const isActive = idx === activeIdx;
        el.classList.toggle("active-kbd", isActive);
        if (isActive && typeof el.scrollIntoView === "function") {
          try { el.scrollIntoView({ block: "nearest" }); } catch {}
        }
      });
    }

    input.addEventListener("input", () => {
      const raw = input.value.trim();
      const q = raw.toLowerCase();
      activeIdx = -1;
      if (!q) {
        currentResults = [];
        drop.classList.add("hidden");
        return;
      }
      const noteMatches = [];
      const chYearMap = {};
      (window.ITI_SYLLABUS.subjects || []).forEach((s) => {
        s.chapters.forEach((c) => { chYearMap[c.id] = s.year || 1; });
      });
      Object.values(window.ITI_NOTES).forEach((note) => {
        const yr = chYearMap[note.id] || 1;
        const yrBadge = yr === 2 ? "Year 2" : "Year 1";
        const isPreferred = (state.yearFilter === "y1" && yr === 1) || (state.yearFilter === "y2" && yr === 2) || state.yearFilter === "mix";
        const hay = `${note.title} ${note.summary} ${note.sections.map((s) => s.heading + " " + s.html.replace(/<[^>]+>/g, " ")).join(" ")}`.toLowerCase();
        if (hay.includes(q)) {
          noteMatches.push({ kind: "note", badge: "नोट्स", id: note.id, subId: "", title: note.title, sub: `[${yrBadge}] ${note.subject} • Summary`, pref: isPreferred ? 0 : 1 });
        }
        if (!state.fastTrackMode && Array.isArray(note.subSections)) {
          note.subSections.forEach((sec) => {
            const subHay = `${sec.title} ${sec.summary || ""} ${(sec.sections || []).map((x) => x.heading + " " + x.html.replace(/<[^>]+>/g, " ")).join(" ")}`.toLowerCase();
            if (subHay.includes(q)) {
              noteMatches.push({ kind: "note", badge: "टॉपिक", id: note.id, subId: sec.id, title: sec.title, sub: `[${yrBadge}] ${note.subject} • ${note.title}`, pref: isPreferred ? 0 : 1 });
            }
          });
        }
      });
      noteMatches.sort((a, b) => a.pref - b.pref);

      const formulaMatches = [];
      (window.ITI_CHEATSHEET || []).forEach((sec) => {
        sec.items.forEach(([k, v]) => {
          if (`${k} ${v}`.toLowerCase().includes(q) && formulaMatches.length < 3) {
            formulaMatches.push({ kind: "formula", badge: "फ़ॉर्मूला", title: `${k}: ${v}`, sub: sec.title, query: k });
          }
        });
      });

      const fcMatches = [];
      getAllFlashcardsMerged().forEach((fc) => {
        if (`${fc.q} ${fc.a} ${fc.tag}`.toLowerCase().includes(q) && fcMatches.length < 3) {
          fcMatches.push({ kind: "flashcard", badge: fc.custom ? "My Card" : "फ्लैशकार्ड", fcId: fc.id, title: fc.q, sub: `${fc.tag} • ${fc.a.slice(0, 60)}${fc.a.length > 60 ? "…" : ""}` });
        }
      });

      const qbHits = filterByYearMode([...getQuestionBank(), ...getCustomQuestions()], getQuestionYear).filter((item) => `${item.q} ${item.topic} ${item.options.join(" ")}`.toLowerCase().includes(q));
      const pyqHits = filterByYearMode(getPyqBank(), getQuestionYear).filter((item) => `${item.q} ${item.topic} ${item.options.join(" ")}`.toLowerCase().includes(q));
      const bankMatches = [];
      if (qbHits.length) {
        bankMatches.push({ kind: "qbank", badge: "प्रश्न बैंक", title: `Official Question Bank में "${raw}" खोजें`, sub: `${qbHits.length} मिलते-जुलते प्रश्न उपलब्ध` });
      }
      if (pyqHits.length) {
        bankMatches.push({ kind: "pyqbank", badge: "PYQ", title: `CBT PYQ Bank में "${raw}" खोजें`, sub: `${pyqHits.length} मिलते-जुलते PYQ प्रश्न` });
      }

      const toolMatches = TOOL_CATALOG.filter((t) => `${t.title} ${t.desc} ${t.badge}`.toLowerCase().includes(q))
        .slice(0, 3)
        .map((t) => ({ kind: "tool", badge: "टूल लैब", toolId: t.id, title: t.title, sub: `${t.badge} • Interactive Simulator / Calculator` }));

      currentResults = [...toolMatches, ...noteMatches.slice(0, 6), ...formulaMatches, ...fcMatches, ...bankMatches].slice(0, 12);

      if (!currentResults.length) {
        drop.innerHTML = `<div class="search-item"><div class="search-item-title">कोई परिणाम नहीं मिला</div></div>`;
      } else {
        drop.innerHTML = currentResults
          .map(
            (m, idx) => `
          <div class="search-item" data-search-idx="${idx}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
              <div class="search-item-title">${escapeHtml(m.title)}</div>
              <span class="badge badge-blue" style="flex-shrink:0;">${escapeHtml(m.badge)}</span>
            </div>
            <div class="search-item-meta">${escapeHtml(m.sub)}</div>
          </div>
        `
          )
          .join("");
        drop.querySelectorAll("[data-search-idx]").forEach((el) => {
          el.addEventListener("click", () => {
            const idx = Number(el.getAttribute("data-search-idx"));
            runSearchAction(currentResults[idx]);
          });
        });
      }
      drop.classList.remove("hidden");
    });

    input.addEventListener("keydown", (e) => {
      if (drop.classList.contains("hidden") || !currentResults.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        activeIdx = (activeIdx + 1) % currentResults.length;
        syncActiveSearchItem();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        activeIdx = (activeIdx - 1 + currentResults.length) % currentResults.length;
        syncActiveSearchItem();
      } else if (e.key === "Enter" && activeIdx >= 0 && currentResults[activeIdx]) {
        e.preventDefault();
        runSearchAction(currentResults[activeIdx]);
      }
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".topbar-search") && !e.target.closest("#mobileSearchBtn")) {
        if (box && box.classList.contains("mobile-open")) {
          closeMobileSearch(true);
        } else {
          drop.classList.add("hidden");
        }
      }
    });
  }

  function setupBackToTop() {
    let btn = document.getElementById("backToTopBtn");
    if (!btn) {
      btn = document.createElement("button");
      btn.id = "backToTopBtn";
      btn.type = "button";
      btn.className = "back-to-top-btn hidden";
      btn.setAttribute("aria-label", "ऊपर जाएं");
      btn.title = "पेज के ऊपर जाएँ";
      btn.innerHTML = "↑";
      document.body.appendChild(btn);
    }
    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    const onScroll = () => {
      btn.classList.toggle("hidden", window.scrollY < 380);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  const MEDIA_CACHE_NAME = `iti-fitter-media-${window.ITI_MEDIA_VERSION || "v1"}`;

  function getAllDiagramUrls() {
    const set = new Set();
    [...getQuestionBank(), ...getPyqBank()].forEach((q) => {
      if (q.img) set.add("./" + q.img.replace(/^\.\//, ""));
      if (Array.isArray(q.optionImgs)) {
        q.optionImgs.forEach((p) => {
          if (p) set.add("./" + p.replace(/^\.\//, ""));
        });
      }
    });
    return Array.from(set);
  }

  async function getOfflineMediaStatus() {
    const urls = getAllDiagramUrls();
    if (!("caches" in window) || (location.protocol !== "http:" && location.protocol !== "https:")) {
      return { supported: false, cached: 0, total: urls.length };
    }
    try {
      const cache = await caches.open(MEDIA_CACHE_NAME);
      let cached = 0;
      for (const u of urls) {
        if (await cache.match(u, { ignoreSearch: true })) cached++;
      }
      return { supported: true, cached, total: urls.length };
    } catch {
      return { supported: false, cached: 0, total: urls.length };
    }
  }

  async function precacheAllDiagrams(onProgress) {
    const urls = getAllDiagramUrls();
    if (!("caches" in window) || (location.protocol !== "http:" && location.protocol !== "https:")) {
      return { cached: 0, total: urls.length, failed: 0 };
    }
    try {
      const cache = await caches.open(MEDIA_CACHE_NAME);
      const missing = [];
      let done = 0;
      let failed = 0;
      for (const u of urls) {
        if (await cache.match(u, { ignoreSearch: true })) done++;
        else missing.push(u);
      }
      if (onProgress) onProgress(done, urls.length);

      const BATCH = 8;
      for (let i = 0; i < missing.length; i += BATCH) {
        const slice = missing.slice(i, i + BATCH);
        const results = await Promise.allSettled(
          slice.map(async (u) => {
            const res = await fetch(u, { cache: "no-cache" });
            if (res && res.status === 200) {
              await cache.put(u, res);
              return true;
            }
            return false;
          })
        );
        results.forEach((r) => {
          if (r.status === "fulfilled" && r.value) done++;
          else failed++;
        });
        if (onProgress) onProgress(done, urls.length);
      }
      return { cached: done, total: urls.length, failed };
    } catch (err) {
      console.warn("Diagram precache skipped:", err);
      return { cached: 0, total: urls.length, failed: urls.length };
    }
  }

  let swReloadPending = false;

  function querySwWorkerVersion(worker) {
    return new Promise((resolve) => {
      if (!worker || typeof MessageChannel === "undefined") {
        resolve(null);
        return;
      }
      let settled = false;
      const timer = setTimeout(() => {
        if (!settled) {
          settled = true;
          resolve(null);
        }
      }, 350);
      try {
        const ch = new MessageChannel();
        ch.port1.onmessage = (ev) => {
          if (!settled) {
            settled = true;
            clearTimeout(timer);
            resolve((ev.data && ev.data.version) || null);
          }
        };
        worker.postMessage({ type: "GET_VERSION" }, [ch.port2]);
      } catch {
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          resolve(null);
        }
      }
    });
  }

  function activateWaitingSwAndReload(waitingWorker) {
    swReloadPending = true;
    if (waitingWorker) {
      try { waitingWorker.postMessage({ type: "SKIP_WAITING" }); } catch {}
    } else {
      location.reload();
      return;
    }
    setTimeout(() => {
      if (swReloadPending) location.reload();
    }, 1500);
  }

  function showSwUpdateBanner(waitingWorker) {
    if (document.getElementById("appUpdateBanner")) return;
    const el = document.createElement("div");
    el.id = "appUpdateBanner";
    el.className = "sw-update-banner";
    el.setAttribute("role", "status");
    el.innerHTML = `
      <span>✨ नया ऐप अपडेट उपलब्ध है!</span>
      <div style="display:flex;gap:6px;align-items:center;">
        <button type="button" class="btn btn-primary btn-sm" id="swReloadNowBtn">Refresh करें</button>
        <button type="button" class="btn btn-sm" id="swDismissBtn" aria-label="बंद करें">✕</button>
      </div>
    `;
    document.body.appendChild(el);
    document.getElementById("swReloadNowBtn")?.addEventListener("click", () => {
      activateWaitingSwAndReload(waitingWorker);
    });
    document.getElementById("swDismissBtn")?.addEventListener("click", () => el.remove());
  }

  async function handleWaitingServiceWorker(worker) {
    if (!worker || !navigator.serviceWorker.controller) return;
    const swVer = await querySwWorkerVersion(worker);
    if (swVer && swVer === APP_VERSION) {
      // Page already loaded the matching version (e.g. first load or transition from network-first SW):
      // activate quietly without showing a false "update available" banner after update!
      try { worker.postMessage({ type: "SKIP_WAITING" }); } catch {}
      return;
    }
    showSwUpdateBanner(worker);
  }

  function setupPWA() {
    if ("serviceWorker" in navigator && (location.protocol === "http:" || location.protocol === "https:")) {
      navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (swReloadPending) {
          swReloadPending = false;
          location.reload();
        }
      });

      navigator.serviceWorker
        .register("./sw.js", { updateViaCache: "none" })
        .then((reg) => {
          if (!reg) return;
          if (reg.waiting && navigator.serviceWorker.controller) {
            handleWaitingServiceWorker(reg.waiting);
          }
          reg.addEventListener("updatefound", () => {
            const nw = reg.installing;
            if (!nw) return;
            nw.addEventListener("statechange", () => {
              if (nw.state === "installed" && navigator.serviceWorker.controller) {
                handleWaitingServiceWorker(reg.waiting || nw);
              }
            });
          });
        })
        .catch((err) => {
          console.warn("ServiceWorker registration skipped:", err);
        });
    }

    const installBtn = document.getElementById("installPwaBtn");
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      if (installBtn) installBtn.classList.remove("hidden");
    });

    window.addEventListener("appinstalled", () => {
      if (installBtn) installBtn.classList.add("hidden");
      document.getElementById("settingsInstallPwaBtn")?.classList.add("hidden");
      precacheAllDiagrams();
      if ("serviceWorker" in navigator && navigator.serviceWorker.controller) {
        navigator.serviceWorker.controller.postMessage({ type: "PRECACHE_MEDIA" });
      }
    });

    if (installBtn) {
      installBtn.addEventListener("click", async () => {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        const choice = await deferredInstallPrompt.userChoice;
        deferredInstallPrompt = null;
        installBtn.classList.add("hidden");
        if (choice && choice.outcome === "accepted") {
          precacheAllDiagrams();
        }
      });
    }
  }

  async function copyTextSafe(txt) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(txt);
        return true;
      }
    } catch {}
    try {
      const ta = document.createElement("textarea");
      ta.value = txt;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }

  function copyProgressSummary(targetMsgId) {
    const all = getVisibleChaptersFlat();
    const done = all.filter((c) => ["practised", "mastered"].includes(state.progress.chapters[c.id])).map((c) => c.title);
    const learning = all.filter((c) => state.progress.chapters[c.id] === "learning").map((c) => c.title);
    const pending = all.filter((c) => !["practised", "mastered", "learning"].includes(state.progress.chapters[c.id])).map((c) => c.title);
    const nextRec = getNextTopicRecommendation();

    const txt = [
      `=== ITI Fitter Study Progress Summary (${getYearModeLabel()}) ===`,
      `Date: ${new Date().toLocaleDateString("en-IN")}`,
      `Completed/Practised (${done.length}/${all.length}): ${done.join(", ") || "None"}`,
      `Currently Learning (${learning.length}): ${learning.join(", ") || "None"}`,
      `Pending (${pending.length}): ${pending.slice(0, 6).join(", ")}${pending.length > 6 ? "..." : ""}`,
      `Last CBT Score: ${state.progress.lastScore ? state.progress.lastScore.label + " (" + state.progress.lastScore.pct + "%)" : "Not attempted"}`,
      `Next Topic Ready: ${nextRec ? (nextRec.subTitle || nextRec.title) : "All Completed"}`
    ].join("\n");

    const resolvedId = typeof targetMsgId === "string" && targetMsgId ? targetMsgId : "summaryStatusMsg";
    const msgEl = document.getElementById(resolvedId);
    copyTextSafe(txt).then((ok) => {
      if (msgEl) {
        msgEl.style.color = ok ? "var(--success)" : "var(--text-muted)";
        msgEl.textContent = ok ? "✅ Progress Summary क्लिपबोर्ड पर कॉपी हो गया!" : txt;
      }
      if (ok) showToast("Progress Summary कॉपी हो गया!");
    });
  }

  function exportProgressJson() {
    getSyncedStudyStats();
    saveProgress();
    const payload = {
      ...state.progress,
      _backupVersion: 2,
      _appVersion: APP_VERSION,
      _exportedAt: new Date().toISOString(),
      settings: {
        theme: getThemePref(),
        yearFilter: state.yearFilter,
        prefs: loadPrefs(),
        shortcuts: loadShortcuts(),
        reminder: loadReminders()
      }
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    const blobUrl = URL.createObjectURL(blob);
    a.href = blobUrl;
    const dtStr = getLocalDateStr();
    a.download = `iti_fitter_backup_${dtStr}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
    try {
      localStorage.setItem(LAST_BACKUP_KEY, payload._exportedAt);
    } catch {}
  }

  function setMenuToggleUI(isOpen) {
    const btn = document.getElementById("menuToggleBtn");
    if (!btn) return;
    btn.innerHTML = isOpen ? IC.close : IC.menu;
    btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    btn.setAttribute("title", isOpen ? "मेनू बंद करें" : "मेनू खोलें");
  }

  function syncOverlayLock() {
    const modalOpen = !document.getElementById("photoModal").classList.contains("hidden");
    const sidebarOpen = document.getElementById("sidebar").classList.contains("open");
    document.body.classList.toggle("overlay-open", modalOpen || sidebarOpen);
  }

  function openMobileSidebar() {
    closeKebabMenu();
    const searchBox = document.getElementById("topbarSearchBox");
    if (searchBox && searchBox.classList.contains("mobile-open")) {
      searchBox.classList.remove("mobile-open");
      document.getElementById("searchResultsDropdown")?.classList.add("hidden");
    }
    document.getElementById("sidebar").classList.add("open");
    document.getElementById("sidebarBackdrop").classList.remove("hidden");
    setMenuToggleUI(true);
    syncOverlayLock();
    pushNavHistory({ view: state.view, chapterId: state.currentChapterId, quizActive: Boolean(state.quiz), overlay: "sidebar" });
  }

  function closeMobileSidebar(popHistory) {
    closeKebabMenu();
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebarBackdrop").classList.add("hidden");
    setMenuToggleUI(false);
    syncOverlayLock();
    if (popHistory && history.state && history.state.overlay === "sidebar") {
      popOverlayHistoryEntry();
    }
  }

  function toggleMobileSidebar() {
    const sidebar = document.getElementById("sidebar");
    if (sidebar && sidebar.classList.contains("open")) {
      closeMobileSidebar(true);
    } else {
      openMobileSidebar();
    }
  }

  function closePhotoModal(popHistory) {
    const nextReturn = pendingModalCloseReturn;
    pendingModalCloseReturn = null;
    if (typeof nextReturn === "function") {
      nextReturn();
      return;
    }
    document.getElementById("photoModal").classList.add("hidden");
    syncOverlayLock();
    if (lastModalTrigger && typeof lastModalTrigger.focus === "function") {
      try { lastModalTrigger.focus(); } catch {}
    }
    lastModalTrigger = null;
    if (popHistory && history.state && history.state.overlay === "modal") {
      popOverlayHistoryEntry();
    }
  }

  function setupBackHandler() {
    window.addEventListener("popstate", (e) => {
      if (suppressNextPopstate) {
        suppressNextPopstate = false;
        isRestoringHistory = false;
        return;
      }
      if (isRestoringHistory) return;

      const modal = document.getElementById("photoModal");
      const searchBox = document.getElementById("topbarSearchBox");
      const sidebar = document.getElementById("sidebar");

      // Priority 1: Close any open UI overlay without changing main screen
      if (modal && !modal.classList.contains("hidden")) {
        closePhotoModal(false);
        return;
      }
      if (searchBox && searchBox.classList.contains("mobile-open")) {
        searchBox.classList.remove("mobile-open");
        const drop = document.getElementById("searchResultsDropdown");
        if (drop) drop.classList.add("hidden");
        return;
      }
      if (sidebar && sidebar.classList.contains("open")) {
        closeMobileSidebar(false);
        return;
      }

      const target = (e && e.state) || { view: "dashboard", chapterId: null, quizActive: false };

      // Priority 2: Protect active unsubmitted quiz from accidental Back press
      if (state.quiz && !state.quiz.submitted && !target.quizActive) {
        const hasAnswers = state.quiz.answers.some((a) => a !== null);
        if (hasAnswers && !window.confirm("क्विज़ अभी चल रहा है — क्या आप इसे छोड़कर वापस जाना चाहते हैं?")) {
          pushNavHistory({ view: "quiz", chapterId: null, quizActive: true, overlay: null });
          return;
        }
        if (state.quiz.timerId) clearInterval(state.quiz.timerId);
        state.quiz = null;
      }

      // Priority 3: Restore target view / chapter
      isRestoringHistory = true;
      try {
        if (state.quiz && !target.quizActive) {
          if (state.quiz.timerId) clearInterval(state.quiz.timerId);
          state.quiz = null;
        }
        if (target.view === "notes" && target.chapterId) {
          openChapter(target.chapterId, target.subSectionId || null);
        } else if (target.view === "quiz" && target.quizActive && state.quiz) {
          state.view = "quiz";
          setActiveNavTabs();
          renderSubjectTree();
          startQuizTimerInterval();
          renderActiveQuiz(document.getElementById("mainContent"));
        } else {
          switchView(target.view || "dashboard");
        }
      } finally {
        isRestoringHistory = false;
      }
    });
  }

  // ==================== BOOTSTRAP ====================
  function init() {
    const prefs = loadPrefs();
    applyPrefsToDOM(prefs);
    applyQuizDefaultsToBuilder(prefs);
    if (prefs.defaultStudyMode === "exam" || (prefs.defaultStudyMode === "remember" && prefs.lastExamMode)) {
      state.fastTrackMode = true;
      document.body.classList.add("fast-track");
    }

    initTheme();
    setupPWA();
    renderMobileBottomNav();
    startReminderScheduler();
    updateSidebarProgress();
    renderSubjectTree();
    setupSearch();
    setupBackToTop();
    setupBackHandler();
    maybeAwardZeroThresholdStreak();
    syncTopbarStreakUI();

    document.getElementById("topbarStreakBtn")?.addEventListener("click", (e) => {
      e.stopPropagation();
      const pop = document.getElementById("topbarStreakPopover");
      const btn = document.getElementById("topbarStreakBtn");
      if (!pop || !btn) return;
      const willOpen = pop.classList.contains("hidden");
      closeKebabMenu();
      if (willOpen) {
        renderTopbarStreakPopover();
        pop.classList.remove("hidden");
        btn.setAttribute("aria-expanded", "true");
        setTimeout(() => document.getElementById("streakPopSettingsBtn")?.focus(), 0);
      } else {
        closeTopbarStreakPopover();
      }
    });
    const settingsBtn = document.getElementById("settingsTopBtn");
    if (settingsBtn) {
      settingsBtn.addEventListener("click", () => {
        if (state.view === "settings") leaveSettings();
        else switchView("settings");
      });
    }
    const homeBtn = document.getElementById("goHomeBtn");
    homeBtn.addEventListener("click", () => switchView("dashboard"));
    homeBtn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        switchView("dashboard");
      }
    });

    const fastBtn = document.getElementById("fastTrackToggleBtn");
    fastBtn.classList.toggle("active", state.fastTrackMode);
    fastBtn.setAttribute("aria-pressed", state.fastTrackMode ? "true" : "false");
    fastBtn.addEventListener("click", () => {
      closeKebabMenu();
      state.fastTrackMode = !state.fastTrackMode;
      const curPrefs = loadPrefs();
      curPrefs.lastExamMode = state.fastTrackMode;
      savePrefs(curPrefs);
      document.body.classList.toggle("fast-track", state.fastTrackMode);
      fastBtn.classList.toggle("active", state.fastTrackMode);
      fastBtn.setAttribute("aria-pressed", state.fastTrackMode ? "true" : "false");
      if (state.fastTrackMode && state.currentSubSectionId) {
        state.currentSubSectionId = null;
        state.progress.lastSubSectionId = null;
        saveProgress();
      }
      renderSubjectTree();
      if (state.view === "notes" && state.currentChapterId) {
        renderChapter(document.getElementById("mainContent"), state.currentChapterId, state.currentSubSectionId);
      }
      showToast(state.fastTrackMode ? "Exam Mode ON: सिर्फ Summary और High-Yield पॉइंट्स दिखेंगे।" : "Normal Mode ON: विस्तृत Topics/Subsections उपलब्ध हैं।");
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest("#topbarStreakWrap")) {
        closeTopbarStreakPopover();
      }
      if (!e.target.closest("#sidebarKebabMenu") && !e.target.closest(".kebab-btn")) {
        closeKebabMenu();
      }
      if (state.builder.chapterPickerOpen && !e.target.closest("#bldChapterPicker")) {
        state.builder.chapterPickerOpen = false;
        const dd = document.getElementById("bldChapterDropdown");
        const trig = document.getElementById("bldChapterPickerBtn");
        if (dd) dd.classList.add("hidden");
        if (trig) trig.setAttribute("aria-expanded", "false");
        if (state.view === "quiz" && !state.quiz) renderQuizHome(document.getElementById("mainContent"));
      }
    });
    document.getElementById("sidebar")?.addEventListener("scroll", closeKebabMenu, { passive: true });

    document.addEventListener("keydown", (e) => {
      const modal = document.getElementById("photoModal");
      if (e.key === "Tab" && modal && !modal.classList.contains("hidden")) {
        const focusables = Array.from(
          modal.querySelectorAll('a[href], button:not([disabled]), textarea, input:not([type="hidden"]), select, summary, [tabindex]:not([tabindex="-1"])')
        ).filter((el) => {
          if (el.disabled || el.closest(".hidden, [hidden]") || el.getAttribute("aria-hidden") === "true") return false;
          const det = el.closest("details");
          if (det && !det.open && el.tagName !== "SUMMARY") return false;
          return true;
        });
        if (focusables.length) {
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          const curIdx = focusables.indexOf(document.activeElement);
          if (curIdx === -1) {
            e.preventDefault();
            (e.shiftKey ? last : first).focus();
          } else if (e.shiftKey && curIdx === 0) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && curIdx === focusables.length - 1) {
            e.preventDefault();
            first.focus();
          }
        }
        return;
      }
      if (e.key === "Escape") {
        const stPop = document.getElementById("topbarStreakPopover");
        if (stPop && !stPop.classList.contains("hidden")) {
          closeTopbarStreakPopover();
          document.getElementById("topbarStreakBtn")?.focus();
          return;
        }
        if (document.getElementById("sidebarKebabMenu")) {
          closeKebabMenu();
          return;
        }
        if (state.builder.chapterPickerOpen) {
          state.builder.chapterPickerOpen = false;
          const dd = document.getElementById("bldChapterDropdown");
          const trig = document.getElementById("bldChapterPickerBtn");
          if (dd) dd.classList.add("hidden");
          if (trig) trig.setAttribute("aria-expanded", "false");
          if (state.view === "quiz" && !state.quiz) renderQuizHome(document.getElementById("mainContent"));
          return;
        }
        const modal = document.getElementById("photoModal");
        if (modal && !modal.classList.contains("hidden")) {
          closePhotoModal(true);
          return;
        }
        const searchBox = document.getElementById("topbarSearchBox");
        const drop = document.getElementById("searchResultsDropdown");
        if (searchBox && searchBox.classList.contains("mobile-open")) {
          document.getElementById("closeMobileSearchBtn")?.click();
          return;
        }
        if (drop && !drop.classList.contains("hidden")) {
          drop.classList.add("hidden");
          return;
        }
        const sidebar = document.getElementById("sidebar");
        if (sidebar && sidebar.classList.contains("open")) {
          closeMobileSidebar(true);
          return;
        }
      }
      const isFormTarget = e.target instanceof Element && Boolean(e.target.closest("input, textarea, select"));
      if (state.view === "quiz" && state.quiz && !state.quiz.submitted && (!modal || modal.classList.contains("hidden")) && !e.altKey && !e.ctrlKey && !e.metaKey && !isFormTarget) {
        if (e.key === "ArrowLeft" && state.quiz.idx > 0) {
          e.preventDefault();
          state.quiz.idx--;
          renderActiveQuiz(document.getElementById("mainContent"));
        } else if (e.key === "ArrowRight" && state.quiz.idx < state.quiz.questions.length - 1) {
          e.preventDefault();
          state.quiz.idx++;
          renderActiveQuiz(document.getElementById("mainContent"));
        } else if (["1", "2", "3", "4"].includes(e.key)) {
          const optIdx = Number(e.key) - 1;
          const optEl = document.querySelector(`[data-opt="${optIdx}"]`);
          if (optEl) {
            e.preventDefault();
            optEl.click();
          }
        }
        return;
      }
      if (state.view === "flashcards" && (!modal || modal.classList.contains("hidden")) && !e.altKey && !e.ctrlKey && !e.metaKey && !isFormTarget) {
        if (state.flashcardBrowseMode) {
          if (e.key === "Escape") {
            e.preventDefault();
            state.flashcardBrowseMode = false;
            renderFlashcards(document.getElementById("mainContent"));
          }
          return;
        }
        const { list } = getActiveFlashcardsDeck();
        if (!list.length) return;
        const mainEl = document.getElementById("mainContent");
        const activeCard = list[state.flashcardIdx] || list[0];
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          navigateFlashcard("prev", mainEl);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          navigateFlashcard("next", mainEl);
        } else if ((e.key === " " || e.key === "ArrowUp" || e.key === "ArrowDown") && !(e.target instanceof Element && e.target.closest('button, [role="button"]'))) {
          e.preventDefault();
          flipFlashcardDOM();
        } else if (e.key === "1" && activeCard) {
          e.preventDefault();
          rateCurrentFlashcard(activeCard.id, "review", mainEl);
        } else if (e.key === "2" && activeCard) {
          e.preventDefault();
          rateCurrentFlashcard(activeCard.id, "known", mainEl);
        } else if ((e.key === "s" || e.key === "S") && activeCard) {
          e.preventDefault();
          toggleFlashcardStar(activeCard.id, mainEl);
        }
      }
    });

    document.querySelectorAll(".nav-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchView(btn.getAttribute("data-view"));
        closeMobileSidebar(false);
      });
    });

    const yearSwitch = document.getElementById("yearFilterSwitch");
    if (yearSwitch) {
      syncYearFilterPills();
      syncHeaderBrandSub();
      yearSwitch.querySelectorAll(".year-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
          setYearFilterAndRefresh(btn.getAttribute("data-year"));
        });
      });
    }

    document.getElementById("menuToggleBtn").addEventListener("click", toggleMobileSidebar);
    document.getElementById("sidebarBackdrop").addEventListener("click", () => closeMobileSidebar(true));

    document.getElementById("closePhotoModalBtn").addEventListener("click", () => closePhotoModal(true));
    document.getElementById("photoModal").addEventListener("click", (e) => {
      if (e.target.id === "photoModal") closePhotoModal(true);
    });

    replaceNavHistory({ view: "dashboard", chapterId: null, quizActive: false, overlay: null });

    // Handle PWA App Icon Shortcuts (?view=..., ?preset=..., or shared ?ch=...&sub=...)
    const params = new URLSearchParams(window.location.search);
    const initialView = params.get("view");
    const initialPreset = params.get("preset");
    const initialCh = params.get("ch");
    const initialSub = params.get("sub");
    const initialFc = params.get("fc");
    const initialTool = params.get("tool");
    const validViews = new Set(["dashboard", "qbank", "pyqbank", "quiz", "flashcards", "cheatsheet", "tools", "syllabus", "settings", "notes-current"]);

    if (initialPreset === "FULL_MOCK") {
      startPresetQuiz("FULL_MOCK");
    } else if (initialCh && window.ITI_NOTES[initialCh]) {
      const isY2Ch = /^(tt2|es2|wcs2|ed2|pr2)_/.test(initialCh);
      if ((isY2Ch && state.yearFilter === "y1") || (!isY2Ch && state.yearFilter === "y2")) {
        state.yearFilter = "mix";
        saveYearFilter("mix");
        syncYearFilterPills();
        syncHeaderBrandSub();
        renderSubjectTree();
        updateSidebarProgress();
      }
      openChapter(initialCh, initialSub || null);
    } else if (initialView === "tools") {
      if (initialTool && TOOL_CATALOG.some((t) => t.id === initialTool)) {
        activeToolsLabSelected = initialTool;
      }
      switchView("tools");
    } else if (initialFc) {
      const fcObj = getAllFlashcardsMerged().find((f) => String(f.id) === String(initialFc));
      if (fcObj) {
        const fcYr = getFlashcardYear(fcObj);
        if ((fcYr === 2 && state.yearFilter === "y1") || (fcYr === 1 && state.yearFilter === "y2")) {
          state.yearFilter = "mix";
          saveYearFilter("mix");
          document.querySelectorAll("#yearFilterSwitch .year-pill").forEach((b) => {
            const active = b.getAttribute("data-year") === "mix";
            b.classList.toggle("active", active);
            b.setAttribute("aria-pressed", active ? "true" : "false");
          });
          syncHeaderBrandSub();
          renderSubjectTree();
          updateSidebarProgress();
        }
        state.flashcardTag = "ALL";
        state.flashcardFilterMode = "all";
        state.flashcardBrowseMode = false;
        const { list } = getActiveFlashcardsDeck();
        const foundIdx = list.findIndex((f) => String(f.id) === String(initialFc));
        state.flashcardIdx = foundIdx >= 0 ? foundIdx : 0;
      }
      switchView("flashcards");
    } else if (initialView && validViews.has(initialView)) {
      switchView(initialView);
    } else {
      isRestoringHistory = true;
      switchView("dashboard");
      isRestoringHistory = false;
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
