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
  }

  function renderRoom() {
    const objects = Array.isArray(window.ROOM_OBJECTS) ? window.ROOM_OBJECTS : [];
    const hotspotsEl = $("#roomHotspots");
    const gridEl = $("#objectsGrid");
    hotspotsEl.innerHTML = "";
    gridEl.innerHTML = "";

    objects.forEach((obj) => {
      if (!obj || !obj.url) return;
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
      }
    });
  }

  /* ---------- Developer Memo & Prompt Scratchpad (Cloud Firestore) ---------- */
  const KIND_LABELS = { prompt: "프롬프트", idea: "아이디어", fix: "수정" };
  let devNotes = [];
  let devKind = "prompt";
  let devFilter = "active";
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
    const filtered = devNotes.filter((n) => {
      if (devFilter === "active") return !n.done;
      if (devFilter === "done") return Boolean(n.done);
      return !n.done && n.kind === devFilter;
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

  renderDate();
  initTheme();
  renderRoom();
  initTheater();
  initDevMemo();
})();
