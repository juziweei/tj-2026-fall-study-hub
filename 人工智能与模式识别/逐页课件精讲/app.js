(function () {
  const STORAGE_KEY = "tongji_ai_slideflow_v1";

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
      view: "overview",
      sidebarHidden: false,
      search: "",
      filterMode: "all", // "all" | "core" | "key"
      formulaChapter: "all"
    },
    loadState()
  );
  state.search = "";

  function getData() {
    const d = window.AI_DATA || {};
    return {
      meta: d.meta || {},
      decks: d.decks || {},
      units: window.AI_PAGES || [],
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

  function encodePdfHref(relPath, page) {
    const encoded = String(relPath || "")
      .split("/")
      .map((seg) => (seg === "." || seg === ".." ? seg : encodeURIComponent(seg)))
      .join("/");
    return page ? `${encoded}#page=${page}` : encoded;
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
      { key: "mod1", label: "第一篇 导论、感知与反向传播" },
      { key: "mod2", label: "第二篇 传统视觉、特征与分类" },
      { key: "mod3", label: "第三篇 深度学习核心架构" },
      { key: "mod4", label: "第四篇 深度学习目标检测" },
      { key: "mod5", label: "第五篇 语义分割与 SAM" }
    ];

    let html = `<div class="nav-group">
      <div class="nav-group-label">考前导航与刷题</div>
      <button class="nav-btn ${state.view === "overview" ? "active" : ""}" data-view="overview">考点总览与复习路线</button>
      <button class="nav-btn ${state.view === "week12test" ? "active" : ""}" data-view="week12test">第12周随堂测试（100分全解）</button>
      <button class="nav-btn ${state.view === "formulas" ? "active" : ""}" data-view="formulas">常用公式与维度速查</button>
      <button class="nav-btn ${state.view === "traps" ? "active" : ""}" data-view="traps">易错点与课堂提醒</button>
      <a class="nav-btn" href="../简答题操作过程核心清单.html" target="_blank" rel="noopener" style="display:block;text-decoration:none;">简答题操作过程清单 ↗</a>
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
      if (crumb) crumb.textContent = "考点总览与复习路线";
      if (right) right.innerHTML = "";
    } else if (state.view === "week12test") {
      if (crumb) crumb.textContent = "第 12 周随堂测试与答案解析";
      if (right) right.innerHTML = `<a href="${encodePdfHref(decks.w12 ? decks.w12.pdf : "", 1)}" target="_blank" rel="noopener">第12周原版 PDF</a>`;
    } else if (state.view === "formulas") {
      if (crumb) crumb.textContent = "常用公式与维度速查";
      if (right) right.innerHTML = "";
    } else if (state.view === "traps") {
      if (crumb) crumb.textContent = "易错点与课堂提醒";
      if (right) right.innerHTML = "";
    } else {
      const u = units.find((x) => x.id === state.view);
      if (crumb) crumb.textContent = u ? u.title : "人工智能与模式识别";
      const deck = u && u.deck ? decks[u.deck] : null;
      const firstPage = u && u.slides && u.slides[0] ? u.slides[0].pdfPage || 1 : 1;
      if (right) {
        right.innerHTML = deck
          ? `<a href="${encodePdfHref(deck.pdf, firstPage)}" target="_blank" rel="noopener">打开原版 PDF</a>`
          : "";
      }
    }
  }

  function renderExampleCard(q, idx, showJump) {
    const optsHtml =
      q.options && q.options.length
        ? `<ol class="example-opts" type="A">${q.options.map((o) => `<li>${o}</li>`).join("")}</ol>`
        : "";
    const labelText = q.label || (idx > 0 ? `配套例题 ${idx + 1}` : "配套例题");
    const jumpHtml =
      showJump && q.slideRef
        ? `<a class="paper-jump-link" href="#slide-${esc(q.slideRef.slideId)}" data-jump-slide="${esc(q.slideRef.unitId)}::${esc(q.slideRef.slideId)}">定位课件：${esc(q.slideRef.label)} →</a>`
        : "";
    return `<div class="example-card">
      <div class="example-meta">
        <span>${esc(labelText)}${q.source ? ` · ${esc(q.source)}` : ""}</span>
        ${jumpHtml}
      </div>
      <div class="example-stem">${q.stem}</div>
      ${optsHtml}
      <details class="example-details">
        <summary>查看解答与踩分点</summary>
        <div class="example-sol">
          <div><strong>参考答案：</strong>${q.answer}</div>
          <div style="margin-top:8px;">${q.explanation}</div>
        </div>
      </details>
    </div>`;
  }

  function renderSlideEntry(s, idx, unitLabel) {
    const { quizzes } = getData();
    const level = s.level || "normal";
    const levelBadge =
      level === "key"
        ? `<span class="level-tag level-key">优先复习</span>`
        : level === "brief"
        ? `<span class="level-tag level-brief">了解</span>`
        : level === "skip"
        ? `<span class="level-tag level-skip">略读</span>`
        : `<span class="level-tag level-brief">理解</span>`;
    const entryClass =
      level === "brief" ? "is-brief" : level === "skip" ? "is-skip" : "";

    const related = (s.quizIds || [])
      .map((id) => quizzes.find((q) => q.id === id))
      .filter(Boolean);
    const cap = `${unitLabel ? unitLabel + " · " : ""}${s.pageLabel || ""} ${s.title || ""}`.trim();

    let html = `<article class="slide-entry ${entryClass}" id="slide-${esc(s.id)}">
      <div class="slide-head">
        <h2 class="slide-head-title"><span class="slide-page-num">${esc(s.pageLabel || "")}</span>${esc(s.title || "")}</h2>
        ${levelBadge}
      </div>
      <div class="slide-frame">
        <img src="${esc(s.src)}" alt="${esc(cap)}" loading="${idx < 2 ? "eager" : "lazy"}" data-zoom-src="${esc(s.src)}" data-zoom-cap="${esc(cap)}" />
      </div>`;

    if (s.explainHtml) {
      html += `<div class="slide-explain">${s.explainHtml}</div>`;
    }

    if (s.reviewBasis) {
      html += `<div class="slide-teacher"><div class="teacher-row"><div class="teacher-time">复习依据</div><div>${esc(s.reviewBasis)}</div></div></div>`;
    }

    if (s.noteHtml) {
      html += `<div class="slide-note">${s.noteHtml}</div>`;
    }

    if (s.teacher && s.teacher.length) {
      html += `<div class="slide-teacher">
        ${s.teacher
          .map(
            (t) => `<div class="teacher-row">
              <div class="teacher-time">${esc(t.time || "课堂实录")}${t.tag ? ` · ${esc(t.tag)}` : ""}</div>
              <div>${t.text}</div>
            </div>`
          )
          .join("")}
      </div>`;
    }

    if (related.length) {
      html += `<div class="example-list">${related.map((q, i) => renderExampleCard(q, i, false)).join("")}</div>`;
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
    const coreCount = allSlides.filter((s) => s.level === "key" || !s.level || s.level === "normal").length;
    const skipOrBriefCount = allSlides.length - coreCount;

    let shown = allSlides;
    if (state.filterMode === "key") {
      shown = allSlides.filter((s) => s.level === "key");
    } else if (state.filterMode === "core") {
      shown = allSlides.filter((s) => s.level === "key" || !s.level || s.level === "normal");
    }

    const prev = idx > 0 ? units[idx - 1] : null;
    const next = idx >= 0 && idx < units.length - 1 ? units[idx + 1] : null;
    const goals = {
      "u-w01": "分清分类、检测、分割等任务，理解像素与通道，并会计算原始图像存储量。",
      "u-w04": "理解传感器各自测得什么、为何互补；练测距、测速与 RGB/HSV 转换。",
      "u-w05": "从一个神经元开始，理解权重、偏置、损失，并手算计算图的反传与参数更新。",
      "u-w06": "理解掩模如何逐项相乘求和；练 Sobel、K-means 与积分图。",
      "u-w07": "练 LBP 编码、BoW 词频和 PCA 贡献率，解释 PCA 与 LDA 的作用。",
      "u-w08": "老师点名的分类算法：练 kNN 投票、贝叶斯后验与 SVM 间隔，并掌握评价指标。",
      "u-w09a": "以第16页架构总览为主线，练卷积池化与反传，理解 ResNet；AlexNet 按任务规模与结构复习。",
      "u-w09b": "掌握 RNN 时间展开、LSTM 两条状态线和三个门、自注意力与 ViT 分块。",
      "u-w10": "追踪候选框怎样产生、整图特征怎样复用、RoI 与 RPN 的计算和输出。",
      "u-w11": "理解 YOLO 输出尺寸、不同检测架构的关系，并独立完成城市路口阈值课堂题。",
      "u-w12a": "优先练上采样、转置卷积、反池化，了解分割网络怎样恢复细节，计算 Dice。",
      "u-w12b": "结合原书面测试掌握 Segmenter 对比与 SAM 模块、提示和红外场景应用。"
    };

    let html = `<div class="page-header">
      <h1>${esc(u.title)}</h1>
      <div class="page-meta">${esc(u.pptLabel || "")}${u.replayLabel ? ` · ${esc(u.replayLabel)}` : ""}</div>
      <p class="unit-intro"><strong>本单元学习目标</strong>　${esc(goals[u.id] || "结合原图理解各层的作用，并完成实际课堂操作。")}</p>
      <div class="unit-toolbar">
        <div class="filter-row">
          <button class="filter-btn ${state.filterMode === "all" ? "active" : ""}" type="button" data-filter-mode="all">全部页面（${allSlides.length} 页）</button>
          <button class="filter-btn ${state.filterMode === "core" ? "active" : ""}" type="button" data-filter-mode="core">复习与理解（${coreCount} 页）</button>
          <button class="filter-btn ${state.filterMode === "key" ? "active" : ""}" type="button" data-filter-mode="key">优先复习（${keyCount} 页）</button>
        </div>
        <div class="page-meta" style="margin-top:0;">了解与略读：${skipOrBriefCount} 页 · 标签为建议学习顺序，具体依据见页面说明</div>
      </div>
      <details class="toc-inline">
        <summary>本节逐页速跳（当前显示 ${shown.length} 页）</summary>
        <div class="toc-jump-list">
          ${shown
            .map(
              (s) =>
                `<a href="#slide-${esc(s.id)}" class="${s.level === "key" ? "is-key" : s.level === "brief" ? "is-brief" : s.level === "skip" ? "is-skip" : ""}">${esc(s.pageLabel)} ${esc(s.title)}</a>`
            )
            .join("")}
        </div>
      </details>
    </div>`;

    if (!shown.length) {
      html += `<div class="empty-note">当前筛选条件下暂无页面，可以切回“全部页面”或“复习与理解”。</div>`;
    } else {
      html += shown.map((s, i) => renderSlideEntry(s, i, u.shortTitle || "")).join("");
    }

    html += `<div class="sec-footer">
      <div>${prev ? `<button class="btn-ghost" type="button" data-jump-view="${esc(prev.id)}">上一节：${esc(prev.shortTitle || prev.title)}</button>` : ""}</div>
      <div>${next ? `<button class="btn-ghost" type="button" data-jump-view="${esc(next.id)}">下一节：${esc(next.shortTitle || next.title)}</button>` : ""}</div>
    </div>`;

    return html;
  }

  function renderWeek12Test() {
    const { quizzes } = getData();
    const w12 = quizzes.filter((q) => q.paper === "week12");
    const groups = [
      { key: "single", title: "一、单项选择题（共 6 题，每题 8 分，共 48 分）" },
      { key: "tf", title: "二、判断题（共 3 题，每题 6 分，共 18 分）" },
      { key: "short", title: "三、简答与计算题（共 1 题，共 14 分）" },
      { key: "apply", title: "四、工程应用题（共 1 题，共 20 分）" }
    ];

    let html = `<div class="page-header">
      <h1>第 12 周随堂测试 · 图像语义分割与智能汽车应用</h1>
      <div class="page-meta">已核对第12周学生版原文件 · 单选48分、判断18分、转置卷积14分、SAM应用20分</div>
      <div class="unit-toolbar">
        <div class="filter-row">
          <button class="filter-btn" type="button" id="expand-all-paper">全部展开解析</button>
          <button class="filter-btn" type="button" id="collapse-all-paper">全部收起解析</button>
          <button class="filter-btn" type="button" data-jump-view="u-w12a">回到第12周(上) 课件 →</button>
          <button class="filter-btn" type="button" data-jump-view="u-w12b">回到第12周(下) SAM 课件 →</button>
        </div>
      </div>
    </div>

    <div class="callout-box">
      <p>先合上解析独立做这11道随堂题，再按“定位课件”核对每项结构和操作。第10题转置卷积与老师12月11日的期末示范相对应，第11题练习SAM的模块分工、提示歧义及红外场景适配。</p>
    </div>`;

    groups.forEach((g) => {
      const list = w12.filter((q) => q.section === g.key);
      if (!list.length) return;
      html += `<div class="paper-section-title">${esc(g.title)}</div>`;
      html += `<div class="example-list">${list.map((q, i) => renderExampleCard(q, i, true)).join("")}</div>`;
    });

    return html;
  }

  function renderOverview() {
    const { meta, units } = getData();
    const exam = meta.exam || { date: "2026-12-29", time: "18:30–20:05", room: "复楼F202", code: "CAS345101" };
    const totalSlides = units.reduce((acc, u) => acc + (u.slides || []).length, 0);
    const totalKey = units.reduce((acc, u) => acc + (u.slides || []).filter((s) => s.level === "key").length, 0);
    const totalSkip = units.reduce((acc, u) => acc + (u.slides || []).filter((s) => s.level === "skip" || s.level === "brief").length, 0);

    return `<div class="page-header">
      <h1>人工智能与模式识别 · 考点总览与复习路线</h1>
      <div class="page-meta">授课教师：${esc(meta.teacher || "张元建")} · 第1～12周现有课件、11场回放及课堂题 · 共 ${totalSlides} 页 · 优先复习 ${totalKey} 页，了解与略读 ${totalSkip} 页</div>
    </div>

    <div class="callout-box">
      <p>先看老师点名的分类算法、网络关系和 LSTM，再练课堂题与 PPT 的分步操作。每页标签表示建议学习深度，“优先复习”由课堂重点、计算演示或书面测试确定，“理解”和“了解”用于安排其余内容。所有原页保留。</p>
      <p style="margin-top:8px;"><a href="../期末考点与每周复习路线.html"><strong>每周复习路线</strong></a> ｜ <a href="../人工智能与模式识别_总复习笔记.html"><strong>总复习笔记</strong></a> ｜ <a href="../简答题操作过程核心清单.html"><strong>解答题与计算操作清单</strong></a> ｜ <a href="#week12test" data-jump-view="week12test"><strong>第12周随堂测试</strong></a> ｜ <a href="#formulas" data-jump-view="formulas"><strong>公式与维度速查</strong></a></p>
    </div>

    <div class="doc-section">
      <div class="doc-label">一、课堂上的期末提醒</div>
      <div class="doc-body">
        <ul>
          <li><strong>考试时间与地点</strong>：${esc(exam.date)} ${esc(exam.time)}，${esc(exam.room)}（课程代码 ${esc(exam.code)}）。</li>
          <li><strong>11/20 25:55–29:50、94:30–95:15：</strong>老师重新讲第九周第16页的架构图，课末提醒分类算法、网络结构关系与作用、LSTM 表示是复习方向。</li>
          <li><strong>12/04 61:58 起：</strong>以 YOLO 城市路口置信度、误检/漏检和驾驶决策课堂题示范期末风格。</li>
          <li><strong>12/11 81:46–87:08：</strong>口头介绍选择判断约30分，其余主要是解答题。以转置卷积 3×3 放大到6×6为例，要求回看有具体操作过程的课件页。</li>
          <li><strong>第12周书面随堂测试：</strong>已核对学生版原文件，第10题转置卷积14分、第11题SAM应用20分。<a href="#week12test" data-jump-view="week12test">打开试题和参考答案</a>。</li>
        </ul>
      </div>
    </div>

    <div class="doc-section">
      <div class="doc-label">二、从第1周开始的复习主线</div>
      <div class="doc-body">
        <ul>
          <li>第一周与第四周：图像任务、存储、颜色、车载传感器及基本计算。第二、三周现有资料未收录可播放回放。</li>
          <li>第五、六、七周：神经元与反向传播、掩模与积分图、K-means、LBP、BoW、PCA/LDA。</li>
          <li>第八周：kNN、朴素贝叶斯、SVM、混淆矩阵与泛化判断。</li>
          <li>第九周：以七种网络结构总览为线索，学会卷积池化与反传手算，理解 ResNet、RNN、LSTM 与注意力；LeNet/AlexNet 是 CNN 的具体代表。</li>
          <li>第十、十一周：检测结构演进、RoI/RPN、IoU、YOLO 尺寸与路口案例。</li>
          <li>第十二周：上采样与转置卷积、分割网络关系、Dice、SAM 书面应用题。</li>
        </ul>
        <p>各周的实际课堂依据与学习要求见 <a href="../期末考点与每周复习路线.html">期末考点与每周复习路线</a>。选择页签“优先复习”开始第一轮，理解之后再扩展到“复习与理解”。</p>
      </div>
    </div>

    <div class="doc-section">
      <div class="doc-label">三、全学期 12 个逐页精讲单元目录（按教学顺序排列）</div>
      <div class="doc-body">
        <table class="nice-table">
          <thead>
            <tr>
              <th>精讲单元</th>
              <th>总页数</th>
              <th>优先 / 理解</th>
              <th>课件来源与对应课次</th>
            </tr>
          </thead>
          <tbody>
            ${units
              .map((u) => {
                const slides = u.slides || [];
                const kc = slides.filter((s) => s.level === "key").length;
                const cc = slides.filter((s) => s.level === "key" || !s.level || s.level === "normal").length;
                return `<tr>
                  <td><a href="#${esc(u.id)}" data-jump-view="${esc(u.id)}">${esc(u.title)}</a></td>
                  <td style="white-space:nowrap;">${slides.length} 页</td>
                  <td style="white-space:nowrap;">${kc} 优先 / ${cc} 复习</td>
                  <td>${esc(u.pptLabel || "")}${u.replayLabel ? ` · ${esc(u.replayLabel)}` : ""}</td>
                </tr>`;
              })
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
      { id: "mod1", label: "第一篇 感知与反传" },
      { id: "mod2", label: "第二篇 传统视觉与分类" },
      { id: "mod3", label: "第三篇 深度学习架构" },
      { id: "mod4", label: "第四篇 目标检测" },
      { id: "mod5", label: "第五篇 语义分割与SAM" }
    ];
    const chNames = {
      mod1: "第一篇 感知与反传",
      mod2: "第二篇 传统视觉与分类",
      mod3: "第三篇 深度学习架构",
      mod4: "第四篇 目标检测",
      mod5: "第五篇 语义分割与SAM"
    };
    const list = formulas.filter(
      (f) => state.formulaChapter === "all" || f.chapter === state.formulaChapter
    );

    return `<div class="page-header">
      <h1>常用公式与维度速查</h1>
      <div class="page-meta">全学期 ${formulas.length} 条公式与维度计算规则，按适用条件查阅</div>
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
            <p><strong>场景：</strong>${f.condition}</p>
            <p class="formula-warn"><strong>易错：</strong>${f.trap}</p>
          </div>
        </div>`
      )
      .join("")}`;
  }

  function renderTraps() {
    const { units } = getData();
    let html = `<div class="page-header">
      <h1>易错点与课堂提醒</h1>
      <div class="page-meta">集中查看各页的计算提示、概念边界与课堂来源</div>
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
          <div style="font-size:14px;font-weight:600;margin-bottom:4px;">
            <a href="#slide-${esc(s.id)}" data-jump-slide="${esc(u.id)}::${esc(s.id)}" style="text-decoration:none;">${esc(s.pageLabel)} · ${esc(s.title)}</a>
          </div>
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
      html += `<div class="empty-note">未找到匹配页面，可尝试搜索：反向传播、Sobel、积分图、K-means、PCA、SVM、ResNet、ViT、RPN、YOLO、转置卷积、U-Net、Dice、SAM。</div>`;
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
    } else if (state.view === "week12test") {
      el.innerHTML = renderWeek12Test();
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
    const { units } = getData();
    const u = units.find((x) => x.id === unitId);
    if (u && state.filterMode !== "all") {
      const target = (u.slides || []).find((s) => s.id === slideId);
      if (target) {
        const hiddenByKey = state.filterMode === "key" && target.level !== "key";
        const hiddenByCore = state.filterMode === "core" && (target.level === "skip" || target.level === "brief");
        if (hiddenByKey || hiddenByCore) {
          state.filterMode = "all";
        }
      }
    }
    state.view = unitId;
    state.search = "";
    const inp = document.getElementById("search-input");
    if (inp) inp.value = "";
    saveState(state);
    renderAll();
    requestAnimationFrame(() => {
      const node = document.getElementById(`slide-${slideId}`);
      if (node) node.scrollIntoView({ behavior: "smooth", block: "start" });
    });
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

    container.querySelectorAll("[data-jump-slide]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        const parts = (el.getAttribute("data-jump-slide") || "").split("::");
        if (parts.length === 2) jumpToSlide(parts[0], parts[1]);
      });
    });

    container.querySelectorAll("[data-filter-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filterMode = btn.getAttribute("data-filter-mode") || "all";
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

    const expBtn = container.querySelector("#expand-all-paper");
    if (expBtn) {
      expBtn.addEventListener("click", () => {
        container.querySelectorAll("details.example-details").forEach((d) => {
          d.open = true;
          renderMath(d);
        });
      });
    }
    const colBtn = container.querySelector("#collapse-all-paper");
    if (colBtn) {
      colBtn.addEventListener("click", () => {
        container.querySelectorAll("details.example-details").forEach((d) => {
          d.open = false;
        });
      });
    }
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
