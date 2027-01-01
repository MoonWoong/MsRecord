/**
 * M's Record — 구독 · 고정지출 보드 Cloud Firestore 동기화 모듈
 *
 * - 프로젝트: elated-pattern-rmn89 / DB: ai-studio-77005e2c-8f9d-407a-868e-4f72a987475c
 * - 컬렉션/문서: msrecord_subs/board
 *     { items: SubItem[], updatedAt: Timestamp }
 * - 규칙 게시 전이나 오프라인 시 localStorage(msrecord:subs-v1)로 자동 fallback 됩니다.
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

  const COLLECTION = "msrecord_subs";
  const DOC_ID = "board";
  const VALID_CATS = ["OTT", "AI·개발", "통신·클라우드", "음식·배달", "보험", "대출·이자", "기타"];
  const MAX_ITEMS = 200;

  let ctx = null;
  let saveQueue = Promise.resolve();

  function validDate(v) {
    return typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : "";
  }

  function sanitizeItem(raw) {
    if (!raw || typeof raw !== "object") return null;
    const name = String(raw.name ?? "").trim().slice(0, 80);
    if (!name) return null;
    const id = String(raw.id ?? "").trim().slice(0, 128) || `s-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const category = VALID_CATS.includes(raw.category) ? raw.category : "기타";
    const amountNum = Number(raw.amount);
    const amount = Number.isFinite(amountNum) ? Math.max(0, Math.min(1000000000, Math.round(amountNum))) : 0;
    const cycle = raw.cycle === "yearly" ? "yearly" : "monthly";
    const dayNum = Math.round(Number(raw.billingDay) || 1);
    const billingDay = Math.max(1, Math.min(31, dayNum));
    const moNum = Math.round(Number(raw.billingMonth) || 1);
    const billingMonth = Math.max(1, Math.min(12, moNum));
    return {
      id,
      name,
      category,
      amount,
      cycle,
      billingDay,
      billingMonth,
      reviewDate: validDate(raw.reviewDate),
      active: raw.active !== false,
      memo: String(raw.memo ?? "").trim().slice(0, 400),
      createdAt: Number.isFinite(Number(raw.createdAt)) ? Number(raw.createdAt) : Date.now()
    };
  }

  function sanitizeItems(list) {
    if (!Array.isArray(list)) return [];
    const seen = new Set();
    const out = [];
    for (const raw of list) {
      const it = sanitizeItem(raw);
      if (!it || seen.has(it.id)) continue;
      seen.add(it.id);
      out.push(it);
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
    ctx = { fs, db, ref: fs.doc(db, COLLECTION, DOC_ID) };
    return ctx;
  }

  window.SubsDB = {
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
          (err) => { if (onError) onError(err); }
        );
        window.addEventListener("beforeunload", () => { try { unsub(); } catch {} });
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
