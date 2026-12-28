(() => {
  const THEME_STORAGE_KEY = "msrecord:theme";
  const $ = (sel) => document.querySelector(sel);
  let lastFocusedBeforeTheater = null;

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
      openLabel.textContent = "열기 ▸";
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
    const titleEl = $("#theaterTitle");
    const dotEl = $("#theaterDot");
    const newTabEl = $("#theaterNewTab");

    lastFocusedBeforeTheater = document.activeElement;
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
      if (e.key === "Escape" && !$("#theaterModal").hidden) closeTheater();
    });
  }

  renderDate();
  initTheme();
  renderRoom();
  initTheater();
})();
