(function () {
  const STORAGE_KEY = "tongji_control_slideflow_v3";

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
      view: "u-ch6-1",
      sidebarHidden: false,
      search: "",
      onlyKey: false,
      formulaChapter: "all"
    },
    loadState()
  );
  state.search = "";
  (function applyUrlView() {
    try {
      const sp = new URLSearchParams(window.location.search);
      const qv = sp.get("view") || (window.location.hash ? window.location.hash.slice(1) : "");
      if (qv && /^(overview|formulas|traps|u-(?:ch[0-9-]+|hw-ch[0-9]+|class-[0-9]+|exam))$/.test(qv)) {
        state.view = qv;
      }
      if (sp.get("sidebar") === "0") {
        state.sidebarHidden = true;
      }
    } catch (e) {}
  })();

  function getData() {
    const d = window.CTRL_DATA || {};
    return {
      meta: d.meta || {},
      decks: d.decks || {},
      units: window.CTRL_PAGES || [],
      formulas: d.formulas || [],
      quizzes: d.quizzes || []
    };
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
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
    const { units } = getData();

    const groups = [
      { key: "ch1", label: "第一章 绪论" },
      { key: "ch2", label: "第二章 数学模型与框图" },
      { key: "ch3", label: "第三章 时域分析" },
      { key: "ch5", label: "第五章 频域分析" },
      { key: "ch6", label: "第六章 综合与校正" },
      { key: "class_ex", label: "课堂板书与补充例题" },
      { key: "hw", label: "课后作业精讲（1–6 章）" },
      { key: "exam", label: "往年期末真题与纠错" }
    ];

    let html = `<div class="nav-group">
      <div class="nav-group-label">考前与速查</div>
      <a class="nav-btn" href="../%E5%9B%9E%E6%94%BE%E7%AC%94%E8%AE%B0/2026-12-28_%E7%AC%AC25%E8%AE%B2_%E5%A4%8D%E5%90%88%E6%A0%A1%E6%AD%A3%E4%B8%8E%E6%9C%9F%E6%9C%AB%E5%88%92%E9%87%8D%E7%82%B9.html">12 月 28 日老师划重点</a>
      <button class="nav-btn ${state.view === "overview" ? "active" : ""}" data-view="overview">考前硬规则与红黑榜</button>
      <button class="nav-btn ${state.view === "formulas" ? "active" : ""}" data-view="formulas">拉氏变换与公式速查</button>
      <button class="nav-btn ${state.view === "traps" ? "active" : ""}" data-view="traps">易错点与课件勘误</button>
    </div>`;

    groups.forEach((g) => {
      const list = units.filter((u) => u.chapter === g.key);
      if (!list.length) return;
      html += `<div class="nav-group"><div class="nav-group-label">${g.label}</div>`;
      list.forEach((u) => {
        html += `<button class="nav-btn ${state.view === u.id ? "active" : ""}" data-view="${esc(u.id)}">${esc(u.shortTitle || u.title)}</button>`;
      });
      html += `</div>`;
    });

    nav.innerHTML = html;
    nav.querySelectorAll("[data-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.view = btn.getAttribute("data-view");
        state.search = "";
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
    const { units, decks } = getData();

    if (shell) shell.classList.toggle("sidebar-hidden", !!state.sidebarHidden);

    if (state.search.trim()) {
      if (crumb) crumb.textContent = `搜索：${state.search.trim()}`;
      if (right) right.innerHTML = "";
      return;
    }

    if (state.view === "overview") {
      if (crumb) crumb.textContent = "考前硬规则与红黑榜";
      if (right) right.innerHTML = "";
    } else if (state.view === "formulas") {
      if (crumb) crumb.textContent = "拉氏变换与公式速查";
      if (right) right.innerHTML = "";
    } else if (state.view === "traps") {
      if (crumb) crumb.textContent = "易错点与课件勘误";
      if (right) right.innerHTML = "";
    } else {
      const u = units.find((x) => x.id === state.view);
      if (crumb) crumb.textContent = u ? u.title : "车辆工程控制基础";
      const deck = u && u.deck ? decks[u.deck] : null;
      const firstPage = u && u.slides && u.slides[0] ? u.slides[0].pdfPage || 1 : 1;
      if (right) {
        right.innerHTML = deck
          ? `<a href="${esc(deck.pdf)}#page=${firstPage}" target="_blank" rel="noopener">原版 PDF</a>`
          : "";
      }
    }
  }

  function renderExampleCard(q, idx) {
    const optsHtml =
      q.options && q.options.length
        ? `<ol class="example-opts" type="A">${q.options.map((o) => `<li>${o}</li>`).join("")}</ol>`
        : "";
    return `<div class="example-card">
      <div class="example-meta">例题${idx > 0 ? " " + (idx + 1) : ""}${q.source ? ` · ${esc(q.source)}` : ""}</div>
      <div class="example-stem">${q.stem}</div>
      ${optsHtml}
      <details class="example-details">
        <summary>查看解答</summary>
        <div class="example-sol">
          <div><strong>结论：</strong>${q.answer}</div>
          <div style="margin-top:8px;">${q.explanation}</div>
        </div>
      </details>
    </div>`;
  }

  function renderSlideEntry(s, idx, unitLabel) {
    const { quizzes } = getData();
    const level = s.level || "normal";
    const badgeLabel = s.levelText || (level === "key" ? "重点精讲" : level === "brief" ? "过渡 / 略看" : "");
    const levelBadge = badgeLabel
      ? `<span class="level-tag ${level === "key" ? "level-key" : "level-brief"}">${esc(badgeLabel)}</span>`
      : "";
    const related = (s.quizIds || [])
      .map((id) => quizzes.find((q) => q.id === id))
      .filter(Boolean);
    const cap = `${unitLabel ? unitLabel + " · " : ""}${s.pageLabel || ""} ${s.title || ""}`.trim();

    let mediaHtml = "";
    if (s.images && s.images.length) {
      mediaHtml = `<div class="slide-frame slide-frame-multi">${s.images
        .map((im, k) => {
          const src = typeof im === "string" ? im : im.src;
          const icap = (typeof im === "object" && im.cap) ? im.cap : cap;
          return `<figure class="hw-fig"><img src="${esc(src)}" alt="${esc(icap)}" loading="${idx < 2 && k === 0 ? "eager" : "lazy"}" data-zoom-src="${esc(src)}" data-zoom-cap="${esc(icap)}" />${icap ? `<figcaption>${esc(icap)}</figcaption>` : ""}</figure>`;
        })
        .join("")}</div>`;
    } else if (s.src) {
      mediaHtml = `<div class="slide-frame">
        <img src="${esc(s.src)}" alt="${esc(cap)}" loading="${idx < 2 ? "eager" : "lazy"}" data-zoom-src="${esc(s.src)}" data-zoom-cap="${esc(cap)}" />
      </div>`;
    }

    let html = `<article class="slide-entry ${level === "brief" ? "is-brief" : ""}" id="slide-${esc(s.id)}">
      <div class="slide-head">
        <h2 class="slide-head-title"><span class="slide-page-num">${esc(s.pageLabel || "")}</span>${esc(s.title || "")}</h2>
        ${levelBadge}
      </div>
      ${mediaHtml}`;

    if (s.explainHtml) {
      html += `<div class="slide-explain">${s.explainHtml}</div>`;
    }

    if (s.noteHtml) {
      html += `<div class="slide-note">${s.noteHtml}</div>`;
    }

    if (s.teacher && s.teacher.length) {
      html += `<div class="slide-teacher">
        ${s.teacher
          .map(
            (t) => `<div class="teacher-row">
              <div class="teacher-time">${esc(t.time || "课堂提示")}${t.tag ? ` · ${esc(t.tag)}` : ""}</div>
              <div>${t.text}</div>
              ${t.audio ? `<audio class="teacher-audio" controls preload="none" src="${esc(t.audio)}"></audio>` : ""}
            </div>`
          )
          .join("")}
      </div>`;
    }

    if (related.length) {
      html += `<div class="example-list">${related.map((q, i) => renderExampleCard(q, i)).join("")}</div>`;
    }

    html += `</article>`;
    return html;
  }

  function renderUnit(unitId) {
    const { units } = getData();
    const idx = units.findIndex((u) => u.id === unitId);
    const u = idx >= 0 ? units[idx] : units[0];
    if (!u) return `<div class="empty-note">未找到对应章节。</div>`;

    const allSlides = u.slides || [];
    const keyCount = allSlides.filter((s) => s.level === "key").length;
    const shown = state.onlyKey ? allSlides.filter((s) => s.level === "key") : allSlides;
    const prev = idx > 0 ? units[idx - 1] : null;
    const next = idx >= 0 && idx < units.length - 1 ? units[idx + 1] : null;

    const isPractice = !!u.isPractice;
    const allBtnLabel = isPractice ? `全部题目（${allSlides.length} 题）` : `全部页面（${allSlides.length} 页）`;
    const keyBtnLabel = isPractice ? `仅看必做 / 必考（${keyCount} 题）` : `仅看重点页（${keyCount} 页）`;
    const practiceBtns = isPractice
      ? `<div class="filter-row">
          <button class="filter-btn" type="button" data-sol-toggle="close">折叠解答（刷题）</button>
          <button class="filter-btn" type="button" data-sol-toggle="open">展开全部解答</button>
        </div>`
      : "";

    let html = `<div class="page-header">
      <h1>${esc(u.title)}</h1>
      <div class="page-meta">${esc(u.pptLabel || "")}${u.replayLabel ? ` · ${esc(u.replayLabel)}` : ""}</div>
      <div class="unit-toolbar">
        <div class="filter-row">
          <button class="filter-btn ${!state.onlyKey ? "active" : ""}" type="button" data-key-filter="all">${allBtnLabel}</button>
          <button class="filter-btn ${state.onlyKey ? "active" : ""}" type="button" data-key-filter="key">${keyBtnLabel}</button>
        </div>
        ${practiceBtns}
      </div>
      <details class="toc-inline">
        <summary>${isPractice ? `本区逐题速跳（共 ${shown.length} 题）` : `本节逐页速跳（共 ${shown.length} 页）`}</summary>
        <div class="toc-jump-list">
          ${shown
            .map(
              (s) =>
                `<a href="#slide-${esc(s.id)}" class="${s.level === "key" ? "is-key" : s.level === "brief" ? "is-brief" : ""}">${esc(s.pageLabel)} ${esc(s.title)}</a>`
            )
            .join("")}
        </div>
      </details>
    </div>`;

    if (!shown.length) {
      html += `<div class="empty-note">本节没有标为重点的页面，可切回“全部页面”。</div>`;
    } else {
      html += shown.map((s, i) => renderSlideEntry(s, i, u.shortTitle || "")).join("");
    }

    html += `<div class="sec-footer">
      <div>${prev ? `<button class="btn-ghost" type="button" data-jump-view="${esc(prev.id)}">上一节：${esc(prev.shortTitle || prev.title)}</button>` : ""}</div>
      <div>${next ? `<button class="btn-ghost" type="button" data-jump-view="${esc(next.id)}">下一节：${esc(next.shortTitle || next.title)}</button>` : ""}</div>
    </div>`;

    return html;
  }

  function renderOverview() {
    const { meta, units } = getData();
    const exam = meta.exam || { date: "2027-01-13", time: "13:30–15:30", room: "博楼B214", code: "CAS342802" };
    const pptSlides = units.filter((u) => !u.isPractice).reduce((acc, u) => acc + (u.slides || []).length, 0);
    const exItems = units.filter((u) => u.chapter === "class_ex").reduce((acc, u) => acc + (u.slides || []).length, 0);
    const hwItems = units.filter((u) => u.chapter === "hw").reduce((acc, u) => acc + (u.slides || []).length, 0);
    const examItems = units.filter((u) => u.chapter === "exam").reduce((acc, u) => acc + (u.slides || []).length, 0);

    return `<div class="page-header">
      <h1>车辆工程控制基础 · 考前硬规则与红黑榜</h1>
      <div class="page-meta">戴海峰 · ${esc(exam.date)} ${esc(exam.time)} ${esc(exam.room)}（${esc(exam.code)}）· 整合 ${pptSlides} 页原版 PPT、${exItems} 组课堂板书题、${hwItems} 题作业与 ${examItems} 题往年真题</div>
    </div>

    <div class="doc-section" style="margin-top:0;">
      <p><a href="../%E5%9B%9E%E6%94%BE%E7%AC%94%E8%AE%B0/2026-12-28_%E7%AC%AC25%E8%AE%B2_%E5%A4%8D%E5%90%88%E6%A0%A1%E6%AD%A3%E4%B8%8E%E6%9C%9F%E6%9C%AB%E5%88%92%E9%87%8D%E7%82%B9.html"><strong>二轮复习 · 12 月 28 日老师划重点</strong></a> · 第五、六章及作业入口、往年题型与原回放时间。</p>
      <div class="doc-label">1. 考场硬性规定与卷面已知</div>
      <div class="doc-body">
        <table class="nice-table">
          <thead><tr><th style="width:110px;">事项</th><th>课堂核实口径</th><th style="width:140px;">出处</th></tr></thead>
          <tbody>
            <tr><td><strong>考核权重</strong></td><td>平时 40%（考勤、作业、2 次实验）+ 期末闭卷 60%。</td><td>第 01/19 讲</td></tr>
            <tr><td><strong>计算器</strong></td><td><strong>必带科学计算器</strong>（严禁手机），用于 $\\arccos\\zeta$（弧度）、$e^x$、$20\\lg$、$\\arctan$、$\\arcsin$。</td><td>第 19 讲 91:09；第 25 讲 40:41–41:28（还需带尺）</td></tr>
            <tr><td><strong>拉氏附表</strong></td><td>试卷附《常见拉普拉斯正反变换表》，但 5 个基础变换须脱口而出：$\\delta\\leftrightarrow 1$、$1(t)\\leftrightarrow\\frac{1}{s}$、$t\\leftrightarrow\\frac{1}{s^2}$、<strong>$\\frac{1}{2}t^2\\leftrightarrow\\frac{1}{s^3}$</strong>、$Ae^{at}\\leftrightarrow\\frac{A}{s-a}$。</td><td>第 05/09 讲</td></tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="doc-section">
      <div class="doc-label">2. 明确不考清单（直接划掉）</div>
      <div class="doc-body">
        <ol style="margin-top:0;">
          <li>信号流图与梅森公式（第 2.5 节；一律用框图化简或节点方程/叠加原理）。</li>
          <li>框图串联的负载效应物理推导（标准框图默认无负载效应；完整电路则整网列方程）。</li>
          <li>复变反演积分求拉氏反变换（只考部分分式展开 + 查表）。</li>
          <li>赫尔维茨（Hurwitz）行列式（全班统一用劳斯表）。</li>
          <li><strong>第四章根轨迹全章</strong>。</li>
          <li>5.4 节时频域一般换算公式（只需知二阶 $M_p,M_r$ 均取决于 $\\zeta$，且带宽越大响应越快）。</li>
          <li>卷积、傅里叶与幅角原理的纯数学严格证明。</li>
          <li>第六章反馈校正仅了解不深究；第七章及以后（非线性、离散 Z 变换、状态空间）全部不考。</li>
        </ol>
      </div>
    </div>

    <div class="doc-section">
      <div class="doc-label">3. 戴老师的高频考点与卷面提醒</div>
      <div class="doc-body">
        <table class="nice-table">
          <thead><tr><th style="width:42px;">#</th><th style="width:155px;">考点</th><th>出题口径与扣分红线</th><th style="width:110px;">讲次</th></tr></thead>
          <tbody>
            <tr><td>1</td><td><strong>系统分类</strong></td><td>防两个坑：常数偏置项（如 $+3$）破坏齐次性属非线性；自然常数 $e$ 是常数非变量 $t$。</td><td>第 02 讲</td></tr>
            <tr><td>2</td><td><strong>机电 / 电路建模</strong></td><td>每年必考，难度不低于电子节气门；不可漏反电动势 $K_e\\dot\\theta$；先拉氏变换变代数式再消元，做完代 $s=0$ 验算。</td><td>第 03/07/08 讲</td></tr>
            <tr><td>3</td><td><strong>多输入框图</strong></td><td>参考输入 $R$ 与扰动 $N$ 用叠加原理分算；令 $R=0$ 时主比较点负号须保留为 $-1$。</td><td>第 08/09/13 讲</td></tr>
            <tr><td>4</td><td><strong>二阶指标与降阶</strong></td><td>$t_r,t_p,M_p,t_s$ 正算反求（$\\arccos\\zeta$ 用弧度）；主导极点降阶必先化尾一 $(1+s/p)$ 保直流增益不变。</td><td>第 11/14 讲</td></tr>
            <tr><td>5</td><td><strong>劳斯判稳口径</strong></td><td>临界稳定（虚轴根）一律算不稳定，$K$ 稳定区间严禁带等号；全零行取上一行写 $A(s)$ 求导续表。</td><td>第 11/12 讲</td></tr>
            <tr><td>6</td><td><strong>稳态误差</strong></td><td>第 0 步先判闭环稳定；$3t^2=6\\times\\frac{1}{2}t^2$ 系数是 $6$；删 PI 零点变纯积分可能失稳。</td><td>第 13/14 讲</td></tr>
            <tr><td>7</td><td><strong>正弦稳态输出</strong></td><td>先判稳再代 $s=j\\omega_0$（因子法算相角）；严禁做拉氏反变换、严禁套用终值定理。</td><td>第 15 讲</td></tr>
            <tr><td>8</td><td><strong>Nyquist 图与判稳</strong></td><td>必标起止角、增频箭头、实轴交点；含积分判稳卷面内必画顺时针大圆弧，不画不算分；会看图反判 $T_1,T_2$。</td><td>第 15/18/19 讲</td></tr>
            <tr><td>9</td><td><strong>Bode 正画与辨识</strong></td><td>先化尾一再画折线；辨识按步给分：写结构式 → 定 $\\nu,K$ → 定拐点与 $\\zeta$ → 相频校验补纯延迟 $\\tau$（必换弧度）。</td><td>第 16/17 讲</td></tr>
            <tr><td>10</td><td><strong>裕度与第六章校正</strong></td><td>交叉查 $\\omega_c\\to\\gamma,\\,\\omega_g\\to K_g$；超前不达标加大 $\\varepsilon$、滞后不达标减小 $\\omega_2$；会现场推导顺馈/前馈不变性条件。</td><td>第 19/23/24 讲</td></tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="doc-section">
      <div class="doc-label">4. 本站全目录（课件 · 板书例题 · 课后作业 · 真题）</div>
      <div class="doc-body">
        <table class="nice-table">
          <thead><tr><th>单元</th><th style="width:74px;">体量</th><th>说明</th></tr></thead>
          <tbody>
            ${units
              .map(
                (u) => `<tr>
                  <td><a href="#${esc(u.id)}" data-jump-view="${esc(u.id)}">${esc(u.title)}</a></td>
                  <td style="white-space:nowrap;">${(u.slides || []).length} ${u.isPractice ? "题" : "页"}</td>
                  <td>${esc(u.pptLabel || "")}</td>
                </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>`;
  }

  function renderFormulas() {
    const { formulas } = getData();
    const tabs = [
      { id: "all", label: "全部" },
      { id: "laplace", label: "拉氏变换表" },
      { id: "ch2", label: "第二章" },
      { id: "ch3", label: "第三章" },
      { id: "ch5", label: "第五章" },
      { id: "ch6", label: "第六章" }
    ];
    const chNames = { laplace: "拉氏变换", ch2: "第二章", ch3: "第三章", ch5: "第五章", ch6: "第六章" };
    const list = formulas.filter(
      (f) => state.formulaChapter === "all" || f.chapter === state.formulaChapter
    );

    return `<div class="page-header">
      <h1>拉氏变换与核心公式速查</h1>
      <div class="page-meta">拉氏变换完整正反变换表、基本运算定理与全学期 ${formulas.length} 条高频公式</div>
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
          <div class="formula-title">${esc(f.name)}<span>${chNames[f.chapter] || ""}</span></div>
          <div class="formula-math ${f.isTable ? "is-table" : ""}">${f.math}</div>
          <div class="formula-meta">
            <p><strong>符号：</strong>${f.symbols}</p>
            <p><strong>条件：</strong>${f.condition}</p>
            <p class="formula-warn"><strong>注意：</strong>${f.trap}</p>
          </div>
        </div>`
      )
      .join("")}`;
  }

  function renderTraps() {
    const { units } = getData();
    let html = `<div class="page-header">
      <h1>易错点与课件勘误汇总</h1>
      <div class="page-meta">集中汇总全书各页的易混淆概念、计算细节与课件/答案印错</div>
    </div>`;

    units.forEach((u) => {
      const items = (u.slides || []).filter((s) => s.noteHtml);
      if (!items.length) return;
      html += `<div class="doc-section" style="margin-bottom:28px;">
        <div class="doc-label" style="border-bottom:1px solid #e4e4e7;padding-bottom:6px;margin-bottom:12px;">
          <a href="#${esc(u.id)}" data-jump-view="${esc(u.id)}">${esc(u.title)}</a>
        </div>`;
      items.forEach((s) => {
        html += `<div style="margin-bottom:14px;">
          <div style="font-size:14px;font-weight:600;margin-bottom:4px;">${esc(s.pageLabel)} · ${esc(s.title)}</div>
          <div class="slide-note" style="margin-top:4px;">${s.noteHtml}</div>
        </div>`;
      });
      html += `</div>`;
    });
    return html;
  }

  function renderSearch(q) {
    const { units } = getData();
    const ql = q.toLowerCase();
    const hits = [];
    units.forEach((u) => {
      (u.slides || []).forEach((s) => {
        const hay = [
          u.title,
          s.pageLabel,
          s.title,
          s.explainHtml,
          s.noteHtml,
          (s.teacher || []).map((t) => `${t.time || ""} ${t.text || ""}`).join(" ")
        ]
          .join(" ")
          .toLowerCase();
        if (hay.includes(ql)) hits.push({ unit: u, slide: s });
      });
    });

    let html = `<div class="page-header">
      <h1>搜索：${esc(q)}</h1>
      <div class="page-meta">找到 ${hits.length} 页相关课件</div>
    </div>`;

    if (!hits.length) {
      html += `<div class="empty-note">未找到匹配页面，可尝试搜索：节气门、运放、主导极点、劳斯、稳态误差、Nyquist、Bode、辨识、裕量、超前校正。</div>`;
      return html;
    }

    html += hits.map((h, i) => renderSlideEntry(h.slide, i, h.unit.shortTitle || "")).join("");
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

  function bindReaderEvents(container) {
    container.querySelectorAll("[data-jump-view]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        state.view = el.getAttribute("data-jump-view");
        state.search = "";
        const inp = document.getElementById("search-input");
        if (inp) inp.value = "";
        saveState(state);
        renderAll();
        window.scrollTo({ top: 0, behavior: "instant" });
      });
    });

    container.querySelectorAll("[data-key-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.onlyKey = btn.getAttribute("data-key-filter") === "key";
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

    container.querySelectorAll("[data-zoom-src]").forEach((img) => {
      img.addEventListener("click", () => {
        openLightbox(img.getAttribute("data-zoom-src"), img.getAttribute("data-zoom-cap"));
      });
    });

    container.querySelectorAll("details.example-details").forEach((det) => {
      det.addEventListener("toggle", () => {
        if (det.open) renderMath(det);
      });
    });

    container.querySelectorAll("[data-sol-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const shouldOpen = btn.getAttribute("data-sol-toggle") === "open";
        container.querySelectorAll("details.hw-sol-details").forEach((d) => {
          d.open = shouldOpen;
          if (shouldOpen) renderMath(d);
        });
      });
    });
  }

  function openLightbox(src, cap) {
    const lb = document.getElementById("lightbox");
    const img = document.getElementById("lightbox-img");
    const c = document.getElementById("lightbox-cap");
    if (lb && img && c) {
      img.src = src;
      c.textContent = cap || "";
      lb.classList.add("open");
      lb.setAttribute("aria-hidden", "false");
    }
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (lb) {
      lb.classList.remove("open");
      lb.setAttribute("aria-hidden", "true");
    }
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
        document.getElementById("app-shell")?.classList.remove("sidebar-hidden");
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
    searchInp?.addEventListener("input", (e) => {
      state.search = e.target.value;
      renderTopbar();
      renderReader();
    });

    document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
    document.getElementById("lightbox")?.addEventListener("click", (e) => {
      if (e.target.id === "lightbox") closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });

    renderAll();
  });
})();
