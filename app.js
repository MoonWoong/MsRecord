(function () {
  const STORAGE_KEY_LINKS = "ms_record_links_v1";
  const STORAGE_KEY_THEME = "ms_record_theme_v1";
  const STORAGE_KEY_MEMO = "ms_record_memo_v1";
  const STORAGE_KEY_MOOD = "ms_record_mood_v1";

  const CATEGORIES = ["All", "Record", "Archive", "Tools", "Inspiration"];

  const els = {
    todayDate: document.getElementById("todayDate"),
    todayDay: document.getElementById("todayDay"),
    themeToggle: document.getElementById("themeToggle"),
    themeLabel: document.getElementById("themeLabel"),
    dailyMemo: document.getElementById("dailyMemo"),
    memoStatus: document.getElementById("memoStatus"),
    moodPicker: document.getElementById("moodPicker"),
    categoryTabs: document.getElementById("categoryTabs"),
    searchInput: document.getElementById("searchInput"),
    resultCount: document.getElementById("resultCount"),
    linksGrid: document.getElementById("linksGrid"),
    emptyState: document.getElementById("emptyState"),
    exportBtn: document.getElementById("exportBtn"),
    openAddModal: document.getElementById("openAddModal"),
    linkModal: document.getElementById("linkModal"),
    modalTitle: document.getElementById("modalTitle"),
    closeModal: document.getElementById("closeModal"),
    cancelModal: document.getElementById("cancelModal"),
    deleteLinkBtn: document.getElementById("deleteLinkBtn"),
    linkForm: document.getElementById("linkForm"),
    editId: document.getElementById("editId"),
    fieldTitle: document.getElementById("fieldTitle"),
    fieldUrl: document.getElementById("fieldUrl"),
    fieldCategory: document.getElementById("fieldCategory"),
    fieldIcon: document.getElementById("fieldIcon"),
    fieldDesc: document.getElementById("fieldDesc"),
    toast: document.getElementById("toast")
  };

  let state = {
    links: loadLinks(),
    category: "All",
    query: ""
  };

  /* ---------- Utilities ---------- */
  function loadLinks() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_LINKS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_) {
      // ignore storage errors
    }
    return Array.isArray(window.DEFAULT_LINKS) ? [...window.DEFAULT_LINKS] : [];
  }

  function saveLinks() {
    try {
      localStorage.setItem(STORAGE_KEY_LINKS, JSON.stringify(state.links));
    } catch (_) {
      // ignore
    }
  }

  function formatToday() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
    els.todayDate.textContent = `${y}. ${m}. ${d}`;
    els.todayDay.textContent = days[now.getDay()];
  }

  function currentMonthStamp() {
    const now = new Date();
    return `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, "0")}`;
  }

  function getDomain(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch (_) {
      return url;
    }
  }

  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      els.toast.classList.remove("show");
    }, 2200);
  }

  /* ---------- Theme ---------- */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    els.themeLabel.textContent = theme === "night" ? "Night Desk" : "Paper";
    try {
      localStorage.setItem(STORAGE_KEY_THEME, theme);
    } catch (_) {}
  }

  function initTheme() {
    let saved = "paper";
    try {
      saved = localStorage.getItem(STORAGE_KEY_THEME) || "paper";
    } catch (_) {}
    applyTheme(saved);

    els.themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      applyTheme(current === "night" ? "paper" : "night");
    });
  }

  /* ---------- Daily Memo & Mood ---------- */
  function initMemo() {
    try {
      els.dailyMemo.value = localStorage.getItem(STORAGE_KEY_MEMO) || "";
      const savedMood = localStorage.getItem(STORAGE_KEY_MOOD) || "tea";
      setMood(savedMood, false);
    } catch (_) {}

    let memoTimer = null;
    els.dailyMemo.addEventListener("input", () => {
      els.memoStatus.textContent = "writing...";
      clearTimeout(memoTimer);
      memoTimer = setTimeout(() => {
        try {
          localStorage.setItem(STORAGE_KEY_MEMO, els.dailyMemo.value);
        } catch (_) {}
        els.memoStatus.textContent = "saved";
      }, 350);
    });

    els.moodPicker.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-mood]");
      if (!btn) return;
      setMood(btn.dataset.mood, true);
    });
  }

  function setMood(mood, persist) {
    els.moodPicker.querySelectorAll("button").forEach((b) => {
      b.classList.toggle("active", b.dataset.mood === mood);
    });
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY_MOOD, mood);
      } catch (_) {}
    }
  }

  /* ---------- Render Tabs & Cards ---------- */
  function renderTabs() {
    els.categoryTabs.innerHTML = "";
    CATEGORIES.forEach((cat) => {
      const count =
        cat === "All"
          ? state.links.length
          : state.links.filter((l) => l.category === cat).length;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tab-btn" + (state.category === cat ? " active" : "");
      btn.innerHTML = `<span>${cat}</span><span class="tab-count">${count}</span>`;
      btn.addEventListener("click", () => {
        state.category = cat;
        renderTabs();
        renderLinks();
      });
      els.categoryTabs.appendChild(btn);
    });
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderLinks() {
    const q = state.query.trim().toLowerCase();
    const filtered = state.links.filter((item) => {
      const matchesCat = state.category === "All" || item.category === state.category;
      const matchesQuery =
        !q ||
        (item.title || "").toLowerCase().includes(q) ||
        (item.description || "").toLowerCase().includes(q) ||
        (item.url || "").toLowerCase().includes(q) ||
        (item.category || "").toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    els.resultCount.textContent = `${filtered.length}개의 기록`;
    els.linksGrid.innerHTML = "";

    if (filtered.length === 0) {
      els.emptyState.hidden = false;
      return;
    }

    els.emptyState.hidden = true;

    filtered.forEach((item) => {
      const card = document.createElement("a");
      card.className = "link-card";
      card.href = item.url;
      card.target = "_blank";
      card.rel = "noopener noreferrer";
      card.dataset.cat = item.category || "Record";

      card.innerHTML = `
        <div class="card-top">
          <div class="card-icon">${escapeHtml(item.icon || "🔖")}</div>
          <div class="card-actions">
            <span class="cat-badge">${escapeHtml(item.category || "Record")}</span>
            <button type="button" class="card-edit-btn" title="수정" aria-label="${escapeHtml(item.title)} 수정">✎</button>
          </div>
        </div>
        <h3 class="card-title">
          <span>${escapeHtml(item.title)}</span>
          <span class="arrow" aria-hidden="true">↗</span>
        </h3>
        <p class="card-desc">${escapeHtml(item.description || "")}</p>
        <div class="card-footer">
          <span class="card-domain">${escapeHtml(getDomain(item.url))}</span>
          <span>${escapeHtml(item.updated || "")}</span>
        </div>
      `;

      const editBtn = card.querySelector(".card-edit-btn");
      editBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        openModal(item);
      });

      els.linksGrid.appendChild(card);
    });
  }

  /* ---------- Modal (Add / Edit) ---------- */
  function openModal(item = null) {
    if (item) {
      els.modalTitle.textContent = "링크 수정하기";
      els.editId.value = item.id;
      els.fieldTitle.value = item.title || "";
      els.fieldUrl.value = item.url || "";
      els.fieldCategory.value = item.category || "Record";
      els.fieldIcon.value = item.icon || "🔖";
      els.fieldDesc.value = item.description || "";
      els.deleteLinkBtn.hidden = false;
    } else {
      els.modalTitle.textContent = "새 링크 끼워두기";
      els.linkForm.reset();
      els.editId.value = "";
      els.fieldIcon.value = "🔖";
      els.deleteLinkBtn.hidden = true;
    }
    els.linkModal.hidden = false;
    setTimeout(() => els.fieldTitle.focus(), 30);
  }

  function closeModal() {
    els.linkModal.hidden = true;
  }

  function initModal() {
    els.openAddModal.addEventListener("click", () => openModal(null));
    els.closeModal.addEventListener("click", closeModal);
    els.cancelModal.addEventListener("click", closeModal);

    els.linkModal.addEventListener("click", (e) => {
      if (e.target === els.linkModal) closeModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !els.linkModal.hidden) closeModal();
    });

    els.linkForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const id = els.editId.value;
      const entry = {
        id: id || `link_${Date.now()}`,
        title: els.fieldTitle.value.trim(),
        url: els.fieldUrl.value.trim(),
        category: els.fieldCategory.value,
        icon: els.fieldIcon.value.trim() || "🔖",
        description: els.fieldDesc.value.trim(),
        updated: currentMonthStamp()
      };

      if (id) {
        const idx = state.links.findIndex((l) => l.id === id);
        if (idx !== -1) state.links[idx] = entry;
        showToast("링크를 수정했어요.");
      } else {
        state.links.unshift(entry);
        showToast("새 링크를 끼워두었어요.");
      }

      saveLinks();
      renderTabs();
      renderLinks();
      closeModal();
    });

    els.deleteLinkBtn.addEventListener("click", () => {
      const id = els.editId.value;
      if (!id) return;
      state.links = state.links.filter((l) => l.id !== id);
      saveLinks();
      renderTabs();
      renderLinks();
      closeModal();
      showToast("링크를 지웠어요.");
    });
  }

  /* ---------- Export links.js ---------- */
  function initExport() {
    els.exportBtn.addEventListener("click", async () => {
      const code = `window.DEFAULT_LINKS = ${JSON.stringify(state.links, null, 2)};\n`;
      try {
        await navigator.clipboard.writeText(code);
        showToast("links.js 코드를 클립보드에 복사했어요!");
      } catch (_) {
        window.prompt("아래 코드를 복사해서 links.js에 붙여넣으세요.", code);
      }
    });
  }

  /* ---------- Init ---------- */
  formatToday();
  initTheme();
  initMemo();
  initModal();
  initExport();

  els.searchInput.addEventListener("input", (e) => {
    state.query = e.target.value;
    renderLinks();
  });

  renderTabs();
  renderLinks();
})();
