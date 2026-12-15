/* ==========================================================================
   略語アトラス（Abbreviations Atlas）— アプリケーションメインロジック
   ========================================================================== */
(function () {
  "use strict";

  const TERMS = Array.isArray(window.ABBR_TERMS) ? window.ABBR_TERMS : [];
  const CATEGORIES = Array.isArray(window.ABBR_CATEGORIES) ? window.ABBR_CATEGORIES : [];
  const ABBR_TYPES = window.ABBR_TYPES || {};
  const VIDEOS = Array.isArray(window.ABBR_VIDEOS) ? window.ABBR_VIDEOS : [];

  const CAT_MAP = new Map(CATEGORIES.map((c) => [c.id, c]));
  const TERM_MAP = new Map(TERMS.map((t) => [t.id, t]));
  const VIDEO_MAP = new Map(VIDEOS.map((v) => [v.id, v]));
  const TERM_VIDEO_MAP = new Map(
    VIDEOS.filter((v) => v.termId).map((v) => [v.termId, v])
  );

  const FAV_STORAGE_KEY = "abbr_atlas_favorites_v1";
  const THEME_STORAGE_KEY = "abbr_atlas_theme_v1";
  const PAGE_SIZE = 36;
  const VIDEO_PAGE_SIZE = 16;

  const KANA_GROUPS = [
    { key: "あ", label: "あ", chars: "あいうえお" },
    { key: "か", label: "か", chars: "かきくけこがぎぐげご" },
    { key: "さ", label: "さ", chars: "さしすせそざじずぜぞ" },
    { key: "た", label: "た", chars: "たちつてとだぢづでど" },
    { key: "な", label: "な", chars: "なにぬねの" },
    { key: "は", label: "は", chars: "はひふへほばびぶべぼぱぴぷぺぽ" },
    { key: "ま", label: "ま", chars: "まみむめも" },
    { key: "や", label: "や", chars: "やゆよ" },
    { key: "ら", label: "ら", chars: "らりるれろ" },
    { key: "わ", label: "わ", chars: "わをん" }
  ];

  const ANATOMY_SAMPLE_IDS = ["laser", "wifi", "kpi", "mri", "unesco", "sos", "utc", "karaoke"];

  const state = {
    query: "",
    category: "all", // 'all' | category.id | 'myths' | 'favorites'
    type: "all", // 'all' | typeId
    index: "all", // 'all' | '0-9' | 'A'-'Z' | 'あ'-'わ'
    sort: "featured",
    visibleCount: PAGE_SIZE,
    favorites: new Set(),
    anatomyId: "laser",
    modalHistory: [],
    currentModalId: null,
    lastFocusedEl: null,
    quiz: null,
    videoFilter: "featured", // 'featured' | 'all' | 'myths' | category.id
    videoQuery: "",
    videoVisibleCount: VIDEO_PAGE_SIZE,
    currentVideoId: VIDEOS.length > 0 ? VIDEOS[0].id : null
  };

  /* ---------- Utilities ---------- */
  function formatDuration(seconds) {
    const total = Math.max(0, Math.round(Number(seconds) || 0));
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeText(str) {
    return String(str || "")
      .normalize("NFKC")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
  }

  function getIndexBucket(term) {
    const raw = (term.indexLetter || term.abbr.charAt(0) || "").toUpperCase();
    if (/^[0-9]$/.test(raw) || raw === "0-9") return "0-9";
    if (/^[A-Z]$/.test(raw)) return raw;
    const ch = (term.indexLetter || term.reading || term.abbr).charAt(0);
    for (const grp of KANA_GROUPS) {
      if (grp.chars.includes(ch)) return grp.key;
    }
    return "A";
  }

  function loadFavorites() {
    try {
      const parsed = JSON.parse(localStorage.getItem(FAV_STORAGE_KEY) || "[]");
      if (Array.isArray(parsed)) {
        parsed.forEach((id) => {
          if (TERM_MAP.has(id)) state.favorites.add(id);
        });
      }
    } catch (_) {}
  }

  function saveFavorites() {
    try {
      localStorage.setItem(FAV_STORAGE_KEY, JSON.stringify(Array.from(state.favorites)));
    } catch (_) {}
  }

  let toastTimer = null;
  function showToast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove("is-visible");
    }, 2200);
  }

  function copyToClipboard(text, successMsg) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast(successMsg))
        .catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(successMsg);
    } catch (_) {
      showToast("コピーに失敗しました");
    }
  }

  /* Highlight key letters inside a word */
  function highlightWordPart(word, key) {
    const safeWord = escapeHtml(word);
    if (!key) return safeWord;
    const cleanKey = key.replace(/[^A-Za-z0-9ぁ-んァ-ヶ一-龥ー]/g, "");
    if (!cleanKey) return safeWord;

    const idx = word.toLowerCase().indexOf(cleanKey.toLowerCase());
    if (idx === -1) return safeWord;

    const before = escapeHtml(word.slice(0, idx));
    const match = escapeHtml(word.slice(idx, idx + cleanKey.length));
    const after = escapeHtml(word.slice(idx + cleanKey.length));
    return `${before}<span class="hl-key">${match}</span>${after}`;
  }

  /* Render formal full name with acronym initial highlights directly on term.full */
  function renderFullWithHighlights(term) {
    const full = String(term.full || "");
    if (term.isMyth) {
      return escapeHtml(full);
    }

    const parts = Array.isArray(term.parts) ? term.parts : [];
    const highlights = [];
    let cursor = 0;
    const fullLower = full.toLowerCase();

    for (const p of parts) {
      const rawKey = String(p.key || "").trim();
      if (!rawKey) continue;

      // Support paired keys like "A / D" or "V / I"
      const subKeys = rawKey
        .split(/[／/]/)
        .map((s) => s.trim())
        .filter((s) => s && !/^&$/.test(s));

      const rawWords = String(p.word || "")
        .replace(/（[^）]*）/g, "")
        .replace(/\([^)]*\)/g, "")
        .split(/[／/]/)
        .map((s) => s.replace(/^-+|-+$/g, "").trim())
        .filter(Boolean);

      for (let i = 0; i < subKeys.length; i++) {
        const k = subKeys[i];
        const w = rawWords[i] || rawWords[0] || "";
        const kLower = k.toLowerCase();
        const wLower = w.toLowerCase();

        let matchStart = -1;
        let matchLen = k.length;

        // Try locating the specific word first from cursor
        if (wLower) {
          const wPos = fullLower.indexOf(wLower, cursor);
          if (wPos !== -1) {
            const kInW = wLower.indexOf(kLower);
            if (kInW !== -1) {
              matchStart = wPos + kInW;
            }
          }
        }

        // Fallback: locate key directly from cursor
        if (matchStart === -1) {
          const kPos = fullLower.indexOf(kLower, cursor);
          if (kPos !== -1) {
            matchStart = kPos;
          }
        }

        if (matchStart !== -1) {
          highlights.push({ start: matchStart, end: matchStart + matchLen });
          cursor = matchStart + matchLen;
        }
      }
    }

    if (highlights.length === 0) {
      return escapeHtml(full);
    }

    // Sort and merge non-overlapping spans
    highlights.sort((a, b) => a.start - b.start);
    let html = "";
    let pos = 0;
    for (const span of highlights) {
      if (span.start < pos) continue;
      html += escapeHtml(full.slice(pos, span.start));
      html += `<span class="hl-key">${escapeHtml(full.slice(span.start, span.end))}</span>`;
      pos = span.end;
    }
    html += escapeHtml(full.slice(pos));
    return html;
  }

  /* ---------- Theme Toggle ---------- */
  function initTheme() {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    const prefersDark =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = saved || (prefersDark ? "dark" : "light");
    applyTheme(theme);

    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
        const next = current === "dark" ? "light" : "dark";
        applyTheme(next);
        try {
          localStorage.setItem(THEME_STORAGE_KEY, next);
        } catch (_) {}
      });
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const moon = document.getElementById("theme-icon-moon");
    const sun = document.getElementById("theme-icon-sun");
    if (moon && sun) {
      moon.toggleAttribute("hidden", theme === "dark");
      sun.toggleAttribute("hidden", theme !== "dark");
    }
  }

  /* ---------- Hero Anatomy Showcase ---------- */
  function renderAnatomyTabs() {
    const tabsEl = document.getElementById("anatomy-tabs");
    if (!tabsEl) return;

    tabsEl.innerHTML = ANATOMY_SAMPLE_IDS.map((id) => {
      const t = TERM_MAP.get(id);
      if (!t) return "";
      const active = state.anatomyId === id ? " is-active" : "";
      return `<button type="button" class="anatomy-tab${active}" role="tab" aria-selected="${
        state.anatomyId === id
      }" data-anatomy-id="${escapeHtml(id)}">${escapeHtml(t.abbr)}</button>`;
    }).join("");

    tabsEl.querySelectorAll("[data-anatomy-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.anatomyId = btn.getAttribute("data-anatomy-id");
        renderAnatomyTabs();
        renderAnatomyContent();
      });
    });
  }

  function renderAnatomyContent() {
    const contentEl = document.getElementById("anatomy-content");
    const term = TERM_MAP.get(state.anatomyId) || TERMS[0];
    if (!contentEl || !term) return;

    const cat = CAT_MAP.get(term.category);
    const partsHtml = (term.parts || [])
      .slice(0, 7)
      .map(
        (p) => `
        <div class="anatomy-part">
          <span class="anatomy-part-word">${highlightWordPart(p.word, p.key)}</span>
          <span class="anatomy-part-mean">${escapeHtml(p.mean)}</span>
        </div>`
      )
      .join("");

    contentEl.innerHTML = `
      <div class="anatomy-head">
        <h2 class="anatomy-abbr">${escapeHtml(term.abbr)}</h2>
        <span class="anatomy-reading">${escapeHtml(term.reading)}</span>
      </div>
      <p class="anatomy-full">${renderFullWithHighlights(term)}</p>
      <p class="anatomy-jp">${escapeHtml(term.jpName)}</p>
      <div class="anatomy-parts">${partsHtml}</div>
      <div class="anatomy-foot">
        <span class="anatomy-foot-meta">${cat ? escapeHtml(cat.name) : ""} · ${
          term.isMyth ? "誤解・由来注意" : escapeHtml((ABBR_TYPES[term.type] || {}).short || "")
        }</span>
        <span>${escapeHtml(term.summary)}</span>
      </div>
    `;
  }

  /* ---------- Dictionary Filtering & Rendering ---------- */
  function getFilteredTerms(ignoreIndex) {
    const q = normalizeText(state.query);
    const tokens = q ? q.split(" ").filter(Boolean) : [];

    const filtered = TERMS.filter((t) => {
      if (state.category === "favorites") {
        if (!state.favorites.has(t.id)) return false;
      } else if (state.category === "myths") {
        if (!t.isMyth) return false;
      } else if (state.category !== "all") {
        if (t.category !== state.category) return false;
      }

      if (state.type !== "all" && t.type !== state.type) {
        return false;
      }

      if (!ignoreIndex && state.index !== "all") {
        if (getIndexBucket(t) !== state.index) return false;
      }

      if (tokens.length > 0) {
        const catName = (CAT_MAP.get(t.category) || {}).name || "";
        const haystack = normalizeText(
          [t.abbr, t.reading, t.full, t.jpName, t.summary, t.detail, t.trivia, catName].join(" ")
        );
        for (const tok of tokens) {
          if (!haystack.includes(tok)) return false;
        }
      }

      return true;
    });

    const sorted = filtered.slice();
    if (state.sort === "alpha") {
      sorted.sort((a, b) => a.abbr.localeCompare(b.abbr, "ja"));
    } else if (state.sort === "level-asc") {
      sorted.sort((a, b) => (a.level || 2) - (b.level || 2) || a.abbr.localeCompare(b.abbr, "ja"));
    } else if (state.sort === "level-desc") {
      sorted.sort((a, b) => (b.level || 2) - (a.level || 2) || a.abbr.localeCompare(b.abbr, "ja"));
    } else {
      // featured order: featured first, then original curated sequence
      sorted.sort((a, b) => {
        const fa = a.featured ? 0 : 1;
        const fb = b.featured ? 0 : 1;
        if (fa !== fb) return fa - fb;
        return 0;
      });
    }

    return sorted;
  }

  function renderCategoryTabs() {
    const el = document.getElementById("category-tabs");
    if (!el) return;

    const mythCount = TERMS.filter((t) => t.isMyth).length;
    const items = [
      { id: "all", label: "すべて", count: TERMS.length, color: "var(--ink)" },
      ...CATEGORIES.map((c) => ({
        id: c.id,
        label: c.short,
        count: TERMS.filter((t) => t.category === c.id).length,
        color: c.color
      })),
      { id: "myths", label: "誤解・由来注意", count: mythCount, color: "var(--gold)" },
      { id: "favorites", label: "★ お気に入り", count: state.favorites.size, color: "var(--accent)" }
    ];

    el.innerHTML = items
      .map((item) => {
        const active = state.category === item.id ? " is-active" : "";
        return `
          <button type="button" class="cat-tab${active}" role="tab" aria-selected="${
            state.category === item.id
          }" data-cat="${escapeHtml(item.id)}">
            <span class="cat-tab-dot" style="background:${item.color};" aria-hidden="true"></span>
            <span>${escapeHtml(item.label)}</span>
            <span class="cat-tab-count">${item.count}</span>
          </button>`;
      })
      .join("");

    el.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.getAttribute("data-cat");
        state.index = "all";
        state.visibleCount = PAGE_SIZE;
        renderAllDictionaryViews();
      });
    });
  }

  function renderIndexBar() {
    const el = document.getElementById("index-bar");
    if (!el) return;

    const basePool = getFilteredTerms(true);
    const available = new Set(basePool.map(getIndexBucket));

    const letters = [
      { key: "all", label: "全" },
      { key: "0-9", label: "0-9" },
      ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((ch) => ({ key: ch, label: ch })),
      ...KANA_GROUPS.map((g) => ({ key: g.key, label: g.label }))
    ];

    el.innerHTML = letters
      .map((item) => {
        const isActive = state.index === item.key;
        const disabled = item.key !== "all" && !available.has(item.key);
        return `<button type="button" class="idx-btn${isActive ? " is-active" : ""}" data-idx="${
          item.key
        }"${disabled ? " disabled" : ""}>${item.label}</button>`;
      })
      .join("");

    el.querySelectorAll("[data-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextIdx = btn.getAttribute("data-idx");
        state.index = state.index === nextIdx && nextIdx !== "all" ? "all" : nextIdx;
        state.visibleCount = PAGE_SIZE;
        renderAllDictionaryViews();
      });
    });
  }

  function renderTypeFilters() {
    const el = document.getElementById("type-filter-row");
    if (!el) return;

    const types = [
      { id: "all", label: "全タイプ" },
      { id: "acronym", label: "頭字語（単語読み）" },
      { id: "initialism", label: "頭文字語（1文字読み）" },
      { id: "clipping", label: "短縮語" },
      { id: "blend", label: "混成語" },
      { id: "myth", label: "バクロニム・由来注意" }
    ];

    el.innerHTML = types
      .map(
        (tp) =>
          `<button type="button" class="type-pill${state.type === tp.id ? " is-active" : ""}" data-type="${
            tp.id
          }">${escapeHtml(tp.label)}</button>`
      )
      .join("");

    el.querySelectorAll("[data-type]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.type = btn.getAttribute("data-type");
        state.visibleCount = PAGE_SIZE;
        renderAllDictionaryViews();
      });
    });
  }

  function renderCards() {
    const gridEl = document.getElementById("cards-grid");
    const countEl = document.getElementById("result-count");
    const emptyEl = document.getElementById("empty-state");
    const moreWrap = document.getElementById("load-more-wrap");
    const moreBtn = document.getElementById("load-more-btn");

    if (!gridEl || !countEl) return;

    const list = getFilteredTerms(false);
    const total = list.length;
    const slice = list.slice(0, state.visibleCount);

    countEl.innerHTML = `<strong>${total}</strong> 件の略語がヒット（全 ${TERMS.length} 語中）`;

    if (total === 0) {
      gridEl.innerHTML = "";
      if (emptyEl) emptyEl.hidden = false;
      if (moreWrap) moreWrap.hidden = true;
      return;
    }

    if (emptyEl) emptyEl.hidden = true;

    gridEl.innerHTML = slice
      .map((term) => {
        const cat = CAT_MAP.get(term.category) || { short: "", color: "var(--ink-muted)" };
        const typeObj = ABBR_TYPES[term.type] || { short: "" };
        const isFav = state.favorites.has(term.id);

        return `
          <article class="abbr-card" tabindex="0" role="button" data-term-id="${escapeHtml(
            term.id
          )}" aria-label="${escapeHtml(term.abbr)}（${escapeHtml(term.full)}）の詳細を見る">
            <div class="abbr-card-top">
              <div class="abbr-card-meta">
                <span class="cat-tag">
                  <span class="cat-tag-dot" style="background:${cat.color};" aria-hidden="true"></span>
                  ${escapeHtml(cat.short)}
                </span>
                ${term.isMyth ? '<span class="myth-tag">由来注意</span>' : ""}
              </div>
              <button
                type="button"
                class="fav-btn${isFav ? " is-fav" : ""}"
                data-fav-id="${escapeHtml(term.id)}"
                aria-label="${escapeHtml(term.abbr)}をお気に入りに${isFav ? "から削除" : "追加"}"
                aria-pressed="${isFav}"
                title="お気に入り"
              >
                ${isFav ? "★" : "☆"}
              </button>
            </div>

            <div class="abbr-card-heading">
              <h3 class="abbr-card-term">${escapeHtml(term.abbr)}</h3>
              <span class="abbr-card-reading">${escapeHtml(term.reading)}</span>
            </div>

            <p class="abbr-card-full">${renderFullWithHighlights(term)}</p>
            <p class="abbr-card-jp">${escapeHtml(term.jpName)}</p>
            <p class="abbr-card-summary">${escapeHtml(term.summary)}</p>

            <div class="abbr-card-footer">
              <span>${escapeHtml(typeObj.short)}</span>
              <div class="abbr-card-footer-right">
                ${
                  TERM_VIDEO_MAP.has(term.id)
                    ? `<button type="button" class="card-video-chip" data-term-video-id="${escapeHtml(
                        term.id
                      )}" aria-label="${escapeHtml(term.abbr)}の解説動画を再生">▶ ${formatDuration(
                        TERM_VIDEO_MAP.get(term.id).duration
                      )}</button>`
                    : ""
                }
                <span class="abbr-card-more">詳しく解剖 →</span>
              </div>
            </div>
          </article>`;
      })
      .join("");

    gridEl.querySelectorAll(".abbr-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("[data-fav-id]") || e.target.closest("[data-term-video-id]")) return;
        const id = card.getAttribute("data-term-id");
        openModal(id, false);
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          if (e.target.closest("[data-fav-id]") || e.target.closest("[data-term-video-id]")) return;
          e.preventDefault();
          const id = card.getAttribute("data-term-id");
          openModal(id, false);
        }
      });
    });

    gridEl.querySelectorAll("[data-term-video-id]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openModal(btn.getAttribute("data-term-video-id"), false, true);
      });
    });

    gridEl.querySelectorAll("[data-fav-id]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleFavorite(btn.getAttribute("data-fav-id"));
      });
    });

    if (moreWrap && moreBtn) {
      const remaining = total - slice.length;
      if (remaining > 0) {
        moreWrap.hidden = false;
        moreBtn.textContent = `さらに表示する（残り ${remaining} 件）`;
      } else {
        moreWrap.hidden = true;
      }
    }
  }

  function renderAllDictionaryViews() {
    renderCategoryTabs();
    renderIndexBar();
    renderTypeFilters();
    renderCards();
  }

  function toggleFavorite(id) {
    if (!TERM_MAP.has(id)) return;
    if (state.favorites.has(id)) {
      state.favorites.delete(id);
      showToast(`${TERM_MAP.get(id).abbr} をお気に入りから外しました`);
    } else {
      state.favorites.add(id);
      showToast(`${TERM_MAP.get(id).abbr} をお気に入りに保存しました`);
    }
    saveFavorites();
    renderCategoryTabs();
    renderCards();
    updateModalFavButton();
  }

  /* ---------- Myth Showcase Strip ---------- */
  function renderMythGrid() {
    const el = document.getElementById("myth-grid");
    if (!el) return;

    const myths = TERMS.filter((t) => t.isMyth);
    el.innerHTML = myths
      .map((t) => {
        const vid = TERM_VIDEO_MAP.get(t.id);
        return `
        <article class="myth-card" tabindex="0" role="button" data-myth-id="${escapeHtml(t.id)}">
          <div class="myth-card-head">
            <span class="myth-card-abbr">${escapeHtml(t.abbr)}</span>
            <span class="myth-card-label">真実を読む →</span>
          </div>
          <p class="myth-card-note">${escapeHtml(t.mythNote || t.summary)}</p>
          ${
            vid
              ? `<div class="myth-card-actions">
                  <span style="font-size:0.76rem;color:var(--ink-faint);">音声・字幕付き検証動画</span>
                  <button type="button" class="card-video-chip" data-myth-video-id="${escapeHtml(
                    t.id
                  )}">▶ 動画 ${formatDuration(vid.duration)}</button>
                </div>`
              : ""
          }
        </article>`;
      })
      .join("");

    el.querySelectorAll("[data-myth-id]").forEach((card) => {
      const open = (e) => {
        if (e && e.target && e.target.closest("[data-myth-video-id]")) return;
        openModal(card.getAttribute("data-myth-id"), false);
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          if (e.target.closest("[data-myth-video-id]")) return;
          e.preventDefault();
          open();
        }
      });
    });

    el.querySelectorAll("[data-myth-video-id]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openModal(btn.getAttribute("data-myth-video-id"), false, true);
      });
    });
  }

  /* ---------- Detail Modal ---------- */
  function stopModalVideo() {
    const bodyEl = document.getElementById("modal-body");
    if (!bodyEl) return;
    const vidEl = bodyEl.querySelector("video");
    if (vidEl) {
      try {
        vidEl.pause();
        vidEl.removeAttribute("src");
        vidEl.load();
      } catch (_) {}
    }
  }

  function pauseTheaterVideo() {
    const tv = document.getElementById("theater-video");
    if (tv && !tv.paused) {
      try {
        tv.pause();
      } catch (_) {}
    }
  }

  function mountModalVideoPlayer(stageEl, videoObj, autoPlay) {
    if (!stageEl || !videoObj) return;
    pauseTheaterVideo();
    const vidEl = document.createElement("video");
    vidEl.className = "modal-video-el";
    vidEl.controls = true;
    vidEl.playsInline = true;
    vidEl.preload = "auto";
    if (videoObj.poster) vidEl.poster = videoObj.poster;
    vidEl.src = videoObj.src;

    if (videoObj.vtt) {
      const track = document.createElement("track");
      track.kind = "subtitles";
      track.srclang = "ja";
      track.label = "日本語字幕";
      track.src = videoObj.vtt;
      track.default = true;
      vidEl.appendChild(track);
    }

    stageEl.innerHTML = "";
    stageEl.appendChild(vidEl);
    vidEl.addEventListener("play", pauseTheaterVideo);
    if (autoPlay) {
      vidEl.play().catch(() => {});
    }
  }

  function updateModalFavButton() {
    const favBtn = document.getElementById("modal-fav-btn");
    if (!favBtn || !state.currentModalId) return;
    const isFav = state.favorites.has(state.currentModalId);
    favBtn.textContent = isFav ? "★ お気に入り済み" : "☆ お気に入り";
    favBtn.setAttribute("aria-pressed", String(isFav));
  }

  function openModal(termId, pushHistory, autoPlayVideo) {
    const term = TERM_MAP.get(termId);
    const modal = document.getElementById("term-modal");
    if (!term || !modal) return;

    stopModalVideo();

    if (!modal.classList.contains("is-open")) {
      state.lastFocusedEl = document.activeElement;
      state.modalHistory = [];
    } else if (pushHistory && state.currentModalId && state.currentModalId !== termId) {
      state.modalHistory.push(state.currentModalId);
    }

    state.currentModalId = termId;

    const cat = CAT_MAP.get(term.category) || { name: "", color: "var(--ink)" };
    const typeObj = ABBR_TYPES[term.type] || { label: "" };
    const levelLabel = term.level === 1 ? "基本教養" : term.level === 2 ? "標準・実務" : "発展・トリビア";
    const termVideo = TERM_VIDEO_MAP.get(term.id) || null;

    document.getElementById("modal-badges").innerHTML = `
      <span class="modal-cat-badge">
        <span class="cat-tag-dot" style="background:${cat.color};" aria-hidden="true"></span>
        ${escapeHtml(cat.name)}
      </span>
      <span class="modal-type-badge">${escapeHtml(typeObj.label)}</span>
      <span class="modal-cat-badge">${escapeHtml(levelLabel)}</span>
    `;

    document.getElementById("modal-abbr").textContent = term.abbr;
    document.getElementById("modal-reading").textContent = term.reading;

    const partsHtml = (term.parts || [])
      .map(
        (p) => `
        <div class="modal-part-tile">
          ${p.key ? `<div class="modal-part-key">${escapeHtml(p.key)}</div>` : '<div class="modal-part-key">·</div>'}
          <div class="modal-part-word">${highlightWordPart(p.word, p.key)}</div>
          <div class="modal-part-mean">${escapeHtml(p.mean)}</div>
        </div>`
      )
      .join("");

    const relatedTerms = (term.related || [])
      .map((rid) => TERM_MAP.get(rid))
      .filter(Boolean);

    const relatedHtml =
      relatedTerms.length > 0
        ? `
        <div>
          <h3 class="modal-section-title">関連・あわせて知りたい略語</h3>
          <div class="modal-related-list">
            ${relatedTerms
              .map(
                (rt) =>
                  `<button type="button" class="related-chip" data-related-id="${escapeHtml(
                    rt.id
                  )}">${escapeHtml(rt.abbr)} — ${escapeHtml(rt.jpName)}</button>`
              )
              .join("")}
          </div>
        </div>`
        : "";

    const videoBoxHtml = termVideo
      ? `
        <div class="modal-video-box">
          <div class="modal-video-head">
            <span class="modal-video-label">▶ ${escapeHtml(term.abbr)} 解説動画（${formatDuration(
              termVideo.duration
            )} · 音声/字幕付き）</span>
            <button type="button" class="btn btn-ghost btn-sm" id="modal-open-theater-btn">
              シアターで大きく見る ↗
            </button>
          </div>
          <div class="modal-video-stage" id="modal-video-stage">
            <button type="button" class="modal-video-poster-btn" id="modal-video-play-trigger" aria-label="${escapeHtml(
              term.abbr
            )}の解説動画を再生">
              <img src="${escapeHtml(termVideo.poster)}" alt="${escapeHtml(
                termVideo.title
              )}" loading="lazy" decoding="async" />
              <span class="modal-video-poster-overlay">
                <span class="modal-play-pill">▶ 解説動画を再生（${formatDuration(
                  termVideo.duration
                )}）</span>
                <span class="modal-video-note">日本語ナレーション・字幕付き</span>
              </span>
            </button>
          </div>
        </div>`
      : "";

    const bodyEl = document.getElementById("modal-body");
    bodyEl.innerHTML = `
      <div class="modal-full-box">
        <div class="modal-full-label">OFFICIAL FULL FORM / 正式名称</div>
        <p class="modal-full-text">${renderFullWithHighlights(term)}</p>
        <p class="modal-jp-name">${escapeHtml(term.jpName)}</p>
      </div>

      ${videoBoxHtml}

      ${
        term.isMyth && term.mythNote
          ? `<div class="modal-myth-alert"><strong>⚠ 誤解・バクロニム注意</strong>${escapeHtml(
              term.mythNote
            )}</div>`
          : ""
      }

      ${
        partsHtml
          ? `<div>
              <h3 class="modal-section-title">構成要素の分解（1語ずつの意味）</h3>
              <div class="modal-parts-grid">${partsHtml}</div>
            </div>`
          : ""
      }

      <div>
        <h3 class="modal-section-title">詳しい解説</h3>
        <p class="modal-prose">${escapeHtml(term.detail)}</p>
      </div>

      ${
        term.trivia
          ? `<div class="modal-trivia-box">
              <strong style="display:block;color:var(--teal);margin-bottom:3px;">豆知識・由来のトリビア</strong>
              ${escapeHtml(term.trivia)}
            </div>`
          : ""
      }

      ${
        term.example
          ? `<div>
              <h3 class="modal-section-title">使用例</h3>
              <div class="modal-example-box">${escapeHtml(term.example)}</div>
            </div>`
          : ""
      }

      ${relatedHtml}
    `;

    bodyEl.scrollTop = 0;

    if (termVideo) {
      const stageEl = document.getElementById("modal-video-stage");
      const playTrigger = document.getElementById("modal-video-play-trigger");
      const theaterBtn = document.getElementById("modal-open-theater-btn");

      if (autoPlayVideo) {
        mountModalVideoPlayer(stageEl, termVideo, true);
      } else if (playTrigger) {
        playTrigger.addEventListener("click", () => {
          mountModalVideoPlayer(stageEl, termVideo, true);
        });
      }

      if (theaterBtn) {
        theaterBtn.addEventListener("click", () => {
          closeModal();
          playVideoInTheater(termVideo.id, true, true);
        });
      }
    }

    bodyEl.querySelectorAll("[data-related-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openModal(btn.getAttribute("data-related-id"), true);
      });
    });

    const backBtn = document.getElementById("modal-back-btn");
    if (backBtn) {
      backBtn.hidden = state.modalHistory.length === 0;
    }

    updateModalFavButton();

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    if (window.history && typeof window.history.replaceState === "function") {
      try {
        window.history.replaceState(null, "", `#term=${encodeURIComponent(termId)}`);
      } catch (_) {}
    }

    const closeBtn = document.getElementById("modal-close-btn");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    const modal = document.getElementById("term-modal");
    if (!modal || !modal.classList.contains("is-open")) return;
    stopModalVideo();
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    state.currentModalId = null;
    state.modalHistory = [];

    if (window.history && typeof window.history.replaceState === "function") {
      try {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      } catch (_) {}
    }

    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
      state.lastFocusedEl.focus();
    }
  }

  function initModalEvents() {
    const modal = document.getElementById("term-modal");
    const closeBtn = document.getElementById("modal-close-btn");
    const backBtn = document.getElementById("modal-back-btn");
    const favBtn = document.getElementById("modal-fav-btn");
    const copyBtn = document.getElementById("modal-copy-btn");
    const shareBtn = document.getElementById("modal-share-btn");

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal();
      } else if (
        e.key === "/" &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        document.activeElement &&
        !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)
      ) {
        const searchInput = document.getElementById("search-input");
        if (searchInput) {
          e.preventDefault();
          searchInput.focus();
          searchInput.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
    });

    if (backBtn) {
      backBtn.addEventListener("click", () => {
        if (state.modalHistory.length === 0) return;
        const prevId = state.modalHistory.pop();
        openModal(prevId, false);
      });
    }

    if (favBtn) {
      favBtn.addEventListener("click", () => {
        if (state.currentModalId) toggleFavorite(state.currentModalId);
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const t = TERM_MAP.get(state.currentModalId);
        if (!t) return;
        const text = `${t.abbr}（${t.reading}）: ${t.full} / ${t.jpName}`;
        copyToClipboard(text, "正式名称をコピーしました");
      });
    }

    if (shareBtn) {
      shareBtn.addEventListener("click", () => {
        const t = TERM_MAP.get(state.currentModalId);
        if (!t) return;
        const url = `${window.location.origin}${window.location.pathname}#term=${encodeURIComponent(
          t.id
        )}`;
        copyToClipboard(url, `${t.abbr} への直リンクをコピーしました`);
      });
    }
  }

  /* ---------- Interactive Quiz Dojo ---------- */
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function initQuizCategoryOptions() {
    const sel = document.getElementById("quiz-category");
    if (!sel) return;
    CATEGORIES.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c.id;
      opt.textContent = `${c.name}（${TERMS.filter((t) => t.category === c.id).length}語）`;
      sel.appendChild(opt);
    });
  }

  function buildInitialQuestion(term, allPool) {
    const cleanParts = (term.parts || []).filter(
      (p) =>
        p.key &&
        /^[A-Za-z]$/.test(p.key) &&
        /^[A-Za-z][A-Za-z-]{2,}$/.test(p.word || "") &&
        !term.isMyth
    );
    if (cleanParts.length === 0) return null;

    const target = cleanParts[Math.floor(Math.random() * cleanParts.length)];
    const letter = target.key.toUpperCase();
    const correctLabel = `${target.word}（${target.mean}）`;

    // Gather same-starting-letter distractors from other terms for high-quality challenge
    const distractorMap = new Map();
    for (const other of shuffle(allPool)) {
      if (other.id === term.id) continue;
      for (const op of other.parts || []) {
        if (
          op.key &&
          op.key.toUpperCase() === letter &&
          /^[A-Za-z][A-Za-z-]{2,}$/.test(op.word || "") &&
          op.word.toLowerCase() !== target.word.toLowerCase()
        ) {
          const key = op.word.toLowerCase();
          if (!distractorMap.has(key)) {
            distractorMap.set(key, `${op.word}（${op.mean}）`);
          }
        }
      }
      if (distractorMap.size >= 8) break;
    }

    // Supplement if fewer than 3 same-letter distractors exist
    if (distractorMap.size < 3) {
      for (const other of shuffle(allPool)) {
        if (other.id === term.id) continue;
        for (const op of other.parts || []) {
          if (
            /^[A-Za-z][A-Za-z-]{2,}$/.test(op.word || "") &&
            op.word.toLowerCase() !== target.word.toLowerCase()
          ) {
            const key = op.word.toLowerCase();
            if (!distractorMap.has(key)) {
              distractorMap.set(key, `${op.word}（${op.mean}）`);
            }
          }
        }
        if (distractorMap.size >= 6) break;
      }
    }

    const distractors = shuffle(Array.from(distractorMap.values())).slice(0, 3);
    if (distractors.length < 3) return null;

    const options = shuffle([
      { label: correctLabel, isCorrect: true },
      ...distractors.map((d) => ({ label: d, isCorrect: false }))
    ]);

    return {
      term,
      badge: "頭文字ピンポイント",
      question: `略語「${term.abbr}」の「${letter}」は何の略？`,
      subprompt: `ヒント：${term.jpName}`,
      options,
      answerText: `${term.abbr} = ${term.full}（${letter} = ${target.word}：${target.mean}）`
    };
  }

  function buildFullQuestion(term, pool) {
    const sameCat = shuffle(pool.filter((t) => t.id !== term.id && t.category === term.category));
    const others = shuffle(pool.filter((t) => t.id !== term.id && t.category !== term.category));
    const distractors = sameCat.concat(others).slice(0, 3);

    const options = shuffle([
      { label: term.full, isCorrect: true },
      ...distractors.map((d) => ({ label: d.full, isCorrect: false }))
    ]);

    return {
      term,
      badge: "正式名称当て",
      question: `「${term.abbr}」（${term.reading}）の正式名称・由来はどれ？`,
      subprompt: term.summary,
      options,
      answerText: `${term.abbr} = ${term.full}（${term.jpName}）`
    };
  }

  function buildReverseQuestion(term, pool) {
    const sameCat = shuffle(pool.filter((t) => t.id !== term.id && t.category === term.category));
    const others = shuffle(pool.filter((t) => t.id !== term.id && t.category !== term.category));
    const distractors = sameCat.concat(others).slice(0, 3);

    const options = shuffle([
      { label: `${term.abbr}（${term.reading}）`, isCorrect: true },
      ...distractors.map((d) => ({ label: `${d.abbr}（${d.reading}）`, isCorrect: false }))
    ]);

    return {
      term,
      badge: "意味から略語当て",
      question: `「${term.jpName}」を意味する略語はどれ？`,
      subprompt: term.summary,
      options,
      answerText: `${term.abbr} = ${term.full}（${term.jpName}）`
    };
  }

  function startQuiz() {
    const mode = document.getElementById("quiz-mode").value;
    const cat = document.getElementById("quiz-category").value;

    const categoryPool = cat === "all" ? TERMS : TERMS.filter((t) => t.category === cat);
    const chosenTerms = shuffle(categoryPool).slice(0, Math.min(10, categoryPool.length));

    const questions = chosenTerms.map((term, idx) => {
      let chosenMode = mode;
      if (mode === "mixed") {
        const cycle = ["full", "initial", "reverse"];
        chosenMode = cycle[idx % cycle.length];
      }
      if (chosenMode === "initial") {
        const q = buildInitialQuestion(term, TERMS);
        if (q) return q;
        return buildFullQuestion(term, TERMS);
      }
      if (chosenMode === "reverse") {
        return buildReverseQuestion(term, TERMS);
      }
      return buildFullQuestion(term, TERMS);
    });

    state.quiz = {
      questions,
      index: 0,
      score: 0,
      streak: 0,
      bestStreak: 0,
      answered: false,
      history: []
    };

    document.getElementById("quiz-setup").hidden = true;
    document.getElementById("quiz-result").hidden = true;
    document.getElementById("quiz-play").hidden = false;
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const qz = state.quiz;
    if (!qz) return;
    const q = qz.questions[qz.index];
    const total = qz.questions.length;

    qz.answered = false;

    document.getElementById("quiz-progress-text").textContent = `Q${qz.index + 1} / ${total}`;
    document.getElementById("quiz-streak").textContent = `連続正解: ${qz.streak}`;
    const pct = Math.round(((qz.index + 1) / total) * 100);
    const fill = document.getElementById("quiz-bar-fill");
    if (fill) {
      fill.style.width = `${pct}%`;
      fill.parentElement.setAttribute("aria-valuenow", String(pct));
    }

    document.getElementById("quiz-prompt-badge").textContent = q.badge;
    document.getElementById("quiz-question").textContent = q.question;
    document.getElementById("quiz-subprompt").textContent = q.subprompt;

    const feedbackEl = document.getElementById("quiz-feedback");
    const nextBtn = document.getElementById("quiz-next-btn");
    const openTermBtn = document.getElementById("quiz-open-term-btn");
    feedbackEl.hidden = true;
    nextBtn.hidden = true;
    openTermBtn.hidden = true;

    const optsEl = document.getElementById("quiz-options");
    const letters = ["A", "B", "C", "D"];
    optsEl.innerHTML = q.options
      .map(
        (opt, i) => `
        <button type="button" class="quiz-option" data-opt-idx="${i}">
          <span class="quiz-option-idx">${letters[i]}</span>
          <span>${escapeHtml(opt.label)}</span>
        </button>`
      )
      .join("");

    optsEl.querySelectorAll("[data-opt-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        handleQuizAnswer(Number(btn.getAttribute("data-opt-idx")));
      });
    });
  }

  function handleQuizAnswer(selectedIdx) {
    const qz = state.quiz;
    if (!qz || qz.answered) return;
    qz.answered = true;

    const q = qz.questions[qz.index];
    const chosen = q.options[selectedIdx];
    const isCorrect = Boolean(chosen && chosen.isCorrect);

    if (isCorrect) {
      qz.score += 1;
      qz.streak += 1;
      qz.bestStreak = Math.max(qz.bestStreak, qz.streak);
    } else {
      qz.streak = 0;
    }

    qz.history.push({ term: q.term, isCorrect });
    document.getElementById("quiz-streak").textContent = `連続正解: ${qz.streak}`;

    const optBtns = document.querySelectorAll("#quiz-options .quiz-option");
    optBtns.forEach((btn, i) => {
      btn.disabled = true;
      if (q.options[i].isCorrect) {
        btn.classList.add("is-correct");
      } else if (i === selectedIdx) {
        btn.classList.add("is-wrong");
      }
    });

    const feedbackEl = document.getElementById("quiz-feedback");
    feedbackEl.innerHTML = `
      <div class="quiz-feedback-head ${isCorrect ? "ok" : "ng"}">
        ${isCorrect ? "正解！" : "おしい！不正解"}
      </div>
      <div><strong>${escapeHtml(q.answerText)}</strong></div>
      <div style="margin-top:6px;color:var(--ink-muted);">${escapeHtml(
        q.term.mythNote || q.term.trivia || q.term.detail
      )}</div>
    `;
    feedbackEl.hidden = false;

    const openTermBtn = document.getElementById("quiz-open-term-btn");
    openTermBtn.hidden = false;
    openTermBtn.onclick = () => openModal(q.term.id, false);

    const nextBtn = document.getElementById("quiz-next-btn");
    nextBtn.hidden = false;
    nextBtn.textContent =
      qz.index + 1 >= qz.questions.length ? "結果を見る →" : "次の問題へ →";
  }

  function showQuizResult() {
    const qz = state.quiz;
    if (!qz) return;
    const total = qz.questions.length;
    const rate = qz.score / total;

    let rank = "C ランク · 略語ビギナー";
    let msg = "気になる分野のカードを開いて頭文字の由来を確認";
    if (rate === 1) {
      rank = "S+ ランク · 略語グランドマスター";
      msg = "全問正解";
    } else if (rate >= 0.8) {
      rank = "A ランク · 略語エキスパート";
      msg = "高得点。由来やバクロニムまで把握している";
    } else if (rate >= 0.6) {
      rank = "B ランク · 略語チャレンジャー";
      msg = "間違えた略語をクリックして復習";
    }

    document.getElementById("quiz-play").hidden = true;
    document.getElementById("quiz-result").hidden = false;
    document.getElementById("quiz-score-big").textContent = `${qz.score} / ${total}`;
    document.getElementById("quiz-rank-label").textContent = `${rank}（最大連続 ${qz.bestStreak} 問）`;
    document.getElementById("quiz-result-msg").textContent = msg;

    const reviewEl = document.getElementById("quiz-review-list");
    reviewEl.innerHTML = qz.history
      .map(
        (h) => `
        <button type="button" class="quiz-review-item" data-review-id="${escapeHtml(h.term.id)}">
          <span>
            <strong>${escapeHtml(h.term.abbr)}</strong>
            <span style="color:var(--ink-muted);font-size:0.82rem;margin-left:6px;">${escapeHtml(
              h.term.jpName
            )}</span>
          </span>
          <span style="font-weight:700;color:${h.isCorrect ? "#1f8a65" : "var(--accent)"};">${
            h.isCorrect ? "○ 正解" : "✕ 復習"
          }</span>
        </button>`
      )
      .join("");

    reviewEl.querySelectorAll("[data-review-id]").forEach((btn) => {
      btn.addEventListener("click", () => openModal(btn.getAttribute("data-review-id"), false));
    });
  }

  function initQuizEvents() {
    initQuizCategoryOptions();

    const startBtn = document.getElementById("quiz-start-btn");
    const nextBtn = document.getElementById("quiz-next-btn");
    const quitBtn = document.getElementById("quiz-quit-btn");
    const retryBtn = document.getElementById("quiz-retry-btn");
    const backSetupBtn = document.getElementById("quiz-back-setup-btn");

    if (startBtn) startBtn.addEventListener("click", startQuiz);
    if (retryBtn) retryBtn.addEventListener("click", startQuiz);

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (!state.quiz) return;
        if (state.quiz.index + 1 >= state.quiz.questions.length) {
          showQuizResult();
        } else {
          state.quiz.index += 1;
          renderQuizQuestion();
        }
      });
    }

    const backToSetup = () => {
      document.getElementById("quiz-play").hidden = true;
      document.getElementById("quiz-result").hidden = true;
      document.getElementById("quiz-setup").hidden = false;
    };

    if (quitBtn) quitBtn.addEventListener("click", backToSetup);
    if (backSetupBtn) backSetupBtn.addEventListener("click", backToSetup);
  }

  /* ---------- Search & Controls Wiring ---------- */
  function resetFilters() {
    state.query = "";
    state.category = "all";
    state.type = "all";
    state.index = "all";
    state.sort = "featured";
    state.visibleCount = PAGE_SIZE;

    const searchInput = document.getElementById("search-input");
    const clearBtn = document.getElementById("search-clear");
    const sortSel = document.getElementById("sort-select");

    if (searchInput) searchInput.value = "";
    if (clearBtn) clearBtn.hidden = true;
    if (sortSel) sortSel.value = "featured";

    renderAllDictionaryViews();
  }

  function openRandomTerm() {
    const pool = getFilteredTerms(false);
    const source = pool.length > 0 ? pool : TERMS;
    if (source.length === 0) return;
    const pick = source[Math.floor(Math.random() * source.length)];
    openModal(pick.id, false);
  }

  function initControls() {
    const searchInput = document.getElementById("search-input");
    const clearBtn = document.getElementById("search-clear");
    const sortSel = document.getElementById("sort-select");
    const resetBtn = document.getElementById("reset-filters-btn");
    const emptyResetBtn = document.getElementById("empty-reset-btn");
    const loadMoreBtn = document.getElementById("load-more-btn");
    const heroRandomBtn = document.getElementById("hero-random-btn");
    const randomBtn = document.getElementById("random-term-btn");
    const anatomyOpenBtn = document.getElementById("anatomy-open-detail");
    const anatomyPlayBtn = document.getElementById("anatomy-play-video");

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.query = searchInput.value;
        state.visibleCount = PAGE_SIZE;
        if (clearBtn) clearBtn.hidden = !state.query;
        renderIndexBar();
        renderCards();
      });
    }

    if (clearBtn && searchInput) {
      clearBtn.addEventListener("click", () => {
        searchInput.value = "";
        state.query = "";
        clearBtn.hidden = true;
        state.visibleCount = PAGE_SIZE;
        renderIndexBar();
        renderCards();
        searchInput.focus();
      });
    }

    if (sortSel) {
      sortSel.addEventListener("change", () => {
        state.sort = sortSel.value;
        renderCards();
      });
    }

    if (resetBtn) resetBtn.addEventListener("click", resetFilters);
    if (emptyResetBtn) emptyResetBtn.addEventListener("click", resetFilters);

    if (loadMoreBtn) {
      loadMoreBtn.addEventListener("click", () => {
        state.visibleCount += PAGE_SIZE;
        renderCards();
      });
    }

    if (heroRandomBtn) heroRandomBtn.addEventListener("click", openRandomTerm);
    if (randomBtn) randomBtn.addEventListener("click", openRandomTerm);
    if (anatomyOpenBtn) {
      anatomyOpenBtn.addEventListener("click", () => openModal(state.anatomyId, false));
    }
    if (anatomyPlayBtn) {
      anatomyPlayBtn.addEventListener("click", () => {
        if (TERM_VIDEO_MAP.has(state.anatomyId)) {
          openModal(state.anatomyId, false, true);
        } else {
          openModal(state.anatomyId, false);
        }
      });
    }

    document.querySelectorAll("[data-play-video]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const vidId = btn.getAttribute("data-play-video");
        if (vidId && VIDEO_MAP.has(vidId)) {
          playVideoInTheater(vidId, true, true);
        }
      });
    });
  }

  /* ---------- Explainer Video Theater ---------- */
  function getFilteredVideos() {
    const q = normalizeText(state.videoQuery);
    const tokens = q ? q.split(" ").filter(Boolean) : [];

    return VIDEOS.filter((v) => {
      if (state.videoFilter === "featured") {
        if (v.kind === "term") return false;
      } else if (state.videoFilter === "myths") {
        if (!v.isMyth) return false;
      } else if (state.videoFilter !== "all") {
        if (v.category !== state.videoFilter) return false;
      }

      if (tokens.length > 0) {
        const term = v.termId ? TERM_MAP.get(v.termId) : null;
        const haystack = normalizeText(
          [
            v.title,
            v.shortTitle,
            v.categoryName,
            v.categoryShort,
            v.badge,
            v.typeLabel,
            term ? term.abbr : "",
            term ? term.reading : "",
            term ? term.full : "",
            term ? term.jpName : ""
          ].join(" ")
        );
        for (const tok of tokens) {
          if (!haystack.includes(tok)) return false;
        }
      }
      return true;
    });
  }

  function renderVideoFilterTabs() {
    const el = document.getElementById("video-filter-tabs");
    if (!el) return;

    const specialCount = VIDEOS.filter((v) => v.kind !== "term").length;
    const mythCount = VIDEOS.filter((v) => v.isMyth).length;

    const tabs = [
      { id: "featured", label: "特集・分野まとめ", count: specialCount, color: "var(--accent)" },
      { id: "all", label: "すべて", count: VIDEOS.length, color: "var(--ink)" },
      { id: "myths", label: "誤解・由来注意", count: mythCount, color: "var(--gold)" },
      ...CATEGORIES.map((c) => ({
        id: c.id,
        label: c.short,
        count: VIDEOS.filter((v) => v.category === c.id).length,
        color: c.color
      }))
    ];

    el.innerHTML = tabs
      .map((item) => {
        const active = state.videoFilter === item.id ? " is-active" : "";
        return `
          <button type="button" class="cat-tab${active}" role="tab" aria-selected="${
            state.videoFilter === item.id
          }" data-vcat="${escapeHtml(item.id)}">
            <span class="cat-tab-dot" style="background:${item.color};" aria-hidden="true"></span>
            <span>${escapeHtml(item.label)}</span>
            <span class="cat-tab-count">${item.count}</span>
          </button>`;
      })
      .join("");

    el.querySelectorAll("[data-vcat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.videoFilter = btn.getAttribute("data-vcat");
        state.videoVisibleCount = VIDEO_PAGE_SIZE;
        renderAllVideoViews();
      });
    });
  }

  function renderVideoQueue(list) {
    const listEl = document.getElementById("theater-queue-list");
    const countEl = document.getElementById("theater-queue-count");
    if (!listEl) return;

    if (countEl) {
      countEl.textContent = `${list.length} 本`;
    }

    // Show up to 60 items in scrollable queue for snappy DOM performance
    const queueSlice = list.slice(0, 60);
    if (
      state.currentVideoId &&
      VIDEO_MAP.has(state.currentVideoId) &&
      !queueSlice.some((v) => v.id === state.currentVideoId)
    ) {
      queueSlice.unshift(VIDEO_MAP.get(state.currentVideoId));
    }

    listEl.innerHTML = queueSlice
      .map((v) => {
        const isActive = v.id === state.currentVideoId;
        return `
          <button type="button" class="queue-item${isActive ? " is-active" : ""}" data-queue-vid="${escapeHtml(
            v.id
          )}">
            <div class="queue-thumb-wrap">
              <img class="queue-thumb" src="${escapeHtml(v.poster)}" alt="" loading="lazy" decoding="async" />
              <span class="queue-dur">${formatDuration(v.duration)}</span>
            </div>
            <div class="queue-meta">
              <span class="queue-badge">${escapeHtml(v.badge)}</span>
              <span class="queue-title">${escapeHtml(v.shortTitle)}</span>
            </div>
          </button>`;
      })
      .join("");

    listEl.querySelectorAll("[data-queue-vid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        loadTheaterVideo(btn.getAttribute("data-queue-vid"), true, false);
      });
    });
  }

  function renderVideoGrid(list) {
    const gridEl = document.getElementById("video-grid");
    const emptyEl = document.getElementById("video-empty-state");
    const moreWrap = document.getElementById("video-load-more-wrap");
    const moreBtn = document.getElementById("video-load-more-btn");
    if (!gridEl) return;

    if (list.length === 0) {
      gridEl.innerHTML = "";
      if (emptyEl) emptyEl.hidden = false;
      if (moreWrap) moreWrap.hidden = true;
      return;
    }

    if (emptyEl) emptyEl.hidden = true;
    const slice = list.slice(0, state.videoVisibleCount);

    gridEl.innerHTML = slice
      .map((v) => {
        const isPlaying = v.id === state.currentVideoId;
        return `
          <article class="video-card${isPlaying ? " is-playing" : ""}" tabindex="0" role="button" data-card-vid="${escapeHtml(
            v.id
          )}" aria-label="${escapeHtml(v.title)}を再生">
            <div class="video-card-thumb-wrap">
              <img class="video-card-thumb" src="${escapeHtml(v.poster)}" alt="${escapeHtml(
                v.title
              )}" loading="lazy" decoding="async" />
              <div class="video-card-play" aria-hidden="true">
                <span class="video-card-play-circle">▶</span>
              </div>
              ${isPlaying ? '<span class="video-card-now-tag">再生中</span>' : ""}
              <span class="video-card-dur">${formatDuration(v.duration)}</span>
            </div>
            <div class="video-card-body">
              <div class="video-card-meta">
                <span class="video-card-badge">
                  <span class="cat-tag-dot" style="background:${escapeHtml(
                    v.accent
                  )};" aria-hidden="true"></span>
                  ${escapeHtml(v.badge)}
                </span>
                <span>${escapeHtml(v.typeLabel)}</span>
              </div>
              <h3 class="video-card-title">${escapeHtml(v.title)}</h3>
            </div>
          </article>`;
      })
      .join("");

    gridEl.querySelectorAll("[data-card-vid]").forEach((card) => {
      const trigger = () => {
        loadTheaterVideo(card.getAttribute("data-card-vid"), true, true);
      };
      card.addEventListener("click", trigger);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          trigger();
        }
      });
    });

    if (moreWrap && moreBtn) {
      const remaining = list.length - slice.length;
      if (remaining > 0) {
        moreWrap.hidden = false;
        moreBtn.textContent = `さらに動画を表示する（残り ${remaining} 本）`;
      } else {
        moreWrap.hidden = true;
      }
    }
  }

  function renderAllVideoViews() {
    const list = getFilteredVideos();
    renderVideoFilterTabs();
    renderVideoQueue(list);
    renderVideoGrid(list);
  }

  function loadTheaterVideo(videoId, autoPlay, scrollToTheater) {
    const v = VIDEO_MAP.get(videoId) || VIDEOS[0];
    if (!v) return;

    state.currentVideoId = v.id;
    stopModalVideo();

    const videoEl = document.getElementById("theater-video");
    const badgeEl = document.getElementById("theater-now-badge");
    const durEl = document.getElementById("theater-now-dur");
    const titleEl = document.getElementById("theater-now-title");
    const openTermBtn = document.getElementById("theater-open-term-btn");

    if (badgeEl) {
      badgeEl.textContent = v.badge;
      badgeEl.style.backgroundColor = v.accent || "var(--accent)";
    }
    if (durEl) durEl.textContent = formatDuration(v.duration);
    if (titleEl) titleEl.textContent = v.title;

    if (openTermBtn) {
      if (v.termId && TERM_MAP.has(v.termId)) {
        openTermBtn.hidden = false;
        openTermBtn.onclick = () => openModal(v.termId, false, false);
      } else {
        openTermBtn.hidden = true;
        openTermBtn.onclick = null;
      }
    }

    if (videoEl) {
      videoEl.pause();
      videoEl.poster = v.poster || "";
      videoEl.src = v.src;

      // Rebuild track cleanly so browser reloads WebVTT subtitles reliably
      videoEl.querySelectorAll("track").forEach((tr) => tr.remove());
      if (v.vtt) {
        const track = document.createElement("track");
        track.kind = "subtitles";
        track.srclang = "ja";
        track.label = "日本語字幕";
        track.src = v.vtt;
        track.default = true;
        videoEl.appendChild(track);
      }

      videoEl.load();
      if (autoPlay) {
        videoEl.play().catch(() => {});
      }
    }

    renderAllVideoViews();

    if (scrollToTheater) {
      const sec = document.getElementById("videos");
      if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function playVideoInTheater(videoId, autoPlay, scrollToTheater) {
    const v = VIDEO_MAP.get(videoId);
    if (!v) return;
    // Switch filter if current list hides this video
    const curList = getFilteredVideos();
    if (!curList.some((item) => item.id === videoId)) {
      state.videoQuery = "";
      const searchEl = document.getElementById("video-search-input");
      if (searchEl) searchEl.value = "";
      state.videoFilter = v.kind === "term" ? v.category : "featured";
      state.videoVisibleCount = VIDEO_PAGE_SIZE;
    }
    loadTheaterVideo(videoId, autoPlay, scrollToTheater);
  }

  function stepTheaterVideo(delta) {
    const list = getFilteredVideos();
    const pool = list.length > 0 ? list : VIDEOS;
    if (pool.length === 0) return;
    const idx = pool.findIndex((v) => v.id === state.currentVideoId);
    const nextIdx = idx === -1 ? 0 : (idx + delta + pool.length) % pool.length;
    loadTheaterVideo(pool[nextIdx].id, true, false);
  }

  function initVideoTheater() {
    const section = document.getElementById("videos");
    if (!section) return;
    if (VIDEOS.length === 0) {
      section.hidden = true;
      return;
    }

    const totalBadge = document.getElementById("videos-total-badge");
    const statVideoCount = document.getElementById("stat-video-count");
    const heroVideosBtn = document.getElementById("hero-videos-btn");
    if (totalBadge) totalBadge.textContent = String(VIDEOS.length);
    if (statVideoCount) statVideoCount.textContent = String(VIDEOS.length);
    if (heroVideosBtn) heroVideosBtn.textContent = `▶ 解説動画を見る（${VIDEOS.length}本）`;

    const videoEl = document.getElementById("theater-video");
    const prevBtn = document.getElementById("theater-prev-btn");
    const nextBtn = document.getElementById("theater-next-btn");
    const randomBtn = document.getElementById("video-random-btn");
    const searchEl = document.getElementById("video-search-input");
    const moreBtn = document.getElementById("video-load-more-btn");
    const resetBtn = document.getElementById("video-reset-btn");

    if (prevBtn) prevBtn.addEventListener("click", () => stepTheaterVideo(-1));
    if (nextBtn) nextBtn.addEventListener("click", () => stepTheaterVideo(1));

    if (randomBtn) {
      randomBtn.addEventListener("click", () => {
        const pick = VIDEOS[Math.floor(Math.random() * VIDEOS.length)];
        if (pick) playVideoInTheater(pick.id, true, false);
      });
    }

    if (videoEl) {
      videoEl.addEventListener("ended", () => {
        const autoToggle = document.getElementById("theater-autoplay");
        if (autoToggle && autoToggle.checked) {
          stepTheaterVideo(1);
        }
      });
    }

    if (searchEl) {
      searchEl.addEventListener("input", () => {
        state.videoQuery = searchEl.value;
        if (state.videoQuery.trim() && state.videoFilter === "featured") {
          state.videoFilter = "all";
        }
        state.videoVisibleCount = VIDEO_PAGE_SIZE;
        renderAllVideoViews();
      });
    }

    if (moreBtn) {
      moreBtn.addEventListener("click", () => {
        state.videoVisibleCount += VIDEO_PAGE_SIZE;
        renderAllVideoViews();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.videoFilter = "featured";
        state.videoQuery = "";
        state.videoVisibleCount = VIDEO_PAGE_SIZE;
        if (searchEl) searchEl.value = "";
        renderAllVideoViews();
      });
    }

    loadTheaterVideo(state.currentVideoId || VIDEOS[0].id, false, false);
  }

  function checkInitialHash() {
    const termMatch = window.location.hash.match(/^#term=([^&]+)$/);
    if (termMatch) {
      const id = decodeURIComponent(termMatch[1]);
      if (TERM_MAP.has(id)) {
        openModal(id, false);
      }
      return;
    }
    const videoMatch = window.location.hash.match(/^#video=([^&]+)$/);
    if (videoMatch) {
      const vid = decodeURIComponent(videoMatch[1]);
      if (VIDEO_MAP.has(vid)) {
        playVideoInTheater(vid, false, true);
      }
    }
  }

  /* ---------- Bootstrap ---------- */
  function init() {
    loadFavorites();
    initTheme();

    const totalInline = document.getElementById("hero-total-inline");
    const statCount = document.getElementById("stat-term-count");
    const statMyth = document.getElementById("stat-myth-count");
    if (totalInline) totalInline.textContent = String(TERMS.length);
    if (statCount) statCount.textContent = String(TERMS.length);
    if (statMyth) statMyth.textContent = String(TERMS.filter((t) => t.isMyth).length);

    renderAnatomyTabs();
    renderAnatomyContent();
    renderAllDictionaryViews();
    renderMythGrid();
    initVideoTheater();
    initControls();
    initModalEvents();
    initQuizEvents();
    checkInitialHash();

    if (typeof window.initAbbreviationsVisitorCounter === "function") {
      window.initAbbreviationsVisitorCounter();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
