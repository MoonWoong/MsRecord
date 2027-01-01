import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const PUBLIC_FILES = new Set([
  '/index.html',
  '/todo.html',
  '/kids-first.html',
  '/kids-second.html',
  '/garage-car.html',
  '/subscriptions.html',
  '/style.css',
  '/app.js',
  '/links.js',
  '/manifest.webmanifest',
  '/firebase-config.js',
  '/firebase-notes.js',
  '/todo-db.js',
  '/dday-db.js',
  '/dday-auto.js',
  '/rooms-db.js',
  '/subs-db.js',
  '/firebase-applet-config.json'
]);

// Serve static assets
app.use('/assets', express.static(path.join(__dirname, 'assets')));

// Explicitly serve allowed root-level client files (never expose firestore.rules or server.js)
app.get(Array.from(PUBLIC_FILES), (req, res) => {
  if (req.path === '/firebase-applet-config.json') {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache');
  } else if (req.path === '/manifest.webmanifest') {
    res.setHeader('Content-Type', 'application/manifest+json; charset=utf-8');
  }
  res.sendFile(path.join(__dirname, req.path.slice(1)));
});

app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.use((req, res, next) => {
  if (req.path.startsWith('/assets/') || /\.[^/]+$/.test(req.path)) {
    return res.status(404).end();
  }
  if (req.method === 'GET' || req.method === 'HEAD') {
    return res.sendFile(path.join(__dirname, 'index.html'));
  }
  return next();
});

app.listen(PORT, HOST, () => {
  console.log(`MsRecord server listening on http://${HOST}:${PORT}`);
});
