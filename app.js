(function () {
  "use strict";

  const STORAGE_KEY = "iti_fitter_progress_v2";
  const THEME_KEY = "iti_fitter_theme_v1";
  const SHORTCUTS_KEY = "iti_fitter_shortcuts_v1";
  const REMINDER_KEY = "iti_fitter_reminder_v1";
  const PREFS_KEY = "iti_fitter_prefs_v1";
  const YEAR_FILTER_KEY = "iti_fitter_year_v1";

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
  const APP_VERSION = "v48";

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

  function getDefaultPrefs() {
    return {
      defaultStudyMode: "remember", // remember | normal | exam
      lastExamMode: false,
      examHideDetail: false,
      autoMarkReadOnNext: true,
      notesFontSize: "normal", // small | normal | large
      quizDefaultSource: "official", // official | pyq | all
      quizDefaultMarks: 2,
      quizDefaultHints: true,
      quizDefaultInstant: false
    };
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
  }

  function applyQuizDefaultsToBuilder(prefs) {
    const p = prefs || loadPrefs();
    state.builder.source = p.quizDefaultSource || "official";
    state.builder.marksCorrect = Number(p.quizDefaultMarks) || 2;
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

  function getQuestionBank() {
    return [...(window.ITI_QUIZZES || []), ...(window.ITI_OFFICIAL_AITT || [])];
  }

  function getPyqBank() {
    return [...(window.ITI_PYQ_BANK || [])];
  }

  function getQuizBuilderBank(source) {
    let pool = [];
    if (source === "pyq") pool = dedupeQuestions(getPyqBank());
    else if (source === "all") pool = dedupeQuestions([...getQuestionBank(), ...getPyqBank()]);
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
    if (!q.img) return "";
    return `<div class="q-figure-wrap"><img class="q-figure-img" src="${q.img}" alt="Question diagram" decoding="async" onerror="window.handleDiagramError && window.handleDiagramError(this, '${q.img}')" onclick="window.openImageZoom && window.openImageZoom('${q.img}', 'Question Diagram')" /></div>`;
  }

  function renderOptionFigure(q, oi, allowZoom) {
    if (!q.optionImgs || !q.optionImgs[oi]) return "";
    const src = q.optionImgs[oi];
    const safeSrc = escapeHtml(src);
    const jsSrc = src.replace(/'/g, "\\'");
    const lbl = `Option ${String.fromCharCode(65 + oi)}`;
    const zoomAttr = allowZoom
      ? ` data-zoomable="1" onclick="event.stopPropagation(); window.openImageZoom && window.openImageZoom('${jsSrc}', '${lbl} Diagram')"`
      : "";
    return `<img class="opt-figure-img" src="${safeSrc}" alt="${lbl}" decoding="async" onerror="window.handleDiagramError && window.handleDiagramError(this, '${jsSrc}')"${zoomAttr} />`;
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
      chapters: [], // empty = all chapters in selected subjects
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
    flashcardFilterMode: "all", // all | due | review | starred | known
    flashcardBrowseMode: false,
    flashcardSearch: "",
    flashcardOrderIds: null,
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
      lastSubSectionId: null,
      chapters: map,
      subSections: {},
      flashcards: {},
      flashcardStars: {},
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
      const firstSubs = getChapterSubSections(all[0].id);
      return !state.fastTrackMode && firstSubs.length
        ? { ...all[0], subSectionId: firstSubs[0].id, subTitle: firstSubs[0].title }
        : { ...all[0], subSectionId: null, subTitle: null };
    }
    if (!state.fastTrackMode) {
      const curChId = state.view === "notes" ? state.currentChapterId : null;
      const curSubId = state.view === "notes" ? state.currentSubSectionId : null;
      for (const ch of all) {
        const chSt = state.progress.chapters[ch.id] || "not_started";
        if (chSt === "practised" || chSt === "mastered") continue;
        const subs = getChapterSubSections(ch.id);
        if (subs.length) {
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
    if (!val || val === "none") delete state.progress.subSections[key];
    else state.progress.subSections[key] = val;
    state.progress.hasStarted = true;
    saveProgress();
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
      syncHeaderBrandSub();
      renderSubjectTree();
      updateSidebarProgress();
    } else if (hasY1Target && !hasY2Target && state.yearFilter === "y2" && chList.length) {
      state.yearFilter = "y1";
      saveYearFilter("y1");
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
    if (viewName === "notes-current") {
      const chId = state.progress.lastChapterId || state.currentChapterId || "tt_1_safety";
      const subId = state.fastTrackMode ? null : state.progress.lastSubSectionId || null;
      openChapter(chId, subId);
      return;
    }
    if (!isRestoringHistory && !confirmLeaveActiveQuiz(viewName)) return;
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
    else if (viewName === "quiz") renderQuizHome(main);
    else if (viewName === "flashcards") renderFlashcards(main);
    else if (viewName === "cheatsheet") renderCheatsheet(main);
    else if (viewName === "syllabus") renderSyllabus(main);
    else if (viewName === "settings") renderSettings(main);

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openChapter(chapterId, subSectionId) {
    closeKebabMenu();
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
    renderChapter(document.getElementById("mainContent"), chapterId, resolvedSubId);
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

    const primaryCtaHtml = !state.progress.hasStarted
      ? `<button class="btn btn-primary" data-open-ch="${all[0].id}" data-open-sub="${nextTopic.subSectionId || ""}">${IC.play} Get Started — शुरू करें (${nextTopic.subTitle || all[0].title})</button>`
      : `<button class="btn btn-primary" data-open-ch="${nextTopic.id}" data-open-sub="${nextTopic.subSectionId || ""}">${IC.zap} Next Topic Ready — ${nextTopic.subTitle || nextTopic.title}</button>`;

    const resumeCtaHtml =
      state.progress.hasStarted && lastCh && (lastCh.id !== nextTopic.id || (state.progress.lastSubSectionId || null) !== (nextTopic.subSectionId || null))
        ? `<button class="btn" data-open-ch="${lastCh.id}" data-open-sub="${state.fastTrackMode ? "" : (state.progress.lastSubSectionId || "")}">${IC.book} जारी रखें: ${lastCh.title}</button>`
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
    const totalPyqCount = getPyqBank().length;
    const yrLabel = getYearModeLabel();
    const dashHeading =
      state.yearFilter === "y2"
        ? "ITI Fitter Year 2 CBT — संपूर्ण अध्ययन व परीक्षा तैयारी"
        : state.yearFilter === "mix"
          ? "ITI Fitter (Year 1 + Year 2) — संपूर्ण अध्ययन पोर्टल"
          : "ITI Fitter Year 1 CBT — संपूर्ण अध्ययन व परीक्षा तैयारी";
    const toolShortcutId = state.yearFilter === "y2" ? "tt2_2_precision_surface" : "tt_5_micrometer";
    const toolShortcutLbl = state.yearFilter === "y2" ? "Sine Bar, Lapping &amp; Honing (Year 2)" : "Micrometer (0.01 mm LC &amp; Simulator)";
    const mockBtnTitle = state.yearFilter === "y2" ? "Year 2 Practice Mock Test" : "75-प्रश्न Full CBT Mock Test";
    const sprintTitle =
      state.yearFilter === "y2"
        ? "7-Day Year 2 Exam Sprint Plan"
        : state.yearFilter === "mix"
          ? "14-Day Combined (Year 1 + Year 2) Study Plan"
          : "7-Day Year 1 Fast-Track Exam Sprint Plan";
    const rem = loadReminder();
    const todayStr = getLocalDateStr();
    const showRemBanner = rem.enabled && rem.lastNotifiedDate === todayStr && rem.dismissedDate !== todayStr;
    const reminderBannerHtml = showRemBanner
      ? `
      <div class="reminder-banner">
        <div>
          <strong style="display:flex;align-items:center;gap:6px;">${IC.bell} पढ़ाई रिमाइंडर (Study Reminder)</strong>
          <div style="font-size:0.88rem;margin-top:2px;">${escapeHtml(rem.message)}</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-sm btn-primary" id="remStartActionBtn">${IC.play} अभी शुरू करें</button>
          <button class="btn btn-sm" id="remDismissBtn">ठीक है (Dismiss)</button>
        </div>
      </div>
    `
      : "";

    container.innerHTML = `
      ${reminderBannerHtml}
      <section class="hero-card">
        <span class="badge badge-amber" style="margin-bottom:8px;">DGT / NCVT ITI Fitter (NSQF Level 4) — ${yrLabel}</span>
        <h1>${dashHeading}</h1>
        <p>सरल हिंदी + अंग्रेज़ी नोट्स, डायग्राम, आधिकारिक <strong>NIMI / AITT प्रश्न बैंक</strong>, कस्टम CBT क्विज़ और ऑफ़लाइन फ्लैशकार्ड।</p>
        <div class="hero-cta-row" style="display:flex;flex-wrap:wrap;gap:10px;">
          ${primaryCtaHtml}
          ${resumeCtaHtml}
          <button class="btn btn-accent" id="dashQBankBtn">${IC.library} Official Question Bank (${totalBankCount})</button>
          <button class="btn" id="dashPyqBankBtn">${IC.library} CBT PYQ Bank (${totalPyqCount})</button>
          <button class="btn" id="dashCustomQuizBtn">${IC.sliders} Custom Quiz Builder</button>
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
            <button class="btn" data-open-ch="${toolShortcutId}">${IC.ruler} ${toolShortcutLbl}</button>
            <button class="btn" id="dashStartMockBtn">${IC.award} ${mockBtnTitle}</button>
            <button class="btn" id="dashCheatBtn">${IC.noteDoc} Master Formula Cheat Sheet</button>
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
    document.getElementById("dashQBankBtn").addEventListener("click", () => switchView("qbank"));
    document.getElementById("dashPyqBankBtn").addEventListener("click", () => switchView("pyqbank"));
    document.getElementById("dashCustomQuizBtn").addEventListener("click", () => switchView("quiz"));
    const remStartBtn = document.getElementById("remStartActionBtn");
    if (remStartBtn) {
      remStartBtn.addEventListener("click", () => {
        const curRem = loadReminder();
        curRem.dismissedDate = getLocalDateStr();
        saveReminder(curRem);
        if (curRem.focus === "pyq") switchView("pyqbank");
        else if (curRem.focus === "TT" || curRem.focus === "ES") {
          startPresetQuiz(state.yearFilter === "y2" ? `Y2_${curRem.focus}` : curRem.focus);
        } else if (curRem.focus === "WCS") {
          startPresetQuiz(state.yearFilter === "y2" ? "Y2_WCS" : "WCS");
        } else switchView("flashcards");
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
    const filteredBank = filterByYearMode(getQuestionBank(), getQuestionYear);
    const yrLabel = getYearModeLabel();
    renderBankView(container, {
      bank: filteredBank,
      filterState: state.qbankFilter,
      title: `Official NIMI & AITT Question Bank (${yrLabel})`,
      subtitleHtml: (n) =>
        `चुने गए सत्र (<strong>${yrLabel}</strong>) के <strong>${n}</strong> प्रश्न — परीक्षा वर्ष/स्रोत टैग, Hint और व्याख्या सहित। (सभी प्रश्न देखने के लिए साइडबार में Mix चुनें)`,
      yearLabel: "परीक्षा वर्ष / स्रोत (Exam Year)",
      yearAllLabel: "सभी वर्ष / NIMI QB",
      quizPrefix: `Question Bank (${yrLabel})`,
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
    const years = ["ALL", ...Array.from(new Set(bank.map((q) => q.examYear)))];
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

    function getFiltered() {
      const s = f.search.trim().toLowerCase();
      return bank.filter((q) => {
        if (f.subject !== "ALL" && q.subject !== f.subject) return false;
        const dispTopic = getBankDisplayTopic(q);
        if (f.topic !== "ALL" && dispTopic !== f.topic) return false;
        if (f.year !== "ALL" && q.examYear !== f.year) return false;
        if (s) {
          const hay = `${q.q} ${q.topic} ${dispTopic} ${q.examTag} ${q.options.join(" ")} ${q.exp}`.toLowerCase();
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
                    ? `<div style="font-size:0.82rem;color:${isAns ? "var(--success)" : "var(--text-muted)"};margin-top:3px;">${escapeHtml(q.wrongReasons[oi])}</div>`
                    : "";
                  return `
                    <div class="quiz-option ${cls}" style="cursor:default;flex-direction:column;gap:2px;">
                      <div class="opt-row"><strong class="opt-letter">(${String.fromCharCode(65 + oi)})</strong><span class="opt-text">${escapeHtml(opt)}${renderOptionFigure(q, oi, true)}</span></div>
                      ${reasonTxt}
                    </div>
                  `;
                })
                .join("");

              return `
                <div class="card">
                  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
                    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">
                      <span class="badge badge-blue">${escapeHtml(q.subject)} • ${escapeHtml(getBankDisplayTopic(q))}</span>
                      <span class="meta-pill-muted">${escapeHtml(q.examYear)} • ${escapeHtml(q.examTag)}</span>
                    </div>
                    <span style="font-size:0.78rem;color:var(--text-muted);">#${startIdx + idx + 1}</span>
                  </div>
                  <div style="font-weight:700;font-size:1rem;margin-bottom:10px;white-space:pre-line;">${escapeHtml(q.q)}</div>
                  ${renderQuestionFigure(q)}
                  ${isHint && q.hint ? `<div class="hint-box"><strong>Hint:</strong> ${escapeHtml(q.hint)}</div>` : ""}
                  ${optsHtml}
                  ${isRev ? `<div class="callout tip" style="margin-bottom:8px;"><strong>विस्तृत व्याख्या:</strong> ${escapeHtml(q.exp)}</div>` : ""}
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
      ? `<span class="badge badge-purple">Detailed Topic</span>`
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
      footerNavHtml = `
        <div class="chapter-footer-nav">
          ${prevCh ? `<button class="btn" id="prevChBtn">${ICON_PREV} पिछला: ${prevCh.title}</button>` : ""}
          ${nextCh ? `<button class="btn btn-primary" id="nextChBtn" style="${!prevCh ? "margin-left:auto;" : ""}">अगला: ${nextCh.title} ${ICON_NEXT}</button>` : ""}
        </div>
      `;
    }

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

      ${footerNavHtml}
    `;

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
      const quizSubset = shuffle(chapterPool).slice(0, CHAPTER_QUIZ_MAX_QS);
      launchQuizWithConfig({
        questions: quizSubset,
        label: `${note.title} — Chapter Quiz`,
        chapterId,
        timerOn: true,
        timerMin: Math.max(10, quizSubset.length),
        marksCorrect: 2,
        negMarks: 0,
        hintsEnabled: true,
        instantFeedback: false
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
    if (nextCh) {
      document.getElementById("nextChBtn")?.addEventListener("click", () => {
        if (isSubView && activeSub && loadPrefs().autoMarkReadOnNext) {
          setSubSectionState(chapterId, activeSub.id, "done");
        }
        openChapter(nextCh.id, null);
      });
    }

    if (chapterId === "tt_4_calipers") mountVernierSimulator();
    if (chapterId === "tt_5_micrometer") mountMicrometerSimulator();
    if (chapterId === "tt_6_marking") mountBevelProtractorSimulator();
  }

  function mountVernierSimulator() {
    const mount = document.getElementById("vernierSimMount");
    if (!mount) return;
    mount.innerHTML = `
      <div class="sim-box">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
          <strong>🧮 Interactive Vernier Caliper Practice (LC = 0.02 mm)</strong>
          <button type="button" class="btn btn-sm" id="vRandomBtn">🎲 Random Practice</button>
        </div>
        <div id="vLiveSvgWrap" style="background:#ffffff;border:1px solid var(--border);border-radius:10px;padding:8px;margin-bottom:10px;overflow-x:auto;"></div>
        <div class="sim-controls">
          <label>Main Scale Reading (MSR mm):
            <input type="range" id="vMsrInput" min="0" max="60" value="24" />
            <span id="vMsrVal">24 mm</span>
          </label>
          <label>Vernier Scale Division (VSD 0–49):
            <input type="range" id="vVsrInput" min="0" max="49" value="15" />
            <span id="vVsrVal">15</span>
          </label>
          <label>Zero Error (mm):
            <select id="vZeroSelect" class="status-select">
              <option value="0">No Zero Error (0.00)</option>
              <option value="0.04">+0.04 mm (Positive)</option>
              <option value="-0.04">-0.04 mm (Negative)</option>
            </select>
          </label>
        </div>
        <div class="sim-output" id="vCalcOut">Observed = 24 + (15 × 0.02) = 24.30 mm</div>
      </div>
    `;
    const msrEl = document.getElementById("vMsrInput");
    const vsrEl = document.getElementById("vVsrInput");
    const zeEl = document.getElementById("vZeroSelect");
    const svgWrap = document.getElementById("vLiveSvgWrap");

    function drawLiveVernier(m, v) {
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
        const h = isTen ? 22 : (isFive ? 15 : 10);
        const isMsr = i === m;
        const isMatch = i === matchMm;
        const col = isMatch ? "#dc2626" : (isMsr ? "#15803d" : "#0f172a");
        mainTicks += `<line x1="${x.toFixed(1)}" y1="54" x2="${x.toFixed(1)}" y2="${54 - h}" stroke="${col}" stroke-width="${isMatch || isMsr ? 2 : (isTen ? 1.5 : 0.9)}"/>`;
        if (isTen) {
          mainTicks += `<text x="${x.toFixed(1)}" y="24" text-anchor="middle" font-size="9" font-weight="700" fill="#1e293b">${i}</text>`;
        }
      }

      let vTicks = "";
      for (let k = 0; k <= 50; k++) {
        const x = vZeroX + k * 0.98 * pxPerMm;
        const isMajor = k % 5 === 0;
        const isMatch = k === v;
        const h = isMajor ? 18 : 11;
        const col = isMatch ? "#dc2626" : (k === 0 ? "#15803d" : "#1e293b");
        vTicks += `<line x1="${x.toFixed(1)}" y1="60" x2="${x.toFixed(1)}" y2="${60 + h}" stroke="${col}" stroke-width="${isMatch || k === 0 ? 2 : (isMajor ? 1.3 : 0.8)}"/>`;
        if (k % 10 === 0) {
          vTicks += `<text x="${x.toFixed(1)}" y="92" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e293b">${k}</text>`;
        }
      }

      const matchX = vZeroX + v * 0.98 * pxPerMm;
      svgWrap.innerHTML = `
        <svg viewBox="0 0 580 124" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto;display:block;margin:0 auto;">
          <rect x="14" y="10" width="552" height="44" rx="4" fill="#f1f5f9" stroke="#334155" stroke-width="1.5"/>
          <text x="22" y="21" font-size="8" font-weight="700" fill="#475569">Main Scale (mm)</text>
          ${mainTicks}
          <rect x="${(vZeroX - 10).toFixed(1)}" y="60" width="${(50 * 0.98 * pxPerMm + 22).toFixed(1)}" height="42" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.5"/>
          ${vTicks}
          <line x1="${vZeroX.toFixed(1)}" y1="53" x2="${vZeroX.toFixed(1)}" y2="62" stroke="#15803d" stroke-width="2" stroke-dasharray="2,2"/>
          <line x1="${matchX.toFixed(1)}" y1="30" x2="${matchX.toFixed(1)}" y2="82" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3,2"/>
          <text x="290" y="116" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Green = 0 mark (MSR: ${m} mm) | Red = Coinciding VSD (${v} × 0.02 = ${(v * 0.02).toFixed(2)} mm)</text>
        </svg>
      `;
    }

    function updateV() {
      const m = Number(msrEl.value);
      const v = Number(vsrEl.value);
      const z = Number(zeEl.value);
      document.getElementById("vMsrVal").textContent = `${m} mm`;
      document.getElementById("vVsrVal").textContent = `${v}`;
      const observed = m + v * 0.02;
      const corrected = observed - z;
      const zeroTxt = z === 0 ? "" : ` | Zero Error (${z > 0 ? "+" : ""}${z.toFixed(2)}) सुधार के बाद: <strong>${corrected.toFixed(2)} mm</strong>`;
      document.getElementById("vCalcOut").innerHTML = `Observed = ${m} + (${v} × 0.02) = <strong>${observed.toFixed(2)} mm</strong>${zeroTxt}`;
      drawLiveVernier(m, v);
    }
    msrEl.addEventListener("input", updateV);
    vsrEl.addEventListener("input", updateV);
    zeEl.addEventListener("change", updateV);
    document.getElementById("vRandomBtn")?.addEventListener("click", () => {
      msrEl.value = Math.floor(Math.random() * 55);
      vsrEl.value = Math.floor(Math.random() * 50);
      zeEl.value = ["0", "0", "0.04", "-0.04"][Math.floor(Math.random() * 4)];
      updateV();
    });
    updateV();
  }

  function mountMicrometerSimulator() {
    const mount = document.getElementById("micrometerSimMount");
    if (!mount) return;
    mount.innerHTML = `
      <div class="sim-box">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
          <strong>🧮 Interactive Micrometer Reading Practice (0–25 mm, LC = 0.01 mm)</strong>
          <button type="button" class="btn btn-sm" id="mRandomBtn">🎲 Random Practice</button>
        </div>
        <div id="mLiveSvgWrap" style="background:#ffffff;border:1px solid var(--border);border-radius:10px;padding:8px;margin-bottom:10px;overflow-x:auto;"></div>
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
    const svgWrap = document.getElementById("mLiveSvgWrap");

    function drawLiveScale(s, t) {
      const sleeveLeft = 36;
      const pxPerMm = 14;
      const thimbleX = sleeveLeft + 18 + s * pxPerMm;
      let ticks = "";
      const maxMm = Math.floor(s);
      for (let i = 0; i <= 25; i++) {
        const x = sleeveLeft + 18 + i * pxPerMm;
        if (x > thimbleX + 1) break;
        const isFive = i % 5 === 0;
        const h = isFive ? 22 : 14;
        const col = i === maxMm ? "#15803d" : "#0f172a";
        ticks += `<line x1="${x}" y1="62" x2="${x}" y2="${62 - h}" stroke="${col}" stroke-width="${isFive || i === maxMm ? 1.8 : 1.2}"/>`;
        if (isFive || i === maxMm) {
          ticks += `<text x="${x}" y="${36}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${col}">${i}</text>`;
        }
        const halfX = x + pxPerMm * 0.5;
        if (i < 25 && halfX <= thimbleX + 1) {
          const isLastHalf = Math.abs(i + 0.5 - s) < 0.01;
          ticks += `<line x1="${halfX}" y1="62" x2="${halfX}" y2="78" stroke="${isLastHalf ? "#dc2626" : "#334155"}" stroke-width="${isLastHalf ? 2.2 : 1.2}"/>`;
        }
      }
      let thLines = "";
      for (let off = -4; off <= 4; off++) {
        const div = (t + off + 50) % 50;
        const y = 62 - off * 8.5;
        const isCenter = off === 0;
        thLines += `<line x1="${thimbleX + 2}" y1="${y}" x2="${thimbleX + (isCenter ? 28 : 18)}" y2="${y}" stroke="${isCenter ? "#dc2626" : "#0f172a"}" stroke-width="${isCenter ? 2.2 : 1.1}"/>`;
        if (isCenter || div % 5 === 0) {
          thLines += `<text x="${thimbleX + 33}" y="${y + 3.5}" font-size="${isCenter ? 10.5 : 9}" font-weight="${isCenter ? "800" : "600"}" fill="${isCenter ? "#dc2626" : "#1e293b"}">${div}</text>`;
        }
      }
      svgWrap.innerHTML = `
        <svg viewBox="0 0 560 118" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto;display:block;margin:0 auto;">
          <rect x="20" y="20" width="${Math.max(40, thimbleX - 20)}" height="80" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/>
          <line x1="20" y1="62" x2="${thimbleX}" y2="62" stroke="#0f172a" stroke-width="1.8"/>
          ${ticks}
          <polygon points="${thimbleX},18 ${thimbleX + 28},12 ${thimbleX + 105},12 ${thimbleX + 105},108 ${thimbleX + 28},108 ${thimbleX},102" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.8"/>
          ${thLines}
          <rect x="${thimbleX + 62}" y="12" width="43" height="96" fill="#94a3b8" stroke="#1e293b" stroke-width="1.5"/>
          <text x="${thimbleX + 83}" y="65" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Thimble</text>
        </svg>
      `;
    }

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
      drawLiveScale(s, t);
    }
    slEl.addEventListener("input", updateM);
    thEl.addEventListener("input", updateM);
    zeEl.addEventListener("change", updateM);
    document.getElementById("mRandomBtn")?.addEventListener("click", () => {
      slEl.value = (Math.floor(Math.random() * 48) * 0.5).toFixed(1);
      thEl.value = String(Math.floor(Math.random() * 50));
      updateM();
    });
    updateM();
  }

  function mountBevelProtractorSimulator() {
    const mount = document.getElementById("bevelSimMount");
    if (!mount) return;
    mount.innerHTML = `
      <div class="sim-box">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
          <strong>📐 Interactive Vernier Bevel Protractor Practice (LC = 5')</strong>
          <button type="button" class="btn btn-sm" id="bRandomBtn">🎲 Random Angle</button>
        </div>
        <div id="bLiveSvgWrap" style="background:#ffffff;border:1px solid var(--border);border-radius:10px;padding:8px;margin-bottom:10px;overflow-x:auto;"></div>
        <div class="sim-controls">
          <label>Main Scale Degree (0°–89°):
            <input type="range" id="bDegInput" min="0" max="89" step="1" value="41" />
            <span id="bDegVal">41°</span>
          </label>
          <label>Vernier Coinciding Line (0–11 × 5'):
            <input type="range" id="bMinInput" min="0" max="11" step="1" value="10" />
            <span id="bMinVal">10 (50')</span>
          </label>
          <label>Angle Mode:
            <select id="bModeSelect" class="status-select">
              <option value="acute">Acute Angle (&lt; 90°)</option>
              <option value="obtuse">Obtuse Angle (180° − Reading)</option>
            </select>
          </label>
        </div>
        <div class="sim-output" id="bCalcOut">Acute Reading = 41° + (10 × 5') = 41° 50'</div>
      </div>
    `;
    const degEl = document.getElementById("bDegInput");
    const minEl = document.getElementById("bMinInput");
    const modeEl = document.getElementById("bModeSelect");
    const svgWrap = document.getElementById("bLiveSvgWrap");

    function drawLiveProtractor(d, mIdx) {
      const pxPerDeg = 9.5;
      let mainTicks = "";
      for (let deg = Math.max(0, d - 16); deg <= Math.min(90, d + 26); deg++) {
        const x = 280 - (d + (mIdx * 5) / 60 - deg) * pxPerDeg;
        if (x < 24 || x > 536) continue;
        const isMajor = deg % 10 === 0;
        const isMid = deg % 5 === 0;
        mainTicks += `<line x1="${x.toFixed(1)}" y1="48" x2="${x.toFixed(1)}" y2="${isMajor ? 24 : isMid ? 31 : 37}" stroke="#0f172a" stroke-width="${isMajor ? 1.8 : 1.1}"/>`;
        if (isMajor) {
          mainTicks += `<text x="${x.toFixed(1)}" y="19" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">${deg}°</text>`;
        }
      }
      // 1 VSD = 23/12 deg; Vernier 0 sits at x = 280 (exact angle d + mIdx*5/60)
      const vStartX = 280;
      let verTicks = "";
      for (let v = -12; v <= 12; v++) {
        const vx = vStartX + v * (23 / 12) * pxPerDeg;
        if (vx < 24 || vx > 536) continue;
        const isMatch = v === mIdx;
        const isLabeled = Math.abs(v) % 3 === 0;
        verTicks += `<line x1="${vx.toFixed(1)}" y1="52" x2="${vx.toFixed(1)}" y2="${isMatch ? 84 : isLabeled ? 75 : 67}" stroke="${isMatch ? "#dc2626" : "#1d4ed8"}" stroke-width="${isMatch ? 2.4 : 1.2}"/>`;
        if (isLabeled) {
          verTicks += `<text x="${vx.toFixed(1)}" y="96" text-anchor="middle" font-size="9.5" font-weight="${isMatch ? "800" : "700"}" fill="${isMatch ? "#dc2626" : "#1e3a8a"}">${Math.abs(v) * 5}</text>`;
        }
      }
      svgWrap.innerHTML = `
        <svg viewBox="0 0 560 112" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto;display:block;margin:0 auto;">
          <rect x="16" y="6" width="528" height="42" rx="4" fill="#f1f5f9" stroke="#334155" stroke-width="1.5"/>
          <rect x="16" y="52" width="528" height="52" rx="4" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
          <line x1="16" y1="50" x2="544" y2="50" stroke="#0f172a" stroke-width="1.5"/>
          ${mainTicks}
          ${verTicks}
          <text x="24" y="100" font-size="9.5" font-weight="700" fill="#475569">Vernier (23° = 12 भाग)</text>
        </svg>
      `;
    }

    function updateB() {
      const d = Number(degEl.value);
      const mIdx = Number(minEl.value);
      const mins = mIdx * 5;
      const mode = modeEl.value;
      document.getElementById("bDegVal").textContent = `${d}°`;
      document.getElementById("bMinVal").textContent = `${mIdx} (${mins}')`;
      if (mode === "acute") {
        document.getElementById("bCalcOut").innerHTML = `Acute Reading = ${d}° + (${mIdx} × 5') = <strong>${d}° ${mins}'</strong>`;
      } else {
        const totalMin = 180 * 60 - (d * 60 + mins);
        const oDeg = Math.floor(totalMin / 60);
        const oMin = totalMin % 60;
        document.getElementById("bCalcOut").innerHTML = `Scale = ${d}° ${mins}' &nbsp;|&nbsp; Obtuse Angle = 180° − ${d}° ${mins}' = <strong>${oDeg}° ${oMin}'</strong>`;
      }
      drawLiveProtractor(d, mIdx);
    }
    degEl.addEventListener("input", updateB);
    minEl.addEventListener("input", updateB);
    modeEl.addEventListener("change", updateB);
    document.getElementById("bRandomBtn")?.addEventListener("click", () => {
      degEl.value = String(Math.floor(Math.random() * 88) + 1);
      minEl.value = String(Math.floor(Math.random() * 12));
      updateB();
    });
    updateB();
  }

  // ==================== PHOTO & DIAGRAM ZOOM MODAL ====================
  let lastModalTrigger = null;
  function showPhotoModalDialog() {
    const modal = document.getElementById("photoModal");
    if (!modal) return;
    if (!lastModalTrigger && document.activeElement instanceof HTMLElement) {
      lastModalTrigger = document.activeElement;
    }
    modal.classList.remove("hidden");
    document.body.classList.add("overlay-open");
    setTimeout(() => {
      document.getElementById("closePhotoModalBtn")?.focus();
    }, 0);
    pushNavHistory({ view: state.view, chapterId: state.currentChapterId, subSectionId: state.currentSubSectionId, quizActive: Boolean(state.quiz), overlay: "modal" });
  }

  window.openImageZoom = function (src, caption) {
    document.getElementById("photoModalTitle").textContent = caption;
    document.getElementById("photoModalBody").innerHTML = `
      <div style="text-align:center;">
        <img src="${escapeHtml(src)}" alt="${escapeHtml(caption)}" style="max-width:100%;max-height:75vh;width:auto;height:auto;border-radius:10px;background:#ffffff;object-fit:contain;" />
      </div>
    `;
    showPhotoModalDialog();
  };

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
      const openIt = () => window.openImageZoom && window.openImageZoom(card.getAttribute("data-zoom-src"), card.getAttribute("data-zoom-cap"));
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

  // ==================== MANUAL QUIZ BUILDER & CBT ENGINE ====================
  function renderQuizHome(container) {
    if (state.quiz) {
      renderActiveQuiz(container);
      return;
    }

    const b = state.builder;
    if (!Array.isArray(b.chapters)) b.chapters = [];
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
    const allChapters = getVisibleChaptersFlat();
    b.chapters = b.chapters.filter((cid) => {
      const ch = allChapters.find((c) => c.id === cid);
      return ch && b.subjects.includes(normalizeQuizSubjectId(ch.subjectId));
    });
    const selectedPool = getBuilderFilteredPool(bank, b);
    const availChapters = allChapters.filter((c) => b.subjects.includes(normalizeQuizSubjectId(c.subjectId)) && !b.chapters.includes(c.id));
    const allTopics = ["ALL", ...Array.from(new Set(bank.filter((q) => b.subjects.includes(q.subject)).map((q) => q.topic)))];
    if (!allTopics.includes(b.topic)) b.topic = "ALL";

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
          .map((h) => `<li><strong>${escapeHtml(h.label)}</strong>: ${escapeHtml(h.scoreText || (h.score + "/" + h.total))} (${escapeHtml(String(h.pct))}%) — <span style="color:var(--text-muted);">${escapeHtml(h.date)}</span></li>`)
          .join("")
      : "<li>अभी कोई क्विज़ पूरा नहीं किया गया है।</li>";

    container.innerHTML = `
      <div class="card">
        <h1 class="title-with-icon" style="margin-top:0;font-size:1.4rem;">${IC.sliders} <span>Manual Quiz Builder &amp; CBT Test Center (${getYearModeLabel()})</span></h1>
        <p style="color:var(--text-muted);margin-bottom:0;">चुने गए सत्र (<strong>${getYearModeLabel()}</strong>) के अनुसार विषय, अध्याय, टॉपिक, प्रश्नों की संख्या और टाइमर चुनकर क्विज़ बनाएँ।</p>
      </div>

      <!-- Custom Manual Quiz Builder -->
      <div class="card" style="border:2px solid var(--primary-soft);">
        <h2 class="title-with-icon" style="margin-top:0;color:var(--primary);font-size:1.18rem;">${IC.sliders} <span>Custom / Manual Quiz बनाएँ (${getYearModeLabel()})</span></h2>

        <label class="field-label" style="margin-bottom:10px;">0. प्रश्न बैंक स्रोत (Question Bank Source)
          <select id="bldSourceSel" class="field-select">
            <option value="official" ${b.source === "official" ? "selected" : ""}>Official NIMI &amp; AITT (${getQuizBuilderBank("official").length} Qs — ${getYearModeLabel()})</option>
            <option value="pyq" ${b.source === "pyq" ? "selected" : ""}>CBT PYQ Bank (${getQuizBuilderBank("pyq").length} Qs — ${state.yearFilter === "y2" ? "Year 1 Only" : getYearModeLabel()})</option>
            <option value="all" ${b.source === "all" ? "selected" : ""}>Combined All (${getQuizBuilderBank("all").length} Qs — ${getYearModeLabel()})</option>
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

        <div style="margin:10px 0 4px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
            <span style="font-weight:700;font-size:0.86rem;">अध्याय फ़िल्टर (Chapter Filter — Optional):</span>
            ${b.chapters.length ? `<button type="button" class="btn btn-sm" id="bldClearChaptersBtn" style="min-height:30px;padding:3px 10px;font-size:0.76rem;">सभी अध्याय दिखाएँ (Clear)</button>` : ""}
          </div>
          <div class="chip-row">
            ${
              b.chapters.length
                ? b.chapters
                    .map((cid) => {
                      const chObj = allChapters.find((c) => c.id === cid);
                      const lbl = chObj ? chObj.title : cid;
                      return `<button type="button" class="check-chip" data-remove-bld-ch="${cid}" title="फ़िल्टर हटाएँ" style="background:var(--primary-soft);border-color:var(--primary);color:var(--primary);">${lbl} ✕</button>`;
                    })
                    .join("")
                : `<span style="font-size:0.82rem;color:var(--text-muted);">अभी सभी चुने गए विषयों के अध्याय शामिल हैं।</span>`
            }
            ${
              availChapters.length
                ? `<select id="bldAddChapterSel" class="field-select" style="width:auto;min-width:min(210px,100%);min-height:40px;padding:6px 10px;">
                    <option value="">+ किसी अध्याय को फ़िल्टर में जोड़ें...</option>
                    ${availChapters.map((c) => `<option value="${c.id}">${c.subjectId}: ${c.title}</option>`).join("")}
                  </select>`
                : ""
            }
          </div>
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
    document.getElementById("bldAddChapterSel")?.addEventListener("change", (e) => {
      const cid = e.target.value;
      if (cid && !b.chapters.includes(cid)) {
        b.chapters.push(cid);
        renderQuizHome(container);
      }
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
    if (totEl) {
      totEl.addEventListener("change", (e) => {
        const maxQ = Math.max(1, selectedPool.length);
        b.totalQ = Math.min(maxQ, Math.max(1, Number(e.target.value) || 1));
        e.target.value = String(b.totalQ);
      });
    }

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
    if (tmEl) {
      tmEl.addEventListener("change", (e) => {
        b.timerMin = Math.min(180, Math.max(1, Number(e.target.value) || 10));
        e.target.value = String(b.timerMin);
      });
    }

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
    const pool = getBuilderFilteredPool(bank, b);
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
      inspectedOpts: new Array(cfg.questions.length).fill(null).map(() => ({})),
      resultExpanded: {},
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
        const expAttr = showInstant && i !== item.ans ? ` aria-expanded="${isInspected ? "true" : "false"}"` : "";
        return `
          <div class="quiz-option ${cls}" data-opt="${i}" role="button" tabindex="0" aria-pressed="${selected === i ? "true" : "false"}"${expAttr} style="flex-direction:column;">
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
        const cls = i === qz.idx ? "current" : qz.answers[i] !== null ? "answered" : "";
        const stLbl = i === qz.idx ? "वर्तमान प्रश्न" : qz.answers[i] !== null ? "उत्तर दिया" : "अनुत्तरित";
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
          <div style="font-size:1.06rem;font-weight:700;white-space:pre-line;flex:1;min-width:0;">Q${qz.idx + 1}. ${escapeHtml(item.q)}</div>
          ${qz.hintsEnabled && item.hint ? `<button class="btn btn-sm" id="toggleQuizHintBtn" style="flex-shrink:0;white-space:nowrap;">${qz.hintShown[qz.idx] ? IC.eyeOff + " Hint छिपाएँ" : IC.bulb + " Hint"}</button>` : ""}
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
            Question Palette (${answeredCount} / ${qz.questions.length}) ${qz.paletteOpen ? IC.chevronDown : IC.chevronRight}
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
          renderActiveQuiz(container);
          return;
        }
        qz.answers[qz.idx] = optIdx;
        if (qz.instantFeedback) {
          if (!qz.inspectedOpts) qz.inspectedOpts = new Array(qz.questions.length).fill(null).map(() => ({}));
          if (!qz.inspectedOpts[qz.idx]) qz.inspectedOpts[qz.idx] = {};
          if (optIdx !== item.ans) qz.inspectedOpts[qz.idx][optIdx] = true;
        }
        renderActiveQuiz(container);
      };
      el.addEventListener("click", pickOpt);
      el.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          pickOpt();
        }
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

    document.getElementById("togglePaletteBtn")?.addEventListener("click", () => {
      qz.paletteOpen = !qz.paletteOpen;
      renderActiveQuiz(container);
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
      if (qz.answers[i] === q.ans) correct++;
      else if (qz.answers[i] !== null) wrong++;
    });

    const marksPerQ = Math.max(0.25, Number(qz.marksCorrect) || 1);
    const rawMarks = correct * marksPerQ - wrong * qz.negMarks;
    const maxMarks = Math.max(1, qz.questions.length * marksPerQ);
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
    const marksPerQ = Math.max(0.25, Number(qz.marksCorrect) || 1);
    const marks = correct * marksPerQ - wrong * qz.negMarks;
    const maxMarks = Math.max(1, total * marksPerQ);
    const pct = Math.max(0, Math.round((marks / maxMarks) * 100));

    const subHtml = Object.entries(subStats)
      .map(([k, v]) => `<span class="badge badge-blue">${k}: ${v.right}/${v.total}</span>`)
      .join(" ");

    if (!qz.resultExpanded) qz.resultExpanded = {};
    const reviewHtml = qz.questions
      .map((q, i) => {
        const userAns = qz.answers[i];
        const isRight = userAns === q.ans;
        const isExpanded = Boolean(qz.resultExpanded[i]);
        const badgeText = isRight
          ? `सही (+${qz.marksCorrect})`
          : userAns === null
          ? "छोड़ा (0)"
          : `गलत (${qz.negMarks > 0 ? "-" + qz.negMarks : "0"})`;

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
              <span class="badge badge-purple">${escapeHtml(q.examTag)} (${escapeHtml(q.examYear)})</span>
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
            <div style="margin-top:8px;">
              <button type="button" class="btn btn-sm" data-res-toggle="${i}" aria-expanded="${isExpanded ? "true" : "false"}">
                ${isExpanded ? IC.eyeOff + " विकल्प छिपाएँ" : IC.eye + " सभी विकल्प व गलत कारण देखें"}
              </button>
            </div>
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

    container.querySelectorAll("[data-res-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-res-toggle"));
        qz.resultExpanded[idx] = !qz.resultExpanded[idx];
        renderQuizResult(container);
      });
    });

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
  function getActiveFlashcardsDeck() {
    const yearPool = filterByYearMode(window.ITI_FLASHCARDS || [], getFlashcardYear);
    const fcStatusMap = state.progress.flashcards || {};
    const fcStarsMap = state.progress.flashcardStars || {};

    let orderedPool = [...yearPool];
    if (Array.isArray(state.flashcardOrderIds) && state.flashcardOrderIds.length) {
      const byId = new Map(yearPool.map((c) => [c.id, c]));
      const arranged = [];
      const used = new Set();
      state.flashcardOrderIds.forEach((id) => {
        if (byId.has(id) && !used.has(id)) {
          arranged.push(byId.get(id));
          used.add(id);
        }
      });
      yearPool.forEach((c) => {
        if (!used.has(c.id)) arranged.push(c);
      });
      orderedPool = arranged;
    }

    const tags = ["ALL", ...Array.from(new Set(yearPool.map((f) => f.tag)))];
    if (!tags.includes(state.flashcardTag)) state.flashcardTag = "ALL";
    const tagPool = state.flashcardTag === "ALL" ? orderedPool : orderedPool.filter((f) => f.tag === state.flashcardTag);

    const knownCount = yearPool.filter((c) => fcStatusMap[c.id] === "known").length;
    const reviewCount = yearPool.filter((c) => fcStatusMap[c.id] === "review").length;
    const starredCount = yearPool.filter((c) => Boolean(fcStarsMap[c.id])).length;

    const modeCounts = {
      all: tagPool.length,
      due: tagPool.filter((c) => fcStatusMap[c.id] !== "known").length,
      review: tagPool.filter((c) => fcStatusMap[c.id] === "review").length,
      starred: tagPool.filter((c) => Boolean(fcStarsMap[c.id])).length,
      known: tagPool.filter((c) => fcStatusMap[c.id] === "known").length
    };

    const mode = state.flashcardFilterMode || "all";
    const list = tagPool.filter((c) => {
      if (mode === "due") return fcStatusMap[c.id] !== "known";
      if (mode === "review") return fcStatusMap[c.id] === "review";
      if (mode === "starred") return Boolean(fcStarsMap[c.id]);
      if (mode === "known") return fcStatusMap[c.id] === "known";
      return true;
    });

    state.flashcardList = list;
    return {
      yearPool,
      tags,
      list,
      fcStatusMap,
      fcStarsMap,
      stats: { total: yearPool.length, known: knownCount, review: reviewCount, starred: starredCount },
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
    if (isY2 && state.yearFilter === "y1") {
      state.yearFilter = "mix";
      saveYearFilter("mix");
      document.querySelectorAll("#yearFilterSwitch .year-pill").forEach((b) => {
        const active = b.getAttribute("data-year") === "mix";
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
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
      { id: "known", label: "✓ पक्का याद", count: modeCounts.known }
    ];

    let bodyHtml = "";
    if (state.flashcardBrowseMode) {
      const q = (state.flashcardSearch || "").trim().toLowerCase();
      const browseItems = q
        ? list.filter((c) => `${c.q} ${c.a} ${c.tag}`.toLowerCase().includes(q))
        : list;
      bodyHtml = `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <strong>डेक सूची (${browseItems.length} कार्ड) — किसी भी कार्ड पर क्लिक कर अभ्यास खोलें</strong>
            <input type="search" id="fcBrowseSearchInp" class="field-input" style="max-width:280px;min-height:38px;padding:6px 12px;" value="${escapeHtml(state.flashcardSearch || "")}" placeholder="कार्ड खोजें..." />
          </div>
          ${
            browseItems.length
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
                    return `
                      <div class="fc-browse-item" data-fc-jump-id="${c.id}" role="button" tabindex="0">
                        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;">
                          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                            <span class="badge badge-purple">${escapeHtml(c.tag)}</span>
                            ${stBadge}
                          </div>
                          ${star ? `<span style="color:#f59e0b;font-weight:800;">★</span>` : ""}
                        </div>
                        <div style="font-weight:700;font-size:0.94rem;margin-bottom:4px;">${escapeHtml(c.q)}</div>
                        <div style="font-size:0.84rem;color:var(--text-muted);margin-bottom:8px;">${escapeHtml(c.a)}</div>
                        ${(() => {
                          const nt = getFlashcardNoteTarget(c);
                          return `<div style="display:flex;justify-content:flex-end;align-items:center;gap:6px;flex-wrap:wrap;">
                            <button type="button" class="fc-icon-btn" data-fc-copy-id="${c.id}" aria-label="Copy flashcard" title="कॉपी करें">${IC.copy}</button>
                            <button type="button" class="fc-icon-btn" data-fc-share-id="${c.id}" aria-label="Share flashcard" title="शेयर करें">${IC.share}</button>
                            <button type="button" class="fc-notes-link-btn" data-fc-open-notes="${escapeHtml(nt.ch)}::${escapeHtml(nt.sub || "")}" title="${escapeHtml(nt.label)}">${IC.book} विस्तृत नोट्स</button>
                          </div>`;
                        })()}
                      </div>
                    `;
                  })
                  .join("")
              : `<div style="color:var(--text-muted);padding:12px 0;">इस फ़िल्टर में कोई कार्ड नहीं मिला।</div>`
          }
        </div>
      `;
    } else if (!list.length) {
      const modeTitle =
        state.flashcardFilterMode === "due"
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
            <p style="margin:0 0 16px;color:var(--text-muted);font-size:0.9rem;">आप "सभी" फ़िल्टर पर जाकर पूरा डेक दोबारा रिवाइज़ कर सकते हैं।</p>
            <div style="display:flex;justify-content:center;flex-wrap:wrap;gap:8px;">
              <button type="button" class="btn btn-primary" id="fcEmptyShowAllBtn">${IC.cards} सभी कार्ड देखें (${modeCounts.all})</button>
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

      const notesLinkHtml = `<button type="button" class="fc-notes-link-btn" data-fc-open-notes="${escapeHtml(noteTarget.ch)}::${escapeHtml(noteTarget.sub || "")}" title="${escapeHtml(noteTarget.label)}">${IC.book} विस्तृत नोट्स पढ़ें ${ICON_NEXT}</button>`;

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
                    ${stChip}
                  </div>
                  <div class="fc-card-counter-wrap">
                    <span class="fc-counter">${state.flashcardIdx + 1} / ${list.length}</span>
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
                  </div>
                  <div class="fc-card-counter-wrap">
                    <span class="fc-counter">${state.flashcardIdx + 1} / ${list.length}</span>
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
            <button type="button" class="btn btn-sm" id="shuffleFcBtn">${IC.shuffle} Shuffle</button>
            <button type="button" class="btn btn-sm ${state.flashcardBrowseMode ? "btn-primary" : ""}" id="toggleFcBrowseBtn">${IC.listCheck} ${state.flashcardBrowseMode ? "कार्ड मोड" : "सूची (List)"}</button>
            <button type="button" class="btn btn-sm" id="resetFcProgBtn" title="इस सत्र की Flashcard प्रगति रीसेट करें">${IC.refresh} रीसेट</button>
          </div>
        </div>

        <div class="fc-stats-row">
          <span class="badge badge-green">✓ Mastered: ${stats.known} / ${stats.total} (${masteryPct}%)</span>
          <span class="badge badge-amber">↻ दोहराएँ: ${stats.review}</span>
          <span class="badge badge-purple">★ Starred:&nbsp;<span id="fcStatStarCount">${stats.starred}</span></span>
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

      ${bodyHtml}
    `;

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
      const bSearch = document.getElementById("fcBrowseSearchInp");
      if (bSearch) {
        bSearch.addEventListener("input", (e) => {
          state.flashcardSearch = e.target.value;
          const pos = bSearch.selectionStart;
          renderFlashcards(container);
          const reInp = document.getElementById("fcBrowseSearchInp");
          if (reInp) {
            reInp.focus();
            try { reInp.setSelectionRange(pos, pos); } catch {}
          }
        });
      }
      container.querySelectorAll("[data-fc-copy-id]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const cid = Number(btn.getAttribute("data-fc-copy-id"));
          const cObj = (window.ITI_FLASHCARDS || []).find((x) => x.id === cid);
          copyFlashcard(cObj);
        });
      });
      container.querySelectorAll("[data-fc-share-id]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const cid = Number(btn.getAttribute("data-fc-share-id"));
          const cObj = (window.ITI_FLASHCARDS || []).find((x) => x.id === cid);
          shareFlashcard(cObj);
        });
      });
      container.querySelectorAll("[data-fc-open-notes]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const [ch, sub] = (btn.getAttribute("data-fc-open-notes") || "").split("::");
          openFlashcardDetailedNotes(ch, sub || null);
        });
      });
      container.querySelectorAll("[data-fc-jump-id]").forEach((el) => {
        const jump = (e) => {
          if (e && e.target && e.target.closest && e.target.closest("[data-fc-open-notes], [data-fc-copy-id], [data-fc-share-id]")) return;
          const id = Number(el.getAttribute("data-fc-jump-id"));
          const idx = list.findIndex((c) => c.id === id);
          if (idx >= 0) state.flashcardIdx = idx;
          state.flashcardBrowseMode = false;
          state.flashcardFlipped = false;
          renderFlashcards(container);
        };
        el.addEventListener("click", jump);
        el.addEventListener("keydown", (ev) => {
          if (ev.target && ev.target.closest && ev.target.closest("[data-fc-open-notes], [data-fc-copy-id], [data-fc-share-id]")) return;
          if (ev.key === "Enter" || ev.key === " ") {
            ev.preventDefault();
            jump(ev);
          }
        });
      });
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
        if (e.target.closest("[data-fc-star-btn], [data-fc-copy-btn], [data-fc-share-btn], [data-fc-open-notes]")) return;
        if (suppressNextClick) {
          suppressNextClick = false;
          return;
        }
        flipFlashcardDOM();
      });
      card3d.addEventListener("keydown", (e) => {
        if (e.target.closest("[data-fc-star-btn], [data-fc-copy-btn], [data-fc-share-btn], [data-fc-open-notes]")) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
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
  function renderCheatsheet(container) {
    const visibleSheets = filterByYearMode(window.ITI_CHEATSHEET || [], (s) => s.year || 1);
    const cardsHtml = visibleSheets.map(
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
          <h1 class="title-with-icon" style="margin:0;font-size:1.4rem;">${IC.ruler} <span>Master Formula &amp; Constants Cheat Sheet (${getYearModeLabel()})</span></h1>
          <p style="margin:4px 0 0;color:var(--text-muted);font-size:0.88rem;">चुने गए सत्र (<strong>${getYearModeLabel()}</strong>) के सभी मुख्य Least Count, कोण, सूत्र व कोड एक ही पेज पर।</p>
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
          ${meta.sources.map((s) => `<a class="btn btn-sm" href="${s.url}" target="_blank" rel="noopener noreferrer">${s.label}</a>`).join("")}
        </div>
        <div class="callout warn" style="margin-bottom:0;">
          <div class="callout-title">महत्वपूर्ण अंतर (Theory Study vs Official Practical/Exam)</div>
          ये वेब नोट्स केवल अध्ययन और CBT अभ्यास के लिए हैं। वास्तविक वर्कशॉप प्रैक्टिकल और आधिकारिक परीक्षा पात्रता संस्थान व DGT पोर्टल के नियमों से तय होती है।
        </div>
      </div>

      ${state.yearFilter !== "y2" ? buildChecklistBlock("tt1", "Year 1 — Trade Theory (15 मॉड्यूल)", chks.ttYear1) : ""}
      ${state.yearFilter !== "y2" ? buildChecklistBlock("es1", "Year 1 — Employability Skills (11 मॉड्यूल)", chks.esChecklist) : ""}
      ${state.yearFilter !== "y2" ? buildChecklistBlock("wcs1", "Year 1 — Workshop Calculation & Science (17 विषय)", chks.wcsChecklist) : ""}
      ${state.yearFilter !== "y2" ? buildChecklistBlock("ed1", "Year 1 — Engineering Drawing (13 विषय)", chks.edChecklist) : ""}
      ${state.yearFilter !== "y2" ? buildChecklistBlock("pr1", "Year 1 — Trade Practical (वर्कशॉप अभ्यास सूची)", chks.practicalYear1) : ""}
      ${state.yearFilter !== "y1" ? buildChecklistBlock("tt2", "Year 2 — Trade Theory रोडमैप (15 मॉड्यूल)", chks.ttYear2) : ""}
      ${state.yearFilter !== "y1" && chks.practicalYear2 ? buildChecklistBlock("pr2", "Year 2 — Trade Practical (10 उन्नत वर्कशॉप अभ्यास)", chks.practicalYear2) : ""}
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

  function importProgressJsonText(rawText) {
    const parsed = JSON.parse(rawText);
    if (!parsed || typeof parsed !== "object" || typeof parsed.chapters !== "object") {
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
      lastScore: parsed.lastScore || null,
      quizHistory: Array.isArray(parsed.quizHistory) ? parsed.quizHistory : [],
      checklistChecks: parsed.checklistChecks && typeof parsed.checklistChecks === "object" ? parsed.checklistChecks : {}
    };
    saveProgress();
    renderSubjectTree();
  }

  function renderSettings(container) {
    const themePref = getThemePref();
    const sysTheme = getSystemTheme();
    const prefs = loadPrefs();
    const shortcuts = loadShortcuts();
    const rem = loadReminder();
    const notifSupported = "Notification" in window;
    const notifPerm = notifSupported ? Notification.permission : "unsupported";
    const dayLabels = ["रवि (Sun)", "सोम (Mon)", "मंगल (Tue)", "बुध (Wed)", "गुरु (Thu)", "शुक्र (Fri)", "शनि (Sat)"];
    const isStandalone = window.matchMedia && (window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone);
    const allChs = getAllChaptersFlat();
    const doneChs = allChs.filter((c) => ["practised", "mastered"].includes(state.progress.chapters[c.id])).length;

    const slotRowsHtml = shortcuts
      .map(
        (curView, slotIdx) => `
      <div class="shortcut-slot-row">
        <strong>स्लॉट ${slotIdx + 1}:</strong>
        <select class="field-select" data-shortcut-slot="${slotIdx}">
          ${SHORTCUT_CATALOG.map((opt) => {
            const usedAt = shortcuts.indexOf(opt.view);
            const suffix = usedAt !== -1 && usedAt !== slotIdx ? ` (स्लॉट ${usedAt + 1} से Swap)` : "";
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
        <p style="margin:8px 0 0;color:var(--text-muted);font-size:0.9rem;">थीम, पढ़ने का फ़ॉन्ट, Exam Mode, डिफ़ॉल्ट क्विज़, डेटा बैकअप, शॉर्टकट्स और रिमाइंडर सेट करें।</p>
      </div>

      <!-- Theme & Reading Preferences -->
      <div class="card">
        <h2 class="title-with-icon" style="margin-top:0;font-size:1.12rem;">${IC.sun} <span>थीम व पढ़ने का अनुभव (Appearance &amp; Reading)</span></h2>
        <p style="font-size:0.84rem;color:var(--text-muted);margin-top:0;">
          <strong>System (Auto)</strong> चुनने पर डिवाइस के हिसाब से Light/Dark बदलता है (सिस्टम: <strong>${sysTheme === "dark" ? "Dark" : "Light"}</strong>)।
        </p>
        <div class="segmented-group" role="group" aria-label="Theme Mode" style="margin-bottom:14px;">
          <button class="seg-btn ${themePref === "system" ? "active" : ""}" data-theme-pref="system">${IC.smartphone} System (Auto)</button>
          <button class="seg-btn ${themePref === "light" ? "active" : ""}" data-theme-pref="light">${IC.sun} Light</button>
          <button class="seg-btn ${themePref === "dark" ? "active" : ""}" data-theme-pref="dark">${IC.moon} Dark</button>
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

        <div class="notes-font-preview">प्रीव्यू: <strong>Micrometer</strong> का Least Count <code>0.01 mm</code> होता है।</div>

        <div class="chip-row" style="margin-top:10px;">
          <label class="check-chip">
            <input type="checkbox" id="prefExamHideDetailChk" ${prefs.examHideDetail ? "checked" : ""} />
            <span>Exam Mode में सामान्य थ्योरी को पूरी तरह छिपाएँ (सिर्फ Exam/Formula बॉक्स दिखें)</span>
          </label>
          <label class="check-chip">
            <input type="checkbox" id="prefAutoMarkNextChk" ${prefs.autoMarkReadOnNext ? "checked" : ""} />
            <span>${IC.check} अगला टॉपिक (Next Topic) दबाने पर वर्तमान टॉपिक अपने-आप Read मार्क हो</span>
          </label>
        </div>
      </div>

      <!-- Default Quiz Preferences -->
      <div class="card">
        <h2 class="title-with-icon" style="margin-top:0;font-size:1.12rem;">${IC.quiz} <span>डिफ़ॉल्ट क्विज़ सेटिंग्स (Quiz Builder Defaults)</span></h2>
        <p style="font-size:0.84rem;color:var(--text-muted);margin-top:0;">Manual Quiz Builder खोलते समय ये विकल्प पहले से चुने रहेंगे:</p>
        <div class="control-grid">
          <label class="field-label">डिफ़ॉल्ट प्रश्न बैंक (Default Source)
            <select id="prefQuizSourceSel" class="field-select">
              <option value="official" ${prefs.quizDefaultSource === "official" ? "selected" : ""}>Official NIMI &amp; AITT</option>
              <option value="pyq" ${prefs.quizDefaultSource === "pyq" ? "selected" : ""}>CBT PYQ Bank</option>
              <option value="all" ${prefs.quizDefaultSource === "all" ? "selected" : ""}>Combined All</option>
            </select>
          </label>
          <label class="field-label">डिफ़ॉल्ट अंक प्रति प्रश्न (Marks/Q)
            <select id="prefQuizMarksSel" class="field-select">
              <option value="1" ${Number(prefs.quizDefaultMarks) === 1 ? "selected" : ""}>+1 Mark (NIMI Drill)</option>
              <option value="2" ${Number(prefs.quizDefaultMarks) === 2 ? "selected" : ""}>+2 Marks (NCVT CBT)</option>
              <option value="4" ${Number(prefs.quizDefaultMarks) === 4 ? "selected" : ""}>+4 Marks</option>
            </select>
          </label>
        </div>
        <div class="chip-row">
          <label class="check-chip">
            <input type="checkbox" id="prefQuizHintsChk" ${prefs.quizDefaultHints !== false ? "checked" : ""} />
            <span>${IC.bulb} Hints डिफ़ॉल्ट रूप से ON रखें</span>
          </label>
          <label class="check-chip">
            <input type="checkbox" id="prefQuizInstantChk" ${prefs.quizDefaultInstant ? "checked" : ""} />
            <span>${IC.zap} Instant Practice Feedback डिफ़ॉल्ट ON रखें</span>
          </label>
        </div>
      </div>

      <!-- Data Backup, Restore & Safe Reset -->
      <div class="card">
        <h2 class="title-with-icon" style="margin-top:0;font-size:1.12rem;">${IC.download} <span>डेटा बैकअप, रीस्टोर व रीसेट (Data &amp; Backup)</span></h2>
        <p style="font-size:0.84rem;color:var(--text-muted);margin-top:0;">
          अध्याय प्रगति: <strong>${doneChs}/${allChs.length}</strong> | क्विज़ इतिहास: <strong>${state.progress.quizHistory.length}</strong>। दूसरे डिवाइस पर ट्रांसफ़र करने के लिए Backup JSON डाउनलोड करें और वहाँ Import करें।
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
          <button type="button" class="btn btn-primary btn-sm" id="setExportJsonBtn">${IC.download} Backup JSON डाउनलोड</button>
          <label class="btn btn-sm" style="cursor:pointer;">
            ${IC.upload || IC.copy} Backup JSON रीस्टोर (Import)
            <input type="file" id="setImportJsonInp" accept=".json,application/json" style="display:none;" />
          </label>
          <button type="button" class="btn btn-sm" id="setCopySummaryBtn">${IC.copy} Progress Summary कॉपी</button>
        </div>
        <div style="padding-top:10px;border-top:1px solid var(--border);display:flex;flex-wrap:wrap;gap:8px;">
          <button type="button" class="btn btn-sm btn-danger-outline" id="setResetQuizHistBtn">${IC.refresh} सिर्फ क्विज़ इतिहास रीसेट</button>
          <button type="button" class="btn btn-sm btn-danger-outline" id="setResetNotesProgBtn">${IC.refresh} सिर्फ नोट्स प्रगति रीसेट</button>
          <button type="button" class="btn btn-sm btn-danger-outline" id="setResetAllBtn">${IC.refresh} सब कुछ रीसेट करें</button>
        </div>
        <div id="backupStatusMsg" style="font-size:0.83rem;color:var(--success);margin-top:8px;"></div>
      </div>

      <!-- Customizable Shortcuts -->
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <h2 class="title-with-icon" style="margin:0;font-size:1.12rem;">${IC.sliders} <span>मोबाइल बॉटम बार कस्टमाइज़ करें (Mobile Bottom Bar)</span></h2>
          <button class="btn btn-sm" id="resetShortcutsBtn">${IC.refresh} डिफ़ॉल्ट करें</button>
        </div>
        <p style="font-size:0.84rem;color:var(--text-muted);">1st से 5th स्लॉट चुनें (duplicate होने पर स्लॉट अपने-आप swap हो जाता है):</p>
        <div class="shortcuts-grid">
          ${slotRowsHtml}
        </div>
        <div id="shortcutStatusMsg" style="font-size:0.82rem;color:var(--success);margin-top:6px;"></div>
      </div>

      <!-- Optional & Customisable Study Reminder Notifications -->
      <div class="card">
        <h2 class="title-with-icon" style="margin-top:0;font-size:1.12rem;">${IC.bell} <span>पढ़ाई रिमाइंडर नोटिफिकेशन (Optional Study Reminders)</span></h2>
        <p style="font-size:0.84rem;color:var(--text-muted);">रोज़ाना या चुने हुए दिनों पर पढ़ने व अभ्यास के लिए वैकल्पिक रिमाइंडर सेट करें।</p>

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
          <strong>सुझाव:</strong> Browser Notification तब दिखता है जब ऐप/ब्राउज़र खुला या सक्रिय हो। पक्के मोबाइल अलार्म के लिए <strong>Phone Calendar (.ics)</strong> जोड़ सकते हैं।
        </div>
      </div>

      <!-- Offline Diagram Cache & App Info -->
      <div class="card">
        <h2 class="title-with-icon" style="margin-top:0;font-size:1.12rem;">${IC.smartphone} <span>ऑफ़लाइन कैश व ऐप अपडेट (Offline &amp; App Info)</span></h2>
        <p style="font-size:0.84rem;color:var(--text-muted);margin-top:0;">
          ऐप वर्ज़न: <strong>${APP_VERSION}</strong> | मोड: <strong>${isStandalone ? "Installed PWA App" : "Web Browser"}</strong>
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
      </div>
    `;

    // Back button
    const backBtn = document.getElementById("settingsBackBtn");
    if (backBtn) backBtn.addEventListener("click", leaveSettings);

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

    // Quiz Defaults listeners
    document.getElementById("prefQuizSourceSel").addEventListener("change", (e) => {
      const next = { ...loadPrefs(), quizDefaultSource: e.target.value };
      savePrefs(next);
      applyQuizDefaultsToBuilder(next);
      showToast("डिफ़ॉल्ट प्रश्न बैंक सेव हो गया!");
    });
    document.getElementById("prefQuizMarksSel").addEventListener("change", (e) => {
      const next = { ...loadPrefs(), quizDefaultMarks: Number(e.target.value) };
      savePrefs(next);
      applyQuizDefaultsToBuilder(next);
      showToast("डिफ़ॉल्ट अंक सेव हो गए!");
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
      if (bkpMsg) bkpMsg.textContent = "✅ Backup JSON फ़ाइल डाउनलोड शुरू हो गई।";
    });
    document.getElementById("setImportJsonInp").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          importProgressJsonText(String(reader.result || ""));
          renderSettings(container);
          showToast("✅ बैकअप सफलतापूर्वक रीस्टोर हो गया!");
        } catch {
          if (bkpMsg) {
            bkpMsg.style.color = "var(--danger)";
            bkpMsg.textContent = "⚠️ अमान्य JSON बैकअप फ़ाइल — कृपया सही बैकअप चुनें।";
          }
        }
      };
      reader.readAsText(file);
    });
    document.getElementById("setCopySummaryBtn").addEventListener("click", async () => {
      const all = getAllChaptersFlat();
      const done = all.filter((c) => ["practised", "mastered"].includes(state.progress.chapters[c.id])).map((c) => c.title);
      const nextRec = getNextTopicRecommendation();
      const txt = `=== ITI Fitter Progress ===\nCompleted (${done.length}/${all.length}): ${done.join(", ") || "None"}\nNext: ${nextRec ? (nextRec.subTitle || nextRec.title) : "All Done"}`;
      const ok = await copyTextSafe(txt);
      if (bkpMsg) bkpMsg.textContent = ok ? "✅ Progress Summary क्लिपबोर्ड पर कॉपी हो गया!" : "⚠️ कॉपी नहीं हो सका।";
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
      if (!window.confirm("क्या आप वाकई अपनी पूरी प्रगति (अध्याय स्टेटस, टॉपिक्स, क्विज़ इतिहास और सिलेबस चेकलिस्ट) रीसेट करना चाहते हैं?")) return;
      state.progress = getDefaultProgress();
      saveProgress();
      renderSubjectTree();
      renderSettings(container);
      showToast("सभी प्रगति रीसेट हो गई।");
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
      showToast(next.enabled ? "Study Reminder चालू हो गया।" : "Study Reminder बंद कर दिया गया।");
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
      if (!("caches" in window) || (location.protocol !== "http:" && location.protocol !== "https:")) {
        if (msgEl) msgEl.textContent = "Live site (HTTPS) पर App Update चेक उपलब्ध होता है।";
        return;
      }
      try {
        if ("serviceWorker" in navigator) {
          const reg = await navigator.serviceWorker.getRegistration();
          if (reg) await reg.update();
        }
        const keys = await caches.keys();
        await Promise.all(keys.filter((k) => k.startsWith("iti-fitter-pwa-")).map((k) => caches.delete(k)));
        if (msgEl) msgEl.textContent = "🔄 नया वर्ज़न लोड करने के लिए पेज रीलोड हो रहा है...";
        setTimeout(() => location.reload(), 600);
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
        isRestoringHistory = true;
        try { history.back(); } catch {}
        setTimeout(() => { isRestoringHistory = false; }, 0);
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

    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        drop.classList.add("hidden");
        return;
      }
      const matches = [];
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
          matches.push({ id: note.id, subId: "", title: note.title, sub: `[${yrBadge}] ${note.subject} • Summary`, pref: isPreferred ? 0 : 1 });
        }
        if (!state.fastTrackMode && Array.isArray(note.subSections)) {
          note.subSections.forEach((sec) => {
            const subHay = `${sec.title} ${sec.summary || ""} ${(sec.sections || []).map((x) => x.heading + " " + x.html.replace(/<[^>]+>/g, " ")).join(" ")}`.toLowerCase();
            if (subHay.includes(q)) {
              matches.push({ id: note.id, subId: sec.id, title: sec.title, sub: `[${yrBadge}] ${note.subject} • ${note.title}`, pref: isPreferred ? 0 : 1 });
            }
          });
        }
      });
      matches.sort((a, b) => a.pref - b.pref);

      if (!matches.length) {
        drop.innerHTML = `<div class="search-item"><div class="search-item-title">कोई परिणाम नहीं मिला</div></div>`;
      } else {
        drop.innerHTML = matches
          .slice(0, 10)
          .map(
            (m) => `
          <div class="search-item" data-search-ch="${escapeHtml(m.id)}" data-search-sub="${escapeHtml(m.subId)}">
            <div class="search-item-title">${escapeHtml(m.title)}</div>
            <div class="search-item-meta">${escapeHtml(m.sub)}</div>
          </div>
        `
          )
          .join("");
        drop.querySelectorAll("[data-search-ch]").forEach((el) => {
          el.addEventListener("click", () => {
            const chId = el.getAttribute("data-search-ch");
            const subId = el.getAttribute("data-search-sub") || null;
            input.value = "";
            if (box) box.classList.remove("mobile-open");
            drop.classList.add("hidden");
            openChapter(chId, subId);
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

  function copyProgressSummary() {
    const all = getVisibleChaptersFlat();
    const done = all.filter((c) => ["practised", "mastered"].includes(state.progress.chapters[c.id])).map((c) => c.title);
    const learning = all.filter((c) => state.progress.chapters[c.id] === "learning").map((c) => c.title);
    const pending = all.filter((c) => !["practised", "mastered", "learning"].includes(state.progress.chapters[c.id])).map((c) => c.title);
    const nextRec = getNextTopicRecommendation();

    const txt = [
      `=== ITI Fitter Study Progress Summary (${getYearModeLabel()}) ===`,
      `Date: ${new Date().toLocaleDateString("en-IN")}`,
      `Completed/Practised (${done.length}): ${done.join(", ") || "None"}`,
      `Currently Learning (${learning.length}): ${learning.join(", ") || "None"}`,
      `Pending (${pending.length}): ${pending.slice(0, 6).join(", ")}${pending.length > 6 ? "..." : ""}`,
      `Last CBT Score: ${state.progress.lastScore ? state.progress.lastScore.label + " (" + state.progress.lastScore.pct + "%)" : "Not attempted"}`,
      `Next Topic Ready: ${nextRec ? nextRec.title : "All Completed"}`
    ].join("\n");

    const msgEl = document.getElementById("summaryStatusMsg");
    copyTextSafe(txt).then((ok) => {
      if (msgEl) msgEl.textContent = ok ? "✅ Progress Summary क्लिपबोर्ड पर कॉपी हो गया!" : txt;
    });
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
    if (lastModalTrigger && typeof lastModalTrigger.focus === "function") {
      try { lastModalTrigger.focus(); } catch {}
    }
    lastModalTrigger = null;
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
      if (!e.target.closest("#sidebarKebabMenu") && !e.target.closest(".kebab-btn")) {
        closeKebabMenu();
      }
    });
    document.getElementById("sidebar")?.addEventListener("scroll", closeKebabMenu, { passive: true });

    document.addEventListener("keydown", (e) => {
      const modal = document.getElementById("photoModal");
      if (e.key === "Tab" && modal && !modal.classList.contains("hidden")) {
        const focusables = Array.from(modal.querySelectorAll('a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'));
        if (focusables.length) {
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
        return;
      }
      if (e.key === "Escape") {
        if (document.getElementById("sidebarKebabMenu")) {
          closeKebabMenu();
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
        } else if ((e.key === " " || e.key === "ArrowUp" || e.key === "ArrowDown") && !(e.target instanceof Element && e.target.closest("button"))) {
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
      const syncYearPills = () => {
        yearSwitch.querySelectorAll(".year-pill").forEach((b) => {
          const active = b.getAttribute("data-year") === state.yearFilter;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
      };
      syncYearPills();
      syncHeaderBrandSub();
      yearSwitch.querySelectorAll(".year-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
          const nextY = btn.getAttribute("data-year");
          if (!nextY || nextY === state.yearFilter) return;
          state.yearFilter = nextY;
          saveYearFilter(nextY);
          state.flashcardTag = "ALL";
          state.flashcardFilterMode = "all";
          state.flashcardBrowseMode = false;
          state.flashcardOrderIds = null;
          state.flashcardIdx = 0;
          state.flashcardFlipped = false;
          state.flashcardList = filterByYearMode(window.ITI_FLASHCARDS || [], getFlashcardYear);
          state.qbankFilter.page = 1;
          syncYearPills();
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
          else if (state.view === "notes" && state.currentChapterId) {
            renderChapter(mainEl, state.currentChapterId, state.currentSubSectionId);
          }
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
    const validViews = new Set(["dashboard", "qbank", "pyqbank", "quiz", "flashcards", "cheatsheet", "syllabus", "settings", "notes-current"]);

    if (initialPreset === "FULL_MOCK") {
      startPresetQuiz("FULL_MOCK");
    } else if (initialCh && window.ITI_NOTES[initialCh]) {
      openChapter(initialCh, initialSub || null);
    } else if (initialFc) {
      const targetId = Number(initialFc);
      const fcObj = (window.ITI_FLASHCARDS || []).find((f) => f.id === targetId);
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
        const foundIdx = list.findIndex((f) => f.id === targetId);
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
