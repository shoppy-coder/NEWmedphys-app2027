// ============================================================================
// PC ⇄ iPhone 進捗同期エンジン（JSONバックアップ ＆ GitHub Secret Gist 同期）
// - 全学習記録（進捗統計・回答記録・演習履歴・解説メモ・Obsidian設定）を対象
// - 端末ごとの最新タイムスタンプを用いたスマートマージ（物理をPC・医学生物をiPhoneで解いても統合）
// - GitHub Secret Gist（非公開）自動検出・双方向同期・自動同期オプション対応
// ============================================================================
window.PROGRESS_SYNC = (function () {
  "use strict";

  const CFG_KEY = "medphys_cbt_sync_cfg_v1";
  const GIST_FILENAME = "medphys-cbt-sync.json";
  const GIST_DESCRIPTION = "医学物理士CBT過去問演習 進捗同期データ（自動管理・非公開）";

  const DATA_KEYS = {
    solvedStats: "medphys_cbt_solved_stats_v1",
    savedResponses: "medphys_cbt_saved_responses_v1",
    history: "medphys_cbt_history_v1",
    userAnswers: "medphys_cbt_user_answers_v1",
    resume: "medphys_cbt_resume_v1",
    prefs: "medphys_cbt_prefs_v1",
    obsidianCfg: "medphys_cbt_obsidian_cfg_v1",
    obsidianExcluded: "medphys_cbt_obsidian_excluded_concepts_v1"
  };

  const DEFAULT_CFG = {
    token: "",
    gistId: "",
    autoSync: false,
    lastSyncAt: "",
    lastSyncStatus: ""
  };

  let autoSyncTimer = null;
  let syncInFlight = false;

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      if (val === null || val === undefined) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(val));
    } catch {}
  }

  function getConfig() {
    return { ...DEFAULT_CFG, ...loadJSON(CFG_KEY, {}) };
  }

  function saveConfig(patch) {
    const next = { ...getConfig(), ...patch };
    next.token = String(next.token || "").trim();
    next.gistId = String(next.gistId || "").trim();
    next.autoSync = !!next.autoSync;
    saveJSON(CFG_KEY, next);
    return next;
  }

  function exportPayload() {
    return {
      schema: "medphys-cbt-backup-v1",
      exportedAt: new Date().toISOString(),
      data: {
        solvedStats: loadJSON(DATA_KEYS.solvedStats, {}),
        savedResponses: loadJSON(DATA_KEYS.savedResponses, {}),
        history: loadJSON(DATA_KEYS.history, []),
        userAnswers: loadJSON(DATA_KEYS.userAnswers, {}),
        resume: loadJSON(DATA_KEYS.resume, null),
        prefs: loadJSON(DATA_KEYS.prefs, null),
        obsidianCfg: loadJSON(DATA_KEYS.obsidianCfg, null),
        obsidianExcluded: loadJSON(DATA_KEYS.obsidianExcluded, {})
      }
    };
  }

  function getPayloadSummary(payload) {
    const d = (payload && payload.data) || {};
    const stats = d.solvedStats || {};
    const solvedCount = Object.keys(stats).filter((k) => stats[k] && stats[k].attempts > 0).length;
    const unknownCount = Object.keys(stats).filter((k) => stats[k] && stats[k].lastUnknown).length;
    const flaggedCount = Object.keys(stats).filter((k) => stats[k] && stats[k].lastFlagged).length;
    const wrongCount = Object.keys(stats).filter((k) => stats[k] && stats[k].wrong).length;
    const historyCount = Array.isArray(d.history) ? d.history.length : 0;
    const notesCount = Object.keys(d.userAnswers || {}).length;
    return { solvedCount, unknownCount, flaggedCount, wrongCount, historyCount, notesCount };
  }

  function parseTime(iso) {
    if (!iso) return 0;
    const t = Date.parse(iso);
    return Number.isFinite(t) ? t : 0;
  }

  function mergeLinkArrays(a, b) {
    const out = [];
    const seen = new Set();
    [...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])].forEach((item) => {
      if (!item || !item.url) return;
      const key = String(item.url).trim();
      if (!seen.has(key)) {
        seen.add(key);
        out.push({ title: item.title || "", url: key });
      }
    });
    return out;
  }

  function mergePayloads(localPayload, remotePayload) {
    const loc = (localPayload && localPayload.data) || {};
    const rem = (remotePayload && remotePayload.data) || {};

    // 1. savedResponses: 問題IDごとに updatedAt が新しい方を採用
    const locResp = loc.savedResponses || {};
    const remResp = rem.savedResponses || {};
    const mergedResp = {};
    const allRespIds = new Set([...Object.keys(locResp), ...Object.keys(remResp)]);
    allRespIds.forEach((id) => {
      const a = locResp[id];
      const b = remResp[id];
      if (a && !b) mergedResp[id] = a;
      else if (!a && b) mergedResp[id] = b;
      else if (a && b) {
        mergedResp[id] = parseTime(b.updatedAt) > parseTime(a.updatedAt) ? b : a;
      }
    });

    // 2. solvedStats: attempts は最大値、フラグは最新 savedResponses に同期
    const locStats = loc.solvedStats || {};
    const remStats = rem.solvedStats || {};
    const mergedStats = {};
    const allStatIds = new Set([...Object.keys(locStats), ...Object.keys(remStats)]);
    allStatIds.forEach((id) => {
      const a = locStats[id];
      const b = remStats[id];
      if (a && !b) {
        mergedStats[id] = { ...a };
      } else if (!a && b) {
        mergedStats[id] = { ...b };
      } else if (a && b) {
        const ra = locResp[id];
        const rb = remResp[id];
        const remoteNewer = parseTime(rb && rb.updatedAt) > parseTime(ra && ra.updatedAt);
        const latest = remoteNewer ? b : a;
        const tWrongA = Math.max(parseTime(a.wrongAt), parseTime(ra && ra.updatedAt));
        const tWrongB = Math.max(parseTime(b.wrongAt), parseTime(rb && rb.updatedAt));
        const wrongSrc = tWrongB > tWrongA ? b : a;
        const tUndA = Math.max(parseTime(a.understandingAt), parseTime(ra && ra.updatedAt));
        const tUndB = Math.max(parseTime(b.understandingAt), parseTime(rb && rb.updatedAt));
        const undSrc = tUndB > tUndA ? b : a;
        mergedStats[id] = {
          attempts: Math.max(a.attempts || 0, b.attempts || 0),
          lastFlagged: !!latest.lastFlagged,
          lastUnknown: !!latest.lastUnknown,
          wrong: !!wrongSrc.wrong,
          wrongAt: wrongSrc.wrongAt || "",
          understanding: undSrc.understanding || 0,
          understandingAt: undSrc.understandingAt || ""
        };
      }
    });

    // 3. history: セッションID重複排除し finishedAt 降順で最大50件
    const histMap = new Map();
    [...(Array.isArray(rem.history) ? rem.history : []), ...(Array.isArray(loc.history) ? loc.history : [])].forEach((h) => {
      if (!h) return;
      const key = h.id || `${h.finishedAt}_${h.title}`;
      histMap.set(key, h);
    });
    const mergedHistory = Array.from(histMap.values())
      .sort((a, b) => parseTime(b.finishedAt) - parseTime(a.finishedAt))
      .slice(0, 50);

    // 4. userAnswers: 問題ごとに正解・メモ・リンクを統合
    const locAns = loc.userAnswers || {};
    const remAns = rem.userAnswers || {};
    const mergedAns = {};
    const allAnsIds = new Set([...Object.keys(locAns), ...Object.keys(remAns)]);
    allAnsIds.forEach((id) => {
      const a = locAns[id];
      const b = remAns[id];
      if (a && !b) mergedAns[id] = a;
      else if (!a && b) mergedAns[id] = b;
      else if (a && b) {
        const corrA = Array.isArray(a.correct) ? a.correct : [];
        const corrB = Array.isArray(b.correct) ? b.correct : [];
        const expA = String(a.explanation || "").trim();
        const expB = String(b.explanation || "").trim();
        mergedAns[id] = {
          correct: corrA.length > 0 ? corrA : corrB,
          explanation: expA.length >= expB.length ? expA : expB,
          notionLinks: mergeLinkArrays(a.notionLinks, b.notionLinks),
          obsidianLinks: mergeLinkArrays(a.obsidianLinks, b.obsidianLinks)
        };
      }
    });

    // 5. obsidianExcluded: 単語リストを統合
    const locEx = loc.obsidianExcluded || {};
    const remEx = rem.obsidianExcluded || {};
    const mergedEx = {};
    new Set([...Object.keys(locEx), ...Object.keys(remEx)]).forEach((id) => {
      const set = new Set([
        ...(Array.isArray(locEx[id]) ? locEx[id] : []),
        ...(Array.isArray(remEx[id]) ? remEx[id] : [])
      ]);
      if (set.size > 0) mergedEx[id] = Array.from(set);
    });

    // 6. resume: より新しい開始日時を採用
    let mergedResume = loc.resume || rem.resume || null;
    if (loc.resume && rem.resume) {
      mergedResume = parseTime(rem.resume.startedAt) > parseTime(loc.resume.startedAt)
        ? rem.resume
        : loc.resume;
    }

    // 7. obsidianCfg: ローカルの入力値を優先しつつ空欄をリモートで補完
    let mergedObsCfg = loc.obsidianCfg || rem.obsidianCfg || null;
    if (loc.obsidianCfg && rem.obsidianCfg) {
      mergedObsCfg = {
        ...rem.obsidianCfg,
        ...loc.obsidianCfg,
        vaultName: loc.obsidianCfg.vaultName || rem.obsidianCfg.vaultName || ""
      };
    }

    return {
      schema: "medphys-cbt-backup-v1",
      exportedAt: new Date().toISOString(),
      data: {
        solvedStats: mergedStats,
        savedResponses: mergedResp,
        history: mergedHistory,
        userAnswers: mergedAns,
        resume: mergedResume,
        prefs: loc.prefs || rem.prefs || null,
        obsidianCfg: mergedObsCfg,
        obsidianExcluded: mergedEx
      }
    };
  }

  function validatePayload(obj) {
    if (!obj || typeof obj !== "object") return false;
    if (obj.schema === "medphys-cbt-backup-v1" && obj.data && typeof obj.data === "object") return true;
    return false;
  }

  function applyPayload(incomingPayload, options) {
    if (!validatePayload(incomingPayload)) {
      throw new Error("バックアップデータの形式が正しくありません。");
    }
    const mode = (options && options.mode) || "merge";
    const finalPayload = mode === "overwrite"
      ? incomingPayload
      : mergePayloads(exportPayload(), incomingPayload);
    const d = finalPayload.data || {};

    saveJSON(DATA_KEYS.solvedStats, d.solvedStats || {});
    saveJSON(DATA_KEYS.savedResponses, d.savedResponses || {});
    saveJSON(DATA_KEYS.history, Array.isArray(d.history) ? d.history : []);
    saveJSON(DATA_KEYS.userAnswers, d.userAnswers || {});
    saveJSON(DATA_KEYS.resume, d.resume || null);
    if (d.prefs && mode === "overwrite") saveJSON(DATA_KEYS.prefs, d.prefs);
    if (d.obsidianCfg) saveJSON(DATA_KEYS.obsidianCfg, d.obsidianCfg);
    saveJSON(DATA_KEYS.obsidianExcluded, d.obsidianExcluded || {});
    return finalPayload;
  }

  // ==========================================================================
  // GitHub Secret Gist API 通信
  // ==========================================================================
  function ghHeaders(token) {
    return {
      "Authorization": `Bearer ${token}`,
      "Accept": "application/vnd.github+json",
      "Content-Type": "application/json"
    };
  }

  function explainHttpError(status) {
    if (status === 401) return "GitHubトークンが無効または期限切れです。トークンを再確認してください。";
    if (status === 403) return "権限が不足しています。トークン作成時に「gist」権限を付与してください。";
    if (status === 404) return "指定されたGistが見つかりません（Gist IDを空欄にすると自動検出・再作成します）。";
    return `GitHub APIエラー（HTTP ${status}）が発生しました。`;
  }

  async function findExistingSyncGist(token) {
    const res = await fetch("https://api.github.com/gists?per_page=100", {
      headers: ghHeaders(token),
      cache: "no-store"
    });
    if (!res.ok) throw new Error(explainHttpError(res.status));
    const list = await res.json();
    if (!Array.isArray(list)) return null;
    const hit = list.find((g) => g && g.files && g.files[GIST_FILENAME]);
    return hit ? hit.id : null;
  }

  async function readGistPayload(token, gistId) {
    const res = await fetch(`https://api.github.com/gists/${encodeURIComponent(gistId)}`, {
      headers: ghHeaders(token),
      cache: "no-store"
    });
    if (!res.ok) throw new Error(explainHttpError(res.status));
    const gist = await res.json();
    const file = gist && gist.files && gist.files[GIST_FILENAME];
    if (!file) return null;
    let content = file.content || "";
    if (file.truncated && file.raw_url) {
      const rawRes = await fetch(file.raw_url, { cache: "no-store" });
      if (rawRes.ok) content = await rawRes.text();
    }
    if (!content.trim()) return null;
    return JSON.parse(content);
  }

  async function createSyncGist(token, payload) {
    const res = await fetch("https://api.github.com/gists", {
      method: "POST",
      headers: ghHeaders(token),
      body: JSON.stringify({
        description: GIST_DESCRIPTION,
        public: false,
        files: {
          [GIST_FILENAME]: { content: JSON.stringify(payload, null, 2) }
        }
      })
    });
    if (!res.ok) throw new Error(explainHttpError(res.status));
    const created = await res.json();
    return created.id;
  }

  async function updateSyncGist(token, gistId, payload) {
    const res = await fetch(`https://api.github.com/gists/${encodeURIComponent(gistId)}`, {
      method: "PATCH",
      headers: ghHeaders(token),
      body: JSON.stringify({
        description: GIST_DESCRIPTION,
        files: {
          [GIST_FILENAME]: { content: JSON.stringify(payload, null, 2) }
        }
      })
    });
    if (!res.ok) throw new Error(explainHttpError(res.status));
    return gistId;
  }

  // direction: "merge" (双方向マージ) | "push" (この端末で上書き送信) | "pull" (クラウドで上書き復元)
  async function syncWithGist(direction) {
    if (syncInFlight) return { skipped: true };
    const cfg = getConfig();
    if (!cfg.token) {
      throw new Error("GitHub Personal Access Token を入力してください。");
    }
    syncInFlight = true;
    try {
      let gistId = cfg.gistId;
      if (!gistId) {
        gistId = await findExistingSyncGist(cfg.token);
      }

      const mode = direction || "merge";
      let resultPayload = null;

      if (!gistId) {
        if (mode === "pull") {
          throw new Error("クラウド（GitHub Gist）に同期データがまだありません。先にPC側で同期を実行してください。");
        }
        resultPayload = exportPayload();
        gistId = await createSyncGist(cfg.token, resultPayload);
      } else if (mode === "push") {
        resultPayload = exportPayload();
        await updateSyncGist(cfg.token, gistId, resultPayload);
      } else if (mode === "pull") {
        const remote = await readGistPayload(cfg.token, gistId);
        if (!remote || !validatePayload(remote)) {
          throw new Error("クラウド上の同期データが空または形式不正です。");
        }
        resultPayload = applyPayload(remote, { mode: "overwrite" });
      } else {
        // merge: クラウドを取得してローカルと統合し、ローカル＆クラウド両方を最新化
        const remote = await readGistPayload(cfg.token, gistId);
        if (remote && validatePayload(remote)) {
          resultPayload = applyPayload(remote, { mode: "merge" });
        } else {
          resultPayload = exportPayload();
        }
        await updateSyncGist(cfg.token, gistId, resultPayload);
      }

      const now = new Date().toISOString();
      saveConfig({
        gistId,
        lastSyncAt: now,
        lastSyncStatus: "ok"
      });
      return {
        gistId,
        syncedAt: now,
        summary: getPayloadSummary(resultPayload)
      };
    } catch (err) {
      saveConfig({ lastSyncStatus: err && err.message ? err.message : "同期エラー" });
      throw err;
    } finally {
      syncInFlight = false;
    }
  }

  function scheduleAutoSync(onDone) {
    const cfg = getConfig();
    if (!cfg.autoSync || !cfg.token) return;
    if (typeof navigator !== "undefined" && navigator.onLine === false) return;
    if (autoSyncTimer) clearTimeout(autoSyncTimer);
    autoSyncTimer = setTimeout(async () => {
      autoSyncTimer = null;
      try {
        const res = await syncWithGist("merge");
        if (typeof onDone === "function" && res && !res.skipped) onDone(res);
      } catch {
        // オフライン時などはサイレントに失敗させ、次回同期時に統合
      }
    }, 2200);
  }

  return {
    getConfig,
    saveConfig,
    exportPayload,
    getPayloadSummary,
    validatePayload,
    applyPayload,
    syncWithGist,
    scheduleAutoSync
  };
})();
