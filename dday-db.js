/**
 * M's Record — D-Day 보드 Cloud Firestore 실시간 동기화 모듈
 *
 * - 프로젝트: elated-pattern-rmn89 (M's Record · VocalMaster 공용 DB)
 * - 컬렉션/문서: msrecord_dday/board
 *     { items: DdayItem[], updatedAt: Timestamp }
 *   DdayItem = { id, title, date, repeatYearly, color, emoji, createdAt }
 * - 보안 규칙: firestore.rules (msrecord_dday 문서 ID 'board'만 허용, 게시 필요)
 * - 규칙 게시 전이나 오프라인 시 localStorage(msrecord:dday-v1)로 자동 fallback 됩니다.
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

  const COLLECTION = "msrecord_dday";
  const BOARD_DOC = "board";
  const MAX_ITEMS = 100;
  const MAX_TITLE_LEN = 80;

  let ctx = null;
  let saveQueue = Promise.resolve();

  function sanitizeItem(raw) {
    if (!raw || typeof raw !== "object") return null;
    const title = String(raw.title ?? "").trim().slice(0, MAX_TITLE_LEN);
    if (!title) return null;
    const date = typeof raw.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw.date) ? raw.date : "";
    if (!date) return null;
    const id = String(raw.id ?? "").trim().slice(0, 128) || `d-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const repeatYearly = Boolean(raw.repeatYearly);
    const color = typeof raw.color === "string" && /^#[0-9a-fA-F]{6}$/.test(raw.color) ? raw.color : "#b87c28";
    const emoji = typeof raw.emoji === "string" ? raw.emoji.trim().slice(0, 8) : "📅";
    const createdNum = Number(raw.createdAt);
    const createdAt = Number.isFinite(createdNum) ? createdNum : Date.now();
    return { id, title, date, repeatYearly, color, emoji: emoji || "📅", createdAt };
  }

  function sanitizeItems(list) {
    if (!Array.isArray(list)) return [];
    const seen = new Set();
    const out = [];
    for (const raw of list) {
      const item = sanitizeItem(raw);
      if (!item || seen.has(item.id)) continue;
      seen.add(item.id);
      out.push(item);
      if (out.length >= MAX_ITEMS) break;
    }
    return out;
  }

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
    ctx = { fs, db, ref: fs.doc(db, COLLECTION, BOARD_DOC) };
    return ctx;
  }

  window.DdayDB = {
    isConfigured() {
      return Boolean(CONFIG.apiKey && CONFIG.projectId && CONFIG.databaseId);
    },

    async subscribe(onChange, onError) {
      try {
        const { fs, ref } = await ensureReady();
        const unsub = fs.onSnapshot(
          ref,
          (snap) => {
            const data = snap.exists() ? snap.data() : null;
            onChange({
              exists: snap.exists(),
              items: sanitizeItems(data && data.items),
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

    save(items) {
      const clean = sanitizeItems(items);
      saveQueue = saveQueue.catch(() => {}).then(async () => {
        const { fs, ref } = await ensureReady();
        await fs.setDoc(ref, { items: clean, updatedAt: fs.serverTimestamp() });
        return clean.length;
      });
      return saveQueue;
    }
  };
})();
