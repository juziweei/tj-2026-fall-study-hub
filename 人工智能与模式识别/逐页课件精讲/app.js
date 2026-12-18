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
      <button class="nav-btn ${state.view === "overview" ? "active" : ""}" data-view="overview">考前总览与不考清单</button>
      <button class="nav-btn ${state.view === "week12test" ? "active" : ""}" data-view="week12test">第12周随堂测试（100分全解）</button>
      <button class="nav-btn ${state.view === "formulas" ? "active" : ""}" data-view="formulas">常用公式与维度速查</button>
      <button class="nav-btn ${state.view === "traps" ? "active" : ""}" data-view="traps">高频易错点与考题提醒</button>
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
      if (crumb) crumb.textContent = "考前总览与不考清单";
      if (right) right.innerHTML = "";
    } else if (state.view === "week12test") {
      if (crumb) crumb.textContent = "第 12 周随堂测试（原卷与 100 分解析）";
      if (right) right.innerHTML = `<a href="${encodePdfHref(decks.w12 ? decks.w12.pdf : "", 1)}" target="_blank" rel="noopener">第12周原版 PDF</a>`;
    } else if (state.view === "formulas") {
      if (crumb) crumb.textContent = "常用公式与维度速查";
      if (right) right.innerHTML = "";
    } else if (state.view === "traps") {
      if (crumb) crumb.textContent = "高频易错点与考题提醒";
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
        ? `<span class="level-tag level-key">核心重点</span>`
        : level === "brief"
        ? `<span class="level-tag level-brief">了解 / 一带而过</span>`
        : level === "skip"
        ? `<span class="level-tag level-skip">不考 / 可跳过</span>`
        : "";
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

    let html = `<div class="page-header">
      <h1>${esc(u.title)}</h1>
      <div class="page-meta">${esc(u.pptLabel || "")}${u.replayLabel ? ` · ${esc(u.replayLabel)}` : ""}</div>
      <div class="unit-toolbar">
        <div class="filter-row">
          <button class="filter-btn ${state.filterMode === "all" ? "active" : ""}" type="button" data-filter-mode="all">全部页面（${allSlides.length} 页）</button>
          <button class="filter-btn ${state.filterMode === "core" ? "active" : ""}" type="button" data-filter-mode="core">隐藏不考与略看（核心 ${coreCount} 页）</button>
          <button class="filter-btn ${state.filterMode === "key" ? "active" : ""}" type="button" data-filter-mode="key">仅看核心重点（${keyCount} 页）</button>
        </div>
        <div class="page-meta" style="margin-top:0;">本节可跳过/略看：${skipOrBriefCount} 页</div>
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
      html += `<div class="empty-note">当前筛选条件下暂无页面，可切回“全部页面”或“隐藏不考与略看”。</div>`;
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
      <div class="page-meta">满分 100 分（单选 48 + 判断 18 + 简答计算 14 + SAM 工程应用 20） · 期末题型与出题风格最直接的风向标</div>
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
      <p><strong>怎么用这份测试卷？</strong>这份 100 分随堂测试几乎就是期末试卷的同款模板：<strong>前 66 分考概念辨析与网络结构对比</strong>（语义 vs 实例、FCN/SegNet/U-Net/V-Net/Segmenter、插值 vs 转置卷积），<strong>后 34 分考手算操作流程 + 智能汽车落地分析</strong>（转置卷积 3×3 变 6×6 的插零步幅、SAM 实时交互与红外局限）。每道题右上角都挂了“定位课件”，点一下直接跳回对应原版 PPT 核对。</p>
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
      <h1>人工智能与模式识别 · 考前总览与不考清单</h1>
      <div class="page-meta">授课教师：${esc(meta.teacher || "张元建")} · 已收录全部 7 份原版 PPT + 第 4–5 周合授投影 + 2 道课堂分组原题，共 ${totalSlides} 页（按 11 场真实录播讲课时长与期末划重点严格校准：核心重点 ${totalKey} 页，略看/可跳过 ${totalSkip} 页）</div>
    </div>

    <div class="callout-box">
      <p><strong>高效刷完这 559 页的正确姿势：</strong>全学期 <strong>${totalKey} 页「核心重点」</strong>已按原始录播时长、11/20 &amp; 12/11 老师亲口划重点与第 12 周随堂测试严格瘦身校准（删掉了老师 1 分钟一带而过的扩展页）。点进任意一节后，直接按顶部的 <strong>「仅看核心重点」</strong> 或 <strong>「隐藏不考与略看」</strong>，把时间 100% 花在真正能拿分的页面上。</p>
      <p style="margin-top:8px;">快捷入口：<a href="#week12test" data-jump-view="week12test"><strong>第 12 周随堂测试（100分原卷+解析）</strong></a> ｜ <a href="../简答题操作过程核心清单.html" target="_blank" rel="noopener"><strong>简答题 20 个操作过程清单 ↗</strong></a> ｜ <a href="#formulas" data-jump-view="formulas"><strong>常用公式与维度速查</strong></a></p>
    </div>

    <div class="doc-section">
      <div class="doc-label">一、考试安排与试卷出题风格</div>
      <div class="doc-body">
        <ul>
          <li><strong>考试时间与地点</strong>：${esc(exam.date)} ${esc(exam.time)}，${esc(exam.room)}（课程代码 ${esc(exam.code)}）。</li>
          <li><strong>四类高频题型</strong>（参考第 12 周随堂测试与课堂反复提问）：
            <ol>
              <li><strong>概念与架构对比（选择 / 判断）</strong>：像素操作 vs 语义理解、两阶段检测 vs 单阶段检测、FCN / SegNet / U-Net / V-Net / Segmenter / SAM 的设计差异。</li>
              <li><strong>手算与操作步骤简答</strong>：单神经元反向传播更新、Sobel 梯度与边界方向、积分图求和、K-means 迭代、LBP 编码、混淆矩阵算 P/R/$F_1$、CNN/YOLO 输出维度计算、最大反池化放回位置、转置卷积插零与输出尺寸。</li>
              <li><strong>经典算法流程复述</strong>：滑动窗口与多尺度金字塔、PCA/LDA 思想对比、BoW 视觉词袋 4 步、R-CNN → Fast → Faster（RPN + RoI Pooling）演进、YOLO 网格预测、ViT 分块编码。</li>
              <li><strong>智能汽车工程应用分析</strong>：雨夜行人感知方案与小目标改进、复杂路口 YOLO 参数与精度/速度权衡、SAM 交互式标注机制及在车载红外/极端天气下的局限与微调策略。</li>
            </ol>
          </li>
        </ul>
      </div>
    </div>

    <div class="doc-section">
      <div class="doc-label">二、明确不考 / 可直接略过清单（帮省下 40% 复习时间）</div>
      <div class="doc-body">
        <p>结合张元建老师整学期课堂录播口吻与原版 PPT 标注，以下内容在各节中已标为<strong>「不考 / 可跳过」</strong>或<strong>「了解 / 推导略看」</strong>，冲刺阶段无需死磕：</p>
        <ul>
          <li><strong>第一周（导论）</strong>：课程大纲/学分/成绩构成/小组项目申报与选题展示页；PPT 上明确标灰的<strong>“非本课程重点”生成式 AI / 大模型发展史</strong>页面。</li>
          <li><strong>第四周（环境感知与颜色）</strong>：大片激光雷达 / 毫米波雷达机械拆解图与纯硬件参数表、各类传感器厂商展示图（只需掌握摄像头 vs 激光雷达 vs 毫米波雷达的核心优缺点对比与 RGB/HSV 原理）。</li>
          <li><strong>第六周（传统视觉）</strong>：高斯函数二维积分解析证明、大量重复效果图示例页（重在掌握中值 vs 高斯去噪差异、Sobel 算子手算、K-means 与积分图步骤）。</li>
          <li><strong>第七周（特征与降维）</strong>：<strong>PCA 拉格朗日乘子法求特征向量的繁琐矩阵推导</strong>、<strong>LDA 广义瑞利商逐行代数展开</strong>（记住优化目标、物理意义与 PCA 无监督 vs LDA 有监督的核心区别即可）。</li>
          <li><strong>第八周（传统分类）</strong>：<strong>SVM 拉格朗日对偶问题与 KKT 条件完整数学推导</strong>（掌握最大间隔超平面、支持向量、软间隔松弛变量 $C$、核技巧升维思想即可）。</li>
          <li><strong>第九周（深度学习）</strong>：生物神经解剖科普插图、各类优化器细碎变种（重点看梯度消失/爆炸、Sigmoid vs ReLU、CNN 共享权重与维度计算、ResNet 残差块、LSTM 三门、Self-Attention 的 $Q/K/V$ 缩放点积、ViT 分块）。</li>
          <li><strong>第十、十一周（目标检测）</strong>：YOLO 各小版本琐碎涨点实验表与大量可视化效果图（重点抓 R-CNN 家族演进、Anchor/RPN/NMS/IoU、YOLO v1 网格输出张量与检测框解码、DETR 二分图匹配去 NMS）。</li>
          <li><strong>第十二周（语义分割与 SAM）</strong>：医学细胞数据集冗长消融数字表与大段纯展示样图（重点抓 4 种上采样、FCN/SegNet/U-Net/V-Net+Dice Loss、Segmenter 与 DeepLabv3+ 优劣、SAM 三大模块与提示消歧/零样本局限）。</li>
        </ul>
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
              <th>重点 / 核心</th>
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
                  <td style="white-space:nowrap;">${kc} 重点 / ${cc} 核心</td>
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
      <div class="page-meta">全学期 ${formulas.length} 条核心公式、维度计算规则与考场避坑提醒</div>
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
      <h1>高频易错点与考题提醒</h1>
      <div class="page-meta">集中汇总全学期所有课件页里的红色避坑提示，考前 15 分钟快速过一遍</div>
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
