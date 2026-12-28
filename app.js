(() => {
  const STORAGE_KEYS = {
    theme: "msrecord:theme",
    memo: "msrecord:daily-memo",
    mood: "msrecord:daily-mood",
    roomOverrides: "msrecord:room-objects-v1",
    extraLinks: "msrecord:extra-links-v1"
  };

  const $ = (sel) => document.querySelector(sel);

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // ignore storage errors
    }
  }

  function showToast(msg) {
    const toast = $("#toast");
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove("show"), 2400);
  }

  function getRoomObjects() {
    const base = Array.isArray(window.ROOM_OBJECTS) ? window.ROOM_OBJECTS : [];
    const overrides = loadJson(STORAGE_KEYS.roomOverrides, {});
    return base.map((item) => {
      const ov = overrides[item.id];
      return ov ? { ...item, ...ov, hotspot: item.hotspot, image: item.image, color: item.color } : { ...item };
    });
  }

  function saveRoomOverride(id, patch) {
    const overrides = loadJson(STORAGE_KEYS.roomOverrides, {});
    overrides[id] = { ...(overrides[id] || {}), ...patch };
    saveJson(STORAGE_KEYS.roomOverrides, overrides);
  }

  function getExtraLinks() {
    const saved = loadJson(STORAGE_KEYS.extraLinks, null);
    if (Array.isArray(saved)) return saved;
    return Array.isArray(window.DEFAULT_LINKS) ? window.DEFAULT_LINKS.map((x) => ({ ...x })) : [];
  }

  function saveExtraLinks(list) {
    saveJson(STORAGE_KEYS.extraLinks, list);
  }

  function isExternalUrl(url) {
    return typeof url === "string" && /^https?:\/\//i.test(url.trim());
  }

  function isLinked(url) {
    return typeof url === "string" && url.trim().length > 0;
  }

  function hostOf(url) {
    if (!isLinked(url)) return "연결 필요";
    if (!isExternalUrl(url)) return "내부 페이지";
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch {
      return "연결 필요";
    }
  }

  function renderDate() {
    const now = new Date();
    const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    $("#todayDate").textContent = `${yyyy}. ${mm}. ${dd}`;
    $("#todayDay").textContent = days[now.getDay()];
  }

  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.theme) || "paper";
    document.documentElement.setAttribute("data-theme", saved);
    $("#themeLabel").textContent = saved === "night" ? "Night" : "Paper";

    $("#themeToggle").addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme") === "night" ? "night" : "paper";
      const next = cur === "night" ? "paper" : "night";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem(STORAGE_KEYS.theme, next);
      $("#themeLabel").textContent = next === "night" ? "Night" : "Paper";
    });
  }

  function initMemo() {
    const memo = $("#dailyMemo");
    if (!memo) return;
    const status = $("#memoStatus");
    memo.value = localStorage.getItem(STORAGE_KEYS.memo) || "";

    memo.addEventListener("input", () => {
      localStorage.setItem(STORAGE_KEYS.memo, memo.value);
      if (status) {
        status.textContent = "saved";
        clearTimeout(initMemo._t);
        initMemo._t = setTimeout(() => { status.textContent = "quiet room"; }, 1200);
      }
    });

    const savedMood = localStorage.getItem(STORAGE_KEYS.mood) || "tea";
    document.querySelectorAll("#moodPicker button").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mood === savedMood);
      btn.addEventListener("click", () => {
        localStorage.setItem(STORAGE_KEYS.mood, btn.dataset.mood);
        document.querySelectorAll("#moodPicker button").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
      });
    });
  }

  function renderRoom() {
    const objects = getRoomObjects();
    const hotspotsEl = $("#roomHotspots");
    const gridEl = $("#objectsGrid");
    hotspotsEl.innerHTML = "";
    gridEl.innerHTML = "";

    const linkedCount = objects.filter((o) => isLinked(o.url)).length;
    $("#roomStatusPill").textContent = `연결됨 ${linkedCount} / ${objects.length}`;

    objects.forEach((obj) => {
      const linked = isLinked(obj.url);
      const hs = obj.hotspot;

      // Room hotspot button
      const spot = document.createElement("button");
      spot.type = "button";
      spot.className = `hotspot ${linked ? "is-linked" : "is-unlinked"}`;
      spot.style.left = `${hs.left}%`;
      spot.style.top = `${hs.top}%`;
      spot.style.width = `${hs.width}%`;
      spot.style.height = `${hs.height}%`;
      spot.style.setProperty("--spot-color", obj.color);
      spot.setAttribute("aria-label", `${obj.title} ${linked ? "열기" : "링크 연결하기"}`);
      spot.title = linked ? `${obj.title} 열기` : `${obj.title} — 클릭해 링크 연결`;

      const pin = document.createElement("span");
      pin.className = "spot-pin";
      pin.style.left = `${hs.pinX}%`;
      pin.style.top = `${hs.pinY}%`;
      pin.innerHTML = `<span class="spot-dot"></span><span>${obj.shortLabel}</span><span class="spot-badge">${linked ? "▸" : "+"}</span>`;
      spot.appendChild(pin);

      spot.addEventListener("click", () => {
        if (linked) {
          openTheater(obj);
        } else {
          openRoomModal(obj);
        }
      });
      hotspotsEl.appendChild(spot);

      // Object showcase card below room
      const card = document.createElement("article");
      card.className = "obj-card";
      card.style.setProperty("--spot-color", obj.color);

      const thumbWrap = document.createElement("div");
      thumbWrap.className = "obj-thumb-wrap";
      const img = document.createElement("img");
      img.className = "obj-thumb";
      img.src = obj.image;
      img.alt = obj.title;
      const chip = document.createElement("span");
      chip.className = "obj-chip";
      chip.textContent = obj.category;
      thumbWrap.append(img, chip);

      const body = document.createElement("div");
      body.className = "obj-body";
      const title = document.createElement("h3");
      title.className = "obj-title";
      title.textContent = obj.title;
      const desc = document.createElement("p");
      desc.className = "obj-desc";
      desc.textContent = linked ? obj.description : obj.hint;

      const actions = document.createElement("div");
      actions.className = "obj-actions";
      if (linked) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "obj-open";
        btn.textContent = "열기 ▸";
        btn.addEventListener("click", () => openTheater(obj));
        actions.appendChild(btn);
      } else {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "obj-open is-unlinked";
        btn.textContent = "링크 연결";
        btn.addEventListener("click", () => openRoomModal(obj));
        actions.appendChild(btn);
      }

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "obj-edit";
      editBtn.textContent = "수정";
      editBtn.addEventListener("click", () => openRoomModal(obj));
      actions.appendChild(editBtn);

      body.append(title, desc, actions);
      card.append(thumbWrap, body);
      gridEl.appendChild(card);
    });
  }

  function renderExtraLinks() {
    const list = getExtraLinks();
    const grid = $("#linksGrid");
    const empty = $("#emptyState");
    grid.innerHTML = "";
    $("#extraCount").textContent = `${list.length}개의 기록`;
    empty.hidden = list.length > 0;

    list.forEach((item) => {
      const a = document.createElement("a");
      a.className = "link-card";
      a.href = item.url || "#";
      if (isLinked(item.url)) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }

      const head = document.createElement("div");
      head.className = "link-card-head";
      head.innerHTML = `<span class="link-icon"></span><span class="link-cat"></span>`;
      head.querySelector(".link-icon").textContent = item.icon || "🔖";
      head.querySelector(".link-cat").textContent = item.category || "Record";

      const titleRow = document.createElement("div");
      titleRow.className = "link-title-row";
      const h3 = document.createElement("h3");
      h3.className = "link-title";
      h3.textContent = item.title;
      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "link-edit-btn";
      editBtn.textContent = "✎";
      editBtn.title = "수정";
      editBtn.addEventListener("click", (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        openExtraModal(item);
      });
      titleRow.append(h3, editBtn);

      const desc = document.createElement("p");
      desc.className = "link-desc";
      desc.textContent = item.description || "";

      const foot = document.createElement("div");
      foot.className = "link-foot";
      foot.innerHTML = `<span></span><span></span>`;
      foot.children[0].textContent = hostOf(item.url);
      foot.children[1].textContent = item.updated || "";

      a.append(head, titleRow, desc, foot);
      grid.appendChild(a);
    });
  }

  function openRoomModal(obj) {
    $("#editMode").value = "room";
    $("#editId").value = obj.id;
    $("#modalTitle").textContent = `${obj.shortLabel} 링크 연결`;
    $("#fieldTitle").value = obj.title;
    $("#fieldUrl").value = obj.url || "";
    $("#fieldUrl").required = false;
    $("#fieldDesc").value = obj.description || "";
    $("#extraMetaRow").hidden = true;
    $("#deleteLinkBtn").hidden = true;
    $("#modalHint").innerHTML = "외부 주소(<code>https://...</code>)나 같은 사이트 안의 페이지(예: <code>karaoke.html</code>)를 넣을 수 있어요.";
    $("#linkModal").hidden = false;
    $("#fieldUrl").focus();
  }

  function openExtraModal(item = null) {
    $("#editMode").value = "extra";
    $("#editId").value = item ? item.id : "";
    $("#modalTitle").textContent = item ? "링크 수정하기" : "새 링크 끼워두기";
    $("#fieldTitle").value = item ? item.title : "";
    $("#fieldUrl").value = item ? item.url : "";
    $("#fieldUrl").required = true;
    $("#fieldCategory").value = item ? (item.category || "Record") : "Record";
    $("#fieldIcon").value = item ? (item.icon || "🔖") : "🔖";
    $("#fieldDesc").value = item ? (item.description || "") : "";
    $("#extraMetaRow").hidden = false;
    $("#deleteLinkBtn").hidden = !item;
    $("#modalHint").innerHTML = "브라우저에 먼저 저장되며, 영구 반영은 <strong>links.js 코드 복사</strong>로 업데이트하세요.";
    $("#linkModal").hidden = false;
    $("#fieldTitle").focus();
  }

  function closeModal() {
    $("#linkModal").hidden = true;
  }

  function initModal() {
    $("#openAddModal").addEventListener("click", () => openExtraModal(null));
    $("#closeModal").addEventListener("click", closeModal);
    $("#cancelModal").addEventListener("click", closeModal);
    $("#linkModal").addEventListener("click", (e) => {
      if (e.target.id === "linkModal") closeModal();
    });

    $("#linkForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const mode = $("#editMode").value;
      const id = $("#editId").value;
      const title = $("#fieldTitle").value.trim();
      const url = $("#fieldUrl").value.trim();
      const description = $("#fieldDesc").value.trim();

      if (mode === "room") {
        saveRoomOverride(id, { title, url, description });
        renderRoom();
        closeModal();
        showToast("방 오브젝트 링크를 저장했어요!");
        return;
      }

      const list = getExtraLinks();
      const now = new Date();
      const updated = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, "0")}`;
      const record = {
        id: id || `link-${Date.now()}`,
        title,
        url,
        category: $("#fieldCategory").value,
        icon: $("#fieldIcon").value.trim() || "🔖",
        description,
        updated
      };

      const idx = list.findIndex((x) => x.id === id);
      if (idx >= 0) list[idx] = record;
      else list.unshift(record);
      saveExtraLinks(list);
      renderExtraLinks();
      closeModal();
      showToast("책장에 링크를 저장했어요!");
    });

    $("#deleteLinkBtn").addEventListener("click", () => {
      const id = $("#editId").value;
      if (!id) return;
      saveExtraLinks(getExtraLinks().filter((x) => x.id !== id));
      renderExtraLinks();
      closeModal();
      showToast("링크를 삭제했어요.");
    });

    $("#exportConfigBtn").addEventListener("click", async () => {
      const code =
        `window.ROOM_OBJECTS = ${JSON.stringify(getRoomObjects(), null, 2)};\n\n` +
        `window.DEFAULT_LINKS = ${JSON.stringify(getExtraLinks(), null, 2)};\n`;
      try {
        await navigator.clipboard.writeText(code);
        showToast("links.js 코드를 복사했어요!");
      } catch {
        showToast("복사에 실패했어요. 다시 눌러 주세요.");
      }
    });
  }

  function openTheater(obj) {
    const backdrop = $("#theaterModal");
    const frame = $("#theaterFrame");
    const loader = $("#theaterLoader");
    const titleEl = $("#theaterTitle");
    const dotEl = $("#theaterDot");
    const newTabEl = $("#theaterNewTab");

    titleEl.textContent = obj.title;
    dotEl.style.setProperty("--spot-color", obj.color || "#d8a24a");
    newTabEl.href = obj.url;
    loader.classList.remove("is-done");

    backdrop.hidden = false;
    document.body.classList.add("theater-open");
    requestAnimationFrame(() => backdrop.classList.add("is-open"));

    frame.onload = () => {
      loader.classList.add("is-done");
    };
    frame.src = obj.url;
    $("#theaterClose").focus();
  }

  function closeTheater() {
    const backdrop = $("#theaterModal");
    const frame = $("#theaterFrame");
    if (backdrop.hidden) return;
    backdrop.classList.remove("is-open");
    document.body.classList.remove("theater-open");
    setTimeout(() => {
      backdrop.hidden = true;
      frame.src = "about:blank";
    }, 220);
  }

  function initTheater() {
    $("#theaterClose").addEventListener("click", closeTheater);
    $("#theaterModal").addEventListener("click", (e) => {
      if (e.target.id === "theaterModal" || e.target.classList.contains("theater-controls")) {
        closeTheater();
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!$("#theaterModal").hidden) closeTheater();
        else if (!$("#linkModal").hidden) closeModal();
      }
    });
  }

  renderDate();
  initTheme();
  initMemo();
  renderRoom();
  renderExtraLinks();
  initModal();
  initTheater();
})();
