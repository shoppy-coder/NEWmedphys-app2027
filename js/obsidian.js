// ============================================================================
// Obsidian 知識連携エンジン（医学物理士認定試験 CBT過去問演習アプリ）
// - YAML Frontmatter（プロパティ）自動付与
// - 科目・大項目・キーワードの [[Wikilink]] 自動抽出（グラフビュー＆バックリンク最適化）
// - HTML数式・表 → Obsidian MathJax ($...$) ＆ Markdown表 自動変換
// - obsidian:// URI によるワンクリックノート作成 / 既存ノート表示
// - 演習セッション振り返りノート ＆ 科目別・全体MOC（知識マップ）生成
// ============================================================================
window.OBSIDIAN_BRIDGE = (function () {
  "use strict";

  const STORAGE_KEY = "medphys_cbt_obsidian_cfg_v1";
  const EXCLUDED_CONCEPTS_KEY = "medphys_cbt_obsidian_excluded_concepts_v1";
  const DEFAULT_CFG = {
    vaultName: "",
    questionFolder: "医学物理士過去問",
    mocFolder: "医学物理士MOC",
    showConceptLinks: true
  };

  function getSettings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_CFG };
      return { ...DEFAULT_CFG, ...JSON.parse(raw) };
    } catch {
      return { ...DEFAULT_CFG };
    }
  }

  function saveSettings(patch) {
    const next = { ...getSettings(), ...patch };
    next.vaultName = String(next.vaultName || "").trim();
    next.questionFolder = cleanFolderPath(next.questionFolder || DEFAULT_CFG.questionFolder);
    next.mocFolder = cleanFolderPath(next.mocFolder || DEFAULT_CFG.mocFolder);
    next.showConceptLinks = next.showConceptLinks !== false;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch {}
    return next;
  }

  function loadExcludedMap() {
    try {
      const raw = localStorage.getItem(EXCLUDED_CONCEPTS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveExcludedMap(map) {
    try { localStorage.setItem(EXCLUDED_CONCEPTS_KEY, JSON.stringify(map)); } catch {}
  }

  function getExcludedConcepts(qId) {
    if (!qId) return [];
    const map = loadExcludedMap();
    return Array.isArray(map[qId]) ? map[qId] : [];
  }

  function excludeConceptForQuestion(qId, term) {
    if (!qId || !term) return;
    const map = loadExcludedMap();
    const list = Array.isArray(map[qId]) ? map[qId] : [];
    const key = String(term).toLowerCase();
    if (!list.some((x) => String(x).toLowerCase() === key)) {
      list.push(String(term));
      map[qId] = list;
      saveExcludedMap(map);
    }
  }

  function restoreExcludedConcepts(qId) {
    if (!qId) return;
    const map = loadExcludedMap();
    if (map[qId]) {
      delete map[qId];
      saveExcludedMap(map);
    }
  }

  function cleanFolderPath(p) {
    return String(p || "")
      .replace(/\\/g, "/")
      .replace(/^\/+|\/+$/g, "")
      .replace(/[<>:"|?*]/g, "");
  }

  // Obsidianファイル名・[[Wikilink]]に安全な文字列へ整形
  function sanitizeNoteName(name) {
    return String(name || "")
      .replace(/[\\\/:*?"<>|#^[\]]/g, "・")
      .replace(/\s+/g, " ")
      .trim();
  }

  // YAMLタグ用（空白・記号を除去）
  function toYamlTag(text) {
    return String(text || "")
      .replace(/^[ⅠⅡⅢⅣⅤⅥⅦⅧⅨIVX0-9]+\s*[.．]?\s*/i, "")
      .replace(/[・、,，。\/／（）()〈〉<>〔〕[\]\s]+/g, "_")
      .replace(/^_+|_+$/g, "");
  }

  // 大項目名の表記ゆれを吸収して、選択式と記述式が同じ大項目ノートにリンクされるよう正規化
  function normalizeMajorLinkName(subject, major) {
    const cleanSubj = sanitizeNoteName(subject);
    const cleanMaj = sanitizeNoteName(
      String(major || "")
        .replace(/^(\d+)\.\s*/, "$1. ")
        .replace(/〈[^〉]*〉/g, "")
        .trim()
    );
    return `${cleanSubj} - ${cleanMaj}`;
  }

  // 問題データから知識ハブ用 [[Wikilink]] キーワードを自動抽出
  function extractConceptLinks(q, options) {
    const cfg = getSettings();
    if (!(options && options.ignoreGlobalHide) && cfg.showConceptLinks === false) {
      return [];
    }
    const excludedSet = new Set(
      (options && options.includeExcluded)
        ? []
        : getExcludedConcepts(q && q.id).map((x) => String(x).toLowerCase())
    );
    const rawTokens = [];

    const splitTerms = (str) => {
      if (!str) return;
      // 記号先頭（A. / a. / 1. など）を除去しつつ、区切り文字で分割
      const cleaned = String(str)
        .replace(/[「」『』]/g, "")
        .replace(/（([^）]{1,22})）/g, "、$1")
        .replace(/\(([^)]{1,22})\)/g, "、$1")
        .replace(/〈([^〉]{1,22})〉/g, "、$1")
        .replace(/〔([^〕]{1,22})〕/g, "、$1");

      cleaned.split(/[、,，・／\/;\n]+/).forEach((part) => {
        let t = part
          .replace(/^[A-Za-z0-9Ⅰ-Ⅸ]+\s*[.．]\s*/, "")
          .replace(/^(の|と|や|における|に関する|について|による|および|及び|ため|こと|など|等)$/, "")
          .replace(/[。：:？?！!]$/g, "")
          .trim();
        // 長すぎる説明文や短すぎる1文字記号は除外
        if (t.length >= 2 && t.length <= 24 && !/^\d+$/.test(t)) {
          rawTokens.push(sanitizeNoteName(t));
        }
      });
    };

    if (q.type === "descriptive") {
      splitTerms(q.theme);
      splitTerms(q.minor);
      splitTerms(q.sub);
      // 関連分類（詳細）の末尾小項目も抽出
      if (q.relatedDetail) {
        q.relatedDetail.split(";").forEach((seg) => {
          const parts = seg.split(">");
          if (parts.length > 0) splitTerms(parts[parts.length - 1]);
        });
      }
    } else {
      splitTerms(q.minor);
      splitTerms(q.sub);
      splitTerms(q.summary);
    }

    // 重複排除＆最大10個に整理
    const uniq = [];
    const seen = new Set();
    const subjClean = sanitizeNoteName(q.subject);
    const majClean = normalizeMajorLinkName(q.subject, q.major);
    rawTokens.forEach((t) => {
      if (!t || t === subjClean || t === majClean) return;
      const key = t.toLowerCase();
      if (excludedSet.has(key)) return;
      if (!seen.has(key)) {
        seen.add(key);
        uniq.push(t);
      }
    });
    return uniq.slice(0, 10);
  }

  // HTML（数式・表含む）→ Obsidian MathJax & Markdown 変換
  function htmlToObsidianMarkdown(html) {
    if (!html) return "";
    const wrap = document.createElement("div");
    wrap.innerHTML = html;

    // 上付き・下付き
    Array.from(wrap.querySelectorAll("sup")).reverse().forEach((el) => {
      const t = el.textContent.trim();
      el.replaceWith(`^{${t}}`);
    });
    Array.from(wrap.querySelectorAll("sub")).reverse().forEach((el) => {
      const t = el.textContent.trim();
      el.replaceWith(`_{${t}}`);
    });
    // 分数 .frac -> $\frac{num}{den}$
    Array.from(wrap.querySelectorAll(".frac")).reverse().forEach((el) => {
      const num = (el.querySelector(":scope > .num") ? el.querySelector(":scope > .num").textContent : "").trim();
      const den = (el.querySelector(":scope > .den") ? el.querySelector(":scope > .den").textContent : "").trim();
      el.replaceWith(`$\\frac{${num}}{${den}}$`);
    });
    // 平方根 .sqrt -> $\sqrt{rad}$
    Array.from(wrap.querySelectorAll(".sqrt")).reverse().forEach((el) => {
      const rad = (el.querySelector(":scope > .rad") ? el.querySelector(":scope > .rad").textContent : el.textContent).trim();
      el.replaceWith(`$\\sqrt{${rad}}$`);
    });
    // 空欄 .blank
    wrap.querySelectorAll(".blank").forEach((el) => {
      el.replaceWith(`【 ${el.textContent.trim()} 】`);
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
    // グリッド選択肢
    wrap.querySelectorAll(".choice-header-grid, .choice-row-grid").forEach((el) => {
      const cols = Array.from(el.children).map((c) => c.textContent.trim());
      el.replaceWith(cols.join(" | "));
    });
    // 表 -> Markdown Table
    wrap.querySelectorAll("table").forEach((tbl) => {
      const lines = [];
      const cap = tbl.querySelector("caption");
      if (cap && cap.textContent.trim()) lines.push(`**${cap.textContent.trim()}**`);
      const trs = Array.from(tbl.querySelectorAll("tr"));
      trs.forEach((tr, rIdx) => {
        const cells = Array.from(tr.children).map((td) => td.textContent.replace(/\s+/g, " ").trim());
        lines.push(`| ${cells.join(" | ")} |`);
        if (rIdx === 0) lines.push(`| ${cells.map(() => "---").join(" | ")} |`);
      });
      tbl.replaceWith(`\n\n${lines.join("\n")}\n\n`);
    });
    wrap.querySelectorAll("br").forEach((br) => br.replaceWith("\n"));
    wrap.querySelectorAll("div.eq-block, div.desc-quote-box, div.q-list-box").forEach((el) => {
      el.replaceWith(`\n\n${el.textContent.trim()}\n\n`);
    });

    return wrap.textContent
      .replace(/[ \t]+\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  // Callout用に各行の先頭へ "> " を付与
  function toCalloutBody(text) {
    return String(text || "")
      .split("\n")
      .map((line) => `> ${line}`)
      .join("\n");
  }

  // 問題ノートの一意なベースファイル名（拡張子なし）
  function getQuestionNoteBaseName(q) {
    if (q.type === "descriptive") {
      return sanitizeNoteName(`記述_${q.year}年度_${q.examSubject}_${q.problemLabel}`);
    }
    if (q.domain === "medbio" || String(q.id || "").startsWith("mb-")) {
      return sanitizeNoteName(`医学生物_選択_${q.year}年度_問${String(q.number).padStart(2, "0")}`);
    }
    return sanitizeNoteName(`選択_${q.year}年度_問${String(q.number).padStart(2, "0")}`);
  }

  function getQuestionRelativePath(q, cfg) {
    const settings = cfg || getSettings();
    const base = getQuestionNoteBaseName(q);
    return settings.questionFolder ? `${settings.questionFolder}/${base}` : base;
  }

  function getFigureMarkdownLine(figKey) {
    if (!figKey) return "";
    const figHtml = (window.EXAM_FIGURES && window.EXAM_FIGURES[figKey]) || "";
    const m = figHtml.match(/src="images\/figures\/([^"]+)"/);
    if (m) {
      return `※ 図表あり：画像をObsidianにコピーしている場合は \`![[${m[1]}]]\` で埋め込めます（元ファイル：\`images/figures/${m[1]}\`）`;
    }
    return "※ 図表・グラフあり（必要に応じてスクリーンショットを貼り付けてください）";
  }

  // ==========================================================================
  // 1. 単一問題のObsidianノート生成（選択式・記述式 両対応）
  // ==========================================================================
  function buildQuestionNote(q, ctx) {
    const cfg = getSettings();
    const today = new Date().toISOString().slice(0, 10);
    const baseName = getQuestionNoteBaseName(q);
    const relPath = getQuestionRelativePath(q, cfg);
    const isDesc = q.type === "descriptive";
    const isMedbio = q.domain === "medbio" || String(q.id || "").startsWith("mb-");
    const domainLabel = isMedbio ? "医学生物系" : "物理工学系";
    const flagged = !!(ctx && ctx.flagged);
    const ansObj = (ctx && ctx.ansObj) || null; // merged answers/notes/notionLinks
    const concepts = extractConceptLinks(q);
    const subjHub = sanitizeNoteName(q.subject);
    const majHub = normalizeMajorLinkName(q.subject, q.major);

    // 解答状況・ステータス
    let myAnswerSummary = "未解答";
    let status = "未解答";
    if (isDesc) {
      const userAns = (ctx && ctx.userAnswer) || {};
      const filledCount = q.subQuestions.filter((sq) => {
        const a = userAns[sq.num];
        if (!a) return false;
        const hasBlanks = sq.blanks && sq.blanks.some((k) => ((a.blanks && a.blanks[k]) || "").trim().length > 0);
        return hasBlanks || (a.text || "").trim().length > 0;
      }).length;
      myAnswerSummary = filledCount === q.subQuestions.length
        ? `全設問記述済 (${filledCount}/${q.subQuestions.length})`
        : (filledCount > 0 ? `一部記述 (${filledCount}/${q.subQuestions.length})` : "未記述");
      status = flagged ? "要復習" : (filledCount > 0 ? "演習済" : "未解答");
    } else {
      const picked = (ctx && Array.isArray(ctx.picked)) ? ctx.picked : [];
      myAnswerSummary = picked.length > 0 ? picked.join(", ") : "未解答";
      status = flagged ? "要復習" : (picked.length > 0 ? "演習済" : "未解答");
    }

    const correctArr = (ansObj && Array.isArray(ansObj.correct) && ansObj.correct.length > 0) ? ansObj.correct : [];
    const tags = [
      "医学物理士試験",
      domainLabel,
      isDesc ? "記述問題" : "選択問題",
      `${q.year}年度`,
      toYamlTag(q.subject),
      flagged ? "要復習" : null
    ].filter(Boolean);

    // 関連大項目ハブ（記述式 v2 ブループリントの横断項目も含める）
    const majorHubLinks = [`[[${majHub}]]`];
    if (isDesc && Array.isArray(q.allMajors)) {
      q.allMajors.forEach((m) => {
        const link = `[[${normalizeMajorLinkName(m.subject, m.major)}]]`;
        if (!majorHubLinks.includes(link)) majorHubLinks.push(link);
      });
    }

    const lines = [
      "---",
      `id: "${q.id}"`,
      `exam: 医学物理士認定試験`,
      `domain: ${domainLabel}`,
      `format: ${isDesc ? "記述式" : "多肢選択式"}`,
      `year: ${q.year}`,
      isDesc ? `problem: "${q.examSubject} ${q.problemLabel}"` : `number: ${q.number}`,
      `subject: "${q.subject}"`,
      `major: "${q.major}"`,
      q.minor ? `minor: "${q.minor}"` : null,
      `status: "${status}"`,
      `flagged: ${flagged ? "true" : "false"}`,
      `my_answer: "${myAnswerSummary.replace(/"/g, "'")}"`,
      !isDesc ? `correct_answer: "${correctArr.join(", ")}"` : null,
      `reviewed_at: "${today}"`,
      "tags:",
      ...tags.map((t) => `  - ${t}`),
      "---",
      ""
    ].filter((l) => l !== null);

    // タイトル
    if (isDesc) {
      lines.push(`# ${q.title}｜${q.theme}`);
    } else {
      const shortSummary = q.summary ? `｜${q.summary.slice(0, 32)}` : "";
      const prefix = isMedbio ? "【医学生物】" : "";
      lines.push(`# ${prefix}${q.year}年度 問${q.number}${shortSummary}`);
    }
    lines.push("");

    // 知識リンク（Obsidianのグラフビュー・バックリンクで知識を繋ぐ心臓部）
    lines.push("## 知識リンク（グラフハブ）");
    lines.push(`- **全体マップ**: [[00_医学物理士認定試験_知識マップMOC]]`);
    lines.push(`- **科目ハブ**: [[${subjHub}]]`);
    lines.push(`- **大項目ハブ**: ${majorHubLinks.join(" / ")}`);
    if (concepts.length > 0) {
      lines.push(`- **関連キーワード**: ${concepts.map((c) => `[[${c}]]`).join(" ")}`);
    }
    if (isDesc && q.summary) {
      lines.push(`- **出題内容の要約**: ${q.summary}`);
    }
    lines.push("");

    // 問題本文コールアウト
    if (isDesc) {
      lines.push(`> [!question] 問題文（記述式・全${q.subQuestions.length}設問）`);
      lines.push(toCalloutBody(htmlToObsidianMarkdown(q.stem)));
      if (q.stemFigure) {
        lines.push(">");
        lines.push(`> ${getFigureMarkdownLine(q.stemFigure)}`);
      }
      lines.push("");

      const userAns = (ctx && ctx.userAnswer) || {};
      q.subQuestions.forEach((sq) => {
        lines.push(`### ${sq.label}${sq.charLimit ? `（${sq.charLimit.label}）` : ""}`);
        lines.push(htmlToObsidianMarkdown(sq.prompt));
        if (sq.figure) {
          lines.push("", getFigureMarkdownLine(sq.figure));
        }
        const sqA = userAns[sq.num] || { text: "", blanks: {} };
        const aParts = [];
        if (sq.blanks && sq.blanks.length > 0) {
          const bs = sq.blanks
            .map((k) => `(${k}) ${(sqA.blanks && sqA.blanks[k] || "").trim() || "−"}`)
            .join(" / ");
          aParts.push(`空欄解答: ${bs}`);
        }
        if ((sqA.text || "").trim()) {
          aParts.push(sqA.text.trim());
        }
        lines.push("");
        lines.push("> [!info]- 自分の記述解答");
        lines.push(toCalloutBody(aParts.length > 0 ? aParts.join("\n") : "（未記述）"));
        lines.push("");
      });
    } else {
      lines.push(`> [!question] 問題文（${q.selectCount === 2 ? "2つ選択" : "1つ選択"}）`);
      lines.push(toCalloutBody(htmlToObsidianMarkdown(q.text)));
      if (q.figure) {
        lines.push(">");
        lines.push(`> ${getFigureMarkdownLine(q.figure)}`);
      }
      if (q.choiceHeader) {
        lines.push(">");
        lines.push(`> *（列見出し：${htmlToObsidianMarkdown(q.choiceHeader)}）*`);
      }
      lines.push(">");
      ["a", "b", "c", "d", "e"].forEach((k) => {
        const picked = (ctx && Array.isArray(ctx.picked)) ? ctx.picked : [];
        const marks = [];
        if (picked.includes(k)) marks.push("`あなたの解答`");
        if (correctArr.includes(k)) marks.push("`正解`");
        const suffix = marks.length > 0 ? " " + marks.join(" ") : "";
        lines.push(`> - **${k}.** ${htmlToObsidianMarkdown(q.choices[k])}${suffix}`);
      });
      lines.push("");

      lines.push("> [!info] 演習記録");
      lines.push(`> - **あなたの解答**: ${myAnswerSummary}`);
      lines.push(`> - **登録正解**: ${correctArr.length > 0 ? correctArr.join(", ") : "（未登録）"}`);
      lines.push(`> - **見直しフラグ**: ${flagged ? "⚑ あり（要復習）" : "なし"}`);
      lines.push("");
    }

    // アクティブ・リコール用の解説・振り返りセクション
    lines.push("## 解説・理解の整理（自分の言葉でまとめる）");
    if (ansObj && ansObj.explanation) {
      lines.push(ansObj.explanation.trim());
      lines.push("");
    } else {
      lines.push("<!-- AIに質問した解説や教科書の要点を、自分の言葉で箇条書きにすると記憶が定着します -->");
      lines.push("- **核心となる物理原理・公式**: ");
      lines.push("- **つまずいたポイント・紛らわしい概念**: ");
      lines.push("");
    }

    lines.push("### 復習チェックリスト");
    lines.push("- [ ] 公式・原理を何も見ずに説明できる");
    lines.push("- [ ] 関連キーワードのノート（`[[...]]`）を作成・追記した");
    lines.push("- [ ] 1週間後にもう一度解き直した");
    lines.push("");

    // Notionリンクが登録されていれば相互リンクとして残す
    const notionLinks = (ansObj && Array.isArray(ansObj.notionLinks))
      ? ansObj.notionLinks.filter((l) => l && l.url)
      : [];
    if (notionLinks.length > 0) {
      lines.push("## 関連Notionページ");
      notionLinks.forEach((l) => {
        lines.push(`- [${l.title || l.url}](${l.url})`);
      });
      lines.push("");
    }

    // 登録済みObsidianリンクがあれば関連リンクとして追記
    const obsLinks = (ansObj && Array.isArray(ansObj.obsidianLinks))
      ? ansObj.obsidianLinks.filter((l) => l && l.url)
      : [];
    if (obsLinks.length > 0) {
      lines.push("## 関連Obsidianノート");
      obsLinks.forEach((l) => {
        const noteName = extractNoteNameFromUri(l.url);
        if (noteName && noteName !== baseName) {
          lines.push(l.title && l.title !== noteName ? `- [[${noteName}|${l.title}]]` : `- [[${noteName}]]`);
        } else {
          lines.push(`- [${l.title || l.url}](${l.url})`);
        }
      });
      lines.push("");
    }

    return {
      baseName,
      filename: `${baseName}.md`,
      relPath,
      concepts,
      markdown: lines.join("\n")
    };
  }

  // ==========================================================================
  // 2. 演習セッション振り返りまとめノート（MOC）生成
  // ==========================================================================
  function buildSessionSummaryNote(session, answerMap) {
    const cfg = getSettings();
    const today = new Date().toISOString().slice(0, 10);
    const isDesc = session.format === "descriptive";
    const isMedbio = session.format === "medbio";
    const safeTitle = sanitizeNoteName(session.title).slice(0, 42);
    const baseName = `${today}_振り返り_${safeTitle}`;
    const relPath = cfg.mocFolder ? `${cfg.mocFolder}/${baseName}` : baseName;

    const flaggedQs = session.questions.filter((q) => session.flags[q.id]);
    const conceptFreq = {};
    session.questions.forEach((q) => {
      extractConceptLinks(q).forEach((c) => {
        conceptFreq[c] = (conceptFreq[c] || 0) + 1;
      });
    });
    const topConcepts = Object.entries(conceptFreq)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 20);

    const mins = Math.floor((session.elapsedSeconds || 0) / 60);
    const secs = (session.elapsedSeconds || 0) % 60;

    const lines = [
      "---",
      `type: 演習振り返り`,
      `date: "${today}"`,
      `format: ${isDesc ? "記述式" : "多肢選択式"}`,
      `title: "${session.title.replace(/"/g, "'")}"`,
      `total: ${session.questions.length}`,
      `flagged: ${flaggedQs.length}`,
      "tags:",
      "  - 医学物理士試験",
      "  - 演習ログ",
      isMedbio ? "  - 医学生物系" : "  - 物理工学系",
      isDesc ? "  - 記述問題" : "  - 選択問題",
      "---",
      "",
      `# 演習振り返り｜${session.title}`,
      "",
      `- **実施日**: ${today}　／　**所要時間**: ${mins}分${secs}秒　／　**出題数**: ${session.questions.length}${isDesc ? "題" : "問"}　／　**見直しフラグ**: ${flaggedQs.length}`,
      `- **全体マップ**: [[00_医学物理士認定試験_知識マップMOC]]`,
      ""
    ];

    if (flaggedQs.length > 0) {
      lines.push("## ⚑ 優先復習リスト（見直しフラグ付き）");
      flaggedQs.forEach((q) => {
        const noteName = getQuestionNoteBaseName(q);
        const label = isDesc ? `${q.title}（${q.theme}）` : `${q.year}年度 問${q.number}（${q.major}）`;
        lines.push(`- [ ] [[${noteName}|${label}]] — [[${normalizeMajorLinkName(q.subject, q.major)}]]`);
      });
      lines.push("");
    }

    lines.push("## 出題問題一覧（各問題ノートへのリンク）");
    lines.push("| # | 問題ノート | 科目・大項目 | 解答状況 | 見直し |");
    lines.push("| --- | --- | --- | --- | --- |");
    session.questions.forEach((q, i) => {
      const noteName = getQuestionNoteBaseName(q);
      const disp = isDesc ? `${q.year} ${q.examSubject} ${q.problemLabel}` : `${q.year}年度 問${q.number}`;
      const ans = session.answers[q.id];
      let ansTxt = "未解答";
      if (isDesc) {
        const cnt = q.subQuestions.filter((sq) => {
          const a = ans && ans[sq.num];
          if (!a) return false;
          const hb = sq.blanks && sq.blanks.some((k) => ((a.blanks && a.blanks[k]) || "").trim().length > 0);
          return hb || (a.text || "").trim().length > 0;
        }).length;
        ansTxt = cnt > 0 ? `${cnt}/${q.subQuestions.length}設問` : "未記述";
      } else if (Array.isArray(ans) && ans.length > 0) {
        ansTxt = ans.join(", ");
      }
      const flg = session.flags[q.id] ? "⚑" : "";
      lines.push(`| ${i + 1} | [[${noteName}\\|${disp}]] | [[${normalizeMajorLinkName(q.subject, q.major)}]] | ${ansTxt} | ${flg} |`);
    });
    lines.push("");

    if (topConcepts.length > 0) {
      lines.push("## 今回の関連キーワード（クリックして知識ノートを作成）");
      lines.push(topConcepts.map(([c, n]) => n > 1 ? `[[${c}]] (${n}問)` : `[[${c}]]`).join(" / "));
      lines.push("");
    }

    lines.push("## 今日の気づき・次回へのアクション");
    lines.push("- ");
    lines.push("");

    return {
      baseName,
      filename: `${baseName}.md`,
      relPath,
      markdown: lines.join("\n")
    };
  }

  // ==========================================================================
  // 3. 全体知識マップMOC ＆ 科目別MOCノート生成（初心者でも一瞬でグラフ構築）
  // ==========================================================================
  function buildMasterMocNote(allChoice, allDesc, subjectsMeta) {
    const cfg = getSettings();
    const baseName = "00_医学物理士認定試験_知識マップMOC";
    const relPath = cfg.mocFolder ? `${cfg.mocFolder}/${baseName}` : baseName;

    const lines = [
      "---",
      "type: MOC",
      "exam: 医学物理士認定試験",
      "tags:",
      "  - 医学物理士試験",
      "  - MOC",
      "---",
      "",
      "# 医学物理士認定試験 知識マップ（MOC）",
      "",
      "> [!tip] Obsidian 学習の使い方",
      "> 1. 下の `[[科目名]]` や `[[大項目]]` をクリックすると、その分野の知識ハブノートへ移動します。",
      "> 2. アプリの見直し画面から「Obsidianに作成」で過去問ノートを追加すると、**グラフビュー**や**バックリンク**で「どの分野・キーワードで何度も出題されているか」が自動で繋がります。",
      "> 3. 弱点キーワードの `[[未作成リンク]]` をクリックして1枚まとめノートを作ると、選択問題と記述問題の知識が一本に繋がります。",
      "",
      `収録データ：選択問題 **${allChoice.length}問**（2019〜2024年度） ／ 記述問題 **${allDesc.length}題**（2019〜2024年度）`,
      ""
    ];

    subjectsMeta.forEach((s) => {
      const cQs = allChoice.filter((q) => q.subject === s.name);
      const dQs = allDesc.filter((q) => q.subject === s.name);
      const subjHub = sanitizeNoteName(s.name);
      lines.push(`## [[${subjHub}]]（選択 ${cQs.length}問 ／ 記述 ${dQs.length}題）`);

      // 大項目を統合して一覧化
      const majorMap = new Map();
      cQs.forEach((q) => {
        const hub = normalizeMajorLinkName(s.name, q.major);
        if (!majorMap.has(hub)) majorMap.set(hub, { label: q.major, choice: 0, desc: 0, order: parseInt(q.major, 10) || 999 });
        majorMap.get(hub).choice++;
      });
      dQs.forEach((q) => {
        const hub = normalizeMajorLinkName(s.name, q.major);
        if (!majorMap.has(hub)) majorMap.set(hub, { label: q.major, choice: 0, desc: 0, order: parseInt(q.major, 10) || 999 });
        majorMap.get(hub).desc++;
      });

      Array.from(majorMap.entries())
        .sort((a, b) => a[1].order - b[1].order)
        .forEach(([hub, info]) => {
          lines.push(`- [[${hub}]]（選択 ${info.choice}問${info.desc > 0 ? `・記述 ${info.desc}題` : ""}）`);
        });
      lines.push("");
    });

    return {
      baseName,
      filename: `${baseName}.md`,
      relPath,
      markdown: lines.join("\n")
    };
  }

  function buildSubjectMocNote(subjectName, allChoice, allDesc) {
    const cfg = getSettings();
    const baseName = sanitizeNoteName(subjectName);
    const relPath = cfg.mocFolder ? `${cfg.mocFolder}/${baseName}` : baseName;

    const cQs = allChoice.filter((q) => q.subject === subjectName).sort((a, b) => a.year - b.year || a.number - b.number);
    const dQs = allDesc.filter((q) => q.subject === subjectName).sort((a, b) => a.year - b.year || a.orderInYear - b.orderInYear);

    const lines = [
      "---",
      "type: 科目MOC",
      `subject: "${subjectName}"`,
      "tags:",
      "  - 医学物理士試験",
      "  - MOC",
      `  - ${toYamlTag(subjectName)}`,
      "---",
      "",
      `# ${subjectName}｜知識ハブ（MOC）`,
      "",
      `- **上位マップ**: [[00_医学物理士認定試験_知識マップMOC]]`,
      `- **収録**: 選択問題 ${cQs.length}問 ／ 記述問題 ${dQs.length}題`,
      ""
    ];

    // 大項目ごとに選択・記述を並べて整理
    const majorMap = new Map();
    cQs.forEach((q) => {
      const hub = normalizeMajorLinkName(subjectName, q.major);
      if (!majorMap.has(hub)) majorMap.set(hub, { order: parseInt(q.major, 10) || 999, choice: [], desc: [] });
      majorMap.get(hub).choice.push(q);
    });
    dQs.forEach((q) => {
      const hub = normalizeMajorLinkName(subjectName, q.major);
      if (!majorMap.has(hub)) majorMap.set(hub, { order: parseInt(q.major, 10) || 999, choice: [], desc: [] });
      majorMap.get(hub).desc.push(q);
    });

    Array.from(majorMap.entries())
      .sort((a, b) => a[1].order - b[1].order)
      .forEach(([hub, data]) => {
        lines.push(`## [[${hub}]]`);
        if (data.desc.length > 0) {
          lines.push("### 記述問題");
          data.desc.forEach((q) => {
            const note = getQuestionNoteBaseName(q);
            lines.push(`- [ ] [[${note}|${q.year}年 ${q.problemLabel}：${q.theme}]]`);
          });
        }
        if (data.choice.length > 0) {
          lines.push("### 選択問題");
          data.choice.forEach((q) => {
            const note = getQuestionNoteBaseName(q);
            const kw = q.summary ? `（${q.summary}）` : "";
            lines.push(`- [ ] [[${note}|${q.year}年 問${q.number}]]${kw}`);
          });
        }
        lines.push("");
      });

    return {
      baseName,
      filename: `${baseName}.md`,
      relPath,
      markdown: lines.join("\n")
    };
  }

  // ==========================================================================
  // 4. obsidian:// URI 直接起動・リンク生成・正規化
  // ==========================================================================
  function buildOpenUri(filePathOrName, cfg) {
    const settings = cfg || getSettings();
    const cleaned = String(filePathOrName || "").trim().replace(/\.md$/i, "");
    const params = [];
    if (settings.vaultName) params.push(`vault=${encodeURIComponent(settings.vaultName)}`);
    if (cleaned) params.push(`file=${encodeURIComponent(cleaned)}`);
    return `obsidian://open?${params.join("&")}`;
  }

  function extractNoteNameFromUri(uri) {
    try {
      const m = String(uri || "").match(/[?&](?:file|filepath)=([^&]+)/i);
      if (m && m[1]) {
        const decoded = decodeURIComponent(m[1].replace(/\+/g, " "));
        const last = decoded.split(/[\\\/]/).pop() || decoded;
        return last.replace(/\.md$/i, "").trim();
      }
    } catch {}
    return "";
  }

  function defaultObsidianTitle(uri, fallbackName) {
    const extracted = extractNoteNameFromUri(uri);
    if (extracted) return extracted.slice(0, 48);
    if (fallbackName) return String(fallbackName).trim().slice(0, 48);
    return "Obsidianノート";
  }

  // obsidian:// URI / [[ノート名]] / [[パス|別名]] / 通常のノート名・パス を統一形式へ正規化
  function normalizeObsidianLink(raw, cfg) {
    const trimmed = String(raw || "").trim();
    if (!trimmed) return null;

    if (/^obsidian:\/\//i.test(trimmed)) {
      return {
        url: trimmed,
        defaultTitle: defaultObsidianTitle(trimmed)
      };
    }

    // [[ノート名]] または [[フォルダ/ノート名|表示タイトル]]
    const wikiMatch = trimmed.match(/^\[\[([^\]]+)\]\]$/);
    if (wikiMatch) {
      const inner = wikiMatch[1].trim();
      if (!inner) return null;
      const parts = inner.split("|");
      const target = parts[0].split("#")[0].trim().replace(/\.md$/i, "");
      if (!target) return null;
      const alias = parts.length > 1 ? parts.slice(1).join("|").trim() : "";
      const url = buildOpenUri(target, cfg);
      const base = target.split(/[\\\/]/).pop() || target;
      return {
        url,
        defaultTitle: alias || base
      };
    }

    // 通常のノート名やVault内相対パス（例: コンプトン散乱, 医学物理士過去問/選択_2019年度_問01）
    const cleanedPath = trimmed.replace(/\\/g, "/").replace(/^\/+|\/+$/g, "").replace(/\.md$/i, "");
    if (!cleanedPath) return null;
    const url = buildOpenUri(cleanedPath, cfg);
    const base = cleanedPath.split("/").pop() || cleanedPath;
    return {
      url,
      defaultTitle: base
    };
  }

  async function openInObsidianNew(relPath, markdown, copyFn) {
    const cfg = getSettings();
    const params = [];
    if (cfg.vaultName) params.push(`vault=${encodeURIComponent(cfg.vaultName)}`);
    params.push(`file=${encodeURIComponent(relPath)}`);

    const fullUri = `obsidian://new?${params.join("&")}&content=${encodeURIComponent(markdown)}`;
    // WindowsのURL長上限を考慮し、安全ラインを超える場合はクリップボード併用で開く
    if (fullUri.length <= 3800) {
      triggerUri(fullUri);
      return { mode: "direct", relPath };
    }

    if (typeof copyFn === "function") {
      await copyFn(markdown);
    }
    const stub = "<!-- 本文が長いためクリップボードにコピーしました。この行を消して Ctrl+V で貼り付けてください -->\n";
    const fallbackUri = `obsidian://new?${params.join("&")}&content=${encodeURIComponent(stub)}`;
    triggerUri(fallbackUri);
    return { mode: "clipboard-fallback", relPath };
  }

  function triggerUri(uri) {
    const a = document.createElement("a");
    a.href = uri;
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  return {
    getSettings,
    saveSettings,
    getExcludedConcepts,
    excludeConceptForQuestion,
    restoreExcludedConcepts,
    extractConceptLinks,
    getQuestionNoteBaseName,
    getQuestionRelativePath,
    buildOpenUri,
    extractNoteNameFromUri,
    defaultObsidianTitle,
    normalizeObsidianLink,
    buildQuestionNote,
    buildSessionSummaryNote,
    buildMasterMocNote,
    buildSubjectMocNote,
    openInObsidianNew
  };
})();
