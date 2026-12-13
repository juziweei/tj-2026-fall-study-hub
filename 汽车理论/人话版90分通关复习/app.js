(function () {
  const STORAGE_KEY = "tongji_vehicle_clean_v1";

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
      formulaChapter: "all",
      quizChapter: "all",
      topicSlideIdx: {},
      topicExpandAll: {}
    },
    loadState()
  );
  state.search = "";

  function getData() {
    const d = window.VEH_DATA || {};
    return {
      meta: d.meta || {},
      decks: d.decks || {},
      sections: d.sections || [],
      formulas: d.formulas || [],
      quizzes: d.quizzes || [],
      slideMap: window.SLIDE_MAP || {}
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

  function parsePageNumbers(pagesStr, maxPages) {
    if (!pagesStr) return [];
    const nums = [];
    const seen = new Set();
    const cleaned = String(pagesStr).replace(/[–—~～]/g, "-");
    const m = cleaned.match(/p\.?\s*([0-9,\s\-]+)/i);
    if (!m) return [];
    m[1].split(",").forEach((part) => {
      const seg = part.trim();
      if (!seg) return;
      const range = seg.match(/^(\d+)\s*-\s*(\d+)$/);
      if (range) {
        const a = Math.max(1, parseInt(range[1], 10));
        const b = Math.min(maxPages || 999, parseInt(range[2], 10));
        for (let x = a; x <= b; x++) {
          if (!seen.has(x)) {
            seen.add(x);
            nums.push(x);
          }
        }
      } else {
        const single = seg.match(/^(\d+)$/);
        if (single) {
          const x = Math.max(1, Math.min(maxPages || 999, parseInt(single[1], 10)));
          if (!seen.has(x)) {
            seen.add(x);
            nums.push(x);
          }
        }
      }
    });
    return nums;
  }

  function buildTopicSlides(topic) {
    const { decks, slideMap } = getData();
    const deckKey = topic.pptDeck;
    const deck = decks[deckKey];
    const dMap = slideMap[deckKey] || {};
    const slides = [];
    const keyPageToIdx = {};
    const keyPageList = [];
    const extraFigs = [];
    const figCaptionsByPage = {};
    const pageNotes = topic.pageNotes || {};

    (topic.figures || []).forEach((f) => {
      const sm = String(f.src || "").match(/assets\/slides\/([a-z0-9]+)_p(\d+)\.jpg$/i);
      if (sm && sm[1] === deckKey) {
        const pno = parseInt(sm[2], 10);
        if (!figCaptionsByPage[pno]) figCaptionsByPage[pno] = f.caption || "";
        if (keyPageList.indexOf(pno) === -1) keyPageList.push(pno);
      } else if (f.src) {
        extraFigs.push(f);
      }
    });

    let pageList = [];
    if (Array.isArray(topic.slidePages) && topic.slidePages.length) {
      pageList = topic.slidePages.slice();
    } else {
      pageList = parsePageNumbers(topic.pages, deck ? deck.pages : 999);
    }
    if (topic.pptPage && pageList.indexOf(topic.pptPage) === -1) {
      pageList.unshift(topic.pptPage);
      pageList.sort((a, b) => a - b);
    }
    keyPageList.forEach((pno) => {
      if (pageList.indexOf(pno) === -1) pageList.push(pno);
    });
    pageList.sort((a, b) => a - b);

    const shortDeckName = deck ? deck.label.replace(/\.pdf$/i, "") : "";

    pageList.forEach((pno) => {
      const imgs = dMap[String(pno)] || [];
      if (imgs.length && keyPageToIdx[pno] === undefined) {
        keyPageToIdx[pno] = slides.length;
      }
      imgs.forEach((src) => {
        const extraCap = figCaptionsByPage[pno]
          ? ` · ${figCaptionsByPage[pno].replace(/^第[^ ]+ p\.\d+[–-]?\d*\s*/, "")}`
          : "";
        slides.push({
          src,
          page: pno,
          label: `${shortDeckName} p.${pno}`,
          caption: `${shortDeckName} p.${pno}${extraCap}`,
          note: pageNotes[String(pno)] || figCaptionsByPage[pno] || ""
        });
      });
    });

    extraFigs.forEach((f) => {
      slides.push({
        src: f.src,
        page: null,
        label: f.caption || "补充图解",
        caption: f.caption || "补充图解",
        note: f.caption || ""
      });
    });

    let defaultIdx = 0;
    if (topic.pptPage && keyPageToIdx[topic.pptPage] !== undefined) {
      defaultIdx = keyPageToIdx[topic.pptPage];
    }

    const keyShortcuts = keyPageList
      .filter((p) => keyPageToIdx[p] !== undefined)
      .map((p) => ({ page: p, idx: keyPageToIdx[p] }));

    return { slides, defaultIdx, keyShortcuts };
  }

  function renderSidebar() {
    const nav = document.getElementById("sidebar-nav");
    if (!nav) return;
    const { sections } = getData();

    const groups = [
      { key: "req", label: "课程结构与考核" },
      { key: "ch1", label: "第一章 作用在汽车上的外力（63p）" },
      { key: "ch2", label: "第二章 汽车的动力性（56p）" },
      { key: "ch3", label: "第三章 经济性与参数匹配（46p）" },
      { key: "ch4", label: "第四章 汽车的制动性（44p）" },
      { key: "ch5", label: "第五章 操纵稳定性（72p）" },
      { key: "ch6", label: "第六章 噪声与振动性能（55p）" }
    ];

    let html = `<div class="nav-group">
      <div class="nav-group-label">总览与速查</div>
      <button class="nav-btn ${state.view === "overview" ? "active" : ""}" data-view="overview">考前总览与338页目录</button>
      <button class="nav-btn ${state.view === "formulas" ? "active" : ""}" data-view="formulas">全书公式速查</button>
      <button class="nav-btn ${state.view === "quizzes" ? "active" : ""}" data-view="quizzes">作业母题与经典刷题</button>
      <button class="nav-btn ${state.view === "traps" ? "active" : ""}" data-view="traps">易错点与课件勘误</button>
    </div>`;

    groups.forEach((g) => {
      const secs = sections.filter((s) => s.chapter === g.key);
      if (!secs.length) return;
      html += `<div class="nav-group"><div class="nav-group-label">${g.label}</div>`;
      secs.forEach((sec) => {
        const cleanLabel = (sec.shortTitle || sec.title).replace(/\s*·\s*/g, " ");
        html += `<button class="nav-btn ${state.view === sec.id ? "active" : ""}" data-view="${esc(sec.id)}">${esc(cleanLabel)}</button>`;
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
    const { sections, decks } = getData();

    if (shell) shell.classList.toggle("sidebar-hidden", !!state.sidebarHidden);

    if (state.search.trim()) {
      if (crumb) crumb.textContent = `搜索：${state.search.trim()}`;
      if (right) right.innerHTML = "";
      return;
    }

    if (state.view === "overview") {
      if (crumb) crumb.textContent = "考前总览与 338 页全课件目录";
      if (right) right.innerHTML = `<a href="../复习目录.html">返回旧版目录</a>`;
    } else if (state.view === "formulas") {
      if (crumb) crumb.textContent = "全书常用公式速查";
      if (right) right.innerHTML = "";
    } else if (state.view === "quizzes") {
      if (crumb) crumb.textContent = "作业母题与经典例题刷题";
      if (right) right.innerHTML = "";
    } else if (state.view === "traps") {
      if (crumb) crumb.textContent = "易错点与课件勘误汇总";
      if (right) right.innerHTML = "";
    } else {
      const sec = sections.find((s) => s.id === state.view);
      if (crumb) crumb.textContent = sec ? sec.title : "汽车理论";
      const deck = sec && sec.defaultDeck ? decks[sec.defaultDeck] : null;
      if (right) {
        right.innerHTML = deck
          ? `<a href="${esc(deck.pdf)}#page=${sec.defaultPage || 1}" target="_blank" rel="noopener">打开原版 PDF</a>`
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
      <div class="example-meta">例题 ${idx + 1}${q.type ? ` · ${esc(q.type)}` : ""}${q.source ? ` · ${esc(q.source)}` : ""}</div>
      <div class="example-stem">${q.stem}</div>
      ${optsHtml}
      <details class="example-details">
        <summary>查看完整解答</summary>
        <div class="example-sol">
          <div><strong>结论：</strong>${q.answer}</div>
          <div style="margin-top:8px;">${q.explanation}</div>
        </div>
      </details>
    </div>`;
  }

  function renderSlideStage(topic) {
    const { slides, defaultIdx, keyShortcuts } = buildTopicSlides(topic);
    if (!slides.length) return "";

    const curIdx =
      state.topicSlideIdx[topic.id] !== undefined
        ? Math.max(0, Math.min(slides.length - 1, state.topicSlideIdx[topic.id]))
        : defaultIdx;
    const expanded = !!state.topicExpandAll[topic.id];
    const cur = slides[curIdx];

    if (expanded) {
      return `<div class="slide-stage" data-topic-stage="${esc(topic.id)}">
        <div class="slide-bar" style="padding-top:0;padding-bottom:10px;">
          <div class="slide-bar-left"><span>已平铺本主题全部 ${slides.length} 张原版课件（点击图片可放大）</span></div>
          <div class="slide-bar-right">
            <button class="slide-nav-btn" type="button" data-slide-toggle="${esc(topic.id)}">收起为单张翻页</button>
          </div>
        </div>
        <div class="slide-stack">
          ${slides
            .map(
              (s, i) => `<div class="slide-stack-item">
                <figure>
                  <div class="slide-frame">
                    <img src="${esc(s.src)}" alt="${esc(s.caption)}" loading="${i < 2 ? "eager" : "lazy"}" data-zoom-src="${esc(s.src)}" data-zoom-cap="${esc(s.caption)}" />
                  </div>
                  <figcaption>${i + 1} / ${slides.length} · ${esc(s.label)}${s.note ? ` — ${s.note}` : ""}</figcaption>
                </figure>
              </div>`
            )
            .join("")}
        </div>
      </div>`;
    }

    const keyBar =
      keyShortcuts.length > 0
        ? `<span class="key-pages">关键页：${keyShortcuts
            .map(
              (k) =>
                `<button class="key-page-btn ${cur.page === k.page ? "active" : ""}" type="button" data-slide-topic="${esc(topic.id)}" data-slide-to="${k.idx}">p.${k.page}</button>`
            )
            .join("")}</span>`
        : "";

    return `<div class="slide-stage" data-topic-stage="${esc(topic.id)}">
      <div class="slide-frame">
        <img src="${esc(cur.src)}" alt="${esc(cur.caption)}" data-zoom-src="${esc(cur.src)}" data-zoom-cap="${esc(cur.caption)}" />
      </div>
      <div class="slide-bar">
        <div class="slide-bar-left">
          <span><strong>${esc(cur.label)}</strong>（${curIdx + 1} / ${slides.length}）</span>
          ${keyBar}
        </div>
        <div class="slide-bar-right">
          ${
            slides.length > 1
              ? `<button class="slide-nav-btn" type="button" data-slide-topic="${esc(topic.id)}" data-slide-to="${curIdx - 1}" ${curIdx === 0 ? "disabled" : ""}>上一张</button>
                 <button class="slide-nav-btn" type="button" data-slide-topic="${esc(topic.id)}" data-slide-to="${curIdx + 1}" ${curIdx === slides.length - 1 ? "disabled" : ""}>下一张</button>
                 <button class="slide-nav-btn" type="button" data-slide-toggle="${esc(topic.id)}">展开全部 ${slides.length} 张</button>`
              : ""
          }
        </div>
      </div>
      ${cur.note ? `<div class="slide-micro-note"><strong>本页导读（${esc(cur.label)}）：</strong>${cur.note}</div>` : ""}
    </div>`;
  }

  function renderTopic(topic) {
    const { quizzes } = getData();
    const related = (topic.quizIds || [])
      .map((id) => quizzes.find((q) => q.id === id))
      .filter(Boolean);

    const badge =
      topic.priority === "must"
        ? `<span class="tag-key">核心必会</span>`
        : topic.priority === "preview"
        ? `<span class="tag-preview">原课件预习</span>`
        : topic.priority === "skim"
        ? `<span class="tag-preview">略读了解</span>`
        : "";

    let html = `<article class="topic-block" id="topic-${esc(topic.id)}">
      <div class="topic-head">
        <h2>${esc(topic.title)}${badge}</h2>
        ${topic.pages ? `<span class="topic-pages">${esc(topic.pages)}</span>` : ""}
      </div>
      ${renderSlideStage(topic)}`;

    if (topic.plainHtml) {
      html += `<div class="note-section">
        <div class="note-label">人话精讲（从零学会这一块）</div>
        <div class="note-content">${topic.plainHtml}</div>
      </div>`;
    }

    if (topic.methodHtml) {
      html += `<div class="note-section">
        <div class="note-label">公式、对比表与解题步骤</div>
        <div class="note-content">${topic.methodHtml}</div>
      </div>`;
    }

    if (topic.trapsHtml) {
      html += `<div class="note-section note-traps">
        <div class="note-label">难点、易错与课件勘误</div>
        <div class="note-content">${topic.trapsHtml}</div>
      </div>`;
    }

    if (topic.teacher && topic.teacher.length) {
      html += `<div class="note-section note-teacher">
        <div class="note-label">老师课堂强调与原话</div>
        <div class="note-content">
          ${topic.teacher
            .map(
              (t) => `<div class="teacher-row">
                <div class="teacher-meta">${esc(t.time)}${t.tag ? ` · ${esc(t.tag)}` : ""}</div>
                <div>${t.text}</div>
                ${t.audio ? `<audio class="teacher-audio" controls preload="none" src="${esc(t.audio)}"></audio>` : ""}
              </div>`
            )
            .join("")}
        </div>
      </div>`;
    }

    if (related.length) {
      html += `<div class="note-section">
        <div class="note-label">配套作业与经典例题</div>
        <div class="example-list">${related.map((q, i) => renderExampleCard(q, i)).join("")}</div>
      </div>`;
    }

    html += `</article>`;
    return html;
  }

  function renderOverview() {
    const { meta, sections, decks } = getData();
    const exam = meta.exam || { date: "2027-01-14", time: "13:30–15:30", room: "博楼B216", code: "CAS440304" };
    const totalPages = Object.values(decks).reduce((s, d) => s + (d.pages || 0), 0);

    return `<div class="page-header">
      <h1>汽车理论 · 人话版90分通关复习（全 ${totalPages} 页逐页对照）</h1>
      <div class="page-meta">授课教师：吴旭东 · 已同步至 2026-12-07 第 18 讲（含全部 7 份原课件、338 页无遗漏）</div>
      <p class="page-summary">专为“从零完整学透《汽车理论》”设计：每一页原 PPT 均已收入对应主题块（可用键盘 <code>←</code> / <code>→</code> 逐页翻看，或一键展开平铺、点击放大）；不重要的封面/过渡/标星自学页精简带过，核心物理机理、公式推导、画图题和计算大题一步不跳讲透。</p>
    </div>

    <div class="note-section" style="margin-top:0;">
      <div class="note-label">考试安排与成绩构成</div>
      <div class="note-content">
        <ul>
          <li><strong>考试时间与地点</strong>：<strong>${esc(exam.date)}（第 18 周星期四）${esc(exam.time)}</strong>，<strong>${esc(exam.room)}</strong>（课程代码 ${esc(exam.code)}，<strong>闭卷</strong>）。</li>
          <li><strong>成绩构成</strong>：出勤 10% ＋ 章节作业 20%（第 1–5 章，第六章不留作业）＋ Teamwork 15%（开放性，个人独立思路）＋ <strong>期末闭卷考试 55%</strong>。</li>
          <li><strong>授课进度（截至 12/07 第 18 讲）</strong>：第 1–5 章已全部讲完；第 6 章《汽车的噪声与振动性能》已讲至 p.19（噪声评价），p.20–55（振动评价、路面激励统计特征与单/二自由度传递）已按 55 页原课件整理完整预习精讲。</li>
        </ul>
      </div>
    </div>

    <div class="note-section">
      <div class="note-label">课堂明确不考 / 非重点自学范围</div>
      <div class="note-content">
        <ul>
          <li><strong>第七章汽车通过性</strong>（9/14 首讲明确自学、不考）；</li>
          <li><strong>第三章汽车排放性（*）</strong>（首讲及 10/21、10/26 明确自学）；</li>
          <li><strong>第一章轮胎脉冲/频域动刚度推导</strong>（9/28 说明属补充知识）；</li>
          <li><strong>第六章标星（*）自学节</strong>（动力源噪声与振动、轮胎噪声机理、风激励噪声——12/02 明确<strong>第六章考试以平顺性为主</strong>，但<strong>振动与噪声的评价方法与指标都要会</strong>，且<strong>路面激励统计特征</strong>极易两极分化）。</li>
        </ul>
      </div>
    </div>

    <div class="note-section">
      <div class="note-label">全书 ${sections.length} 节导航（${totalPages} 页原课件 100% 覆盖）</div>
      <div class="note-content">
        <table class="nice-table">
          <thead><tr><th>章节小节</th><th>学透什么（内容概要）</th><th>对应原课件</th></tr></thead>
          <tbody>
            ${sections
              .map(
                (s) => `<tr>
                  <td style="white-space:nowrap;"><a href="#${esc(s.id)}" data-jump-view="${esc(s.id)}">${esc(s.shortTitle || s.title)}</a></td>
                  <td>${esc(s.summary)}</td>
                  <td style="white-space:nowrap;">${esc(s.pptLabel || "")}</td>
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
      { id: "ch1", label: "第1章 外力" },
      { id: "ch2", label: "第2章 动力性" },
      { id: "ch3", label: "第3章 经济与匹配" },
      { id: "ch4", label: "第4章 制动性" },
      { id: "ch5", label: "第5章 操稳性" },
      { id: "ch6", label: "第6章 NVH与平顺" }
    ];
    const chNames = {
      ch1: "第一章", ch2: "第二章", ch3: "第三章",
      ch4: "第四章", ch5: "第五章", ch6: "第六章"
    };
    const list = formulas.filter(
      (f) => state.formulaChapter === "all" || f.chapter === state.formulaChapter
    );

    return `<div class="page-header">
      <h1>全书核心公式速查</h1>
      <div class="page-meta">涵盖第 1–6 章全部核心公式、单位约定、适用条件与考场高频避坑</div>
    </div>
    <div class="filter-row">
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
          <div class="formula-title">${esc(f.name)}<span>${chNames[f.chapter] || ""}${f.must ? " · 高频" : ""}</span></div>
          <div class="formula-math">${f.math}</div>
          <div class="formula-meta">
            <p><strong>符号与单位：</strong>${f.symbols}</p>
            <p><strong>适用条件：</strong>${f.condition}</p>
            <p class="formula-warn"><strong>避坑注意：</strong>${f.trap}</p>
          </div>
        </div>`
      )
      .join("")}`;
  }

  function renderQuizzes() {
    const { quizzes } = getData();
    const tabs = [
      { id: "all", label: `全部（${quizzes.length} 题）` },
      { id: "ch1", label: "第1章" },
      { id: "ch2", label: "第2章" },
      { id: "ch3", label: "第3章" },
      { id: "ch4", label: "第4章" },
      { id: "ch5", label: "第5章" },
      { id: "ch6", label: "第6章" }
    ];
    const list = quizzes.filter(
      (q) => state.quizChapter === "all" || q.chapter === state.quizChapter
    );

    return `<div class="page-header">
      <h1>作业母题与经典刷题库</h1>
      <div class="page-meta">收录第 1–4 章全部作业大题详解 + 第 5–6 章老师强调考题与综合计算题</div>
    </div>
    <div class="filter-row">
      ${tabs
        .map(
          (t) =>
            `<button class="filter-btn ${state.quizChapter === t.id ? "active" : ""}" type="button" data-qch="${t.id}">${t.label}</button>`
        )
        .join("")}
    </div>
    <div class="example-list">${list.map((q, i) => renderExampleCard(q, i)).join("")}</div>`;
  }

  function renderTraps() {
    const { sections } = getData();
    let html = `<div class="page-header">
      <h1>易错点与原课件勘误总览</h1>
      <div class="page-meta">按章汇总所有考场易混陷阱与老师原 PDF 中已核实的印错/符号口径差异</div>
    </div>`;

    sections.forEach((sec) => {
      const items = (sec.topics || []).filter((t) => t.trapsHtml);
      if (!items.length) return;
      html += `<div class="note-section" style="margin-bottom:28px;">
        <div class="note-label" style="font-size:15.5px;border-bottom:1px solid #e4e4e7;padding-bottom:6px;margin-bottom:12px;">
          <a href="#${esc(sec.id)}" data-jump-view="${esc(sec.id)}">${esc(sec.title)}</a>
        </div>`;
      items.forEach((t) => {
        html += `<div style="margin-bottom:14px;">
          <div style="font-size:14px;font-weight:600;margin-bottom:4px;">${esc(t.title)}</div>
          <div class="note-content" style="border-left:2px solid #991b1b;padding-left:14px;">${t.trapsHtml}</div>
        </div>`;
      });
      html += `</div>`;
    });
    return html;
  }

  function renderSection(secId) {
    const { sections } = getData();
    const idx = sections.findIndex((s) => s.id === secId);
    const sec = idx >= 0 ? sections[idx] : sections[0];
    if (!sec) return `<div class="empty-note">未找到对应章节。</div>`;

    const prev = idx > 0 ? sections[idx - 1] : null;
    const next = idx >= 0 && idx < sections.length - 1 ? sections[idx + 1] : null;

    let html = `<div class="page-header">
      <h1>${esc(sec.title)}</h1>
      <div class="page-meta">${esc(sec.pptLabel || "")}${sec.replayLabel ? ` · ${esc(sec.replayLabel)}` : ""}</div>
      ${sec.summary ? `<p class="page-summary">${esc(sec.summary)}</p>` : ""}
    </div>`;

    html += (sec.topics || []).map(renderTopic).join("");

    html += `<div class="sec-footer">
      <div>${prev ? `<button class="btn-ghost" type="button" data-jump-view="${esc(prev.id)}">上一节：${esc(prev.shortTitle || prev.title)}</button>` : ""}</div>
      <div>${next ? `<button class="btn-ghost" type="button" data-jump-view="${esc(next.id)}">下一节：${esc(next.shortTitle || next.title)}</button>` : ""}</div>
    </div>`;

    return html;
  }

  function renderSearch(q) {
    const { sections } = getData();
    const ql = q.toLowerCase();
    const hits = [];
    sections.forEach((sec) => {
      (sec.topics || []).forEach((t) => {
        const hay = [
          t.title,
          t.pages,
          t.plainHtml,
          t.methodHtml,
          t.trapsHtml,
          Object.values(t.pageNotes || {}).join(" "),
          (t.teacher || []).map((x) => `${x.time} ${x.tag} ${x.text}`).join(" ")
        ]
          .join(" ")
          .toLowerCase();
        if (hay.includes(ql)) hits.push({ sec, topic: t });
      });
    });

    let html = `<div class="page-header">
      <h1>搜索：${esc(q)}</h1>
      <div class="page-meta">找到 ${hits.length} 条相关主题</div>
    </div>`;

    if (!hits.length) {
      html += `<div class="empty-note">没有找到匹配内容，试试搜索：滚动阻力、滑动率、变矩器、C曲线、I曲线、同步附着、横摆增益、前束、侧倾力矩、声压级、白噪声、单质量。</div>`;
      return html;
    }

    html += hits.map((h) => renderTopic(h.topic)).join("");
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
    } else if (state.view === "quizzes") {
      el.innerHTML = renderQuizzes();
    } else if (state.view === "traps") {
      el.innerHTML = renderTraps();
    } else {
      el.innerHTML = renderSection(state.view);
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

    container.querySelectorAll("[data-fch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.formulaChapter = btn.getAttribute("data-fch");
        saveState(state);
        renderReader();
      });
    });

    container.querySelectorAll("[data-qch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.quizChapter = btn.getAttribute("data-qch");
        saveState(state);
        renderReader();
      });
    });

    container.querySelectorAll("[data-slide-topic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tid = btn.getAttribute("data-slide-topic");
        const to = parseInt(btn.getAttribute("data-slide-to"), 10);
        if (!isNaN(to)) {
          state.topicSlideIdx[tid] = to;
          saveState(state);
          updateTopicStage(tid);
        }
      });
    });

    container.querySelectorAll("[data-slide-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tid = btn.getAttribute("data-slide-toggle");
        state.topicExpandAll[tid] = !state.topicExpandAll[tid];
        saveState(state);
        updateTopicStage(tid);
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
  }

  function updateTopicStage(tid) {
    const { sections } = getData();
    let found = null;
    sections.forEach((s) => {
      (s.topics || []).forEach((t) => {
        if (t.id === tid) found = t;
      });
    });
    if (!found) return;
    const oldStage = document.querySelector(`[data-topic-stage="${CSS.escape(tid)}"]`);
    if (!oldStage) return;
    const wrap = document.createElement("div");
    wrap.innerHTML = renderSlideStage(found);
    const nextStage = wrap.firstElementChild;
    oldStage.replaceWith(nextStage);
    bindReaderEvents(nextStage);
    renderMath(nextStage);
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
      if (e.key === "Escape") {
        closeLightbox();
        return;
      }
      if (document.activeElement && document.activeElement.tagName === "INPUT") return;
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        const stages = Array.from(document.querySelectorAll("[data-topic-stage]"));
        if (!stages.length) return;
        const mid = window.innerHeight * 0.45;
        let best = null;
        let bestDist = Infinity;
        stages.forEach((st) => {
          const r = st.getBoundingClientRect();
          if (r.bottom < 0 || r.top > window.innerHeight) return;
          const d = Math.abs((r.top + r.bottom) / 2 - mid);
          if (d < bestDist) {
            bestDist = d;
            best = st;
          }
        });
        if (!best) return;
        const tid = best.getAttribute("data-topic-stage");
        if (state.topicExpandAll[tid]) return;
        const delta = e.key === "ArrowRight" ? 1 : -1;
        const btn = best.querySelector(
          delta > 0 ? ".slide-nav-btn:nth-of-type(2)" : ".slide-nav-btn:nth-of-type(1)"
        );
        if (btn && !btn.disabled) btn.click();
      }
    });

    renderAll();
  });
})();
