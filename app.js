(function () {
  "use strict";

  const STORAGE_KEY = "iti_fitter_progress_v2";
  const THEME_KEY = "iti_fitter_theme_v1";
  const SHORTCUTS_KEY = "iti_fitter_shortcuts_v1";
  const REMINDER_KEY = "iti_fitter_reminder_v1";

  const SHORTCUT_CATALOG = [
    { view: "dashboard", shortLabel: "होम", label: "डैशबोर्ड (Home)", icon: () => IC.home },
    { view: "notes-current", shortLabel: "नोट्स", label: "अध्याय नोट्स (Notes)", icon: () => IC.book },
    { view: "qbank", shortLabel: "बैंक", label: "Official प्रश्न बैंक", icon: () => IC.library },
    { view: "pyqbank", shortLabel: "PYQ", label: "CBT PYQ प्रैक्टिस बैंक", icon: () => IC.noteDoc },
    { view: "quiz", shortLabel: "क्विज़", label: "CBT क्विज़ / Mock Test", icon: () => IC.quiz },
    { view: "flashcards", shortLabel: "रिवाइज़", label: "फ्लैशकार्ड (Flashcards)", icon: () => IC.cards },
    { view: "cheatsheet", shortLabel: "फॉर्मूला", label: "फॉर्मूला शीट (Cheat Sheet)", icon: () => IC.ruler },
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

  function getDefaultReminder() {
    return {
      enabled: false,
      time: "20:00",
      days: [0, 1, 2, 3, 4, 5, 6],
      focus: "mixed",
      message: "ITI Fitter Revision Time! आज का एक टॉपिक पढ़ें और 10 CBT प्रश्न हल करें।",
      lastNotifiedDate: "",
      dismissedDate: ""
    };
  }

  function loadReminder() {
    try {
      const raw = localStorage.getItem(REMINDER_KEY);
      if (raw) {
        return { ...getDefaultReminder(), ...JSON.parse(raw) };
      }
    } catch {}
    return getDefaultReminder();
  }

  function saveReminder(rem) {
    try {
      localStorage.setItem(REMINDER_KEY, JSON.stringify(rem));
    } catch {}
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

  function getQuestionBank() {
    return [...(window.ITI_QUIZZES || []), ...(window.ITI_OFFICIAL_AITT || [])];
  }

  function getPyqBank() {
    return [...(window.ITI_PYQ_BANK || [])];
  }

  function getQuizBuilderBank(source) {
    if (source === "pyq") return getPyqBank();
    if (source === "all") return [...getQuestionBank(), ...getPyqBank()];
    return getQuestionBank();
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
    if (!q.img) return "";
    return `<div class="q-figure-wrap"><img class="q-figure-img" src="${q.img}" alt="Question diagram" decoding="async" onerror="window.handleDiagramError && window.handleDiagramError(this, '${q.img}')" onclick="window.openImageZoom && window.openImageZoom('${q.img}', 'Question Diagram')" /></div>`;
  }

  function renderOptionFigure(q, oi) {
    if (!q.optionImgs || !q.optionImgs[oi]) return "";
    return `<img class="opt-figure-img" src="${q.optionImgs[oi]}" alt="Option ${String.fromCharCode(65 + oi)}" decoding="async" />`;
  }

  let deferredInstallPrompt = null;
  let isRestoringHistory = false;
  let lastNonSettingsSnapshot = null;

  function pushNavHistory(entry) {
    if (isRestoringHistory) return;
    try {
      const cur = history.state;
      if (
        cur &&
        cur.view === entry.view &&
        cur.chapterId === entry.chapterId &&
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
    currentChapterId: "tt_1_safety",
    fastTrackMode: false,
    progress: loadProgress(),
    quiz: null,
    qbankFilter: {
      subject: "ALL",
      topic: "ALL",
      year: "ALL",
      search: "",
      page: 1,
      revealed: {},
      hintsOpen: {}
    },
    pyqFilter: {
      subject: "ALL",
      topic: "ALL",
      year: "ALL",
      search: "",
      page: 1,
      revealed: {},
      hintsOpen: {}
    },
    builder: {
      source: "official", // official | pyq | all
      subjects: ["TT", "ES", "WCS", "ED"],
      topic: "ALL",
      totalQ: 20,
      distMode: "auto", // auto | pct | count
      pct: { TT: 50, ES: 30, WCS: 10, ED: 10 },
      counts: { TT: 10, ES: 6, WCS: 2, ED: 2 },
      timerOn: true,
      timerMin: 25,
      marksCorrect: 2,
      negMarks: 0,
      hintsEnabled: true,
      instantFeedback: false
    },
    flashcardIdx: 0,
    flashcardFlipped: false,
    flashcardTag: "ALL",
    flashcardList: [...window.ITI_FLASHCARDS]
  };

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
      chapters: map,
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
        chapters: { ...def.chapters, ...(parsed.chapters || {}) },
        lastScore: parsed.lastScore || null,
        quizHistory: Array.isArray(parsed.quizHistory) ? parsed.quizHistory : [],
        checklistChecks: parsed.checklistChecks || {}
      };
    } catch {
      return getDefaultProgress();
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch (e) {
      console.warn("Could not save progress:", e);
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

  function getNextTopicRecommendation() {
    const all = getAllChaptersFlat();
    if (!state.progress.hasStarted) return all[0];
    // Find first chapter that is still not_started or learning/needs_revision after last visited or overall
    const lastIdx = state.progress.lastChapterId
      ? all.findIndex((c) => c.id === state.progress.lastChapterId)
      : -1;
    // Prefer first uncompleted chapter from beginning or next after last finished
    const firstNotStarted = all.find((c) => (state.progress.chapters[c.id] || "not_started") === "not_started");
    if (firstNotStarted) return firstNotStarted;
    const needsRev = all.find((c) => ["learning", "needs_revision"].includes(state.progress.chapters[c.id]));
    if (needsRev) return needsRev;
    if (lastIdx >= 0 && lastIdx + 1 < all.length) return all[lastIdx + 1];
    return all[0];
  }

  // Theme (System Auto when THEME_KEY is null/empty/"system", explicit Light/Dark once user picks)
  function getSystemTheme() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function getThemePref() {
    const val = localStorage.getItem(THEME_KEY);
    if (val === "light" || val === "dark") return val;
    return "system";
  }

  function applyTheme() {
    const pref = getThemePref();
    const resolved = pref === "system" ? getSystemTheme() : pref;
    document.documentElement.setAttribute("data-theme", resolved);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", resolved === "dark" ? "#0f172a" : "#1d4ed8");
    updateThemeBtn(resolved, pref);
  }

  function setThemePref(pref) {
    if (pref === "light" || pref === "dark") {
      localStorage.setItem(THEME_KEY, pref);
    } else {
      localStorage.removeItem(THEME_KEY);
    }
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

  function toggleTheme() {
    const cur = document.documentElement.getAttribute("data-theme") || "light";
    const next = cur === "dark" ? "light" : "dark";
    setThemePref(next);
    if (state.view === "settings") renderSettings(document.getElementById("mainContent"));
  }

  function updateThemeBtn(theme, pref) {
    const btn = document.getElementById("themeToggleBtn");
    if (btn) {
      btn.innerHTML = theme === "dark" ? IC.sun : IC.moon;
      const modeLabel = pref === "system" ? `System (${theme === "dark" ? "Dark" : "Light"})` : theme === "dark" ? "Dark" : "Light";
      btn.setAttribute("title", `थीम: ${modeLabel} (बदलने के लिए क्लिक करें)`);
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

  // Sidebar & Navigation
  function renderSubjectTree() {
    const tree = document.getElementById("subjectTree");
    if (!tree) return;
    const nextRec = state.progress.hasStarted ? getNextTopicRecommendation() : null;

    tree.innerHTML = window.ITI_SYLLABUS.subjects
      .map((sub) => {
        const chaptersHtml = sub.chapters
          .map((ch) => {
            const st = state.progress.chapters[ch.id] || "not_started";
            const dot = `<span class="status-dot ${st}" title="${STATUS_LABELS[st] || st}"></span>`;
            const activeCls = state.view === "notes" && state.currentChapterId === ch.id ? "active" : "";
            const nextTag = nextRec && nextRec.id === ch.id ? `<span class="badge badge-amber">NEXT</span>` : "";
            const nbTag = ch.notebookSynced ? `<span title="हस्तलिखित नोट्स उपलब्ध" style="color:var(--text-muted);display:inline-flex;vertical-align:middle;">${IC.noteDoc}</span>` : "";
            return `
              <button class="chapter-link ${activeCls}" data-chapter="${ch.id}">
                <span style="display:flex;align-items:center;gap:4px;">${dot}<span>${ch.title}</span> ${nbTag}</span>
                ${nextTag}
              </button>
            `;
          })
          .join("");

        return `
          <div class="subject-group">
            <button class="subject-header" data-toggle-subject="${sub.id}">
              <span>${sub.title}</span>
              <span class="badge ${sub.badgeClass}">${sub.badge}</span>
            </button>
            <div class="subject-chapters" id="sub-list-${sub.id}">
              ${chaptersHtml}
            </div>
          </div>
        `;
      })
      .join("");

    tree.querySelectorAll("[data-chapter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openChapter(btn.getAttribute("data-chapter"));
        closeMobileSidebar();
      });
    });

    tree.querySelectorAll("[data-toggle-subject]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-toggle-subject");
        const box = document.getElementById(`sub-list-${id}`);
        if (box) box.classList.toggle("hidden");
      });
    });
  }

  function updateSidebarProgress() {
    const all = getAllChaptersFlat();
    const done = all.filter((c) => {
      const s = state.progress.chapters[c.id];
      return s === "practised" || s === "mastered";
    }).length;
    const pct = all.length ? Math.round((done / all.length) * 100) : 0;
    const pctEl = document.getElementById("sidebarProgressPct");
    const barEl = document.getElementById("sidebarProgressBar");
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

  function leaveSettings() {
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
        renderActiveQuiz(document.getElementById("mainContent"));
        return;
      }
      if (snap.view === "notes" && snap.chapterId) {
        openChapter(snap.chapterId);
        return;
      }
      switchView(snap.view || "dashboard");
      return;
    }
    switchView("dashboard");
  }

  function switchView(viewName) {
    if (viewName === "notes-current") {
      openChapter(state.progress.lastChapterId || state.currentChapterId || "tt_1_safety");
      return;
    }
    if (viewName === "settings" && state.view !== "settings") {
      lastNonSettingsSnapshot = {
        view: state.view || "dashboard",
        chapterId: state.view === "notes" ? state.currentChapterId : null,
        quizActive: Boolean(state.view === "quiz" && state.quiz && !state.quiz.submitted)
      };
    } else if (viewName !== "settings") {
      lastNonSettingsSnapshot = { view: viewName, chapterId: null, quizActive: false };
    }
    state.view = viewName;
    pushNavHistory({ view: viewName, chapterId: null, quizActive: false, overlay: null });
    setActiveNavTabs();
    renderSubjectTree();

    const main = document.getElementById("mainContent");
    if (viewName === "dashboard") renderDashboard(main);
    else if (viewName === "qbank") renderQuestionBank(main);
    else if (viewName === "pyqbank") renderPyqBank(main);
    else if (viewName === "quiz") renderQuizHome(main);
    else if (viewName === "flashcards") renderFlashcards(main);
    else if (viewName === "cheatsheet") renderCheatsheet(main);
    else if (viewName === "syllabus") renderSyllabus(main);
    else if (viewName === "settings") renderSettings(main);

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openChapter(chapterId) {
    lastNonSettingsSnapshot = { view: "notes", chapterId, quizActive: false };
    state.view = "notes";
    state.currentChapterId = chapterId;
    pushNavHistory({ view: "notes", chapterId, quizActive: false, overlay: null });
    state.progress.hasStarted = true;
    state.progress.lastChapterId = chapterId;
    if ((state.progress.chapters[chapterId] || "not_started") === "not_started") {
      state.progress.chapters[chapterId] = "learning";
    }
    saveProgress();
    setActiveNavTabs();
    renderSubjectTree();
    renderChapter(document.getElementById("mainContent"), chapterId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==================== DASHBOARD VIEW ====================
  function renderDashboard(container) {
    const all = getAllChaptersFlat();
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

    const primaryCtaHtml = !state.progress.hasStarted
      ? `<button class="btn btn-primary" data-open-ch="${all[0].id}">${IC.play} Get Started — शुरू करें (${all[0].title})</button>`
      : `<button class="btn btn-primary" data-open-ch="${nextTopic.id}">${IC.zap} Next Topic Ready — ${nextTopic.title}</button>`;

    const resumeCtaHtml =
      state.progress.hasStarted && lastCh && lastCh.id !== nextTopic.id
        ? `<button class="btn" data-open-ch="${lastCh.id}">${IC.book} जारी रखें: ${lastCh.title}</button>`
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

    const sprintHtml = window.ITI_SYLLABUS.fastTrackPlan
      .map((item) => {
        const btns = item.targets
          .map((tid) => {
            const note = window.ITI_NOTES[tid];
            if (!note) return "";
            return `<button class="btn btn-sm" data-open-ch="${tid}">${IC.book} ${note.title.split(":")[0]}</button>`;
          })
          .join(" ");
        return `
        <div class="stat-box" style="margin-bottom:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
            <strong>${item.day}: ${item.focus}</strong>
            <div>${btns || `<button class="btn btn-sm btn-primary" id="sprintMockBtn">${IC.quiz} 75-Q Mock Test</button>`}</div>
          </div>
          <div style="font-size:0.84rem;color:var(--text-muted);margin-top:6px;">${IC.bulb} ${item.tip}</div>
        </div>
      `;
      })
      .join("");

    const totalBankCount = getQuestionBank().length;
    const totalPyqCount = getPyqBank().length;
    const rem = loadReminder();
    const todayStr = getLocalDateStr();
    const showRemBanner = rem.enabled && rem.lastNotifiedDate === todayStr && rem.dismissedDate !== todayStr;
    const reminderBannerHtml = showRemBanner
      ? `
      <div class="reminder-banner">
        <div>
          <strong style="display:flex;align-items:center;gap:6px;">${IC.bell} पढ़ाई रिमाइंडर (Study Reminder)</strong>
          <div style="font-size:0.88rem;margin-top:2px;">${rem.message}</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-sm btn-primary" id="remStartActionBtn">${IC.play} अभी शुरू करें</button>
          <button class="btn btn-sm" id="remDismissBtn">ठीक है (Dismiss)</button>
        </div>
      </div>
    `
      : "";

    const userShortcuts = loadShortcuts();
    const quickShortcutsHtml = userShortcuts
      .map((vk) => {
        const meta = SHORTCUT_CATALOG.find((s) => s.view === vk);
        if (!meta) return "";
        return `<button class="btn btn-sm" data-quick-view="${meta.view}">${meta.icon()} ${meta.shortLabel}</button>`;
      })
      .join("");

    container.innerHTML = `
      ${reminderBannerHtml}
      <section class="hero-card">
        <span class="badge badge-amber" style="margin-bottom:8px;">DGT / NCVT ITI Fitter (NSQF Level 4) — All Students Portal</span>
        <h1>ITI Fitter Year 1 CBT — संपूर्ण अध्ययन व परीक्षा तैयारी</h1>
        <p>सरल हिंदी + अंग्रेज़ी तकनीकी शब्दावली में पूरे नोट्स, डायग्राम, आधिकारिक <strong>NIMI / AITT प्रश्न बैंक</strong>, कस्टम क्विज़ बिल्डर और ऑफ़लाइन रिवीज़न। आपकी प्रगति इसी डिवाइस पर सुरक्षित रहती है।</p>
        <div class="hero-cta-row" style="display:flex;flex-wrap:wrap;gap:10px;">
          ${primaryCtaHtml}
          ${resumeCtaHtml}
          <button class="btn btn-accent" id="dashQBankBtn">${IC.library} Official Question Bank (${totalBankCount})</button>
          <button class="btn" id="dashPyqBankBtn">${IC.library} CBT PYQ Bank (${totalPyqCount})</button>
          <button class="btn" id="dashCustomQuizBtn">${IC.sliders} Custom Quiz Builder</button>
          <button class="btn" id="dashFlashBtn">${IC.cards} Flashcards</button>
        </div>
        <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border);display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
          <span style="font-size:0.8rem;font-weight:700;color:var(--text-muted);">क्विक शॉर्टकट्स:</span>
          ${quickShortcutsHtml}
          <button class="btn btn-sm" id="dashEditShortcutsBtn" title="शॉर्टकट्स बदलें">${IC.settings} कस्टमाइज़</button>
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
          <div class="stat-val">${state.progress.lastScore ? state.progress.lastScore.pct + "%" : "—"}</div>
          <div class="stat-sub">${state.progress.lastScore ? state.progress.lastScore.label : "अभी टेस्ट नहीं दिया"}</div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h2 class="title-with-icon" style="margin-top:0;font-size:1.1rem;">${IC.chart} <span>Year 1 CBT परीक्षा पैटर्न (कुल 150 अंक)</span></h2>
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
            <button class="btn" data-open-ch="tt_5_micrometer">${IC.ruler} Micrometer (0.01 mm LC & Simulator)</button>
            <button class="btn" id="dashStartMockBtn">${IC.award} 75-प्रश्न Full CBT Mock Test</button>
            <button class="btn" id="dashCheatBtn">${IC.noteDoc} Master Formula Cheat Sheet</button>
          </div>
          <div style="margin-top:12px;display:flex;flex-wrap:wrap;gap:8px;">
            <button class="btn btn-sm btn-primary" id="copySummaryBtn">${IC.copy} Progress Summary कॉपी</button>
            <button class="btn btn-sm" id="exportJsonBtn">${IC.download} Backup JSON</button>
            <button class="btn btn-sm" id="resetProgBtn">${IC.refresh} Reset Progress</button>
          </div>
          <div id="summaryStatusMsg" style="font-size:0.8rem;color:var(--success);margin-top:6px;"></div>
        </div>
      </div>

      <div class="card">
        <h2 class="title-with-icon" style="margin-top:0;font-size:1.15rem;">${IC.zap} <span>7-Day Fast-Track Exam Sprint Plan</span></h2>
        <p style="font-size:0.86rem;color:var(--text-muted);margin-top:0;">कम दिनों में तेज़ तैयारी के लिए विषयवार योजना:</p>
        ${sprintHtml}
      </div>
    `;

    container.querySelectorAll("[data-open-ch]").forEach((b) => {
      b.addEventListener("click", () => openChapter(b.getAttribute("data-open-ch")));
    });
    document.getElementById("dashQBankBtn").addEventListener("click", () => switchView("qbank"));
    document.getElementById("dashPyqBankBtn").addEventListener("click", () => switchView("pyqbank"));
    document.getElementById("dashCustomQuizBtn").addEventListener("click", () => switchView("quiz"));
    document.getElementById("dashEditShortcutsBtn").addEventListener("click", () => switchView("settings"));
    container.querySelectorAll("[data-quick-view]").forEach((b) => {
      b.addEventListener("click", () => switchView(b.getAttribute("data-quick-view")));
    });
    const remStartBtn = document.getElementById("remStartActionBtn");
    if (remStartBtn) {
      remStartBtn.addEventListener("click", () => {
        const curRem = loadReminder();
        curRem.dismissedDate = getLocalDateStr();
        saveReminder(curRem);
        if (curRem.focus === "pyq") switchView("pyqbank");
        else if (curRem.focus === "TT" || curRem.focus === "ES") startPresetQuiz(curRem.focus);
        else if (curRem.focus === "WCS") startPresetQuiz("WCS");
        else switchView("flashcards");
      });
    }
    const remDisBtn = document.getElementById("remDismissBtn");
    if (remDisBtn) {
      remDisBtn.addEventListener("click", () => {
        const curRem = loadReminder();
        curRem.dismissedDate = getLocalDateStr();
        saveReminder(curRem);
        renderDashboard(container);
      });
    }
    document.getElementById("dashStartMockBtn").addEventListener("click", () => startPresetQuiz("FULL_MOCK"));
    const smBtn = document.getElementById("sprintMockBtn");
    if (smBtn) smBtn.addEventListener("click", () => startPresetQuiz("FULL_MOCK"));
    document.getElementById("dashFlashBtn").addEventListener("click", () => switchView("flashcards"));
    document.getElementById("dashCheatBtn").addEventListener("click", () => switchView("cheatsheet"));
    document.getElementById("copySummaryBtn").addEventListener("click", copyProgressSummary);
    document.getElementById("exportJsonBtn").addEventListener("click", exportProgressJson);
    document.getElementById("resetProgBtn").addEventListener("click", () => {
      if (!window.confirm("क्या आप वाकई अपनी पूरी प्रगति (अध्याय स्टेटस, क्विज़ इतिहास और सिलेबस चेकलिस्ट) रीसेट करना चाहते हैं?")) {
        return;
      }
      state.progress = getDefaultProgress();
      saveProgress();
      renderSubjectTree();
      renderDashboard(container);
    });
  }

  // ==================== QUESTION BANK VIEWS (SHARED RENDERER) ====================
  function renderQuestionBank(container) {
    renderBankView(container, {
      bank: getQuestionBank(),
      filterState: state.qbankFilter,
      title: "Official NIMI & AITT Question Bank",
      subtitleHtml: (n) =>
        `कुल <strong>${n}</strong> परीक्षा-पैटर्न व आधिकारिक AITT प्रश्न (Set-1, Set-2, Set-3 सहित) — परीक्षा वर्ष/स्रोत टैग, Hint और व्याख्या सहित।`,
      yearLabel: "परीक्षा वर्ष / स्रोत (Exam Year)",
      yearAllLabel: "सभी वर्ष / NIMI QB",
      quizPrefix: "Question Bank",
      rerender: () => renderQuestionBank(container)
    });
  }

  function renderPyqBank(container) {
    renderBankView(container, {
      bank: getPyqBank(),
      filterState: state.pyqFilter,
      title: "CBT PYQ Practice Bank (Year 1)",
      subtitleHtml: (n) =>
        `मुख्य प्रश्न बैंक से अलग <strong>${n}</strong> पिछले वर्षों के CBT प्रश्न (Trade Theory, WCS, Engg. Drawing और Employability Skills) — डायग्राम व उत्तर कुंजी सहित।`,
      yearLabel: "PYQ सेक्शन (Section)",
      yearAllLabel: "सभी सेक्शन (All)",
      quizPrefix: "CBT PYQ Bank",
      rerender: () => renderPyqBank(container)
    });
  }

  function renderBankView(container, cfg) {
    const bank = cfg.bank;
    const f = cfg.filterState;
    const PAGE_SIZE = 50;

    const subjects = ["ALL", "TT", "ES", "WCS", "ED"];
    const years = ["ALL", ...Array.from(new Set(bank.map((q) => q.examYear)))];
    const topicsPool = f.subject === "ALL" ? bank : bank.filter((q) => q.subject === f.subject);
    const topics = ["ALL", ...Array.from(new Set(topicsPool.map((q) => q.topic)))];
    if (!topics.includes(f.topic)) f.topic = "ALL";
    if (!years.includes(f.year)) f.year = "ALL";

    function getFiltered() {
      const s = f.search.trim().toLowerCase();
      return bank.filter((q) => {
        if (f.subject !== "ALL" && q.subject !== f.subject) return false;
        if (f.topic !== "ALL" && q.topic !== f.topic) return false;
        if (f.year !== "ALL" && q.examYear !== f.year) return false;
        if (s) {
          const hay = `${q.q} ${q.topic} ${q.examTag} ${q.options.join(" ")} ${q.exp}`.toLowerCase();
          if (!hay.includes(s)) return false;
        }
        return true;
      });
    }

    container.innerHTML = `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;">
          <div>
            <h1 class="title-with-icon" style="margin:0;font-size:1.4rem;">${IC.library} <span>${cfg.title}</span></h1>
            <p style="margin:4px 0 0;color:var(--text-muted);font-size:0.88rem;">
              ${cfg.subtitleHtml(bank.length)}
            </p>
          </div>
          <button class="btn btn-accent btn-sm" id="qbStartFilteredQuiz"></button>
        </div>

        <div class="control-grid">
          <label class="field-label">विषय (Subject)
            <select id="qbSubSel" class="field-select">
              ${subjects.map((s) => `<option value="${s}" ${f.subject === s ? "selected" : ""}>${s === "ALL" ? "सभी विषय (All)" : s}</option>`).join("")}
            </select>
          </label>
          <label class="field-label">टॉपिक (Topic)
            <select id="qbTopSel" class="field-select">
              ${topics.map((t) => `<option value="${t}" ${f.topic === t ? "selected" : ""}>${t === "ALL" ? "सभी टॉपिक (All)" : t}</option>`).join("")}
            </select>
          </label>
          <label class="field-label">${cfg.yearLabel}
            <select id="qbYearSel" class="field-select">
              ${years.map((y) => `<option value="${y}" ${f.year === y ? "selected" : ""}>${y === "ALL" ? cfg.yearAllLabel : y}</option>`).join("")}
            </select>
          </label>
          <label class="field-label">खोजें (Search)
            <input type="search" id="qbSearchInp" class="field-input" value="${f.search.replace(/"/g, "&quot;")}" placeholder="जैसे: Micrometer, Ohm, 118°..." />
          </label>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <button class="btn btn-sm" id="qbShowAllBtn">${IC.eye} इस पेज के उत्तर खोलें</button>
          <button class="btn btn-sm" id="qbHideAllBtn">${IC.eyeOff} सभी उत्तर छिपाएँ</button>
          <span style="font-size:0.84rem;color:var(--text-muted);">मिलने वाले प्रश्न: <strong id="qbMatchCount">0</strong></span>
        </div>
      </div>

      <div id="qbResultsArea"></div>
    `;

    let lastPageItems = [];
    let lastFiltered = [];

    function renderBankResults() {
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

      const cardsHtml = pageItems.length
        ? pageItems
            .map((q, idx) => {
              const isRev = Boolean(f.revealed[q.id]);
              const isHint = Boolean(f.hintsOpen[q.id]);
              const optsHtml = q.options
                .map((opt, oi) => {
                  const isAns = oi === q.ans;
                  const cls = isRev ? (isAns ? "correct" : "") : "";
                  const reasonTxt = isRev && q.wrongReasons && q.wrongReasons[oi]
                    ? `<div style="font-size:0.82rem;color:${isAns ? "var(--success)" : "var(--text-muted)"};margin-top:3px;">${q.wrongReasons[oi]}</div>`
                    : "";
                  return `
                    <div class="quiz-option ${cls}" style="cursor:default;flex-direction:column;gap:2px;">
                      <div class="opt-row"><strong class="opt-letter">(${String.fromCharCode(65 + oi)})</strong><span class="opt-text">${opt}${renderOptionFigure(q, oi)}</span></div>
                      ${reasonTxt}
                    </div>
                  `;
                })
                .join("");

              return `
                <div class="card">
                  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
                    <div style="display:flex;flex-wrap:wrap;gap:6px;">
                      <span class="badge badge-blue">${q.subject} • ${q.topic}</span>
                      <span class="badge badge-amber">${q.examYear}</span>
                      <span class="badge badge-purple">${q.examTag}</span>
                    </div>
                    <span style="font-size:0.78rem;color:var(--text-muted);">#${startIdx + idx + 1}</span>
                  </div>
                  <div style="font-weight:700;font-size:1rem;margin-bottom:10px;white-space:pre-line;">${q.q}</div>
                  ${renderQuestionFigure(q)}
                  ${isHint && q.hint ? `<div class="hint-box"><strong>Hint:</strong> ${q.hint}</div>` : ""}
                  ${optsHtml}
                  ${isRev ? `<div class="callout tip" style="margin-bottom:8px;"><strong>विस्तृत व्याख्या:</strong> ${q.exp}</div>` : ""}
                  <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;">
                    <button class="btn btn-sm" data-qb-hint="${q.id}">${isHint ? IC.eyeOff + " Hint छिपाएँ" : IC.bulb + " Hint देखें"}</button>
                    <button class="btn btn-sm btn-primary" data-qb-rev="${q.id}">${isRev ? IC.eyeOff + " उत्तर छिपाएँ" : IC.eye + " उत्तर व व्याख्या देखें"}</button>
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
      resultsEl.querySelectorAll("[data-qb-rev]").forEach((b) => {
        b.addEventListener("click", () => {
          const id = b.getAttribute("data-qb-rev");
          f.revealed[id] = !f.revealed[id];
          renderBankResults();
        });
      });
    }

    renderBankResults();

    document.getElementById("qbSubSel").addEventListener("change", (e) => {
      f.subject = e.target.value;
      f.topic = "ALL";
      f.page = 1;
      cfg.rerender();
    });
    document.getElementById("qbTopSel").addEventListener("change", (e) => {
      f.topic = e.target.value;
      f.page = 1;
      renderBankResults();
    });
    document.getElementById("qbYearSel").addEventListener("change", (e) => {
      f.year = e.target.value;
      f.page = 1;
      renderBankResults();
    });

    let searchDebounceTimer = null;
    document.getElementById("qbSearchInp").addEventListener("input", (e) => {
      f.search = e.target.value;
      f.page = 1;
      if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
      searchDebounceTimer = setTimeout(renderBankResults, 120);
    });

    document.getElementById("qbShowAllBtn").addEventListener("click", () => {
      lastPageItems.forEach((q) => (f.revealed[q.id] = true));
      renderBankResults();
    });
    document.getElementById("qbHideAllBtn").addEventListener("click", () => {
      f.revealed = {};
      renderBankResults();
    });

    document.getElementById("qbStartFilteredQuiz").addEventListener("click", () => {
      if (!lastFiltered.length) return;
      launchQuizWithConfig({
        questions: shuffle(lastFiltered),
        label: `${cfg.quizPrefix} (${f.subject}/${f.year})`,
        timerOn: true,
        timerMin: Math.max(5, Math.min(180, lastFiltered.length)),
        marksCorrect: 2,
        negMarks: 0,
        hintsEnabled: true,
        instantFeedback: false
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
    tt_8_materials: { sub: "TT", topics: ["Materials", "Engineering Materials"] },
    tt_9_sheet_metal: { sub: "TT", topics: ["Sheet Metal", "Sheet Metal & Soldering"] },
    tt_10_welding: { sub: "TT", topics: ["Welding"], kw: /weld|arc|gas|electrode|acetylene|oxygen|braz|solder|flux|वेल्ड|सोल्डर|ब्रेज/i },
    tt_11_drilling_threads: { sub: "TT", topics: ["Drilling & Threads", "Drilling & Fasteners"], kw: /drill|tap|die|thread|ream|counter|ड्रिल|टैप|थ्रेड/i },
    tt_12_fits_grinding: { sub: "TT", topics: ["Fits & Gauges"], kw: /grind|scrap|fit|tolerance|clearance|gauge|feeler|plug|slip|ग्राइंड|गेज|फिट/i },
    tt_13_lathe_maint: { sub: "TT", topics: ["Lathe"], kw: /lathe|chuck|tailstock|carriage|lubric|bearing|maintenance|belt|pulley|लेथ|चक|बेयरिंग/i },
    es_1_comm_soft: { sub: "ES", topics: ["Intro to ES", "Self-Management", "Communication", "Workplace Ethics", "Basic English", "Ethics & Etiquette", "English & Communication"] },
    es_2_digital_ai: { sub: "ES", topics: ["ICT & Digital", "ICT & AI"], kw: /computer|internet|email|excel|word|paint|browser|wifi|bluetooth|network|lan|wan|ram|rom|shortcut|ctrl|कंप्यूटर|इंटरनेट|ईमेल/i },
    es_3_finance_career: { sub: "ES", topics: ["Career & Resume", "Financial Literacy", "Legal Literacy", "Entrepreneurship", "Career & Interview", "Environment"], kw: /resume|interview|bank|gst|upi|kyc|entrepreneur|swot|posh|environment|pollution|रिज्यूमे|इंटरव्यू|उद्यमी/i },
    wcs_1_math: { sub: "WCS", topics: ["Units", "Square Root", "Pythagoras", "Mensuration", "Maths & Mensuration"] },
    wcs_2_science: { sub: "WCS", topics: ["Power", "Heat", "Electricity", "Density", "Levers", "Work, Power & Machines", "Heat & Electricity"] },
    ed_1_basics: { sub: "ED", topics: ["Sheets", "Title Block", "Lines", "Dimensioning", "Instruments", "Sheets & Dimensioning", "Tools & Geometry"] },
    ed_2_projections: { sub: "ED", topics: ["Projections", "Isometric", "Polygons", "Material Symbols", "Engineering Drawing"] }
  };

  function getChapterQuizQuestions(chapterId) {
    const bank = getQuestionBank();
    const cfg = CHAPTER_QUIZ_MAP[chapterId];
    if (!cfg) return bank;
    const subPool = bank.filter((q) => q.subject === cfg.sub);
    const matched = subPool.filter((q) => {
      const inTopic = cfg.topics.includes(q.topic);
      if (!cfg.kw) return inTopic;
      const text = `${q.q} ${q.options.join(" ")} ${q.exp}`;
      if (inTopic && cfg.topics.length === 1) return true;
      return cfg.kw.test(text);
    });
    return matched.length ? matched : subPool;
  }

  // ==================== NOTES READER VIEW ====================
  function renderChapter(container, chapterId) {
    const note = window.ITI_NOTES[chapterId];
    if (!note) {
      container.innerHTML = `<div class="card"><h2>अध्याय नहीं मिला</h2></div>`;
      return;
    }

    const all = getAllChaptersFlat();
    const idx = all.findIndex((c) => c.id === chapterId);
    const prevCh = idx > 0 ? all[idx - 1] : null;
    const nextCh = idx >= 0 && idx < all.length - 1 ? all[idx + 1] : null;
    const curStatus = state.progress.chapters[chapterId] || "not_started";
    const nextRec = getNextTopicRecommendation();
    const subCode = chapterId.startsWith("es_") ? "ES" : chapterId.startsWith("wcs_") ? "WCS" : chapterId.startsWith("ed_") ? "ED" : "TT";
    const chapterQs = getChapterQuizQuestions(chapterId);

    const statusOptions = Object.entries(STATUS_LABELS)
      .map(([k, v]) => `<option value="${k}" ${k === curStatus ? "selected" : ""}>${v}</option>`)
      .join("");

    const sectionsHtml = note.sections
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

    container.innerHTML = `
      <div class="card">
        <div class="chapter-header">
          <div>
            <div class="chapter-meta">
              <span class="badge badge-blue">${note.subject}</span>
              ${note.notebookSynced ? `<span class="badge badge-green">Handwritten Notes Available</span>` : ""}
              ${nextRec && nextRec.id === chapterId && state.progress.hasStarted ? `<span class="badge badge-amber">Next Topic Ready</span>` : ""}
            </div>
            <h1 class="chapter-title">${note.title}</h1>
          </div>
          <div class="chapter-header-actions">
            <select id="chapterStatusSelect" class="status-select" aria-label="Chapter Status">
              ${statusOptions}
            </select>
            ${photoBtn}
          </div>
        </div>
        <p style="margin:0;color:var(--text-muted);font-size:0.92rem;">${note.summary}</p>
      </div>

      ${sectionsHtml}

      <div class="card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <div>
          <strong>अभ्यास करके पक्का करें:</strong> केवल इस अध्याय (${chapterQs.length} प्रश्न) या पूरे विषय के CBT प्रश्न हल करें।
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-primary btn-sm" id="chapterQuizBtn">${IC.quiz} इस अध्याय का क्विज़ (${chapterQs.length} प्रश्न)</button>
          <button class="btn btn-sm" id="subjectQuizBtn">पूरा ${subCode} क्विज़</button>
          <button class="btn btn-sm" onclick="window.print()">${IC.print} Print Notes</button>
        </div>
      </div>

      <div class="chapter-footer-nav">
        ${prevCh ? `<button class="btn" id="prevChBtn">${ICON_PREV} पिछला: ${prevCh.title}</button>` : ""}
        ${nextCh ? `<button class="btn btn-primary" id="nextChBtn" style="${!prevCh ? "margin-left:auto;" : ""}">अगला: ${nextCh.title} ${ICON_NEXT}</button>` : ""}
      </div>
    `;

    document.getElementById("chapterStatusSelect").addEventListener("change", (e) => {
      state.progress.chapters[chapterId] = e.target.value;
      state.progress.hasStarted = true;
      saveProgress();
      renderSubjectTree();
    });

    if (photoBtn) {
      document.getElementById("viewPhotosBtn").addEventListener("click", () => {
        openPhotoModal(note.title, note.photos);
      });
    }

    document.getElementById("chapterQuizBtn").addEventListener("click", () => {
      launchQuizWithConfig({
        questions: shuffle(chapterQs),
        label: `${note.title} — Chapter Quiz`,
        chapterId,
        timerOn: true,
        timerMin: Math.max(10, chapterQs.length),
        marksCorrect: 2,
        negMarks: 0,
        hintsEnabled: true,
        instantFeedback: false
      });
    });

    document.getElementById("subjectQuizBtn").addEventListener("click", () => {
      startPresetQuiz(subCode);
    });

    if (prevCh) document.getElementById("prevChBtn").addEventListener("click", () => openChapter(prevCh.id));
    if (nextCh) document.getElementById("nextChBtn").addEventListener("click", () => openChapter(nextCh.id));

    if (chapterId === "tt_4_calipers") mountVernierSimulator();
    if (chapterId === "tt_5_micrometer") mountMicrometerSimulator();
  }

  function mountVernierSimulator() {
    const mount = document.getElementById("vernierSimMount");
    if (!mount) return;
    mount.innerHTML = `
      <div class="sim-box">
        <strong>🧮 Interactive Vernier Reading Calculator (0.02 mm LC)</strong>
        <div class="sim-controls">
          <label>Main Scale Reading (MSR mm):
            <input type="range" id="vMsrInput" min="0" max="60" value="24" />
            <span id="vMsrVal">24 mm</span>
          </label>
          <label>Vernier Scale Division (VSR 0–49):
            <input type="range" id="vVsrInput" min="0" max="49" value="15" />
            <span id="vVsrVal">15</span>
          </label>
        </div>
        <div class="sim-output" id="vCalcOut">Reading = 24 + (15 × 0.02) = 24.30 mm</div>
      </div>
    `;
    const msrEl = document.getElementById("vMsrInput");
    const vsrEl = document.getElementById("vVsrInput");
    function updateV() {
      const m = Number(msrEl.value);
      const v = Number(vsrEl.value);
      document.getElementById("vMsrVal").textContent = `${m} mm`;
      document.getElementById("vVsrVal").textContent = `${v}`;
      const ans = (m + v * 0.02).toFixed(2);
      document.getElementById("vCalcOut").textContent = `Reading = ${m} + (${v} × 0.02) = ${ans} mm`;
    }
    msrEl.addEventListener("input", updateV);
    vsrEl.addEventListener("input", updateV);
  }

  function mountMicrometerSimulator() {
    const mount = document.getElementById("micrometerSimMount");
    if (!mount) return;
    mount.innerHTML = `
      <div class="sim-box">
        <strong>🧮 Interactive Micrometer Reading Practice (0–25 mm, LC = 0.01 mm)</strong>
        <div class="sim-controls">
          <label>Sleeve Reading (mm):
            <input type="range" id="mSleeveInput" min="0" max="24.5" step="0.5" value="12.5" />
            <span id="mSleeveVal">12.5 mm</span>
          </label>
          <label>Thimble Division (0–49):
            <input type="range" id="mThimbleInput" min="0" max="49" step="1" value="16" />
            <span id="mThimbleVal">16</span>
          </label>
          <label>Zero Error (mm):
            <select id="mZeroSelect" class="status-select">
              <option value="0">No Zero Error (0.00)</option>
              <option value="0.02">+0.02 mm (Positive)</option>
              <option value="-0.02">-0.02 mm (Negative)</option>
            </select>
          </label>
        </div>
        <div class="sim-output" id="mCalcOut">Reading = 12.50 + (16 × 0.01) = 12.66 mm</div>
      </div>
    `;
    const slEl = document.getElementById("mSleeveInput");
    const thEl = document.getElementById("mThimbleInput");
    const zeEl = document.getElementById("mZeroSelect");
    function updateM() {
      const s = Number(slEl.value);
      const t = Number(thEl.value);
      const z = Number(zeEl.value);
      document.getElementById("mSleeveVal").textContent = `${s.toFixed(1)} mm`;
      document.getElementById("mThimbleVal").textContent = `${t}`;
      const observed = s + t * 0.01;
      const corrected = observed - z;
      const zeroTxt = z === 0 ? "" : ` | Zero Error (${z > 0 ? "+" : ""}${z.toFixed(2)}) सुधार के बाद: <strong>${corrected.toFixed(2)} mm</strong>`;
      document.getElementById("mCalcOut").innerHTML = `Observed = ${s.toFixed(2)} + (${t} × 0.01) = <strong>${observed.toFixed(2)} mm</strong>${zeroTxt}`;
    }
    slEl.addEventListener("input", updateM);
    thEl.addEventListener("input", updateM);
    zeEl.addEventListener("change", updateM);
  }

  // ==================== PHOTO & DIAGRAM ZOOM MODAL ====================
  window.openImageZoom = function (src, caption) {
    const modal = document.getElementById("photoModal");
    document.getElementById("photoModalTitle").textContent = caption;
    document.getElementById("photoModalBody").innerHTML = `
      <div style="text-align:center;">
        <img src="${src}" alt="${caption}" style="max-width:100%;max-height:75vh;width:auto;height:auto;border-radius:10px;background:#ffffff;object-fit:contain;" />
      </div>
    `;
    modal.classList.remove("hidden");
    document.body.classList.add("overlay-open");
    pushNavHistory({ view: state.view, chapterId: state.currentChapterId, quizActive: Boolean(state.quiz), overlay: "modal" });
  };

  function openPhotoModal(title, photos) {
    const modal = document.getElementById("photoModal");
    document.getElementById("photoModalTitle").textContent = `${title} — हस्तलिखित रेफरेंस नोट्स`;
    document.getElementById("photoModalBody").innerHTML = `
      <div class="photo-grid">
        ${photos
          .map(
            (p, i) => `
          <div class="photo-card" onclick="window.openImageZoom && window.openImageZoom('${p}', '${title.replace(/'/g, "\\'")} — पेज ${i + 1}')">
            <img src="${p}" alt="Reference page ${i + 1}" loading="lazy" />
            <span>पेज ${i + 1}: ${p.split("/").pop()} (ज़ूम करने के लिए क्लिक करें)</span>
          </div>
        `
          )
          .join("")}
      </div>
    `;
    modal.classList.remove("hidden");
    document.body.classList.add("overlay-open");
    pushNavHistory({ view: state.view, chapterId: state.currentChapterId, quizActive: Boolean(state.quiz), overlay: "modal" });
  }

  // ==================== MANUAL QUIZ BUILDER & CBT ENGINE ====================
  function renderQuizHome(container) {
    if (state.quiz) {
      renderActiveQuiz(container);
      return;
    }

    const b = state.builder;
    const bank = getQuizBuilderBank(b.source);
    const officialLen = getQuestionBank().length;
    const pyqLen = getPyqBank().length;
    const subNames = { TT: "Trade Theory", ES: "Employability Skills", WCS: "WCS", ED: "Engg. Drawing" };
    const availBySub = {
      TT: bank.filter((q) => q.subject === "TT").length,
      ES: bank.filter((q) => q.subject === "ES").length,
      WCS: bank.filter((q) => q.subject === "WCS").length,
      ED: bank.filter((q) => q.subject === "ED").length
    };
    const selectedPool = bank.filter((q) => {
      if (!b.subjects.includes(q.subject)) return false;
      if (b.topic !== "ALL" && q.topic !== b.topic) return false;
      return true;
    });
    const allTopics = ["ALL", ...Array.from(new Set(bank.filter((q) => b.subjects.includes(q.subject)).map((q) => q.topic)))];
    if (!allTopics.includes(b.topic)) b.topic = "ALL";

    const presetBtns = [
      { key: "FULL_MOCK", title: "Full NIMI CBT Mock (75 Qs | 150 Marks)", desc: "38 TT + 25 ES + 6 WCS + 6 ED • 120 मिनट • कोई Negative Marking नहीं", primary: true },
      { key: "AITT_SET_1", title: "Official AITT Paper Set-1 (75 Qs)", desc: "आधिकारिक DGT/NIMI Set-1 (Bilingual + Figures)" },
      { key: "AITT_SET_2", title: "Official AITT Paper Set-2 (75 Qs)", desc: "आधिकारिक DGT/NIMI Set-2 (Bilingual + Figures)" },
      { key: "AITT_SET_3", title: "Official AITT Paper Set-3 (75 Qs)", desc: "आधिकारिक DGT/NIMI Set-3 (Bilingual + Figures)" },
      { key: "PYQ_FULL_MOCK", title: `CBT PYQ Bank Mock (75 Qs)`, desc: `अलग PYQ प्रैक्टिस बैंक (${pyqLen} Qs) से 38 TT + 25 ES + 6 WCS + 6 ED` },
      { key: "PYQ_TT", title: "PYQ Bank — Trade Theory (240 Qs)", desc: "अलग PYQ संग्रह से सभी Fitter Theory प्रश्न (डायग्राम सहित)" },
      { key: "PYQ_ES", title: "PYQ Bank — Employability Skills (210 Qs)", desc: "अलग PYQ संग्रह से सभी ES 1st Year CBT प्रश्न" },
      { key: "PYQ_WCS", title: "PYQ Bank — WCS + Engg. Drawing (59 Qs)", desc: "अलग PYQ संग्रह से 34 WCS + 25 ED प्रश्न (डायग्राम सहित)" },
      { key: "TT", title: "Official Bank — Trade Theory", desc: `मुख्य बैंक के TT प्रश्न (Safety, Tools, Micrometer, Lathe आदि)` },
      { key: "ES", title: "Official Bank — Employability Skills", desc: `मुख्य बैंक के ES प्रश्न (50 अंक का स्कोरिंग सेक्शन)` },
      { key: "WCS", title: "Official Bank — WCS + Engg. Drawing", desc: `मुख्य बैंक के WCS व Engineering Drawing प्रश्न` }
    ];

    const distDetailHtml =
      b.distMode === "pct"
        ? `
        <div class="control-grid">
          ${["TT", "ES", "WCS", "ED"]
            .filter((s) => b.subjects.includes(s))
            .map(
              (s) => `
            <label class="field-label">${subNames[s]} % (उपलब्ध: ${availBySub[s]})
              <input type="number" class="field-input" data-pct-sub="${s}" min="0" max="100" value="${b.pct[s]}" />
            </label>
          `
            )
            .join("")}
        </div>
        <div style="font-size:0.82rem;color:var(--text-muted);">प्रतिशत के आधार पर प्रत्येक विषय के प्रश्न स्वतः विभाजित होंगे।</div>
      `
        : b.distMode === "count"
        ? `
        <div class="control-grid">
          ${["TT", "ES", "WCS", "ED"]
            .filter((s) => b.subjects.includes(s))
            .map(
              (s) => `
            <label class="field-label">${subNames[s]} प्रश्न संख्या (Max ${availBySub[s]})
              <input type="number" class="field-input" data-cnt-sub="${s}" min="0" max="${availBySub[s]}" value="${Math.min(b.counts[s], availBySub[s])}" />
            </label>
          `
            )
            .join("")}
        </div>
      `
        : "";

    const historyHtml = state.progress.quizHistory.length
      ? state.progress.quizHistory
          .slice(-5)
          .reverse()
          .map((h) => `<li><strong>${h.label}</strong>: ${h.scoreText || (h.score + "/" + h.total)} (${h.pct}%) — <span style="color:var(--text-muted);">${h.date}</span></li>`)
          .join("")
      : "<li>अभी कोई क्विज़ पूरा नहीं किया गया है।</li>";

    container.innerHTML = `
      <div class="card">
        <h1 class="title-with-icon" style="margin-top:0;font-size:1.4rem;">${IC.sliders} <span>Manual Quiz Builder & NIMI CBT Test Center</span></h1>
        <p style="color:var(--text-muted);margin-bottom:0;">अपनी मर्ज़ी से विषय, टॉपिक, प्रश्नों की संख्या, प्रतिशत, टाइमर, नेगेटिव मार्किंग और Hints चुनकर क्विज़ बनाएँ — या सीधे नीचे के मानक टेस्ट व आधिकारिक AITT सेट्स शुरू करें।</p>
      </div>

      <!-- Custom Manual Quiz Builder -->
      <div class="card" style="border:2px solid var(--primary-soft);">
        <h2 class="title-with-icon" style="margin-top:0;color:var(--primary);font-size:1.18rem;">${IC.sliders} <span>Custom / Manual Quiz बनाएँ</span></h2>

        <label class="field-label" style="margin-bottom:10px;">0. प्रश्न बैंक स्रोत (Question Bank Source)
          <select id="bldSourceSel" class="field-select">
            <option value="official" ${b.source === "official" ? "selected" : ""}>Official NIMI & AITT (${officialLen} Qs)</option>
            <option value="pyq" ${b.source === "pyq" ? "selected" : ""}>CBT PYQ Bank (${pyqLen} Qs)</option>
            <option value="all" ${b.source === "all" ? "selected" : ""}>Combined All (${officialLen + pyqLen} Qs)</option>
          </select>
        </label>

        <div style="font-weight:700;font-size:0.88rem;margin-bottom:4px;">1. विषय चुनें (Subjects):</div>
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

        <div class="control-grid">
          <label class="field-label">2. टॉपिक फ़िल्टर (Topic)
            <select id="bldTopicSel" class="field-select">
              ${allTopics.map((t) => `<option value="${t}" ${b.topic === t ? "selected" : ""}>${t === "ALL" ? "सभी चुने गए टॉपिक (All)" : t}</option>`).join("")}
            </select>
          </label>

          <label class="field-label">3. विभाजन तरीका (Distribution)
            <select id="bldDistMode" class="field-select">
              <option value="auto" ${b.distMode === "auto" ? "selected" : ""}>Auto Mix (समानुपातिक)</option>
              <option value="pct" ${b.distMode === "pct" ? "selected" : ""}>Subject-wise % (प्रतिशत से)</option>
              <option value="count" ${b.distMode === "count" ? "selected" : ""}>Subject-wise संख्या (Exact Count)</option>
            </select>
          </label>

          ${
            b.distMode !== "count"
              ? `
            <label class="field-label">4. कुल प्रश्न (Max उपलब्ध: ${selectedPool.length})
              <input type="number" id="bldTotalQ" class="field-input" min="1" max="${Math.max(1, selectedPool.length)}" value="${Math.min(b.totalQ, Math.max(1, selectedPool.length))}" />
            </label>
          `
              : ""
          }
        </div>

        ${distDetailHtml}

        <div class="control-grid">
          <label class="field-label">5. टाइमर (Timer)
            <select id="bldTimerOn" class="field-select">
              <option value="1" ${b.timerOn ? "selected" : ""}>⏱️ Timer ON</option>
              <option value="0" ${!b.timerOn ? "selected" : ""}>♾️ No Timer (बिना टाइमर)</option>
            </select>
          </label>

          ${
            b.timerOn
              ? `
            <label class="field-label">टाइमर समय (मिनट में)
              <input type="number" id="bldTimerMin" class="field-input" min="1" max="180" value="${b.timerMin}" />
            </label>
          `
              : ""
          }

          <label class="field-label">6. सही उत्तर अंक (Marks/Q)
            <select id="bldMarksPos" class="field-select">
              <option value="1" ${b.marksCorrect === 1 ? "selected" : ""}>+1 Mark (NIMI Standard Drill)</option>
              <option value="2" ${b.marksCorrect === 2 ? "selected" : ""}>+2 Marks (NCVT CBT Pattern)</option>
              <option value="4" ${b.marksCorrect === 4 ? "selected" : ""}>+4 Marks</option>
            </select>
          </label>

          <label class="field-label">7. Negative Marking (गलत उत्तर पर)
            <select id="bldMarksNeg" class="field-select">
              <option value="0" ${b.negMarks === 0 ? "selected" : ""}>No Negative (0) — NCVT CBT नियम</option>
              <option value="0.25" ${b.negMarks === 0.25 ? "selected" : ""}>-0.25 Mark</option>
              <option value="0.33" ${b.negMarks === 0.33 ? "selected" : ""}>-0.33 (1/3) Mark</option>
              <option value="0.5" ${b.negMarks === 0.5 ? "selected" : ""}>-0.50 Mark</option>
              <option value="1" ${b.negMarks === 1 ? "selected" : ""}>-1.00 Mark</option>
            </select>
          </label>
        </div>

        <div class="chip-row">
          <label class="check-chip">
            <input type="checkbox" id="bldHintsChk" ${b.hintsEnabled ? "checked" : ""} />
            <span>${IC.bulb} Hints उपलब्ध रखें</span>
          </label>
          <label class="check-chip">
            <input type="checkbox" id="bldInstantChk" ${b.instantFeedback ? "checked" : ""} />
            <span>${IC.zap} Instant Practice (क्लिक करते ही बताएं सही/गलत क्यों हुआ)</span>
          </label>
        </div>

        <div style="margin-top:12px;display:flex;align-items:center;flex-wrap:wrap;gap:10px;">
          <button class="btn btn-primary" id="startCustomQuizBtn" ${selectedPool.length ? "" : "disabled"}>
            ${IC.play} Custom Quiz शुरू करें
          </button>
          ${!selectedPool.length ? `<span style="font-size:0.84rem;color:var(--danger);font-weight:600;">कृपया ऊपर कम से कम 1 विषय चुनें।</span>` : ""}
        </div>
      </div>

      <!-- Quick Presets -->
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
        <h3 class="title-with-icon" style="margin-top:0;">${IC.chart} <span>हाल के क्विज़ स्कोर</span></h3>
        <ul>${historyHtml}</ul>
      </div>
    `;

    // Builder Listeners
    document.getElementById("bldSourceSel").addEventListener("change", (e) => {
      b.source = e.target.value;
      b.topic = "ALL";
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
    document.getElementById("bldTopicSel").addEventListener("change", (e) => {
      b.topic = e.target.value;
      renderQuizHome(container);
    });
    document.getElementById("bldDistMode").addEventListener("change", (e) => {
      b.distMode = e.target.value;
      renderQuizHome(container);
    });
    const totEl = document.getElementById("bldTotalQ");
    if (totEl) totEl.addEventListener("change", (e) => { b.totalQ = Math.max(1, Number(e.target.value) || 1); });

    container.querySelectorAll("[data-pct-sub]").forEach((inp) => {
      inp.addEventListener("input", (e) => { b.pct[inp.getAttribute("data-pct-sub")] = Math.max(0, Number(e.target.value) || 0); });
    });
    container.querySelectorAll("[data-cnt-sub]").forEach((inp) => {
      inp.addEventListener("input", (e) => { b.counts[inp.getAttribute("data-cnt-sub")] = Math.max(0, Number(e.target.value) || 0); });
    });

    document.getElementById("bldTimerOn").addEventListener("change", (e) => {
      b.timerOn = e.target.value === "1";
      renderQuizHome(container);
    });
    const tmEl = document.getElementById("bldTimerMin");
    if (tmEl) tmEl.addEventListener("change", (e) => { b.timerMin = Math.max(1, Number(e.target.value) || 10); });

    document.getElementById("bldMarksPos").addEventListener("change", (e) => { b.marksCorrect = Number(e.target.value); });
    document.getElementById("bldMarksNeg").addEventListener("change", (e) => { b.negMarks = Number(e.target.value); });
    document.getElementById("bldHintsChk").addEventListener("change", (e) => { b.hintsEnabled = e.target.checked; });
    document.getElementById("bldInstantChk").addEventListener("change", (e) => { b.instantFeedback = e.target.checked; });

    document.getElementById("startCustomQuizBtn").addEventListener("click", startCustomQuizFromBuilder);
    container.querySelectorAll("[data-start-preset]").forEach((btn) => {
      btn.addEventListener("click", () => startPresetQuiz(btn.getAttribute("data-start-preset")));
    });
  }

  function startCustomQuizFromBuilder() {
    const b = state.builder;
    const bank = getQuizBuilderBank(b.source);
    const pool = bank.filter((q) => b.subjects.includes(q.subject) && (b.topic === "ALL" || q.topic === b.topic));
    if (!pool.length) return;

    let chosen = [];
    if (b.distMode === "auto") {
      chosen = shuffle(pool).slice(0, Math.min(b.totalQ, pool.length));
    } else if (b.distMode === "count") {
      b.subjects.forEach((s) => {
        const subPool = shuffle(pool.filter((q) => q.subject === s));
        const want = Math.min(b.counts[s] || 0, subPool.length);
        chosen.push(...subPool.slice(0, want));
      });
      if (!chosen.length) chosen = shuffle(pool).slice(0, Math.min(10, pool.length));
    } else if (b.distMode === "pct") {
      const totalTarget = Math.min(b.totalQ, pool.length);
      const sumPct = b.subjects.reduce((acc, s) => acc + (b.pct[s] || 0), 0) || 1;
      const pickedIds = new Set();
      b.subjects.forEach((s) => {
        const share = Math.round((totalTarget * (b.pct[s] || 0)) / sumPct);
        const subPool = shuffle(pool.filter((q) => q.subject === s));
        subPool.slice(0, share).forEach((q) => {
          if (chosen.length < totalTarget) {
            chosen.push(q);
            pickedIds.add(q.id);
          }
        });
      });
      if (chosen.length < totalTarget) {
        shuffle(pool.filter((q) => !pickedIds.has(q.id)))
          .slice(0, totalTarget - chosen.length)
          .forEach((q) => chosen.push(q));
      }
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

    if (mode === "FULL_MOCK") {
      const tt = shuffle(bank.filter((q) => q.subject === "TT")).slice(0, 38);
      const es = shuffle(bank.filter((q) => q.subject === "ES")).slice(0, 25);
      const wcs = shuffle(bank.filter((q) => q.subject === "WCS")).slice(0, 6);
      const ed = shuffle(bank.filter((q) => q.subject === "ED")).slice(0, 6);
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
    } else if (mode === "WCS") {
      questions = shuffle(bank.filter((q) => q.subject === "WCS" || q.subject === "ED"));
      label = "WCS + Engineering Drawing";
      timerMin = 25;
    } else {
      questions = shuffle(bank.filter((q) => q.subject === mode));
      label = `${mode} Practice Quiz`;
      timerMin = Math.max(15, Math.min(90, questions.length));
    }

    launchQuizWithConfig({
      questions,
      label,
      timerOn: true,
      timerMin,
      marksCorrect: 2,
      negMarks: 0,
      hintsEnabled: true,
      instantFeedback: false
    });
  }

  function launchQuizWithConfig(cfg) {
    if (state.quiz && state.quiz.timerId) clearInterval(state.quiz.timerId);
    state.quiz = {
      label: cfg.label,
      chapterId: cfg.chapterId || null,
      autoStatusUpdate: null,
      suggestRevision: false,
      questions: cfg.questions,
      answers: new Array(cfg.questions.length).fill(null),
      hintShown: new Array(cfg.questions.length).fill(false),
      idx: 0,
      submitted: false,
      timerOn: cfg.timerOn,
      timerMin: cfg.timerMin,
      remainingSec: cfg.timerMin * 60,
      marksCorrect: cfg.marksCorrect,
      negMarks: cfg.negMarks,
      hintsEnabled: cfg.hintsEnabled,
      instantFeedback: cfg.instantFeedback,
      timerId: null
    };

    state.view = "quiz";
    pushNavHistory({ view: "quiz", chapterId: null, quizActive: true, overlay: null });
    setActiveNavTabs();

    if (cfg.timerOn) {
      state.quiz.timerId = setInterval(() => {
        if (!state.quiz || state.quiz.submitted) return;
        state.quiz.remainingSec--;
        const tEl = document.getElementById("quizTimerText");
        if (tEl) tEl.textContent = formatTime(state.quiz.remainingSec);
        if (state.quiz.remainingSec <= 0) submitQuiz();
      }, 1000);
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

  function renderActiveQuiz(container) {
    const qz = state.quiz;
    if (!qz) return;
    if (qz.submitted) {
      renderQuizResult(container);
      return;
    }

    const item = qz.questions[qz.idx];
    const selected = qz.answers[qz.idx];
    const answeredCount = qz.answers.filter((a) => a !== null).length;
    const showInstant = qz.instantFeedback && selected !== null;

    const optionsHtml = item.options
      .map((opt, i) => {
        let cls = selected === i ? "selected" : "";
        if (showInstant) {
          if (i === item.ans) cls = "correct";
          else if (selected === i && i !== item.ans) cls = "wrong";
        }
        return `
          <div class="quiz-option ${cls}" data-opt="${i}" style="flex-direction:column;">
            <div class="opt-row">
              <strong class="opt-letter">(${String.fromCharCode(65 + i)})</strong>
              <span class="opt-text">${opt}</span>
            </div>
            ${renderOptionFigure(item, i)}
          </div>
        `;
      })
      .join("");

    let instantFeedbackHtml = "";
    if (showInstant) {
      const isRight = selected === item.ans;
      const whyWrong = !isRight && item.wrongReasons && item.wrongReasons[selected]
        ? `<div class="wrong-reason-box"><strong>आपका चुना विकल्प (${String.fromCharCode(65 + selected)}) गलत क्यों है:</strong> ${item.wrongReasons[selected]}</div>`
        : "";
      instantFeedbackHtml = `
        ${whyWrong}
        <div class="callout ${isRight ? "tip" : "exam"}" style="margin-top:10px;">
          <div class="callout-title">${isRight ? IC.checkCircle + " बिल्कुल सही!" : `${IC.checkCircle} सही उत्तर (${String.fromCharCode(65 + item.ans)}): ${item.options[item.ans]}`}</div>
          <div>${item.exp}</div>
        </div>
      `;
    }

    const hintHtml =
      qz.hintsEnabled && qz.hintShown[qz.idx] && item.hint
        ? `<div class="hint-box"><strong>Hint:</strong> ${item.hint}</div>`
        : "";

    const paletteHtml = qz.questions
      .map((_, i) => {
        const cls = i === qz.idx ? "current" : qz.answers[i] !== null ? "answered" : "";
        return `<button class="q-num-btn ${cls}" data-jump="${i}">${i + 1}</button>`;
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
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              <span class="badge badge-blue">${item.subject} • ${item.topic}</span>
              <span class="badge badge-purple">${item.examYear}</span>
              <span class="badge badge-green">${markingInfo}</span>
            </div>
            <h2 style="margin:6px 0 0;font-size:1.08rem;">${qz.label} — प्रश्न ${qz.idx + 1} / ${qz.questions.length}</h2>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            ${timerBadge}
            <button class="btn btn-sm" id="quitQuizBtn">${IC.close} बाहर निकलें</button>
          </div>
        </div>
      </div>

      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:12px;">
          <div style="font-size:1.06rem;font-weight:700;white-space:pre-line;flex:1;min-width:0;">Q${qz.idx + 1}. ${item.q}</div>
          ${qz.hintsEnabled && item.hint ? `<button class="btn btn-sm" id="toggleQuizHintBtn" style="flex-shrink:0;white-space:nowrap;">${qz.hintShown[qz.idx] ? IC.eyeOff + " Hint छिपाएँ" : IC.bulb + " Hint"}</button>` : ""}
        </div>
        ${renderQuestionFigure(item)}
        ${hintHtml}
        ${optionsHtml}
        ${instantFeedbackHtml}

        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-top:16px;">
          <button class="btn" id="prevQBtn" ${qz.idx === 0 ? "disabled" : ""}>${ICON_PREV} पिछला</button>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn" id="clearOptBtn" ${qz.instantFeedback && selected !== null ? "disabled" : ""}>साफ़ करें</button>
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
          <strong>Question Palette (हल किए: ${answeredCount} / ${qz.questions.length})</strong>
          <button class="btn btn-success btn-sm" id="submitQuizBtnTop">${IC.checkCircle} अभी सबमिट करें</button>
        </div>
        <div class="q-palette">${paletteHtml}</div>
      </div>
    `;

    container.querySelectorAll("[data-opt]").forEach((el) => {
      el.addEventListener("click", () => {
        if (qz.instantFeedback && qz.answers[qz.idx] !== null) return;
        qz.answers[qz.idx] = Number(el.getAttribute("data-opt"));
        renderActiveQuiz(container);
      });
    });

    const hBtn = document.getElementById("toggleQuizHintBtn");
    if (hBtn) {
      hBtn.addEventListener("click", () => {
        qz.hintShown[qz.idx] = !qz.hintShown[qz.idx];
        renderActiveQuiz(container);
      });
    }

    container.querySelectorAll("[data-jump]").forEach((b) => {
      b.addEventListener("click", () => {
        qz.idx = Number(b.getAttribute("data-jump"));
        renderActiveQuiz(container);
      });
    });

    const pBtn = document.getElementById("prevQBtn");
    if (pBtn) pBtn.addEventListener("click", () => { if (qz.idx > 0) { qz.idx--; renderActiveQuiz(container); } });
    const nBtn = document.getElementById("nextQBtn");
    if (nBtn) nBtn.addEventListener("click", () => { if (qz.idx < qz.questions.length - 1) { qz.idx++; renderActiveQuiz(container); } });
    document.getElementById("clearOptBtn").addEventListener("click", () => {
      if (qz.instantFeedback && qz.answers[qz.idx] !== null) return;
      qz.answers[qz.idx] = null;
      renderActiveQuiz(container);
    });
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
      if (qz.answers[i] === q.ans) correct++;
      else if (qz.answers[i] !== null) wrong++;
    });

    const rawMarks = correct * qz.marksCorrect - wrong * qz.negMarks;
    const maxMarks = qz.questions.length * qz.marksCorrect;
    const pct = Math.max(0, Math.round((rawMarks / maxMarks) * 100));

    state.progress.hasStarted = true;
    state.progress.lastScore = { pct, label: `${rawMarks.toFixed(2).replace(/\.00$/, "")}/${maxMarks} (${qz.label})` };
    state.progress.quizHistory.push({
      label: qz.label,
      score: correct,
      total: qz.questions.length,
      scoreText: `${rawMarks.toFixed(2).replace(/\.00$/, "")}/${maxMarks} Marks`,
      pct,
      date: new Date().toLocaleDateString("hi-IN")
    });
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
    const marks = correct * qz.marksCorrect - wrong * qz.negMarks;
    const maxMarks = total * qz.marksCorrect;
    const pct = Math.max(0, Math.round((marks / maxMarks) * 100));

    const subHtml = Object.entries(subStats)
      .map(([k, v]) => `<span class="badge badge-blue">${k}: ${v.right}/${v.total}</span>`)
      .join(" ");

    const reviewHtml = qz.questions
      .map((q, i) => {
        const userAns = qz.answers[i];
        const isRight = userAns === q.ans;
        const badgeText = isRight
          ? `सही (+${qz.marksCorrect})`
          : userAns === null
          ? "छोड़ा (0)"
          : `गलत (${qz.negMarks > 0 ? "-" + qz.negMarks : "0"})`;

        const wrongWhyHtml =
          !isRight && userAns !== null && q.wrongReasons && q.wrongReasons[userAns]
            ? `<div class="wrong-reason-box"><strong>आपका चुना विकल्प (${String.fromCharCode(65 + userAns)}) गलत क्यों है:</strong> ${q.wrongReasons[userAns]}</div>`
            : "";

        return `
        <div class="card" style="border-left:5px solid ${isRight ? "var(--success)" : userAns === null ? "var(--text-muted)" : "var(--danger)"};">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
            <div style="flex:1;min-width:0;">
              <span class="badge badge-purple">${q.examTag} (${q.examYear})</span>
              <strong style="display:block;margin-top:4px;white-space:pre-line;">Q${i + 1}. ${q.q}</strong>
            </div>
            <span class="badge ${isRight ? "badge-green" : "badge-red"}" style="flex-shrink:0;">${badgeText}</span>
          </div>
          ${renderQuestionFigure(q)}
          <div style="font-size:0.9rem;">
            ${!isRight && userAns !== null ? `<div>आपका उत्तर: <span style="color:var(--danger);font-weight:700;">(${String.fromCharCode(65 + userAns)}) ${q.options[userAns]}</span></div>` : ""}
            <div>सही उत्तर: <span style="color:var(--success);font-weight:700;">(${String.fromCharCode(65 + q.ans)}) ${q.options[q.ans]}</span>${renderOptionFigure(q, q.ans)}</div>
            ${wrongWhyHtml}
            <div style="margin-top:8px;color:var(--text-muted);background:var(--surface-alt);padding:8px 10px;border-radius:8px;"><strong>सही व्याख्या:</strong> ${q.exp}</div>
          </div>
        </div>
      `;
      })
      .join("");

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

    container.innerHTML = `
      <div class="hero-card">
        <h1 class="title-with-icon" style="margin-top:0;">${IC.award} <span>परिणाम: ${marks.toFixed(2).replace(/\.00$/, "")} / ${maxMarks} Marks (${pct}%)</span></h1>
        <p>सही: <strong>${correct}</strong> | गलत: <strong>${wrong}</strong> | छोड़े गए: <strong>${skipped}</strong> &nbsp;|&nbsp; ${pct >= 33 ? "पासिंग सीमा (33%) से ऊपर!" : "अभी 33% से कम है — कमजोर टॉपिक दोहराएँ!"}</p>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">${subHtml}</div>
        ${statusBannerHtml}
        ${weakTopics.size ? `<div class="callout warn"><strong>दोहराने योग्य टॉपिक:</strong> ${Array.from(weakTopics).join(" • ")}</div>` : ""}
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;">
          <button class="btn btn-primary" id="retakeQuizBtn">${IC.refresh} फिर से टेस्ट दें</button>
          ${qz.chapterId ? `<button class="btn" id="backChapterBtn">${IC.book} अध्याय पर वापस जाएं</button>` : ""}
          <button class="btn" id="backQuizHomeBtn">${IC.sliders} Quiz Builder / अन्य टेस्ट</button>
        </div>
      </div>
      ${reviewHtml}
    `;

    const markRevBtn = document.getElementById("markNeedsRevBtn");
    if (markRevBtn && qz.chapterId) {
      markRevBtn.addEventListener("click", () => {
        state.progress.chapters[qz.chapterId] = "needs_revision";
        saveProgress();
        renderSubjectTree();
        markRevBtn.disabled = true;
        markRevBtn.textContent = "✓ Needs Revision सेट किया गया";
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
      renderQuizHome(container);
    });
  }

  // ==================== FLASHCARDS ====================
  function renderFlashcards(container) {
    const tags = ["ALL", ...Array.from(new Set(window.ITI_FLASHCARDS.map((f) => f.tag)))];
    const list = state.flashcardList;
    if (!list.length) return;
    if (state.flashcardIdx >= list.length) state.flashcardIdx = 0;
    const card = list[state.flashcardIdx];

    container.innerHTML = `
      <div class="card">
        <h1 class="title-with-icon" style="margin-top:0;font-size:1.4rem;">${IC.cards} <span>Active Recall Flashcards (तेज़ रिविज़न)</span></h1>
        <p style="color:var(--text-muted);margin-bottom:10px;">मोबाइल पर कभी भी 5 मिनट में याद करने के लिए। कार्ड पर टैप करके उत्तर देखें।</p>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          ${tags
            .map((t) => {
              const cnt = t === "ALL" ? window.ITI_FLASHCARDS.length : window.ITI_FLASHCARDS.filter((f) => f.tag === t).length;
              return `<button class="btn btn-sm ${state.flashcardTag === t ? "btn-primary" : ""}" data-fc-tag="${t}">${t} (${cnt})</button>`;
            })
            .join("")}
          <button class="btn btn-sm" id="shuffleFcBtn">${IC.shuffle} Shuffle</button>
        </div>
      </div>

      <div class="flashcard-wrap">
        <div class="flashcard" id="flashcardBox" role="button" tabindex="0" aria-label="Flip flashcard">
          <div class="flashcard-side">${card.tag} • कार्ड ${state.flashcardIdx + 1} / ${list.length} (${state.flashcardFlipped ? "उत्तर (Answer)" : "प्रश्न (Question)"})</div>
          <div class="flashcard-text">${state.flashcardFlipped ? card.a : card.q}</div>
          <div class="flashcard-sub">${state.flashcardFlipped ? "अगले कार्ड के लिए नीचे बटन दबाएँ" : "उत्तर देखने के लिए कार्ड पर क्लिक/टैप करें"}</div>
        </div>
        <div class="fc-actions">
          <button class="btn" id="fcPrevBtn">${ICON_PREV} पिछला</button>
          <button class="btn btn-primary" id="fcFlipBtn">${IC.refresh} पलटें (Flip)</button>
          <button class="btn" id="fcNextBtn">अगला ${ICON_NEXT}</button>
        </div>
      </div>
    `;

    container.querySelectorAll("[data-fc-tag]").forEach((b) => {
      b.addEventListener("click", () => {
        const t = b.getAttribute("data-fc-tag");
        state.flashcardTag = t;
        state.flashcardList = t === "ALL" ? [...window.ITI_FLASHCARDS] : window.ITI_FLASHCARDS.filter((f) => f.tag === t);
        state.flashcardIdx = 0;
        state.flashcardFlipped = false;
        renderFlashcards(container);
      });
    });

    document.getElementById("shuffleFcBtn").addEventListener("click", () => {
      state.flashcardList = shuffle(state.flashcardList);
      state.flashcardIdx = 0;
      state.flashcardFlipped = false;
      renderFlashcards(container);
    });

    const flip = () => {
      state.flashcardFlipped = !state.flashcardFlipped;
      renderFlashcards(container);
    };
    const fcBox = document.getElementById("flashcardBox");
    fcBox.addEventListener("click", flip);
    fcBox.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        flip();
      }
    });
    document.getElementById("fcFlipBtn").addEventListener("click", flip);
    document.getElementById("fcPrevBtn").addEventListener("click", () => {
      state.flashcardIdx = (state.flashcardIdx - 1 + list.length) % list.length;
      state.flashcardFlipped = false;
      renderFlashcards(container);
    });
    document.getElementById("fcNextBtn").addEventListener("click", () => {
      state.flashcardIdx = (state.flashcardIdx + 1) % list.length;
      state.flashcardFlipped = false;
      renderFlashcards(container);
    });
  }

  // ==================== MASTER FORMULA CHEAT SHEET ====================
  function renderCheatsheet(container) {
    const cardsHtml = window.ITI_CHEATSHEET.map(
      (sec) => `
      <div class="card">
        <h2 style="margin-top:0;font-size:1.15rem;color:var(--primary);">${sec.title}</h2>
        <div class="table-wrap">
          <table>
            <tbody>
              ${sec.items.map(([k, v]) => `<tr><th style="width:42%;">${k}</th><td><strong>${v}</strong></td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `
    ).join("");

    container.innerHTML = `
      <div class="card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <div>
          <h1 class="title-with-icon" style="margin:0;font-size:1.4rem;">${IC.ruler} <span>Master Formula & Constants Cheat Sheet</span></h1>
          <p style="margin:4px 0 0;color:var(--text-muted);font-size:0.88rem;">परीक्षा से 1 घंटे पहले दोहराने के लिए एक ही पेज पर सभी Least Count, कोण और सूत्र।</p>
        </div>
        <button class="btn btn-primary btn-sm" onclick="window.print()">${IC.print} Print Cheat Sheet</button>
      </div>
      ${cardsHtml}
    `;
  }

  // ==================== SYLLABUS CHECKLIST VIEW ====================
  function renderSyllabus(container) {
    const meta = window.ITI_SYLLABUS.meta;
    const chks = window.ITI_SYLLABUS.officialChecklists;

    function buildChecklistBlock(keyPrefix, title, items) {
      return `
        <div class="card">
          <h3 style="margin-top:0;color:var(--primary);">${title}</h3>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));gap:6px;">
            ${items
              .map((txt, i) => {
                const k = `${keyPrefix}_${i}`;
                const checked = state.progress.checklistChecks[k] ? "checked" : "";
                return `
                  <label style="display:flex;gap:8px;align-items:flex-start;font-size:0.88rem;padding:6px 8px;border-radius:6px;background:var(--surface-alt);cursor:pointer;">
                    <input type="checkbox" data-chk-key="${k}" ${checked} style="margin-top:4px;" />
                    <span>${txt}</span>
                  </label>
                `;
              })
              .join("")}
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="card">
        <h1 class="title-with-icon" style="margin-top:0;font-size:1.4rem;">${IC.listCheck} <span>आधिकारिक DGT / NCVT ITI Fitter सिलेबस रोडमैप</span></h1>
        <p style="font-size:0.9rem;color:var(--text-muted);">
          <strong>ट्रेड:</strong> ${meta.trade} | <strong>योजना:</strong> ${meta.scheme} | <strong>अवधि:</strong> ${meta.duration} | <strong>मानक:</strong> ${meta.revision}
        </p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          ${meta.sources.map((s) => `<a class="btn btn-sm" href="${s.url}" target="_blank" rel="noopener">${s.label}</a>`).join("")}
        </div>
        <div class="callout warn" style="margin-bottom:0;">
          <div class="callout-title">महत्वपूर्ण अंतर (Theory Study vs Official Practical/Exam)</div>
          ये वेब नोट्स केवल अध्ययन और CBT अभ्यास के लिए हैं। वास्तविक वर्कशॉप प्रैक्टिकल और आधिकारिक परीक्षा पात्रता संस्थान व DGT पोर्टल के नियमों से तय होती है।
        </div>
      </div>

      ${buildChecklistBlock("tt1", "Year 1 — Trade Theory (15 मॉड्यूल)", chks.ttYear1)}
      ${buildChecklistBlock("es1", "Employability Skills (11 मॉड्यूल)", chks.esChecklist)}
      ${buildChecklistBlock("wcs1", "Workshop Calculation & Science (17 विषय)", chks.wcsChecklist)}
      ${buildChecklistBlock("ed1", "Engineering Drawing (13 विषय)", chks.edChecklist)}
      ${buildChecklistBlock("pr1", "Year 1 — Trade Practical (वर्कशॉप अभ्यास सूची)", chks.practicalYear1)}
      ${buildChecklistBlock("tt2", "Year 2 — Trade Theory रोडमैप (15 मॉड्यूल — Year 1 के बाद)", chks.ttYear2)}
    `;

    container.querySelectorAll("[data-chk-key]").forEach((cb) => {
      cb.addEventListener("change", () => {
        state.progress.checklistChecks[cb.getAttribute("data-chk-key")] = cb.checked;
        saveProgress();
      });
    });
  }

  // ==================== SETTINGS & REMINDERS ====================
  function getLocalDateStr(d) {
    const dt = d || new Date();
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
  }

  function showStudyWebNotification(rem, isTest) {
    const title = isTest ? "ITI Fitter — Test Study Reminder" : "ITI Fitter — पढ़ाई का समय!";
    const body = rem.message || "आज का एक टॉपिक पढ़ें और 10 CBT प्रश्न हल करें।";
    const opts = {
      body,
      icon: "icons/icon-192.png",
      badge: "icons/icon-192.png",
      tag: "iti-fitter-study-reminder",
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
    const rem = loadReminder();
    if (!rem.enabled) return;
    const now = new Date();
    const day = now.getDay();
    if (!Array.isArray(rem.days) || !rem.days.includes(day)) return;
    const nowHHMM = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    const today = getLocalDateStr(now);
    if (nowHHMM >= (rem.time || "20:00") && rem.lastNotifiedDate !== today) {
      rem.lastNotifiedDate = today;
      saveReminder(rem);
      showStudyWebNotification(rem, false);
      if (state.view === "dashboard") {
        renderDashboard(document.getElementById("mainContent"));
      }
    }
  }

  function startReminderScheduler() {
    checkStudyReminder();
    setInterval(checkStudyReminder, 30000);
  }

  function downloadReminderIcs(rem) {
    const [hh, mm] = (rem.time || "20:00").split(":");
    const now = new Date();
    const ymd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
    const dayCodes = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];
    const byDay = (rem.days && rem.days.length ? rem.days : [0, 1, 2, 3, 4, 5, 6]).map((d) => dayCodes[d]).join(",");
    const safeDesc = (rem.message || "ITI Fitter Revision Time").replace(/[\r\n]/g, " ");
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//ITI Fitter Study Portal//Reminder//EN",
      "BEGIN:VEVENT",
      `UID:iti-fitter-reminder-${Date.now()}@local`,
      `DTSTAMP:${ymd}T000000Z`,
      `DTSTART:${ymd}T${hh}${mm}00`,
      `DURATION:PT15M`,
      `RRULE:FREQ=WEEKLY;BYDAY=${byDay}`,
      "SUMMARY:ITI Fitter — Study & CBT Revision",
      `DESCRIPTION:${safeDesc}`,
      "BEGIN:VALARM",
      "TRIGGER:-PT0M",
      "ACTION:DISPLAY",
      `DESCRIPTION:${safeDesc}`,
      "END:VALARM",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "iti_fitter_study_reminder.ics";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  function renderSettings(container) {
    const themePref = getThemePref();
    const sysTheme = getSystemTheme();
    const shortcuts = loadShortcuts();
    const rem = loadReminder();
    const notifSupported = "Notification" in window;
    const notifPerm = notifSupported ? Notification.permission : "unsupported";
    const dayLabels = ["रवि (Sun)", "सोम (Mon)", "मंगल (Tue)", "बुध (Wed)", "गुरु (Thu)", "शुक्र (Fri)", "शनि (Sat)"];

    const slotRowsHtml = shortcuts
      .map(
        (curView, slotIdx) => `
      <div class="shortcut-slot-row">
        <strong>स्लॉट ${slotIdx + 1} (${slotIdx === 0 ? "1st" : slotIdx === 1 ? "2nd" : slotIdx === 2 ? "3rd" : (slotIdx + 1) + "th"}):</strong>
        <select class="field-select" data-shortcut-slot="${slotIdx}">
          ${SHORTCUT_CATALOG.map((opt) => {
            const usedAt = shortcuts.indexOf(opt.view);
            const suffix = usedAt !== -1 && usedAt !== slotIdx ? ` (स्लॉट ${usedAt + 1} से Swap होगा)` : "";
            return `<option value="${opt.view}" ${opt.view === curView ? "selected" : ""}>${opt.label}${suffix}</option>`;
          }).join("")}
        </select>
      </div>
    `
      )
      .join("");

    container.innerHTML = `
      <div class="card">
        <div style="display:flex;align-items:center;gap:10px;">
          <button class="icon-btn" id="settingsBackBtn" aria-label="वापस जाएं" title="वापस जाएं">${ICON_PREV}</button>
          <h1 class="title-with-icon" style="margin:0;font-size:1.35rem;">${IC.settings} <span>सेटिंग्स (Settings)</span></h1>
        </div>
        <p style="margin:8px 0 0;color:var(--text-muted);font-size:0.9rem;">थीम, शॉर्टकट्स और पढ़ाई रिमाइंडर नोटिफिकेशन को अपनी पसंद से कस्टमाइज़ करें।</p>
      </div>

      <!-- Theme Preference -->
      <div class="card">
        <h2 class="title-with-icon" style="margin-top:0;font-size:1.12rem;">${IC.sun} <span>थीम मोड (Appearance / Theme)</span></h2>
        <p style="font-size:0.86rem;color:var(--text-muted);">
          <strong>System (Auto)</strong> चुनने पर डिवाइस के सिस्टम थीम के हिसाब से Light/Dark अपने-आप बदलता है (अभी सिस्टम: <strong>${sysTheme === "dark" ? "Dark" : "Light"}</strong>)। यदि आप Light या Dark चुनते हैं, तो सिस्टम थीम बदलने पर भी आपका चुना हुआ थीम सेव रहेगा।
        </p>
        <div class="segmented-group" role="group" aria-label="Theme Mode">
          <button class="seg-btn ${themePref === "system" ? "active" : ""}" data-theme-pref="system">${IC.smartphone} System (Auto)</button>
          <button class="seg-btn ${themePref === "light" ? "active" : ""}" data-theme-pref="light">${IC.sun} Light</button>
          <button class="seg-btn ${themePref === "dark" ? "active" : ""}" data-theme-pref="dark">${IC.moon} Dark</button>
        </div>
      </div>

      <!-- Customizable Shortcuts -->
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <h2 class="title-with-icon" style="margin:0;font-size:1.12rem;">${IC.sliders} <span>शॉर्टकट्स कस्टमाइज़ करें (Mobile Bottom Bar & Quick Bar)</span></h2>
          <button class="btn btn-sm" id="resetShortcutsBtn">${IC.refresh} डिफ़ॉल्ट करें</button>
        </div>
        <p style="font-size:0.86rem;color:var(--text-muted);">तय करें कि 1st से 5th स्थान पर कौन-सा शॉर्टकट दिखेगा (duplicate रोकने के लिए पहले से मौजूद शॉर्टकट अपने-आप swap हो जाता है):</p>
        ${slotRowsHtml}
        <div id="shortcutStatusMsg" style="font-size:0.82rem;color:var(--success);margin-top:4px;"></div>
      </div>

      <!-- Optional & Customisable Study Reminder Notifications -->
      <div class="card">
        <h2 class="title-with-icon" style="margin-top:0;font-size:1.12rem;">${IC.bell} <span>पढ़ाई रिमाइंडर नोटिफिकेशन (Optional Study Reminders)</span></h2>
        <p style="font-size:0.86rem;color:var(--text-muted);">रोज़ाना या चुने हुए दिनों पर पढ़ने व अभ्यास के लिए वैकल्पिक रिमाइंडर सेट करें।</p>

        <div class="chip-row" style="align-items:center;">
          <label class="check-chip">
            <input type="checkbox" id="remEnabledChk" ${rem.enabled ? "checked" : ""} />
            <span><strong>Study Reminder चालू रखें (Enable)</strong></span>
          </label>
          <span class="badge ${notifPerm === "granted" ? "badge-green" : notifPerm === "denied" ? "badge-red" : "badge-amber"}" style="padding:5px 10px;">
            Browser Permission: ${notifPerm}
          </span>
        </div>

        <div class="control-grid">
          <label class="field-label">रिमाइंडर समय (Time)
            <input type="time" id="remTimeInp" class="field-input" value="${rem.time}" />
          </label>
          <label class="field-label">रिविज़न फोकस (Target Activity)
            <select id="remFocusSel" class="field-select">
              <option value="mixed" ${rem.focus === "mixed" ? "selected" : ""}>Flashcards / Mixed Revision</option>
              <option value="TT" ${rem.focus === "TT" ? "selected" : ""}>Trade Theory Quiz</option>
              <option value="ES" ${rem.focus === "ES" ? "selected" : ""}>Employability Skills Quiz</option>
              <option value="WCS" ${rem.focus === "WCS" ? "selected" : ""}>WCS + Engg. Drawing Quiz</option>
              <option value="pyq" ${rem.focus === "pyq" ? "selected" : ""}>CBT PYQ Practice Bank</option>
            </select>
          </label>
        </div>

        <label class="field-label" style="margin-top:8px;">कस्टम संदेश (Custom Notification Message)
          <input type="text" id="remMsgInp" class="field-input" value="${rem.message.replace(/"/g, "&quot;")}" />
        </label>

        <div style="margin-top:10px;font-weight:600;font-size:0.86rem;">दिन चुनें (Repeat Days):</div>
        <div class="chip-row">
          ${dayLabels
            .map(
              (lbl, dIdx) => `
            <label class="check-chip">
              <input type="checkbox" data-rem-day="${dIdx}" ${rem.days.includes(dIdx) ? "checked" : ""} />
              <span>${lbl}</span>
            </label>
          `
            )
            .join("")}
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;">
          <button class="btn btn-primary btn-sm" id="remSaveBtn">${IC.checkCircle} रिमाइंडर सेव करें</button>
          <button class="btn btn-sm" id="remTestBtn">${IC.bell} Test Notification भेजें</button>
          <button class="btn btn-sm" id="remIcsBtn">${IC.download} Phone Calendar (.ics) अलार्म डाउनलोड</button>
        </div>
        <div id="remStatusMsg" style="font-size:0.83rem;color:var(--success);margin-top:8px;"></div>
        <div class="callout tip" style="margin-top:12px;margin-bottom:0;">
          <strong>सुझाव:</strong> Browser Notification तब दिखता है जब ऐप/ब्राउज़र खुला या सक्रिय हो। यदि ऐप बंद रहने पर भी पक्का मोबाइल अलार्म चाहिए, तो ऊपर दिए <strong>Phone Calendar (.ics)</strong> बटन से एक बार अपने फोन कैलेंडर में जोड़ लें।
        </div>
      </div>

      <!-- Offline Diagram Cache -->
      <div class="card">
        <h2 class="title-with-icon" style="margin-top:0;font-size:1.12rem;">${IC.download} <span>ऑफ़लाइन डायग्राम कैश (Offline Diagrams)</span></h2>
        <p style="font-size:0.86rem;color:var(--text-muted);">
          सभी प्रश्न बैंक और PYQ डायग्राम (~2.1 MB) को एक साथ अपने डिवाइस में सेव करें ताकि बिना इंटरनेट भी हर चित्र तुरंत दिखे।
        </p>
        <div class="progress-row" style="margin-bottom:6px;">
          <span id="offlineMediaStatusText">जाँच हो रही है...</span>
          <strong id="offlineMediaPct">0%</strong>
        </div>
        <div class="progress-track" style="margin-bottom:12px;">
          <div id="offlineMediaBar" class="progress-fill" style="width: 0%"></div>
        </div>
        <button class="btn btn-primary btn-sm" id="cacheAllDiagramsBtn">${IC.download} सभी Diagrams Offline सेव करें</button>
      </div>
    `;

    // Back button
    const backBtn = document.getElementById("settingsBackBtn");
    if (backBtn) backBtn.addEventListener("click", leaveSettings);

    // Theme listeners
    container.querySelectorAll("[data-theme-pref]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setThemePref(btn.getAttribute("data-theme-pref"));
        renderSettings(container);
      });
    });

    // Shortcuts listeners (prevent duplicates by auto-swapping slots)
    container.querySelectorAll("[data-shortcut-slot]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const idx = Number(sel.getAttribute("data-shortcut-slot"));
        const next = loadShortcuts();
        const prevVal = next[idx];
        const newVal = sel.value;
        const dupIdx = next.indexOf(newVal);
        let note = "✅ शॉर्टकट अपडेट हो गया!";
        if (dupIdx !== -1 && dupIdx !== idx) {
          next[dupIdx] = prevVal;
          note = `🔄 Duplicate रोकने के लिए स्लॉट ${idx + 1} और स्लॉट ${dupIdx + 1} आपस में बदल दिए गए।`;
        }
        next[idx] = newVal;
        saveShortcuts(next);
        renderMobileBottomNav();
        renderSettings(container);
        const sMsg = document.getElementById("shortcutStatusMsg");
        if (sMsg) sMsg.textContent = note;
      });
    });
    document.getElementById("resetShortcutsBtn").addEventListener("click", () => {
      saveShortcuts([...DEFAULT_SHORTCUTS]);
      renderMobileBottomNav();
      renderSettings(container);
    });

    // Reminder listeners
    function collectRemFromForm() {
      const days = [];
      container.querySelectorAll("[data-rem-day]").forEach((cb) => {
        if (cb.checked) days.push(Number(cb.getAttribute("data-rem-day")));
      });
      return {
        ...loadReminder(),
        enabled: document.getElementById("remEnabledChk").checked,
        time: document.getElementById("remTimeInp").value || "20:00",
        focus: document.getElementById("remFocusSel").value,
        message: document.getElementById("remMsgInp").value.trim() || getDefaultReminder().message,
        days: days.length ? days : [0, 1, 2, 3, 4, 5, 6]
      };
    }

    document.getElementById("remEnabledChk").addEventListener("change", async (e) => {
      if (e.target.checked && "Notification" in window && Notification.permission === "default") {
        try { await Notification.requestPermission(); } catch {}
      }
      const next = collectRemFromForm();
      saveReminder(next);
      renderSettings(container);
    });

    document.getElementById("remSaveBtn").addEventListener("click", async () => {
      const next = collectRemFromForm();
      if (next.enabled && "Notification" in window && Notification.permission === "default") {
        try { await Notification.requestPermission(); } catch {}
      }
      next.lastNotifiedDate = "";
      next.dismissedDate = "";
      saveReminder(next);
      const msg = document.getElementById("remStatusMsg");
      if (msg) msg.textContent = "✅ रिमाइंडर सेटिंग सेव हो गई!";
      checkStudyReminder();
    });

    document.getElementById("remTestBtn").addEventListener("click", async () => {
      const next = collectRemFromForm();
      if ("Notification" in window && Notification.permission === "default") {
        try { await Notification.requestPermission(); } catch {}
      }
      const sent = showStudyWebNotification(next, true);
      const msg = document.getElementById("remStatusMsg");
      if (msg) {
        msg.textContent = sent
          ? "🔔 Test notification भेजा गया!"
          : "⚠️ Browser notification अनुमति नहीं मिली — ऐप के अंदर डैशबोर्ड पर इन-ऐप रिमाइंडर बैनर काम करेगा (या .ics कैलेंडर अलार्म उपयोग करें)।";
      }
    });

    document.getElementById("remIcsBtn").addEventListener("click", () => {
      const next = collectRemFromForm();
      saveReminder(next);
      downloadReminderIcs(next);
    });

    // Offline media status & manual cache button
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
        btnEl.textContent = st.cached >= st.total ? "100% Offline Ready" : "सभी Diagrams Offline सेव करें";
      }
    }

    refreshOfflineMediaUI();
    const cacheBtn = document.getElementById("cacheAllDiagramsBtn");
    if (cacheBtn) {
      cacheBtn.addEventListener("click", async () => {
        cacheBtn.disabled = true;
        cacheBtn.textContent = "सेव हो रहा है...";
        await precacheAllDiagrams((done, total) => {
          const txtEl = document.getElementById("offlineMediaStatusText");
          const pctEl = document.getElementById("offlineMediaPct");
          const barEl = document.getElementById("offlineMediaBar");
          const pct = total ? Math.round((done / total) * 100) : 100;
          if (txtEl) txtEl.textContent = `डाउनलोड हो रहा है: ${done} / ${total}`;
          if (pctEl) pctEl.textContent = `${pct}%`;
          if (barEl) barEl.style.width = `${pct}%`;
        });
        await refreshOfflineMediaUI();
      });
    }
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
        isRestoringHistory = true;
        try { history.back(); } catch {}
        setTimeout(() => { isRestoringHistory = false; }, 0);
      }
    }

    if (openMobBtn && box) {
      openMobBtn.addEventListener("click", (e) => {
        e.stopPropagation();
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

    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        drop.classList.add("hidden");
        return;
      }
      const matches = [];
      Object.values(window.ITI_NOTES).forEach((note) => {
        const hay = `${note.title} ${note.summary} ${note.sections.map((s) => s.heading + " " + s.html.replace(/<[^>]+>/g, " ")).join(" ")}`.toLowerCase();
        if (hay.includes(q)) {
          matches.push({ id: note.id, title: note.title, sub: note.subject });
        }
      });

      if (!matches.length) {
        drop.innerHTML = `<div class="search-item"><div class="search-item-title">कोई परिणाम नहीं मिला</div></div>`;
      } else {
        drop.innerHTML = matches
          .slice(0, 8)
          .map(
            (m) => `
          <div class="search-item" data-search-ch="${m.id}">
            <div class="search-item-title">${m.title}</div>
            <div class="search-item-meta">${m.sub}</div>
          </div>
        `
          )
          .join("");
        drop.querySelectorAll("[data-search-ch]").forEach((el) => {
          el.addEventListener("click", () => {
            const chId = el.getAttribute("data-search-ch");
            input.value = "";
            if (box) box.classList.remove("mobile-open");
            drop.classList.add("hidden");
            openChapter(chId);
          });
        });
      }
      drop.classList.remove("hidden");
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

  const MEDIA_CACHE_NAME = "iti-fitter-media-v1";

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
      return;
    }
    try {
      const cache = await caches.open(MEDIA_CACHE_NAME);
      const missing = [];
      let done = 0;
      for (const u of urls) {
        if (await cache.match(u, { ignoreSearch: true })) done++;
        else missing.push(u);
      }
      if (onProgress) onProgress(done, urls.length);

      const BATCH = 8;
      for (let i = 0; i < missing.length; i += BATCH) {
        const slice = missing.slice(i, i + BATCH);
        await Promise.allSettled(
          slice.map(async (u) => {
            const res = await fetch(u, { cache: "no-cache" });
            if (res && res.status === 200) {
              await cache.put(u, res);
            }
          })
        );
        done = Math.min(urls.length, done + slice.length);
        if (onProgress) onProgress(done, urls.length);
      }
    } catch (err) {
      console.warn("Diagram precache skipped:", err);
    }
  }

  function setupPWA() {
    if ("serviceWorker" in navigator && (location.protocol === "http:" || location.protocol === "https:")) {
      navigator.serviceWorker.register("./sw.js").catch((err) => {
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

  function copyProgressSummary() {
    const all = getAllChaptersFlat();
    const done = all.filter((c) => ["practised", "mastered"].includes(state.progress.chapters[c.id])).map((c) => c.title);
    const learning = all.filter((c) => state.progress.chapters[c.id] === "learning").map((c) => c.title);
    const pending = all.filter((c) => !["practised", "mastered", "learning"].includes(state.progress.chapters[c.id])).map((c) => c.title);
    const nextRec = getNextTopicRecommendation();

    const txt = [
      "=== ITI Fitter Study Progress Summary ===",
      `Date: ${new Date().toLocaleDateString("en-IN")}`,
      `Completed/Practised (${done.length}): ${done.join(", ") || "None"}`,
      `Currently Learning (${learning.length}): ${learning.join(", ") || "None"}`,
      `Pending (${pending.length}): ${pending.slice(0, 6).join(", ")}${pending.length > 6 ? "..." : ""}`,
      `Last CBT Score: ${state.progress.lastScore ? state.progress.lastScore.label + " (" + state.progress.lastScore.pct + "%)" : "Not attempted"}`,
      `Next Topic Ready: ${nextRec ? nextRec.title : "All Completed"}`
    ].join("\n");

    const msgEl = document.getElementById("summaryStatusMsg");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => {
        if (msgEl) msgEl.textContent = "✅ Progress Summary क्लिपबोर्ड पर कॉपी हो गया!";
      });
    } else {
      if (msgEl) msgEl.textContent = txt;
    }
  }

  function exportProgressJson() {
    const blob = new Blob([JSON.stringify(state.progress, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "iti_fitter_progress_backup.json";
    a.click();
    URL.revokeObjectURL(a.href);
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
    document.getElementById("sidebar").classList.add("open");
    document.getElementById("sidebarBackdrop").classList.remove("hidden");
    setMenuToggleUI(true);
    syncOverlayLock();
    pushNavHistory({ view: state.view, chapterId: state.currentChapterId, quizActive: Boolean(state.quiz), overlay: "sidebar" });
  }

  function closeMobileSidebar(popHistory) {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebarBackdrop").classList.add("hidden");
    setMenuToggleUI(false);
    syncOverlayLock();
    if (popHistory && history.state && history.state.overlay === "sidebar") {
      isRestoringHistory = true;
      try { history.back(); } catch {}
      setTimeout(() => { isRestoringHistory = false; }, 0);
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
    document.getElementById("photoModal").classList.add("hidden");
    syncOverlayLock();
    if (popHistory && history.state && history.state.overlay === "modal") {
      isRestoringHistory = true;
      try { history.back(); } catch {}
      setTimeout(() => { isRestoringHistory = false; }, 0);
    }
  }

  function setupBackHandler() {
    window.addEventListener("popstate", (e) => {
      if (isRestoringHistory) return;

      const modal = document.getElementById("photoModal");
      const searchBox = document.getElementById("topbarSearchBox");
      const sidebar = document.getElementById("sidebar");

      // Priority 1: Close any open UI overlay without changing main screen
      if (modal && !modal.classList.contains("hidden")) {
        modal.classList.add("hidden");
        syncOverlayLock();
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
          openChapter(target.chapterId);
        } else if (target.view === "quiz" && target.quizActive && state.quiz) {
          state.view = "quiz";
          setActiveNavTabs();
          renderSubjectTree();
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
    initTheme();
    setupPWA();
    renderMobileBottomNav();
    startReminderScheduler();
    updateSidebarProgress();
    renderSubjectTree();
    setupSearch();
    setupBackHandler();

    document.getElementById("themeToggleBtn").addEventListener("click", toggleTheme);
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
    fastBtn.setAttribute("aria-pressed", "false");
    fastBtn.addEventListener("click", () => {
      state.fastTrackMode = !state.fastTrackMode;
      document.body.classList.toggle("fast-track", state.fastTrackMode);
      fastBtn.classList.toggle("active", state.fastTrackMode);
      fastBtn.setAttribute("aria-pressed", state.fastTrackMode ? "true" : "false");
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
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
      if (state.view === "flashcards" && !e.target.closest("input, textarea, select")) {
        const list = state.flashcardList;
        if (!list.length) return;
        if (e.key === "ArrowLeft") {
          state.flashcardIdx = (state.flashcardIdx - 1 + list.length) % list.length;
          state.flashcardFlipped = false;
          renderFlashcards(document.getElementById("mainContent"));
        } else if (e.key === "ArrowRight") {
          state.flashcardIdx = (state.flashcardIdx + 1) % list.length;
          state.flashcardFlipped = false;
          renderFlashcards(document.getElementById("mainContent"));
        }
      }
    });

    document.querySelectorAll(".nav-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchView(btn.getAttribute("data-view"));
        closeMobileSidebar(false);
      });
    });

    document.getElementById("menuToggleBtn").addEventListener("click", toggleMobileSidebar);
    document.getElementById("sidebarBackdrop").addEventListener("click", () => closeMobileSidebar(true));

    document.getElementById("closePhotoModalBtn").addEventListener("click", () => closePhotoModal(true));
    document.getElementById("photoModal").addEventListener("click", (e) => {
      if (e.target.id === "photoModal") closePhotoModal(true);
    });

    replaceNavHistory({ view: "dashboard", chapterId: null, quizActive: false, overlay: null });

    // Handle PWA App Icon Shortcuts (?view=... & optional ?preset=...)
    const params = new URLSearchParams(window.location.search);
    const initialView = params.get("view");
    const initialPreset = params.get("preset");
    const validViews = new Set(["dashboard", "qbank", "pyqbank", "quiz", "flashcards", "cheatsheet", "syllabus", "settings", "notes-current"]);

    if (initialPreset === "FULL_MOCK") {
      startPresetQuiz("FULL_MOCK");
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
