/**
 * M's Record — D-Day 보드 자동 연동 수집기 (읽기 전용 파생 카드)
 *
 * 아래 4개 원본에서 자동으로 D-Day 항목을 계산해 메인 보드에 합쳐 보여줍니다.
 *   1) PaceMaster (ai-studio-pacemaster-...) races — 참가 예정 마라톤 대회
 *   2) 첫째 육아노트 (msrecord_kids_first/board) — 검진/어린이집 등 미완료 일정
 *   3) 둘째 육아노트 (msrecord_kids_second/board) — 출산 예정일 & 기한 있는 체크 항목
 *   4) 개러지 세붕이 (msrecord_garage/car) — 자동차 보험 갱신(등록일 매년 반복), 정기검사·정비 예정/예약일
 *
 * - 원본을 수정하거나 dday 보드 문서에 복제 저장하지 않습니다(항상 최신 상태 반영).
 * - 오프라인/오류 시 각 항목별 localStorage 캐시로 안전하게 fallback 됩니다.
 */
(function () {
  "use strict";

  const PROJECT_ID = "elated-pattern-rmn89";
  const SHARED_DB = "ai-studio-77005e2c-8f9d-407a-868e-4f72a987475c";
  const PACE_DB = "ai-studio-pacemaster-827c9d41-d8d7-406e-8b0a-b27051b6e44b";
  const API_KEY = (window.MSRECORD_FIREBASE_CONFIG && window.MSRECORD_FIREBASE_CONFIG.apiKey)
    || "AIzaSyA7SqoBI6XmzFpO_SvC2ItDHWIkedxn0Kg";

  const BASE = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases`;
  const CAT_ICONS = { "병원": "🏥", "어린이집": "🎒", "성장": "📏", "준비물": "🧸", "기타": "📝" };

  function isValidDate(v) {
    return typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v);
  }

  function todayIso() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function addMonthsIso(dateStr, months) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr || "");
    if (!m || !months) return "";
    const y = Number(m[1]);
    const mo = Number(m[2]) - 1 + Number(months);
    const da = Number(m[3]);
    const ty = y + Math.floor(mo / 12);
    const tmo = ((mo % 12) + 12) % 12;
    const maxDay = new Date(ty, tmo + 1, 0).getDate();
    return `${ty}-${String(tmo + 1).padStart(2, "0")}-${String(Math.min(da, maxDay)).padStart(2, "0")}`;
  }

  function daysUntil(dateStr) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr || "");
    if (!m) return 99999;
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const target = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    return Math.round((target - today) / 86400000);
  }

  function fromFsValue(v) {
    if (!v || typeof v !== "object") return null;
    if ("stringValue" in v) return v.stringValue;
    if ("integerValue" in v) return Number(v.integerValue);
    if ("doubleValue" in v) return Number(v.doubleValue);
    if ("booleanValue" in v) return Boolean(v.booleanValue);
    if ("nullValue" in v) return null;
    if ("arrayValue" in v) {
      return ((v.arrayValue && v.arrayValue.values) || []).map(fromFsValue);
    }
    if ("mapValue" in v) {
      const out = {};
      const fields = (v.mapValue && v.mapValue.fields) || {};
      for (const [k, val] of Object.entries(fields)) {
        out[k] = fromFsValue(val);
      }
      return out;
    }
    return null;
  }

  function parseFsDoc(docJson) {
    if (!docJson || !docJson.fields) return null;
    const out = {};
    for (const [k, v] of Object.entries(docJson.fields)) {
      out[k] = fromFsValue(v);
    }
    return out;
  }

  async function fetchDoc(dbId, docPath) {
    const res = await fetch(`${BASE}/${dbId}/documents/${docPath}?key=${API_KEY}`, { cache: "no-store" });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return parseFsDoc(await res.json());
  }

  async function fetchCollection(dbId, colName) {
    // Use structuredQuery runQuery because REST collection GET can return 403 even when list is allowed
    const res = await fetch(`${BASE}/${dbId}/documents:runQuery?key=${API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ structuredQuery: { from: [{ collectionId: colName }] } }),
      cache: "no-store"
    });
    if (res.status === 404) return [];
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const rows = await res.json();
    if (!Array.isArray(rows)) return [];
    return rows.map((row) => row && row.document ? parseFsDoc(row.document) : null).filter(Boolean);
  }

  function readLocalJson(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || "null");
    } catch {
      return null;
    }
  }

  async function loadPaceMasterRaces() {
    const out = [];
    try {
      const races = await fetchCollection(PACE_DB, "races");
      for (const r of races) {
        if (!r || !r.name || !isValidDate(r.date)) continue;
        if (r.status && r.status !== "scheduled") continue;
        const shortCourse = r.course ? String(r.course).replace(/\s*\([^)]*\)/g, "").trim() : "";
        const suffix = shortCourse ? ` (${shortCourse})` : "";
        out.push({
          id: `auto-race-${r.id || r.date}`,
          title: `${r.name}${suffix}`,
          date: r.date,
          emoji: r.isTarget ? "🎯" : "🏃",
          color: "#c0624a",
          repeatYearly: false,
          auto: true,
          source: "PaceMaster",
          openTarget: { kind: "room", id: "running" }
        });
      }
    } catch (err) {
      console.warn("[dday-auto] PaceMaster races load skipped:", err);
    }
    return out;
  }

  async function loadKidsFirst() {
    const out = [];
    let items = [];
    try {
      const doc = await fetchDoc(SHARED_DB, "msrecord_kids_first/board");
      items = doc && Array.isArray(doc.items) ? doc.items : [];
    } catch {
      const local = readLocalJson("msrecord:kids-first-v1");
      if (Array.isArray(local)) items = local;
    }
    for (const it of items) {
      if (!it || it.done || !it.title || !isValidDate(it.date)) continue;
      out.push({
        id: `auto-kf-${it.id}`,
        title: it.title,
        date: it.date,
        emoji: CAT_ICONS[it.cat] || "📝",
        color: "#5e8a6e",
        repeatYearly: false,
        auto: true,
        source: "첫째 노트",
        openTarget: { kind: "subpage", url: "kids-first.html", title: "첫째 육아노트 (일정관리)", color: "#5e8a6e" }
      });
    }
    return out;
  }

  async function loadKidsSecond() {
    const out = [];
    let data = null;
    try {
      data = await fetchDoc(SHARED_DB, "msrecord_kids_second/board");
    } catch {
      data = readLocalJson("msrecord:kids-second-v1");
    }
    if (!data || typeof data !== "object") return out;

    if (isValidDate(data.dueDate)) {
      out.push({
        id: "auto-ks-due",
        title: "둘째 출산 예정일",
        date: data.dueDate,
        emoji: "👶",
        color: "#c47a67",
        repeatYearly: false,
        auto: true,
        source: "둘째 노트",
        openTarget: { kind: "subpage", url: "kids-second.html", title: "둘째 육아노트 (출산 준비)", color: "#c47a67" }
      });
    }
    const items = Array.isArray(data.items) ? data.items : [];
    for (const it of items) {
      if (!it || it.done || !it.title || !isValidDate(it.due)) continue;
      out.push({
        id: `auto-ks-${it.id}`,
        title: it.title,
        date: it.due,
        emoji: "🍼",
        color: "#c47a67",
        repeatYearly: false,
        auto: true,
        source: "둘째 노트",
        openTarget: { kind: "subpage", url: "kids-second.html", title: "둘째 육아노트 (출산 준비)", color: "#c47a67" }
      });
    }
    return out;
  }

  async function loadGarageCar() {
    const out = [];
    let data = null;
    try {
      data = await fetchDoc(SHARED_DB, "msrecord_garage/car");
    } catch {
      data = readLocalJson("msrecord:garage-car-v1");
    }
    if (!data || typeof data !== "object") return out;

    const openTarget = { kind: "subpage", url: "garage-car.html", title: "차량관리 (세붕이)", color: "#4e6b82" };
    const profile = (data.profile && typeof data.profile === "object") ? data.profile : {};
    const nick = String(profile.nickname || "세붕이").trim() || "세붕이";

    // 1. 자동차 보험 갱신 (실제 만기일 우선, 없으면 등록일 기준 명시)
    if (isValidDate(profile.insuranceEndDate)) {
      out.push({
        id: "auto-car-insurance",
        title: `${nick} 자동차 보험 갱신`,
        date: profile.insuranceEndDate,
        emoji: "🛡️",
        color: "#4e6b82",
        repeatYearly: false,
        auto: true,
        source: "개러지",
        openTarget
      });
    } else if (isValidDate(profile.regDate)) {
      out.push({
        id: "auto-car-insurance",
        title: `${nick} 자동차 보험 갱신 (등록일 기준)`,
        date: profile.regDate,
        emoji: "🛡️",
        color: "#4e6b82",
        repeatYearly: true,
        auto: true,
        source: "개러지",
        openTarget
      });
    }

    // 2. 자동차 정기검사 & 월 주기 정비 예정일
    const services = Array.isArray(data.services) ? data.services : [];
    for (const s of services) {
      if (!s || !s.name || !s.intervalMonths || !isValidDate(s.lastDate)) continue;
      const nextDate = addMonthsIso(s.lastDate, s.intervalMonths);
      if (!nextDate) continue;
      const diff = daysUntil(nextDate);
      const isInspection = s.id === "inspection" || /검사/.test(s.name);
      // 정기검사는 항상 노출, 일반 소모품은 기한 초과이거나 365일 이내 도래 시 노출
      if (!isInspection && diff > 365) continue;
      out.push({
        id: `auto-car-svc-${s.id || s.name}`,
        title: isInspection ? `${nick} 자동차 정기검사` : `${nick} ${s.name}`,
        date: nextDate,
        emoji: isInspection ? "🚗" : "🔧",
        color: "#4e6b82",
        repeatYearly: false,
        auto: true,
        source: "개러지",
        openTarget
      });
    }

    // 3. 미래 날짜 정비/검사 예약 로그 (오늘 완료한 기록은 제외)
    const today = todayIso();
    const logs = Array.isArray(data.logs) ? data.logs : [];
    for (const l of logs) {
      if (!l || !l.title || !isValidDate(l.date) || l.date <= today) continue;
      out.push({
        id: `auto-car-log-${l.id || l.date}`,
        title: `[예약] ${l.title}`,
        date: l.date,
        emoji: "🗓️",
        color: "#4e6b82",
        repeatYearly: false,
        auto: true,
        source: "개러지",
        openTarget
      });
    }

    return out;
  }

  async function loadSubscriptionsReview() {
    const out = [];
    let items = [];
    try {
      const doc = await fetchDoc(SHARED_DB, "msrecord_subs/board");
      items = doc && Array.isArray(doc.items) ? doc.items : [];
    } catch {
      const local = readLocalJson("msrecord:subs-v1");
      if (Array.isArray(local)) items = local;
    }
    for (const it of items) {
      if (!it || it.active === false || !it.name || !isValidDate(it.reviewDate)) continue;
      out.push({
        id: `auto-sub-rev-${it.id}`,
        title: `[해지 검토] ${it.name}`,
        date: it.reviewDate,
        emoji: "💳",
        color: "#7a5ea8",
        repeatYearly: false,
        auto: true,
        source: "구독",
        openTarget: { kind: "subpage", url: "subscriptions.html", title: "구독 · 고정지출 보드", color: "#7a5ea8" }
      });
    }
    return out;
  }

  window.DdayAuto = {
    async loadAll() {
      const results = await Promise.allSettled([
        loadPaceMasterRaces(),
        loadKidsFirst(),
        loadKidsSecond(),
        loadGarageCar(),
        loadSubscriptionsReview()
      ]);
      const items = [];
      for (const r of results) {
        if (r.status === "fulfilled" && Array.isArray(r.value)) {
          items.push(...r.value);
        }
      }
      return items;
    }
  };
})();
