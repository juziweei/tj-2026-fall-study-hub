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
      sidebarHidden: false,
      search: "",
      formulaChapter: "all",
      quizChapter: "all",
      quizType: "all",
      quizFilter: "all"
    },
    loadState()
  );
  state.search = "";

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
    const label = document.getElementById("progress-label");
    if (label) label.textContent = `考点 ${done}/${total}`;

    const quizzes = getData().quizzes;
    const qOk = quizzes.filter((q) => state.quizStatus[q.id] === "ok").length;
    const qWrong = quizzes.filter((q) => state.quizStatus[q.id] === "wrong").length;
    const qLabel = document.getElementById("quiz-progress-label");
    if (qLabel) qLabel.textContent = `刷题 ${qOk}/${quizzes.length}${qWrong ? ` · 错题 ${qWrong}` : ""}`;
  }

  function renderSidebar() {
    const nav = document.getElementById("sidebar-nav");
    if (!nav) return;
    const { sections, formulas, quizzes } = getData();

    const groups = [
      { key: "ch2", label: "第二章 物质结构" },
      { key: "ch3", label: "第三章 化学反应规律" },
      { key: "ch4", label: "第四章 电化学基础" }
    ];

    let html = `<div class="nav-group">
      <div class="nav-group-label">总览与速查</div>
      <button class="nav-btn ${state.mode !== "formulas" && state.mode !== "quizzes" && state.activeSection === "overview" ? "active" : ""}" data-nav="overview">
        <span>考前说明与专题目录</span>
      </button>
      <button class="nav-btn ${state.mode === "formulas" ? "active" : ""}" data-mode-jump="formulas">
        <span>常用公式速查</span>
        <span class="nav-count">${formulas.length}</span>
      </button>
      <button class="nav-btn ${state.mode === "quizzes" ? "active" : ""}" data-mode-jump="quizzes">
        <span>真题与课后题自测</span>
        <span class="nav-count">${quizzes.length}</span>
      </button>
    </div>`;

    groups.forEach((g) => {
      const secs = sections.filter((s) => s.chapter === g.key);
      if (!secs.length) return;
      html += `<div class="nav-group"><div class="nav-group-label">${g.label}</div>`;
      secs.forEach((sec) => {
        const total = (sec.topics || []).length;
        const done = (sec.topics || []).filter((t) => state.masteredTopics[t.id]).length;
        const isActive =
          (state.mode === "all" || state.mode === "must" || state.mode === "traps") &&
          state.activeSection === sec.id;
        html += `<button class="nav-btn ${isActive ? "active" : ""}" data-nav="${esc(sec.id)}">
          <span>${esc(cleanText(sec.shortTitle || sec.title))}</span>
          <span class="nav-count">${done}/${total}</span>
        </button>`;
      });
      html += `</div>`;
    });

    nav.innerHTML = html;

    nav.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeSection = btn.getAttribute("data-nav");
        if (state.mode === "formulas" || state.mode === "quizzes") {
          state.mode = "all";
        }
        state.search = "";
        const inp = document.getElementById("search-input");
        if (inp) inp.value = "";
        saveState(state);
        closeMobileSidebar();
        renderAll();
        window.scrollTo({ top: 0, behavior: "instant" });
      });
    });

    nav.querySelectorAll("[data-mode-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mode = btn.getAttribute("data-mode-jump");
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

  function renderTopModes() {
    const shell = document.getElementById("app-shell");
    if (shell) shell.classList.toggle("sidebar-hidden", !!state.sidebarHidden);
    document.querySelectorAll(".mode-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-mode") === state.mode);
    });
  }

  function renderQuizCard(q) {
    const st = state.quizStatus[q.id] || "";
    const chLabel = { ch2: "第二章", ch3: "第三章", ch4: "第四章" }[q.chapter] || q.chapter;
    const optsHtml =
      q.options && q.options.length
        ? `<ol class="quiz-options" type="A">${q.options.map((o) => `<li>${cleanHtml(o)}</li>`).join("")}</ol>`
        : "";
    const metaParts = [chLabel, cleanText(q.type)];
    if (q.source) metaParts.push(cleanText(q.source));
    if (q.highFreq) metaParts.push("高频");

    return `<div class="quiz-item" data-quiz-id="${esc(q.id)}">
      <div class="quiz-meta">${esc(metaParts.join(" · "))}</div>
      <div class="quiz-stem">${cleanHtml(q.stem)}</div>
      ${optsHtml}
      <div class="quiz-actions">
        <button class="btn-sm toggle-ans-btn" type="button">查看解答</button>
        <button class="btn-sm ${st === "ok" ? "active" : ""}" type="button" data-mark="ok">已掌握</button>
        <button class="btn-sm is-warn ${st === "wrong" ? "active" : ""}" type="button" data-mark="wrong">待重刷</button>
      </div>
      <div class="quiz-answer">
        <div><strong>结论：</strong>${cleanHtml(q.answer)}</div>
        <div style="margin-top:8px;">${cleanHtml(q.explanation)}</div>
      </div>
    </div>`;
  }

  function renderTopicEntry(topic, sec, mode) {
    const mastered = !!state.masteredTopics[topic.id];
    const keyTag = topic.priority === "must" ? `<span class="level-tag level-key">重点精讲</span>` : "";

    const showPlain = mode !== "traps" && topic.plainHtml;
    const showTeacher = topic.teacher && topic.teacher.length > 0 && (mode !== "traps" || topic.priority === "must");
    const showMethod = mode !== "traps" && topic.methodHtml;
    const showTraps = !!topic.trapsHtml;
    const showFigures = mode === "all" && topic.figures && topic.figures.length > 0;

    const relatedQuizzes = (topic.quizIds || [])
      .map((qid) => getData().quizzes.find((q) => q.id === qid))
      .filter(Boolean);

    let html = `<article class="topic-entry" id="topic-${esc(topic.id)}">
      <div class="topic-head">
        <div class="topic-title-wrap">
          <h2 class="topic-title">${esc(cleanText(topic.title))}</h2>
          ${keyTag}
          ${topic.pages ? `<span class="topic-pages">PPT ${esc(topic.pages)}</span>` : ""}
          ${sec && state.search ? `<span class="topic-pages">${esc(cleanText(sec.shortTitle || sec.title))}</span>` : ""}
        </div>
        <button class="master-btn ${mastered ? "active" : ""}" type="button" data-master-id="${esc(topic.id)}">
          ${mastered ? "已掌握" : "标为已懂"}
        </button>
      </div>`;

    if (showPlain) {
      html += `<div class="topic-body">${cleanHtml(topic.plainHtml)}</div>`;
    }

    if (showMethod) {
      html += `<div class="topic-sub">
        <div class="sub-label">解题步骤与公式要点</div>
        <div>${cleanHtml(topic.methodHtml)}</div>
      </div>`;
    }

    if (showTraps) {
      html += `<div class="topic-note">
        <div class="note-title">易错与勘误</div>
        <div>${cleanHtml(topic.trapsHtml)}</div>
      </div>`;
    }

    if (showTeacher) {
      html += `<div class="topic-teacher">
        ${topic.teacher
          .map(
            (q) => `<div class="teacher-row">
              <div class="teacher-time">${esc(cleanText(q.time))}${q.tag ? ` · ${esc(cleanText(q.tag))}` : ""}</div>
              <div>${cleanHtml(q.text)}</div>
            </div>`
          )
          .join("")}
      </div>`;
    }

    if (showFigures) {
      html += `<div class="fig-grid">
        ${topic.figures
          .map(
            (f) => `<div class="fig-card" data-zoom-src="${esc(f.src)}" data-zoom-cap="${esc(cleanText(f.caption))}">
              <img src="${esc(f.src)}" alt="${esc(cleanText(f.caption))}" loading="lazy" />
              <div class="fig-cap">${esc(cleanText(f.caption))}</div>
            </div>`
          )
          .join("")}
      </div>`;
    }

    if (mode !== "traps" && relatedQuizzes.length > 0) {
      html += `<div class="quiz-list">${relatedQuizzes.map(renderQuizCard).join("")}</div>`;
    }

    html += `</article>`;
    return html;
  }

  function renderOverview() {
    const { sections, formulas, quizzes } = getData();
    const topics = allTopics();
    const mustCount = topics.filter((x) => x.topic.priority === "must").length;

    return `<div class="page-header">
      <h1>普通化学 B · 期末 90+ 冲刺与 74 题自测</h1>
      <div class="page-meta">覆盖第 2–4 章全部 ${topics.length} 个核心专题（其中必考重点 ${mustCount} 项）、${formulas.length} 条公式与 ${quizzes.length} 道历年真题及课后题</div>
    </div>

    <div class="doc-section" style="margin-top:0;">
      <div class="doc-label">考试安排与提分结构</div>
      <div class="doc-body">
        <ul>
          <li><strong>时间与权重</strong>：2027-01-07 13:30–15:30，博楼B316；期末 50% + 期中 20% + 作业 20% + 考勤 10%。</li>
          <li><strong>第二章重点</strong>：四量子数合法性、$\\mathrm{Cr/Cu/Ag}$ 与过渡金属离子排布、杂化构型与键角比较、配合物磁矩与内外轨杂化、石墨 vs 金刚石、离子极化简答句式。</li>
          <li><strong>第三章重点</strong>：恒外压功与 $\\Delta H/\\Delta U$ 换算、盖斯定律与生成焓、转向温度 $T_*=\\Delta H/\\Delta S$ 与非标态 $\\Delta_r G_m$、平衡常数 $K^\\ominus$ 与范特霍夫换温、控制变量求级数与阿伦尼乌斯求 $E_a$。</li>
          <li><strong>第四章重点</strong>：原电池符号规范（左负右正、盐桥双竖线、参与半反应的 $\\mathrm{H^+}$ 必写）、单电极/整电池能斯特方程、$\\Delta_r G_m^\\ominus=-nFE^\\ominus=-RT\\ln K^\\ominus$、金属分离默认判据 $c<10^{-5}$、电解极化与氧浓差腐蚀。</li>
        </ul>
      </div>
    </div>

    <div class="doc-section">
      <div class="doc-label">专题目录（按章节排列）</div>
      <div class="doc-body">
        <table class="nice-table">
          <thead><tr><th>专题</th><th style="white-space:nowrap;">考点</th><th style="white-space:nowrap;">重点</th><th>说明</th></tr></thead>
          <tbody>
            ${sections
              .map((sec) => {
                const total = (sec.topics || []).length;
                const must = (sec.topics || []).filter((t) => t.priority === "must").length;
                return `<tr>
                  <td><a href="#${esc(sec.id)}" data-jump-sec="${esc(sec.id)}">${esc(cleanText(sec.title))}</a></td>
                  <td style="white-space:nowrap;">${total} 项</td>
                  <td style="white-space:nowrap;">${must} 项</td>
                  <td>${esc(cleanText(sec.summary))}</td>
                </tr>`;
              })
              .join("")}
          </tbody>
        </table>
      </div>
    </div>`;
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
      { id: "all", label: "全部" },
      { id: "ch2", label: "第二章" },
      { id: "ch3", label: "第三章" },
      { id: "ch4", label: "第四章" }
    ];
    const chNames = { ch2: "第二章", ch3: "第三章", ch4: "第四章" };

    let html = `<div class="page-header">
      <h1>常用公式速查</h1>
      <div class="page-meta">全学期 ${formulas.length} 条核心公式、适用前提与单位红线</div>
    </div>
    <div class="filter-row" style="margin-bottom:20px;">
      ${chapters
        .map(
          (c) => `<button class="filter-btn ${state.formulaChapter === c.id ? "active" : ""}" type="button" data-fch="${c.id}">${c.label}</button>`
        )
        .join("")}
    </div>`;

    if (!filtered.length) {
      return html + `<div class="empty-note">没有匹配的公式，可清空搜索或切换章节。</div>`;
    }

    html += filtered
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
      .join("");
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
      { id: "ch4", label: "第四章" }
    ];
    const types = ["all", "判断", "选择", "简答/填空", "计算大题"];

    let html = `<div class="page-header">
      <h1>真题与课后题自测（共 ${quizzes.length} 题）</h1>
      <div class="page-meta">答案默认收起，先独立判断或演算再展开对照；当前显示 ${filtered.length} 题</div>
      <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn-ghost" type="button" id="expand-all-quiz">展开全部解答</button>
        <button class="btn-ghost" type="button" id="collapse-all-quiz">全部收起</button>
      </div>
    </div>
    <div class="filter-row">
      ${chs.map((c) => `<button class="filter-btn ${state.quizChapter === c.id ? "active" : ""}" type="button" data-qch="${c.id}">${c.label}</button>`).join("")}
    </div>
    <div class="filter-row" style="margin-bottom:20px;">
      ${types
        .map(
          (t) => `<button class="filter-btn ${state.quizType === t ? "active" : ""}" type="button" data-qtype="${t}">${t === "all" ? "全部题型" : t}</button>`
        )
        .join("")}
      <button class="filter-btn ${state.quizFilter === "todo" ? "active" : ""}" type="button" data-qflt="todo">仅看未掌握</button>
      <button class="filter-btn ${state.quizFilter === "wrong" ? "active" : ""}" type="button" data-qflt="wrong">仅看错题</button>
    </div>`;

    if (!filtered.length) {
      return html + `<div class="empty-note">当前筛选条件下没有题目，可切回「全部章节」或「全部题型」。</div>`;
    }

    return html + filtered.map(renderQuizCard).join("");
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

      html = `<div class="page-header">
        <h1>搜索：${esc(state.search)}</h1>
        <div class="page-meta">找到 ${matches.length} 个相关考点</div>
      </div>`;
      if (!matches.length) {
        html += `<div class="empty-note">未找到匹配考点，可尝试搜索：极化、能斯特、转向温度、甘汞、超电势、盐桥。</div>`;
      } else {
        html += matches.map((m) => renderTopicEntry(m.topic, m.sec, state.mode)).join("");
      }
    } else if (state.activeSection === "overview" && state.mode === "all") {
      html = renderOverview();
    } else {
      const targetSections =
        state.activeSection === "overview"
          ? sections
          : sections.filter((s) => s.id === state.activeSection);

      if (state.activeSection === "overview" && state.mode === "must") {
        html += `<div class="page-header"><h1>全书重点考点汇总</h1><div class="page-meta">仅展示标为「重点精讲」的高频核心与大题模块</div></div>`;
      } else if (state.activeSection === "overview" && state.mode === "traps") {
        html += `<div class="page-header"><h1>全书易错与课件勘误</h1><div class="page-meta">集中汇总单位红线、概念陷阱与课件印刷勘误</div></div>`;
      }

      let renderedCount = 0;
      targetSections.forEach((sec) => {
        const topics = (sec.topics || []).filter((t) => {
          if (state.mode === "must") return t.priority === "must";
          if (state.mode === "traps") return !!t.trapsHtml;
          return true;
        });
        if (!topics.length) return;
        renderedCount += topics.length;

        if (targetSections.length === 1) {
          const metaParts = [cleanText(sec.summary)];
          if (sec.pptLabel) metaParts.push(cleanText(sec.pptLabel));
          if (sec.replayLabel) metaParts.push(cleanText(sec.replayLabel));
          html += `<div class="page-header">
            <h1>${esc(cleanText(sec.title))}</h1>
            <div class="page-meta">${esc(metaParts.filter(Boolean).join(" · "))}</div>
          </div>`;
        } else {
          html += `<div class="sec-heading">${esc(cleanText(sec.title))}</div>`;
        }

        html += topics.map((t) => renderTopicEntry(t, sec, state.mode)).join("");
      });

      if (!renderedCount) {
        html += `<div class="empty-note">该小节在此过滤条件下没有条目，可切换至「全部精讲」。</div>`;
      }
    }

    container.innerHTML = html;
    bindDynamicEvents(container);
    renderMath(container);
  }

  function bindDynamicEvents(container) {
    container.querySelectorAll("[data-master-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-master-id");
        state.masteredTopics[id] = !state.masteredTopics[id];
        saveState(state);
        renderAll();
      });
    });

    container.querySelectorAll("[data-jump-sec]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        state.activeSection = el.getAttribute("data-jump-sec");
        state.mode = "all";
        saveState(state);
        renderAll();
        window.scrollTo({ top: 0, behavior: "instant" });
      });
    });

    container.querySelectorAll(".quiz-item").forEach((item) => {
      const qid = item.getAttribute("data-quiz-id");
      const toggleBtn = item.querySelector(".toggle-ans-btn");
      const ans = item.querySelector(".quiz-answer");
      if (toggleBtn && ans) {
        toggleBtn.addEventListener("click", () => {
          const open = ans.classList.toggle("open");
          toggleBtn.textContent = open ? "收起解答" : "查看解答";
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

    container.querySelectorAll("[data-fch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.formulaChapter = btn.getAttribute("data-fch");
        saveState(state);
        renderMainContent();
      });
    });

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
        container.querySelectorAll(".toggle-ans-btn").forEach((b) => (b.textContent = "收起解答"));
      });
    }
    const colAll = container.querySelector("#collapse-all-quiz");
    if (colAll) {
      colAll.addEventListener("click", () => {
        container.querySelectorAll(".quiz-answer").forEach((a) => a.classList.remove("open"));
        container.querySelectorAll(".toggle-ans-btn").forEach((b) => (b.textContent = "查看解答"));
      });
    }

    container.querySelectorAll("[data-zoom-src]").forEach((card) => {
      card.addEventListener("click", () => {
        const lb = document.getElementById("lightbox");
        const img = document.getElementById("lightbox-img");
        const cap = document.getElementById("lightbox-cap");
        if (lb && img && cap) {
          img.src = card.getAttribute("data-zoom-src");
          cap.textContent = card.getAttribute("data-zoom-cap");
          lb.classList.add("open");
          lb.setAttribute("aria-hidden", "false");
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
    document.getElementById("toggle-sidebar-btn")?.addEventListener("click", () => {
      if (window.innerWidth <= 860) {
        document.getElementById("sidebar")?.classList.toggle("open");
        document.getElementById("sidebar-backdrop")?.classList.toggle("open");
      } else {
        state.sidebarHidden = !state.sidebarHidden;
        saveState(state);
        renderTopModes();
      }
    });
    document.getElementById("sidebar-backdrop")?.addEventListener("click", closeMobileSidebar);

    document.querySelectorAll(".mode-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mode = btn.getAttribute("data-mode");
        saveState(state);
        renderAll();
        window.scrollTo({ top: 0, behavior: "instant" });
      });
    });

    const searchInput = document.getElementById("search-input");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.search = searchInput.value;
        renderMainContent();
      });
    }

    const lb = document.getElementById("lightbox");
    const closeLb = () => {
      lb?.classList.remove("open");
      lb?.setAttribute("aria-hidden", "true");
    };
    document.getElementById("lightbox-close")?.addEventListener("click", closeLb);
    lb?.addEventListener("click", (e) => {
      if (e.target === lb) closeLb();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLb();
    });

    renderAll();
  });
})();
