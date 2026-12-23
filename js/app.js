// ============================================================================
// 医学物理士認定試験 CBT過去問演習アプリ メインロジック
// 多肢選択式（2019〜2024年度・540問）＋ 記述式（2022・2024年度・19題/65設問）対応
// ============================================================================
(function () {
  "use strict";

  const STORAGE_KEYS = {
    RESUME: "medphys_cbt_resume_v1",
    HISTORY: "medphys_cbt_history_v1",
    USER_ANSWERS: "medphys_cbt_user_answers_v1",
    SOLVED_STATS: "medphys_cbt_solved_stats_v1",
    SAVED_RESPONSES: "medphys_cbt_saved_responses_v1",
    PREFS: "medphys_cbt_prefs_v1"
  };

  // ==========================================================================
  // 1. 問題データの構築（物理工学・選択 / 医学生物・選択 / 記述問題）
  // ==========================================================================
  const ALL_QUESTIONS = (window.EXAM_QUESTIONS || []).map((q) => {
    const id = `${q.year}-${String(q.number).padStart(2, "0")}`;
    const meta = (window.EXAM_META && window.EXAM_META[id]) || {};
    return {
      ...q,
      id,
      type: "choice",
      domain: "physics",
      subject: meta.subject || "未分類",
      major: meta.major || "未分類",
      minor: meta.minor || "",
      sub: meta.sub || "",
      summary: meta.summary || ""
    };
  });

  const ALL_MEDBIO = (window.MEDBIO_QUESTIONS || []).map((q) => {
    const id = `mb-${q.year}-${String(q.number).padStart(2, "0")}`;
    const meta = (window.MEDBIO_META && window.MEDBIO_META[id]) || {};
    return {
      ...q,
      id,
      type: "choice",
      domain: "medbio",
      subject: meta.subject || "未分類",
      major: meta.major || "未分類",
      minor: meta.minor || "",
      sub: meta.sub || "",
      summary: meta.summary || ""
    };
  });

  const ALL_DESCRIPTIVE = (window.EXAM_DESCRIPTIVE_QUESTIONS || []).map((q) => ({
    ...q,
    type: "descriptive",
    domain: "physics"
  }));

  const QUESTION_BY_ID = {};
  ALL_QUESTIONS.forEach((q) => { QUESTION_BY_ID[q.id] = q; });
  ALL_MEDBIO.forEach((q) => { QUESTION_BY_ID[q.id] = q; });
  ALL_DESCRIPTIVE.forEach((q) => { QUESTION_BY_ID[q.id] = q; });

  // 選択問題（物理工学系・医学生物系）：科目×大項目ツリー
  const TAXONOMY_TREE = buildChoiceTaxonomyTree(window.EXAM_SUBJECTS, ALL_QUESTIONS);
  const MEDBIO_TAXONOMY_TREE = buildChoiceTaxonomyTree(window.MEDBIO_SUBJECTS, ALL_MEDBIO);
  // 記述問題：動的ツリー（主分類のみ / 関連含む・年度フィルタ対応）
  let DESC_TAXONOMY_TREE = [];

  function buildChoiceTaxonomyTree(subjectsDef, questionsList) {
    const subjects = (subjectsDef || []).map((s) => ({
      ...s,
      majors: [],
      totalCount: 0
    }));
    const subjMap = {};
    subjects.forEach((s) => { subjMap[s.name] = s; });

    (questionsList || []).forEach((q) => {
      const subj = subjMap[q.subject];
      if (!subj) return;
      subj.totalCount++;
      let maj = subj.majors.find((m) => m.name === q.major);
      if (!maj) {
        maj = {
          key: `${subj.name}||${q.major}`,
          subject: subj.name,
          name: q.major,
          questions: [],
          years: new Set()
        };
        subj.majors.push(maj);
      }
      maj.questions.push(q);
      maj.years.add(q.year);
    });

    subjects.forEach((s) => {
      s.majors.sort((a, b) => (parseInt(a.name, 10) || 999) - (parseInt(b.name, 10) || 999));
    });
    return subjects;
  }

  function buildDescriptiveTaxonomyTree(includeRelated, enabledYears) {
    const orderNames = (window.EXAM_SUBJECTS || []).map((s) => s.name);
    const subjMap = {};
    const subjects = [];

    ALL_DESCRIPTIVE.forEach((prob) => {
      if (enabledYears && !enabledYears.has(prob.year)) return;
      const entries = includeRelated && Array.isArray(prob.allMajors) && prob.allMajors.length > 0
        ? prob.allMajors.map((m) => ({
            subject: m.subject,
            major: m.major,
            isPrimary: m.subject === prob.subject && m.major === prob.major
          }))
        : [{ subject: prob.subject, major: prob.major, isPrimary: true }];

      entries.forEach(({ subject, major, isPrimary }) => {
        if (!subjMap[subject]) {
          const entry = {
            name: subject,
            majors: [],
            problemIds: new Set()
          };
          subjMap[subject] = entry;
          subjects.push(entry);
        }
        const subj = subjMap[subject];
        subj.problemIds.add(prob.id);

        let maj = subj.majors.find((m) => m.name === major);
        if (!maj) {
          maj = {
            key: `${subject}||${major}`,
            subject,
            name: major,
            problems: [],
            entries: [],
            problemIdSet: new Set(),
            years: new Set()
          };
          subj.majors.push(maj);
        }
        if (!maj.problemIdSet.has(prob.id)) {
          maj.problemIdSet.add(prob.id);
          maj.problems.push(prob);
          maj.entries.push({ problem: prob, isPrimary });
        }
        maj.years.add(prob.year);
      });
    });

    subjects.sort((a, b) => {
      const ia = orderNames.indexOf(a.name);
      const ib = orderNames.indexOf(b.name);
      return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
    });
    subjects.forEach((s) => {
      s.totalCount = s.problemIds.size;
      s.majors.sort((a, b) => (parseInt(a.name, 10) || 999) - (parseInt(b.name, 10) || 999));
      s.majors.forEach((m) => {
        m.entries.sort((a, b) => a.problem.year - b.problem.year || a.problem.orderInYear - b.problem.orderInYear);
        m.problems = m.entries.map((e) => e.problem);
      });
    });
    return subjects;
  }

  // ---------------- 永続化ヘルパー ----------------
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }
  function saveJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }

  function getMergedAnswers() {
    const base = window.EXAM_ANSWERS || {};
    const user = loadJSON(STORAGE_KEYS.USER_ANSWERS, {});
    const merged = {};
    Object.keys(base).forEach((k) => { merged[k] = { ...base[k], source: "file" }; });
    Object.keys(user).forEach((k) => {
      merged[k] = { ...(merged[k] || {}), ...user[k], source: "user" };
    });
    return merged;
  }

  function getSolvedStats() {
    return loadJSON(STORAGE_KEYS.SOLVED_STATS, {});
  }

  function getSavedResponses() {
    return loadJSON(STORAGE_KEYS.SAVED_RESPONSES, {});
  }

  function cloneAnswerValue(ans) {
    if (Array.isArray(ans)) return [...ans];
    if (ans && typeof ans === "object") {
      const out = {};
      Object.keys(ans).forEach((k) => {
        const v = ans[k] || {};
        out[k] = {
          text: v.text || "",
          blanks: v.blanks ? { ...v.blanks } : {}
        };
      });
      return out;
    }
    return undefined;
  }

  const UNDERSTANDING_META = {
    1: { mark: "△", label: "要復習", cls: "lv1", title: "理解度1：要復習（まだ理解できていない）" },
    2: { mark: "○", label: "もう少し", cls: "lv2", title: "理解度2：もう少し（曖昧・要確認）" },
    3: { mark: "◎", label: "理解済", cls: "lv3", title: "理解度3：理解済（しっかり理解した）" }
  };

  function getQuestionUnderstanding(qId, statsOpt) {
    const stats = statsOpt || getSolvedStats();
    const lv = Number((stats[qId] && stats[qId].understanding) || 0);
    return (lv === 1 || lv === 2 || lv === 3) ? lv : 0;
  }

  function isQuestionWrongStored(qId, statsOpt) {
    const stats = statsOpt || getSolvedStats();
    return !!(stats[qId] && stats[qId].wrong);
  }

  function buildUnderstandingPickerHtml(level, compact) {
    const lv = Number(level || 0);
    return `
      <div class="understanding-picker ${compact ? "is-compact" : ""}" role="group" aria-label="理解度（3段階）">
        <span class="understanding-label">理解度：</span>
        ${[1, 2, 3].map((n) => {
          const m = UNDERSTANDING_META[n];
          const active = lv === n;
          return `<button type="button" class="und-btn und-${m.cls} ${active ? "active" : ""}" data-level="${n}" aria-pressed="${active ? "true" : "false"}" title="${m.title}">${m.mark} ${m.label}</button>`;
        }).join("")}
      </div>
    `;
  }

  function setQuestionUnderstanding(qId, level) {
    if (!qId) return 0;
    const stats = getSolvedStats();
    const cur = stats[qId] || { attempts: 0, lastFlagged: false, lastUnknown: false, wrong: false, understanding: 0 };
    const nextLv = cur.understanding === level ? 0 : level;
    const nowIso = new Date().toISOString();
    cur.understanding = nextLv;
    cur.understandingAt = nowIso;
    if ((cur.attempts || 0) === 0 && !cur.lastFlagged && !cur.lastUnknown && !cur.wrong && !cur.understanding) {
      delete stats[qId];
    } else {
      stats[qId] = cur;
    }
    saveJSON(STORAGE_KEYS.SOLVED_STATS, stats);

    const savedMap = getSavedResponses();
    if (savedMap[qId]) {
      savedMap[qId].understanding = nextLv;
      savedMap[qId].updatedAt = nowIso;
      saveJSON(STORAGE_KEYS.SAVED_RESPONSES, savedMap);
    }

    if (state.session) {
      if (!state.session.understandings) state.session.understandings = {};
      state.session.understandings[qId] = nextLv;
      saveResume();
    }
    triggerAutoSync();
    return nextLv;
  }

  function setQuestionWrongVault(qId, isWrong) {
    if (!qId) return false;
    const stats = getSolvedStats();
    const cur = stats[qId] || { attempts: 0, lastFlagged: false, lastUnknown: false, wrong: false, understanding: 0 };
    const next = !!isWrong;
    const nowIso = new Date().toISOString();
    cur.wrong = next;
    cur.wrongAt = nowIso;
    if ((cur.attempts || 0) === 0 && !cur.lastFlagged && !cur.lastUnknown && !cur.wrong && !cur.understanding) {
      delete stats[qId];
    } else {
      stats[qId] = cur;
    }
    saveJSON(STORAGE_KEYS.SOLVED_STATS, stats);

    const savedMap = getSavedResponses();
    if (savedMap[qId]) {
      savedMap[qId].wrong = next;
      savedMap[qId].updatedAt = nowIso;
      saveJSON(STORAGE_KEYS.SAVED_RESPONSES, savedMap);
    }

    if (state.session) {
      if (!state.session.wrongs) state.session.wrongs = {};
      state.session.wrongs[qId] = next;
      saveResume();
    }
    triggerAutoSync();
    return next;
  }

  function persistQuestionRecord(q, opts) {
    if (!q || !state.session) return;
    const s = state.session;
    const ans = s.answers[q.id];
    const flag = !!s.flags[q.id];
    const unknown = !!(s.unknowns && s.unknowns[q.id]);
    const stats = getSolvedStats();
    const prevStat = stats[q.id] || {};
    const wrong = s.wrongs && typeof s.wrongs[q.id] === "boolean" ? s.wrongs[q.id] : !!prevStat.wrong;
    const understanding = (s.understandings && typeof s.understandings[q.id] === "number")
      ? s.understandings[q.id]
      : (prevStat.understanding || 0);
    const elim = (s.eliminated && s.eliminated[q.id]) || {};
    const elimKeys = Object.keys(elim).filter((k) => elim[k]);
    const touched = isQuestionAnswered(q, ans) || isQuestionPartiallyAnswered(q, ans);

    // 1. 問題ごとの回答記録を永続保存（次回再開時に復元するため）
    const savedMap = getSavedResponses();
    if (!touched && !flag && !unknown && !wrong && !understanding && elimKeys.length === 0) {
      delete savedMap[q.id];
    } else {
      const cleanElim = {};
      elimKeys.forEach((k) => { cleanElim[k] = true; });
      savedMap[q.id] = {
        answer: touched ? cloneAnswerValue(ans) : (q.type === "descriptive" ? {} : []),
        flag,
        unknown,
        wrong,
        understanding,
        eliminated: cleanElim,
        updatedAt: new Date().toISOString()
      };
    }
    saveJSON(STORAGE_KEYS.SAVED_RESPONSES, savedMap);

    // 2. 進捗統計（SOLVED_STATS）も即座に同期（途中中断してもホーム進捗バーに反映）
    const cur = stats[q.id] || { attempts: 0, lastFlagged: false, lastUnknown: false, wrong: false, understanding: 0 };
    if (touched) {
      cur.attempts = Math.max(1, cur.attempts || 0);
    } else if (opts && opts.clearAttemptsIfEmpty) {
      cur.attempts = 0;
    }
    cur.lastFlagged = flag;
    cur.lastUnknown = unknown;
    cur.wrong = wrong;
    cur.understanding = understanding;
    if ((cur.attempts || 0) === 0 && !cur.lastFlagged && !cur.lastUnknown && !cur.wrong && !cur.understanding) {
      delete stats[q.id];
    } else {
      stats[q.id] = cur;
    }
    saveJSON(STORAGE_KEYS.SOLVED_STATS, stats);
    triggerAutoSync();
  }

  function resetQuestionRecords(idList, options) {
    const idSet = new Set(idList || []);
    if (idSet.size === 0) return;
    const clearMarks = !options || options.clearMarks !== false;

    const savedMap = getSavedResponses();
    const stats = getSolvedStats();
    idSet.forEach((id) => {
      if (clearMarks) {
        delete savedMap[id];
        delete stats[id];
      } else {
        const prev = savedMap[id];
        const prevSt = stats[id];
        const keepFlag = !!((prev && prev.flag) || (prevSt && prevSt.lastFlagged));
        const keepUnk = !!((prev && prev.unknown) || (prevSt && prevSt.lastUnknown));
        const keepWrong = !!((prev && prev.wrong) || (prevSt && prevSt.wrong));
        const keepUnd = Number((prev && prev.understanding) || (prevSt && prevSt.understanding) || 0);
        if (keepFlag || keepUnk || keepWrong || keepUnd > 0) {
          const q = QUESTION_BY_ID[id];
          savedMap[id] = {
            answer: q && q.type === "descriptive" ? {} : [],
            flag: keepFlag,
            unknown: keepUnk,
            wrong: keepWrong,
            understanding: keepUnd,
            eliminated: {},
            updatedAt: new Date().toISOString()
          };
        } else {
          delete savedMap[id];
        }
        if (stats[id]) {
          stats[id].attempts = 0;
          if (!stats[id].lastFlagged && !stats[id].lastUnknown && !stats[id].wrong && !stats[id].understanding) delete stats[id];
        }
      }
    });
    saveJSON(STORAGE_KEYS.SAVED_RESPONSES, savedMap);
    saveJSON(STORAGE_KEYS.SOLVED_STATS, stats);

    // 中断セッション（RESUME）にも該当問題があれば同期クリア
    const resume = loadJSON(STORAGE_KEYS.RESUME, null);
    if (resume && Array.isArray(resume.questionIds)) {
      const allCovered = resume.questionIds.every((id) => idSet.has(id));
      if (allCovered) {
        localStorage.removeItem(STORAGE_KEYS.RESUME);
      } else {
        let changed = false;
        resume.questionIds.forEach((id) => {
          if (!idSet.has(id)) return;
          changed = true;
          if (resume.answers) delete resume.answers[id];
          if (resume.eliminated) delete resume.eliminated[id];
          if (clearMarks) {
            if (resume.flags) delete resume.flags[id];
            if (resume.unknowns) delete resume.unknowns[id];
          }
        });
        if (changed) saveJSON(STORAGE_KEYS.RESUME, resume);
      }
    }
  }

  // ---------------- アプリ状態 ----------------
  const state = {
    currentScreen: "home",
    examFormat: "choice", // "choice" | "medbio" | "descriptive"
    homeMode: "category", // "category" | "year" | "random"
    descScope: "primary", // "primary" | "related"
    descEnabledYears: new Set([2019, 2020, 2021, 2022, 2023, 2024]),
    activeSubjectByFormat: {
      choice: TAXONOMY_TREE[0] ? TAXONOMY_TREE[0].name : "",
      medbio: MEDBIO_TAXONOMY_TREE[0] ? MEDBIO_TAXONOMY_TREE[0].name : "",
      descriptive: ""
    },
    selectedMajorKeysByFormat: {
      choice: new Set(),
      medbio: new Set(),
      descriptive: new Set()
    },
    session: null,
    timerInterval: null,
    navFilter: "all",
    reviewFilter: "all",
    reviewReturnToCbt: false,
    wrongVaultFilter: {
      format: "choice",
      understanding: "all",
      subject: "all",
      sort: "recent"
    }
  };

  function rebuildDescriptiveTree() {
    DESC_TAXONOMY_TREE = buildDescriptiveTaxonomyTree(state.descScope === "related", state.descEnabledYears);
    const curActive = state.activeSubjectByFormat.descriptive;
    if (!DESC_TAXONOMY_TREE.some((s) => s.name === curActive)) {
      state.activeSubjectByFormat.descriptive = DESC_TAXONOMY_TREE[0] ? DESC_TAXONOMY_TREE[0].name : "";
    }
    // 現在のツリーに存在しない選択キーを整理
    const validKeys = new Set();
    DESC_TAXONOMY_TREE.forEach((s) => s.majors.forEach((m) => validKeys.add(m.key)));
    for (const k of Array.from(state.selectedMajorKeysByFormat.descriptive)) {
      if (!validKeys.has(k)) state.selectedMajorKeysByFormat.descriptive.delete(k);
    }
  }
  rebuildDescriptiveTree();

  function currentTree() {
    if (state.examFormat === "descriptive") return DESC_TAXONOMY_TREE;
    if (state.examFormat === "medbio") return MEDBIO_TAXONOMY_TREE;
    return TAXONOMY_TREE;
  }
  function currentActiveSubject() {
    return state.activeSubjectByFormat[state.examFormat];
  }
  function setCurrentActiveSubject(name) {
    state.activeSubjectByFormat[state.examFormat] = name;
  }
  function currentSelectedKeys() {
    return state.selectedMajorKeysByFormat[state.examFormat];
  }

  // ---------------- DOM 参照 ----------------
  const $ = (id) => document.getElementById(id);

  // ---------------- 初期化 ----------------
  function init() {
    applySavedPrefs();
    renderHome();
    bindHomeEvents();
    bindCbtEvents();
    bindReviewEvents();
    bindLightboxEvents();
    bindKeyboardShortcuts();
    checkResumeBanner();
    registerPwaServiceWorker();
    runStartupAutoSync();
  }

  function registerPwaServiceWorker() {
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.protocol === "http:")) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  }

  function triggerAutoSync() {
    if (!window.PROGRESS_SYNC) return;
    window.PROGRESS_SYNC.scheduleAutoSync(() => {
      if (state.currentScreen === "home") {
        renderHome();
        checkResumeBanner();
      }
    });
  }

  async function runStartupAutoSync() {
    if (!window.PROGRESS_SYNC) return;
    const cfg = window.PROGRESS_SYNC.getConfig();
    if (!cfg.autoSync || !cfg.token) return;
    if (typeof navigator !== "undefined" && navigator.onLine === false) return;
    try {
      const res = await window.PROGRESS_SYNC.syncWithGist("merge");
      if (res && !res.skipped) {
        if (state.currentScreen === "home") {
          renderHome();
          checkResumeBanner();
        }
        showToast(`クラウドと進捗を自動同期しました（演習済 ${res.summary.solvedCount}問）`);
      }
    } catch {
      // 起動時自動同期の失敗は操作を妨げないようサイレント処理
    }
  }

  function applySavedPrefs() {
    const prefs = loadJSON(STORAGE_KEYS.PREFS, { theme: "standard", fontsize: "md" });
    document.documentElement.dataset.theme = prefs.theme || "standard";
    document.documentElement.dataset.fontsize = prefs.fontsize || "md";
    syncToolbarState();
  }

  function savePrefs(patch) {
    const prefs = { ...loadJSON(STORAGE_KEYS.PREFS, { theme: "standard", fontsize: "md" }), ...patch };
    saveJSON(STORAGE_KEYS.PREFS, prefs);
  }

  function syncToolbarState() {
    const theme = document.documentElement.dataset.theme || "standard";
    const size = document.documentElement.dataset.fontsize || "md";
    document.querySelectorAll(".theme-btn").forEach((b) => {
      const isActive = b.dataset.theme === theme;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-pressed", isActive ? "true" : "false");
    });
    document.querySelectorAll(".font-btn").forEach((b) => b.classList.toggle("active", b.dataset.size === size));
    const metaTheme = $("meta-theme-color");
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "invert" ? "#0b1120" : (theme === "sepia" ? "#3d2f24" : "#1e3a5f"));
    }
  }

  function setSidebarOpen(open) {
    const sb = $("cbt-sidebar");
    const bd = $("cbt-sidebar-backdrop");
    if (sb) sb.classList.toggle("open", !!open);
    if (bd) bd.classList.toggle("open", !!open);
  }

  function showScreen(name) {
    state.currentScreen = name;
    ["home", "cbt", "review"].forEach((s) => {
      $(`screen-${s}`).classList.toggle("active", s === name);
    });
    window.scrollTo(0, 0);
  }

  // ==========================================================================
  // SCREEN 1: ホーム画面の描画と操作（選択問題 / 記述問題切替）
  // ==========================================================================
  function renderHome() {
    const isDesc = state.examFormat === "descriptive";
    const isMedbio = state.examFormat === "medbio";

    // 出題形式ボタンの同期
    document.querySelectorAll(".format-btn").forEach((b) => {
      const active = b.dataset.format === state.examFormat;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", active ? "true" : "false");
    });

    // 記述問題モードではランダム演習タブを非表示にし、必要ならcategoryへ戻す
    $("tab-random-mode").classList.toggle("hidden", isDesc);
    if (isDesc && state.homeMode === "random") {
      state.homeMode = "category";
    }
    $("tab-year-mode").textContent = isDesc
      ? "年度別 本番形式（記述式 / 90分）"
      : (isMedbio ? "年度別 本番形式（60問 / 80分）" : "年度別 本番形式（90問 / 135分）");

    document.querySelectorAll(".mode-tab").forEach((t) => t.classList.toggle("active", t.dataset.mode === state.homeMode));
    document.querySelectorAll(".mode-panel").forEach((p) => p.classList.toggle("active", p.id === `panel-${state.homeMode}`));
    $("category-launch-bar").classList.toggle("hidden", state.homeMode !== "category");
    $("desc-filter-bar").classList.toggle("hidden", !isDesc);

    if (isDesc) {
      rebuildDescriptiveTree();
      renderDescFilterBar();
    }

    $("sidebar-subject-heading").textContent = isDesc
      ? `科目を選択（記述式・${DESC_TAXONOMY_TREE.length}科目）`
      : (isMedbio ? `科目を選択（医学生物・${MEDBIO_TAXONOMY_TREE.length}科目）` : "科目を選択（物理工学・Ⅰ〜Ⅸ）");
    $("opt-timer-std").textContent = isDesc
      ? "本番換算（1題30分）"
      : (isMedbio ? "本番換算（1問80秒）" : "本番換算（1問1.5分）");
    $("selected-q-unit").textContent = isDesc ? "題" : "問";
    $("btn-start-category").textContent = isDesc
      ? "記述式CBT演習を開始する"
      : (isMedbio ? "医学生物CBT試験を開始する" : "CBT試験を開始する");

    renderOverallProgress();
    renderSubjectSidebar();
    renderMajorCards();
    renderYearGrid();
    if (!isDesc) renderRandomPanel();
    updateWrongTabBadge();
    renderWrongVault();
    updateLaunchSummary();
  }

  function updateWrongTabBadge() {
    const badge = $("tab-wrong-badge");
    if (!badge) return;
    const stats = getSolvedStats();
    const totalWrong = Object.keys(stats).filter((id) => stats[id] && stats[id].wrong && QUESTION_BY_ID[id]).length;
    badge.textContent = String(totalWrong);
    badge.classList.toggle("hidden", totalWrong === 0);
  }

  // ---------------- 進捗計算・プログレスバー描画ヘルパー ----------------
  function calcIdsProgress(idList, stats) {
    const uniqueIds = Array.from(new Set(idList || []));
    const total = uniqueIds.length;
    let solved = 0;
    let flagged = 0;
    let unknown = 0;
    let wrong = 0;
    uniqueIds.forEach((id) => {
      const st = stats[id];
      if (st && st.attempts > 0) solved += 1;
      if (st && st.lastFlagged) flagged += 1;
      if (st && st.lastUnknown) unknown += 1;
      if (st && st.wrong) wrong += 1;
    });
    const pct = total > 0 ? Math.round((solved / total) * 100) : 0;
    return { total, solved, remaining: total - solved, flagged, unknown, wrong, pct };
  }

  function getSubjectQuestionIds(subj, isDesc) {
    if (!subj) return [];
    if (isDesc) return Array.from(subj.problemIds || []);
    const ids = [];
    subj.majors.forEach((m) => m.questions.forEach((q) => ids.push(q.id)));
    return ids;
  }

  function getProgFillClass(pct) {
    if (pct >= 100) return "is-complete";
    if (pct >= 50) return "is-mid";
    return "";
  }

  function getProgPctClass(pct) {
    if (pct >= 100) return "is-complete";
    if (pct > 0) return "is-active";
    return "";
  }

  function buildProgTrackHtml(pct, sizeClass, ariaLabel) {
    const safePct = Math.max(0, Math.min(100, pct || 0));
    const fillCls = getProgFillClass(safePct);
    const ariaAttr = ariaLabel ? ` aria-label="${escapeHtml(ariaLabel)}"` : "";
    return `<div class="prog-track ${sizeClass || "prog-md"}" role="progressbar" aria-valuenow="${safePct}" aria-valuemin="0" aria-valuemax="100"${ariaAttr}><div class="prog-fill ${fillCls}" style="width:${safePct}%"></div></div>`;
  }

  function renderOverallProgress() {
    const box = $("home-overall-progress");
    if (!box) return;
    const isDesc = state.examFormat === "descriptive";
    const isMedbio = state.examFormat === "medbio";
    const stats = getSolvedStats();
    const unit = isDesc ? "題" : "問";
    let ids;
    let label;
    if (isDesc) {
      const activeYears = Array.from(state.descEnabledYears).sort();
      const filteredProbs = ALL_DESCRIPTIVE.filter((p) => state.descEnabledYears.has(p.year));
      ids = filteredProbs.map((p) => p.id);
      const yrText = activeYears.length === 6
        ? "全6年"
        : (activeYears.length === 0 ? "年度未選択" : `${activeYears.join("・")}年`);
      label = `全体の学習進捗（記述問題・${yrText}）`;
    } else if (isMedbio) {
      ids = ALL_MEDBIO.map((q) => q.id);
      label = "全体の学習進捗（医学生物系・選択問題 全7科目）";
    } else {
      ids = ALL_QUESTIONS.map((q) => q.id);
      label = "全体の学習進捗（物理工学系・選択問題 全9科目）";
    }
    const prog = calcIdsProgress(ids, stats);
    const pctCls = getProgPctClass(prog.pct);
    const hasAnyRecords = prog.solved > 0 || prog.flagged > 0 || prog.unknown > 0 || prog.wrong > 0;
    box.innerHTML = `
      <div class="overall-progress-top">
        <div class="overall-progress-title">
          <span>${escapeHtml(label)}</span>
          ${prog.flagged > 0 ? `<span class="prog-flag-pill" title="見直しフラグが付いている問題">⚑ 要見直し ${prog.flagged}${unit}</span>` : ""}
          ${prog.unknown > 0 ? `<span class="prog-unknown-pill" title="「わからない」マークが付いている問題">? わからない ${prog.unknown}${unit}</span>` : ""}
          ${prog.wrong > 0 ? `<span class="prog-wrong-pill" title="間違い格納庫に入っている問題">✕ 間違い格納庫 ${prog.wrong}${unit}</span>` : ""}
        </div>
        <div class="overall-progress-nums">
          <span>演習済 <strong>${prog.solved}</strong> / ${prog.total}${unit}</span>
          <span>（未演習 ${prog.remaining}${unit}）</span>
          <span class="overall-progress-pct prog-pct ${pctCls}">${prog.pct}%</span>
        </div>
      </div>
      ${buildProgTrackHtml(prog.pct, "prog-lg", label)}
      <div class="overall-progress-actions">
        <div class="overall-progress-actions-left">
          ${prog.wrong > 0 ? `<button type="button" id="btn-home-study-wrong" class="btn btn-wrong-soft btn-sm">✕ 間違い格納庫を復習（${prog.wrong}${unit}）</button>` : ""}
          ${prog.unknown > 0 ? `<button type="button" id="btn-home-study-unknown" class="btn btn-unknown-soft btn-sm">? 「わからない」問題を勉強し直す（${prog.unknown}${unit}）</button>` : ""}
          ${prog.wrong === 0 && prog.unknown === 0 ? `<span class="muted" style="font-size:0.78rem;">※ 解答は自動で記録され、同じ分野・年度を開くと続きから再開できます</span>` : ""}
        </div>
        <div class="overall-progress-actions-right">
          <button type="button" id="btn-open-reset-modal" class="btn btn-reset-outline btn-sm" ${hasAnyRecords ? "" : "disabled"} title="回答記録をリセットして一からやり直す">回答をリセット</button>
        </div>
      </div>
    `;

    const studyWrongBtn = $("btn-home-study-wrong");
    if (studyWrongBtn) {
      studyWrongBtn.addEventListener("click", () => {
        state.wrongVaultFilter.format = state.examFormat;
        state.homeMode = "wrong";
        renderHome();
      });
    }
    const studyUnknownBtn = $("btn-home-study-unknown");
    if (studyUnknownBtn) {
      studyUnknownBtn.addEventListener("click", () => startUnknownStudySession(ids));
    }
    const resetBtn = $("btn-open-reset-modal");
    if (resetBtn) {
      resetBtn.addEventListener("click", openResetAnswersModal);
    }
  }

  function getQuestionFormatKey(q) {
    if (!q) return "choice";
    if (q.type === "descriptive") return "descriptive";
    return q.domain === "medbio" ? "medbio" : "choice";
  }

  function renderWrongVault() {
    const root = $("wrong-vault-root");
    if (!root) return;
    const stats = getSolvedStats();
    const f = state.wrongVaultFilter;

    // 形式別に間違い格納庫の問題を集計
    const byFormat = { choice: [], medbio: [], descriptive: [] };
    Object.keys(stats).forEach((id) => {
      const st = stats[id];
      const q = QUESTION_BY_ID[id];
      if (!st || !st.wrong || !q) return;
      byFormat[getQuestionFormatKey(q)].push({
        q,
        st,
        understanding: getQuestionUnderstanding(id, stats),
        wrongAt: st.wrongAt || ""
      });
    });

    const totalAll = byFormat.choice.length + byFormat.medbio.length + byFormat.descriptive.length;
    // 現在のフィルタ形式が空で、他形式に格納問題がある場合は最初にヒットする形式を案内できるように維持
    if (!byFormat[f.format]) f.format = state.examFormat;
    const fmtItems = byFormat[f.format];
    const isDesc = f.format === "descriptive";
    const unit = isDesc ? "題" : "問";
    const fmtName = f.format === "descriptive" ? "記述問題" : (f.format === "medbio" ? "医学生物・選択" : "物理工学・選択");

    // 科目リスト（現在の形式内の格納問題から生成）
    const subjectNames = Array.from(new Set(fmtItems.map((it) => it.q.subject)));
    if (f.subject !== "all" && !subjectNames.includes(f.subject)) {
      f.subject = "all";
    }

    // 理解度別カウント
    const undCounts = { all: fmtItems.length, 1: 0, 2: 0, 3: 0, 0: 0 };
    fmtItems.forEach((it) => { undCounts[it.understanding] = (undCounts[it.understanding] || 0) + 1; });

    // フィルタ適用
    let filtered = fmtItems.filter((it) => {
      if (f.subject !== "all" && it.q.subject !== f.subject) return false;
      if (f.understanding !== "all" && String(it.understanding) !== String(f.understanding)) return false;
      return true;
    });

    // 並び替え
    if (f.sort === "understanding") {
      filtered.sort((a, b) => {
        const ua = a.understanding === 0 ? 1.5 : a.understanding;
        const ub = b.understanding === 0 ? 1.5 : b.understanding;
        if (ua !== ub) return ua - ub;
        return a.q.year - b.q.year || (a.q.number || a.q.orderInYear || 0) - (b.q.number || b.q.orderInYear || 0);
      });
    } else if (f.sort === "chronological") {
      filtered.sort((a, b) => a.q.year - b.q.year || (a.q.number || a.q.orderInYear || 0) - (b.q.number || b.q.orderInYear || 0));
    } else {
      filtered.sort((a, b) => {
        const ta = a.wrongAt ? Date.parse(a.wrongAt) : 0;
        const tb = b.wrongAt ? Date.parse(b.wrongAt) : 0;
        if (tb !== ta) return tb - ta;
        return b.q.year - a.q.year || (a.q.number || a.q.orderInYear || 0) - (b.q.number || b.q.orderInYear || 0);
      });
    }

    const lv1Items = fmtItems.filter((it) => it.understanding === 1);

    root.innerHTML = `
      <div class="vault-control-card">
        <div class="vault-format-tabs" role="group" aria-label="格納庫の出題形式切替">
          <button type="button" class="vault-fmt-btn ${f.format === "choice" ? "active" : ""}" data-vfmt="choice">
            物理工学・選択 <span class="vault-cnt">${byFormat.choice.length}</span>
          </button>
          <button type="button" class="vault-fmt-btn ${f.format === "medbio" ? "active" : ""}" data-vfmt="medbio">
            医学生物・選択 <span class="vault-cnt">${byFormat.medbio.length}</span>
          </button>
          <button type="button" class="vault-fmt-btn ${f.format === "descriptive" ? "active" : ""}" data-vfmt="descriptive">
            記述問題 <span class="vault-cnt">${byFormat.descriptive.length}</span>
          </button>
        </div>

        <div class="vault-filter-row">
          <div class="vault-und-chips" role="group" aria-label="理解度で絞り込み">
            <button type="button" class="vault-chip ${f.understanding === "all" ? "active" : ""}" data-vund="all">すべて (${undCounts.all})</button>
            <button type="button" class="vault-chip is-lv1 ${f.understanding === "1" ? "active" : ""}" data-vund="1">△ 要復習 (${undCounts[1]})</button>
            <button type="button" class="vault-chip is-lv2 ${f.understanding === "2" ? "active" : ""}" data-vund="2">○ もう少し (${undCounts[2]})</button>
            <button type="button" class="vault-chip is-lv3 ${f.understanding === "3" ? "active" : ""}" data-vund="3">◎ 理解済 (${undCounts[3]})</button>
            <button type="button" class="vault-chip ${f.understanding === "0" ? "active" : ""}" data-vund="0">未評価 (${undCounts[0]})</button>
          </div>
          <div class="vault-selects">
            <select id="vault-subject-select" aria-label="科目で絞り込み">
              <option value="all">すべての科目</option>
              ${subjectNames.map((sn) => `<option value="${escapeHtml(sn)}" ${f.subject === sn ? "selected" : ""}>${escapeHtml(sn)}</option>`).join("")}
            </select>
            <select id="vault-sort-select" aria-label="並び替え">
              <option value="recent" ${f.sort === "recent" ? "selected" : ""}>格納が新しい順</option>
              <option value="understanding" ${f.sort === "understanding" ? "selected" : ""}>理解度が低い順</option>
              <option value="chronological" ${f.sort === "chronological" ? "selected" : ""}>年度・問番号順</option>
            </select>
          </div>
        </div>

        <div class="vault-launch-row">
          <div class="vault-launch-btns">
            <button type="button" id="btn-vault-start-seq" class="btn btn-primary btn-sm" ${filtered.length === 0 ? "disabled" : ""}>
              表示中の ${filtered.length}${unit}をまとめて演習
            </button>
            <button type="button" id="btn-vault-start-rand" class="btn btn-secondary btn-sm" ${filtered.length === 0 ? "disabled" : ""}>
              ランダム順で演習
            </button>
            ${lv1Items.length > 0 ? `<button type="button" id="btn-vault-start-lv1" class="btn btn-wrong-soft btn-sm">△ 要復習のみ集中演習（${lv1Items.length}${unit}）</button>` : ""}
          </div>
          <div class="muted" style="font-size:0.8rem;">全形式合計：${totalAll}件格納中</div>
        </div>
      </div>

      <div id="wrong-vault-list" class="wrong-vault-list"></div>
    `;

    root.querySelectorAll(".vault-fmt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.wrongVaultFilter.format = btn.dataset.vfmt;
        state.wrongVaultFilter.subject = "all";
        renderWrongVault();
      });
    });
    root.querySelectorAll(".vault-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.wrongVaultFilter.understanding = btn.dataset.vund;
        renderWrongVault();
      });
    });
    $("vault-subject-select").addEventListener("change", (e) => {
      state.wrongVaultFilter.subject = e.target.value;
      renderWrongVault();
    });
    $("vault-sort-select").addEventListener("change", (e) => {
      state.wrongVaultFilter.sort = e.target.value;
      renderWrongVault();
    });

    const launchVault = (items, shuffle, titlePrefix) => {
      if (!items || items.length === 0) return;
      const qs = shuffle ? shuffleArray(items.map((it) => it.q)) : items.map((it) => it.q);
      startSession({
        format: f.format,
        title: `${titlePrefix}${fmtName}（${qs.length}${unit}）`,
        questions: qs,
        selectedMajorKeys: [],
        timerMode: "countup",
        limitSeconds: 0,
        hideSource: false,
        freshAnswers: true
      });
    };

    $("btn-vault-start-seq").addEventListener("click", () => launchVault(filtered, false, "【間違い格納庫】"));
    $("btn-vault-start-rand").addEventListener("click", () => launchVault(filtered, true, "【間違い格納庫・ランダム】"));
    const lv1Btn = $("btn-vault-start-lv1");
    if (lv1Btn) {
      lv1Btn.addEventListener("click", () => launchVault(lv1Items, false, "【間違い格納庫・△要復習】"));
    }

    const listEl = $("wrong-vault-list");
    if (filtered.length === 0) {
      listEl.innerHTML = `
        <div class="vault-empty-card">
          <div class="vault-empty-title">${fmtItems.length === 0 ? `${fmtName}の間違い格納庫は空です` : "条件に一致する問題はありません"}</div>
          <p class="muted" style="margin:6px 0 0;">
            ${fmtItems.length === 0
              ? "CBT試験画面や解答見直し画面で <strong>「✕ 間違えた」</strong> を押すと、ここに問題が格納されます（暫定正解が登録されている問題で誤答した場合も自動で格納されます）。"
              : "理解度や科目の絞り込み条件を変更してみてください。"}
          </p>
        </div>
      `;
      return;
    }

    filtered.forEach((it) => {
      const q = it.q;
      const qTitle = q.type === "descriptive"
        ? `${q.year}年度 ${q.examSubject} ${q.problemLabel}（${q.theme}）`
        : `${q.year}年度 問${q.number}`;
      const rawPreview = htmlToCleanText(q.type === "descriptive" ? q.stem : q.text);
      const preview = rawPreview.length > 135 ? rawPreview.slice(0, 135) + "…" : rawPreview;
      const hasFig = !!(q.figure || q.stemFigure);
      const dateStr = it.wrongAt
        ? new Date(it.wrongAt).toLocaleDateString("ja-JP", { month: "2-digit", day: "2-digit" })
        : "";

      const card = document.createElement("article");
      card.className = "vault-q-card";
      card.innerHTML = `
        <div class="vault-q-head">
          <div class="vault-q-meta">
            <span class="rev-badge num">${escapeHtml(qTitle)}</span>
            <span class="rev-badge src">${escapeHtml(q.subject)} ｜ ${escapeHtml(q.major)}</span>
            ${hasFig ? `<span class="vault-fig-tag">図表あり</span>` : ""}
            ${dateStr ? `<span class="muted" style="font-size:0.75rem;">格納: ${dateStr}</span>` : ""}
          </div>
          <button type="button" class="btn btn-ghost btn-sm vault-remove-btn" title="理解できたので間違い格納庫から外す">✓ 格納庫から外す</button>
        </div>
        <div class="vault-q-preview">${escapeHtml(preview)}</div>
        <div class="vault-q-footer">
          ${buildUnderstandingPickerHtml(it.understanding, true)}
          <div class="vault-q-actions">
            <button type="button" class="btn btn-primary btn-sm vault-solve-one">この1問を解く</button>
            <button type="button" class="btn btn-secondary btn-sm vault-review-one">解答・メモを見る</button>
          </div>
        </div>
      `;

      card.querySelectorAll(".und-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const lv = parseInt(btn.dataset.level, 10);
          setQuestionUnderstanding(q.id, lv);
          renderWrongVault();
        });
      });

      card.querySelector(".vault-remove-btn").addEventListener("click", () => {
        setQuestionWrongVault(q.id, false);
        updateWrongTabBadge();
        renderOverallProgress();
        renderWrongVault();
        showToast(`${qTitle} を間違い格納庫から外しました`);
      });

      card.querySelector(".vault-solve-one").addEventListener("click", () => {
        startSession({
          format: f.format,
          title: `【間違い復習】${qTitle}`,
          questions: [q],
          selectedMajorKeys: [],
          timerMode: "countup",
          limitSeconds: 0,
          hideSource: false,
          freshAnswers: true
        });
      });

      card.querySelector(".vault-review-one").addEventListener("click", () => {
        openSingleQuestionReview(q, f.format);
      });

      listEl.appendChild(card);
    });
  }

  function openSingleQuestionReview(q, formatKey) {
    const savedMap = getSavedResponses();
    const stats = getSolvedStats();
    const rec = savedMap[q.id];
    const st = stats[q.id] || {};
    const answers = {};
    if (rec && rec.answer !== undefined) answers[q.id] = cloneAnswerValue(rec.answer);
    state.session = {
      id: "vault_view_" + Date.now(),
      format: formatKey || getQuestionFormatKey(q),
      title: `【間違い格納庫】${q.type === "descriptive" ? q.title : `${q.year}年度 問${q.number}`}`,
      questions: [q],
      questionIds: [q.id],
      selectedMajorKeys: [],
      currentIndex: 0,
      answers,
      flags: st.lastFlagged ? { [q.id]: true } : {},
      unknowns: st.lastUnknown ? { [q.id]: true } : {},
      wrongs: st.wrong ? { [q.id]: true } : {},
      understandings: { [q.id]: getQuestionUnderstanding(q.id, stats) },
      eliminated: {},
      memo: "",
      timerMode: "countup",
      limitSeconds: 0,
      elapsedSeconds: 0,
      paused: false,
      hideSource: false,
      startedAt: new Date().toISOString()
    };
    state.reviewReturnToCbt = false;
    state.reviewFilter = "all";
    renderReviewScreen();
    showScreen("review");
  }

  function startUnknownStudySession(scopeIds) {
    const isDesc = state.examFormat === "descriptive";
    const isMedbio = state.examFormat === "medbio";
    const stats = getSolvedStats();
    const pool = (scopeIds || [])
      .filter((id) => stats[id] && stats[id].lastUnknown && QUESTION_BY_ID[id])
      .map((id) => QUESTION_BY_ID[id]);
    if (pool.length === 0) {
      showToast("「わからない」マークが付いた問題はありません。");
      return;
    }
    const unit = isDesc ? "題" : "問";
    const fmtLabel = isDesc ? "記述問題" : (isMedbio ? "医学生物系・選択問題" : "物理工学系・選択問題");
    startSession({
      format: state.examFormat,
      title: `【わからない復習】${fmtLabel}（${pool.length}${unit}）`,
      questions: pool,
      selectedMajorKeys: [],
      timerMode: "countup",
      limitSeconds: 0,
      hideSource: false,
      freshAnswers: true
    });
  }

  function renderDescFilterBar() {
    document.querySelectorAll('input[name="descScope"]').forEach((r) => {
      r.checked = r.value === state.descScope;
    });
    const yrWrap = $("desc-year-checks");
    yrWrap.innerHTML = [2019, 2020, 2021, 2022, 2023, 2024].map((y) => `
      <label class="chip-check" style="padding:4px 9px;font-size:0.82rem;">
        <input type="checkbox" class="desc-yr-cb" value="${y}" ${state.descEnabledYears.has(y) ? "checked" : ""}>
        <span>${y}年</span>
      </label>
    `).join("");
    yrWrap.querySelectorAll(".desc-yr-cb").forEach((cb) => {
      cb.addEventListener("change", () => {
        const y = parseInt(cb.value, 10);
        if (cb.checked) state.descEnabledYears.add(y);
        else state.descEnabledYears.delete(y);
        renderHome();
      });
    });
  }

  function renderSubjectSidebar() {
    const list = $("subject-list");
    list.innerHTML = "";
    const isDesc = state.examFormat === "descriptive";
    const tree = currentTree();
    const selKeys = currentSelectedKeys();
    const activeName = currentActiveSubject();
    const stats = getSolvedStats();

    tree.forEach((subj) => {
      let selectedCount = 0;
      if (isDesc) {
        const pickedProbs = new Set();
        subj.majors.forEach((m) => {
          if (selKeys.has(m.key)) m.problems.forEach((p) => pickedProbs.add(p.id));
        });
        selectedCount = pickedProbs.size;
      } else {
        subj.majors.forEach((m) => {
          if (selKeys.has(m.key)) selectedCount += m.questions.length;
        });
      }

      const unit = isDesc ? "題" : "問";
      const totalBadge = isDesc ? `${subj.totalCount}題` : `${subj.totalCount}`;
      const subjProg = calcIdsProgress(getSubjectQuestionIds(subj, isDesc), stats);
      const li = document.createElement("li");
      li.className = "subject-item" + (subj.name === activeName ? " active" : "");
      li.innerHTML = `
        <div class="subject-item-top">
          <div class="subject-item-name">${escapeHtml(subj.name)}</div>
          <div class="subject-item-meta">
            ${selectedCount > 0 ? `<span class="count-pill has-sel">${selectedCount}${unit}</span>` : ""}
            <span class="count-pill">${totalBadge}</span>
          </div>
        </div>
        <div class="subject-item-prog">
          ${buildProgTrackHtml(subjProg.pct, "prog-sm", `${subj.name}の進捗`)}
          <span class="subject-prog-text ${subjProg.pct >= 100 ? "is-complete" : ""}">${subjProg.solved}/${subjProg.total} (${subjProg.pct}%)</span>
        </div>
      `;
      li.addEventListener("click", () => {
        setCurrentActiveSubject(subj.name);
        renderSubjectSidebar();
        renderMajorCards();
      });
      list.appendChild(li);
    });
  }

  function renderMajorCards() {
    const isDesc = state.examFormat === "descriptive";
    const tree = currentTree();
    const subj = tree.find((s) => s.name === currentActiveSubject());
    const grid = $("major-grid");
    const heroProgEl = $("current-subject-progress");
    grid.innerHTML = "";
    if (!subj) {
      $("current-subject-title").textContent = "該当する問題がありません";
      $("current-subject-sub").textContent = "対象年度を1つ以上選択してください。";
      if (heroProgEl) heroProgEl.innerHTML = "";
      return;
    }

    const selKeys = currentSelectedKeys();
    const stats = getSolvedStats();
    const unit = isDesc ? "題" : "問";

    // 選択中科目の詳細進捗バーを描画
    if (heroProgEl) {
      const subjProg = calcIdsProgress(getSubjectQuestionIds(subj, isDesc), stats);
      const pctCls = getProgPctClass(subjProg.pct);
      heroProgEl.innerHTML = `
        <div class="subject-hero-top">
          <div class="subject-hero-label">
            <span>この科目の進捗</span>
            <span class="subject-hero-counts">演習済 <strong>${subjProg.solved}</strong> / ${subjProg.total}${unit}（未演習 ${subjProg.remaining}${unit}）</span>
          </div>
          <div class="subject-hero-right">
            ${subjProg.flagged > 0 ? `<span class="prog-flag-pill">⚑ 要見直し ${subjProg.flagged}${unit}</span>` : ""}
            ${subjProg.unknown > 0 ? `<span class="prog-unknown-pill">? わからない ${subjProg.unknown}${unit}</span>` : ""}
            <span class="subject-hero-pct prog-pct ${pctCls}">${subjProg.pct}%</span>
          </div>
        </div>
        ${buildProgTrackHtml(subjProg.pct, "prog-md", `${subj.name}の進捗`)}
      `;
    }

    if (isDesc) {
      const scopeNote = state.descScope === "related" ? "・関連大項目含む" : "・主分類";
      $("current-subject-title").textContent = `${subj.name}（記述式 ${subj.totalCount}題${scopeNote}）`;
      $("current-subject-sub").textContent = "出題基準ブループリントの大項目ごとに記述式過去問を選択して演習できます（複数選択・科目横断も可能）";

      subj.majors.forEach((m) => {
        const isSelected = selKeys.has(m.key);
        const majorProg = calcIdsProgress(m.problems.map((p) => p.id), stats);
        const pctCls = getProgPctClass(majorProg.pct);
        const years = Array.from(m.years).sort();
        const yearLabel = years.length === 1 ? `${years[0]}年` : `${years[0]}〜${years[years.length - 1]}年`;

        const previewHtml = m.entries.map(({ problem, isPrimary }) =>
          `<div class="desc-preview-chip"><strong>${problem.year}年 ${escapeHtml(problem.problemLabel)}</strong>：${escapeHtml(problem.theme)}${!isPrimary ? '<span class="desc-rel-badge">関連</span>' : ""}</div>`
        ).join("");

        const card = document.createElement("label");
        card.className = "major-card" + (isSelected ? " selected" : "");
        card.innerHTML = `
          <div class="major-card-top">
            <input type="checkbox" ${isSelected ? "checked" : ""}>
            <div class="major-card-title">${escapeHtml(m.name)}</div>
          </div>
          <div class="major-card-meta">
            <span>収録：<strong>${m.problems.length}題</strong></span>
            <span>出題年：${yearLabel}</span>
          </div>
          <div class="major-desc-previews">${previewHtml}</div>
          <div class="major-prog-box">
            <div class="major-prog-head">
              <span class="major-prog-label">
                <span>演習済 <strong>${majorProg.solved}</strong>/${majorProg.total}題</span>
                ${majorProg.flagged > 0 ? `<span class="prog-flag-pill">⚑ ${majorProg.flagged}</span>` : ""}
                ${majorProg.unknown > 0 ? `<span class="prog-unknown-pill">? ${majorProg.unknown}</span>` : ""}
              </span>
              <span class="prog-pct ${pctCls}">${majorProg.pct}%</span>
            </div>
            ${buildProgTrackHtml(majorProg.pct, "prog-md", `${m.name}の進捗`)}
          </div>
        `;
        card.querySelector("input").addEventListener("change", (e) => {
          if (e.target.checked) selKeys.add(m.key);
          else selKeys.delete(m.key);
          card.classList.toggle("selected", e.target.checked);
          renderSubjectSidebar();
          updateLaunchSummary();
        });
        grid.appendChild(card);
      });
    } else {
      $("current-subject-title").textContent = `${subj.name}（${subj.range}・全${subj.totalCount}問）`;
      $("current-subject-sub").textContent = "大項目を選択して演習できます（複数選択・科目横断も可能）";

      subj.majors.forEach((m) => {
        const isSelected = selKeys.has(m.key);
        const majorProg = calcIdsProgress(m.questions.map((q) => q.id), stats);
        const pctCls = getProgPctClass(majorProg.pct);
        const years = Array.from(m.years).sort();
        const yearLabel = years.length === 1 ? `${years[0]}年` : `${years[0]}〜${years[years.length - 1]}年`;

        const card = document.createElement("label");
        card.className = "major-card" + (isSelected ? " selected" : "");
        card.innerHTML = `
          <div class="major-card-top">
            <input type="checkbox" ${isSelected ? "checked" : ""}>
            <div class="major-card-title">${escapeHtml(m.name)}</div>
          </div>
          <div class="major-card-meta">
            <span>収録：<strong>${m.questions.length}問</strong></span>
            <span>出題年：${yearLabel}</span>
          </div>
          <div class="major-prog-box">
            <div class="major-prog-head">
              <span class="major-prog-label">
                <span>演習済 <strong>${majorProg.solved}</strong>/${majorProg.total}問</span>
                ${majorProg.flagged > 0 ? `<span class="prog-flag-pill">⚑ ${majorProg.flagged}</span>` : ""}
                ${majorProg.unknown > 0 ? `<span class="prog-unknown-pill">? ${majorProg.unknown}</span>` : ""}
              </span>
              <span class="prog-pct ${pctCls}">${majorProg.pct}%</span>
            </div>
            ${buildProgTrackHtml(majorProg.pct, "prog-md", `${m.name}の進捗`)}
          </div>
        `;
        card.querySelector("input").addEventListener("change", (e) => {
          if (e.target.checked) selKeys.add(m.key);
          else selKeys.delete(m.key);
          card.classList.toggle("selected", e.target.checked);
          renderSubjectSidebar();
          updateLaunchSummary();
        });
        grid.appendChild(card);
      });
    }
  }

  function getSelectedCategoryQuestions() {
    const selKeys = currentSelectedKeys();
    if (state.examFormat === "descriptive") {
      const seen = new Set();
      const selected = [];
      DESC_TAXONOMY_TREE.forEach((s) => {
        s.majors.forEach((m) => {
          if (selKeys.has(m.key)) {
            m.problems.forEach((p) => {
              if (!seen.has(p.id)) {
                seen.add(p.id);
                selected.push(p);
              }
            });
          }
        });
      });
      return selected;
    } else {
      const selected = [];
      currentTree().forEach((s) => {
        s.majors.forEach((m) => {
          if (selKeys.has(m.key)) {
            selected.push(...m.questions);
          }
        });
      });
      return selected;
    }
  }

  function updateLaunchSummary() {
    const qs = getSelectedCategoryQuestions();
    const selKeys = currentSelectedKeys();
    $("selected-q-count").textContent = qs.length;
    $("selected-cat-count").textContent = `（${selKeys.size}大項目）`;
    $("btn-start-category").disabled = qs.length === 0;
  }

  function renderYearGrid() {
    const grid = $("year-grid");
    grid.innerHTML = "";
    const stats = getSolvedStats();
    const isDesc = state.examFormat === "descriptive";
    const isMedbio = state.examFormat === "medbio";

    if (isDesc) {
      $("year-panel-title").textContent = "年度別 記述式 物理工学系（2019〜2024年度・全59題）";
      $("year-panel-desc").textContent = "記述式試験の本番試験時間（90分・5科目中3科目各1問を選択解答）に合わせて2019〜2024年度の過去問に挑戦できます。";

      [2024, 2023, 2022, 2021, 2020, 2019].forEach((yr) => {
        const qs = ALL_DESCRIPTIVE.filter((q) => q.year === yr).sort((a, b) => a.orderInYear - b.orderInYear);
        const yrProg = calcIdsProgress(qs.map((q) => q.id), stats);
        const pctCls = getProgPctClass(yrProg.pct);
        const subTotal = qs.reduce((acc, q) => acc + q.subQuestions.length, 0);
        const card = document.createElement("div");
        card.className = "year-card";
        card.innerHTML = `
          <div class="year-card-head">
            <h3>${yr}年度（記述式）</h3>
            <span class="mini-tag ${yrProg.pct >= 100 ? "done" : ""}">演習済 ${yrProg.solved}/${yrProg.total}題</span>
          </div>
          <div class="year-card-specs">
            <span>収録 ${qs.length} 題（全${subTotal}設問）</span>
            <span>本番試験時間 90分</span>
          </div>
          <div class="muted" style="font-size:0.8rem;">
            ${yr === 2024 ? "放射線診断・核医学・治療・計測（各A/B）＋保健物理（A）" : "5科目×各2問（放射線診断・核医学・治療・計測・保健物理）"}
          </div>
          <div class="year-prog-box">
            <div class="year-prog-head">
              <span>進捗 ${yrProg.solved}/${yrProg.total}題${yrProg.flagged > 0 ? ` <span class="prog-flag-pill">⚑ ${yrProg.flagged}</span>` : ""}${yrProg.unknown > 0 ? ` <span class="prog-unknown-pill">? ${yrProg.unknown}</span>` : ""}</span>
              <span class="prog-pct ${pctCls}">${yrProg.pct}%</span>
            </div>
            ${buildProgTrackHtml(yrProg.pct, "prog-md", `${yr}年度記述式の進捗`)}
          </div>
          <div class="year-card-actions">
            <button type="button" class="btn btn-primary btn-sm start-year-std">${yrProg.solved > 0 && yrProg.solved < yrProg.total ? "続きから開始（90分）" : "本番時間で開始（90分）"}</button>
            <button type="button" class="btn btn-secondary btn-sm start-year-free">${yrProg.solved > 0 && yrProg.solved < yrProg.total ? "続きから（無制限）" : "時間無制限"}</button>
            ${yrProg.solved > 0 || yrProg.flagged > 0 || yrProg.unknown > 0 ? `<button type="button" class="btn btn-reset-outline btn-sm reset-year-btn" title="${yr}年度の回答記録をリセット">リセット</button>` : ""}
          </div>
        `;
        card.querySelector(".start-year-std").addEventListener("click", () => {
          startSession({
            format: "descriptive",
            title: `${yr}年度 記述式 物理工学系（${qs.length}題・90分）`,
            questions: qs,
            selectedMajorKeys: [],
            timerMode: "countdown",
            limitSeconds: 90 * 60,
            hideSource: false
          });
        });
        card.querySelector(".start-year-free").addEventListener("click", () => {
          startSession({
            format: "descriptive",
            title: `${yr}年度 記述式 物理工学系（${qs.length}題・時間無制限）`,
            questions: qs,
            selectedMajorKeys: [],
            timerMode: "countup",
            limitSeconds: 0,
            hideSource: false
          });
        });
        const yrResetBtn = card.querySelector(".reset-year-btn");
        if (yrResetBtn) {
          yrResetBtn.addEventListener("click", () => {
            openConfirmResetIdsModal(qs.map((q) => q.id), `${yr}年度（記述式・${qs.length}題）`);
          });
        }
        grid.appendChild(card);
      });
    } else if (isMedbio) {
      $("year-panel-title").textContent = "年度別 医学生物系 本番CBTシミュレーション";
      $("year-panel-desc").textContent = "実際の試験と同じ 60 問・80 分（1問あたり80秒）の形式で2019〜2024年度の医学生物系過去問に挑戦できます。";

      [2024, 2023, 2022, 2021, 2020, 2019].forEach((yr) => {
        const qs = ALL_MEDBIO.filter((q) => q.year === yr).sort((a, b) => a.number - b.number);
        const yrProg = calcIdsProgress(qs.map((q) => q.id), stats);
        const pctCls = getProgPctClass(yrProg.pct);
        const card = document.createElement("div");
        card.className = "year-card";
        card.innerHTML = `
          <div class="year-card-head">
            <h3>${yr}年度（医学生物系）</h3>
            <span class="mini-tag ${yrProg.pct >= 100 ? "done" : ""}">演習済 ${yrProg.solved}/${yrProg.total}</span>
          </div>
          <div class="year-card-specs">
            <span>全 ${qs.length} 問（Ⅰ〜Ⅴ）</span>
            <span>試験時間 80分</span>
          </div>
          <div class="year-prog-box">
            <div class="year-prog-head">
              <span>進捗 ${yrProg.solved}/${yrProg.total}問${yrProg.flagged > 0 ? ` <span class="prog-flag-pill">⚑ ${yrProg.flagged}</span>` : ""}${yrProg.unknown > 0 ? ` <span class="prog-unknown-pill">? ${yrProg.unknown}</span>` : ""}</span>
              <span class="prog-pct ${pctCls}">${yrProg.pct}%</span>
            </div>
            ${buildProgTrackHtml(yrProg.pct, "prog-md", `${yr}年度医学生物系選択問題の進捗`)}
          </div>
          <div class="year-card-actions">
            <button type="button" class="btn btn-primary btn-sm start-year-std">${yrProg.solved > 0 && yrProg.solved < yrProg.total ? "続きから開始（80分）" : "本番形式で開始（80分）"}</button>
            <button type="button" class="btn btn-secondary btn-sm start-year-free">${yrProg.solved > 0 && yrProg.solved < yrProg.total ? "続きから（無制限）" : "時間無制限"}</button>
            ${yrProg.solved > 0 || yrProg.flagged > 0 || yrProg.unknown > 0 ? `<button type="button" class="btn btn-reset-outline btn-sm reset-year-btn" title="${yr}年度の回答記録をリセット">リセット</button>` : ""}
          </div>
        `;
        card.querySelector(".start-year-std").addEventListener("click", () => {
          startSession({
            format: "medbio",
            title: `${yr}年度 医学生物系（全60問・本番形式）`,
            questions: qs,
            selectedMajorKeys: [],
            timerMode: "countdown",
            limitSeconds: 80 * 60,
            hideSource: false
          });
        });
        card.querySelector(".start-year-free").addEventListener("click", () => {
          startSession({
            format: "medbio",
            title: `${yr}年度 医学生物系（全60問・時間無制限）`,
            questions: qs,
            selectedMajorKeys: [],
            timerMode: "countup",
            limitSeconds: 0,
            hideSource: false
          });
        });
        const yrResetBtn = card.querySelector(".reset-year-btn");
        if (yrResetBtn) {
          yrResetBtn.addEventListener("click", () => {
            openConfirmResetIdsModal(qs.map((q) => q.id), `${yr}年度（医学生物系・全${qs.length}問）`);
          });
        }
        grid.appendChild(card);
      });
    } else {
      $("year-panel-title").textContent = "年度別 物理工学系 本番CBTシミュレーション";
      $("year-panel-desc").textContent = "実際の試験と同じ 90 問・135 分（1問あたり1.5分）の形式で2019〜2024年度の物理工学系過去問に挑戦できます。";

      [2024, 2023, 2022, 2021, 2020, 2019].forEach((yr) => {
        const qs = ALL_QUESTIONS.filter((q) => q.year === yr).sort((a, b) => a.number - b.number);
        const yrProg = calcIdsProgress(qs.map((q) => q.id), stats);
        const pctCls = getProgPctClass(yrProg.pct);
        const card = document.createElement("div");
        card.className = "year-card";
        card.innerHTML = `
          <div class="year-card-head">
            <h3>${yr}年度</h3>
            <span class="mini-tag ${yrProg.pct >= 100 ? "done" : ""}">演習済 ${yrProg.solved}/${yrProg.total}</span>
          </div>
          <div class="year-card-specs">
            <span>全 ${qs.length} 問（Ⅰ〜Ⅸ）</span>
            <span>試験時間 135分</span>
          </div>
          <div class="year-prog-box">
            <div class="year-prog-head">
              <span>進捗 ${yrProg.solved}/${yrProg.total}問${yrProg.flagged > 0 ? ` <span class="prog-flag-pill">⚑ ${yrProg.flagged}</span>` : ""}${yrProg.unknown > 0 ? ` <span class="prog-unknown-pill">? ${yrProg.unknown}</span>` : ""}</span>
              <span class="prog-pct ${pctCls}">${yrProg.pct}%</span>
            </div>
            ${buildProgTrackHtml(yrProg.pct, "prog-md", `${yr}年度選択問題の進捗`)}
          </div>
          <div class="year-card-actions">
            <button type="button" class="btn btn-primary btn-sm start-year-std">${yrProg.solved > 0 && yrProg.solved < yrProg.total ? "続きから開始（135分）" : "本番形式で開始（135分）"}</button>
            <button type="button" class="btn btn-secondary btn-sm start-year-free">${yrProg.solved > 0 && yrProg.solved < yrProg.total ? "続きから（無制限）" : "時間無制限"}</button>
            ${yrProg.solved > 0 || yrProg.flagged > 0 || yrProg.unknown > 0 ? `<button type="button" class="btn btn-reset-outline btn-sm reset-year-btn" title="${yr}年度の回答記録をリセット">リセット</button>` : ""}
          </div>
        `;
        card.querySelector(".start-year-std").addEventListener("click", () => {
          startSession({
            format: "choice",
            title: `${yr}年度 物理工学系（全90問・本番形式）`,
            questions: qs,
            selectedMajorKeys: [],
            timerMode: "countdown",
            limitSeconds: 135 * 60,
            hideSource: false
          });
        });
        card.querySelector(".start-year-free").addEventListener("click", () => {
          startSession({
            format: "choice",
            title: `${yr}年度 物理工学系（全90問・時間無制限）`,
            questions: qs,
            selectedMajorKeys: [],
            timerMode: "countup",
            limitSeconds: 0,
            hideSource: false
          });
        });
        const yrResetBtn = card.querySelector(".reset-year-btn");
        if (yrResetBtn) {
          yrResetBtn.addEventListener("click", () => {
            openConfirmResetIdsModal(qs.map((q) => q.id), `${yr}年度（選択問題・全${qs.length}問）`);
          });
        }
        grid.appendChild(card);
      });
    }
  }

  let randomEventsBound = false;
  let lastRandomFormat = "";
  function renderRandomPanel() {
    const yrWrap = $("random-year-checks");
    const subjWrap = $("random-subject-checks");
    const countWrap = $("random-count-group");
    const isMedbio = state.examFormat === "medbio";
    const activeTree = isMedbio ? MEDBIO_TAXONOMY_TREE : TAXONOMY_TREE;

    if (!randomEventsBound) {
      yrWrap.innerHTML = [2019, 2020, 2021, 2022, 2023, 2024].map((y) => `
        <label class="chip-check"><input type="checkbox" class="rand-yr" value="${y}" checked><span>${y}年</span></label>
      `).join("");

      const recalc = () => {
        const pool = getRandomPool();
        $("random-match-count").textContent = `該当問題数：${pool.length}問`;
        $("btn-start-random").disabled = pool.length === 0;
      };
      yrWrap.addEventListener("change", recalc);
      subjWrap.addEventListener("change", recalc);
      $("rand-only-unsolved").addEventListener("change", recalc);
      $("rand-only-wrong").addEventListener("change", recalc);
      $("rand-only-flagged").addEventListener("change", recalc);
      $("rand-only-unknown").addEventListener("change", recalc);
      randomEventsBound = true;
    }

    if (lastRandomFormat !== state.examFormat) {
      subjWrap.innerHTML = activeTree.map((s) => `
        <label class="chip-check"><input type="checkbox" class="rand-subj" value="${escapeHtml(s.name)}" checked><span>${escapeHtml(s.name)}</span></label>
      `).join("");

      const counts = isMedbio
        ? [
            { v: 10, label: "10問" },
            { v: 20, label: "20問" },
            { v: 30, label: "30問" },
            { v: 40, label: "40問" },
            { v: 60, label: "60問（本番規模）" }
          ]
        : [
            { v: 10, label: "10問" },
            { v: 20, label: "20問" },
            { v: 30, label: "30問" },
            { v: 50, label: "50問" },
            { v: 90, label: "90問（本番規模）" }
          ];
      countWrap.innerHTML = counts.map((c, idx) => `
        <label class="chip-radio"><input type="radio" name="randCount" value="${c.v}" ${idx === 0 ? "checked" : ""}><span>${c.label}</span></label>
      `).join("");
      lastRandomFormat = state.examFormat;
    }

    const pool = getRandomPool();
    $("random-match-count").textContent = `該当問題数：${pool.length}問`;
    $("btn-start-random").disabled = pool.length === 0;
  }

  function getRandomPool() {
    const yrs = new Set(Array.from(document.querySelectorAll(".rand-yr:checked")).map((el) => parseInt(el.value, 10)));
    const subjs = new Set(Array.from(document.querySelectorAll(".rand-subj:checked")).map((el) => el.value));
    const onlyUnsolved = $("rand-only-unsolved").checked;
    const onlyWrong = $("rand-only-wrong").checked;
    const onlyFlagged = $("rand-only-flagged").checked;
    const onlyUnknown = $("rand-only-unknown").checked;
    const stats = getSolvedStats();
    const sourceList = state.examFormat === "medbio" ? ALL_MEDBIO : ALL_QUESTIONS;

    let pool = sourceList.filter((q) => yrs.has(q.year) && subjs.has(q.subject));
    if (onlyWrong) {
      pool = pool.filter((q) => stats[q.id] && stats[q.id].wrong);
    }
    if (onlyFlagged) {
      pool = pool.filter((q) => stats[q.id] && stats[q.id].lastFlagged);
    }
    if (onlyUnknown) {
      pool = pool.filter((q) => stats[q.id] && stats[q.id].lastUnknown);
    }
    if (onlyUnsolved) {
      const unsolved = pool.filter((q) => !stats[q.id] || stats[q.id].attempts === 0);
      if (unsolved.length > 0) pool = unsolved;
    }
    return pool;
  }

  function bindHomeEvents() {
    // 出題形式切替（選択問題 / 記述問題）
    document.querySelectorAll(".format-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const fmt = btn.dataset.format;
        if (state.examFormat === fmt) return;
        state.examFormat = fmt;
        renderHome();
      });
    });

    // 記述問題モード：分類範囲＆年度プリセット
    document.querySelectorAll('input[name="descScope"]').forEach((r) => {
      r.addEventListener("change", () => {
        state.descScope = r.value;
        renderHome();
      });
    });
    $("btn-desc-yr-all").addEventListener("click", () => {
      state.descEnabledYears = new Set([2019, 2020, 2021, 2022, 2023, 2024]);
      renderHome();
    });
    $("btn-desc-yr-v2").addEventListener("click", () => {
      state.descEnabledYears = new Set([2019, 2020, 2021, 2023]);
      renderHome();
    });

    // モードタブ切替
    document.querySelectorAll(".mode-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.homeMode = tab.dataset.mode;
        if (state.homeMode === "wrong") {
          state.wrongVaultFilter.format = state.examFormat;
          renderWrongVault();
        }
        document.querySelectorAll(".mode-tab").forEach((t) => t.classList.toggle("active", t === tab));
        document.querySelectorAll(".mode-panel").forEach((p) => p.classList.toggle("active", p.id === `panel-${state.homeMode}`));
        $("category-launch-bar").classList.toggle("hidden", state.homeMode !== "category");
      });
    });

    // 科目の全選択・解除
    $("btn-select-subject-all").addEventListener("click", () => {
      const subj = currentTree().find((s) => s.name === currentActiveSubject());
      const selKeys = currentSelectedKeys();
      if (subj) subj.majors.forEach((m) => selKeys.add(m.key));
      renderSubjectSidebar();
      renderMajorCards();
      updateLaunchSummary();
    });
    $("btn-deselect-subject-all").addEventListener("click", () => {
      const subj = currentTree().find((s) => s.name === currentActiveSubject());
      const selKeys = currentSelectedKeys();
      if (subj) subj.majors.forEach((m) => selKeys.delete(m.key));
      renderSubjectSidebar();
      renderMajorCards();
      updateLaunchSummary();
    });
    $("btn-clear-all-cat").addEventListener("click", () => {
      currentSelectedKeys().clear();
      renderSubjectSidebar();
      renderMajorCards();
      updateLaunchSummary();
    });

    // カスタムタイマー入力表示
    $("opt-timer").addEventListener("change", (e) => {
      const isCustom = e.target.value === "custom";
      $("opt-custom-min").classList.toggle("hidden", !isCustom);
      $("opt-custom-unit").classList.toggle("hidden", !isCustom);
    });

    // 分野別CBT開始（物理工学・選択 / 医学生物・選択 / 記述問題 共通）
    $("btn-start-category").addEventListener("click", () => {
      const isDesc = state.examFormat === "descriptive";
      const isMedbio = state.examFormat === "medbio";
      let qs = getSelectedCategoryQuestions();
      if (qs.length === 0) return;

      const order = $("opt-order").value;
      if (order === "random") {
        qs = shuffleArray(qs);
      } else if (isDesc) {
        qs = [...qs].sort((a, b) => a.year - b.year || a.orderInYear - b.orderInYear);
      } else {
        qs = [...qs].sort((a, b) => a.year - b.year || a.number - b.number);
      }

      const timerOpt = $("opt-timer").value;
      let timerMode = "countdown";
      let limitSeconds = isDesc
        ? Math.max(300, qs.length * 30 * 60) // 記述式：1題30分換算（本番3題90分）
        : Math.max(60, Math.round(qs.length * (isMedbio ? 80 : 90))); // 医学生物：1問80秒 / 物理工学：1問90秒
      if (timerOpt === "unlimited") {
        timerMode = "countup";
        limitSeconds = 0;
      } else if (timerOpt === "custom") {
        const mins = Math.max(1, parseInt($("opt-custom-min").value, 10) || 30);
        limitSeconds = mins * 60;
      }

      const keysArr = Array.from(currentSelectedKeys());
      const prefix = isDesc ? "【記述式】" : (isMedbio ? "【医学生物】" : "");
      const unit = isDesc ? "題" : "問";
      let title = "";
      if (keysArr.length === 1) {
        const [s, m] = keysArr[0].split("||");
        title = `${prefix}${s} ＞ ${m}`;
      } else {
        const uniqueSubjs = [...new Set(keysArr.map((k) => k.split("||")[0]))];
        title = uniqueSubjs.length === 1
          ? `${prefix}${uniqueSubjs[0]}（${keysArr.length}大項目・${qs.length}${unit}）`
          : `${prefix}複数分野演習（${keysArr.length}大項目・${qs.length}${unit}）`;
      }

      startSession({
        format: state.examFormat,
        title,
        questions: qs,
        selectedMajorKeys: keysArr,
        timerMode,
        limitSeconds,
        hideSource: $("opt-hide-source").checked
      });
    });

    // ランダム演習開始（選択問題：物理工学 / 医学生物）
    $("btn-start-random").addEventListener("click", () => {
      const isMedbio = state.examFormat === "medbio";
      const pool = shuffleArray(getRandomPool());
      if (pool.length === 0) return;
      const reqCount = parseInt(document.querySelector('input[name="randCount"]:checked').value, 10) || 10;
      const qs = pool.slice(0, Math.min(reqCount, pool.length));
      startSession({
        format: isMedbio ? "medbio" : "choice",
        title: isMedbio ? `【医学生物】ランダム演習（${qs.length}問）` : `ランダム演習（${qs.length}問）`,
        questions: qs,
        selectedMajorKeys: [],
        timerMode: "countdown",
        limitSeconds: Math.round(qs.length * (isMedbio ? 80 : 90)),
        hideSource: true
      });
    });

    // 中断再開・破棄
    $("btn-resume-exam").addEventListener("click", () => {
      const saved = loadJSON(STORAGE_KEYS.RESUME, null);
      if (!saved || !saved.questionIds || saved.questionIds.length === 0) return;
      const qs = saved.questionIds.map((id) => QUESTION_BY_ID[id]).filter(Boolean);
      if (qs.length === 0) return;
      state.session = {
        ...saved,
        format: saved.format || (qs[0].type === "descriptive" ? "descriptive" : (qs[0].domain === "medbio" ? "medbio" : "choice")),
        selectedMajorKeys: saved.selectedMajorKeys || [],
        answers: saved.answers || {},
        flags: saved.flags || {},
        unknowns: saved.unknowns || {},
        eliminated: saved.eliminated || {},
        questions: qs,
        paused: false
      };
      enterCbtScreen();
    });
    $("btn-discard-resume").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEYS.RESUME);
      checkResumeBanner();
    });

    $("btn-open-sync").addEventListener("click", openSyncModal);
    $("btn-open-obsidian").addEventListener("click", openObsidianSettingsModal);
    $("btn-open-history").addEventListener("click", openHistoryModal);
    $("btn-open-answer-mgr").addEventListener("click", openAnswerManagerModal);
  }

  function checkResumeBanner() {
    const saved = loadJSON(STORAGE_KEYS.RESUME, null);
    const banner = $("resume-banner");
    if (saved && saved.questionIds && saved.questionIds.length > 0) {
      const isDesc = saved.format === "descriptive";
      const qs = saved.questionIds.map((id) => QUESTION_BY_ID[id]).filter(Boolean);
      const answeredCount = qs.filter((q) => isQuestionAnswered(q, (saved.answers || {})[q.id])).length;
      const unit = isDesc ? "題" : "問";
      const curNum = Math.min(qs.length, (saved.currentIndex || 0) + 1);
      $("resume-desc").textContent = `${saved.title}（${isDesc ? "記述済" : "解答済"} ${answeredCount} / ${saved.questionIds.length} ${unit}・${isDesc ? "第" : "問"}${curNum}${isDesc ? "題" : ""}から再開）`;
      banner.classList.remove("hidden");
    } else {
      banner.classList.add("hidden");
    }
  }

  // ==========================================================================
  // SCREEN 2: CBT試験エンジン（選択問題・記述問題 両対応）
  // ==========================================================================
  function startSession({ format, title, questions, selectedMajorKeys, timerMode, limitSeconds, hideSource, freshAnswers }) {
    const savedMap = getSavedResponses();
    const stats = getSolvedStats();
    const answers = {};
    const flags = {};
    const unknowns = {};
    const wrongs = {};
    const understandings = {};
    const eliminated = {};

    questions.forEach((q) => {
      const rec = savedMap[q.id];
      const st = stats[q.id];
      if ((rec && rec.flag) || (st && st.lastFlagged)) flags[q.id] = true;
      if ((rec && rec.unknown) || (st && st.lastUnknown)) unknowns[q.id] = true;
      if ((rec && rec.wrong) || (st && st.wrong)) wrongs[q.id] = true;
      const lv = getQuestionUnderstanding(q.id, stats);
      if (lv > 0) understandings[q.id] = lv;
      if (!freshAnswers && rec) {
        if (rec.answer !== undefined) {
          const cloned = cloneAnswerValue(rec.answer);
          if (cloned !== undefined) answers[q.id] = cloned;
        }
        if (rec.eliminated && typeof rec.eliminated === "object") {
          eliminated[q.id] = { ...rec.eliminated };
        }
      }
    });

    let startIndex = 0;
    let restoredCount = 0;
    if (!freshAnswers) {
      restoredCount = questions.filter((q) => isQuestionAnswered(q, answers[q.id])).length;
      if (restoredCount > 0) {
        const firstUnanswered = questions.findIndex((q) => !isQuestionAnswered(q, answers[q.id]));
        startIndex = firstUnanswered >= 0 ? firstUnanswered : 0;
      }
    }

    state.session = {
      id: "sess_" + Date.now(),
      format: format || "choice",
      title,
      questions,
      questionIds: questions.map((q) => q.id),
      selectedMajorKeys: selectedMajorKeys || [],
      currentIndex: startIndex,
      answers,           // choice: { id: ["b"] } / descriptive: { id: { 1: { text:"", blanks:{} } } }
      flags,             // { id: true }
      unknowns,          // { id: true }
      wrongs,            // { id: true }
      understandings,    // { id: 1|2|3 }
      eliminated,        // choice only: { id: { a: true } }
      memo: "",
      timerMode,         // "countdown" | "countup"
      limitSeconds,
      elapsedSeconds: 0,
      paused: false,
      hideSource: !!hideSource,
      startedAt: new Date().toISOString()
    };
    state.navFilter = "all";
    state.reviewReturnToCbt = false;
    saveResume();
    enterCbtScreen();

    if (!freshAnswers && restoredCount > 0) {
      const isDesc = state.session.format === "descriptive";
      const unit = isDesc ? "題" : "問";
      if (restoredCount < questions.length) {
        showToast(`前回の回答記録（${restoredCount}/${questions.length}${unit}）を復元し、未解答の${isDesc ? "第" : "問"}${startIndex + 1}${isDesc ? "題" : ""}から再開しました`);
      } else {
        showToast(`前回の回答記録（全${questions.length}${unit}解答済）を復元しました。一からやり直す場合は「回答をリセット」を押してください。`);
      }
    }
  }

  function enterCbtScreen() {
    const isDesc = state.session.format === "descriptive";
    const isMedbio = state.session.format === "medbio";
    $("cbt-badge").textContent = isDesc ? "CBT記述" : (isMedbio ? "医学生物CBT" : "CBT試験");
    $("cbt-exam-title").textContent = state.session.title;
    $("cbt-memo-textarea").value = state.session.memo || "";
    $("cbt-memo-panel").classList.add("hidden");
    $("btn-clear-choice").textContent = isDesc ? "この題の記述をクリア" : "この問の選択をクリア";

    document.querySelectorAll(".nav-filter-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.filter === state.navFilter);
    });
    showScreen("cbt");
    renderCurrentQuestion();
    renderNavGrid();
    updateProgressHeader();
    startTimer();
  }

  function saveResume() {
    if (!state.session) return;
    const { questions, ...serializable } = state.session;
    saveJSON(STORAGE_KEYS.RESUME, serializable);
  }

  function startTimer() {
    stopTimer();
    updateTimerDisplay();
    state.timerInterval = setInterval(() => {
      if (!state.session || state.session.paused) return;
      state.session.elapsedSeconds++;
      updateTimerDisplay();
      if (state.session.elapsedSeconds % 5 === 0) saveResume();

      if (state.session.timerMode === "countdown" && state.session.elapsedSeconds >= state.session.limitSeconds) {
        stopTimer();
        openModal(`
          <h3 class="modal-title">試験終了時刻になりました</h3>
          <p>制限時間に達したため試験を終了します。解答見直し画面へ移動します。</p>
          <div class="modal-actions">
            <button type="button" class="btn btn-primary" id="modal-timeup-ok">解答見直し画面へ</button>
          </div>
        `);
        $("modal-timeup-ok").addEventListener("click", () => {
          closeModal();
          finishExam();
        });
      }
    }, 1000);
  }

  function stopTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
  }

  function updateTimerDisplay() {
    const s = state.session;
    if (!s) return;
    const box = $("cbt-timer-box");
    const label = $("cbt-timer-label");
    const val = $("cbt-timer-value");
    $("btn-timer-pause").textContent = s.paused ? "▶" : "⏸";

    box.classList.remove("warn", "danger");
    if (s.timerMode === "countdown") {
      const rem = Math.max(0, s.limitSeconds - s.elapsedSeconds);
      label.textContent = s.paused ? "一時停止" : "残り時間";
      val.textContent = formatTime(rem);
      if (rem <= 180) box.classList.add("danger");
      else if (rem <= 600) box.classList.add("warn");
    } else {
      label.textContent = s.paused ? "一時停止" : "経過時間";
      val.textContent = formatTime(s.elapsedSeconds);
    }
  }

  function renderCurrentQuestion(options) {
    const s = state.session;
    const q = s.questions[s.currentIndex];
    if (!q) return;

    const preserveScroll = !!(options && options.preserveScroll);
    const scrollEl = $("cbt-q-scroll");
    const prevScrollTop = preserveScroll && scrollEl ? scrollEl.scrollTop : 0;

    const total = s.questions.length;
    const isFlagged = !!s.flags[q.id];
    const isUnknown = !!(s.unknowns && s.unknowns[q.id]);
    const isWrong = isQuestionWrongStored(q.id);
    const undLv = getQuestionUnderstanding(q.id);
    const isDesc = q.type === "descriptive";

    $("cbt-flag-checkbox").checked = isFlagged;
    $("cbt-flag-label").classList.toggle("flagged", isFlagged);
    $("cbt-unknown-checkbox").checked = isUnknown;
    $("cbt-unknown-label").classList.toggle("is-unknown", isUnknown);
    $("cbt-wrong-checkbox").checked = isWrong;
    $("cbt-wrong-label").classList.toggle("is-wrong", isWrong);
    syncCbtUnderstandingUI(undLv);

    if (isDesc) {
      renderDescriptiveQuestion(q, total);
    } else {
      renderChoiceQuestion(q, total);
    }

    $("btn-prev-q").disabled = s.currentIndex === 0;
    const nextBtn = $("btn-next-q");
    if (s.currentIndex === total - 1) {
      nextBtn.textContent = "最終問題（見直し・終了へ）";
    } else {
      nextBtn.textContent = "次の問題 →";
    }

    if (scrollEl) {
      scrollEl.scrollTop = preserveScroll ? prevScrollTop : 0;
    }
  }

  function syncCbtUnderstandingUI(level) {
    const picker = $("cbt-understanding-picker");
    if (!picker) return;
    picker.querySelectorAll(".und-btn").forEach((btn) => {
      const active = Number(btn.dataset.level) === Number(level || 0);
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function renderChoiceQuestion(q, total) {
    const s = state.session;
    const picked = s.answers[q.id] || [];
    const elimMap = s.eliminated[q.id] || {};

    $("cbt-q-number").textContent = `問 ${s.currentIndex + 1} / ${total}`;

    const badge = $("cbt-select-badge");
    if (q.selectCount === 2) {
      badge.className = "select-badge multi";
      badge.textContent = `2つ選択（現在 ${picked.length}/2）`;
    } else {
      badge.className = "select-badge single";
      badge.textContent = "1つ選択";
    }

    $("cbt-source-meta").textContent = s.hideSource
      ? "出典非表示モード"
      : `${q.year}年度 問${q.number} ｜ ${q.subject} ｜ ${q.major}`;

    $("cbt-q-text").innerHTML = q.text;

    const figEl = $("cbt-q-figure");
    if (q.figure && window.EXAM_FIGURES && window.EXAM_FIGURES[q.figure]) {
      figEl.innerHTML = window.EXAM_FIGURES[q.figure];
      figEl.classList.remove("hidden");
    } else {
      figEl.innerHTML = "";
      figEl.classList.add("hidden");
    }

    const chHeadEl = $("cbt-q-choice-header");
    if (q.choiceHeader) {
      chHeadEl.innerHTML = q.choiceHeader;
      chHeadEl.classList.remove("hidden");
    } else {
      chHeadEl.innerHTML = "";
      chHeadEl.classList.add("hidden");
    }

    $("cbt-choices").classList.remove("hidden");
    $("cbt-choice-hint").classList.remove("hidden");
    $("cbt-descriptive-area").classList.add("hidden");
    $("cbt-descriptive-area").innerHTML = "";

    const choicesWrap = $("cbt-choices");
    choicesWrap.innerHTML = "";
    ["a", "b", "c", "d", "e"].forEach((key) => {
      const isSelected = picked.includes(key);
      const isElim = !!elimMap[key];
      const item = document.createElement("div");
      item.className = "choice-item" + (isSelected ? " selected" : "") + (isElim ? " eliminated" : "");
      item.innerHTML = `
        <button type="button" class="choice-main-btn" data-key="${key}">
          <span class="choice-marker ${q.selectCount === 2 ? "multi" : ""}">${isSelected ? "✓" : ""}</span>
          <span class="choice-key">${key}.</span>
          <span class="choice-body">${q.choices[key]}</span>
        </button>
        <button type="button" class="choice-elim-btn" title="取り消し線を付ける／外す">${isElim ? "戻す" : "消去"}</button>
      `;

      const mainBtn = item.querySelector(".choice-main-btn");
      mainBtn.addEventListener("click", () => toggleChoice(q, key));
      mainBtn.addEventListener("contextmenu", (e) => {
        e.preventDefault();
        toggleEliminate(q.id, key);
      });
      item.querySelector(".choice-elim-btn").addEventListener("click", () => toggleEliminate(q.id, key));

      choicesWrap.appendChild(item);
    });
  }

  function renderDescriptiveQuestion(q, total) {
    const s = state.session;
    const ansObj = s.answers[q.id] || {};

    $("cbt-q-number").textContent = `第 ${s.currentIndex + 1} / ${total} 題`;

    const badge = $("cbt-select-badge");
    badge.className = "select-badge desc";
    badge.textContent = `記述式（全${q.subQuestions.length}設問）`;

    $("cbt-source-meta").textContent = s.hideSource
      ? "出典非表示モード"
      : `${q.year}年度 ${q.examSubject} ${q.problemLabel} ｜ ${q.subject} ｜ ${q.major}`;

    const themeBanner = s.hideSource
      ? ""
      : `<div class="desc-theme-banner">
           <div class="desc-theme-title">${escapeHtml(q.theme)}</div>
           <div class="desc-theme-meta">${escapeHtml(q.subject)} ＞ ${escapeHtml(q.major)} ＞ ${escapeHtml(q.minor)} ＞ ${escapeHtml(q.sub)}</div>
         </div>`;

    $("cbt-q-text").innerHTML = themeBanner + q.stem;

    const figEl = $("cbt-q-figure");
    if (q.stemFigure && window.EXAM_FIGURES && window.EXAM_FIGURES[q.stemFigure]) {
      figEl.innerHTML = window.EXAM_FIGURES[q.stemFigure];
      figEl.classList.remove("hidden");
    } else {
      figEl.innerHTML = "";
      figEl.classList.add("hidden");
    }

    $("cbt-q-choice-header").classList.add("hidden");
    $("cbt-q-choice-header").innerHTML = "";
    $("cbt-choices").classList.add("hidden");
    $("cbt-choices").innerHTML = "";
    $("cbt-choice-hint").classList.add("hidden");

    const descWrap = $("cbt-descriptive-area");
    descWrap.classList.remove("hidden");
    descWrap.innerHTML = "";

    q.subQuestions.forEach((sq) => {
      const sqAns = ansObj[sq.num] || { text: "", blanks: {} };
      const figHtml = (sq.figure && window.EXAM_FIGURES && window.EXAM_FIGURES[sq.figure])
        ? `<div class="question-figure">${window.EXAM_FIGURES[sq.figure]}</div>` : "";

      const card = document.createElement("div");
      card.className = "desc-subq-card";

      let blanksHtml = "";
      if (sq.blanks && sq.blanks.length > 0) {
        blanksHtml = `<div class="desc-blanks-grid">` + sq.blanks.map((bKey) => `
          <div class="desc-blank-field">
            <label for="blank-${q.id}-${sq.num}-${bKey}">(${bKey})</label>
            <input type="text" class="desc-blank-input" id="blank-${q.id}-${sq.num}-${bKey}" data-blank="${bKey}" value="${escapeHtml((sqAns.blanks && sqAns.blanks[bKey]) || "")}" placeholder="語句を入力">
          </div>
        `).join("") + `</div>`;
      }

      const curText = sqAns.text || "";
      const limitLabel = sq.charLimit ? `<span class="desc-limit-tag">${escapeHtml(sq.charLimit.label)}</span>` : "";

      card.innerHTML = `
        <div class="desc-subq-head">
          <div class="desc-subq-title-wrap">
            <span class="desc-subq-label">${escapeHtml(sq.label)}</span>
          </div>
          ${limitLabel}
        </div>
        <div class="desc-subq-prompt">${sq.prompt}</div>
        ${figHtml}
        ${blanksHtml}
        ${(!sq.blanks || sq.blanks.length === 0) ? `
          <div class="desc-textarea-wrap">
            <textarea class="desc-answer-textarea" placeholder="${escapeHtml(sq.label)}の解答・計算過程・要点を入力してください（自動保存）">${escapeHtml(curText)}</textarea>
            <div class="desc-textarea-meta">
              <span>※ 図示が必要な設問は、紙に描いた内容の要点メモをここに残しておくと振り返りやすくなります。</span>
              <span class="char-count">${formatCharCount(curText.length, sq.charLimit)}</span>
            </div>
          </div>
        ` : `
          <div class="desc-textarea-wrap">
            <textarea class="desc-answer-textarea" style="min-height:60px;" placeholder="補足・記述解答（任意）">${escapeHtml(curText)}</textarea>
          </div>
        `}
      `;

      // 空欄入力イベント
      card.querySelectorAll(".desc-blank-input").forEach((inp) => {
        inp.addEventListener("input", () => {
          ensureDescAnswerSlot(q.id, sq.num);
          s.answers[q.id][sq.num].blanks[inp.dataset.blank] = inp.value;
          persistQuestionRecord(q);
          saveResume();
          renderNavGrid();
          updateProgressHeader();
        });
      });

      // 記述テキストエリアイベント
      const ta = card.querySelector(".desc-answer-textarea");
      const countEl = card.querySelector(".char-count");
      if (ta) {
        updateCharCountStyle(countEl, curText.length, sq.charLimit);
        ta.addEventListener("input", () => {
          ensureDescAnswerSlot(q.id, sq.num);
          s.answers[q.id][sq.num].text = ta.value;
          if (countEl) {
            countEl.textContent = formatCharCount(ta.value.length, sq.charLimit);
            updateCharCountStyle(countEl, ta.value.length, sq.charLimit);
          }
          persistQuestionRecord(q);
          saveResume();
          renderNavGrid();
          updateProgressHeader();
        });
      }

      descWrap.appendChild(card);
    });
  }

  function ensureDescAnswerSlot(qId, sqNum) {
    const s = state.session;
    if (!s.answers[qId] || Array.isArray(s.answers[qId])) s.answers[qId] = {};
    if (!s.answers[qId][sqNum]) s.answers[qId][sqNum] = { text: "", blanks: {} };
    if (!s.answers[qId][sqNum].blanks) s.answers[qId][sqNum].blanks = {};
  }

  function formatCharCount(len, charLimit) {
    if (!charLimit) return `現在 ${len} 文字`;
    if (charLimit.max) return `現在 ${len} / 上限 ${charLimit.max} 文字`;
    if (charLimit.target) return `現在 ${len} 文字（目安 ${charLimit.target} 字程度）`;
    return `現在 ${len} 文字`;
  }

  function updateCharCountStyle(el, len, charLimit) {
    if (!el) return;
    el.classList.remove("over", "good");
    if (!charLimit || len === 0) return;
    if (charLimit.max) {
      if (len > charLimit.max) el.classList.add("over");
      else el.classList.add("good");
    } else if (charLimit.target) {
      if (len >= charLimit.target * 0.7 && len <= charLimit.target * 1.3) el.classList.add("good");
    }
  }

  function isSubQuestionFilled(sq, sqAns) {
    if (!sqAns) return false;
    if (sq.blanks && sq.blanks.length > 0) {
      const blanks = sqAns.blanks || {};
      const filledBlanks = sq.blanks.filter((k) => (blanks[k] || "").trim().length > 0).length;
      if (filledBlanks > 0) return true;
    }
    return (sqAns.text || "").trim().length > 0;
  }

  function isQuestionAnswered(q, ans) {
    if (q.type === "descriptive") {
      if (!ans || typeof ans !== "object") return false;
      return q.subQuestions.every((sq) => isSubQuestionFilled(sq, ans[sq.num]));
    }
    if (!ans || ans.length === 0) return false;
    return q.selectCount === 2 ? ans.length === 2 : ans.length === 1;
  }

  function isQuestionPartiallyAnswered(q, ans) {
    if (q.type === "descriptive") {
      if (!ans || typeof ans !== "object") return false;
      const filledCount = q.subQuestions.filter((sq) => isSubQuestionFilled(sq, ans[sq.num])).length;
      return filledCount > 0 && filledCount < q.subQuestions.length;
    }
    return q.selectCount === 2 && ans && ans.length === 1;
  }

  function syncChoiceSelectionUI(q) {
    const s = state.session;
    if (!s || !q || q.type === "descriptive") return;
    const picked = s.answers[q.id] || [];
    const elimMap = s.eliminated[q.id] || {};

    const badge = $("cbt-select-badge");
    if (badge) {
      if (q.selectCount === 2) {
        badge.className = "select-badge multi";
        badge.textContent = `2つ選択（現在 ${picked.length}/2）`;
      } else {
        badge.className = "select-badge single";
        badge.textContent = "1つ選択";
      }
    }

    const choicesWrap = $("cbt-choices");
    if (!choicesWrap) return;
    choicesWrap.querySelectorAll(".choice-item").forEach((item) => {
      const mainBtn = item.querySelector(".choice-main-btn");
      if (!mainBtn) return;
      const key = mainBtn.dataset.key;
      const isSelected = picked.includes(key);
      const isElim = !!elimMap[key];
      item.classList.toggle("selected", isSelected);
      item.classList.toggle("eliminated", isElim);
      const marker = item.querySelector(".choice-marker");
      if (marker) marker.textContent = isSelected ? "✓" : "";
      const elimBtn = item.querySelector(".choice-elim-btn");
      if (elimBtn) elimBtn.textContent = isElim ? "戻す" : "消去";
    });
  }

  function toggleChoice(q, key) {
    const s = state.session;
    const cur = [...(s.answers[q.id] || [])];
    if (q.selectCount === 1) {
      if (cur.length === 1 && cur[0] === key) {
        s.answers[q.id] = [];
      } else {
        s.answers[q.id] = [key];
      }
    } else {
      const idx = cur.indexOf(key);
      if (idx >= 0) {
        cur.splice(idx, 1);
      } else {
        if (cur.length >= 2) {
          showToast("この問題は2つ選択してください。変更するには選択済みの選択肢を1つクリックして解除してください。");
          return;
        }
        cur.push(key);
        cur.sort();
      }
      s.answers[q.id] = cur;
    }
    persistQuestionRecord(q, { clearAttemptsIfEmpty: true });
    saveResume();
    syncChoiceSelectionUI(q);
    renderNavGrid();
    updateProgressHeader();
  }

  function toggleEliminate(qId, key) {
    const s = state.session;
    if (!s.eliminated[qId]) s.eliminated[qId] = {};
    s.eliminated[qId][key] = !s.eliminated[qId][key];
    const targetQ = QUESTION_BY_ID[qId];
    if (targetQ) persistQuestionRecord(targetQ);
    saveResume();
    const curQ = s.questions[s.currentIndex];
    if (curQ && curQ.id === qId) {
      syncChoiceSelectionUI(curQ);
    } else {
      renderCurrentQuestion({ preserveScroll: true });
    }
  }

  function updateProgressHeader() {
    const s = state.session;
    const total = s.questions.length;
    const isDesc = s.format === "descriptive";
    let answered = 0;
    let partial = 0;
    let flagged = 0;
    let unknown = 0;
    s.questions.forEach((q) => {
      if (isQuestionAnswered(q, s.answers[q.id])) answered++;
      else if (isQuestionPartiallyAnswered(q, s.answers[q.id])) partial++;
      if (s.flags[q.id]) flagged++;
      if (s.unknowns && s.unknowns[q.id]) unknown++;
    });
    const unanswered = total - answered;
    if (isDesc) {
      $("cbt-progress-text").textContent = `全設問記述済 ${answered} / ${total} 題${partial > 0 ? `（一部記述 ${partial}）` : ""}｜未完了 ${unanswered}｜見直し ${flagged}｜わからない ${unknown}`;
    } else {
      $("cbt-progress-text").textContent = `解答済 ${answered} / ${total} 問｜未解答 ${unanswered}｜見直し ${flagged}｜わからない ${unknown}`;
    }
  }

  function renderNavGrid() {
    const s = state.session;
    const grid = $("cbt-nav-grid");
    grid.innerHTML = "";
    const isDesc = s.format === "descriptive";
    const stats = getSolvedStats();

    s.questions.forEach((q, idx) => {
      const ans = s.answers[q.id];
      const answered = isQuestionAnswered(q, ans);
      const partial = isQuestionPartiallyAnswered(q, ans);
      const flagged = !!s.flags[q.id];
      const unknown = !!(s.unknowns && s.unknowns[q.id]);
      const isWrong = isQuestionWrongStored(q.id, stats);
      const undLv = getQuestionUnderstanding(q.id, stats);
      const undMeta = UNDERSTANDING_META[undLv] || null;

      if (state.navFilter === "unanswered" && answered) return;
      if (state.navFilter === "flagged" && !flagged) return;
      if (state.navFilter === "unknown" && !unknown) return;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-cell" + (answered ? " answered" : "") + (idx === s.currentIndex ? " current" : "") + (isWrong ? " has-wrong" : "");
      btn.dataset.idx = String(idx);
      btn.title = "クリック：問題へ移動 ／ ダブルクリック：この問題の解答へ";
      let ansText = "−";
      if (isDesc) {
        if (answered) ansText = "済";
        else if (partial) ansText = "一部";
      } else {
        const picked = ans || [];
        ansText = picked.length > 0 ? picked.join(",") + (partial ? "…" : "") : "−";
      }
      btn.innerHTML = `
        ${unknown ? '<span class="nav-cell-unknown" title="わからない">?</span>' : ""}
        ${flagged ? '<span class="nav-cell-flag" title="後で見直す">⚑</span>' : ""}
        ${isWrong ? '<span class="nav-cell-wrong" title="間違い格納庫に格納済">✕</span>' : ""}
        ${undMeta ? `<span class="nav-cell-und is-${undMeta.cls}" title="${undMeta.title}">${undMeta.mark}</span>` : ""}
        <span class="nav-cell-num">${idx + 1}</span>
        <span class="nav-cell-ans">${ansText}</span>
      `;
      btn.addEventListener("click", () => {
        if (s.currentIndex !== idx) {
          s.currentIndex = idx;
          saveResume();
          renderCurrentQuestion();
          grid.querySelectorAll(".nav-cell").forEach((cell) => {
            cell.classList.toggle("current", cell.dataset.idx === String(idx));
          });
        }
        setSidebarOpen(false);
      });
      btn.addEventListener("dblclick", (e) => {
        e.preventDefault();
        jumpToQuestionAnswer(idx);
      });
      grid.appendChild(btn);
    });

    if (grid.children.length === 0) {
      grid.innerHTML = `<div class="muted" style="grid-column:1/-1;text-align:center;padding:18px 4px;">該当する問題はありません</div>`;
    }
  }

  function jumpToQuestionAnswer(idx) {
    const s = state.session;
    if (!s || !s.questions || !s.questions[idx]) return;
    s.currentIndex = idx;
    stopTimer();
    saveResume();
    state.reviewReturnToCbt = true;
    state.reviewFilter = "all";
    setSidebarOpen(false);
    renderReviewScreen();
    showScreen("review");
    requestAnimationFrame(() => {
      const targetCard = $("review-card-" + idx);
      if (targetCard) {
        targetCard.scrollIntoView({ behavior: "smooth", block: "start" });
        targetCard.classList.remove("jump-highlight");
        void targetCard.offsetWidth;
        targetCard.classList.add("jump-highlight");
      }
    });
  }

  function bindCbtEvents() {
    document.querySelectorAll(".font-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.documentElement.dataset.fontsize = btn.dataset.size;
        savePrefs({ fontsize: btn.dataset.size });
        syncToolbarState();
      });
    });
    document.querySelectorAll(".theme-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.documentElement.dataset.theme = btn.dataset.theme;
        savePrefs({ theme: btn.dataset.theme });
        syncToolbarState();
      });
    });

    $("btn-timer-pause").addEventListener("click", (e) => {
      e.stopPropagation();
      if (!state.session) return;
      state.session.paused = !state.session.paused;
      updateTimerDisplay();
    });

    $("cbt-flag-checkbox").addEventListener("change", (e) => {
      const s = state.session;
      const q = s.questions[s.currentIndex];
      s.flags[q.id] = e.target.checked;
      $("cbt-flag-label").classList.toggle("flagged", e.target.checked);
      persistQuestionRecord(q);
      saveResume();
      renderNavGrid();
      updateProgressHeader();
    });

    $("cbt-unknown-checkbox").addEventListener("change", (e) => {
      const s = state.session;
      const q = s.questions[s.currentIndex];
      if (!s.unknowns) s.unknowns = {};
      s.unknowns[q.id] = e.target.checked;
      $("cbt-unknown-label").classList.toggle("is-unknown", e.target.checked);
      persistQuestionRecord(q);
      saveResume();
      renderNavGrid();
      updateProgressHeader();
    });

    $("cbt-wrong-checkbox").addEventListener("change", (e) => {
      const s = state.session;
      const q = s.questions[s.currentIndex];
      const checked = e.target.checked;
      $("cbt-wrong-label").classList.toggle("is-wrong", checked);
      setQuestionWrongVault(q.id, checked);
      renderNavGrid();
      showToast(checked ? "間違い格納庫に追加しました" : "間違い格納庫から外しました");
    });

    $("cbt-understanding-picker").querySelectorAll(".und-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!state.session) return;
        const q = state.session.questions[state.session.currentIndex];
        if (!q) return;
        const lv = parseInt(btn.dataset.level, 10);
        const nextLv = setQuestionUnderstanding(q.id, lv);
        syncCbtUnderstandingUI(nextLv);
        renderNavGrid();
      });
    });

    $("btn-prev-q").addEventListener("click", () => {
      if (state.session.currentIndex > 0) {
        state.session.currentIndex--;
        saveResume();
        renderCurrentQuestion();
        renderNavGrid();
      }
    });
    $("btn-next-q").addEventListener("click", () => {
      if (state.session.currentIndex < state.session.questions.length - 1) {
        state.session.currentIndex++;
        saveResume();
        renderCurrentQuestion();
        renderNavGrid();
      } else {
        openFinishConfirmModal();
      }
    });

    $("btn-clear-choice").addEventListener("click", () => {
      const q = state.session.questions[state.session.currentIndex];
      state.session.answers[q.id] = q.type === "descriptive" ? {} : [];
      persistQuestionRecord(q, { clearAttemptsIfEmpty: true });
      saveResume();
      if (q.type === "descriptive") {
        renderCurrentQuestion({ preserveScroll: true });
      } else {
        syncChoiceSelectionUI(q);
      }
      renderNavGrid();
      updateProgressHeader();
    });

    $("btn-reset-session-answers").addEventListener("click", openResetSessionModal);

    $("btn-save-exit").addEventListener("click", () => {
      saveResume();
      stopTimer();
      renderHome();
      checkResumeBanner();
      showScreen("home");
    });

    document.querySelectorAll(".nav-filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.navFilter = btn.dataset.filter;
        document.querySelectorAll(".nav-filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderNavGrid();
      });
    });

    $("btn-jump-unanswered").addEventListener("click", () => jumpToMatching((q) => !isQuestionAnswered(q, state.session.answers[q.id]), "未解答の問題はありません。"));
    $("btn-jump-flagged").addEventListener("click", () => jumpToMatching((q) => !!state.session.flags[q.id], "見直しフラグの付いた問題はありません。"));
    $("btn-jump-unknown").addEventListener("click", () => jumpToMatching((q) => !!(state.session.unknowns && state.session.unknowns[q.id]), "「わからない」を付けた問題はありません。"));

    $("btn-jump-current-answer").addEventListener("click", () => {
      if (state.session) jumpToQuestionAnswer(state.session.currentIndex);
    });
    $("btn-toggle-sidebar").addEventListener("click", () => {
      const sb = $("cbt-sidebar");
      setSidebarOpen(!(sb && sb.classList.contains("open")));
    });
    $("btn-close-sidebar").addEventListener("click", () => setSidebarOpen(false));
    $("cbt-sidebar-backdrop").addEventListener("click", () => setSidebarOpen(false));

    $("btn-toggle-memo").addEventListener("click", () => $("cbt-memo-panel").classList.toggle("hidden"));
    $("btn-close-memo").addEventListener("click", () => $("cbt-memo-panel").classList.add("hidden"));
    $("btn-clear-memo").addEventListener("click", () => {
      $("cbt-memo-textarea").value = "";
      if (state.session) { state.session.memo = ""; saveResume(); }
    });
    $("cbt-memo-textarea").addEventListener("input", (e) => {
      if (state.session) { state.session.memo = e.target.value; saveResume(); }
    });

    $("btn-toggle-help").addEventListener("click", openHelpModal);
    $("btn-finish-exam").addEventListener("click", openFinishConfirmModal);
  }

  function jumpToMatching(predicate, emptyMsg) {
    const s = state.session;
    const n = s.questions.length;
    for (let offset = 1; offset <= n; offset++) {
      const idx = (s.currentIndex + offset) % n;
      if (predicate(s.questions[idx])) {
        s.currentIndex = idx;
        renderCurrentQuestion();
        renderNavGrid();
        setSidebarOpen(false);
        return;
      }
    }
    showToast(emptyMsg);
  }

  function openFinishConfirmModal() {
    const s = state.session;
    const total = s.questions.length;
    const isDesc = s.format === "descriptive";
    const unit = isDesc ? "題" : "問";
    let answered = 0, partial = 0, flagged = 0, unknown = 0;
    s.questions.forEach((q) => {
      const a = s.answers[q.id];
      if (isQuestionAnswered(q, a)) answered++;
      else if (isQuestionPartiallyAnswered(q, a)) partial++;
      if (s.flags[q.id]) flagged++;
      if (s.unknowns && s.unknowns[q.id]) unknown++;
    });
    const unanswered = total - answered;

    openModal(`
      <h3 class="modal-title">試験を終了しますか？</h3>
      <p>終了すると、解答内容の一覧・振り返り画面へ移動します。</p>
      <div class="warn-box">
        <div>出題数：<strong>${total}${unit}</strong></div>
        <div>${isDesc ? "全設問記述済" : "解答済"}：<strong>${answered}${unit}</strong>　／　未完了：<strong>${unanswered}${unit}</strong>${partial > 0 ? `（うち一部記述・選択不足：${partial}${unit}）` : ""}</div>
        <div>「後で見直す」フラグ：<strong>${flagged}${unit}</strong>　／　「わからない」マーク：<strong>${unknown}${unit}</strong></div>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-secondary" id="modal-cancel-finish">試験画面に戻る</button>
        <button type="button" class="btn btn-danger" id="modal-confirm-finish">試験を終了して解答を見直す</button>
      </div>
    `);
    $("modal-cancel-finish").addEventListener("click", closeModal);
    $("modal-confirm-finish").addEventListener("click", () => {
      closeModal();
      finishExam();
    });
  }

  function finishExam() {
    stopTimer();
    const s = state.session;
    if (!s) return;
    if (!s.unknowns) s.unknowns = {};

    const stats = getSolvedStats();
    const savedMap = getSavedResponses();
    const answerMap = getMergedAnswers();
    const nowIso = new Date().toISOString();
    let answeredCount = 0, flaggedCount = 0, unknownCount = 0;
    s.questions.forEach((q) => {
      const ans = s.answers[q.id];
      const complete = isQuestionAnswered(q, ans);
      const touched = complete || isQuestionPartiallyAnswered(q, ans);
      const flag = !!s.flags[q.id];
      const unknown = !!s.unknowns[q.id];
      if (complete) answeredCount++;
      if (flag) flaggedCount++;
      if (unknown) unknownCount++;
      if (!stats[q.id]) stats[q.id] = { attempts: 0, lastFlagged: false, lastUnknown: false, wrong: false, understanding: 0 };
      if (touched) stats[q.id].attempts = Math.max(1, (stats[q.id].attempts || 0) + 1);
      stats[q.id].lastFlagged = flag;
      stats[q.id].lastUnknown = unknown;

      // 暫定正解が登録されていて誤答した場合は、自動で間違い格納庫へ追加
      if (q.type !== "descriptive") {
        const picked = [...(ans || [])].sort();
        const ansObj = answerMap[q.id];
        if (picked.length > 0 && ansObj && Array.isArray(ansObj.correct) && ansObj.correct.length > 0) {
          const corr = [...ansObj.correct].sort();
          if (!arraysEqual(picked, corr)) {
            stats[q.id].wrong = true;
            stats[q.id].wrongAt = nowIso;
            if (!s.wrongs) s.wrongs = {};
            s.wrongs[q.id] = true;
          }
        }
      }

      const curWrong = !!stats[q.id].wrong;
      const curUnd = stats[q.id].understanding || 0;
      const prevRec = savedMap[q.id];
      if (touched) {
        const elim = (s.eliminated && s.eliminated[q.id]) || {};
        const cleanElim = {};
        Object.keys(elim).forEach((k) => { if (elim[k]) cleanElim[k] = true; });
        savedMap[q.id] = {
          answer: cloneAnswerValue(ans),
          flag,
          unknown,
          wrong: curWrong,
          understanding: curUnd,
          eliminated: cleanElim,
          updatedAt: nowIso
        };
      } else if (prevRec) {
        prevRec.flag = flag;
        prevRec.unknown = unknown;
        prevRec.wrong = curWrong;
        prevRec.understanding = curUnd;
        prevRec.updatedAt = nowIso;
        savedMap[q.id] = prevRec;
      } else if (flag || unknown || curWrong || curUnd > 0) {
        savedMap[q.id] = {
          answer: q.type === "descriptive" ? {} : [],
          flag,
          unknown,
          wrong: curWrong,
          understanding: curUnd,
          eliminated: {},
          updatedAt: nowIso
        };
      }
    });
    saveJSON(STORAGE_KEYS.SAVED_RESPONSES, savedMap);
    saveJSON(STORAGE_KEYS.SOLVED_STATS, stats);

    const history = loadJSON(STORAGE_KEYS.HISTORY, []);
    history.unshift({
      id: s.id,
      format: s.format,
      title: s.title,
      finishedAt: new Date().toISOString(),
      total: s.questions.length,
      answered: answeredCount,
      flagged: flaggedCount,
      unknown: unknownCount,
      elapsedSeconds: s.elapsedSeconds,
      questionIds: s.questionIds,
      selectedMajorKeys: s.selectedMajorKeys || [],
      answers: s.answers,
      flags: s.flags,
      unknowns: s.unknowns
    });
    saveJSON(STORAGE_KEYS.HISTORY, history.slice(0, 50));

    localStorage.removeItem(STORAGE_KEYS.RESUME);

    state.reviewReturnToCbt = false;
    state.reviewFilter = "all";
    renderReviewScreen();
    showScreen("review");
    triggerAutoSync();
  }

  // ==========================================================================
  // SCREEN 3: 解答見直し（振り返り）画面（選択問題・記述問題 両対応）
  // ==========================================================================
  function renderReviewScreen() {
    const s = state.session;
    if (!s) return;
    if (!s.unknowns) s.unknowns = {};

    const isDesc = s.format === "descriptive";
    const answerMap = getMergedAnswers();
    const stats = getSolvedStats();
    const total = s.questions.length;
    let answered = 0, partial = 0, flagged = 0, unknown = 0, storedWrong = 0, gradedCount = 0, correctCount = 0;

    s.questions.forEach((q) => {
      const a = s.answers[q.id];
      if (isQuestionAnswered(q, a)) answered++;
      else if (isQuestionPartiallyAnswered(q, a)) partial++;
      if (s.flags[q.id]) flagged++;
      if (s.unknowns[q.id]) unknown++;
      if (isQuestionWrongStored(q.id, stats)) storedWrong++;
      if (!isDesc) {
        const picked = a || [];
        const ansObj = answerMap[q.id];
        if (ansObj && Array.isArray(ansObj.correct) && ansObj.correct.length > 0) {
          gradedCount++;
          if (arraysEqual([...picked].sort(), [...ansObj.correct].sort())) correctCount++;
        }
      }
    });

    $("review-exam-title").textContent = s.title;
    const revBadgeEl = $("review-header-badge");
    if (revBadgeEl) {
      revBadgeEl.textContent = state.reviewReturnToCbt ? "演習中・解答確認" : "試験完了・解答見直し";
    }
    const returnCbtBtn = $("btn-return-to-cbt");
    if (returnCbtBtn) {
      returnCbtBtn.classList.toggle("hidden", !state.reviewReturnToCbt);
    }

    // サマリーカード
    const cardsEl = $("review-summary-cards");
    let cardsHtml = `
      <div class="stat-card"><div class="stat-label">${isDesc ? "全設問記述済 / 全問題" : "解答済 / 全問題"}</div><div class="stat-value blue">${answered} / ${total}</div></div>
      <div class="stat-card"><div class="stat-label">${isDesc ? "一部記述 / 未記述" : "未解答"}</div><div class="stat-value">${isDesc ? `${partial} / ${total - answered - partial}` : (total - answered)}</div></div>
      <div class="stat-card"><div class="stat-label">見直しフラグ</div><div class="stat-value amber">${flagged}</div></div>
      <div class="stat-card"><div class="stat-label">わからない</div><div class="stat-value rose">${unknown}</div></div>
      <div class="stat-card"><div class="stat-label">間違い格納庫</div><div class="stat-value crimson">${storedWrong}</div></div>
      <div class="stat-card"><div class="stat-label">所要時間</div><div class="stat-value">${formatTime(s.elapsedSeconds)}</div></div>
    `;
    if (!isDesc && gradedCount > 0) {
      const pct = Math.round((correctCount / gradedCount) * 100);
      cardsHtml += `<div class="stat-card"><div class="stat-label">正答数（解答登録済 ${gradedCount}問中）</div><div class="stat-value green">${correctCount} / ${gradedCount}（${pct}%）</div></div>`;
    }
    cardsEl.innerHTML = cardsHtml;

    // 注記バナー
    const noticeEl = $("review-answer-notice");
    if (isDesc) {
      noticeEl.innerHTML = `<strong>記述式・解答見直しモード：</strong>公式解答は非公開のため、各設問の出題基準分類（中項目・小項目・テーマ要約・関連横断項目）とご自身の記述内容を見直す形式で表示しています。各問題カード下部の「模範解答・解説メモを登録」に調べた解答例を保存しておくと、次回以降も参照できます。`;
    } else if (gradedCount === 0) {
      noticeEl.innerHTML = `<strong>解答データ未登録（見直しモード）：</strong>医学物理士認定試験は公式解答が非公開のため、自分の選択した解答と問題文・図表を見直す形式で表示しています。各問題の「暫定正解・解説メモを登録」から自分で調べた解答を記録したり、今後 <code>data/answers.js</code> に解答を追加すると自動採点に切り替わります。`;
    } else if (gradedCount < total) {
      noticeEl.innerHTML = `全 ${total} 問中 <strong>${gradedCount} 問</strong> の解答・解説が登録されています。万が一解答に誤りがある場合や追記したい場合は、各問題下部の「解答・解説を編集する」からいつでも修正できます。`;
    } else {
      noticeEl.innerHTML = `全 ${total} 問の解答・解説が登録されており、自動採点結果と解説を表示しています。万が一解答に誤りがある場合は、各問題下部の「解答・解説を編集する」からいつでも変更・上書き保存できます。`;
    }

    $("btn-rfilter-wrong").classList.toggle("hidden", isDesc || gradedCount === 0);
    $("th-score-col").classList.toggle("hidden", isDesc || gradedCount === 0);

    // 大項目別集計テーブル
    const groups = [];
    const groupMap = {};
    if (isDesc) {
      s.questions.forEach((q) => {
        const k = `${q.subject}||${q.major}`;
        if (!groupMap[k]) {
          groupMap[k] = { subject: q.subject, major: q.major, total: 0, answered: 0, flagged: 0, unknown: 0 };
          groups.push(groupMap[k]);
        }
        const g = groupMap[k];
        g.total++;
        if (isQuestionAnswered(q, s.answers[q.id])) g.answered++;
        if (s.flags[q.id]) g.flagged++;
        if (s.unknowns[q.id]) g.unknown++;
      });
      $("review-breakdown-body").innerHTML = groups.map((g) => `
        <tr>
          <td>${escapeHtml(g.subject)}</td>
          <td>${escapeHtml(g.major)}</td>
          <td>${g.total}題</td>
          <td>${g.answered}題</td>
          <td>${g.total - g.answered}題</td>
          <td>${g.flagged}題</td>
          <td>${g.unknown}題</td>
        </tr>
      `).join("");
    } else {
      s.questions.forEach((q) => {
        const k = `${q.subject}||${q.major}`;
        if (!groupMap[k]) {
          groupMap[k] = { subject: q.subject, major: q.major, total: 0, answered: 0, flagged: 0, unknown: 0, graded: 0, correct: 0 };
          groups.push(groupMap[k]);
        }
        const g = groupMap[k];
        g.total++;
        const picked = s.answers[q.id] || [];
        if (isQuestionAnswered(q, picked)) g.answered++;
        if (s.flags[q.id]) g.flagged++;
        if (s.unknowns[q.id]) g.unknown++;
        const ansObj = answerMap[q.id];
        if (ansObj && Array.isArray(ansObj.correct) && ansObj.correct.length > 0) {
          g.graded++;
          if (arraysEqual([...picked].sort(), [...ansObj.correct].sort())) g.correct++;
        }
      });
      $("review-breakdown-body").innerHTML = groups.map((g) => `
        <tr>
          <td>${escapeHtml(g.subject)}</td>
          <td>${escapeHtml(g.major)}</td>
          <td>${g.total}問</td>
          <td>${g.answered}問</td>
          <td>${g.total - g.answered}問</td>
          <td>${g.flagged}問</td>
          <td>${g.unknown}問</td>
          ${gradedCount > 0 ? `<td>${g.graded > 0 ? `${g.correct}/${g.graded}` : "−"}</td>` : ""}
        </tr>
      `).join("");
    }

    $("btn-retry-flagged").disabled = flagged === 0;
    $("btn-retry-unknown").disabled = unknown === 0;
    if ($("btn-retry-wrong")) $("btn-retry-wrong").disabled = storedWrong === 0;
    renderReviewList();
  }

  function renderReviewList() {
    const s = state.session;
    if (!s.unknowns) s.unknowns = {};
    const isDesc = s.format === "descriptive";
    const answerMap = getMergedAnswers();
    const stats = getSolvedStats();
    const listEl = $("review-question-list");
    listEl.innerHTML = "";

    document.querySelectorAll(".rev-filter-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.rfilter === state.reviewFilter);
    });

    let shown = 0;
    s.questions.forEach((q, idx) => {
      const ans = s.answers[q.id];
      const answered = isQuestionAnswered(q, ans);
      const partial = isQuestionPartiallyAnswered(q, ans);
      const flagged = !!s.flags[q.id];
      const unknown = !!s.unknowns[q.id];
      const isWrong = isQuestionWrongStored(q.id, stats);
      const undLv = getQuestionUnderstanding(q.id, stats);

      if (isDesc) {
        const touched = answered || partial;
        if (state.reviewFilter === "answered" && !touched) return;
        if (state.reviewFilter === "unanswered" && touched) return;
        if (state.reviewFilter === "flagged" && !flagged) return;
        if (state.reviewFilter === "unknown" && !unknown) return;
        if (state.reviewFilter === "stored-wrong" && !isWrong) return;

        shown++;
        listEl.appendChild(buildDescriptiveReviewCard(q, idx, ans || {}, flagged, unknown, isWrong, undLv, answerMap[q.id] || null));
      } else {
        const picked = [...(ans || [])].sort();
        const ansObj = answerMap[q.id] || null;
        const correct = (ansObj && Array.isArray(ansObj.correct) && ansObj.correct.length > 0) ? [...ansObj.correct].sort() : null;
        const isCorrect = correct ? arraysEqual(picked, correct) : null;

        if (state.reviewFilter === "answered" && !answered) return;
        if (state.reviewFilter === "unanswered" && answered) return;
        if (state.reviewFilter === "flagged" && !flagged) return;
        if (state.reviewFilter === "unknown" && !unknown) return;
        if (state.reviewFilter === "stored-wrong" && !isWrong) return;
        if (state.reviewFilter === "wrong" && (isCorrect === null || isCorrect === true)) return;

        shown++;
        listEl.appendChild(buildChoiceReviewCard(q, idx, picked, answered, flagged, unknown, isWrong, undLv, ansObj, correct, isCorrect));
      }
    });

    const unit = isDesc ? "題" : "問";
    $("review-showing-count").textContent = `${shown} / ${s.questions.length} ${unit}を表示中`;
    if (shown === 0) {
      listEl.innerHTML = `<div class="review-q-card muted" style="text-align:center;">該当する問題はありません。</div>`;
    }
  }

  function buildChoiceReviewCard(q, idx, picked, answered, flagged, unknown, isWrong, undLv, ansObj, correct, isCorrect) {
    const card = document.createElement("article");
    card.className = "review-q-card";
    card.id = "review-card-" + idx;

    const figHtml = (q.figure && window.EXAM_FIGURES && window.EXAM_FIGURES[q.figure])
      ? `<div class="question-figure">${window.EXAM_FIGURES[q.figure]}</div>` : "";
    const chHeadHtml = q.choiceHeader ? `<div class="choice-header-wrap">${q.choiceHeader}</div>` : "";

    const choicesHtml = ["a", "b", "c", "d", "e"].map((key) => {
      const isUser = picked.includes(key);
      const isCorr = correct ? correct.includes(key) : false;
      const cls = "review-choice-row" + (isCorr ? " is-correct" : (isUser ? " is-user" : ""));
      return `
        <div class="${cls}">
          <strong>${key}.</strong>
          <div style="flex:1">${q.choices[key]}</div>
          ${isUser ? '<span class="review-choice-tag mine">あなたの解答</span>' : ""}
          ${isCorr ? '<span class="review-choice-tag ans">登録正解</span>' : ""}
        </div>
      `;
    }).join("");

    const hasDefaultAns = !!(window.EXAM_ANSWERS && window.EXAM_ANSWERS[q.id]);
    const isUserEdited = !!(ansObj && ansObj.source === "user");
    const answerNote = (ansObj && ansObj.answerNote && !isUserEdited) ? ansObj.answerNote : "";
    const corrLabel = correct && correct.length > 0
      ? `正解：${correct.join(", ")}${answerNote ? `（${answerNote}）` : ""}`
      : (answerNote ? `備考：${answerNote}` : "");

    const expHtml = (ansObj && (ansObj.explanation || answerNote))
      ? `<div class="explanation-box">
           <div class="explanation-head">
             <strong>解答・解説${isUserEdited ? ' <span class="exp-edited-tag">編集済</span>' : ""}</strong>
             ${corrLabel ? `<span class="exp-ans-pill">${escapeHtml(corrLabel)}</span>` : ""}
           </div>
           ${ansObj.explanation ? `<div class="explanation-body">${escapeHtml(ansObj.explanation).replace(/\n/g, "<br>")}</div>` : ""}
         </div>` : "";

    const userAnsBadge = picked.length > 0
      ? `<span class="rev-badge user-ans">あなたの解答：${picked.join(", ")}${!answered ? "（選択不足）" : ""}</span>`
      : `<span class="rev-badge unanswered">未解答</span>`;

    const gradeBadge = isCorrect === true
      ? `<span class="rev-badge correct">○ 正解</span>`
      : (isCorrect === false
        ? `<span class="rev-badge wrong">× 不正解（正解：${correct.join(", ")}）</span>`
        : (answerNote ? `<span class="rev-badge flag">${escapeHtml(answerNote)}</span>` : ""));

    card.innerHTML = `
      <div class="review-q-head">
        <div class="review-q-left-col">
          <div class="review-q-badges">
            <span class="rev-badge num">問 ${idx + 1}</span>
            <span class="rev-badge src">${q.year}年度 問${q.number} ｜ ${escapeHtml(q.subject)} ｜ ${escapeHtml(q.major)}</span>
            ${q.selectCount === 2 ? `<span class="select-badge multi">2つ選択</span>` : ""}
            ${flagged ? `<span class="rev-badge flag">⚑ 見直しフラグ</span>` : ""}
            <button type="button" class="rev-unknown-toggle ${unknown ? "is-unknown" : ""}" title="クリックで「わからない」マークを切替">${unknown ? "? わからない（解除可）" : "+ わからない"}</button>
            <button type="button" class="rev-wrong-toggle ${isWrong ? "is-wrong" : ""}" title="間違い格納庫への追加／解除を切替">${isWrong ? "✕ 間違い格納済" : "+ 間違い格納庫へ"}</button>
          </div>
          ${buildUnderstandingPickerHtml(undLv, true)}
        </div>
        <div class="review-q-badges">
          ${userAnsBadge}
          ${gradeBadge}
          <button type="button" class="rev-goto-q-btn" title="この問題の出題ページへ戻る">↩ 出題画面へ</button>
        </div>
      </div>
      ${q.summary ? `<div class="review-keyword-line">キーワード：${escapeHtml(q.summary)}</div>` : ""}
      <div class="question-text">${q.text}</div>
      ${figHtml}
      ${chHeadHtml}
      <div class="review-choices">${choicesHtml}</div>
      ${expHtml}
      ${buildReviewActionBarHtml(q, ansObj)}
      <details class="self-note-details">
        <summary>${hasDefaultAns ? "解答・解説を編集する（誤りの修正・メモ追記）" : "暫定正解・解説メモを登録／編集する（ブラウザに保存）"}</summary>
        <div class="self-note-body">
          <div class="self-ans-checks">
            <span>正解：</span>
            ${["a", "b", "c", "d", "e"].map((k) => `
              <label><input type="checkbox" class="self-ans-cb" value="${k}" ${correct && correct.includes(k) ? "checked" : ""}> ${k}</label>
            `).join("")}
          </div>
          <textarea class="self-note-textarea" placeholder="調べた根拠・公式・参照文献などをメモできます">${escapeHtml((ansObj && ansObj.explanation) || "")}</textarea>
          <div class="self-note-actions">
            <button type="button" class="btn btn-primary btn-sm btn-save-self-ans">この問題の解答・解説を保存</button>
            ${hasDefaultAns && isUserEdited ? `<button type="button" class="btn btn-ghost btn-sm btn-reset-self-ans">初期収録の解答・解説に戻す</button>` : ""}
          </div>
        </div>
      </details>
    `;

    bindReviewActionBar(
      card,
      q,
      () => buildChoiceAiPrompt(q, picked, ansObj),
      () => window.OBSIDIAN_BRIDGE.buildQuestionNote(q, { picked, flagged, ansObj })
    );

    const revUnknownBtn = card.querySelector(".rev-unknown-toggle");
    if (revUnknownBtn) {
      revUnknownBtn.addEventListener("click", () => toggleReviewUnknown(q));
    }
    const revWrongBtn = card.querySelector(".rev-wrong-toggle");
    if (revWrongBtn) {
      revWrongBtn.addEventListener("click", () => toggleReviewWrong(q));
    }
    card.querySelectorAll(".understanding-picker .und-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lv = parseInt(btn.dataset.level, 10);
        const nextLv = setQuestionUnderstanding(q.id, lv);
        card.querySelectorAll(".understanding-picker .und-btn").forEach((b) => {
          const active = Number(b.dataset.level) === nextLv;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
      });
    });
    const gotoQBtn = card.querySelector(".rev-goto-q-btn");
    if (gotoQBtn) {
      gotoQBtn.addEventListener("click", () => returnToCbtQuestion(idx));
    }

    card.querySelector(".btn-save-self-ans").addEventListener("click", () => {
      const checked = Array.from(card.querySelectorAll(".self-ans-cb:checked")).map((c) => c.value).sort();
      const note = card.querySelector(".self-note-textarea").value.trim();
      const userAns = loadJSON(STORAGE_KEYS.USER_ANSWERS, {});
      const existingLinks = (userAns[q.id] && Array.isArray(userAns[q.id].notionLinks)) ? userAns[q.id].notionLinks : [];
      const existingObsLinks = (userAns[q.id] && Array.isArray(userAns[q.id].obsidianLinks)) ? userAns[q.id].obsidianLinks : [];
      if (checked.length === 0 && !note && existingLinks.length === 0 && existingObsLinks.length === 0) {
        delete userAns[q.id];
      } else {
        userAns[q.id] = { correct: checked, explanation: note, notionLinks: existingLinks, obsidianLinks: existingObsLinks };
      }
      saveJSON(STORAGE_KEYS.USER_ANSWERS, userAns);
      triggerAutoSync();
      const prevY = window.scrollY;
      showToast(`${q.year}年度 問${q.number} の解答・解説を保存しました`);
      renderReviewScreen();
      window.scrollTo(0, prevY);
    });

    const resetSelfBtn = card.querySelector(".btn-reset-self-ans");
    if (resetSelfBtn) {
      resetSelfBtn.addEventListener("click", () => {
        const userAns = loadJSON(STORAGE_KEYS.USER_ANSWERS, {});
        const existingLinks = (userAns[q.id] && Array.isArray(userAns[q.id].notionLinks)) ? userAns[q.id].notionLinks : [];
        const existingObsLinks = (userAns[q.id] && Array.isArray(userAns[q.id].obsidianLinks)) ? userAns[q.id].obsidianLinks : [];
        if (existingLinks.length === 0 && existingObsLinks.length === 0) {
          delete userAns[q.id];
        } else {
          const def = (window.EXAM_ANSWERS && window.EXAM_ANSWERS[q.id]) || {};
          userAns[q.id] = {
            correct: Array.isArray(def.correct) ? [...def.correct] : [],
            explanation: def.explanation || "",
            notionLinks: existingLinks,
            obsidianLinks: existingObsLinks
          };
        }
        saveJSON(STORAGE_KEYS.USER_ANSWERS, userAns);
        triggerAutoSync();
        const prevY = window.scrollY;
        showToast(`${q.year}年度 問${q.number} を初期収録の解答・解説に戻しました`);
        renderReviewScreen();
        window.scrollTo(0, prevY);
      });
    }

    return card;
  }

  function buildDescriptiveReviewCard(q, idx, ansObj, flagged, unknown, isWrong, undLv, savedNoteObj) {
    const card = document.createElement("article");
    card.className = "review-q-card";
    card.id = "review-card-" + idx;

    const filledCount = q.subQuestions.filter((sq) => isSubQuestionFilled(sq, ansObj[sq.num])).length;
    const statusBadge = filledCount === q.subQuestions.length
      ? `<span class="rev-badge user-ans">全設問記述済（${filledCount}/${q.subQuestions.length}）</span>`
      : (filledCount > 0
        ? `<span class="rev-badge flag">一部記述（${filledCount}/${q.subQuestions.length}）</span>`
        : `<span class="rev-badge unanswered">未記述</span>`);

    const stemFigHtml = (q.stemFigure && window.EXAM_FIGURES && window.EXAM_FIGURES[q.stemFigure])
      ? `<div class="question-figure">${window.EXAM_FIGURES[q.stemFigure]}</div>` : "";

    const subqsHtml = q.subQuestions.map((sq) => {
      const sqAns = ansObj[sq.num] || { text: "", blanks: {} };
      const filled = isSubQuestionFilled(sq, sqAns);
      const figHtml = (sq.figure && window.EXAM_FIGURES && window.EXAM_FIGURES[sq.figure])
        ? `<div class="question-figure">${window.EXAM_FIGURES[sq.figure]}</div>` : "";

      let userHtml = "";
      if (!filled) {
        userHtml = `<div class="desc-user-answer-box empty"><strong>あなたの解答：</strong>未記述</div>`;
      } else {
        let inner = `<strong>あなたの記述解答：</strong>`;
        if (sq.blanks && sq.blanks.length > 0) {
          const blanks = sqAns.blanks || {};
          inner += `<div class="desc-blanks-review">` + sq.blanks.map((k) =>
            `<span class="desc-blank-pill"><strong>(${k})</strong> ${escapeHtml((blanks[k] || "").trim() || "−")}</span>`
          ).join("") + `</div>`;
        }
        if ((sqAns.text || "").trim().length > 0) {
          inner += `<div style="margin-top:6px;white-space:pre-wrap;">${escapeHtml(sqAns.text.trim())}</div>`;
          inner += `<div class="muted" style="font-size:0.78rem;margin-top:4px;">（${sqAns.text.trim().length}文字）</div>`;
        }
        userHtml = `<div class="desc-user-answer-box">${inner}</div>`;
      }

      return `
        <div class="desc-review-subq">
          <div class="desc-subq-head" style="margin-bottom:8px;">
            <span class="desc-subq-label">${escapeHtml(sq.label)}</span>
            ${sq.charLimit ? `<span class="desc-limit-tag">${escapeHtml(sq.charLimit.label)}</span>` : ""}
          </div>
          <div class="desc-subq-prompt">${sq.prompt}</div>
          ${figHtml}
          ${userHtml}
        </div>
      `;
    }).join("");

    const expHtml = (savedNoteObj && savedNoteObj.explanation)
      ? `<div class="explanation-box"><strong>模範解答・学習メモ：</strong><br>${escapeHtml(savedNoteObj.explanation).replace(/\n/g, "<br>")}</div>` : "";

    const allMajorsStr = (q.allMajors || []).map((m) => `${m.subject} ＞ ${m.major}`).join(" ／ ");

    card.innerHTML = `
      <div class="review-q-head">
        <div class="review-q-left-col">
          <div class="review-q-badges">
            <span class="rev-badge num">第 ${idx + 1} 題</span>
            <span class="rev-badge src">${escapeHtml(q.title)}</span>
            <span class="select-badge desc">記述式・${q.subQuestions.length}設問</span>
            ${flagged ? `<span class="rev-badge flag">⚑ 見直しフラグ</span>` : ""}
            <button type="button" class="rev-unknown-toggle ${unknown ? "is-unknown" : ""}" title="クリックで「わからない」マークを切替">${unknown ? "? わからない（解除可）" : "+ わからない"}</button>
            <button type="button" class="rev-wrong-toggle ${isWrong ? "is-wrong" : ""}" title="間違い格納庫への追加／解除を切替">${isWrong ? "✕ 間違い格納済" : "+ 間違い格納庫へ"}</button>
          </div>
          ${buildUnderstandingPickerHtml(undLv, true)}
        </div>
        <div class="review-q-badges">
          ${statusBadge}
          <button type="button" class="rev-goto-q-btn" title="この問題の出題ページへ戻る">↩ 出題画面へ</button>
        </div>
      </div>
      <div class="desc-review-meta">
        <div><strong>問題テーマ：</strong>${escapeHtml(q.theme)}</div>
        <div><strong>主分類：</strong>${escapeHtml(q.subject)} ＞ ${escapeHtml(q.major)} ＞ ${escapeHtml(q.minor)} ＞ ${escapeHtml(q.sub)}</div>
        <div><strong>出題内容の要約：</strong>${escapeHtml(q.summary)}</div>
        ${allMajorsStr ? `<div><strong>該当大項目（関連含む）：</strong>${escapeHtml(allMajorsStr)}</div>` : ""}
        ${q.relatedDetail ? `<div><strong>関連分類（詳細）：</strong>${escapeHtml(q.relatedDetail)}</div>` : ""}
      </div>
      <div class="question-text">${q.stem}</div>
      ${stemFigHtml}
      ${subqsHtml}
      ${expHtml}
      ${buildReviewActionBarHtml(q, savedNoteObj)}
      <details class="self-note-details">
        <summary>模範解答・解説メモを登録／編集する（ブラウザに保存）</summary>
        <div class="self-note-body">
          <textarea class="self-note-textarea" style="min-height:110px;" placeholder="各設問の模範解答・公式・導出ポイント・参考書ページなどを記録できます">${escapeHtml((savedNoteObj && savedNoteObj.explanation) || "")}</textarea>
          <div>
            <button type="button" class="btn btn-primary btn-sm btn-save-desc-note">この問題の解説メモを保存</button>
          </div>
        </div>
      </details>
    `;

    bindReviewActionBar(
      card,
      q,
      () => buildDescriptiveAiPrompt(q, ansObj, savedNoteObj),
      () => window.OBSIDIAN_BRIDGE.buildQuestionNote(q, { userAnswer: ansObj, flagged, ansObj: savedNoteObj })
    );

    const revUnknownBtn = card.querySelector(".rev-unknown-toggle");
    if (revUnknownBtn) {
      revUnknownBtn.addEventListener("click", () => toggleReviewUnknown(q));
    }
    const revWrongBtn = card.querySelector(".rev-wrong-toggle");
    if (revWrongBtn) {
      revWrongBtn.addEventListener("click", () => toggleReviewWrong(q));
    }
    card.querySelectorAll(".understanding-picker .und-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lv = parseInt(btn.dataset.level, 10);
        const nextLv = setQuestionUnderstanding(q.id, lv);
        card.querySelectorAll(".understanding-picker .und-btn").forEach((b) => {
          const active = Number(b.dataset.level) === nextLv;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
      });
    });
    const gotoQBtn = card.querySelector(".rev-goto-q-btn");
    if (gotoQBtn) {
      gotoQBtn.addEventListener("click", () => returnToCbtQuestion(idx));
    }

    card.querySelector(".btn-save-desc-note").addEventListener("click", () => {
      const note = card.querySelector(".self-note-textarea").value.trim();
      const userAns = loadJSON(STORAGE_KEYS.USER_ANSWERS, {});
      const existingLinks = (userAns[q.id] && Array.isArray(userAns[q.id].notionLinks)) ? userAns[q.id].notionLinks : [];
      const existingObsLinks = (userAns[q.id] && Array.isArray(userAns[q.id].obsidianLinks)) ? userAns[q.id].obsidianLinks : [];
      if (!note && existingLinks.length === 0 && existingObsLinks.length === 0) {
        delete userAns[q.id];
      } else {
        userAns[q.id] = { correct: [], explanation: note, notionLinks: existingLinks, obsidianLinks: existingObsLinks };
      }
      saveJSON(STORAGE_KEYS.USER_ANSWERS, userAns);
      showToast(`${q.title} の解説メモを保存しました`);
      renderReviewScreen();
    });

    return card;
  }

  function returnToCbtQuestion(idx) {
    const s = state.session;
    if (!s || !Array.isArray(s.questions) || idx < 0 || idx >= s.questions.length) return;
    s.currentIndex = idx;
    s.paused = false;
    // 制限時間終了後に見直し画面から戻った場合は、即座にタイムアップにならないよう経過計測モードへ切替
    if (s.timerMode === "countdown" && s.elapsedSeconds >= s.limitSeconds) {
      s.timerMode = "countup";
      s.limitSeconds = 0;
    }
    state.reviewReturnToCbt = false;
    saveResume();
    enterCbtScreen();
  }

  function toggleReviewWrong(q) {
    if (!q) return;
    const next = !isQuestionWrongStored(q.id);
    setQuestionWrongVault(q.id, next);
    const prevY = window.scrollY;
    renderReviewScreen();
    window.scrollTo(0, prevY);
    showToast(next ? "間違い格納庫に追加しました" : "間違い格納庫から外しました");
  }

  function toggleReviewUnknown(q) {
    const s = state.session;
    if (!s || !q) return;
    if (!s.unknowns) s.unknowns = {};
    const next = !s.unknowns[q.id];
    s.unknowns[q.id] = next;

    // 永続記録（SAVED_RESPONSES & SOLVED_STATS）にも即座に反映
    const savedMap = getSavedResponses();
    const prevRec = savedMap[q.id];
    if (prevRec) {
      prevRec.unknown = next;
      prevRec.updatedAt = new Date().toISOString();
      savedMap[q.id] = prevRec;
    } else if (next) {
      savedMap[q.id] = {
        answer: cloneAnswerValue(s.answers[q.id]) || (q.type === "descriptive" ? {} : []),
        flag: !!s.flags[q.id],
        unknown: true,
        eliminated: {},
        updatedAt: new Date().toISOString()
      };
    }
    saveJSON(STORAGE_KEYS.SAVED_RESPONSES, savedMap);

    const stats = getSolvedStats();
    if (!stats[q.id]) stats[q.id] = { attempts: 0, lastFlagged: !!s.flags[q.id], lastUnknown: next };
    else stats[q.id].lastUnknown = next;
    saveJSON(STORAGE_KEYS.SOLVED_STATS, stats);

    const prevY = window.scrollY;
    renderReviewScreen();
    window.scrollTo(0, prevY);
    showToast(next ? "「わからない」マークを付けました（後から復習できます）" : "「わからない」マークを解除しました");
  }

  // ==========================================================================
  // 見直しカード共通：Notion・Obsidianリンク連携 & AI質問用ワンクリックコピー
  // ==========================================================================
  function getNotionLinksForAnswer(ansObj) {
    if (!ansObj || !Array.isArray(ansObj.notionLinks)) return [];
    return ansObj.notionLinks.filter((l) => l && typeof l.url === "string" && l.url.trim().length > 0);
  }

  function getObsidianLinksForAnswer(ansObj) {
    if (!ansObj || !Array.isArray(ansObj.obsidianLinks)) return [];
    return ansObj.obsidianLinks.filter((l) => l && typeof l.url === "string" && l.url.trim().length > 0);
  }

  function normalizeNotionUrl(raw) {
    const trimmed = String(raw || "").trim();
    if (!trimmed) return null;
    if (/^(https?:\/\/|notion:\/\/)/i.test(trimmed)) return trimmed;
    if (/^[\w.-]+\.[a-z]{2,}(\/|$)/i.test(trimmed)) return "https://" + trimmed;
    return null;
  }

  function defaultNotionTitle(url) {
    try {
      const cleaned = url.replace(/^notion:\/\//i, "https://");
      const u = new URL(cleaned);
      const segs = u.pathname.split("/").filter(Boolean);
      const last = decodeURIComponent(segs[segs.length - 1] || "");
      const pretty = last.replace(/-[0-9a-f]{32}$/i, "").replace(/-/g, " ").trim();
      if (pretty && !/^[0-9a-f]{32}$/i.test(pretty)) return pretty.slice(0, 40);
    } catch {}
    return "Notionページ";
  }

  function buildReviewActionBarHtml(q, ansObj) {
    const notionLinks = getNotionLinksForAnswer(ansObj);
    const notionChipsHtml = notionLinks.map((lnk, idx) => `
      <span class="notion-chip-wrap">
        <a href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer" class="notion-link-chip" title="${escapeHtml(lnk.url)}">
          <span class="notion-badge-icon">N</span>
          <span>${escapeHtml(lnk.title || defaultNotionTitle(lnk.url))} ↗</span>
        </a>
        <button type="button" class="notion-del-btn" data-nidx="${idx}" title="このNotionリンクを削除">×</button>
      </span>
    `).join("");

    const obsLinks = getObsidianLinksForAnswer(ansObj);
    const obsChipsHtml = obsLinks.map((lnk, idx) => {
      const fallbackTitle = window.OBSIDIAN_BRIDGE
        ? window.OBSIDIAN_BRIDGE.defaultObsidianTitle(lnk.url)
        : "Obsidianノート";
      return `
        <span class="obsidian-chip-wrap">
          <a href="${escapeHtml(lnk.url)}" class="obsidian-link-chip" title="Obsidianで開く：${escapeHtml(lnk.url)}">
            <span class="obsidian-badge-icon">O</span>
            <span>${escapeHtml(lnk.title || fallbackTitle)} ↗</span>
          </a>
          <button type="button" class="obsidian-del-btn" data-oidx="${idx}" title="このObsidianリンクを削除">×</button>
        </span>
      `;
    }).join("");

    const obs = window.OBSIDIAN_BRIDGE;
    const obsCfg = obs ? obs.getSettings() : { showConceptLinks: true };
    const concepts = obs ? obs.extractConceptLinks(q).slice(0, 6) : [];
    const excludedConcepts = obs && obsCfg.showConceptLinks !== false ? obs.getExcludedConcepts(q.id) : [];
    const noteRelPath = obs ? obs.getQuestionRelativePath(q) : "";
    const noteBaseName = obs ? obs.getQuestionNoteBaseName(q) : "";
    const noteOpenUri = obs && noteRelPath ? obs.buildOpenUri(noteRelPath) : "";
    const conceptsHtml = obs
      ? `<div class="obsidian-concepts-preview">
           <span>Obsidianリンク：</span>
           ${noteOpenUri ? `<a href="${escapeHtml(noteOpenUri)}" class="obs-wiki-pill is-note-hub" title="Obsidianで問題ノート「${escapeHtml(noteRelPath)}」を開く">${escapeHtml(noteBaseName)} ↗</a>` : ""}
           ${concepts.map((c) => {
             const uri = obs.buildOpenUri(c);
             return `<span class="obs-wiki-chip"><a href="${escapeHtml(uri)}" class="obs-wiki-pill" title="Obsidianで「${escapeHtml(c)}」を開く">[[${escapeHtml(c)}]]</a><button type="button" class="obs-wiki-del-btn" data-term="${escapeHtml(c)}" title="「${escapeHtml(c)}」の単語リンクを消す">×</button></span>`;
           }).join("")}
           ${excludedConcepts.length > 0 ? `<button type="button" class="obs-wiki-restore-btn" title="この問題で消した単語リンクを元に戻す">戻す(${excludedConcepts.length})</button>` : ""}
         </div>`
      : "";

    const savedChipsHtml = notionChipsHtml + obsChipsHtml;

    return `
      <div class="review-action-bar">
        ${savedChipsHtml ? `<div class="review-notion-group">${savedChipsHtml}</div>` : ""}
        <div class="review-tool-btns">
          <button type="button" class="btn btn-sm btn-ai-copy">AI質問用にコピー</button>
          <div class="obsidian-btn-group" title="知識リンク（[[Wikilink]]）＆数式付きでObsidianノートを作成・出力">
            <button type="button" class="btn btn-obsidian btn-sm btn-obs-create">Obsidianに作成</button>
            <button type="button" class="btn btn-obsidian-soft btn-sm btn-obs-copy" title="Obsidian用Markdownをコピー">MDコピー</button>
            <button type="button" class="btn btn-obsidian-soft btn-sm btn-obs-dl" title=".mdファイルとして保存">.md保存</button>
          </div>
        </div>
      </div>
      ${conceptsHtml}
    `;
  }

  function bindReviewActionBar(card, q, buildPromptFn, buildObsidianNoteFn) {
    // AI質問用ワンクリックコピー
    const copyBtn = card.querySelector(".btn-ai-copy");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const promptText = buildPromptFn();
        const ok = await copyTextToClipboard(promptText);
        if (ok) {
          copyBtn.textContent = "✓ コピーしました";
          copyBtn.classList.add("copied");
          showToast("AI質問用テキストをクリップボードにコピーしました。そのままChatGPTやGemini等に貼り付けできます。");
          setTimeout(() => {
            copyBtn.textContent = "AI質問用にコピー";
            copyBtn.classList.remove("copied");
          }, 2200);
        } else {
          showToast("コピーに失敗しました。ブラウザのクリップボード権限をご確認ください。");
        }
      });
    }

    // Obsidian連携ボタン群（直接ノート作成 / MDコピー / .md保存）
    const obsCreateBtn = card.querySelector(".btn-obs-create");
    const obsCopyBtn = card.querySelector(".btn-obs-copy");
    const obsDlBtn = card.querySelector(".btn-obs-dl");

    if (obsCreateBtn && window.OBSIDIAN_BRIDGE && buildObsidianNoteFn) {
      obsCreateBtn.addEventListener("click", async () => {
        const note = buildObsidianNoteFn();
        const res = await window.OBSIDIAN_BRIDGE.openInObsidianNew(note.relPath, note.markdown, copyTextToClipboard);
        if (res.mode === "direct") {
          showToast(`Obsidianでノート「${note.baseName}」を開きました`);
        } else {
          showToast("長文のためObsidian用Markdownをコピーして新規ノートを開きました。Ctrl+Vで貼り付けてください。");
        }
      });
    }
    if (obsCopyBtn && buildObsidianNoteFn) {
      obsCopyBtn.addEventListener("click", async () => {
        const note = buildObsidianNoteFn();
        const ok = await copyTextToClipboard(note.markdown);
        if (ok) {
          obsCopyBtn.textContent = "✓";
          showToast(`Obsidian用Markdown（[[リンク]]・数式付き）をコピーしました`);
          setTimeout(() => { obsCopyBtn.textContent = "MDコピー"; }, 1800);
        } else {
          showToast("コピーに失敗しました。");
        }
      });
    }
    if (obsDlBtn && buildObsidianNoteFn) {
      obsDlBtn.addEventListener("click", () => {
        const note = buildObsidianNoteFn();
        downloadFile(note.markdown, note.filename, "text/markdown;charset=utf-8");
        showToast(`${note.filename} を保存しました（ObsidianのVaultフォルダに入れてご利用ください）`);
      });
    }

    // 単語ごとのObsidianリンクを個別削除／復元
    card.querySelectorAll(".obs-wiki-del-btn").forEach((delBtn) => {
      delBtn.addEventListener("click", () => {
        const term = delBtn.dataset.term;
        if (!term || !window.OBSIDIAN_BRIDGE) return;
        window.OBSIDIAN_BRIDGE.excludeConceptForQuestion(q.id, term);
        const prevY = window.scrollY;
        renderReviewScreen();
        window.scrollTo(0, prevY);
        showToast(`「${term}」の単語リンクを消しました`);
      });
    });
    const restoreBtn = card.querySelector(".obs-wiki-restore-btn");
    if (restoreBtn && window.OBSIDIAN_BRIDGE) {
      restoreBtn.addEventListener("click", () => {
        window.OBSIDIAN_BRIDGE.restoreExcludedConcepts(q.id);
        const prevY = window.scrollY;
        renderReviewScreen();
        window.scrollTo(0, prevY);
        showToast("消した単語リンクを元に戻しました");
      });
    }

    card.querySelectorAll(".notion-del-btn").forEach((delBtn) => {
      delBtn.addEventListener("click", () => {
        const nidx = parseInt(delBtn.dataset.nidx, 10);
        const userAns = loadJSON(STORAGE_KEYS.USER_ANSWERS, {});
        const merged = getMergedAnswers()[q.id] || {};
        const links = getNotionLinksForAnswer(merged).filter((_, i) => i !== nidx);
        const obsList = getObsidianLinksForAnswer(merged);
        const cur = userAns[q.id] || {
          correct: Array.isArray(merged.correct) ? [...merged.correct] : [],
          explanation: merged.explanation || "",
          notionLinks: [],
          obsidianLinks: obsList
        };
        cur.notionLinks = links;
        cur.obsidianLinks = Array.isArray(cur.obsidianLinks) ? cur.obsidianLinks : obsList;
        if ((!cur.correct || cur.correct.length === 0) && !cur.explanation && links.length === 0 && cur.obsidianLinks.length === 0) {
          delete userAns[q.id];
        } else {
          userAns[q.id] = cur;
        }
        saveJSON(STORAGE_KEYS.USER_ANSWERS, userAns);
        showToast("Notionリンクを削除しました");
        renderReviewScreen();
      });
    });

    card.querySelectorAll(".obsidian-del-btn").forEach((delBtn) => {
      delBtn.addEventListener("click", () => {
        const oidx = parseInt(delBtn.dataset.oidx, 10);
        const userAns = loadJSON(STORAGE_KEYS.USER_ANSWERS, {});
        const merged = getMergedAnswers()[q.id] || {};
        const obsList = getObsidianLinksForAnswer(merged).filter((_, i) => i !== oidx);
        const nList = getNotionLinksForAnswer(merged);
        const cur = userAns[q.id] || {
          correct: Array.isArray(merged.correct) ? [...merged.correct] : [],
          explanation: merged.explanation || "",
          notionLinks: nList,
          obsidianLinks: []
        };
        cur.obsidianLinks = obsList;
        cur.notionLinks = Array.isArray(cur.notionLinks) ? cur.notionLinks : nList;
        if ((!cur.correct || cur.correct.length === 0) && !cur.explanation && obsList.length === 0 && cur.notionLinks.length === 0) {
          delete userAns[q.id];
        } else {
          userAns[q.id] = cur;
        }
        saveJSON(STORAGE_KEYS.USER_ANSWERS, userAns);
        showToast("Obsidianリンクを削除しました");
        renderReviewScreen();
      });
    });
  }

  function htmlToCleanText(html) {
    if (!html) return "";
    const wrap = document.createElement("div");
    wrap.innerHTML = html;

    // 上付き・下付き（先に変換しておくと分数・平方根内も正しく展開される）
    Array.from(wrap.querySelectorAll("sup")).reverse().forEach((el) => {
      const t = el.textContent.trim();
      el.replaceWith(t.length === 1 ? `^${t}` : `^{${t}}`);
    });
    Array.from(wrap.querySelectorAll("sub")).reverse().forEach((el) => {
      const t = el.textContent.trim();
      el.replaceWith(t.length === 1 ? `_${t}` : `_{${t}}`);
    });
    // 分数 .frac -> (分子)/(分母)（内側から順に展開）
    Array.from(wrap.querySelectorAll(".frac")).reverse().forEach((el) => {
      const num = (el.querySelector(":scope > .num") ? el.querySelector(":scope > .num").textContent : "").trim();
      const den = (el.querySelector(":scope > .den") ? el.querySelector(":scope > .den").textContent : "").trim();
      el.replaceWith(`(${num})/(${den})`);
    });
    // 平方根 .sqrt -> √(...)
    Array.from(wrap.querySelectorAll(".sqrt")).reverse().forEach((el) => {
      const rad = (el.querySelector(":scope > .rad") ? el.querySelector(":scope > .rad").textContent : el.textContent).trim();
      el.replaceWith(`√(${rad})`);
    });
    // 空欄 .blank
    wrap.querySelectorAll(".blank").forEach((el) => {
      el.replaceWith(`[ ${el.textContent.trim()} ]`);
    });
    // 組合せ .pair
    wrap.querySelectorAll(".pair").forEach((el) => {
      const l = (el.querySelector(".pair-l") ? el.querySelector(".pair-l").textContent : "").trim();
      const r = (el.querySelector(".pair-r") ? el.querySelector(".pair-r").textContent : "").trim();
      el.replaceWith(`${l} ─── ${r}`);
    });
    // 行列・ベクトル
    wrap.querySelectorAll(".mat, .vec").forEach((el) => {
      const vals = Array.from(el.children).map((c) => c.textContent.trim());
      el.replaceWith(`[ ${vals.join(", ")} ]`);
    });
    // グリッド選択肢行・ヘッダ
    wrap.querySelectorAll(".choice-header-grid, .choice-row-grid").forEach((el) => {
      const cols = Array.from(el.children).map((c) => c.textContent.trim());
      el.replaceWith(cols.join(" | "));
    });
    // HTML表 -> Markdown表
    wrap.querySelectorAll("table").forEach((tbl) => {
      const lines = [];
      const cap = tbl.querySelector("caption");
      if (cap && cap.textContent.trim()) lines.push(`【${cap.textContent.trim()}】`);
      const trs = Array.from(tbl.querySelectorAll("tr"));
      trs.forEach((tr, rIdx) => {
        const cells = Array.from(tr.children).map((td) => td.textContent.replace(/\s+/g, " ").trim());
        lines.push(`| ${cells.join(" | ")} |`);
        if (rIdx === 0) lines.push(`| ${cells.map(() => "---").join(" | ")} |`);
      });
      tbl.replaceWith(`\n${lines.join("\n")}\n`);
    });
    // 改行タグ
    wrap.querySelectorAll("br").forEach((br) => br.replaceWith("\n"));
    wrap.querySelectorAll("div.eq-block, div.desc-quote-box, div.q-list-box").forEach((el) => {
      el.replaceWith(`\n${el.textContent.trim()}\n`);
    });

    return wrap.textContent
      .replace(/[ \t]+\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  function getFigureNoteForAi(figKey) {
    if (!figKey) return "";
    const figHtml = (window.EXAM_FIGURES && window.EXAM_FIGURES[figKey]) || "";
    const m = figHtml.match(/src="(images\/figures\/[^"]+)"/);
    if (m) {
      return `※ この問題には図表画像（${m[1]}）が含まれます。必要に応じて画像も併せて添付してください。`;
    }
    return "※ この問題には図表・グラフが含まれます。";
  }

  function getAiObsidianFormatRules() {
    return [
      "■ 出力形式の指定（Obsidian貼り付け前提）",
      "- Obsidianのノートにそのまま貼り付けて使用するため、挨拶・前置き・締め言葉は書かず、解説本文のみをMarkdown形式で出力してください。",
      "- 解説文は「です・ます」調ではなく、「〜する」「〜である」「〜となる」など、常体の端的な文で記述してください。",
      "- 説明が長くなる場合や複数項目がある場合は、親項目とインデント（子項目）を使った階層的な箇条書き（`- `）にし、Obsidianに貼り付けた際に折りたためるようにしてください。",
      "- 見出し（`##` / `###`）と箇条書きで構造化し、数式はObsidianで表示できるLaTeX記法（`$...$` / `$$...$$`）を使用してください。"
    ];
  }

  function buildChoiceAiPrompt(q, picked, ansObj) {
    const isMedbio = q.domain === "medbio";
    const leadLine = isMedbio
      ? "以下の医学物理士認定試験（医学生物系・多肢選択式）の過去問について、正答と各選択肢（a〜e）の解説、背景となる解剖・生理・病理・画像診断・核医学・放射線腫瘍学・放射線生物学の要点をまとめてください。"
      : "以下の医学物理士認定試験（物理工学系・多肢選択式）の過去問について、正答と各選択肢（a〜e）の解説、計算過程、関連する物理法則・規格・ガイドラインをまとめてください。";
    const lines = [
      leadLine,
      "",
      ...getAiObsidianFormatRules(),
      "",
      `■ 出典：${q.year}年度 ${isMedbio ? "医学生物系 " : ""}問${q.number}`,
      `■ 分類：${q.subject} ＞ ${q.major}${q.minor ? ` ＞ ${q.minor}` : ""}${q.sub ? ` ＞ ${q.sub}` : ""}`,
      `■ 選択形式：${q.selectCount === 2 ? "2つ選べ" : "1つ選べ"}`,
      "",
      "■ 問題文",
      htmlToCleanText(q.text)
    ];

    if (q.figure) {
      lines.push("", getFigureNoteForAi(q.figure));
    }
    if (q.choiceHeader) {
      lines.push("", `（選択肢列：${htmlToCleanText(q.choiceHeader)}）`);
    }

    lines.push("", "■ 選択肢");
    ["a", "b", "c", "d", "e"].forEach((k) => {
      lines.push(`${k}. ${htmlToCleanText(q.choices[k])}`);
    });

    lines.push("");
    lines.push(`■ 私の解答：${picked.length > 0 ? picked.join(", ") : "未解答"}`);
    if (ansObj && Array.isArray(ansObj.correct) && ansObj.correct.length > 0) {
      lines.push(`■ 登録済み暫定正解：${ansObj.correct.join(", ")}`);
    }
    if (ansObj && ansObj.explanation) {
      lines.push(`■ 自分のメモ：${ansObj.explanation}`);
    }
    return lines.join("\n");
  }

  function buildDescriptiveAiPrompt(q, ansObj, savedNoteObj) {
    const lines = [
      "以下の医学物理士認定試験（物理工学系・記述式）の過去問について、各設問の模範解答と解説をまとめてください。私の記述解答がある設問については、添削と不足しているポイントの指摘もお願いします。",
      "",
      ...getAiObsidianFormatRules(),
      "",
      `■ 出典：${q.title}`,
      `■ 問題テーマ：${q.theme}`,
      `■ 出題基準：${q.subject} ＞ ${q.major} ＞ ${q.minor} ＞ ${q.sub}`,
      "",
      "■ 問題文",
      htmlToCleanText(q.stem)
    ];

    if (q.stemFigure) {
      lines.push("", getFigureNoteForAi(q.stemFigure));
    }

    q.subQuestions.forEach((sq) => {
      const sqAns = (ansObj && ansObj[sq.num]) || { text: "", blanks: {} };
      lines.push("", `--- ${sq.label}${sq.charLimit ? `（${sq.charLimit.label}）` : ""} ---`);
      lines.push(htmlToCleanText(sq.prompt));
      if (sq.figure) lines.push(getFigureNoteForAi(sq.figure));

      const answerParts = [];
      if (sq.blanks && sq.blanks.length > 0) {
        const bEntries = sq.blanks
          .map((k) => ({ k, v: (sqAns.blanks && sqAns.blanks[k] || "").trim() }))
          .filter((o) => o.v.length > 0);
        if (bEntries.length > 0) {
          answerParts.push("空欄：" + bEntries.map((o) => `(${o.k}) ${o.v}`).join(" / "));
        }
      }
      if ((sqAns.text || "").trim().length > 0) {
        answerParts.push(sqAns.text.trim());
      }
      lines.push(`【私の解答】${answerParts.length > 0 ? "\n" + answerParts.join("\n") : "未記述"}`);
    });

    if (savedNoteObj && savedNoteObj.explanation) {
      lines.push("", "■ 自分のメモ", savedNoteObj.explanation);
    }
    return lines.join("\n");
  }

  async function copyTextToClipboard(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {}
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0;";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return !!ok;
    } catch {
      return false;
    }
  }

  function bindReviewEvents() {
    document.querySelectorAll(".rev-filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.reviewFilter = btn.dataset.rfilter;
        renderReviewList();
      });
    });

    $("btn-return-to-cbt").addEventListener("click", () => {
      if (!state.session) return;
      state.reviewReturnToCbt = false;
      enterCbtScreen();
    });

    $("btn-back-home").addEventListener("click", () => {
      state.reviewReturnToCbt = false;
      renderHome();
      checkResumeBanner();
      showScreen("home");
    });

    $("btn-retry-all").addEventListener("click", () => {
      const s = state.session;
      startSession({
        format: s.format,
        title: s.title,
        questions: [...s.questions],
        selectedMajorKeys: s.selectedMajorKeys || [],
        timerMode: s.timerMode,
        limitSeconds: s.limitSeconds,
        hideSource: s.hideSource,
        freshAnswers: true
      });
    });

    $("btn-retry-flagged").addEventListener("click", () => {
      const s = state.session;
      const flaggedQs = s.questions.filter((q) => s.flags[q.id]);
      if (flaggedQs.length === 0) return;
      startSession({
        format: s.format,
        title: `見直し再演習：${s.title}`,
        questions: flaggedQs,
        selectedMajorKeys: s.selectedMajorKeys || [],
        timerMode: "countdown",
        limitSeconds: s.format === "descriptive" ? flaggedQs.length * 30 * 60 : Math.round(flaggedQs.length * (s.format === "medbio" ? 80 : 90)),
        hideSource: s.hideSource,
        freshAnswers: true
      });
    });

    $("btn-retry-unknown").addEventListener("click", () => {
      const s = state.session;
      const unknownQs = s.questions.filter((q) => s.unknowns && s.unknowns[q.id]);
      if (unknownQs.length === 0) return;
      startSession({
        format: s.format,
        title: `わからない復習：${s.title}`,
        questions: unknownQs,
        selectedMajorKeys: s.selectedMajorKeys || [],
        timerMode: "countup",
        limitSeconds: 0,
        hideSource: false,
        freshAnswers: true
      });
    });

    $("btn-retry-wrong").addEventListener("click", () => {
      const s = state.session;
      const stats = getSolvedStats();
      const wrongQs = s.questions.filter((q) => isQuestionWrongStored(q.id, stats));
      if (wrongQs.length === 0) return;
      startSession({
        format: s.format,
        title: `間違い格納庫復習：${s.title}`,
        questions: wrongQs,
        selectedMajorKeys: s.selectedMajorKeys || [],
        timerMode: "countup",
        limitSeconds: 0,
        hideSource: false,
        freshAnswers: true
      });
    });

    $("btn-export-obsidian-session").addEventListener("click", openObsidianSessionModal);
    $("btn-export-csv").addEventListener("click", exportSessionCSV);
  }

  function openObsidianSessionModal() {
    const s = state.session;
    if (!s || !window.OBSIDIAN_BRIDGE) return;
    const note = window.OBSIDIAN_BRIDGE.buildSessionSummaryNote(s, getMergedAnswers());
    const cfg = window.OBSIDIAN_BRIDGE.getSettings();

    openModal(`
      <h3 class="modal-title">Obsidian 演習振り返りまとめ出力</h3>
      <p class="muted">
        今回の演習結果・見直しフラグ付き問題のチェックリスト・関連キーワードの <code>[[双方向リンク]]</code> をまとめた振り返りノートを出力します。
      </p>
      <div class="obs-guide-box">
        <strong>保存先パス：</strong><code>${escapeHtml(note.relPath)}.md</code>${cfg.vaultName ? `（Vault: <code>${escapeHtml(cfg.vaultName)}</code>）` : "（アクティブなVault）"}
      </div>
      <div class="code-snippet" style="margin-top:10px;max-height:220px;overflow-y:auto;">${escapeHtml(note.markdown.slice(0, 1400))}${note.markdown.length > 1400 ? "\n...(以下省略)" : ""}</div>
      <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="btn btn-obsidian btn-sm" id="btn-obs-sess-open">Obsidianに新規作成</button>
        <button type="button" class="btn btn-obsidian-soft btn-sm" id="btn-obs-sess-copy">Markdownをコピー</button>
        <button type="button" class="btn btn-obsidian-soft btn-sm" id="btn-obs-sess-dl">.mdファイルを保存</button>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-obs-sess-cfg">Vault設定</button>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-primary" id="modal-obs-sess-close">閉じる</button>
      </div>
    `);

    $("modal-obs-sess-close").addEventListener("click", closeModal);
    $("btn-obs-sess-open").addEventListener("click", async () => {
      const res = await window.OBSIDIAN_BRIDGE.openInObsidianNew(note.relPath, note.markdown, copyTextToClipboard);
      showToast(res.mode === "direct"
        ? "Obsidianで振り返りまとめノートを開きました"
        : "長文のためクリップボードにコピーしてObsidianを開きました。Ctrl+Vで貼り付けてください。");
    });
    $("btn-obs-sess-copy").addEventListener("click", async () => {
      const ok = await copyTextToClipboard(note.markdown);
      showToast(ok ? "振り返りまとめMarkdownをコピーしました" : "コピーに失敗しました");
    });
    $("btn-obs-sess-dl").addEventListener("click", () => {
      downloadFile(note.markdown, note.filename, "text/markdown;charset=utf-8");
      showToast(`${note.filename} を保存しました`);
    });
    $("btn-obs-sess-cfg").addEventListener("click", openObsidianSettingsModal);
  }

  function openSyncModal() {
    if (!window.PROGRESS_SYNC) return;
    const sync = window.PROGRESS_SYNC;
    const cfg = sync.getConfig();
    const curSummary = sync.getPayloadSummary(sync.exportPayload());
    const lastTimeStr = cfg.lastSyncAt
      ? new Date(cfg.lastSyncAt).toLocaleString("ja-JP", { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" })
      : "未同期";

    openModal(`
      <h3 class="modal-title">進捗・学習データ同期（PC ⇄ iPhone）</h3>
      <div class="sync-status-box">
        <div><strong>この端末の現在の記録：</strong>演習済 <strong>${curSummary.solvedCount}</strong>問 ／ 間違い格納庫 <strong>${curSummary.wrongCount}</strong>問 ／ わからない <strong>${curSummary.unknownCount}</strong>問 ／ 履歴 <strong>${curSummary.historyCount}</strong>件 ／ メモ <strong>${curSummary.notesCount}</strong>件</div>
        <div id="sync-status-line" class="sync-status-line">最終クラウド同期：${escapeHtml(lastTimeStr)}${cfg.lastSyncStatus && cfg.lastSyncStatus !== "ok" ? `（${escapeHtml(cfg.lastSyncStatus)}）` : ""}</div>
      </div>

      <div class="obs-modal-section">
        <h4>方法1：GitHub 非公開Gist でクラウド自動同期（おすすめ）</h4>
        <div class="obs-guide-box" style="margin-bottom:10px;">
          <strong>初回セットアップ（1回だけ・無料）</strong>
          <ol>
            <li>GitHubの <strong>Settings → Developer settings → Personal access tokens → Tokens (classic)</strong> で <strong>「Generate new token (classic)」</strong> を開きます。</li>
            <li>権限は <strong><code>gist</code> のみ</strong>にチェックを入れて発行し、トークンを下に貼り付けます。</li>
            <li>PCで <strong>「今すぐ同期（双方向マージ）」</strong> を押し、同じトークンをiPhone側にも貼り付けて同期を押せば完了です（Gist IDは自動で検出されるため空欄のままでOKです）。</li>
          </ol>
        </div>
        <div class="obs-form-grid">
          <label for="sync-cfg-token">GitHubトークン</label>
          <div class="sync-token-row">
            <input type="password" id="sync-cfg-token" value="${escapeHtml(cfg.token)}" placeholder="ghp_xxxxxxxx...（gist権限のみ）" autocomplete="off">
            <button type="button" class="btn btn-secondary btn-sm" id="btn-toggle-token-vis">表示</button>
          </div>
          <label for="sync-cfg-gist">Gist ID（自動）</label>
          <input type="text" id="sync-cfg-gist" value="${escapeHtml(cfg.gistId)}" placeholder="空欄のままでOK（初回同期時に自動作成・自動検出）" autocomplete="off">
        </div>
        <label class="opt-check" style="margin-top:10px;display:inline-flex;">
          <input type="checkbox" id="sync-cfg-auto" ${cfg.autoSync ? "checked" : ""}>
          <span>アプリ起動時・回答時に自動でクラウド同期する（双方向マージ）</span>
        </label>
        <div class="sync-btn-row" style="margin-top:10px;">
          <button type="button" class="btn btn-primary btn-sm" id="btn-sync-merge">今すぐ同期（双方向マージ）</button>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-sync-save-cfg">設定を保存</button>
        </div>
        <details style="margin-top:8px;">
          <summary class="muted" style="cursor:pointer;font-size:0.82rem;">高度な同期オプション（リセット反映・強制上書き）</summary>
          <div class="sync-btn-row" style="margin-top:8px;">
            <button type="button" class="btn btn-secondary btn-sm" id="btn-sync-push">この端末の記録でクラウドを上書き</button>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-sync-pull">クラウドの記録でこの端末を上書き</button>
          </div>
        </details>
      </div>

      <div class="obs-modal-section">
        <h4>方法2：バックアップファイル（JSON）で同期・PCからの初回移行</h4>
        <p class="muted" style="margin:0 0 8px;font-size:0.84rem;">
          ローカル（<code>file://</code>）で解いたPCの進捗をiPhoneやGitHub Pagesへ移す場合にも使えます。書き出したJSONをAirDropやiCloud Driveで送って読み込んでください（トークンは含まれません）。
        </p>
        <div class="sync-btn-row">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-backup-export">バックアップを保存（JSON）</button>
          <label class="btn btn-secondary btn-sm">
            読み込んで統合（マージ）
            <input type="file" id="input-backup-merge" accept=".json" style="display:none;">
          </label>
          <label class="btn btn-secondary btn-sm">
            読み込んで完全復元（上書き）
            <input type="file" id="input-backup-overwrite" accept=".json" style="display:none;">
          </label>
        </div>
      </div>

      <div class="modal-actions">
        <button type="button" class="btn btn-primary" id="modal-sync-close">閉じる</button>
      </div>
    `);

    const applySyncCfg = () => sync.saveConfig({
      token: $("sync-cfg-token").value,
      gistId: $("sync-cfg-gist").value,
      autoSync: !!$("sync-cfg-auto").checked
    });

    const setStatus = (msg, isError) => {
      const el = $("sync-status-line");
      if (!el) return;
      el.textContent = msg;
      el.classList.toggle("is-error", !!isError);
    };

    $("btn-toggle-token-vis").addEventListener("click", () => {
      const inp = $("sync-cfg-token");
      const show = inp.type === "password";
      inp.type = show ? "text" : "password";
      $("btn-toggle-token-vis").textContent = show ? "隠す" : "表示";
    });

    $("btn-sync-save-cfg").addEventListener("click", () => {
      applySyncCfg();
      showToast("同期設定を保存しました");
    });

    const runCloudSync = async (direction, label) => {
      applySyncCfg();
      const btns = ["btn-sync-merge", "btn-sync-push", "btn-sync-pull"].map((id) => $(id)).filter(Boolean);
      btns.forEach((b) => { b.disabled = true; });
      setStatus(`${label}を実行中...`, false);
      try {
        const res = await sync.syncWithGist(direction);
        if (res && res.gistId) {
          $("sync-cfg-gist").value = res.gistId;
        }
        applySavedPrefs();
        renderHome();
        checkResumeBanner();
        const t = new Date(res.syncedAt).toLocaleString("ja-JP", { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" });
        setStatus(`同期完了（${t}）：演習済 ${res.summary.solvedCount}問 ／ わからない ${res.summary.unknownCount}問 ／ 履歴 ${res.summary.historyCount}件`, false);
        showToast(`${label}が完了しました（演習済 ${res.summary.solvedCount}問）`);
      } catch (err) {
        const msg = (err && err.message) ? err.message : "同期に失敗しました。ネットワーク接続とトークンをご確認ください。";
        setStatus(`エラー：${msg}`, true);
        showToast(msg);
      } finally {
        btns.forEach((b) => { b.disabled = false; });
      }
    };

    $("btn-sync-merge").addEventListener("click", () => runCloudSync("merge", "双方向マージ同期"));
    $("btn-sync-push").addEventListener("click", () => runCloudSync("push", "クラウドへの上書き送信"));
    $("btn-sync-pull").addEventListener("click", () => runCloudSync("pull", "クラウドからの上書き復元"));

    $("btn-backup-export").addEventListener("click", () => {
      const payload = sync.exportPayload();
      const fname = `medphys_backup_${new Date().toISOString().slice(0, 10)}.json`;
      downloadFile(JSON.stringify(payload, null, 2), fname, "application/json;charset=utf-8");
      showToast(`${fname} を保存しました`);
    });

    const bindBackupImport = (inputId, mode) => {
      $(inputId).addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(reader.result);
            const applied = sync.applyPayload(parsed, { mode });
            const sum = sync.getPayloadSummary(applied);
            applySavedPrefs();
            renderHome();
            checkResumeBanner();
            closeModal();
            showToast(mode === "overwrite"
              ? `バックアップから完全復元しました（演習済 ${sum.solvedCount}問）`
              : `バックアップを統合しました（演習済 ${sum.solvedCount}問）`);
          } catch (err) {
            showToast((err && err.message) || "バックアップファイルの読み込みに失敗しました。");
          }
        };
        reader.readAsText(file, "UTF-8");
      });
    };
    bindBackupImport("input-backup-merge", "merge");
    bindBackupImport("input-backup-overwrite", "overwrite");

    $("modal-sync-close").addEventListener("click", closeModal);
  }

  function openObsidianSettingsModal() {
    if (!window.OBSIDIAN_BRIDGE) return;
    const cfg = window.OBSIDIAN_BRIDGE.getSettings();
    const physSubjects = window.EXAM_SUBJECTS || [];
    const mbSubjects = window.MEDBIO_SUBJECTS || [];
    const allSubjects = [...physSubjects, ...mbSubjects];
    const allChoiceMerged = [...ALL_QUESTIONS, ...ALL_MEDBIO];

    openModal(`
      <h3 class="modal-title">Obsidian 知識連携・学習マップ（MOC）設定</h3>
      <div class="obs-guide-box">
        <strong>初めて使う方向け：知識が強固に繋がる3ステップ</strong>
        <ol>
          <li>下の <strong>「全体知識マップ（MOC）」</strong> を1回だけ作成し、Obsidianに入れます（物理工学9科目＋医学生物7科目×大項目の骨格が完成します）。</li>
          <li>過去問の見直し画面で、苦手・重要問題だけ <strong>「Obsidianに作成」</strong> を押します（科目・大項目・キーワードの <code>[[双方向リンク]]</code> と数式・復習チェックが自動生成されます）。</li>
          <li>Obsidianの <strong>グラフビュー</strong> や <strong>バックリンク</strong> を見ると、選択問題と記述問題で何度も問われる重要キーワード（例：<code>[[空洞理論]]</code> <code>[[DVH]]</code>）が自動で浮かび上がります。</li>
        </ol>
      </div>

      <div class="obs-modal-section">
        <h4>1. Obsidian Vault（保管庫）設定</h4>
        <div class="obs-form-grid">
          <label for="obs-cfg-vault">Vault名（任意）</label>
          <input type="text" id="obs-cfg-vault" value="${escapeHtml(cfg.vaultName)}" placeholder="例：MedPhys（空欄なら現在開いているVaultを使用）">
          <label for="obs-cfg-qfolder">過去問保存フォルダ</label>
          <input type="text" id="obs-cfg-qfolder" value="${escapeHtml(cfg.questionFolder)}" placeholder="例：医学物理士過去問">
          <label for="obs-cfg-mfolder">まとめ/MOCフォルダ</label>
          <input type="text" id="obs-cfg-mfolder" value="${escapeHtml(cfg.mocFolder)}" placeholder="例：医学物理士MOC">
        </div>
        <label class="opt-check" style="margin-top:10px;display:inline-flex;">
          <input type="checkbox" id="obs-cfg-show-concepts" ${cfg.showConceptLinks !== false ? "checked" : ""}>
          <span>単語ごとの自動リンク（[[キーワード]]）を表示・ノートに含める</span>
        </label>
        <div style="margin-top:10px;">
          <button type="button" class="btn btn-primary btn-sm" id="btn-save-obs-cfg">設定を保存</button>
        </div>
      </div>

      <div class="obs-modal-section">
        <h4>2. 知識マップ（MOC：目次ハブノート）を一括生成</h4>
        <p class="muted" style="margin:0 0 8px;">最初にMOCノートを作っておくと、後から追加した過去問ノートが自動で科目・大項目ごとに繋がります。</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
          <button type="button" class="btn btn-obsidian btn-sm" id="btn-obs-master-open">全体知識マップMOCをObsidianに作成</button>
          <button type="button" class="btn btn-obsidian-soft btn-sm" id="btn-obs-master-dl">全体知識マップMOCを.md保存</button>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <select id="obs-subj-moc-select" class="obs-select" style="flex:1 1 220px;">
            <optgroup label="物理工学系（9科目）">
              ${physSubjects.map((s) => `<option value="${escapeHtml(s.name)}">${escapeHtml(s.name)}</option>`).join("")}
            </optgroup>
            <optgroup label="医学生物系（7科目）">
              ${mbSubjects.map((s) => `<option value="${escapeHtml(s.name)}">${escapeHtml(s.name)}</option>`).join("")}
            </optgroup>
          </select>
          <button type="button" class="btn btn-obsidian-soft btn-sm" id="btn-obs-subj-open">科目MOCをObsidianに作成</button>
          <button type="button" class="btn btn-obsidian-soft btn-sm" id="btn-obs-subj-dl">科目MOCを.md保存</button>
        </div>
      </div>

      <div class="modal-actions">
        <button type="button" class="btn btn-primary" id="modal-obs-cfg-close">閉じる</button>
      </div>
    `);

    const applyCfg = () => window.OBSIDIAN_BRIDGE.saveSettings({
      vaultName: $("obs-cfg-vault").value,
      questionFolder: $("obs-cfg-qfolder").value,
      mocFolder: $("obs-cfg-mfolder").value,
      showConceptLinks: !!$("obs-cfg-show-concepts").checked
    });

    $("btn-save-obs-cfg").addEventListener("click", () => {
      applyCfg();
      if (state.currentScreen === "review") renderReviewScreen();
      showToast("Obsidian連携設定を保存しました");
    });

    $("btn-obs-master-open").addEventListener("click", async () => {
      applyCfg();
      const note = window.OBSIDIAN_BRIDGE.buildMasterMocNote(allChoiceMerged, ALL_DESCRIPTIVE, allSubjects);
      const res = await window.OBSIDIAN_BRIDGE.openInObsidianNew(note.relPath, note.markdown, copyTextToClipboard);
      showToast(res.mode === "direct"
        ? "全体知識マップMOCをObsidianに作成しました"
        : "全体知識マップMOCをクリップボードにコピーしてObsidianを開きました（Ctrl+Vで貼付）");
    });
    $("btn-obs-master-dl").addEventListener("click", () => {
      applyCfg();
      const note = window.OBSIDIAN_BRIDGE.buildMasterMocNote(allChoiceMerged, ALL_DESCRIPTIVE, allSubjects);
      downloadFile(note.markdown, note.filename, "text/markdown;charset=utf-8");
      showToast(`${note.filename} を保存しました`);
    });

    $("btn-obs-subj-open").addEventListener("click", async () => {
      applyCfg();
      const subjName = $("obs-subj-moc-select").value;
      const note = window.OBSIDIAN_BRIDGE.buildSubjectMocNote(subjName, allChoiceMerged, ALL_DESCRIPTIVE);
      const res = await window.OBSIDIAN_BRIDGE.openInObsidianNew(note.relPath, note.markdown, copyTextToClipboard);
      showToast(res.mode === "direct"
        ? `${subjName} のMOCをObsidianに作成しました`
        : `${subjName} のMOCをコピーしてObsidianを開きました（Ctrl+Vで貼付）`);
    });
    $("btn-obs-subj-dl").addEventListener("click", () => {
      applyCfg();
      const subjName = $("obs-subj-moc-select").value;
      const note = window.OBSIDIAN_BRIDGE.buildSubjectMocNote(subjName, allChoiceMerged, ALL_DESCRIPTIVE);
      downloadFile(note.markdown, note.filename, "text/markdown;charset=utf-8");
      showToast(`${note.filename} を保存しました`);
    });

    $("modal-obs-cfg-close").addEventListener("click", closeModal);
  }

  function exportSessionCSV() {
    const s = state.session;
    if (!s) return;
    const answerMap = getMergedAnswers();
    const isDesc = s.format === "descriptive";
    const rows = [];

    if (isDesc) {
      rows.push(["出題順", "年度", "科目", "問題番号", "問題テーマ", "大項目", "中項目", "小項目", "出題内容の要約", "設問", "あなたの記述解答", "見直しフラグ", "わからない", "解説メモ", "Notionリンク", "Obsidianリンク"]);
      s.questions.forEach((q, i) => {
        const a = s.answers[q.id] || {};
        const memo = (answerMap[q.id] && answerMap[q.id].explanation) || "";
        const nLinks = getNotionLinksForAnswer(answerMap[q.id]).map((l) => l.url).join(" / ");
        const oLinks = getObsidianLinksForAnswer(answerMap[q.id]).map((l) => l.url).join(" / ");
        const unkStr = (s.unknowns && s.unknowns[q.id]) ? "あり" : "";
        q.subQuestions.forEach((sq) => {
          const sqAns = a[sq.num] || { text: "", blanks: {} };
          const parts = [];
          if (sq.blanks && sq.blanks.length > 0) {
            const bStr = sq.blanks.map((k) => `(${k})${(sqAns.blanks && sqAns.blanks[k]) || ""}`).join(" ");
            if (bStr.trim()) parts.push(bStr);
          }
          if ((sqAns.text || "").trim()) parts.push(sqAns.text.trim());
          rows.push([
            i + 1, q.year, q.subject, q.problemLabel, q.theme,
            q.major, q.minor, q.sub, q.summary, sq.label,
            parts.join(" / "), s.flags[q.id] ? "あり" : "", unkStr, memo, nLinks, oLinks
          ]);
        });
      });
    } else {
      rows.push(["出題順", "年度", "問題番号", "科目", "大項目", "選択形式", "あなたの解答", "見直しフラグ", "わからない", "登録正解", "判定", "キーワード", "Notionリンク", "Obsidianリンク"]);
      s.questions.forEach((q, i) => {
        const picked = [...(s.answers[q.id] || [])].sort();
        const ans = answerMap[q.id];
        const corr = (ans && ans.correct && ans.correct.length > 0) ? [...ans.correct].sort() : [];
        const judge = corr.length > 0 ? (arraysEqual(picked, corr) ? "正解" : "不正解") : "未採点";
        const nLinks = getNotionLinksForAnswer(ans).map((l) => l.url).join(" / ");
        const oLinks = getObsidianLinksForAnswer(ans).map((l) => l.url).join(" / ");
        const unkStr = (s.unknowns && s.unknowns[q.id]) ? "あり" : "";
        rows.push([
          i + 1, q.year, q.number, q.subject, q.major,
          q.selectCount === 2 ? "2つ選択" : "1つ選択",
          picked.join(" "), s.flags[q.id] ? "あり" : "", unkStr, corr.join(" "), judge, q.summary, nLinks, oLinks
        ]);
      });
    }

    const csv = "\uFEFF" + rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\r\n");
    const tag = isDesc ? "desc" : (s.format === "medbio" ? "medbio" : "cbt");
    downloadFile(csv, `medphys_${tag}_${new Date().toISOString().slice(0, 10)}.csv`, "text/csv;charset=utf-8");
  }

  // ==========================================================================
  // 画像クリック拡大ライトボックス（ピンチアウト / ホイール拡大 / ドラッグ移動）
  // ==========================================================================
  function bindLightboxEvents() {
    const lb = $("img-lightbox");
    const body = $("img-lightbox-body");
    const lbImg = $("img-lightbox-img");
    const zoomResetBtn = $("btn-lb-zoom-reset");
    const MIN_SCALE = 1;
    const MAX_SCALE = 5;

    let scale = 1;
    let tx = 0;
    let ty = 0;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragStartTx = 0;
    let dragStartTy = 0;

    // タッチ用状態（2本指ピンチ / 1本指パン / ダブルタップ）
    let pinchStartDist = 0;
    let pinchStartScale = 1;
    let pinchStartTx = 0;
    let pinchStartTy = 0;
    let pinchStartMidX = 0;
    let pinchStartMidY = 0;
    let touchPanActive = false;
    let lastTapTime = 0;

    const clampTranslate = (nextTx, nextTy, nextScale) => {
      if (nextScale <= 1.001) return { x: 0, y: 0 };
      const bodyRect = body.getBoundingClientRect();
      const baseW = lbImg.offsetWidth || bodyRect.width;
      const baseH = lbImg.offsetHeight || bodyRect.height;
      const maxX = Math.max(0, (baseW * nextScale - bodyRect.width) / 2 + 48);
      const maxY = Math.max(0, (baseH * nextScale - bodyRect.height) / 2 + 48);
      return {
        x: Math.max(-maxX, Math.min(maxX, nextTx)),
        y: Math.max(-maxY, Math.min(maxY, nextTy))
      };
    };

    const applyTransform = () => {
      const clamped = clampTranslate(tx, ty, scale);
      tx = clamped.x;
      ty = clamped.y;
      lbImg.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
      body.classList.toggle("is-zoomed", scale > 1.01);
      body.classList.toggle("is-dragging", isDragging || touchPanActive);
      if (zoomResetBtn) {
        zoomResetBtn.textContent = `${Math.round(scale * 100)}%`;
      }
    };

    const resetZoom = () => {
      scale = 1;
      tx = 0;
      ty = 0;
      isDragging = false;
      touchPanActive = false;
      applyTransform();
    };

    const zoomAtPoint = (targetScale, clientX, clientY) => {
      const nextScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, targetScale));
      if (nextScale <= 1.001) {
        scale = 1;
        tx = 0;
        ty = 0;
        applyTransform();
        return;
      }
      const rect = body.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const fx = (clientX != null ? clientX : cx) - cx;
      const fy = (clientY != null ? clientY : cy) - cy;
      const ratio = nextScale / scale;
      tx = fx - (fx - tx) * ratio;
      ty = fy - (fy - ty) * ratio;
      scale = nextScale;
      applyTransform();
    };

    const getTouchDist = (t1, t2) => Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);

    document.addEventListener("click", (e) => {
      const img = e.target.closest("img[data-zoom-src]");
      if (!img) return;
      lbImg.src = img.dataset.zoomSrc;
      lbImg.alt = img.dataset.zoomAlt || "";
      $("img-lightbox-title").textContent = img.dataset.zoomAlt || "図表拡大表示";
      lb.classList.remove("hidden");
      resetZoom();
    });

    const closeLb = () => {
      lb.classList.add("hidden");
      resetZoom();
    };
    $("btn-close-lightbox").addEventListener("click", closeLb);
    $("btn-lb-zoom-in").addEventListener("click", () => zoomAtPoint(scale * 1.35));
    $("btn-lb-zoom-out").addEventListener("click", () => zoomAtPoint(scale / 1.35));
    zoomResetBtn.addEventListener("click", resetZoom);

    lb.addEventListener("click", (e) => {
      if (e.target === lb) closeLb();
    });

    // トラックパッドのピンチアウト（ctrlKey付きwheel）＆マウスホイール拡大縮小
    body.addEventListener("wheel", (e) => {
      e.preventDefault();
      const sensitivity = e.ctrlKey ? 0.012 : 0.0022;
      const factor = Math.exp(-e.deltaY * sensitivity);
      zoomAtPoint(scale * factor, e.clientX, e.clientY);
    }, { passive: false });

    // ダブルクリックで 2.2倍拡大 ⇄ 等倍切替
    body.addEventListener("dblclick", (e) => {
      e.preventDefault();
      if (scale > 1.05) {
        resetZoom();
      } else {
        zoomAtPoint(2.2, e.clientX, e.clientY);
      }
    });

    // マウスドラッグでパン移動（拡大時）
    body.addEventListener("mousedown", (e) => {
      if (e.button !== 0 || scale <= 1.01) return;
      e.preventDefault();
      isDragging = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragStartTx = tx;
      dragStartTy = ty;
      applyTransform();
    });
    window.addEventListener("mousemove", (e) => {
      if (!isDragging) return;
      tx = dragStartTx + (e.clientX - dragStartX);
      ty = dragStartTy + (e.clientY - dragStartY);
      applyTransform();
    });
    window.addEventListener("mouseup", () => {
      if (!isDragging) return;
      isDragging = false;
      applyTransform();
    });

    // タッチ操作：2本指ピンチアウト／ピンチイン、1本指パン、ダブルタップ拡大
    body.addEventListener("touchstart", (e) => {
      if (e.touches.length === 2) {
        e.preventDefault();
        touchPanActive = false;
        const [t1, t2] = e.touches;
        pinchStartDist = Math.max(10, getTouchDist(t1, t2));
        pinchStartScale = scale;
        pinchStartTx = tx;
        pinchStartTy = ty;
        pinchStartMidX = (t1.clientX + t2.clientX) / 2;
        pinchStartMidY = (t1.clientY + t2.clientY) / 2;
      } else if (e.touches.length === 1) {
        const now = Date.now();
        if (now - lastTapTime < 280) {
          e.preventDefault();
          lastTapTime = 0;
          if (scale > 1.05) {
            resetZoom();
          } else {
            zoomAtPoint(2.2, e.touches[0].clientX, e.touches[0].clientY);
          }
          return;
        }
        lastTapTime = now;
        if (scale > 1.01) {
          touchPanActive = true;
          dragStartX = e.touches[0].clientX;
          dragStartY = e.touches[0].clientY;
          dragStartTx = tx;
          dragStartTy = ty;
          applyTransform();
        }
      }
    }, { passive: false });

    body.addEventListener("touchmove", (e) => {
      if (e.touches.length === 2 && pinchStartDist > 0) {
        e.preventDefault();
        const [t1, t2] = e.touches;
        const curDist = getTouchDist(t1, t2);
        const curMidX = (t1.clientX + t2.clientX) / 2;
        const curMidY = (t1.clientY + t2.clientY) / 2;
        const nextScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, pinchStartScale * (curDist / pinchStartDist)));
        if (nextScale <= 1.001) {
          scale = 1;
          tx = 0;
          ty = 0;
        } else {
          const rect = body.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const startFx = pinchStartMidX - cx;
          const startFy = pinchStartMidY - cy;
          const curFx = curMidX - cx;
          const curFy = curMidY - cy;
          const ratio = nextScale / pinchStartScale;
          tx = curFx - (startFx - pinchStartTx) * ratio;
          ty = curFy - (startFy - pinchStartTy) * ratio;
          scale = nextScale;
        }
        applyTransform();
      } else if (e.touches.length === 1 && touchPanActive && scale > 1.01) {
        e.preventDefault();
        tx = dragStartTx + (e.touches[0].clientX - dragStartX);
        ty = dragStartTy + (e.touches[0].clientY - dragStartY);
        applyTransform();
      }
    }, { passive: false });

    body.addEventListener("touchend", (e) => {
      if (e.touches.length < 2) {
        pinchStartDist = 0;
      }
      if (e.touches.length === 1 && scale > 1.01) {
        touchPanActive = true;
        dragStartX = e.touches[0].clientX;
        dragStartY = e.touches[0].clientY;
        dragStartTx = tx;
        dragStartTy = ty;
      } else if (e.touches.length === 0) {
        touchPanActive = false;
      }
      applyTransform();
    });

    document.addEventListener("keydown", (e) => {
      if (lb.classList.contains("hidden")) return;
      if (e.key === "Escape") {
        closeLb();
      } else if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        zoomAtPoint(scale * 1.25);
      } else if (e.key === "-") {
        e.preventDefault();
        zoomAtPoint(scale / 1.25);
      } else if (e.key === "0") {
        e.preventDefault();
        resetZoom();
      }
    });
  }

  // ==========================================================================
  // モーダル群（操作ヘルプ / 履歴 / 解答データ管理）
  // ==========================================================================
  function openModal(html) {
    $("modal-content").innerHTML = html;
    $("modal-overlay").classList.remove("hidden");
  }
  function closeModal() {
    $("modal-overlay").classList.add("hidden");
  }
  $("modal-overlay").addEventListener("click", (e) => {
    if (e.target === $("modal-overlay")) closeModal();
  });

  function openHelpModal() {
    const isDesc = state.session && state.session.format === "descriptive";
    openModal(`
      <h3 class="modal-title">CBT操作ヘルプ・ショートカット</h3>
      <ul>
        ${isDesc ? `
          <li><strong>記述解答の入力：</strong>空欄補充の設問は (a)〜(m) の入力欄、論述・計算設問はテキストエリアに記入します。入力内容は自動保存されます。</li>
          <li><strong>文字数カウント：</strong>「100文字以内」「200字程度」などの指定がある設問ではリアルタイム文字数が表示されます。</li>
        ` : `
          <li><strong>選択肢の選択・解除：</strong>選択肢をクリックして解答します。1つ選択の問題では、同じ選択肢をもう一度クリックすると未解答に戻せます。</li>
          <li><strong>2つ選択の問題：</strong>「2つ選択」と表示されます。2つ選んで解答してください。</li>
          <li><strong>消去線（取り消し線）：</strong>選択肢を右クリック、または右端の「消去」ボタンで取り消し線を付けられます。</li>
        `}
        <li><strong>図表の拡大表示：</strong>問題内の画像（グラフ・表など）をクリックすると拡大表示できます。</li>
        <li><strong>後で見直す（⚑）／わからない（?）／間違えた（✕）：</strong>自信がない問題は「後で見直す」、復習したい問題は「わからない」、誤答をまとめて管理したい問題は「間違えた」にチェックすると、ホームの「間違い格納庫」や見直し画面から集中復習できます。</li>
        <li><strong>理解度マーク（3段階）：</strong>問題番号の下にある <code>△ 要復習</code> / <code>○ もう少し</code> / <code>◎ 理解済</code> で理解度を記録できます（同じボタンをもう一度押すと解除）。</li>
        <li><strong>回答の自動保存・続きから再開：</strong>選択や記述は1問ごとに自動保存され、次回同じ分野・年度を開くと未解答の問題から再開できます。一からやり直すときは下部バーやホームの「回答をリセット」をご利用ください。</li>
        <li><strong>解答へすぐジャンプ：</strong>右側の「解答状況一覧」の各問題を<strong>ダブルクリック</strong>すると、その問題の解答・解説カードへ直接移動できます（「← 試験画面へ戻る」ですぐ演習に戻れます）。</li>
        <li><strong>文字サイズ・配色変更：</strong>上部バーで文字サイズ（小〜特大）や配色（標準・ダーク・セピア）を切り替えられます。</li>
        <li><strong>キーボード操作：</strong>${isDesc ? "入力欄の外で <code>←</code>/<code>→</code> で前後移動、<code>f</code> で見直し、<code>u</code> で「わからない」、<code>w</code> で「間違えた」切替。" : "<code>a</code>〜<code>e</code>（または<code>1</code>〜<code>5</code>）で選択、<code>←</code>/<code>→</code>で前後移動、<code>f</code>で見直し、<code>u</code>で「わからない」、<code>w</code>で「間違えた」切替。"}</li>
      </ul>
      <div class="modal-actions">
        <button type="button" class="btn btn-primary" id="modal-help-close">閉じる</button>
      </div>
    `);
    $("modal-help-close").addEventListener("click", closeModal);
  }

  // ---------------- 回答リセットモーダル群 ----------------
  function openResetAnswersModal() {
    const isDesc = state.examFormat === "descriptive";
    const isMedbio = state.examFormat === "medbio";
    const unit = isDesc ? "題" : "問";
    const stats = getSolvedStats();

    const selectedQs = getSelectedCategoryQuestions();
    const selectedIds = selectedQs.map((q) => q.id);
    const selProg = calcIdsProgress(selectedIds, stats);

    const activeSubj = currentTree().find((s) => s.name === currentActiveSubject());
    const subjIds = activeSubj ? getSubjectQuestionIds(activeSubj, isDesc) : [];
    const subjProg = calcIdsProgress(subjIds, stats);

    const formatIds = isDesc
      ? ALL_DESCRIPTIVE.map((q) => q.id)
      : (isMedbio ? ALL_MEDBIO.map((q) => q.id) : ALL_QUESTIONS.map((q) => q.id));
    const formatProg = calcIdsProgress(formatIds, stats);
    const formatResetTitle = isDesc
      ? "記述問題の回答をすべてリセット"
      : (isMedbio ? "医学生物（選択）の回答をすべてリセット" : "物理工学（選択）の回答をすべてリセット");
    const formatResetSub = isDesc
      ? `記述式 全${ALL_DESCRIPTIVE.length}題の回答記録・進捗を初期化`
      : (isMedbio
        ? `医学生物系 選択式 全${ALL_MEDBIO.length}問の回答記録・進捗を初期化`
        : `物理工学系 選択式 全${ALL_QUESTIONS.length}問の回答記録・進捗を初期化`);
    const formatResetToast = isDesc ? "記述問題すべて" : (isMedbio ? "医学生物（選択）すべて" : "物理工学（選択）すべて");

    const allIds = [
      ...ALL_QUESTIONS.map((q) => q.id),
      ...ALL_MEDBIO.map((q) => q.id),
      ...ALL_DESCRIPTIVE.map((q) => q.id)
    ];
    const allProg = calcIdsProgress(allIds, stats);

    const hasRec = (p) => p.solved > 0 || p.flagged > 0 || p.unknown > 0;

    openModal(`
      <h3 class="modal-title">回答記録をリセットして一からやり直す</h3>
      <p class="muted" style="margin:0 0 8px;">
        リセットする範囲を選んでください。※ 登録済みの暫定正解・解説メモ・Obsidian設定は消えません。
      </p>
      <label class="opt-check" style="margin-bottom:10px;display:inline-flex;">
        <input type="checkbox" id="chk-reset-clear-marks">
        <span>「後で見直す」「わからない」マークも一緒に消去する（チェックを外すと回答のみリセット）</span>
      </label>
      <div class="reset-option-list">
        <button type="button" class="reset-option-btn" id="btn-reset-opt-selected" ${selectedIds.length > 0 && hasRec(selProg) ? "" : "disabled"}>
          <div>
            <div class="reset-option-title">選択中の分野（大項目）のみリセット</div>
            <div class="reset-option-sub">${selectedIds.length > 0 ? `現在チェック中の ${selectedIds.length}${unit}（演習済 ${selProg.solved}${unit}）` : "分野が選択されていません"}</div>
          </div>
          <span class="reset-option-count">${selProg.solved}/${selProg.total}${unit}</span>
        </button>

        <button type="button" class="reset-option-btn" id="btn-reset-opt-subject" ${activeSubj && hasRec(subjProg) ? "" : "disabled"}>
          <div>
            <div class="reset-option-title">選択中の科目のみリセット</div>
            <div class="reset-option-sub">${activeSubj ? `${escapeHtml(activeSubj.name)}（演習済 ${subjProg.solved}/${subjProg.total}${unit}）` : "科目なし"}</div>
          </div>
          <span class="reset-option-count">${subjProg.solved}/${subjProg.total}${unit}</span>
        </button>

        <button type="button" class="reset-option-btn" id="btn-reset-opt-format" ${hasRec(formatProg) ? "" : "disabled"}>
          <div>
            <div class="reset-option-title">${formatResetTitle}</div>
            <div class="reset-option-sub">${formatResetSub}</div>
          </div>
          <span class="reset-option-count">${formatProg.solved}/${formatProg.total}${unit}</span>
        </button>

        <button type="button" class="reset-option-btn" id="btn-reset-opt-all" ${hasRec(allProg) ? "" : "disabled"}>
          <div>
            <div class="reset-option-title">すべての回答記録をリセット（物理工学＋医学生物＋記述）</div>
            <div class="reset-option-sub">全問題の回答記録・中断データ・進捗を初期化</div>
          </div>
          <span class="reset-option-count">${allProg.solved}/${allProg.total}件</span>
        </button>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-secondary" id="modal-reset-close">キャンセル</button>
      </div>
    `);

    const execReset = (ids, label) => {
      const clearMarks = !!$("chk-reset-clear-marks").checked;
      resetQuestionRecords(ids, { clearMarks });
      closeModal();
      renderHome();
      checkResumeBanner();
      showToast(`${label}の回答をリセットしました${clearMarks ? "（マークも消去）" : "（マークは保持）"}`);
    };

    $("modal-reset-close").addEventListener("click", closeModal);
    $("btn-reset-opt-selected").addEventListener("click", () => execReset(selectedIds, `選択中の分野（${selectedIds.length}${unit}）`));
    $("btn-reset-opt-subject").addEventListener("click", () => execReset(subjIds, activeSubj ? activeSubj.name : "選択中の科目"));
    $("btn-reset-opt-format").addEventListener("click", () => execReset(formatIds, formatResetToast));
    $("btn-reset-opt-all").addEventListener("click", () => execReset(allIds, "すべて"));
  }

  function openConfirmResetIdsModal(ids, scopeLabel) {
    openModal(`
      <h3 class="modal-title">回答記録のリセット確認</h3>
      <p><strong>${escapeHtml(scopeLabel)}</strong> の回答記録をリセットして、一からやり直せる状態にしますか？</p>
      <label class="opt-check" style="margin:8px 0 4px;display:inline-flex;">
        <input type="checkbox" id="chk-reset-ids-marks">
        <span>「後で見直す」「わからない」マークも一緒に消去する</span>
      </label>
      <p class="muted" style="font-size:0.82rem;margin-top:6px;">※ 登録済みの暫定正解・解説メモは消えません。</p>
      <div class="modal-actions">
        <button type="button" class="btn btn-secondary" id="modal-reset-ids-cancel">キャンセル</button>
        <button type="button" class="btn btn-danger" id="modal-reset-ids-ok">リセットする</button>
      </div>
    `);
    $("modal-reset-ids-cancel").addEventListener("click", closeModal);
    $("modal-reset-ids-ok").addEventListener("click", () => {
      const clearMarks = !!$("chk-reset-ids-marks").checked;
      resetQuestionRecords(ids, { clearMarks });
      closeModal();
      renderHome();
      checkResumeBanner();
      showToast(`${scopeLabel}の回答をリセットしました`);
    });
  }

  function openResetSessionModal() {
    const s = state.session;
    if (!s) return;
    const isDesc = s.format === "descriptive";
    const unit = isDesc ? "題" : "問";
    openModal(`
      <h3 class="modal-title">この演習の回答をリセットしますか？</h3>
      <p>現在の演習（<strong>${escapeHtml(s.title)}</strong>・全${s.questions.length}${unit}）の回答記録をすべてクリアし、最初の問題（${isDesc ? "第1題" : "問1"}）からやり直します。</p>
      <label class="opt-check" style="margin:8px 0 4px;display:inline-flex;">
        <input type="checkbox" id="chk-reset-sess-marks">
        <span>「後で見直す」「わからない」マークも一緒に消去する</span>
      </label>
      <div class="modal-actions">
        <button type="button" class="btn btn-secondary" id="modal-reset-sess-cancel">キャンセル</button>
        <button type="button" class="btn btn-danger" id="modal-reset-sess-ok">回答をリセットして最初からやり直す</button>
      </div>
    `);
    $("modal-reset-sess-cancel").addEventListener("click", closeModal);
    $("modal-reset-sess-ok").addEventListener("click", () => {
      const clearMarks = !!$("chk-reset-sess-marks").checked;
      resetQuestionRecords(s.questionIds, { clearMarks });
      s.answers = {};
      s.eliminated = {};
      if (clearMarks) {
        s.flags = {};
        s.unknowns = {};
      }
      s.currentIndex = 0;
      s.elapsedSeconds = 0;
      saveResume();
      closeModal();
      renderCurrentQuestion();
      renderNavGrid();
      updateProgressHeader();
      updateTimerDisplay();
      showToast(`回答をリセットし、${isDesc ? "第1題" : "問1"}から再開しました`);
    });
  }

  function buildStatsSubjectRowsHtml(tree, isDesc, stats) {
    const unit = isDesc ? "題" : "問";
    return tree.map((subj) => {
      const subjProg = calcIdsProgress(getSubjectQuestionIds(subj, isDesc), stats);
      const pctCls = getProgPctClass(subjProg.pct);
      const majorsHtml = subj.majors.map((m) => {
        const ids = isDesc ? m.problems.map((p) => p.id) : m.questions.map((q) => q.id);
        const mProg = calcIdsProgress(ids, stats);
        const mPctCls = getProgPctClass(mProg.pct);
        return `
          <div class="stats-major-row">
            <div class="stats-major-row-head">
              <span class="stats-major-row-name">${escapeHtml(m.name)}</span>
              <span>
                ${mProg.flagged > 0 ? `<span class="prog-flag-pill">⚑ ${mProg.flagged}</span> ` : ""}
                ${mProg.unknown > 0 ? `<span class="prog-unknown-pill">? ${mProg.unknown}</span> ` : ""}
                ${mProg.solved}/${mProg.total}${unit}
                <strong class="prog-pct ${mPctCls}">${mProg.pct}%</strong>
              </span>
            </div>
            ${buildProgTrackHtml(mProg.pct, "prog-sm", `${m.name}の進捗`)}
          </div>
        `;
      }).join("");

      return `
        <details class="stats-subj-details">
          <summary class="stats-subj-summary">
            <div class="stats-subj-row-head">
              <span class="stats-subj-name">
                <span class="stats-subj-caret">▶</span>
                <span>${escapeHtml(subj.name)}</span>
              </span>
              <span class="stats-subj-right">
                ${subjProg.flagged > 0 ? `<span class="prog-flag-pill">⚑ ${subjProg.flagged}</span>` : ""}
                ${subjProg.unknown > 0 ? `<span class="prog-unknown-pill">? ${subjProg.unknown}</span>` : ""}
                <span>${subjProg.solved}/${subjProg.total}${unit}</span>
                <strong class="prog-pct ${pctCls}">${subjProg.pct}%</strong>
              </span>
            </div>
            ${buildProgTrackHtml(subjProg.pct, "prog-md", `${subj.name}の進捗`)}
          </summary>
          <div class="stats-major-sublist">${majorsHtml}</div>
        </details>
      `;
    }).join("");
  }

  function openHistoryModal() {
    const history = loadJSON(STORAGE_KEYS.HISTORY, []);
    const stats = getSolvedStats();
    const choiceProg = calcIdsProgress(ALL_QUESTIONS.map((q) => q.id), stats);
    const medbioProg = calcIdsProgress(ALL_MEDBIO.map((q) => q.id), stats);
    const descProg = calcIdsProgress(ALL_DESCRIPTIVE.map((q) => q.id), stats);
    const fullDescTree = buildDescriptiveTaxonomyTree(false, new Set([2019, 2020, 2021, 2022, 2023, 2024]));
    const defaultTab = state.examFormat === "descriptive"
      ? "descriptive"
      : (state.examFormat === "medbio" ? "medbio" : "choice");

    const listHtml = history.length === 0
      ? `<p class="muted">まだ完了した演習履歴はありません。</p>`
      : `<div class="table-scroll"><table class="summary-table">
          <thead><tr><th>日時</th><th>演習内容</th><th>解答数</th><th>見直し</th><th>所要時間</th><th></th></tr></thead>
          <tbody>
            ${history.map((h, i) => `
              <tr>
                <td>${new Date(h.finishedAt).toLocaleString("ja-JP", { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" })}</td>
                <td>${escapeHtml(h.title)}</td>
                <td>${h.answered}/${h.total}</td>
                <td>${h.flagged}</td>
                <td>${formatTime(h.elapsedSeconds || 0)}</td>
                <td><button type="button" class="btn btn-secondary btn-sm btn-view-hist" data-hidx="${i}">見直す</button></td>
              </tr>
            `).join("")}
          </tbody>
        </table></div>`;

    openModal(`
      <h3 class="modal-title">演習履歴・進捗統計</h3>
      <div class="stats-overview-grid">
        <div class="stats-overview-card">
          <div class="stats-overview-head">
            <span>物理工学・選択（9科目）</span>
            <span class="prog-pct ${getProgPctClass(choiceProg.pct)}">${choiceProg.pct}%</span>
          </div>
          ${buildProgTrackHtml(choiceProg.pct, "prog-md", "物理工学・選択問題全体の進捗")}
          <div class="stats-overview-sub">
            <span>演習済 <strong>${choiceProg.solved}</strong> / ${choiceProg.total} 問</span>
            ${choiceProg.flagged > 0 ? `<span class="prog-flag-pill">⚑ ${choiceProg.flagged}</span>` : `<span>未演習 ${choiceProg.remaining}問</span>`}
          </div>
        </div>
        <div class="stats-overview-card">
          <div class="stats-overview-head">
            <span>医学生物・選択（7科目）</span>
            <span class="prog-pct ${getProgPctClass(medbioProg.pct)}">${medbioProg.pct}%</span>
          </div>
          ${buildProgTrackHtml(medbioProg.pct, "prog-md", "医学生物・選択問題全体の進捗")}
          <div class="stats-overview-sub">
            <span>演習済 <strong>${medbioProg.solved}</strong> / ${medbioProg.total} 問</span>
            ${medbioProg.flagged > 0 ? `<span class="prog-flag-pill">⚑ ${medbioProg.flagged}</span>` : `<span>未演習 ${medbioProg.remaining}問</span>`}
          </div>
        </div>
        <div class="stats-overview-card">
          <div class="stats-overview-head">
            <span>記述問題（全5科目）</span>
            <span class="prog-pct ${getProgPctClass(descProg.pct)}">${descProg.pct}%</span>
          </div>
          ${buildProgTrackHtml(descProg.pct, "prog-md", "記述問題全体の進捗")}
          <div class="stats-overview-sub">
            <span>演習済 <strong>${descProg.solved}</strong> / ${descProg.total} 題</span>
            ${descProg.flagged > 0 ? `<span class="prog-flag-pill">⚑ ${descProg.flagged}</span>` : `<span>未演習 ${descProg.remaining}題</span>`}
          </div>
        </div>
      </div>

      <div class="stats-section-heading">科目別・分野別の進捗（科目をクリックで分野別バーを展開）</div>
      <div class="stats-tabs">
        <button type="button" class="stats-tab-btn ${defaultTab === "choice" ? "active" : ""}" data-stats-tab="choice">物理工学・選択（Ⅰ〜Ⅸ）</button>
        <button type="button" class="stats-tab-btn ${defaultTab === "medbio" ? "active" : ""}" data-stats-tab="medbio">医学生物・選択（7科目）</button>
        <button type="button" class="stats-tab-btn ${defaultTab === "descriptive" ? "active" : ""}" data-stats-tab="descriptive">記述問題（5科目）</button>
      </div>
      <div id="stats-subj-choice" class="stats-subj-list ${defaultTab === "choice" ? "" : "hidden"}">
        ${buildStatsSubjectRowsHtml(TAXONOMY_TREE, false, stats)}
      </div>
      <div id="stats-subj-medbio" class="stats-subj-list ${defaultTab === "medbio" ? "" : "hidden"}">
        ${buildStatsSubjectRowsHtml(MEDBIO_TAXONOMY_TREE, false, stats)}
      </div>
      <div id="stats-subj-desc" class="stats-subj-list ${defaultTab === "descriptive" ? "" : "hidden"}">
        ${buildStatsSubjectRowsHtml(fullDescTree, true, stats)}
      </div>

      <div class="stats-section-heading">最近の演習履歴</div>
      ${listHtml}
      <div class="modal-actions">
        ${history.length > 0 ? `<button type="button" class="btn btn-ghost btn-sm" id="btn-clear-history">履歴をすべて消去</button>` : ""}
        <button type="button" class="btn btn-primary" id="modal-hist-close">閉じる</button>
      </div>
    `);

    document.querySelectorAll(".stats-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tab = btn.dataset.statsTab;
        document.querySelectorAll(".stats-tab-btn").forEach((b) => b.classList.toggle("active", b.dataset.statsTab === tab));
        $("stats-subj-choice").classList.toggle("hidden", tab !== "choice");
        $("stats-subj-medbio").classList.toggle("hidden", tab !== "medbio");
        $("stats-subj-desc").classList.toggle("hidden", tab !== "descriptive");
      });
    });

    $("modal-hist-close").addEventListener("click", closeModal);
    document.querySelectorAll(".btn-view-hist").forEach((btn) => {
      btn.addEventListener("click", () => {
        const h = history[parseInt(btn.dataset.hidx, 10)];
        if (!h) return;
        const qs = h.questionIds.map((id) => QUESTION_BY_ID[id]).filter(Boolean);
        state.session = {
          ...h,
          format: h.format || (qs[0] && qs[0].type === "descriptive" ? "descriptive" : (qs[0] && qs[0].domain === "medbio" ? "medbio" : "choice")),
          selectedMajorKeys: h.selectedMajorKeys || [],
          unknowns: h.unknowns || {},
          questions: qs,
          eliminated: {},
          timerMode: "countup",
          limitSeconds: 0,
          hideSource: false
        };
        state.reviewReturnToCbt = false;
        state.reviewFilter = "all";
        closeModal();
        renderReviewScreen();
        showScreen("review");
      });
    });
    const clearBtn = $("btn-clear-history");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        localStorage.removeItem(STORAGE_KEYS.HISTORY);
        localStorage.removeItem(STORAGE_KEYS.SOLVED_STATS);
        localStorage.removeItem(STORAGE_KEYS.SAVED_RESPONSES);
        localStorage.removeItem(STORAGE_KEYS.RESUME);
        closeModal();
        renderHome();
        checkResumeBanner();
      });
    }
  }

  function openAnswerManagerModal() {
    const merged = getMergedAnswers();
    const choiceCount = ALL_QUESTIONS.filter((q) => merged[q.id] && merged[q.id].correct && merged[q.id].correct.length > 0).length;
    const medbioCount = ALL_MEDBIO.filter((q) => merged[q.id] && merged[q.id].correct && merged[q.id].correct.length > 0).length;
    const descCount = ALL_DESCRIPTIVE.filter((q) => merged[q.id] && (merged[q.id].explanation || "").trim().length > 0).length;
    const notionCount = Object.keys(merged).filter((k) => getNotionLinksForAnswer(merged[k]).length > 0).length;
    const obsidianCount = Object.keys(merged).filter((k) => getObsidianLinksForAnswer(merged[k]).length > 0).length;

    openModal(`
      <h3 class="modal-title">解答・解説・リンクデータの管理</h3>
      <p>
        物理工学（選択）の解答登録済：<strong>${choiceCount} / ${ALL_QUESTIONS.length} 問</strong><br>
        医学生物（選択）の解答登録済：<strong>${medbioCount} / ${ALL_MEDBIO.length} 問</strong><br>
        記述問題の解説メモ登録済：<strong>${descCount} / ${ALL_DESCRIPTIVE.length} 題</strong><br>
        Notionリンク登録済：<strong>${notionCount} 問</strong><br>
        Obsidianリンク登録済：<strong>${obsidianCount} 問</strong>
      </p>
      <p class="muted">
        今後、解答・解説・Notionリンク・Obsidianリンクをまとめて追加・移行する場合は、JSONファイルをここから読み込むか、フォルダ内の <code>data/answers.js</code> に追記してください。アプリ上で登録した内容も <code>answers.js</code> / JSON として書き出せます。
      </p>
      <div class="code-snippet">{
  "2019-01": {
    "correct": ["b"],
    "explanation": "解説テキスト...",
    "notionLinks": [{ "title": "ノート名", "url": "https://www.notion.so/..." }],
    "obsidianLinks": [{ "title": "選択_2019年度_問01", "url": "obsidian://open?file=..." }]
  },
  "mb-2021-02": { "correct": ["c"], "explanation": "医学生物系の解説メモ..." },
  "desc-2022-diag-A": { "correct": [], "explanation": "記述式の模範解答メモ...", "notionLinks": [], "obsidianLinks": [] }
}</div>
      <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap;">
        <label class="btn btn-secondary btn-sm">
          JSONファイルを読み込む
          <input type="file" id="input-import-ans" accept=".json" style="display:none;">
        </label>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-export-ans-js">data/answers.js 形式で書き出す</button>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-export-ans-json">JSON形式で書き出す</button>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-primary" id="modal-ans-close">閉じる</button>
      </div>
    `);
    $("modal-ans-close").addEventListener("click", closeModal);
    $("input-import-ans").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          const cur = loadJSON(STORAGE_KEYS.USER_ANSWERS, {});
          saveJSON(STORAGE_KEYS.USER_ANSWERS, { ...cur, ...parsed });
          showToast("解答・リンクデータを読み込みました。");
          closeModal();
        } catch {
          showToast("JSONの読み込みに失敗しました。形式を確認してください。");
        }
      };
      reader.readAsText(file, "UTF-8");
    });
    const buildExportObj = () => {
      const clean = {};
      Object.keys(merged).sort().forEach((k) => {
        const entry = {
          correct: merged[k].correct || [],
          explanation: merged[k].explanation || ""
        };
        const nLinks = getNotionLinksForAnswer(merged[k]);
        if (nLinks.length > 0) entry.notionLinks = nLinks;
        const oLinks = getObsidianLinksForAnswer(merged[k]);
        if (oLinks.length > 0) entry.obsidianLinks = oLinks;
        clean[k] = entry;
      });
      return clean;
    };
    $("btn-export-ans-js").addEventListener("click", () => {
      const clean = buildExportObj();
      const content = `// 医学物理士認定試験 解答・解説・Notion/Obsidianリンクデータ\nwindow.EXAM_ANSWERS = ${JSON.stringify(clean, null, 2)};\n`;
      downloadFile(content, "answers.js", "application/javascript;charset=utf-8");
    });
    $("btn-export-ans-json").addEventListener("click", () => {
      const clean = buildExportObj();
      downloadFile(JSON.stringify(clean, null, 2), "answers.json", "application/json;charset=utf-8");
    });
  }

  // ---------------- キーボードショートカット ----------------
  function bindKeyboardShortcuts() {
    document.addEventListener("keydown", (e) => {
      if (state.currentScreen !== "cbt" || !state.session) return;
      if (!$("modal-overlay").classList.contains("hidden")) return;
      if (!$("img-lightbox").classList.contains("hidden")) return;
      const tag = (e.target.tagName || "").toLowerCase();
      if (tag === "textarea" || tag === "input") return;

      const q = state.session.questions[state.session.currentIndex];
      const low = e.key.toLowerCase();

      if (q.type !== "descriptive") {
        const keyMap = { "1": "a", "2": "b", "3": "c", "4": "d", "5": "e", a: "a", b: "b", c: "c", d: "d", e: "e" };
        if (keyMap[low]) {
          toggleChoice(q, keyMap[low]);
          return;
        }
      }

      if (e.key === "ArrowRight") {
        $("btn-next-q").click();
      } else if (e.key === "ArrowLeft") {
        $("btn-prev-q").click();
      } else if (low === "f") {
        $("cbt-flag-checkbox").click();
      } else if (low === "u") {
        $("cbt-unknown-checkbox").click();
      } else if (low === "w") {
        $("cbt-wrong-checkbox").click();
      }
    });
  }

  // ---------------- ユーティリティ ----------------
  function formatTime(sec) {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return [h, m, s].map((v) => String(v).padStart(2, "0")).join(":");
  }

  function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function arraysEqual(a, b) {
    return a.length === b.length && a.every((v, i) => v === b[i]);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function downloadFile(content, filename, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  let toastTimer = null;
  function showToast(msg) {
    let el = document.getElementById("cbt-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "cbt-toast";
      el.style.cssText = "position:fixed;bottom:76px;left:50%;transform:translateX(-50%);background:#0f172a;color:#fff;padding:10px 18px;border-radius:8px;font-size:0.88rem;box-shadow:0 4px 14px rgba(0,0,0,0.28);z-index:200;max-width:90vw;text-align:center;";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.style.display = "block";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.style.display = "none"; }, 2800);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
