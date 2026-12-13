(function () {
  const STORAGE_KEY = "tongji_chemB_90plus_state_v1";

  function loadState() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {};
    } catch (e) {
      return {};
    }
  }

  function saveState(st) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
    } catch (e) {}
  }

  const state = Object.assign(
    {
      masteredTopics: {},
      quizStatus: {}, // id -> 'ok' | 'wrong'
      mode: "all", // all | must | traps | formulas | quizzes
      activeSection: "overview",
      search: "",
      formulaChapter: "all",
      quizChapter: "all",
      quizType: "all",
      quizFilter: "all"
    },
    loadState()
  );

  // Don't persist volatile search query across reloads
  state.search = "";

  function getData() {
    const d = window.CHEM_DATA || {};
    return {
      meta: d.meta || {},
      sections: d.sections || [],
      formulas: d.formulas || [],
      quizzes: d.quizzes || []
    };
  }

  function renderMath(el) {
    if (typeof renderMathInElement === "function" && el) {
      renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false,
        strict: "ignore",
        trust: false
      });
    }
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function allTopics() {
    const out = [];
    getData().sections.forEach((sec) => {
      (sec.topics || []).forEach((t) => out.push({ sec, topic: t }));
    });
    return out;
  }

  function updateProgressUI() {
    const topics = allTopics();
    const total = topics.length;
    const done = topics.filter((x) => state.masteredTopics[x.topic.id]).length;
    const pct = total ? Math.round((done / total) * 100) : 0;

    const label = document.getElementById("progress-label");
    const fill = document.getElementById("progress-fill");
    if (label) label.textContent = `${done} / ${total} 个核心考点 (${pct}%)`;
    if (fill) fill.style.width = `${pct}%`;

    const quizzes = getData().quizzes;
    const qOk = quizzes.filter((q) => state.quizStatus[q.id] === "ok").length;
    const qWrong = quizzes.filter((q) => state.quizStatus[q.id] === "wrong").length;
    const qLabel = document.getElementById("quiz-progress-label");
    if (qLabel) qLabel.textContent = `刷题：已秒 ${qOk} / ${quizzes.length} · 待重刷 ${qWrong}`;
  }

  function renderSidebar() {
    const nav = document.getElementById("sidebar-nav");
    if (!nav) return;
    const { sections } = getData();

    // Group by chapter
    const groups = [
      { key: "ch0", label: "总览与冲刺策略" },
      { key: "ch2", label: "第二章 · 物质结构 (2.1–2.4)" },
      { key: "ch3", label: "第三章 · 化学反应规律 (3.1–3.4)" },
      { key: "ch4", label: "第四章 · 电化学基础 (4.1–4.5)" }
    ];

    let html = "";
    groups.forEach((g) => {
      if (g.key === "ch0") {
        html += `<div class="nav-group">
          <div class="nav-group-title">${g.label}</div>
          <button class="nav-item ${state.mode !== "formulas" && state.mode !== "quizzes" && state.activeSection === "overview" ? "active" : ""}" data-nav="overview">
            <span class="nav-dot" style="background:#2563eb"></span>
            <span>90+ 期末通关地图</span>
          </button>
          <button class="nav-item ${state.mode === "formulas" ? "active" : ""}" data-mode-jump="formulas">
            <span class="nav-dot" style="background:#0d9488"></span>
            <span>全部公式与铁律速查</span>
            <span class="nav-count">${getData().formulas.length}</span>
          </button>
          <button class="nav-item ${state.mode === "quizzes" ? "active" : ""}" data-mode-jump="quizzes">
            <span class="nav-dot" style="background:#7c3aed"></span>
            <span>真题 + 课后题自测库</span>
            <span class="nav-count">${getData().quizzes.length}</span>
          </button>
        </div>`;
        return;
      }

      const secs = sections.filter((s) => s.chapter === g.key);
      if (!secs.length) return;
      html += `<div class="nav-group"><div class="nav-group-title">${g.label}</div>`;
      secs.forEach((sec) => {
        const total = (sec.topics || []).length;
        const done = (sec.topics || []).filter((t) => state.masteredTopics[t.id]).length;
        const isDone = total > 0 && done === total;
        const isActive =
          (state.mode === "all" || state.mode === "must" || state.mode === "traps") &&
          state.activeSection === sec.id;
        html += `<button class="nav-item ${isActive ? "active" : ""} ${isDone ? "mastered" : ""}" data-nav="${sec.id}">
          <span class="nav-dot"></span>
          <span>${esc(sec.shortTitle || sec.title)}</span>
          <span class="nav-count">${done}/${total}</span>
        </button>`;
      });
      html += `</div>`;
    });

    nav.innerHTML = html;

    nav.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-nav");
        state.activeSection = id;
        if (state.mode === "formulas" || state.mode === "quizzes") {
          state.mode = "all";
        }
        saveState(state);
        closeMobileSidebar();
        renderAll();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    nav.querySelectorAll("[data-mode-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mode = btn.getAttribute("data-mode-jump");
        saveState(state);
        closeMobileSidebar();
        renderAll();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  function renderTopModes() {
    document.querySelectorAll(".mode-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-mode") === state.mode);
    });
  }

  function renderQuizCard(q) {
    const st = state.quizStatus[q.id] || "";
    const chLabel = { ch2: "第二章", ch3: "第三章", ch4: "第四章" }[q.chapter] || q.chapter;
    const optsHtml =
      q.options && q.options.length
        ? `<ol class="quiz-options" type="A">${q.options.map((o) => `<li>${o}</li>`).join("")}</ol>`
        : "";
    return `<div class="quiz-item" data-quiz-id="${esc(q.id)}">
      <div class="quiz-header">
        <div class="quiz-tags">
          <span class="badge badge-core">${chLabel}</span>
          <span class="badge badge-page">${esc(q.type)}</span>
          ${q.source ? `<span class="badge badge-page">${esc(q.source)}</span>` : ""}
          ${q.highFreq ? `<span class="badge badge-must">🔥 高频考点</span>` : ""}
        </div>
      </div>
      <div class="quiz-stem">${q.stem}</div>
      ${optsHtml}
      <div class="quiz-actions">
        <button class="btn-sm btn-purple toggle-ans-btn">👁️ 展开答案与人话解析</button>
        <button class="btn-sm btn-ok ${st === "ok" ? "active" : ""}" data-mark="ok">✅ 秒了</button>
        <button class="btn-sm btn-wrong ${st === "wrong" ? "active" : ""}" data-mark="wrong">🔁 易错待重刷</button>
      </div>
      <div class="quiz-answer">
        <div><strong>标准答案：</strong>${q.answer}</div>
        <div style="margin-top:6px;">${q.explanation}</div>
      </div>
    </div>`;
  }

  function renderTopicCard(topic, sec, mode) {
    const mastered = !!state.masteredTopics[topic.id];
    const priBadge =
      topic.priority === "must"
        ? `<span class="badge badge-must">🔴 必考/大题核心</span>`
        : topic.priority === "high"
        ? `<span class="badge badge-high">🟠 高频/易失分</span>`
        : `<span class="badge badge-core">🔵 基础主线</span>`;

    const showPlain = mode !== "traps";
    const showTeacher = topic.teacher && topic.teacher.length > 0;
    const showMethod = mode !== "traps" && topic.methodHtml;
    const showTraps = topic.trapsHtml;
    const showFigures = mode === "all" && topic.figures && topic.figures.length > 0;

    // Matching inline quizzes
    const relatedQuizzes = (topic.quizIds || [])
      .map((qid) => getData().quizzes.find((q) => q.id === qid))
      .filter(Boolean);

    let html = `<article class="topic-card ${mastered ? "is-mastered" : ""}" id="topic-${esc(topic.id)}">
      <div class="topic-head">
        <div class="topic-title-wrap">
          <h3 class="topic-title">${esc(topic.title)}</h3>
          ${priBadge}
          ${topic.pages ? `<span class="badge badge-page">PPT ${esc(topic.pages)}</span>` : ""}
          ${sec && state.search ? `<span class="badge badge-page">${esc(sec.shortTitle || sec.title)}</span>` : ""}
        </div>
        <button class="master-btn ${mastered ? "active" : ""}" data-master-id="${esc(topic.id)}">
          ${mastered ? "✅ 已搞懂" : "○ 标为已懂"}
        </button>
      </div>`;

    if (showPlain && topic.plainHtml) {
      html += `<div class="block block-plain">
        <div class="block-label">💡 一句人话讲透（到底在干嘛）</div>
        <div>${topic.plainHtml}</div>
      </div>`;
    }

    if (showTeacher && (mode !== "traps" || topic.priority === "must")) {
      html += `<div class="block block-teacher">
        <div class="block-label">🎙️ 伏露露老师怎么讲 & 考什么</div>
        ${topic.teacher
          .map(
            (q) => `<div class="quote-item">
          <div class="quote-meta">${esc(q.time)} · ${esc(q.tag)}</div>
          <div>${q.text}</div>
        </div>`
          )
          .join("")}
      </div>`;
    }

    if (showMethod) {
      html += `<div class="block block-method">
        <div class="block-label">🧭 90+ 拿分套路 / 公式条件 / 傻瓜步骤</div>
        <div>${topic.methodHtml}</div>
      </div>`;
    }

    if (showTraps) {
      html += `<div class="block block-trap">
        <div class="block-label">💣 考场踩坑预警 & 课件勘误</div>
        <div>${topic.trapsHtml}</div>
      </div>`;
    }

    if (showFigures) {
      html += `<div class="fig-grid">
        ${topic.figures
          .map(
            (f) => `<div class="fig-card" data-zoom-src="${esc(f.src)}" data-zoom-cap="${esc(f.caption)}">
          <img src="${esc(f.src)}" alt="${esc(f.caption)}" loading="lazy" />
          <div class="fig-cap">${esc(f.caption)}</div>
        </div>`
          )
          .join("")}
      </div>`;
    }

    if (mode !== "traps" && relatedQuizzes.length > 0) {
      html += `<div class="block block-quiz" style="margin-top:12px;">
        <div class="block-label">📝 对位真题 / 课后题自测（点开看人话秒杀）</div>
        ${relatedQuizzes.map(renderQuizCard).join("")}
      </div>`;
    }

    html += `</article>`;
    return html;
  }

  function renderOverview() {
    const { meta, sections, formulas, quizzes } = getData();
    const totalTopics = allTopics().length;
    const mustCount = allTopics().filter((x) => x.topic.priority === "must").length;

    let html = String.raw`<div class="hero-card">
      <h2>普通化学 B · 全学期人话版 90+ 期末通关工作台</h2>
      <p class="hero-sub">覆盖开学至今全部 <strong>第二章（物质结构）+ 第三章（热力学/平衡/速率）+ 第四章（电化学基础 4.1–4.5 含新 57 页 PPT）</strong>。不背干巴巴教材话术，每一块都直接拆成「人话直觉 → 伏露露老师原话考点 → 拿分套路/公式红线 → 真题课后题秒杀」。</p>
      <div class="stat-grid">
        <div class="stat-tile"><div class="k">总评权重（9月16日评分表）</div><div class="v">期末 50%</div><div class="s">期中 20% · 作业 20% · 考勤 10%</div></div>
        <div class="stat-tile"><div class="k">已整合全部核心考点</div><div class="v">${totalTopics} 块</div><div class="s">其中 🔴 老师点名必考/大题 ${mustCount} 块</div></div>
        <div class="stat-tile"><div class="k">公式与铁律速查</div><div class="v">${formulas.length} 条</div><div class="s">每条标清适用前提与单位红线</div></div>
        <div class="stat-tile"><div class="k">精选真题 + 课后题</div><div class="v">${quizzes.length} 题</div><div class="s">含 5 套历年真题 + 第四章全 17 题</div></div>
      </div>
      <div class="notice-banner">
        <strong>✅ 100% 完整资料核对完毕（截至 12 月 13 日）：</strong>已完整核对 <strong>13 份原课件（共 805 页）</strong>、<strong>9 月 16 日至 12 月 9 日全部 13 次回放录音字幕（含 12 月 9 日 144 分钟最新完整字幕）</strong>及 <strong>5 套历年真题</strong>！<strong>🔥 12 月 9 日伏老师最新剧透：</strong>期末最后一道压轴大题（约 12 分）很可能把「电化学 + 第六章沉淀溶解/配位平衡 + 第三章 $K^\ominus$」串起来考，全年级千人满分不到百人，正是冲 90+ 优秀的核心分水岭！
      </div>
      <div class="strategy-grid">
        <div class="strategy-card">
          <h3>🎯 第二章怎么拿满分（小题+简答）</h3>
          <ul>
            <li><strong>小题送分</strong>：4 个量子数合法性、Cr/Cu/Ag 排布例外、过渡金属离子先失 $ns$、$\sigma/\pi$ 计数、$\mathrm{O_3}$ 极性、分子间作用力类型、石墨 vs 金刚石。</li>
            <li><strong>大题/简答踩分</strong>：配合物「磁矩 $\to u \to$ 内外轨 $\to$ 杂化 $\to$ 构型 $\to$ 磁性」一条龙；离子极化简答背死 <strong>4 分（$\mathrm{FeCl_2/FeCl_3}$）与 6 分（$\mathrm{ZnI_2/CdI_2/HgI_2}$）</strong>踩分句式！</li>
          </ul>
        </div>
        <div class="strategy-card">
          <h3>🧮 第三章怎么稳拿 90+（计算大题主力）</h3>
          <ul>
            <li><strong>四大必考计算</strong>：① 盖斯定律与生成焓（$\Delta U, Q, W, \Delta H$）；② <strong>转向温度 $T_*=\Delta H/\Delta S$</strong> 与非标态 $\Delta_r G_m=\Delta_r G_m^\ominus + RT\ln J$；③ <strong>平衡常数 $K^\ominus$</strong>、ICE 转化率与范特霍夫换温；④ <strong>阿伦尼乌斯求 $E_a$ 与 $k$</strong>、控制变量求级数与 $k$ 单位。</li>
            <li><strong>单位红线</strong>：$R=8.314$ 考试不给；$\mathrm{kJ\to J}$、$^\circ\mathrm{C\to K}$、$p/p^\ominus(100\,\mathrm{kPa})$、算完 $\ln/\lg$ 别忘取指数！</li>
          </ul>
        </div>
        <div class="strategy-card">
          <h3>⚡ 第四章期末重头戏（电化学大题+概念）</h3>
          <ul>
            <li><strong>老师打包票 100% 必考</strong>：写电池符号（左负右正、盐桥双竖线、<strong>参与反应的 $\mathrm{H^+}$ 必写</strong>、注意非标态<strong>两极反转</strong>后别写反！）。</li>
            <li><strong>核心计算</strong>：单电极/整电池能斯特方程、$\Delta_r G_m^\ominus = -nFE^\ominus = -RT\ln K^\ominus$、<strong>金属电解分离默认判据 $c < 10^{-5}$</strong>（考试不给！）。</li>
            <li><strong>电解与腐蚀必考辨析</strong>：电解极化「阳抬高、阴压低」；食盐水析 $\mathrm{Cl_2}$ 因析氧超电势大；<strong>氧浓差腐蚀蚀缺氧处</strong>；白铁 vs 马口铁；牺牲阳极法被保护金属作阴极！</li>
          </ul>
        </div>
      </div>
    </div>`;

    // Quick section directory cards
    html += `<div class="hero-card">
      <h2 style="font-size:19px;">📚 章节直达（点任意小节直接开刷）</h2>
      <div class="strategy-grid">`;
    sections.forEach((sec) => {
      const total = (sec.topics || []).length;
      const must = (sec.topics || []).filter((t) => t.priority === "must").length;
      const done = (sec.topics || []).filter((t) => state.masteredTopics[t.id]).length;
      html += `<div class="strategy-card" style="cursor:pointer;" data-jump-sec="${esc(sec.id)}">
        <h3>${esc(sec.title)}</h3>
        <p style="margin-bottom:8px;">${esc(sec.summary)}</p>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <span class="badge badge-page">${total} 考点</span>
          ${must ? `<span class="badge badge-must">🔴 必考 ${must}</span>` : ""}
          <span class="badge badge-core">进度 ${done}/${total}</span>
        </div>
      </div>`;
    });
    html += `</div></div>`;

    return html;
  }

  function renderFormulasView() {
    const { formulas } = getData();
    const q = state.search.trim().toLowerCase();
    const filtered = formulas.filter((f) => {
      if (state.formulaChapter !== "all" && f.chapter !== state.formulaChapter) return false;
      if (q) {
        const hay = `${f.name} ${f.math} ${f.symbols} ${f.condition} ${f.trap} ${f.usage}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const chapters = [
      { id: "all", label: "全部公式" },
      { id: "ch2", label: "第二章 物质结构" },
      { id: "ch3", label: "第三章 热力学/平衡/速率" },
      { id: "ch4", label: "第四章 电化学" }
    ];

    let html = `<div class="section-banner">
      <div>
        <h2>🧮 全学期公式与适用条件速查表</h2>
        <div class="sec-meta">背公式不背前提条件 = 考场乱代公式扣大分。每一条都标清了「什么时候能用」和「单位红线」。</div>
      </div>
    </div>
    <div class="filter-bar">
      ${chapters
        .map(
          (c) => `<button class="chip ${state.formulaChapter === c.id ? "active" : ""}" data-fch="${c.id}">${c.label}</button>`
        )
        .join("")}
    </div>`;

    if (!filtered.length) {
      html += `<div class="empty-state">没有匹配的公式，换个关键词试试。</div>`;
      return html;
    }

    filtered.forEach((f) => {
      const chName = { ch2: "第二章", ch3: "第三章", ch4: "第四章" }[f.chapter] || "";
      html += `<div class="formula-card">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;align-items:center;">
          <strong style="font-size:16.5px;">${esc(f.name)}</strong>
          <div style="display:flex;gap:6px;">
            <span class="badge badge-core">${chName}</span>
            ${f.must ? `<span class="badge badge-must">🔴 必背</span>` : ""}
          </div>
        </div>
        <div class="formula-math">${f.math}</div>
        <div style="font-size:14px;color:var(--ink-secondary);">
          <p style="margin:4px 0;"><strong>符号含义：</strong>${f.symbols}</p>
          <p style="margin:4px 0;"><strong>✅ 适用前提：</strong>${f.condition}</p>
          <p style="margin:4px 0;color:var(--amber);"><strong>⚠️ 单位/易错红线：</strong>${f.trap}</p>
          ${f.usage ? `<p style="margin:4px 0;color:var(--green);"><strong>🎯 典型考法：</strong>${f.usage}</p>` : ""}
        </div>
      </div>`;
    });

    return html;
  }

  function renderQuizzesView() {
    const { quizzes } = getData();
    const qStr = state.search.trim().toLowerCase();
    const filtered = quizzes.filter((q) => {
      if (state.quizChapter !== "all" && q.chapter !== state.quizChapter) return false;
      if (state.quizType !== "all" && q.type !== state.quizType) return false;
      if (state.quizFilter === "wrong" && state.quizStatus[q.id] !== "wrong") return false;
      if (state.quizFilter === "todo" && state.quizStatus[q.id] === "ok") return false;
      if (qStr) {
        const hay = `${q.stem} ${(q.options || []).join(" ")} ${q.answer} ${q.explanation} ${q.source || ""}`.toLowerCase();
        if (!hay.includes(qStr)) return false;
      }
      return true;
    });

    const chs = [
      { id: "all", label: "全部章节" },
      { id: "ch2", label: "第二章" },
      { id: "ch3", label: "第三章" },
      { id: "ch4", label: "第四章（含新17题）" }
    ];
    const types = ["all", "判断", "选择", "简答/填空", "计算大题"];

    let html = `<div class="section-banner">
      <div>
        <h2>📝 真题 + 课后题自测刷题库（共 ${quizzes.length} 题）</h2>
        <div class="sec-meta">答案默认收起，先自己口算/判断再展开人话解析；错题点「易错待重刷」自动归集。</div>
      </div>
      <div class="sec-links">
        <button class="btn-sm" id="expand-all-quiz">展开当前全部解析</button>
        <button class="btn-sm" id="collapse-all-quiz">全部收起</button>
      </div>
    </div>
    <div class="filter-bar">
      ${chs.map((c) => `<button class="chip ${state.quizChapter === c.id ? "active" : ""}" data-qch="${c.id}">${c.label}</button>`).join("")}
    </div>
    <div class="filter-bar">
      ${types
        .map(
          (t) => `<button class="chip ${state.quizType === t ? "active" : ""}" data-qtype="${t}">${t === "all" ? "全部题型" : t}</button>`
        )
        .join("")}
      <button class="chip ${state.quizFilter === "todo" ? "active" : ""}" data-qflt="todo">只看未秒</button>
      <button class="chip ${state.quizFilter === "wrong" ? "active" : ""}" data-qflt="wrong">🔁 只看错题本</button>
    </div>`;

    if (!filtered.length) {
      html += `<div class="empty-state">当前筛选条件下没有题目（错题本空说明刷得不错，或者切回「全部」继续刷！）。</div>`;
      return html;
    }

    html += filtered.map(renderQuizCard).join("");
    return html;
  }

  function renderMainContent() {
    const container = document.getElementById("content-wrap");
    if (!container) return;
    const { sections } = getData();
    const query = state.search.trim().toLowerCase();

    let html = "";

    if (state.mode === "formulas") {
      html = renderFormulasView();
    } else if (state.mode === "quizzes") {
      html = renderQuizzesView();
    } else if (query) {
      // Global search across all sections
      const matches = [];
      sections.forEach((sec) => {
        (sec.topics || []).forEach((t) => {
          const hay = [
            t.title,
            t.pages,
            t.plainHtml,
            t.methodHtml,
            t.trapsHtml,
            (t.teacher || []).map((x) => `${x.time} ${x.tag} ${x.text}`).join(" ")
          ]
            .join(" ")
            .toLowerCase();
          if (hay.includes(query)) matches.push({ sec, topic: t });
        });
      });

      html = `<div class="section-banner">
        <div>
          <h2>🔍 全文搜索：“${esc(state.search)}”</h2>
          <div class="sec-meta">共找到 ${matches.length} 个相关考点卡片</div>
        </div>
      </div>`;
      if (!matches.length) {
        html += `<div class="empty-state">没有搜到“${esc(state.search)}”，试试换个简短关键词（如：极化、能斯特、转向温度、甘汞、超电势、马口铁、盐桥）。</div>`;
      } else {
        html += matches.map((m) => renderTopicCard(m.topic, m.sec, state.mode)).join("");
      }
    } else if (state.activeSection === "overview" && state.mode === "all") {
      html = renderOverview();
    } else {
      // Section view or global filtered must/traps view
      const targetSections =
        state.activeSection === "overview"
          ? sections
          : sections.filter((s) => s.id === state.activeSection);

      if (state.mode === "must") {
        html += `<div class="notice-banner">🔥 <strong>冲刺必考模式</strong>：当前仅展示标为「🔴 必考/大题核心」和「🟠 高频/易失分」的重点模块，考前快速过一遍就看这里！</div>`;
      } else if (state.mode === "traps") {
        html += `<div class="notice-banner">⚠️ <strong>考前排雷模式</strong>：当前只展示所有「💣 踩坑预警、单位/符号红线、判断题文字陷阱与课件勘误」，考前 10 分钟必刷！</div>`;
      }

      let renderedCount = 0;
      targetSections.forEach((sec) => {
        const topics = (sec.topics || []).filter((t) => {
          if (state.mode === "must") return t.priority === "must" || t.priority === "high";
          if (state.mode === "traps") return !!t.trapsHtml;
          return true;
        });
        if (!topics.length) return;
        renderedCount += topics.length;

        html += `<div class="section-banner">
          <div>
            <h2>${esc(sec.title)}</h2>
            <div class="sec-meta">${esc(sec.summary)}</div>
          </div>
          <div class="sec-links">
            ${sec.pptLabel ? `<span class="sec-pill">📄 ${esc(sec.pptLabel)}</span>` : ""}
            ${sec.replayLabel ? `<span class="sec-pill">🎙️ ${esc(sec.replayLabel)}</span>` : ""}
          </div>
        </div>`;
        html += topics.map((t) => renderTopicCard(t, sec, state.mode)).join("");
      });

      if (!renderedCount) {
        html += `<div class="empty-state">该小节在此过滤模式下没有条目，切换到「全部精讲」或左侧选其他小节查看。</div>`;
      }
    }

    container.innerHTML = html;
    bindDynamicEvents(container);
    renderMath(container);
  }

  function bindDynamicEvents(container) {
    // Master toggle
    container.querySelectorAll("[data-master-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-master-id");
        state.masteredTopics[id] = !state.masteredTopics[id];
        saveState(state);
        renderAll();
      });
    });

    // Overview jump to section
    container.querySelectorAll("[data-jump-sec]").forEach((card) => {
      card.addEventListener("click", () => {
        state.activeSection = card.getAttribute("data-jump-sec");
        state.mode = "all";
        saveState(state);
        renderAll();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    // Quiz toggle answer
    container.querySelectorAll(".quiz-item").forEach((item) => {
      const qid = item.getAttribute("data-quiz-id");
      const toggleBtn = item.querySelector(".toggle-ans-btn");
      const ans = item.querySelector(".quiz-answer");
      if (toggleBtn && ans) {
        toggleBtn.addEventListener("click", () => {
          const open = ans.classList.toggle("open");
          toggleBtn.textContent = open ? "🙈 收起解析" : "👁️ 展开答案与人话解析";
          if (open) renderMath(ans);
        });
      }
      item.querySelectorAll("[data-mark]").forEach((mbtn) => {
        mbtn.addEventListener("click", () => {
          const mark = mbtn.getAttribute("data-mark");
          state.quizStatus[qid] = state.quizStatus[qid] === mark ? "" : mark;
          saveState(state);
          updateProgressUI();
          item.querySelectorAll("[data-mark]").forEach((b) => {
            b.classList.toggle("active", b.getAttribute("data-mark") === state.quizStatus[qid]);
          });
        });
      });
    });

    // Formula chapter chips
    container.querySelectorAll("[data-fch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.formulaChapter = btn.getAttribute("data-fch");
        saveState(state);
        renderMainContent();
      });
    });

    // Quiz filters
    container.querySelectorAll("[data-qch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.quizChapter = btn.getAttribute("data-qch");
        saveState(state);
        renderMainContent();
      });
    });
    container.querySelectorAll("[data-qtype]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.quizType = btn.getAttribute("data-qtype");
        saveState(state);
        renderMainContent();
      });
    });
    container.querySelectorAll("[data-qflt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute("data-qflt");
        state.quizFilter = state.quizFilter === val ? "all" : val;
        saveState(state);
        renderMainContent();
      });
    });

    const expAll = container.querySelector("#expand-all-quiz");
    if (expAll) {
      expAll.addEventListener("click", () => {
        container.querySelectorAll(".quiz-answer").forEach((a) => {
          a.classList.add("open");
          renderMath(a);
        });
        container.querySelectorAll(".toggle-ans-btn").forEach((b) => (b.textContent = "🙈 收起解析"));
      });
    }
    const colAll = container.querySelector("#collapse-all-quiz");
    if (colAll) {
      colAll.addEventListener("click", () => {
        container.querySelectorAll(".quiz-answer").forEach((a) => a.classList.remove("open"));
        container.querySelectorAll(".toggle-ans-btn").forEach((b) => (b.textContent = "👁️ 展开答案与人话解析"));
      });
    }

    // Lightbox zoom
    container.querySelectorAll("[data-zoom-src]").forEach((card) => {
      card.addEventListener("click", () => {
        const lb = document.getElementById("lightbox");
        const img = document.getElementById("lightbox-img");
        const cap = document.getElementById("lightbox-cap");
        if (lb && img && cap) {
          img.src = card.getAttribute("data-zoom-src");
          cap.textContent = card.getAttribute("data-zoom-cap");
          lb.classList.add("open");
        }
      });
    });
  }

  function closeMobileSidebar() {
    document.getElementById("sidebar")?.classList.remove("open");
    document.getElementById("sidebar-backdrop")?.classList.remove("open");
  }

  function renderAll() {
    updateProgressUI();
    renderSidebar();
    renderTopModes();
    renderMainContent();
  }

  document.addEventListener("DOMContentLoaded", () => {
    // Top mode buttons
    document.querySelectorAll(".mode-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mode = btn.getAttribute("data-mode");
        saveState(state);
        renderAll();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    // Search
    const searchInput = document.getElementById("search-input");
    const searchClear = document.getElementById("search-clear");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.search = searchInput.value;
        if (searchClear) searchClear.classList.toggle("visible", !!state.search);
        renderMainContent();
      });
    }
    if (searchClear && searchInput) {
      searchClear.addEventListener("click", () => {
        searchInput.value = "";
        state.search = "";
        searchClear.classList.remove("visible");
        renderMainContent();
      });
    }

    // Mobile drawer
    document.getElementById("menu-btn")?.addEventListener("click", () => {
      document.getElementById("sidebar")?.classList.toggle("open");
      document.getElementById("sidebar-backdrop")?.classList.toggle("open");
    });
    document.getElementById("sidebar-backdrop")?.addEventListener("click", closeMobileSidebar);

    // Lightbox close
    const lb = document.getElementById("lightbox");
    document.getElementById("lightbox-close")?.addEventListener("click", () => lb?.classList.remove("open"));
    lb?.addEventListener("click", (e) => {
      if (e.target === lb) lb.classList.remove("open");
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") lb?.classList.remove("open");
    });

    renderAll();
  });
})();
