/**
 * M's Record — Cloud Firestore adapter for 개발자 메모
 * Zero-build pure static ES module using Firebase Modular Web SDK v11 CDN.
 *
 * Exposes window.DevNotesDB = { isConfigured, init, subscribe, add, update, remove, replaceAll }
 */
const FIREBASE_VERSION = "11.4.0";

function getConfig() {
  const cfg = window.MSRECORD_FIREBASE_CONFIG;
  if (!cfg || typeof cfg !== "object") return null;
  if (!cfg.apiKey || !cfg.projectId || !cfg.appId) return null;
  if (String(cfg.projectId).startsWith("YOUR_")) return null;
  return cfg;
}

let ctx = null;

async function ensureReady() {
  if (ctx) return ctx;
  const cfg = getConfig();
  if (!cfg) {
    throw new Error("FIREBASE_NOT_CONFIGURED");
  }

  const [{ initializeApp }, fs] = await Promise.all([
    import(`https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}/firebase-app.js`),
    import(`https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}/firebase-firestore.js`)
  ]);

  const app = initializeApp({
    apiKey: cfg.apiKey,
    authDomain: cfg.authDomain || `${cfg.projectId}.firebaseapp.com`,
    projectId: cfg.projectId,
    storageBucket: cfg.storageBucket || undefined,
    messagingSenderId: cfg.messagingSenderId || undefined,
    appId: cfg.appId
  });

  const db = cfg.databaseId
    ? fs.getFirestore(app, cfg.databaseId)
    : fs.getFirestore(app);

  ctx = { db, fs, col: fs.collection(db, "devNotes") };
  return ctx;
}

function toIso(ts) {
  if (!ts) return new Date().toISOString();
  if (typeof ts.toDate === "function") return ts.toDate().toISOString();
  return String(ts);
}

function normalizeDoc(docSnap) {
  const d = docSnap.data() || {};
  return {
    id: docSnap.id,
    title: d.title || "",
    body: d.body || "",
    kind: d.kind || "prompt",
    project: d.project || "전체",
    done: Boolean(d.done),
    createdAt: toIso(d.createdAt),
    updatedAt: toIso(d.updatedAt)
  };
}

window.DevNotesDB = {
  isConfigured() {
    return Boolean(getConfig());
  },

  async subscribe(onChange, onError) {
    const { fs, col } = await ensureReady();
    const q = fs.query(col, fs.orderBy("updatedAt", "desc"));
    return fs.onSnapshot(
      q,
      (snap) => {
        onChange(snap.docs.map(normalizeDoc));
      },
      (err) => {
        if (onError) onError(err);
      }
    );
  },

  async add({ title, body, kind, project }) {
    const { fs, col } = await ensureReady();
    const ref = await fs.addDoc(col, {
      title,
      body,
      kind,
      project,
      done: false,
      createdAt: fs.serverTimestamp(),
      updatedAt: fs.serverTimestamp()
    });
    return ref.id;
  },

  async update(id, patch) {
    const { db, fs } = await ensureReady();
    const ref = fs.doc(db, "devNotes", id);
    const allowed = {};
    if (typeof patch.title === "string") allowed.title = patch.title;
    if (typeof patch.body === "string") allowed.body = patch.body;
    if (typeof patch.kind === "string") allowed.kind = patch.kind;
    if (typeof patch.project === "string") allowed.project = patch.project;
    if (typeof patch.done === "boolean") allowed.done = patch.done;
    allowed.updatedAt = fs.serverTimestamp();
    await fs.updateDoc(ref, allowed);
  },

  async remove(id) {
    const { db, fs } = await ensureReady();
    await fs.deleteDoc(fs.doc(db, "devNotes", id));
  },

  async importNotes(notes, existingNotes = []) {
    const { db, fs, col } = await ensureReady();
    const seen = new Set();
    for (const ex of Array.isArray(existingNotes) ? existingNotes : []) {
      if (!ex || !ex.body) continue;
      const key = `${String(ex.title || "").trim()}\0${String(ex.body || "").trim()}`;
      seen.add(key);
    }

    const toAdd = [];
    let skipped = 0;
    for (const n of notes) {
      if (!n || !n.body) continue;
      const body = String(n.body).trim().slice(0, 10000);
      if (!body) continue;
      const title = String(n.title || body.split("\n")[0]).trim().slice(0, 120) || "메모";
      const key = `${title}\0${body}`;
      if (seen.has(key)) {
        skipped += 1;
        continue;
      }
      seen.add(key);
      const kind = ["prompt", "idea", "fix"].includes(n.kind) ? n.kind : "prompt";
      const project = ["전체", "MsRecord", "Kitchen", "To-Do", "Running", "Vocal", "Local"].includes(n.project)
        ? n.project
        : "전체";
      toAdd.push({
        title,
        body,
        kind,
        project,
        done: Boolean(n.done),
        createdAt: fs.serverTimestamp(),
        updatedAt: fs.serverTimestamp()
      });
    }

    const CHUNK = 450;
    for (let i = 0; i < toAdd.length; i += CHUNK) {
      const batch = fs.writeBatch(db);
      for (const item of toAdd.slice(i, i + CHUNK)) {
        batch.set(fs.doc(col), item);
      }
      await batch.commit();
    }
    return { added: toAdd.length, skipped };
  }
};

window.dispatchEvent(new Event("devnotes-db-ready"));
