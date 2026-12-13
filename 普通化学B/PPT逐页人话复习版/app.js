(function () {
  const STORE_KEY = "tongji_chemB_ppt_reader_v1";

  function loadState() {
    try {
      return JSON.parse(localStorage.getItem(STORE_KEY) || "{}") || {};
    } catch (e) {
      return {};
    }
  }
  function saveState() {
    try {
      localStorage.setItem(
        STORE_KEY,
        JSON.stringify({
          deckId: state.deckId,
          pageByDeck: state.pageByDeck,
          donePages: state.donePages,
          view: state.view,
          filter: state.filter,
          hideSol: state.hideSol
        })
      );
    } catch (e) {}
  }

  const saved = loadState();
  const state = {
    deckId: saved.deckId || "d21a",
    pageByDeck: saved.pageByDeck || {},
    donePages: saved.donePages || {}, // "d21a:12": true
    view: saved.view || "reader", // reader | scroll
    filter: saved.filter || "all", // all | content | must | practice | trap
    search: "",
    hideSol: !!saved.hideSol
  };

  function getApp() {
    return window.PPT_APP || { decks: [], pagesByDeck: {} };
  }
  function getDecks() {
    return getApp().decks || [];
  }
  function getDeck(id) {
    return getDecks().find((d) => d.id === id) || getDecks()[0];
  }
  function getPages(deckId) {
    return (getApp().pagesByDeck && getApp().pagesByDeck[deckId]) || [];
  }
  function pad3(n) {
    return String(n).padStart(3, "0");
  }
  function slideImgSrc(deckId, pageNum) {
    return `slides/${deckId}/p${pad3(pageNum)}.jpg`;
  }
  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function stripHtml(html) {
    return String(html || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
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

  function matchesFilter(p, flt) {
    if (flt === "all") return true;
    if (flt === "content") return p.level !== "skip";
    if (flt === "must") return p.level === "must" || p.level === "high";
    if (flt === "practice") return p.kind === "example" || p.kind === "exercise";
    if (flt === "trap") return Boolean(p.trap && p.trap.trim());
    return true;
  }

  function getFilteredPages(deckId) {
    const pages = getPages(deckId);
    const flt = pages.filter((p) => matchesFilter(p, state.filter));
    return flt;
  }

  function levelBadge(level) {
    if (level === "must") return `<span class="badge badge-must">🔴 必考核心</span>`;
    if (level === "high") return `<span class="badge badge-high">🟠 高频重点</span>`;
    if (level === "skip") return `<span class="badge badge-skip">⚪ 封面/过渡可速扫</span>`;
    return `<span class="badge badge-core">🔵 主线理解</span>`;
  }

  function kindBadge(kind) {
    const map = {
      example: "🧮 课堂例题",
      exercise: "📝 本节习题",
      summary: "📌 阶段总结",
      intro: "📖 导入/目录"
    };
    return map[kind] ? `<span class="badge badge-kind">${map[kind]}</span>` : "";
  }

  function updateProgressUI() {
    const decks = getDecks();
    let totalAll = 0;
    let doneAll = 0;
    decks.forEach((d) => {
      const ps = getPages(d.id);
      totalAll += ps.length || d.pageCount;
      ps.forEach((p) => {
        if (state.donePages[`${d.id}:${p.page}`]) doneAll++;
      });
    });
    const pct = totalAll ? Math.round((doneAll / totalAll) * 100) : 0;
    const progText = document.getElementById("overall-prog-text");
    const progFill = document.getElementById("overall-prog-fill");
    if (progText) progText.textContent = `${doneAll} / ${totalAll} 页 (${pct}%)`;
    if (progFill) progFill.style.width = `${pct}%`;

    const cur = getDeck(state.deckId);
    if (cur) {
      const curPages = getPages(cur.id);
      const curDone = curPages.filter((p) => state.donePages[`${cur.id}:${p.page}`]).length;
      const curMust = curPages.filter((p) => p.level === "must").length;
      const sub = document.getElementById("deck-prog-sub");
      if (sub) sub.textContent = `当前课件已看 ${curDone}/${curPages.length} 页 · 🔴 必考 ${curMust} 页`;
      const topTitle = document.getElementById("current-deck-title");
      if (topTitle) topTitle.textContent = cur.title;
    }
  }

  function renderSidebar() {
    const el = document.getElementById("deck-list");
    if (!el) return;
    const decks = getDecks();
    const groups = [
      { ch: "ch2", label: "第二章 · 物质结构（324 页）" },
      { ch: "ch3", label: "第三章 · 化学反应规律（241 页）" },
      { ch: "ch4", label: "第四章 · 电化学基础（133 页）" }
    ];

    let html = "";
    groups.forEach((g) => {
      html += `<div class="ch-heading">${g.label}</div>`;
      decks
        .filter((d) => d.chapter === g.ch)
        .forEach((d) => {
          const ps = getPages(d.id);
          const total = ps.length || d.pageCount;
          const done = ps.filter((p) => state.donePages[`${d.id}:${p.page}`]).length;
          const must = ps.filter((p) => p.level === "must").length;
          const pct = total ? Math.round((done / total) * 100) : 0;
          html += `<button class="deck-btn ${d.id === state.deckId ? "active" : ""}" data-deck="${esc(d.id)}">
            <div class="deck-btn-top">
              <span>${esc(d.shortTitle)}</span>
              <span style="font-size:11.5px;opacity:.8;">${total}页</span>
            </div>
            <div class="deck-btn-meta">
              <span>🔴 ${must} 必考</span>
              <span>已看 ${done}/${total}</span>
            </div>
            <div class="deck-mini-bar"><div class="deck-mini-fill" style="width:${pct}%"></div></div>
          </button>`;
        });
    });

    el.innerHTML = html;
    el.querySelectorAll("[data-deck]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.deckId = btn.getAttribute("data-deck");
        state.search = "";
        const si = document.getElementById("global-search");
        const sc = document.getElementById("search-clear");
        if (si) si.value = "";
        if (sc) sc.classList.remove("visible");
        saveState();
        closeMobileDrawer();
        renderAll();
      });
    });
  }

  function renderExplanationBlocks(p, allowHideSol) {
    let html = "";
    if (p.plain) {
      html += `<div class="sec-card plain">
        <div class="sec-label">💡 这一页的人话完整精讲</div>
        <div class="sec-body">${p.plain}</div>
      </div>`;
    }
    if (p.teacher) {
      html += `<div class="sec-card teacher">
        <div class="sec-label">🎙️ 伏露露老师讲到这页怎么说${p.lecture ? ` <span style="font-weight:500;font-size:12px;opacity:.85;">(${esc(p.lecture)})</span>` : ""}</div>
        <div class="sec-body">${p.teacher}</div>
      </div>`;
    }
    if (p.exam) {
      const isPractice = p.kind === "example" || p.kind === "exercise";
      const hidden = allowHideSol && isPractice && state.hideSol;
      html += `<div class="sec-card exam">
        <div class="sec-label">
          <span>${isPractice ? "🧮 完整演算过程 & 标准答案" : "🎯 考场考法 / 踩分套路"}</span>
          ${allowHideSol && isPractice ? `<button class="toggle-sol-btn" data-toggle-sol="1">${hidden ? "👁️ 展开答案与步骤" : "🙈 遮住答案先自测"}</button>` : ""}
        </div>
        <div class="sec-body ${hidden ? "sol-hidden" : ""}" data-sol-body="1">${p.exam}</div>
      </div>`;
    }
    if (p.trap) {
      html += `<div class="sec-card trap">
        <div class="sec-label">💣 这一页的易错坑 & 课件勘误</div>
        <div class="sec-body">${p.trap}</div>
      </div>`;
    }
    return html;
  }

  function getActivePageObj(deckId) {
    const list = getFilteredPages(deckId);
    if (!list.length) return { list, idx: -1, page: null };
    const wantedPageNum = Number(state.pageByDeck[deckId] || list[0].page);
    let idx = list.findIndex((x) => x.page === wantedPageNum);
    if (idx === -1) {
      // pick nearest page >= wantedPageNum or first
      idx = list.findIndex((x) => x.page > wantedPageNum);
      if (idx === -1) idx = 0;
    }
    state.pageByDeck[deckId] = list[idx].page;
    return { list, idx, page: list[idx] };
  }

  function renderReaderView() {
    const stage = document.getElementById("stage");
    stage.classList.remove("scrollable");
    const deck = getDeck(state.deckId);
    const { list, idx, page } = getActivePageObj(deck.id);

    if (!page) {
      stage.innerHTML = `<div class="empty-box">
        <h3>当前筛选条件下，这份课件没有匹配的页面</h3>
        <p>点击顶部「全部页」即可恢复查看全部 ${getPages(deck.id).length} 页。</p>
      </div>`;
      return;
    }

    const doneKey = `${deck.id}:${page.page}`;
    const isDone = !!state.donePages[doneKey];
    const imgSrc = slideImgSrc(deck.id, page.page);

    const dotsHtml = list
      .map((item) => {
        const cur = item.page === page.page ? "current" : "";
        const done = state.donePages[`${deck.id}:${item.page}`] ? "is-done" : "";
        return `<button class="pdot lvl-${esc(item.level || "core")} ${cur} ${done}" data-goto-page="${item.page}" title="第 ${item.page} 页：${esc(item.title)}">${item.page}</button>`;
      })
      .join("");

    stage.innerHTML = `<div class="reader-layout">
      <section class="slide-pane">
        <div class="slide-pane-bar">
          <div class="slide-meta-badges">
            <span class="page-pill">第 ${page.page} / ${deck.pageCount} 页${state.filter !== "all" ? `（筛选 ${idx + 1}/${list.length}）` : ""}</span>
            ${levelBadge(page.level)}
            ${kindBadge(page.kind)}
          </div>
          <div style="font-size:12px;color:#94a3b8;">键盘 ← / → 翻页 · 点图全屏放大</div>
        </div>

        <div class="slide-canvas">
          <button class="slide-arrow prev" id="btn-prev-overlay" ${idx <= 0 ? "disabled" : ""} title="上一页 (←)">‹</button>
          <img id="active-slide-img" src="${esc(imgSrc)}" alt="${esc(deck.shortTitle)} 第${page.page}页" />
          <button class="slide-arrow next" id="btn-next-overlay" ${idx >= list.length - 1 ? "disabled" : ""} title="下一页 (→)">›</button>
        </div>

        <div class="slide-controls">
          <div class="ctrl-row">
            <div style="display:flex;gap:8px;align-items:center;">
              <button class="nav-btn" id="btn-prev" ${idx <= 0 ? "disabled" : ""}>← 上一页</button>
              <button class="nav-btn" id="btn-next" ${idx >= list.length - 1 ? "disabled" : ""}>下一页 →</button>
            </div>

            <div class="jump-wrap">
              <span>跳到第</span>
              <input type="number" id="jump-page-input" min="1" max="${deck.pageCount}" value="${page.page}" />
              <span>页</span>
            </div>

            <button class="nav-btn done-btn ${isDone ? "active" : ""}" id="btn-mark-done">
              ${isDone ? "✅ 本页已看懂" : "○ 标为已看懂"}
            </button>
          </div>

          <div class="page-strip" id="page-strip">${dotsHtml}</div>
        </div>
      </section>

      <section class="tutor-pane" id="tutor-pane">
        <div class="tutor-head">
          <h2>P.${page.page} · ${esc(page.title)}</h2>
          <div class="tutor-sub-row">
            ${levelBadge(page.level)}
            ${kindBadge(page.kind)}
            ${page.lecture ? `<span class="badge badge-lec">🎙️ ${esc(page.lecture)}</span>` : ""}
          </div>
        </div>
        ${renderExplanationBlocks(page, true)}
      </section>
    </div>`;

    const goOffset = (delta) => {
      const nextIdx = idx + delta;
      if (nextIdx >= 0 && nextIdx < list.length) {
        state.pageByDeck[deck.id] = list[nextIdx].page;
        saveState();
        renderAll();
      }
    };

    document.getElementById("btn-prev")?.addEventListener("click", () => goOffset(-1));
    document.getElementById("btn-next")?.addEventListener("click", () => goOffset(1));
    document.getElementById("btn-prev-overlay")?.addEventListener("click", () => goOffset(-1));
    document.getElementById("btn-next-overlay")?.addEventListener("click", () => goOffset(1));

    document.getElementById("btn-mark-done")?.addEventListener("click", () => {
      state.donePages[doneKey] = !state.donePages[doneKey];
      saveState();
      renderAll();
    });

    const jumpInput = document.getElementById("jump-page-input");
    if (jumpInput) {
      jumpInput.addEventListener("change", () => {
        const v = Math.max(1, Math.min(deck.pageCount, parseInt(jumpInput.value, 10) || 1));
        state.filter = "all";
        state.pageByDeck[deck.id] = v;
        saveState();
        renderAll();
      });
    }

    stage.querySelectorAll("[data-goto-page]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.pageByDeck[deck.id] = parseInt(btn.getAttribute("data-goto-page"), 10);
        saveState();
        renderAll();
      });
    });

    // Scroll active dot into center of strip
    const curDot = stage.querySelector(".pdot.current");
    if (curDot) curDot.scrollIntoView({ behavior: "instant", inline: "center", block: "nearest" });

    // Toggle solution hide/show
    stage.querySelectorAll("[data-toggle-sol]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.hideSol = !state.hideSol;
        saveState();
        renderReaderView();
      });
    });

    // Lightbox click
    document.getElementById("active-slide-img")?.addEventListener("click", () => {
      openLightbox(deck, list, idx);
    });

    // Preload adjacent slides for instant PowerPoint-like flipping
    [-1, 1].forEach((d) => {
      const nb = list[idx + d];
      if (nb) {
        const pre = new Image();
        pre.src = slideImgSrc(deck.id, nb.page);
      }
    });

    renderMath(document.getElementById("tutor-pane"));
  }

  function renderScrollView() {
    const stage = document.getElementById("stage");
    stage.classList.add("scrollable");
    const deck = getDeck(state.deckId);
    const list = getFilteredPages(deck.id);

    if (!list.length) {
      stage.innerHTML = `<div class="empty-box"><h3>当前筛选下没有页面</h3><p>点顶部「全部页」查看整份课件。</p></div>`;
      return;
    }

    let html = `<div class="scroll-banner">
      <div>
        <h2>${esc(deck.title)}</h2>
        <p>共展示 ${list.length} / ${deck.pageCount} 页 · 对应课堂回放：${esc(deck.lectures)}</p>
      </div>
      <div style="font-size:12.5px;color:var(--ink-3);">提示：点任意页「切到逐页伴读」可全屏大画布精读</div>
    </div>`;

    list.forEach((p) => {
      const doneKey = `${deck.id}:${p.page}`;
      const isDone = !!state.donePages[doneKey];
      const src = slideImgSrc(deck.id, p.page);
      html += `<article class="scroll-card" id="slide-card-${p.page}">
        <div class="scroll-card-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <strong>P.${p.page} · ${esc(p.title)}</strong>
            ${levelBadge(p.level)}
            ${kindBadge(p.kind)}
            ${p.lecture ? `<span class="badge badge-lec">🎙️ ${esc(p.lecture)}</span>` : ""}
          </div>
          <div style="display:flex;gap:6px;">
            <button class="open-reader-link" data-open-reader="${p.page}">🎞️ 伴读此页</button>
            <button class="open-reader-link" data-scroll-done="${p.page}" style="${isDone ? "background:#059669;color:#fff;border-color:#059669;" : ""}">
              ${isDone ? "✅ 已看懂" : "○ 标为已看懂"}
            </button>
          </div>
        </div>
        <div class="scroll-card-body">
          <div class="scroll-img-wrap">
            <img src="${esc(src)}" alt="P.${p.page}" loading="lazy" data-zoom-page="${p.page}" />
            <div class="scroll-img-cap">
              <span>${esc(deck.shortTitle)} · 第 ${p.page} / ${deck.pageCount} 页</span>
              <span>点图放大</span>
            </div>
          </div>
          <div>${renderExplanationBlocks(p, false)}</div>
        </div>
      </article>`;
    });

    stage.innerHTML = html;

    stage.querySelectorAll("[data-open-reader]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.pageByDeck[deck.id] = parseInt(btn.getAttribute("data-open-reader"), 10);
        state.view = "reader";
        saveState();
        renderAll();
      });
    });

    stage.querySelectorAll("[data-scroll-done]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pn = parseInt(btn.getAttribute("data-scroll-done"), 10);
        const k = `${deck.id}:${pn}`;
        state.donePages[k] = !state.donePages[k];
        saveState();
        updateProgressUI();
        renderSidebar();
        const isD = !!state.donePages[k];
        btn.textContent = isD ? "✅ 已看懂" : "○ 标为已看懂";
        btn.style.background = isD ? "#059669" : "";
        btn.style.color = isD ? "#fff" : "";
        btn.style.borderColor = isD ? "#059669" : "";
      });
    });

    stage.querySelectorAll("[data-zoom-page]").forEach((img) => {
      img.addEventListener("click", () => {
        const pn = parseInt(img.getAttribute("data-zoom-page"), 10);
        const i = list.findIndex((x) => x.page === pn);
        openLightbox(deck, list, Math.max(0, i));
      });
    });

    renderMath(stage);
  }

  function renderSearchResults() {
    const stage = document.getElementById("stage");
    stage.classList.add("scrollable");
    const q = state.search.trim().toLowerCase();
    const hits = [];

    getDecks().forEach((deck) => {
      getPages(deck.id).forEach((p) => {
        const hay = `${p.title} ${p.lecture || ""} ${stripHtml(p.plain)} ${stripHtml(p.teacher)} ${stripHtml(p.exam)} ${stripHtml(p.trap)}`.toLowerCase();
        if (hay.includes(q)) {
          hits.push({ deck, page: p, hay });
        }
      });
    });

    let html = `<div class="scroll-banner">
      <div>
        <h2>🔍 全学期 698 页搜索：“${esc(state.search)}”</h2>
        <p>共找到 <strong>${hits.length}</strong> 页匹配内容，点击任意卡片直接跳到那一页看原 PPT + 人话精讲！</p>
      </div>
    </div>`;

    if (!hits.length) {
      html += `<div class="empty-box">没有搜到“${esc(state.search)}”，换个简短关键词试试（如：量子数、极化、盖斯、转向温度、能斯特、盐桥、超电势、氧浓差）。</div>`;
    } else {
      hits.slice(0, 120).forEach(({ deck, page }) => {
        const rawSnippet = stripHtml(page.plain || page.exam || page.teacher || "");
        const pos = rawSnippet.toLowerCase().indexOf(q);
        const start = Math.max(0, pos - 35);
        const snippet = (start > 0 ? "…" : "") + rawSnippet.slice(start, start + 140) + (rawSnippet.length > start + 140 ? "…" : "");
        html += `<div class="search-hit" data-hit-deck="${esc(deck.id)}" data-hit-page="${page.page}">
          <img src="${esc(slideImgSrc(deck.id, page.page))}" alt="P.${page.page}" loading="lazy" />
          <div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
              <span class="badge badge-lec">${esc(deck.shortTitle)} · P.${page.page}</span>
              ${levelBadge(page.level)}
              ${kindBadge(page.kind)}
            </div>
            <h3>${esc(page.title)}</h3>
            <div class="search-snippet">${esc(snippet)}</div>
          </div>
        </div>`;
      });
    }

    stage.innerHTML = html;
    stage.querySelectorAll("[data-hit-deck]").forEach((card) => {
      card.addEventListener("click", () => {
        state.deckId = card.getAttribute("data-hit-deck");
        state.pageByDeck[state.deckId] = parseInt(card.getAttribute("data-hit-page"), 10);
        state.filter = "all";
        state.view = "reader";
        state.search = "";
        const si = document.getElementById("global-search");
        const sc = document.getElementById("search-clear");
        if (si) si.value = "";
        if (sc) sc.classList.remove("visible");
        saveState();
        renderAll();
      });
    });

    renderMath(stage);
  }

  /* ===== Lightbox ===== */
  let lbContext = null;
  function openLightbox(deck, list, idx) {
    lbContext = { deck, list, idx };
    updateLightbox();
    document.getElementById("lightbox")?.classList.add("open");
  }
  function updateLightbox() {
    if (!lbContext) return;
    const { deck, list, idx } = lbContext;
    const item = list[idx];
    if (!item) return;
    const img = document.getElementById("lightbox-img");
    const cap = document.getElementById("lightbox-caption");
    if (img) img.src = slideImgSrc(deck.id, item.page);
    if (cap) cap.textContent = `${deck.title} · 第 ${item.page} / ${deck.pageCount} 页 · ${item.title}`;
  }
  function stepLightbox(delta) {
    if (!lbContext) return;
    const ni = lbContext.idx + delta;
    if (ni >= 0 && ni < lbContext.list.length) {
      lbContext.idx = ni;
      updateLightbox();
      // Sync underlying reader page too
      state.pageByDeck[lbContext.deck.id] = lbContext.list[ni].page;
      saveState();
      if (state.view === "reader" && !state.search.trim()) renderReaderView();
    }
  }
  function closeLightbox() {
    document.getElementById("lightbox")?.classList.remove("open");
    lbContext = null;
  }

  function closeMobileDrawer() {
    document.getElementById("deck-sidebar")?.classList.remove("mobile-open");
    document.getElementById("drawer-backdrop")?.classList.remove("open");
  }

  function renderTopControls() {
    document.querySelectorAll("[data-view]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-view") === state.view);
    });
    document.querySelectorAll("[data-filter]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-filter") === state.filter);
    });
  }

  function renderAll() {
    updateProgressUI();
    renderSidebar();
    renderTopControls();
    if (state.search.trim()) {
      renderSearchResults();
    } else if (state.view === "scroll") {
      renderScrollView();
    } else {
      renderReaderView();
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    // Sidebar toggle
    document.getElementById("toggle-sidebar-btn")?.addEventListener("click", () => {
      const sb = document.getElementById("deck-sidebar");
      const bd = document.getElementById("drawer-backdrop");
      if (window.innerWidth <= 1080) {
        sb?.classList.toggle("mobile-open");
        bd?.classList.toggle("open");
      } else {
        sb?.classList.toggle("collapsed");
      }
    });
    document.getElementById("drawer-backdrop")?.addEventListener("click", closeMobileDrawer);

    // View mode switch
    document.querySelectorAll("[data-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.view = btn.getAttribute("data-view");
        saveState();
        renderAll();
      });
    });

    // Filter switch
    document.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filter = btn.getAttribute("data-filter");
        saveState();
        renderAll();
      });
    });

    // Global search
    const si = document.getElementById("global-search");
    const sc = document.getElementById("search-clear");
    if (si) {
      si.addEventListener("input", () => {
        state.search = si.value;
        sc?.classList.toggle("visible", !!state.search);
        renderAll();
      });
    }
    if (sc && si) {
      sc.addEventListener("click", () => {
        si.value = "";
        state.search = "";
        sc.classList.remove("visible");
        renderAll();
      });
    }

    // Lightbox events
    document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
    document.getElementById("lightbox-prev")?.addEventListener("click", () => stepLightbox(-1));
    document.getElementById("lightbox-next")?.addEventListener("click", () => stepLightbox(1));
    document.getElementById("lightbox")?.addEventListener("click", (e) => {
      if (e.target.id === "lightbox") closeLightbox();
    });

    // Keyboard navigation
    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (lbContext) {
        if (e.key === "Escape") closeLightbox();
        else if (e.key === "ArrowLeft") stepLightbox(-1);
        else if (e.key === "ArrowRight") stepLightbox(1);
        return;
      }
      if (state.view === "reader" && !state.search.trim()) {
        if (e.key === "ArrowLeft") {
          document.getElementById("btn-prev")?.click();
        } else if (e.key === "ArrowRight") {
          document.getElementById("btn-next")?.click();
        }
      }
    });

    renderAll();
  });
})();
