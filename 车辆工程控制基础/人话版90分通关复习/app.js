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
      if (qv && /^(overview|formulas|traps|u-(?:ch[0-9-]+|hw-ch[0-9]+|exam))$/.test(qv)) {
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
      { key: "hw", label: "课后作业精讲（1–6 章）" },
      { key: "exam", label: "往年期末真题与纠错" }
    ];

    let html = `<div class="nav-group">
      <div class="nav-group-label">总览与速查</div>
      <button class="nav-btn ${state.view === "overview" ? "active" : ""}" data-view="overview">考前说明与全书目录</button>
      <button class="nav-btn ${state.view === "formulas" ? "active" : ""}" data-view="formulas">常用公式速查</button>
      <button class="nav-btn ${state.view === "traps" ? "active" : ""}" data-view="traps">易错点与课件勘误</button>
      <a class="nav-btn" href="../第二轮复习_薄弱点与带图例题本.html" target="_blank" rel="noopener" style="display:block;text-decoration:none;">二轮薄弱点与例题本 ↗</a>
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
      if (crumb) crumb.textContent = "考前说明与全书目录";
      if (right) right.innerHTML = "";
    } else if (state.view === "formulas") {
      if (crumb) crumb.textContent = "常用公式速查";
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
    const totalSlides = units.reduce((acc, u) => acc + (u.slides || []).length, 0);

    return `<div class="page-header">
      <h1>车辆工程控制基础 · 考前说明与全书目录</h1>
      <div class="page-meta">授课教师：戴海峰 · 已覆盖第 1–3、5、6 章全部 ${totalSlides} 页原版单页课件（同步至 2026-12-26 第六章全 70 页完整版）</div>
    </div>

    <div class="doc-section" style="margin-top:0;">
      <div class="doc-label">第六章期末 5 大必考得分点（已同步正式 70 页讲义 + 第 21–24 讲全套回放）</div>
      <div class="doc-body">
        <ol style="margin-top:0;">
          <li><strong>校正实质与理想三频段（6.1）</strong>：不可变/可变部分、纯调 $K$ 矛盾、图 6-1 四种校正工程限制、低频高陡（$\\le\\text{II}$ 型）/中频 $-20\\,\\text{dB/dec}$ 宽带 $\\approx 10\\times$/高频陡降抗噪。</li>
          <li><strong>串联网络与 PID 对应（6.2）</strong>：超前（$0<\\alpha<1$，避 p.18 错印 <code>arcsin</code>）、滞后（$\\beta>1$，铁律 $1/\\tau\\ll\\omega_c'$，避 p.23 错印 $\\beta$）、无源/有源电路阻抗解耦、PD（高频收不住）/PI（防纯 I 失稳）/PID（$T_i>T_d$）。</li>
          <li><strong>分析法设计大题（6.3）</strong>：务必先化尾一求准 $K$ $\\rightarrow$ 超前六步（不达标<strong>加大 $\\varepsilon$</strong>，例 6-1 &amp; 课堂例 6-2）、滞后五步（不达标<strong>减小 $\\omega_2$</strong>，例 6-2/6-3）。</li>
          <li><strong>期望频率特性法大题（6.3）</strong>：中频 $-20$、低中频 $-40$ 过渡、高频借用原系统拐点 $\\rightarrow$ $L_c=L_e-L_0$ 求滞后-超前参数并校验 $\\gamma'$（例 6-3/6-4，避 p.50 漏分子零点项勘误）。</li>
          <li><strong>复合控制推导大题（6.5 · 第 24 讲重点）</strong>：现场推顺馈 $\\Phi_e=\\frac{1-G_{CL}G_2}{1+G_1G_2}$、全补偿 $G_{CL}=1/G_2$、前馈全抗扰 $G_c=-G_n/G_2$，以及不改变闭环特征方程的证明（含例 6-5）。</li>
        </ol>
      </div>
    </div>

    <div class="doc-section">
      <div class="doc-label">二轮复习快捷入口 &amp; 第五章期末 6 大必考得分点</div>
      <div class="doc-body">
        <p style="margin-top:0;">配套个人薄弱点刷题本已补齐第五章全套考点、10 道带图母题与 11 处课件勘误：<a href="../第二轮复习_薄弱点与带图例题本.html" target="_blank" rel="noopener"><strong>打开《第二轮复习_薄弱点与带图例题本》↗</strong></a> ｜ <a href="../期末90分冲刺实战手册.html" target="_blank" rel="noopener"><strong>打开《期末 90+ 冲刺实战手册》↗</strong></a></p>
        <ol>
          <li><strong>正弦稳态输出（5.1）</strong>：先判稳 → 代 $s=j\\omega_0$（因子法算相角防象限错，<strong>严禁终值定理</strong>）。</li>
          <li><strong>Nyquist 手绘与反判（5.2）</strong>：八大典型环节 + 起止角（$\\nu$ 与 $n-m$）+ I 型渐近线 + 2/3 括号穿轴速算 + 看图反判 $T_1, T_2$。</li>
          <li><strong>Bode 正画与实验辨识（5.2.2–5.3）</strong>：尾一化 → 锚点 $(1, 20\\lg K)$ → 折线加减斜率；辨识先写通式 → 定 $K, \\zeta$ → 相频校验补纯延迟 $\\tau$（必换弧度）。</li>
          <li><strong>Nyquist / Bode 判稳（5.5）</strong>：$Z = P - 2N_+$（$P$ 不含原点积分）、两图正穿越方向相反、Bode 只算 $L(\\omega) &gt; 0\\,\\text{dB}$、含积分<strong>卷面内必画顺时针大圆弧</strong>。</li>
          <li><strong>双稳定裕度计算（5.6）</strong>：交叉查（$\\omega_c\\to\\gamma$、$\\omega_g\\to K_g$）、折线方程求 $\\omega_c$、反三角互余 $ab=1$ 求 $\\omega_g$、增益平移 $+20\\lg k\\,\\text{dB}$（注意 p.58 漏负号与紫线画歪双勘误）。</li>
          <li><strong>闭环频响与理想三频段（5.3）</strong>：分清 $\\omega_c / \\omega_g / \\omega_b$、低频高陡（型别 $\\le \\text{II}$）、中频 $-20\\,\\text{dB/dec}$ 宽带 $\\ge 10$ 倍频程、高频陡降抗噪。</li>
        </ol>
      </div>
    </div>

    <div class="doc-section">
      <div class="doc-label">考试安排与基本要求</div>
      <div class="doc-body">
        <ul>
          <li><strong>考试时间与考场</strong>：${esc(exam.date)} ${esc(exam.time)}，${esc(exam.room)}（课程代码 ${esc(exam.code)}）。</li>
          <li><strong>总评构成</strong>：平时 40%（考勤、作业、2 次实验）+ 期末闭卷 60%。</li>
          <li><strong>计算器要求</strong>：必须携带科学计算器（如卡西欧，不能使用手机），计算 $\\arccos\\zeta$、$20\\lg$、$\\arctan$、$\\arcsin$ 时需要用到。</li>
          <li><strong>试卷附表</strong>：试卷提供拉普拉斯正反变换表，但脉冲、阶跃、斜坡、抛物线 $\\frac{1}{2}t^2$、指数五个基础变换建议熟记。</li>
        </ul>
      </div>
    </div>

    <div class="doc-section">
      <div class="doc-label">课堂明确不考范围</div>
      <div class="doc-body">
        <p>信号流图与梅森公式；框图串联负载效应推导；复积分求拉氏反变换；赫尔维茨行列式（统一用劳斯表）；<strong>第四章根轨迹全章</strong>；5.4 时域频域一般换算；卷积、傅里叶与幅角原理严格证明；第六章反馈校正只作了解不作深入要求；第七章及之后的非线性、离散、现代控制内容。</p>
      </div>
    </div>

    <div class="doc-section">
      <div class="doc-label">全书逐页讲义目录（一页不漏，按原课件顺序排列）</div>
      <div class="doc-body">
        <table class="nice-table">
          <thead><tr><th>单元</th><th>页数</th><th>对应课件与回放</th></tr></thead>
          <tbody>
            ${units
              .map(
                (u) => `<tr>
                  <td><a href="#${esc(u.id)}" data-jump-view="${esc(u.id)}">${esc(u.title)}</a></td>
                  <td style="white-space:nowrap;">${(u.slides || []).length} 页</td>
                  <td>${esc(u.pptLabel || "")}${u.replayLabel ? ` · ${esc(u.replayLabel)}` : ""}</td>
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
      { id: "ch2", label: "第二章" },
      { id: "ch3", label: "第三章" },
      { id: "ch5", label: "第五章" },
      { id: "ch6", label: "第六章" }
    ];
    const chNames = { ch2: "第二章", ch3: "第三章", ch5: "第五章", ch6: "第六章" };
    const list = formulas.filter(
      (f) => state.formulaChapter === "all" || f.chapter === state.formulaChapter
    );

    return `<div class="page-header">
      <h1>常用公式速查</h1>
      <div class="page-meta">全学期 ${formulas.length} 条核心公式、适用前提与易错提示</div>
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
          <div class="formula-math">${f.math}</div>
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
