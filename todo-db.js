/**
 * M's Record — 할 일 스티커 보드(todo.html) Cloud Firestore 실시간 동기화 모듈
 *
 * - 프로젝트: elated-pattern-rmn89 (M's Record · VocalMaster · CourseMaster 공용 GCP 프로젝트)
 * - 데이터베이스: ai-studio-77005e2c-8f9d-407a-868e-4f72a987475c
 * - 컬렉션/문서: msrecord_todo/board
 *     { notes: Note[], updatedAt: Timestamp }
 *   Note = { id, text, due, color, done, tilt, createdAt }
 * - 보안 규칙(이 데이터베이스에 게시됨): `firestore.rules` 참고
 *     VocalMaster와 공용하는 통합 규칙(devNotes · msrecord_todo · vocalmaster_*)이며
 *     msrecord_todo 는 문서 ID 'board'만, 스키마(notes · updatedAt)를 검증한다.
 * - 개발자 메모(firebase-config.js / firebase-notes.js)와는 분리된 전용 모듈입니다.
 *   (개발자 메모 설정은 비워 둔 그대로 두고, todo.html만 이 모듈을 불러 씁니다.)
 * - localStorage(msrecord:todo-notes-v1)는 캐시/오프라인 fallback으로 계속 사용합니다.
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
  const COLLECTION = "msrecord_todo";
  const BOARD_DOC = "board";
  const MAX_NOTES = 500;
  const MAX_TEXT_LEN = 2000;

  let ctx = null;
  let saveQueue = Promise.resolve();

  function sanitizeNote(raw) {
    if (!raw || typeof raw !== "object") return null;
    const text = String(raw.text ?? "").trim().slice(0, MAX_TEXT_LEN);
    if (!text) return null;
    const id = String(raw.id ?? "").trim().slice(0, 128) || `t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const due = typeof raw.due === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw.due) ? raw.due : "";
    const color = typeof raw.color === "string" ? raw.color.slice(0, 32) : "";
    const done = Boolean(raw.done);
    const tiltNum = Number(raw.tilt);
    const tilt = Number.isFinite(tiltNum) ? Math.round(tiltNum) : 0;
    const createdNum = Number(raw.createdAt);
    const createdAt = Number.isFinite(createdNum) ? createdNum : Date.now();
    return { id, text, due, color, done, tilt, createdAt };
  }

  function sanitizeNotes(list) {
    if (!Array.isArray(list)) return [];
    const seen = new Set();
    const out = [];
    for (const item of list) {
      const n = sanitizeNote(item);
      if (!n || seen.has(n.id)) continue;
      seen.add(n.id);
      out.push(n);
      if (out.length >= MAX_NOTES) break;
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

  window.TodoDB = {
    isConfigured() {
      return Boolean(CONFIG.apiKey && CONFIG.projectId && CONFIG.databaseId);
    },

    getTarget() {
      return {
        projectId: CONFIG.projectId,
        databaseId: CONFIG.databaseId,
        path: `${COLLECTION}/${BOARD_DOC}`
      };
    },

    /**
     * Firestore 문서를 onSnapshot으로 구독합니다.
     * onChange({ exists, notes, fromCache, hasPendingWrites }) / onError(err)
     */
    async subscribe(onChange, onError) {
      try {
        const { fs, ref } = await ensureReady();
        const unsub = fs.onSnapshot(
          ref,
          (snap) => {
            const data = snap.exists() ? snap.data() : null;
            onChange({
              exists: snap.exists(),
              notes: sanitizeNotes(data && data.notes),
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

    /** 전체 notes 배열을 msrecord_todo/board 문서에 저장합니다. */
    save(notes) {
      const clean = sanitizeNotes(notes);
      saveQueue = saveQueue.catch(() => {}).then(async () => {
        const { fs, ref } = await ensureReady();
        await fs.setDoc(ref, { notes: clean, updatedAt: fs.serverTimestamp() });
        return clean.length;
      });
      return saveQueue;
    }
  };
})();
