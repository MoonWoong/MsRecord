(() => {
  const THEME_STORAGE_KEY = "msrecord:theme";
  const $ = (sel) => document.querySelector(sel);
  let lastFocusedBeforeTheater = null;
  let lastFocusedBeforeDevMemo = null;
  let theaterCloseTimer = null;
  let theaterLoadTimer = null;

  function setActiveSpot(id) {
    document.querySelectorAll(".hotspot[data-id]").forEach((el) => {
      el.classList.toggle("is-active", Boolean(id) && el.dataset.id === id);
    });
    document.querySelectorAll(".obj-card[data-id]").forEach((el) => {
      el.classList.toggle("is-active", Boolean(id) && el.dataset.id === id);
    });
  }

  function bindCrossHighlight(el, id) {
    el.addEventListener("pointerenter", () => setActiveSpot(id));
    el.addEventListener("pointerleave", () => setActiveSpot(null));
    el.addEventListener("focusin", () => setActiveSpot(id));
    el.addEventListener("focusout", (e) => {
      if (!el.contains(e.relatedTarget)) setActiveSpot(null);
    });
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
    const saved = localStorage.getItem(THEME_STORAGE_KEY) || "paper";
    document.documentElement.setAttribute("data-theme", saved);
    $("#themeLabel").textContent = saved === "night" ? "Night" : "Paper";

    $("#themeToggle").addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme") === "night" ? "night" : "paper";
      const next = cur === "night" ? "paper" : "night";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem(THEME_STORAGE_KEY, next);
      $("#themeLabel").textContent = next === "night" ? "Night" : "Paper";
    });

    window.addEventListener("storage", (e) => {
      if (e.key === THEME_STORAGE_KEY && (e.newValue === "night" || e.newValue === "paper")) {
        document.documentElement.setAttribute("data-theme", e.newValue);
        $("#themeLabel").textContent = e.newValue === "night" ? "Night" : "Paper";
      }
    });
  }

  const ROOM_ORDER = ["garage", "main", "kids"];
  const EXTRA_ROOMS = {
    kids: {
      heading: "Kids Room",
      image: "assets/rooms/kids-room.jpg",
      alt: "왼쪽 첫째 책상·코르크보드·책장과 오른쪽 둘째 아기침대·흔들의자가 놓인 따뜻한 아이방 일러스트",
      objects: [
        {
          id: "kids-first",
          shortLabel: "첫째 노트",
          category: "Toddler",
          title: "첫째 육아노트 (일정관리)",
          description: "28개월 첫째 병원·어린이집·성장·준비물 일정을 D-day 순으로 관리합니다.",
          url: "kids-first.html",
          image: "assets/rooms/kids-first-thumb.jpg",
          color: "#5e8a6e",
          hotspot: { left: 6, top: 26, width: 37, height: 64, pinX: 48, pinY: 42 }
        },
        {
          id: "kids-second",
          shortLabel: "둘째 준비",
          category: "Baby Prep",
          title: "둘째 육아노트 (출산 준비)",
          description: "출생 예정일 D-day와 출산 전·가방·신생아·지원금 단계별 체크리스트.",
          url: "kids-second.html",
          image: "assets/rooms/kids-second-thumb.jpg",
          color: "#c47a67",
          hotspot: { left: 49, top: 41, width: 41, height: 48, pinX: 38, pinY: 40 }
        }
      ]
    },
    garage: {
      heading: "Garage",
      image: "assets/rooms/garage-room.jpg",
      alt: "차량 관리 도구와 현대 세단(세붕이)이 깔끔하게 주차된 따뜻한 개러지 일러스트",
      objects: [
        {
          id: "garage-car",
          shortLabel: "세붕이 관리",
          category: "Vehicle",
          title: "차량관리 (세붕이)",
          description: "현대 아반떼 CN7 가솔린 누적 주행거리, 소모품 교체 주기, 정비·주유 이력 및 리콜 메모.",
          url: "garage-car.html",
          image: "assets/rooms/garage-room.jpg",
          color: "#4e6b82",
          hotspot: { left: 24, top: 35, width: 54, height: 55, pinX: 48, pinY: 48 }
        }
      ]
    }
  };
  let currentRoom = "main";
  let roomSwitchTimer = null;

  function readRoomFromUrl() {
    try {
      const sp = new URLSearchParams(window.location.search);
      const q = sp.get("room");
      if (ROOM_ORDER.includes(q)) return q;
      const hash = window.location.hash.replace(/^#room=/, "").replace(/^#/, "");
      if (ROOM_ORDER.includes(hash)) return hash;
    } catch {}
    return "main";
  }

  function writeRoomToUrl(roomId, usePush = true) {
    try {
      const url = new URL(window.location.href);
      if (roomId === "main") url.searchParams.delete("room");
      else url.searchParams.set("room", roomId);
      const nextUrl = url.pathname + url.search + url.hash;
      if (usePush && nextUrl !== window.location.pathname + window.location.search + window.location.hash) {
        window.history.pushState({ room: roomId }, "", nextUrl);
      } else {
        window.history.replaceState({ room: roomId }, "", nextUrl);
      }
    } catch {}
  }

  function getRoomConfig(roomId) {
    if (roomId === "main") {
      return {
        heading: "Room Objects",
        image: "assets/room-bg.jpg",
        alt: "냉장고, 달력 할일목록, 러닝 벤치, 서류 보조 책상, 노래 부스, 동네 지도 보드가 놓인 편안한 방 일러스트",
        objects: Array.isArray(window.ROOM_OBJECTS) ? window.ROOM_OBJECTS : []
      };
    }
    return EXTRA_ROOMS[roomId] || EXTRA_ROOMS.kids;
  }

  function renderRoom(roomId = currentRoom) {
    currentRoom = ROOM_ORDER.includes(roomId) ? roomId : "main";
    const cfg = getRoomConfig(currentRoom);
    const canvas = $("#roomCanvas");
    const roomImg = $("#roomImage");
    const hotspotsEl = $("#roomHotspots");
    const gridEl = $("#objectsGrid");
    const headingEl = $("#objectsHeading");
    const ddaySection = $("#ddaySection");

    if (canvas) canvas.dataset.room = currentRoom;
    const viewport = $("#roomViewport");
    if (viewport) viewport.dataset.room = currentRoom;
    if (roomImg) {
      roomImg.src = cfg.image;
      roomImg.alt = cfg.alt;
    }
    if (headingEl) headingEl.textContent = cfg.heading;
    if (ddaySection) ddaySection.hidden = currentRoom !== "main";

    document.querySelectorAll(".room-tab-btn").forEach((btn) => {
      const active = btn.dataset.room === currentRoom;
      btn.classList.toggle("is-on", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const objects = cfg.objects.filter((obj) => obj && obj.url);
    hotspotsEl.innerHTML = "";
    gridEl.innerHTML = "";
    gridEl.dataset.count = String(objects.length);

    objects.forEach((obj) => {
      const hs = obj.hotspot;
      const activate = () => openTheater(obj);

      // Room hotspot button: shows only the point by default, reveals name on hover/focus/card-hover
      const spot = document.createElement("button");
      spot.type = "button";
      spot.className = "hotspot";
      spot.dataset.id = obj.id;
      spot.style.left = `${hs.left}%`;
      spot.style.top = `${hs.top}%`;
      spot.style.width = `${hs.width}%`;
      spot.style.height = `${hs.height}%`;
      spot.style.setProperty("--spot-color", obj.color);
      spot.setAttribute("aria-label", `${obj.shortLabel} — ${obj.title} 열기`);

      const pin = document.createElement("span");
      pin.className = "spot-pin";
      pin.style.left = `${hs.pinX}%`;
      pin.style.top = `${hs.pinY}%`;

      const dot = document.createElement("span");
      dot.className = "spot-dot";
      dot.setAttribute("aria-hidden", "true");

      const label = document.createElement("span");
      label.className = "spot-label";
      label.textContent = obj.shortLabel;

      pin.append(dot, label);
      spot.appendChild(pin);
      spot.addEventListener("click", activate);
      bindCrossHighlight(spot, obj.id);
      hotspotsEl.appendChild(spot);

      // Object showcase card below room (whole card clickable)
      const card = document.createElement("article");
      card.className = "obj-card";
      card.dataset.id = obj.id;
      card.style.setProperty("--spot-color", obj.color);

      const mainBtn = document.createElement("button");
      mainBtn.type = "button";
      mainBtn.className = "obj-card-main";
      mainBtn.setAttribute("aria-label", `${obj.title} 열기`);
      mainBtn.addEventListener("click", activate);

      const thumbWrap = document.createElement("div");
      thumbWrap.className = "obj-thumb-wrap";
      const img = document.createElement("img");
      img.className = "obj-thumb";
      img.src = obj.image;
      img.alt = "";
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
      desc.textContent = obj.description;
      body.append(title, desc);

      const actionWrap = document.createElement("div");
      actionWrap.className = "obj-actions";
      const openLabel = document.createElement("span");
      openLabel.className = "obj-open";
      openLabel.textContent = "열기 →";
      actionWrap.appendChild(openLabel);

      mainBtn.append(thumbWrap, body, actionWrap);
      card.appendChild(mainBtn);
      bindCrossHighlight(card, obj.id);
      gridEl.appendChild(card);
    });
  }

  function switchRoom(targetRoom, direction, usePush = true, onDone = null) {
    if (!ROOM_ORDER.includes(targetRoom) || targetRoom === currentRoom) {
      if (typeof onDone === "function") onDone();
      return;
    }
    const canvas = $("#roomCanvas");
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const outClass = direction === "prev" ? "is-switching-right" : "is-switching-left";
    writeRoomToUrl(targetRoom, usePush);

    if (!canvas || reduced) {
      renderRoom(targetRoom);
      if (typeof onDone === "function") requestAnimationFrame(onDone);
      return;
    }
    clearTimeout(roomSwitchTimer);
    canvas.classList.add(outClass);
    roomSwitchTimer = setTimeout(() => {
      renderRoom(targetRoom);
      canvas.classList.remove(outClass);
      if (typeof onDone === "function") requestAnimationFrame(onDone);
    }, 170);
  }

  function stepRoom(delta) {
    const idx = ROOM_ORDER.indexOf(currentRoom);
    const nextIdx = (idx + delta + ROOM_ORDER.length) % ROOM_ORDER.length;
    switchRoom(ROOM_ORDER[nextIdx], delta < 0 ? "prev" : "next");
  }

  function initRoomSwitcher() {
    currentRoom = readRoomFromUrl();
    renderRoom(currentRoom);

    document.querySelectorAll(".room-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.room;
        const curIdx = ROOM_ORDER.indexOf(currentRoom);
        const nxtIdx = ROOM_ORDER.indexOf(target);
        switchRoom(target, nxtIdx < curIdx ? "prev" : "next");
      });
    });

    const prevBtn = $("#roomPrevBtn");
    const nextBtn = $("#roomNextBtn");
    if (prevBtn) prevBtn.addEventListener("click", () => stepRoom(-1));
    if (nextBtn) nextBtn.addEventListener("click", () => stepRoom(1));

    // Keyboard ArrowLeft / ArrowRight when no modal/theater/input is active
    document.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const tag = document.activeElement && document.activeElement.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (document.activeElement && document.activeElement.isContentEditable) return;
      if (!$("#theaterModal").hidden || !$("#devMemoModal").hidden) return;
      if ($("#ddayModal") && !$("#ddayModal").hidden) return;
      stepRoom(e.key === "ArrowLeft" ? -1 : 1);
    });

    // Touch swipe on room viewport (horizontal threshold so vertical scroll is unaffected)
    const viewport = $("#roomViewport");
    if (viewport) {
      let sx = 0;
      let sy = 0;
      viewport.addEventListener("touchstart", (e) => {
        const t = e.touches && e.touches[0];
        if (!t) return;
        sx = t.clientX;
        sy = t.clientY;
      }, { passive: true });
      viewport.addEventListener("touchend", (e) => {
        // Keep horizontal touch pan free on the wide main room when scrollable
        if (currentRoom === "main" && viewport.scrollWidth > viewport.clientWidth + 4) return;
        const t = e.changedTouches && e.changedTouches[0];
        if (!t) return;
        const dx = t.clientX - sx;
        const dy = t.clientY - sy;
        if (Math.abs(dx) >= 56 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          stepRoom(dx < 0 ? 1 : -1);
        }
      }, { passive: true });
    }

    window.addEventListener("popstate", () => {
      const next = readRoomFromUrl();
      if (next !== currentRoom) {
        const curIdx = ROOM_ORDER.indexOf(currentRoom);
        const nxtIdx = ROOM_ORDER.indexOf(next);
        switchRoom(next, nxtIdx < curIdx ? "prev" : "next", false);
      }
    });
  }

  function openTheater(obj) {
    const backdrop = $("#theaterModal");
    const frame = $("#theaterFrame");
    const loader = $("#theaterLoader");
    const fallback = $("#theaterFallback");
    const fallbackLink = $("#theaterFallbackLink");
    const titleEl = $("#theaterTitle");
    const dotEl = $("#theaterDot");
    const newTabEl = $("#theaterNewTab");

    clearTimeout(theaterCloseTimer);
    clearTimeout(theaterLoadTimer);
    theaterCloseTimer = null;
    theaterLoadTimer = null;

    if (backdrop.hidden) {
      lastFocusedBeforeTheater = document.activeElement;
    }
    titleEl.textContent = obj.title;
    dotEl.style.setProperty("--spot-color", obj.color || "#d8a24a");
    newTabEl.href = obj.url;
    if (fallbackLink) fallbackLink.href = obj.url;
    if (fallback) fallback.hidden = true;
    loader.classList.remove("is-done", "is-timeout");

    backdrop.hidden = false;
    document.body.classList.add("theater-open");
    requestAnimationFrame(() => backdrop.classList.add("is-open"));

    frame.onload = () => {
      clearTimeout(theaterLoadTimer);
      theaterLoadTimer = null;
      if (fallback) fallback.hidden = true;
      loader.classList.remove("is-timeout");
      loader.classList.add("is-done");
      // Allow ESC inside same-origin subpages to close theater ONLY when no inner modal is open
      try {
        const fw = frame.contentWindow;
        if (fw && fw.document) {
          fw.addEventListener("keydown", (ev) => {
            if (ev.key !== "Escape" || ev.defaultPrevented || backdrop.hidden) return;
            try {
              const hasInnerModal = Boolean(
                fw.document.querySelector(".modal-bg:not([hidden]), #modalBg:not([hidden]), #editBg:not([hidden]), #editModalBg:not([hidden]), #svcModalBg:not([hidden])")
              );
              if (hasInnerModal) return;
            } catch {}
            closeTheater();
          });
        }
      } catch {}
    };
    theaterLoadTimer = setTimeout(() => {
      if (!loader.classList.contains("is-done")) {
        loader.classList.add("is-timeout");
        if (fallback) fallback.hidden = false;
      }
    }, 10000);
    frame.src = obj.url;
    $("#theaterClose").focus();
  }

  function closeTheater() {
    const backdrop = $("#theaterModal");
    const frame = $("#theaterFrame");
    const loader = $("#theaterLoader");
    const fallback = $("#theaterFallback");
    if (backdrop.hidden) return;
    clearTimeout(theaterCloseTimer);
    clearTimeout(theaterLoadTimer);
    theaterLoadTimer = null;
    frame.onload = null;
    if (fallback) fallback.hidden = true;
    loader.classList.remove("is-timeout");
    backdrop.classList.remove("is-open");
    document.body.classList.remove("theater-open");
    theaterCloseTimer = setTimeout(() => {
      theaterCloseTimer = null;
      backdrop.hidden = true;
      frame.src = "about:blank";
      if (lastFocusedBeforeTheater && typeof lastFocusedBeforeTheater.focus === "function") {
        lastFocusedBeforeTheater.focus();
        lastFocusedBeforeTheater = null;
      }
      refreshAutoDdays();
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
        else if (!$("#devMemoModal").hidden) closeDevMemo();
        else if ($("#ddayModal") && !$("#ddayModal").hidden) closeDdayModal();
      }
    });
  }

  /* ---------- Developer Memo & Prompt Scratchpad (Cloud Firestore) ---------- */
  const KIND_LABELS = { prompt: "프롬프트", idea: "아이디어", fix: "수정" };
  let devNotes = [];
  let devKind = "prompt";
  let devFilter = "active";
  let devAuthor = "all";
  let devSearch = "";
  let dbConnected = false;
  let dbUnsubscribe = null;
  let dbStatusText = "DB 연결 확인 중…";
  let dbStatusState = "";

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function applyDevStatus(msg, state = dbStatusState) {
    const el = $("#devMemoStatus");
    if (!el) return;
    el.textContent = msg;
    el.className = "dev-status" + (state ? ` is-${state}` : "");
  }

  function setDevStatus(msg, state = dbStatusState) {
    applyDevStatus(msg, state);
    clearTimeout(setDevStatus._t);
    setDevStatus._t = setTimeout(() => {
      applyDevStatus(dbStatusText, dbStatusState);
    }, 2200);
  }

  async function connectDevNotesDB() {
    const notice = $("#devSetupNotice");
    if (!window.DevNotesDB) return;
    if (!window.DevNotesDB.isConfigured()) {
      dbConnected = false;
      dbStatusText = "Firebase 설정 필요 (firebase-config.js)";
      dbStatusState = "warn";
      notice.hidden = false;
      applyDevStatus(dbStatusText, dbStatusState);
      renderDevNotes();
      return;
    }

    notice.hidden = true;
    dbStatusText = "Firestore DB 연결 중…";
    dbStatusState = "warn";
    applyDevStatus(dbStatusText, dbStatusState);

    try {
      if (dbUnsubscribe) {
        dbUnsubscribe();
        dbUnsubscribe = null;
      }
      dbUnsubscribe = await window.DevNotesDB.subscribe(
        (notes) => {
          dbConnected = true;
          devNotes = notes;
          dbStatusText = "Firestore DB 실시간 저장됨";
          dbStatusState = "online";
          applyDevStatus(dbStatusText, dbStatusState);
          updateDevMemoBadge();
          if (!$("#devMemoModal").hidden) renderDevNotes();
        },
        (err) => {
          console.error("Firestore subscribe error:", err);
          dbConnected = false;
          dbStatusText = "DB 읽기 오류 (규칙/네트워크 확인)";
          dbStatusState = "error";
          applyDevStatus(dbStatusText, dbStatusState);
        }
      );
    } catch (err) {
      console.error("Firestore connect error:", err);
      dbConnected = false;
      dbStatusText = "DB 연결 실패 (설정 확인 필요)";
      dbStatusState = "error";
      notice.hidden = false;
      applyDevStatus(dbStatusText, dbStatusState);
    }
  }

  function formatStamp(iso) {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    const hh = String(d.getHours()).padStart(2, "0");
    const min = String(d.getMinutes()).padStart(2, "0");
    return `${mm}.${dd} ${hh}:${min}`;
  }

  function updateDevMemoBadge() {
    const count = devNotes.filter((n) => !n.done).length;
    const badge = $("#devMemoCount");
    badge.textContent = String(count);
    badge.hidden = count === 0;
    const glanceDev = $("#glanceDevVal");
    if (glanceDev) glanceDev.textContent = `${count}건`;
  }

  function getCombinedDdayItems() {
    const filteredAuto = autoDdayItems.filter((a) => {
      // Avoid duplicating manual baby due-date card if user already saved same date manually
      if (a.id === "auto-ks-due" && ddayItems.some((m) => m.date === a.date && /둘째|출산/.test(m.title || ""))) {
        return false;
      }
      return true;
    });
    return ddayItems.concat(filteredAuto);
  }

  let remoteTodoOpenCount = null;
  let todoGlanceFetched = false;
  async function fetchGlanceTodoCount() {
    if (todoGlanceFetched) return;
    todoGlanceFetched = true;
    const cfg = window.MSRECORD_FIREBASE_CONFIG || {};
    if (!cfg.projectId || !cfg.apiKey) return;
    const dbId = cfg.databaseId || "(default)";
    try {
      const url = `https://firestore.googleapis.com/v1/projects/${cfg.projectId}/databases/${dbId}/documents/msrecord_todo/board?key=${cfg.apiKey}`;
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) return;
      const doc = await res.json();
      const arr = doc && doc.fields && doc.fields.notes && doc.fields.notes.arrayValue && doc.fields.notes.arrayValue.values;
      if (Array.isArray(arr)) {
        remoteTodoOpenCount = arr.filter((v) => {
          const done = v && v.mapValue && v.mapValue.fields && v.mapValue.fields.done;
          return !(done && done.booleanValue === true);
        }).length;
        updateTodayGlance();
      }
    } catch {}
  }

  function updateTodayGlance() {
    // 1. To-Do remaining count: prefer local cache once synced, else lightweight Firestore REST GET
    const todoEl = $("#glanceTodoVal");
    if (todoEl) {
      let todoOpen = null;
      try {
        const raw = JSON.parse(localStorage.getItem("msrecord:todo-notes-v1") || "null");
        if (Array.isArray(raw)) todoOpen = raw.filter((n) => n && !n.done).length;
      } catch {}
      const displayCount = todoOpen !== null ? todoOpen : remoteTodoOpenCount;
      todoEl.textContent = displayCount === null ? "열기" : `${displayCount}건`;
      if (todoOpen === null && !todoGlanceFetched) fetchGlanceTodoCount();
    }
    // 2. Nearest upcoming D-Day (manual + auto-synced)
    const ddayEl = $("#glanceDdayVal");
    if (ddayEl) {
      const combined = getCombinedDdayItems();
      const upcoming = combined
        .map((item) => ({ item, meta: computeDdayMeta(item) }))
        .filter((x) => x.meta.diff >= 0 && x.meta.diff < 99999)
        .sort((a, b) => a.meta.diff - b.meta.diff)[0];
      ddayEl.textContent = upcoming
        ? `${upcoming.meta.label} · ${upcoming.item.title.slice(0, 10)}`
        : (combined.length ? "등록됨" : "없음");
    }
    // 3. Dev memo count
    const devEl = $("#glanceDevVal");
    if (devEl) devEl.textContent = `${devNotes.filter((n) => !n.done).length}건`;
  }

  function initTodayGlance() {
    const todoBtn = $("#glanceTodoBtn");
    if (todoBtn) {
      todoBtn.addEventListener("click", () => {
        const todoObj = (Array.isArray(window.ROOM_OBJECTS) ? window.ROOM_OBJECTS : []).find((o) => o && o.id === "todo");
        if (todoObj) openTheater(todoObj);
        else window.location.href = "todo.html";
      });
    }
    const ddayBtn = $("#glanceDdayBtn");
    if (ddayBtn) {
      ddayBtn.addEventListener("click", () => {
        const scrollToDday = () => {
          const sec = $("#ddaySection");
          if (sec && !sec.hidden) sec.scrollIntoView({ behavior: "smooth", block: "center" });
        };
        if (currentRoom !== "main") switchRoom("main", "prev", true, scrollToDday);
        else scrollToDday();
      });
    }
    const devBtn = $("#glanceDevBtn");
    if (devBtn) devBtn.addEventListener("click", openDevMemo);

    window.addEventListener("storage", (e) => {
      if (e.key === "msrecord:todo-notes-v1" || e.key === DDAY_KEY) updateTodayGlance();
    });
    updateTodayGlance();
  }

  function setDevKind(kind) {
    devKind = kind;
    document.querySelectorAll(".dev-kind-btn").forEach((btn) => {
      btn.classList.toggle("is-on", btn.dataset.kind === kind);
    });
  }

  function resetDevForm() {
    $("#devNoteId").value = "";
    $("#devNoteTitle").value = "";
    $("#devNoteBody").value = "";
    $("#devNoteProject").value = "전체";
    $("#devNoteSubmit").textContent = "메모 저장";
    $("#devNoteCancelEdit").hidden = true;
    setDevKind("prompt");
  }

  function renderDevNotes() {
    const listEl = $("#devNoteList");
    const q = devSearch.trim().toLowerCase();
    const filtered = devNotes.filter((n) => {
      if (devFilter === "active" && n.done) return false;
      if (devFilter === "done" && !n.done) return false;
      if (devFilter !== "active" && devFilter !== "done" && (n.done || n.kind !== devFilter)) return false;

      if (devAuthor === "anti" && !/\(Anti\)|^anti_/i.test(`${n.title || ""} ${n.id || ""}`)) return false;
      if (devAuthor === "dambaek" && !/\(담백\)|^dambaek_/i.test(`${n.title || ""} ${n.id || ""}`)) return false;

      if (q) {
        const hay = `${n.title || ""} ${n.body || ""} ${n.project || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!filtered.length) {
      listEl.innerHTML = `<div class="dev-empty">${devFilter === "done" ? "완료된 메모가 아직 없어요." : "저장된 메모가 없어요. 위 입력창에 아이디어나 수정 프롬프트를 남겨보세요!"}</div>`;
      return;
    }

    listEl.innerHTML = filtered.map((n) => {
      const kind = KIND_LABELS[n.kind] ? n.kind : "prompt";
      return `
        <article class="dev-note-item ${n.done ? "is-done" : ""}" data-note-id="${esc(n.id)}">
          <div class="dev-note-meta">
            <div class="dev-note-badges">
              <span class="dev-badge ${kind}">${KIND_LABELS[kind]}</span>
              <span class="dev-badge">${esc(n.project || "전체")}</span>
            </div>
            <span class="dev-note-time">${esc(formatStamp(n.updatedAt || n.createdAt))}</span>
          </div>
          <h3 class="dev-note-title">${esc(n.title)}</h3>
          <p class="dev-note-body">${esc(n.body)}</p>
          <div class="dev-note-actions">
            <button type="button" class="dev-btn small" data-dev-action="copy" data-id="${esc(n.id)}">복사</button>
            <button type="button" class="dev-btn small" data-dev-action="toggle" data-id="${esc(n.id)}">${n.done ? "다시 열기" : "완료"}</button>
            <button type="button" class="dev-btn small" data-dev-action="edit" data-id="${esc(n.id)}">수정</button>
            <button type="button" class="dev-btn small danger" data-dev-action="delete" data-id="${esc(n.id)}">삭제</button>
          </div>
        </article>
      `;
    }).join("");
  }

  function openDevMemo() {
    lastFocusedBeforeDevMemo = document.activeElement;
    $("#devMemoModal").hidden = false;
    document.body.classList.add("dev-memo-open");
    renderDevNotes();
    $("#devNoteBody").focus();
  }

  function closeDevMemo() {
    const modal = $("#devMemoModal");
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("dev-memo-open");
    if (lastFocusedBeforeDevMemo && typeof lastFocusedBeforeDevMemo.focus === "function") {
      lastFocusedBeforeDevMemo.focus();
      lastFocusedBeforeDevMemo = null;
    }
  }

  async function copyDevNote(text) {
    let ok = false;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        ok = true;
      } catch {}
    }
    if (!ok) {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand("copy");
        ta.remove();
      } catch {}
    }
    setDevStatus(ok ? "프롬프트 내용을 복사했어요!" : "복사에 실패했어요. 직접 선택해 복사해 주세요.");
  }

  function initDevMemo() {
    updateDevMemoBadge();

    if (window.DevNotesDB) {
      connectDevNotesDB();
    } else {
      window.addEventListener("devnotes-db-ready", connectDevNotesDB, { once: true });
    }

    $("#devMemoBtn").addEventListener("click", openDevMemo);
    $("#devMemoClose").addEventListener("click", closeDevMemo);
    $("#devMemoModal").addEventListener("click", (e) => {
      if (e.target.id === "devMemoModal") closeDevMemo();
    });

    document.querySelectorAll(".dev-kind-btn").forEach((btn) => {
      btn.addEventListener("click", () => setDevKind(btn.dataset.kind));
    });

    document.querySelectorAll(".dev-filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        devFilter = btn.dataset.filter;
        document.querySelectorAll(".dev-filter-btn").forEach((b) => {
          b.classList.toggle("is-on", b === btn);
        });
        renderDevNotes();
      });
    });

    document.querySelectorAll(".dev-author-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        devAuthor = btn.dataset.author;
        document.querySelectorAll(".dev-author-btn").forEach((b) => {
          b.classList.toggle("is-on", b === btn);
        });
        renderDevNotes();
      });
    });

    const devSearchEl = $("#devNoteSearch");
    if (devSearchEl) {
      devSearchEl.addEventListener("input", (e) => {
        devSearch = e.target.value || "";
        renderDevNotes();
      });
    }

    $("#devNoteCancelEdit").addEventListener("click", resetDevForm);

    $("#devNoteBody").addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        $("#devMemoForm").requestSubmit();
      }
    });

    $("#devMemoForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!dbConnected || !window.DevNotesDB?.isConfigured()) {
        setDevStatus("먼저 firebase-config.js에 DB 설정을 입력해 주세요.", "warn");
        $("#devSetupNotice").hidden = false;
        return;
      }

      const body = $("#devNoteBody").value.trim().slice(0, 10000);
      if (!body) return;
      const rawTitle = $("#devNoteTitle").value.trim();
      const title = (rawTitle || body.split("\n")[0]).slice(0, 120);
      const project = $("#devNoteProject").value;
      const editId = $("#devNoteId").value;
      const submitBtn = $("#devNoteSubmit");
      submitBtn.disabled = true;

      try {
        if (editId) {
          await window.DevNotesDB.update(editId, { title, body, kind: devKind, project });
          setDevStatus("DB에 수정 사항을 저장했어요.", "online");
        } else {
          await window.DevNotesDB.add({ title, body, kind: devKind, project });
          setDevStatus("DB에 새 메모를 저장했어요.", "online");
        }
        resetDevForm();
      } catch (err) {
        console.error("Firestore save error:", err);
        setDevStatus("DB 저장 실패 — 보안 규칙/네트워크를 확인해 주세요.", "error");
      } finally {
        submitBtn.disabled = false;
      }
    });

    $("#devNoteList").addEventListener("click", async (e) => {
      const btn = e.target.closest("[data-dev-action]");
      if (!btn) return;
      const id = btn.dataset.id;
      const action = btn.dataset.devAction;
      const note = devNotes.find((n) => n.id === id);
      if (!note) return;

      if (action === "copy") {
        copyDevNote(note.body);
      } else if (action === "toggle") {
        try {
          await window.DevNotesDB.update(id, { done: !note.done });
          setDevStatus(!note.done ? "완료됨으로 옮겼어요." : "진행 중으로 되돌렸어요.", "online");
        } catch (err) {
          console.error("Firestore toggle error:", err);
          setDevStatus("상태 변경에 실패했어요.", "error");
        }
      } else if (action === "edit") {
        $("#devNoteId").value = note.id;
        $("#devNoteTitle").value = note.title || "";
        $("#devNoteBody").value = note.body || "";
        $("#devNoteProject").value = note.project || "전체";
        setDevKind(note.kind || "prompt");
        $("#devNoteSubmit").textContent = "수정 저장";
        $("#devNoteCancelEdit").hidden = false;
        $("#devNoteBody").focus();
      } else if (action === "delete") {
        try {
          await window.DevNotesDB.remove(id);
          if ($("#devNoteId").value === id) resetDevForm();
          setDevStatus("DB에서 메모를 삭제했어요.", "online");
        } catch (err) {
          console.error("Firestore delete error:", err);
          setDevStatus("삭제에 실패했어요.", "error");
        }
      }
    });

    $("#devExportBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), notes: devNotes }, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "msrecord-dev-notes.json";
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setDevStatus("백업 JSON 파일을 저장했어요.");
    });

    $("#devImportBtn").addEventListener("click", () => {
      $("#devImportInput").click();
    });

    $("#devImportInput").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const inputEl = e.target;
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          if (!dbConnected || !window.DevNotesDB?.isConfigured()) {
            setDevStatus("먼저 DB 연결을 완료한 뒤 불러와 주세요.", "warn");
            return;
          }
          const parsed = JSON.parse(String(reader.result));
          const notes = Array.isArray(parsed) ? parsed : parsed.notes;
          if (!Array.isArray(notes)) throw new Error("invalid");
          const result = await window.DevNotesDB.importNotes(notes, devNotes);
          if (result && typeof result.added === "number") {
            const skipMsg = result.skipped > 0 ? ` (중복 ${result.skipped}건 제외)` : "";
            setDevStatus(`${result.added}건의 메모를 DB로 가져왔어요!${skipMsg}`, "online");
          } else {
            setDevStatus(`${notes.length}건의 메모를 DB로 가져왔어요!`, "online");
          }
        } catch (err) {
          console.error("Import error:", err);
          setDevStatus("JSON 불러오기 실패 — 파일 형식/DB 연결을 확인해 주세요.", "error");
        }
      };
      reader.onerror = () => {
        setDevStatus("파일을 읽지 못했어요. 다시 시도해 주세요.", "error");
      };
      reader.onloadend = () => {
        inputEl.value = "";
      };
      reader.readAsText(file);
    });
  }

  /* ---------- D-Day Board (Firestore + localStorage fallback) ---------- */
  const DDAY_KEY = "msrecord:dday-v1";
  const DDAY_COLORS = ["#b87c28", "#4d7c5c", "#c0624a", "#5c6da8", "#8d63a6", "#6b7280"];
  let ddayItems = [];
  let autoDdayItems = [];
  let ddayColor = DDAY_COLORS[0];
  let ddayCloudReady = false;
  let ddaySaveTimer = null;
  let lastFocusedBeforeDday = null;

  function loadDdayLocal() {
    try {
      const raw = localStorage.getItem(DDAY_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {}
    return [];
  }

  function saveDdayLocal() {
    try { localStorage.setItem(DDAY_KEY, JSON.stringify(ddayItems)); } catch {}
  }

  function refreshAutoDdays() {
    if (window.DdayAuto && typeof window.DdayAuto.loadAll === "function") {
      window.DdayAuto.loadAll().then((list) => {
        autoDdayItems = Array.isArray(list) ? list : [];
        renderDdayBoard();
      }).catch((err) => {
        console.warn("[dday-auto] loadAll failed:", err);
      });
    }
  }

  function setDdaySyncBadge(state, titleText) {
    const badge = $("#ddaySyncBadge");
    if (!badge) return;
    badge.className = "dday-sync-badge" + (state === "live" ? " is-live" : state === "local" ? " is-local" : "");
    badge.textContent = state === "live" ? "실시간" : state === "saving" ? "저장 중…" : "로컬";
    badge.title = titleText || "";
  }

  function saveDday() {
    saveDdayLocal();
    if (!window.DdayDB || !window.DdayDB.isConfigured()) {
      setDdaySyncBadge("local", "Firebase 미연결 — 이 기기 localStorage에만 저장됩니다");
      return;
    }
    if (ddayCloudReady) setDdaySyncBadge("saving", "Firestore 저장 중…");
    clearTimeout(ddaySaveTimer);
    ddaySaveTimer = setTimeout(() => {
      window.DdayDB.save(ddayItems.slice())
        .then(() => {
          ddayCloudReady = true;
          setDdaySyncBadge("live", "Firestore 실시간 동기화 중");
        })
        .catch((err) => {
          console.warn("[dday] Firestore save failed:", err);
          const msg = err && err.code === "permission-denied"
            ? "firestore.rules 게시 전 — 이 기기 localStorage에 안전하게 보관됩니다"
            : "오프라인/오류 — 이 기기 localStorage에 저장됩니다";
          setDdaySyncBadge("local", msg);
        });
    }, 180);
  }

  function todayMidnight() {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }

  function computeDdayMeta(item) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(item.date || ""));
    if (!m) return { diff: 999999, label: "날짜?", targetStr: "", cls: "" };
    const today = todayMidnight();
    let y = Number(m[1]);
    const mo = Number(m[2]) - 1;
    const da = Number(m[3]);
    let target = new Date(y, mo, da);

    if (item.repeatYearly) {
      const yNow = today.getFullYear();
      const clampDay = (yr) => Math.min(da, new Date(yr, mo + 1, 0).getDate());
      target = new Date(yNow, mo, clampDay(yNow));
      if (target < today) {
        target = new Date(yNow + 1, mo, clampDay(yNow + 1));
      }
      y = target.getFullYear();
    }

    const diff = Math.round((target - today) / 86400000);
    const targetStr = `${y}.${String(mo + 1).padStart(2, "0")}.${String(da).padStart(2, "0")}`;
    let label = diff === 0 ? "D-DAY" : diff > 0 ? `D-${diff}` : `D+${Math.abs(diff)}`;
    let cls = diff === 0 ? "is-today" : diff < 0 ? "is-past" : "";
    return { diff, label, targetStr, cls };
  }

  function renderDdayBoard() {
    const grid = $("#ddayGrid");
    if (!grid) return;

    const combined = getCombinedDdayItems();
    const autoBadge = $("#ddayAutoBadge");
    if (autoBadge) {
      const shownAutoCount = combined.length - ddayItems.length;
      autoBadge.textContent = `자동 ${shownAutoCount}`;
      autoBadge.hidden = shownAutoCount <= 0;
    }

    if (!combined.length) {
      grid.innerHTML = `
        <div class="dday-empty">
          <span>등록된 D-Day가 아직 없어요. 마라톤 대회·기념일·출산 예정일·차량 검사일을 추가해 보세요!</span>
          <button id="ddayEmptyAddBtn" class="dev-btn small primary" type="button">첫 D-Day 만들기</button>
        </div>
      `;
      const btn = $("#ddayEmptyAddBtn");
      if (btn) btn.addEventListener("click", () => openDdayModal(null));
      updateTodayGlance();
      return;
    }

    const enriched = combined
      .map((item) => ({ item, meta: computeDdayMeta(item) }))
      .sort((a, b) => {
        const aFuture = a.meta.diff >= 0;
        const bFuture = b.meta.diff >= 0;
        if (aFuture !== bFuture) return aFuture ? -1 : 1;
        if (aFuture) return a.meta.diff - b.meta.diff;
        return b.meta.diff - a.meta.diff; // most recent past first
      });

    grid.innerHTML = enriched.map(({ item, meta }) => `
      <button type="button" class="dday-card ${meta.cls}" ${item.auto ? `data-dday-auto="${esc(item.id)}"` : `data-dday-id="${esc(item.id)}"`} style="--dday-color:${esc(item.color || DDAY_COLORS[0])}" title="${item.auto ? `자동 연동 (${esc(item.source || "")}) · 클릭해 원본 열기` : "클릭해 수정/삭제"}">
        <div class="dday-card-top">
          <span class="dday-emoji" aria-hidden="true">${esc(item.emoji || "📅")}</span>
          <span class="dday-count">${esc(meta.label)}</span>
        </div>
        <h3 class="dday-card-title">${esc(item.title)}</h3>
        <span class="dday-card-date">
          ${esc(meta.targetStr)}
          ${item.repeatYearly ? `<span class="dday-repeat-chip">매년</span>` : ""}
          ${item.auto ? `<span class="dday-auto-chip">자동·${esc(item.source || "")}</span>` : ""}
        </span>
      </button>
    `).join("");
    updateTodayGlance();
  }

  function renderDdayColorPicker() {
    const wrap = $("#ddayColors");
    if (!wrap) return;
    wrap.innerHTML = DDAY_COLORS.map((c) => `
      <button type="button" class="dday-color-dot ${c === ddayColor ? "is-on" : ""}" data-dday-color="${c}" style="background:${c}" aria-label="색상 ${c}"></button>
    `).join("");
  }

  function openDdayModal(item) {
    const modal = $("#ddayModal");
    if (!modal) return;
    lastFocusedBeforeDday = document.activeElement;
    if (item) {
      $("#ddayModalTitle").textContent = "D-Day 수정";
      $("#ddayEditId").value = item.id;
      $("#ddayTitle").value = item.title || "";
      $("#ddayDate").value = item.date || "";
      $("#ddayEmoji").value = item.emoji || "📅";
      $("#ddayRepeat").checked = Boolean(item.repeatYearly);
      ddayColor = DDAY_COLORS.includes(item.color) ? item.color : DDAY_COLORS[0];
      $("#ddayDeleteBtn").hidden = false;
      $("#ddaySubmitBtn").textContent = "수정 저장";
    } else {
      $("#ddayModalTitle").textContent = "D-Day 추가";
      $("#ddayEditId").value = "";
      $("#ddayTitle").value = "";
      const d = new Date();
      $("#ddayDate").value = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      $("#ddayEmoji").value = "📅";
      $("#ddayRepeat").checked = false;
      ddayColor = DDAY_COLORS[0];
      $("#ddayDeleteBtn").hidden = true;
      $("#ddaySubmitBtn").textContent = "저장";
    }
    renderDdayColorPicker();
    modal.hidden = false;
    document.body.classList.add("dev-memo-open");
    $("#ddayTitle").focus();
  }

  function closeDdayModal() {
    const modal = $("#ddayModal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if ($("#devMemoModal").hidden) {
      document.body.classList.remove("dev-memo-open");
    }
    if (lastFocusedBeforeDday && typeof lastFocusedBeforeDday.focus === "function") {
      lastFocusedBeforeDday.focus();
      lastFocusedBeforeDday = null;
    }
  }

  function initDdayBoard() {
    if (!$("#ddayGrid")) return;
    ddayItems = loadDdayLocal();
    renderDdayBoard();

    $("#ddayAddBtn").addEventListener("click", () => openDdayModal(null));
    $("#ddayModalClose").addEventListener("click", closeDdayModal);
    $("#ddayCancelBtn").addEventListener("click", closeDdayModal);
    $("#ddayModal").addEventListener("click", (e) => {
      if (e.target.id === "ddayModal") closeDdayModal();
    });
    $("#ddayColors").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-dday-color]");
      if (!btn) return;
      ddayColor = btn.dataset.ddayColor;
      renderDdayColorPicker();
    });
    $("#ddayGrid").addEventListener("click", (e) => {
      const autoCard = e.target.closest("[data-dday-auto]");
      if (autoCard) {
        const found = autoDdayItems.find((x) => x.id === autoCard.dataset.ddayAuto);
        if (!found || !found.openTarget) return;
        const t = found.openTarget;
        if (t.kind === "room") {
          const obj = (Array.isArray(window.ROOM_OBJECTS) ? window.ROOM_OBJECTS : []).find((o) => o && o.id === t.id);
          if (obj) openTheater(obj);
        } else if (t.kind === "subpage" && t.url) {
          openTheater({ title: t.title || found.title, url: t.url, color: t.color || found.color });
        }
        return;
      }
      const card = e.target.closest("[data-dday-id]");
      if (!card) return;
      const item = ddayItems.find((x) => x.id === card.dataset.ddayId);
      if (item) openDdayModal(item);
    });
    $("#ddayDeleteBtn").addEventListener("click", () => {
      const id = $("#ddayEditId").value;
      if (!id) return;
      const idx = ddayItems.findIndex((x) => x.id === id);
      if (idx === -1) return;
      const removed = ddayItems[idx];
      ddayItems = ddayItems.filter((x) => x.id !== id);
      saveDday();
      renderDdayBoard();
      closeDdayModal();
      const badge = $("#ddaySyncBadge");
      const prevTitle = badge ? badge.title : "";
      if (badge) {
        const undoBtn = document.createElement("button");
        undoBtn.type = "button";
        undoBtn.className = "dev-btn small";
        undoBtn.textContent = "삭제 되돌리기";
        undoBtn.id = "ddayUndoTmp";
        const old = $("#ddayUndoTmp");
        if (old) old.remove();
        badge.parentNode.appendChild(undoBtn);
        const timer = setTimeout(() => undoBtn.remove(), 6000);
        undoBtn.addEventListener("click", () => {
          clearTimeout(timer);
          undoBtn.remove();
          if (!ddayItems.some((x) => x.id === removed.id)) {
            ddayItems.splice(Math.min(idx, ddayItems.length), 0, removed);
            saveDday();
            renderDdayBoard();
          }
        });
      }
    });
    $("#ddayForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const title = $("#ddayTitle").value.trim().slice(0, 80);
      const date = $("#ddayDate").value;
      if (!title || !date) return;
      const editId = $("#ddayEditId").value;
      if (!editId && ddayItems.length >= 100) {
        alert("D-Day는 최대 100개까지 등록할 수 있어요. 지난 항목을 정리해 주세요.");
        return;
      }
      const emoji = $("#ddayEmoji").value || "📅";
      const repeatYearly = $("#ddayRepeat").checked;

      if (editId) {
        const target = ddayItems.find((x) => x.id === editId);
        if (target) {
          target.title = title;
          target.date = date;
          target.emoji = emoji;
          target.color = ddayColor;
          target.repeatYearly = repeatYearly;
        }
      } else {
        ddayItems.push({
          id: `d-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          title,
          date,
          emoji,
          color: ddayColor,
          repeatYearly,
          createdAt: Date.now()
        });
      }
      saveDday();
      renderDdayBoard();
      closeDdayModal();
    });

    if (window.DdayDB && window.DdayDB.isConfigured()) {
      window.DdayDB.subscribe(
        (snap) => {
          if (snap.hasPendingWrites) return;
          if (!snap.fromCache) {
            ddayCloudReady = true;
            setDdaySyncBadge("live", "Firestore 실시간 동기화 중");
          }
          if (!snap.exists) {
            if (!snap.fromCache && ddayItems.length > 0) {
              saveDday();
            }
            return;
          }
          if (JSON.stringify(snap.items) !== JSON.stringify(ddayItems)) {
            ddayItems = snap.items;
            saveDdayLocal();
            renderDdayBoard();
          }
        },
        (err) => {
          console.warn("[dday] Firestore subscribe failed:", err);
          const msg = err && err.code === "permission-denied"
            ? "firestore.rules 게시 전 — 이 기기 localStorage에 저장됩니다"
            : "오프라인 — 이 기기 localStorage에 저장됩니다";
          setDdaySyncBadge("local", msg);
        }
      );
    } else {
      setDdaySyncBadge("local", "이 기기 localStorage에 저장됩니다");
    }

    if (window.DdayAuto && typeof window.DdayAuto.loadAll === "function") {
      window.DdayAuto.loadAll().then((list) => {
        autoDdayItems = Array.isArray(list) ? list : [];
        renderDdayBoard();
      }).catch((err) => {
        console.warn("[dday-auto] loadAll failed:", err);
      });
    }
  }

  renderDate();
  initTheme();
  initRoomSwitcher();
  initDdayBoard();
  initTodayGlance();
  initTheater();
  initDevMemo();
})();
