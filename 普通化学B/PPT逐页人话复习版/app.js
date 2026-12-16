(function () {
  const STORAGE_KEY = "tongji_chemB_slideflow_v2";

  const PDF_FILES = {
    d21a: "2.1 第二章 物质结构 原子结构与元素周期率.pdf",
    d21b: "2.1 第二章 物质结构 原子结构与元素周期率-末尾+习题.pdf",
    d22: "2.2 第二章 物质结构 化学键和分子结构-全.pdf",
    d23: "2.3 第二章 物质结构 分子的极性、分子间作用力和氢键.pdf",
    d24: "2.4 第二章 物质结构 晶体结构.pdf",
    d31: "3.1 第三章 化学反应的基本规律 基本概念和质量守恒、能量守恒.pdf",
    d32a: "3.2 第三章 化学反应的基本规律 熵增加与吉布斯自由能减少.pdf",
    d32b: "3.2 第三章 化学反应的基本规律 熵增加与吉布斯自由能减少-本节练习剩余部分内容.pdf",
    d33: "3.3 第三章 化学反应的基本规律 化学平衡.pdf",
    d34: "3.4 第三章 化学反应的基本规律 化学反应速率.pdf",
    d41: "4 第四章 电化学基础 基本概念 原电池 电极电势.pdf",
    d44: "4.4 第四章 电化学基础 电极电势应用 电解 金属的腐蚀与防护.pdf"
  };

  const UNIT_SPECS = [
    // 第二章 物质结构（324 页）
    {
      id: "u-21-1",
      chapter: "ch2",
      shortTitle: "2.1.1 原子模型与微观特征（p.1–33）",
      title: "第二章（1）· 原子模型演化、玻尔理论与微观粒子特征",
      parts: [{ deckId: "d21a", from: 1, to: 33 }],
      replayLabel: "09-16 / 09-23"
    },
    {
      id: "u-21-2",
      chapter: "ch2",
      shortTitle: "2.1.2 薛定谔方程与四量子数（p.34–68）",
      title: "第二章（2）· 薛定谔方程、四量子数、电子云与径向分布",
      parts: [{ deckId: "d21a", from: 34, to: 68 }],
      replayLabel: "09-23"
    },
    {
      id: "u-21-3",
      chapter: "ch2",
      shortTitle: "2.1.3–2.1.6 屏蔽、排布与周期律（p.69–113）",
      title: "第二章（3）· 屏蔽钻穿、核外电子排布与元素周期律",
      parts: [{ deckId: "d21a", from: 69, to: 113 }],
      replayLabel: "09-23 / 09-30"
    },
    {
      id: "u-21-4",
      chapter: "ch2",
      shortTitle: "2.1 补充 · 周期律末尾与习题（p.1–9）",
      title: "第二章（4）· 元素性质周期律末尾总结与本节习题",
      parts: [{ deckId: "d21b", from: 1, to: 9 }],
      replayLabel: "09-30"
    },
    {
      id: "u-22-1",
      chapter: "ch2",
      shortTitle: "2.2.1–2.2.2 离子键与共价键（p.1–38）",
      title: "第二章（5）· 离子键、晶格能与共价键价键理论",
      parts: [{ deckId: "d22", from: 1, to: 38 }],
      replayLabel: "09-30"
    },
    {
      id: "u-22-2",
      chapter: "ch2",
      shortTitle: "2.2.2 杂化轨道与分子构型（p.39–68）",
      title: "第二章（6）· 杂化轨道理论、不等性杂化与 π 键",
      parts: [{ deckId: "d22", from: 39, to: 68 }],
      replayLabel: "10-10"
    },
    {
      id: "u-22-3",
      chapter: "ch2",
      shortTitle: "2.2.3 配位化合物与磁性（p.69–112）",
      title: "第二章（7）· 配位化合物、内外轨杂化与自旋磁矩",
      parts: [{ deckId: "d22", from: 69, to: 112 }],
      replayLabel: "10-10"
    },
    {
      id: "u-23",
      chapter: "ch2",
      shortTitle: "2.3 分子极性、范德华力与氢键（p.1–36）",
      title: "第二章（8）· 分子极性、分子间作用力与氢键",
      parts: [{ deckId: "d23", from: 1, to: 36 }],
      replayLabel: "10-14"
    },
    {
      id: "u-24-1",
      chapter: "ch2",
      shortTitle: "2.4 (1) 四类晶体与混合晶体（p.1–31）",
      title: "第二章（9）· 四类基本晶体、石墨与混合型晶体",
      parts: [{ deckId: "d24", from: 1, to: 31 }],
      replayLabel: "10-14"
    },
    {
      id: "u-24-2",
      chapter: "ch2",
      shortTitle: "2.4 (2) 离子极化与习题（p.32–54）",
      title: "第二章（10）· 离子极化规律、熔点颜色与本节习题",
      parts: [{ deckId: "d24", from: 32, to: 54 }],
      replayLabel: "10-21"
    },

    // 第三章 化学反应的基本规律（241 页）
    {
      id: "u-31-1",
      chapter: "ch3",
      shortTitle: "3.1 (1) 热力学概念与第一定律（p.1–45）",
      title: "第三章（1）· 体系与相、反应进度、功热与第一定律",
      parts: [{ deckId: "d31", from: 1, to: 45 }],
      replayLabel: "10-21 / 10-28"
    },
    {
      id: "u-31-2",
      chapter: "ch3",
      shortTitle: "3.1 (2) 反应热效应与盖斯定律（p.46–78）",
      title: "第三章（2）· 恒容/恒压反应热、焓、盖斯定律与生成焓",
      parts: [{ deckId: "d31", from: 46, to: 78 }],
      replayLabel: "10-28"
    },
    {
      id: "u-32-1",
      chapter: "ch3",
      shortTitle: "3.2 (1) 自发过程与熵增加原理（p.1–31）",
      title: "第三章（3）· 自发过程、热力学第二定律与熵变计算",
      parts: [{ deckId: "d32a", from: 1, to: 31 }],
      replayLabel: "10-28 / 11-04"
    },
    {
      id: "u-32-2",
      chapter: "ch3",
      shortTitle: "3.2 (2) 吉布斯自由能与转向温度（p.32–58+补）",
      title: "第三章（4）· 吉布斯自由能判据、转向温度与补充练习",
      parts: [
        { deckId: "d32a", from: 32, to: 58 },
        { deckId: "d32b", from: 1, to: 2, labelPrefix: "补 p." }
      ],
      replayLabel: "11-04 / 11-11"
    },
    {
      id: "u-33",
      chapter: "ch3",
      shortTitle: "3.3 化学平衡与平衡移动（p.1–42）",
      title: "第三章（5）· 标准平衡常数、非标判据与平衡移动",
      parts: [{ deckId: "d33", from: 1, to: 42 }],
      replayLabel: "11-11"
    },
    {
      id: "u-34-1",
      chapter: "ch3",
      shortTitle: "3.4 (1) 速率概念与碰撞/过渡态（p.1–23）",
      title: "第三章（6）· 反应速率定义、碰撞理论与过渡态能垒",
      parts: [{ deckId: "d34", from: 1, to: 23 }],
      replayLabel: "11-11 / 11-18"
    },
    {
      id: "u-34-2",
      chapter: "ch3",
      shortTitle: "3.4 (2) 速率方程、阿伦尼乌斯与催化（p.24–61）",
      title: "第三章（7）· 基元反应、反应级数、阿伦尼乌斯与催化",
      parts: [{ deckId: "d34", from: 24, to: 61 }],
      replayLabel: "11-18"
    },

    // 第四章 电化学基础（133 页）
    {
      id: "u-41-1",
      chapter: "ch4",
      shortTitle: "4.1–4.2 氧化还原配平与原电池（p.1–33）",
      title: "第四章（1）· 氧化还原配平、原电池结构与电池符号",
      parts: [{ deckId: "d41", from: 1, to: 33 }],
      replayLabel: "11-18 / 12-02"
    },
    {
      id: "u-41-2",
      chapter: "ch4",
      shortTitle: "4.3 电极电势、能斯特与 ΔG（p.34–76）",
      title: "第四章（2）· 电极电势、能斯特方程与热力学桥接",
      parts: [{ deckId: "d41", from: 34, to: 76 }],
      replayLabel: "12-02"
    },
    {
      id: "u-44-1",
      chapter: "ch4",
      shortTitle: "4.4 电极电势应用与电解极化（p.1–39）",
      title: "第四章（3）· 电解池、电极极化、析出顺序与金属分离",
      parts: [{ deckId: "d44", from: 1, to: 39 }],
      replayLabel: "12-09"
    },
    {
      id: "u-44-2",
      chapter: "ch4",
      shortTitle: "4.5 金属的腐蚀与防护（p.40–57）",
      title: "第四章（4）· 析氢/吸氧/氧浓差腐蚀与电化学防护",
      parts: [{ deckId: "d44", from: 40, to: 57 }],
      replayLabel: "12-09"
    }
  ];

  function loadState() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {};
    } catch (e) {
      return {};
    }
  }

  function saveState(st) {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          view: st.view,
          sidebarHidden: st.sidebarHidden,
          filter: st.filter,
          formulaChapter: st.formulaChapter
        })
      );
    } catch (e) {}
  }

  const state = Object.assign(
    {
      view: "u-21-1",
      sidebarHidden: false,
      search: "",
      searchLimit: 60,
      filter: "all", // all | key | practice
      formulaChapter: "all"
    },
    loadState()
  );
  state.search = "";
  state.searchLimit = 60;

  let cachedUnits = null;
  let lbItems = [];
  let lbIdx = -1;

  function pad3(n) {
    return String(n).padStart(3, "0");
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Strip decorative colorful emojis while keeping technical symbols clean
  const DECOR_EMOJI_RE = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\uFE0F]/gu;
  function cleanText(str) {
    return String(str || "")
      .replace(/✅/g, "✓")
      .replace(/❌/g, "×")
      .replace(DECOR_EMOJI_RE, "")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  function cleanHtml(html) {
    return String(html || "")
      .replace(/✅/g, "✓")
      .replace(/❌/g, "×")
      .replace(DECOR_EMOJI_RE, "");
  }

  function pdfHref(deckId, pageNum) {
    const file = PDF_FILES[deckId];
    if (!file) return "";
    return `../课件/${encodeURIComponent(file)}#page=${pageNum || 1}`;
  }

  function buildUnits() {
    if (cachedUnits) return cachedUnits;
    const pagesByDeck = (window.PPT_APP && window.PPT_APP.pagesByDeck) || {};
    cachedUnits = UNIT_SPECS.map((spec) => {
      const slides = [];
      spec.parts.forEach((part) => {
        const arr = pagesByDeck[part.deckId] || [];
        const prefix = part.labelPrefix || "p.";
        arr.forEach((p) => {
          if (p.page >= part.from && p.page <= part.to) {
            slides.push({
              id: `${part.deckId}-p${pad3(p.page)}`,
              deckId: part.deckId,
              page: p.page,
              pageLabel: `${prefix}${p.page}`,
              src: `slides/${part.deckId}/p${pad3(p.page)}.jpg`,
              title: cleanText(p.title),
              level: p.level || "core",
              kind: p.kind || "concept",
              lecture: p.lecture || "",
              plain: cleanHtml(p.plain),
              teacher: cleanHtml(p.teacher),
              exam: cleanHtml(p.exam),
              trap: cleanHtml(p.trap)
            });
          }
        });
      });

      const primary = spec.parts[0];
      const pdfFile = PDF_FILES[primary.deckId] || "";
      const hasExtra = spec.parts.length > 1;
      const rangeStr = hasExtra
        ? `p.${primary.from}–${primary.to}，含补充练习 ${slides.length - (primary.to - primary.from + 1)} 页，共 ${slides.length} 页`
        : `p.${primary.from}–${primary.to}，${slides.length} 页`;

      return {
        id: spec.id,
        chapter: spec.chapter,
        shortTitle: spec.shortTitle,
        title: spec.title,
        deckId: primary.deckId,
        firstPage: primary.from,
        pdfFile,
        pptLabel: `${pdfFile}（${rangeStr}）`,
        replayLabel: spec.replayLabel ? `回放 ${spec.replayLabel}` : "",
        slides
      };
    });
    return cachedUnits;
  }

  function getFormulas() {
    return (window.CHEM_DATA && window.CHEM_DATA.formulas) || [];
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

  function renderSidebar() {
    const nav = document.getElementById("sidebar-nav");
    if (!nav) return;
    const units = buildUnits();

    const groups = [
      { key: "ch2", label: "第二章 物质结构" },
      { key: "ch3", label: "第三章 化学反应规律" },
      { key: "ch4", label: "第四章 电化学基础" }
    ];

    let html = `<div class="nav-group">
      <div class="nav-group-label">总览与速查</div>
      <button class="nav-btn ${state.view === "overview" ? "active" : ""}" data-view="overview">考前说明与全书目录</button>
      <button class="nav-btn ${state.view === "formulas" ? "active" : ""}" data-view="formulas">常用公式速查</button>
      <button class="nav-btn ${state.view === "traps" ? "active" : ""}" data-view="traps">易错点与课件勘误</button>
    </div>`;

    groups.forEach((g) => {
      const list = units.filter((u) => u.chapter === g.key);
      if (!list.length) return;
      html += `<div class="nav-group"><div class="nav-group-label">${g.label}</div>`;
      list.forEach((u) => {
        html += `<button class="nav-btn ${state.view === u.id ? "active" : ""}" data-view="${esc(u.id)}">${esc(u.shortTitle)}</button>`;
      });
      html += `</div>`;
    });

    nav.innerHTML = html;
    nav.querySelectorAll("[data-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.view = btn.getAttribute("data-view");
        state.search = "";
        state.searchLimit = 60;
        const inp = document.getElementById("search-input");
        if (inp) inp.value = "";
        saveState(state);
        closeMobileSidebar();
        renderAll();
        window.scrollTo({ top: 0, behavior: "instant" });
      });
    });
  }

  function renderTopbar() {
    const shell = document.getElementById("app-shell");
    const crumb = document.getElementById("topbar-crumb");
    const right = document.getElementById("topbar-right");
    const units = buildUnits();

    if (shell) shell.classList.toggle("sidebar-hidden", !!state.sidebarHidden);

    if (state.search.trim()) {
      if (crumb) crumb.textContent = `搜索：${state.search.trim()}`;
      if (right) right.innerHTML = "";
      return;
    }

    if (state.view === "overview") {
      if (crumb) crumb.textContent = "考前说明与全书目录";
      if (right) right.innerHTML = "";
    } else if (state.view === "formulas") {
      if (crumb) crumb.textContent = "常用公式速查";
      if (right) right.innerHTML = "";
    } else if (state.view === "traps") {
      if (crumb) crumb.textContent = "易错点与课件勘误";
      if (right) right.innerHTML = "";
    } else {
      const u = units.find((x) => x.id === state.view) || units[0];
      if (crumb) crumb.textContent = u ? u.title : "普通化学 B";
      if (right) {
        const href = u ? pdfHref(u.deckId, u.firstPage) : "";
        right.innerHTML = href
          ? `<a href="${esc(href)}" target="_blank" rel="noopener">原版 PDF</a>`
          : "";
      }
    }
  }

  function slideTag(s) {
    const isPractice = s.kind === "example" || s.kind === "exercise";
    if (s.level === "must") {
      const text = s.kind === "exercise" ? "重点习题" : s.kind === "example" ? "重点例题" : "重点精讲";
      return `<span class="level-tag level-key">${text}</span>`;
    }
    if (s.level === "skip") {
      return `<span class="level-tag level-brief">过渡 / 略看</span>`;
    }
    if (isPractice) {
      return `<span class="level-tag level-sub">${s.kind === "exercise" ? "习题" : "例题"}</span>`;
    }
    return "";
  }

  function renderSlideEntry(s, idx, unitLabel) {
    const isBrief = s.level === "skip";
    const isPractice = s.kind === "example" || s.kind === "exercise";
    const cap = `${unitLabel ? unitLabel + " · " : ""}${s.pageLabel} ${s.title}`.trim();

    let html = `<article class="slide-entry ${isBrief ? "is-brief" : ""}" id="slide-${esc(s.id)}">
      <div class="slide-head">
        <h2 class="slide-head-title"><span class="slide-page-num">${esc(s.pageLabel)}</span>${esc(s.title)}</h2>
        ${slideTag(s)}
      </div>
      <div class="slide-frame">
        <img src="${esc(s.src)}" alt="${esc(cap)}" loading="${idx < 2 ? "eager" : "lazy"}" data-zoom-idx="${idx}" data-zoom-src="${esc(s.src)}" data-zoom-cap="${esc(cap)}" />
      </div>`;

    if (s.plain) {
      html += `<div class="slide-explain">${s.plain}</div>`;
    }

    if (s.exam) {
      if (isPractice) {
        html += `<div class="example-card">
          <div class="example-meta">${s.kind === "exercise" ? "本节习题" : "课堂例题"} · ${esc(s.pageLabel)}</div>
          <details class="example-details">
            <summary>查看解答与步骤</summary>
            <div class="example-sol">${s.exam}</div>
          </details>
        </div>`;
      } else {
        html += `<div class="slide-exam">
          <div class="slide-sub-label">考法要点</div>
          <div>${s.exam}</div>
        </div>`;
      }
    }

    if (s.trap) {
      html += `<div class="slide-note">
        <div class="note-title">易错与勘误</div>
        <div>${s.trap}</div>
      </div>`;
    }

    if (s.teacher) {
      html += `<div class="slide-teacher">
        <div class="teacher-time">${s.lecture ? `伏露露 · ${esc(s.lecture)}` : "伏露露课堂提示"}</div>
        <div>${s.teacher}</div>
      </div>`;
    }

    html += `</article>`;
    return html;
  }

  function renderUnit(unitId) {
    const units = buildUnits();
    let idx = units.findIndex((u) => u.id === unitId);
    if (idx < 0) idx = 0;
    const u = units[idx];
    if (!u) return `<div class="empty-note">未找到对应章节。</div>`;

    const allSlides = u.slides || [];
    const keyCount = allSlides.filter((s) => s.level === "must").length;
    const practiceCount = allSlides.filter((s) => s.kind === "example" || s.kind === "exercise").length;

    let activeFilter = state.filter;
    if (activeFilter === "practice" && practiceCount === 0) activeFilter = "all";

    const shown = allSlides.filter((s) => {
      if (activeFilter === "key") return s.level === "must";
      if (activeFilter === "practice") return s.kind === "example" || s.kind === "exercise";
      return true;
    });

    const prev = idx > 0 ? units[idx - 1] : null;
    const next = idx < units.length - 1 ? units[idx + 1] : null;

    let html = `<div class="page-header">
      <h1>${esc(u.title)}</h1>
      <div class="page-meta">${esc(u.pptLabel)}${u.replayLabel ? ` · ${esc(u.replayLabel)}` : ""}</div>
      <div class="unit-toolbar">
        <div class="filter-row">
          <button class="filter-btn ${activeFilter === "all" ? "active" : ""}" type="button" data-slide-filter="all">全部页面（${allSlides.length} 页）</button>
          <button class="filter-btn ${activeFilter === "key" ? "active" : ""}" type="button" data-slide-filter="key">仅看重点页（${keyCount} 页）</button>
          ${practiceCount > 0 ? `<button class="filter-btn ${activeFilter === "practice" ? "active" : ""}" type="button" data-slide-filter="practice">仅看例题/习题（${practiceCount} 页）</button>` : ""}
        </div>
      </div>
      <details class="toc-inline">
        <summary>本节逐页速跳（共 ${shown.length} 页）</summary>
        <div class="toc-jump-list">
          ${shown
            .map(
              (s) =>
                `<a href="#slide-${esc(s.id)}" class="${s.level === "must" ? "is-key" : s.level === "skip" ? "is-brief" : ""}">${esc(s.pageLabel)} ${esc(s.title)}</a>`
            )
            .join("")}
        </div>
      </details>
    </div>`;

    if (!shown.length) {
      html += `<div class="empty-note">当前筛选条件下没有页面，可切回“全部页面”。</div>`;
    } else {
      html += shown.map((s, i) => renderSlideEntry(s, i, u.shortTitle)).join("");
    }

    html += `<div class="sec-footer">
      <div>${prev ? `<button class="btn-ghost" type="button" data-jump-view="${esc(prev.id)}">上一节：${esc(prev.shortTitle)}</button>` : ""}</div>
      <div>${next ? `<button class="btn-ghost" type="button" data-jump-view="${esc(next.id)}">下一节：${esc(next.shortTitle)}</button>` : ""}</div>
    </div>`;

    return html;
  }

  function renderOverview() {
    const units = buildUnits();
    const totalSlides = units.reduce((acc, u) => acc + u.slides.length, 0);
    const totalKey = units.reduce((acc, u) => acc + u.slides.filter((s) => s.level === "must").length, 0);

    return `<div class="page-header">
      <h1>普通化学 B · 考前说明与全书目录</h1>
      <div class="page-meta">授课教师：伏露露 · 已覆盖第 2–4 章全部 12 份课件共 ${totalSlides} 页原图（标定重点页 ${totalKey} 页，同步至 2026-12-09 第 13 讲）</div>
    </div>

    <div class="doc-section" style="margin-top:0;">
      <div class="doc-label">考试安排与基本要求</div>
      <div class="doc-body">
        <ul>
          <li><strong>考试时间与考场</strong>：2027-01-07 13:30–15:30，博楼B316。</li>
          <li><strong>总评构成</strong>：期末 50% + 期中 20% + 作业 20% + 考勤 10%（线上平行阅卷，书写规范与结论句式直接对应踩分点）。</li>
          <li><strong>必背常数与默认判据</strong>：试卷不提供气体常数 $R = 8.314\\,\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$、法拉第常数 $F = 96485\\,\\mathrm{C\\cdot mol^{-1}}$ 及金属电解分离完全默认判据 $c < 10^{-5}\\,\\mathrm{mol\\cdot L^{-1}}$，须提前记牢。</li>
          <li><strong>配套刷题入口</strong>：如需按专题集中刷 74 道历年真题与课后题，可在顶部标签切换至「期末 90+ 冲刺与 74 题自测」。</li>
        </ul>
      </div>
    </div>

    <div class="doc-section">
      <div class="doc-label">各章核心提分抓手</div>
      <div class="doc-body">
        <ul>
          <li><strong>第二章 物质结构</strong>：四量子数合法性、$\\mathrm{Cr/Cu/Ag}$ 与过渡金属离子排布、杂化构型与键角比较、配合物“磁矩 $\\to u \\to$ 内外轨 $\\to$ 杂化 $\\to$ 构型”、石墨 vs 金刚石、离子极化对熔点/溶解度/颜色的影响。</li>
          <li><strong>第三章 化学反应规律</strong>：恒外压功与 $\\Delta H/\\Delta U$ 单位换算、盖斯定律与生成焓、转向温度 $T_* = \\Delta H/\\Delta S$ 与非标态 $\\Delta_r G_m = \\Delta_r G_m^\\ominus + RT\\ln J$、标准平衡常数 $K^\\ominus$ 与范特霍夫换温、控制变量求反应级数与阿伦尼乌斯求 $E_a$。</li>
          <li><strong>第四章 电化学基础</strong>：原电池符号（左负右正、盐桥双竖线、参与半反应的 $\\mathrm{H^+}$ 必写、注意两极反转）、单电极（$+$）与整电池（$-$）能斯特方程、$\\Delta_r G_m^\\ominus = -nFE^\\ominus = -RT\\ln K^\\ominus$、电解极化“阳抬高阴压低”与分离判据、氧浓差腐蚀与牺牲阳极防护。</li>
        </ul>
      </div>
    </div>

    <div class="doc-section">
      <div class="doc-label">全书逐页讲义目录（按原课件顺序排列）</div>
      <div class="doc-body">
        <table class="nice-table">
          <thead><tr><th>单元</th><th style="white-space:nowrap;">页数</th><th style="white-space:nowrap;">重点</th><th>对应课件与回放</th></tr></thead>
          <tbody>
            ${units
              .map((u) => {
                const kCount = u.slides.filter((s) => s.level === "must").length;
                return `<tr>
                  <td><a href="#${esc(u.id)}" data-jump-view="${esc(u.id)}">${esc(u.title)}</a></td>
                  <td style="white-space:nowrap;">${u.slides.length} 页</td>
                  <td style="white-space:nowrap;">${kCount} 页</td>
                  <td>${esc(u.pptLabel)}${u.replayLabel ? ` · ${esc(u.replayLabel)}` : ""}</td>
                </tr>`;
              })
              .join("")}
          </tbody>
        </table>
      </div>
    </div>`;
  }

  function renderFormulas() {
    const formulas = getFormulas();
    const tabs = [
      { id: "all", label: "全部" },
      { id: "ch2", label: "第二章" },
      { id: "ch3", label: "第三章" },
      { id: "ch4", label: "第四章" }
    ];
    const chNames = { ch2: "第二章", ch3: "第三章", ch4: "第四章" };
    const list = formulas.filter(
      (f) => state.formulaChapter === "all" || f.chapter === state.formulaChapter
    );

    return `<div class="page-header">
      <h1>常用公式速查</h1>
      <div class="page-meta">全学期 ${formulas.length} 条核心公式、适用前提与单位红线</div>
    </div>
    <div class="filter-row" style="margin-bottom:20px;">
      ${tabs
        .map(
          (t) =>
            `<button class="filter-btn ${state.formulaChapter === t.id ? "active" : ""}" type="button" data-fch="${t.id}">${t.label}</button>`
        )
        .join("")}
    </div>
    ${list
      .map(
        (f) => `<div class="formula-row">
          <div class="formula-title">${esc(cleanText(f.name))}<span>${chNames[f.chapter] || ""}</span></div>
          <div class="formula-math">${f.math}</div>
          <div class="formula-meta">
            <p><strong>符号：</strong>${cleanHtml(f.symbols)}</p>
            <p><strong>条件：</strong>${cleanHtml(f.condition)}</p>
            <p class="formula-warn"><strong>注意：</strong>${cleanHtml(f.trap)}</p>
          </div>
        </div>`
      )
      .join("")}`;
  }

  function renderTraps() {
    const units = buildUnits();
    let totalTraps = 0;
    units.forEach((u) => {
      totalTraps += u.slides.filter((s) => s.trap && s.trap.trim()).length;
    });

    let html = `<div class="page-header">
      <h1>易错点与课件勘误汇总</h1>
      <div class="page-meta">集中汇总全书 ${totalTraps} 页易混淆概念、计算红线与课件印错，点击标题可直接跳至原课件页</div>
    </div>`;

    units.forEach((u) => {
      const items = u.slides.filter((s) => s.trap && s.trap.trim());
      if (!items.length) return;
      html += `<div class="doc-section" style="margin-bottom:28px;">
        <div class="doc-label" style="border-bottom:1px solid #e4e4e7;padding-bottom:6px;margin-bottom:12px;">
          <a href="#${esc(u.id)}" data-jump-view="${esc(u.id)}">${esc(u.title)}</a>
        </div>`;
      items.forEach((s) => {
        html += `<div style="margin-bottom:14px;">
          <div style="font-size:14px;font-weight:600;margin-bottom:4px;">
            <a href="#slide-${esc(s.id)}" data-jump-unit="${esc(u.id)}" data-jump-slide="${esc(s.id)}">${esc(s.pageLabel)} · ${esc(s.title)}</a>
          </div>
          <div class="slide-note" style="margin-top:4px;">${s.trap}</div>
        </div>`;
      });
      html += `</div>`;
    });
    return html;
  }

  function renderSearch(q) {
    const units = buildUnits();
    const ql = q.toLowerCase();
    const hits = [];
    units.forEach((u) => {
      u.slides.forEach((s) => {
        const hay = [u.title, s.pageLabel, s.title, s.plain, s.exam, s.trap, s.teacher, s.lecture]
          .join(" ")
          .toLowerCase();
        if (hay.includes(ql)) hits.push({ unit: u, slide: s });
      });
    });

    const visible = hits.slice(0, state.searchLimit);
    let html = `<div class="page-header">
      <h1>搜索：${esc(q)}</h1>
      <div class="page-meta">在全书 698 页中找到 ${hits.length} 页相关课件${hits.length > visible.length ? `（当前展示前 ${visible.length} 页）` : ""}</div>
    </div>`;

    if (!hits.length) {
      html += `<div class="empty-note">未找到匹配页面，可尝试搜索：量子数、极化、杂化、配合物、盖斯、转向温度、能斯特、盐桥、超电势、氧浓差。</div>`;
      return html;
    }

    html += visible.map((h, i) => renderSlideEntry(h.slide, i, h.unit.shortTitle)).join("");

    if (hits.length > visible.length) {
      html += `<div class="search-more-wrap">
        <button class="btn-ghost" type="button" id="load-more-search">展开剩余 ${hits.length - visible.length} 页匹配结果</button>
      </div>`;
    }
    return html;
  }

  function renderReader() {
    const el = document.getElementById("reader");
    if (!el) return;

    const q = state.search.trim();
    if (q) {
      el.innerHTML = renderSearch(q);
    } else if (state.view === "overview") {
      el.innerHTML = renderOverview();
    } else if (state.view === "formulas") {
      el.innerHTML = renderFormulas();
    } else if (state.view === "traps") {
      el.innerHTML = renderTraps();
    } else {
      el.innerHTML = renderUnit(state.view);
    }

    bindReaderEvents(el);
    renderMath(el);
  }

  function jumpToSlide(unitId, slideId) {
    state.view = unitId;
    state.filter = "all";
    state.search = "";
    const inp = document.getElementById("search-input");
    if (inp) inp.value = "";
    saveState(state);
    renderAll();
    const target = document.getElementById(`slide-${slideId}`);
    if (target) {
      target.scrollIntoView({ behavior: "instant", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function bindReaderEvents(container) {
    container.querySelectorAll("[data-jump-view]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        state.view = el.getAttribute("data-jump-view");
        state.search = "";
        state.searchLimit = 60;
        const inp = document.getElementById("search-input");
        if (inp) inp.value = "";
        saveState(state);
        renderAll();
        window.scrollTo({ top: 0, behavior: "instant" });
      });
    });

    container.querySelectorAll("[data-jump-slide]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        jumpToSlide(el.getAttribute("data-jump-unit"), el.getAttribute("data-jump-slide"));
      });
    });

    container.querySelectorAll("[data-slide-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filter = btn.getAttribute("data-slide-filter");
        saveState(state);
        renderReader();
      });
    });

    container.querySelectorAll("[data-fch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.formulaChapter = btn.getAttribute("data-fch");
        saveState(state);
        renderReader();
      });
    });

    const loadMore = container.querySelector("#load-more-search");
    if (loadMore) {
      loadMore.addEventListener("click", () => {
        state.searchLimit = 9999;
        renderReader();
      });
    }

    const zoomImgs = Array.from(container.querySelectorAll("[data-zoom-src]"));
    lbItems = zoomImgs.map((img) => ({
      src: img.getAttribute("data-zoom-src"),
      cap: img.getAttribute("data-zoom-cap") || ""
    }));
    zoomImgs.forEach((img, idx) => {
      img.addEventListener("click", () => openLightboxAt(idx));
    });

    container.querySelectorAll("details.example-details").forEach((det) => {
      det.addEventListener("toggle", () => {
        if (det.open) renderMath(det);
      });
    });
  }

  function updateLightbox() {
    const item = lbItems[lbIdx];
    const img = document.getElementById("lightbox-img");
    const c = document.getElementById("lightbox-cap");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");
    if (!item || !img || !c) return;
    img.src = item.src;
    c.textContent = item.cap;
    if (prevBtn) prevBtn.disabled = lbIdx <= 0;
    if (nextBtn) nextBtn.disabled = lbIdx >= lbItems.length - 1;
  }

  function openLightboxAt(idx) {
    if (!lbItems.length) return;
    lbIdx = Math.max(0, Math.min(lbItems.length - 1, idx));
    updateLightbox();
    const lb = document.getElementById("lightbox");
    if (lb) {
      lb.classList.add("open");
      lb.setAttribute("aria-hidden", "false");
    }
  }

  function stepLightbox(delta) {
    if (lbIdx < 0) return;
    const next = lbIdx + delta;
    if (next >= 0 && next < lbItems.length) {
      lbIdx = next;
      updateLightbox();
    }
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (lb) {
      lb.classList.remove("open");
      lb.setAttribute("aria-hidden", "true");
    }
    lbIdx = -1;
  }

  function closeMobileSidebar() {
    document.getElementById("sidebar")?.classList.remove("open");
    document.getElementById("sidebar-backdrop")?.classList.remove("open");
  }

  function renderAll() {
    renderSidebar();
    renderTopbar();
    renderReader();
  }

  document.addEventListener("DOMContentLoaded", () => {
    const toggleBtn = document.getElementById("toggle-sidebar-btn");
    toggleBtn?.addEventListener("click", () => {
      if (window.innerWidth <= 860) {
        document.getElementById("sidebar")?.classList.toggle("open");
        document.getElementById("sidebar-backdrop")?.classList.toggle("open");
      } else {
        state.sidebarHidden = !state.sidebarHidden;
        saveState(state);
        renderTopbar();
      }
    });

    document.getElementById("sidebar-backdrop")?.addEventListener("click", closeMobileSidebar);

    const searchInp = document.getElementById("search-input");
    let searchTimer = null;
    searchInp?.addEventListener("input", (e) => {
      const val = e.target.value;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        state.search = val;
        state.searchLimit = 60;
        renderTopbar();
        renderReader();
      }, 120);
    });

    document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
    document.getElementById("lightbox-prev")?.addEventListener("click", () => stepLightbox(-1));
    document.getElementById("lightbox-next")?.addEventListener("click", () => stepLightbox(1));
    document.getElementById("lightbox")?.addEventListener("click", (e) => {
      if (e.target.id === "lightbox") closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (lbIdx >= 0) {
        if (e.key === "Escape") closeLightbox();
        else if (e.key === "ArrowLeft") stepLightbox(-1);
        else if (e.key === "ArrowRight") stepLightbox(1);
      }
    });

    renderAll();
  });
})();
