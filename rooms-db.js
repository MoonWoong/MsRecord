/**
 * M's Record — 아이방(첫째/둘째 육아노트) & 개러지(세붕이) 공용 Cloud Firestore 동기화 모듈
 *
 * - 프로젝트: elated-pattern-rmn89 / DB: ai-studio-77005e2c-8f9d-407a-868e-4f72a987475c
 * - 컬렉션/문서:
 *     1) msrecord_kids_first/board   { items: [], updatedAt }
 *     2) msrecord_kids_second/board  { dueDate: "YYYY-MM-DD", items: [], updatedAt }
 *     3) msrecord_garage/car         { profile: {}, odometerKm, services: [], logs: [], recallMemo, updatedAt }
 * - 보안 규칙 게시 전이나 오프라인 시 각 페이지의 localStorage 캐시로 자동 fallback 됩니다.
 */
(function () {
  "use strict";

  const FIREBASE_VERSION = "11.4.0";
  const FALLBACK_CONFIG = {
    apiKey: "AIzaSyA7SqoBI6XmzFpO_SvC2ItDHWIkedxn0Kg",
    authDomain: "elated-pattern-rmn89.firebaseapp.com",
    projectId: "elated-pattern-rmn89",
    storageBucket: "elated-pattern-rmn89.firebasestorage.app",
    messagingSenderId: "428095091634",
    appId: "1:428095091634:web:4d12ec01e8098747236aab",
    databaseId: "ai-studio-77005e2c-8f9d-407a-868e-4f72a987475c"
  };
  const CONFIG = (window.MSRECORD_FIREBASE_CONFIG && window.MSRECORD_FIREBASE_CONFIG.projectId)
    ? window.MSRECORD_FIREBASE_CONFIG
    : FALLBACK_CONFIG;

  let ctx = null;
  const queues = new Map();

  async function ensureReady() {
    if (ctx) return ctx;
    const [{ initializeApp, getApps, getApp }, fs] = await Promise.all([
      import(`https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}/firebase-app.js`),
      import(`https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}/firebase-firestore.js`)
    ]);
    const app = getApps().length
      ? getApp()
      : initializeApp({
          apiKey: CONFIG.apiKey,
          authDomain: CONFIG.authDomain,
          projectId: CONFIG.projectId,
          storageBucket: CONFIG.storageBucket,
          messagingSenderId: CONFIG.messagingSenderId,
          appId: CONFIG.appId
        });
    const db = fs.getFirestore(app, CONFIG.databaseId);
    ctx = { fs, db };
    return ctx;
  }

  function makeChannel(collectionName, docId, sanitizeFn) {
    const key = `${collectionName}/${docId}`;
    return {
      isConfigured() {
        return Boolean(CONFIG.apiKey && CONFIG.projectId && CONFIG.databaseId);
      },
      async subscribe(onChange, onError) {
        try {
          const { fs, db } = await ensureReady();
          const ref = fs.doc(db, collectionName, docId);
          const unsub = fs.onSnapshot(
            ref,
            (snap) => {
              const raw = snap.exists() ? snap.data() : null;
              onChange({
                exists: snap.exists(),
                data: raw ? sanitizeFn(raw) : null,
                fromCache: Boolean(snap.metadata && snap.metadata.fromCache),
                hasPendingWrites: Boolean(snap.metadata && snap.metadata.hasPendingWrites)
              });
            },
            (err) => {
              if (onError) onError(err);
            }
          );
          window.addEventListener("beforeunload", () => {
            try { unsub(); } catch {}
          });
          return unsub;
        } catch (err) {
          if (onError) onError(err);
          return null;
        }
      },
      save(payload) {
        const clean = sanitizeFn(payload);
        const prev = queues.get(key) || Promise.resolve();
        const next = prev.catch(() => {}).then(async () => {
          const { fs, db } = await ensureReady();
          await fs.setDoc(fs.doc(db, collectionName, docId), {
            ...clean,
            updatedAt: fs.serverTimestamp()
          });
          return clean;
        });
        queues.set(key, next);
        return next;
      }
    };
  }

  function validDateStr(v) {
    return typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : "";
  }

  function sanitizeKidsFirst(raw) {
    const list = Array.isArray(raw && raw.items) ? raw.items : [];
    const seen = new Set();
    const items = [];
    for (const it of list) {
      if (!it || typeof it !== "object") continue;
      const title = String(it.title ?? "").trim().slice(0, 120);
      if (!title) continue;
      const id = String(it.id ?? "").trim().slice(0, 128) || `kf-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      if (seen.has(id)) continue;
      seen.add(id);
      const cat = ["병원", "어린이집", "성장", "준비물", "기타"].includes(it.cat) ? it.cat : "기타";
      items.push({
        id,
        title,
        date: validDateStr(it.date),
        cat,
        memo: String(it.memo ?? "").trim().slice(0, 1000),
        done: Boolean(it.done),
        createdAt: Number.isFinite(Number(it.createdAt)) ? Number(it.createdAt) : Date.now()
      });
      if (items.length >= 500) break;
    }
    return { items };
  }

  function sanitizeKidsSecond(raw) {
    const list = Array.isArray(raw && raw.items) ? raw.items : [];
    const seen = new Set();
    const items = [];
    const validStages = ["pre", "bag", "newborn", "admin"];
    for (const it of list) {
      if (!it || typeof it !== "object") continue;
      const title = String(it.title ?? "").trim().slice(0, 140);
      if (!title) continue;
      const id = String(it.id ?? "").trim().slice(0, 128) || `ks-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      if (seen.has(id)) continue;
      seen.add(id);
      items.push({
        id,
        stage: validStages.includes(it.stage) ? it.stage : "pre",
        title,
        due: validDateStr(it.due),
        memo: String(it.memo ?? "").trim().slice(0, 1000),
        done: Boolean(it.done),
        createdAt: Number.isFinite(Number(it.createdAt)) ? Number(it.createdAt) : Date.now()
      });
      if (items.length >= 500) break;
    }
    return {
      dueDate: validDateStr(raw && raw.dueDate),
      items
    };
  }

  function sanitizeGarageCar(raw) {
    const srcProfile = (raw && typeof raw.profile === "object" && !Array.isArray(raw.profile)) ? raw.profile : {};
    const profile = {
      nickname: String(srcProfile.nickname ?? "세붕이").trim().slice(0, 40) || "세붕이",
      model: String(srcProfile.model ?? "현대 아반떼 CN7 가솔린").trim().slice(0, 80) || "현대 아반떼 CN7 가솔린",
      plate: String(srcProfile.plate ?? "").trim().slice(0, 30),
      regDate: validDateStr(srcProfile.regDate),
      insuranceEndDate: validDateStr(srcProfile.insuranceEndDate)
    };
    const odo = Number(raw && raw.odometerKm);
    const odometerKm = Number.isFinite(odo) ? Math.max(0, Math.min(2000000, Math.round(odo))) : 0;

    const svcRaw = Array.isArray(raw && raw.services) ? raw.services : [];
    const services = [];
    for (const s of svcRaw) {
      if (!s || typeof s !== "object") continue;
      const name = String(s.name ?? "").trim().slice(0, 60);
      if (!name) continue;
      const id = String(s.id ?? "").trim().slice(0, 80) || `sv-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
      const intervalKm = Math.max(0, Math.min(500000, Math.round(Number(s.intervalKm) || 0)));
      const intervalMonths = Math.max(0, Math.min(240, Math.round(Number(s.intervalMonths) || 0)));
      const lastKm = Math.max(0, Math.min(2000000, Math.round(Number(s.lastKm) || 0)));
      services.push({
        id,
        name,
        intervalKm,
        intervalMonths,
        lastKm,
        lastDate: validDateStr(s.lastDate)
      });
      if (services.length >= 50) break;
    }

    const logRaw = Array.isArray(raw && raw.logs) ? raw.logs : [];
    const logs = [];
    const validTypes = ["정비", "주유", "수리", "검사", "기타"];
    for (const l of logRaw) {
      if (!l || typeof l !== "object") continue;
      const title = String(l.title ?? "").trim().slice(0, 120);
      if (!title) continue;
      const id = String(l.id ?? "").trim().slice(0, 128) || `lg-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
      logs.push({
        id,
        date: validDateStr(l.date),
        type: validTypes.includes(l.type) ? l.type : "정비",
        title,
        km: Math.max(0, Math.min(2000000, Math.round(Number(l.km) || 0))),
        cost: Math.max(0, Math.min(100000000, Math.round(Number(l.cost) || 0))),
        memo: String(l.memo ?? "").trim().slice(0, 1000),
        createdAt: Number.isFinite(Number(l.createdAt)) ? Number(l.createdAt) : Date.now()
      });
      if (logs.length >= 500) break;
    }

    return {
      profile,
      odometerKm,
      services,
      logs,
      recallMemo: String(raw && raw.recallMemo || "").slice(0, 5000)
    };
  }

  window.RoomsDB = {
    kidsFirst: makeChannel("msrecord_kids_first", "board", sanitizeKidsFirst),
    kidsSecond: makeChannel("msrecord_kids_second", "board", sanitizeKidsSecond),
    garageCar: makeChannel("msrecord_garage", "car", sanitizeGarageCar)
  };
})();
