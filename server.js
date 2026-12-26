import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const ENTRY_FILE = path.join(__dirname, 'dsr_simulator.html');
const LOADER_FILE = path.join(__dirname, 'index.html');

function setNoCacheHeaders(res) {
  res.set({
    'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
    Pragma: 'no-cache',
    Expires: '0',
    'Surrogate-Control': 'no-store',
  });
}

app.get('/favicon.ico', (_req, res) => {
  res.status(204).end();
});

app.get('/embed', (_req, res) => {
  setNoCacheHeaders(res);
  res.sendFile(LOADER_FILE);
});

app.get(['/', '/index.html', '/dsr_simulator.html'], (_req, res) => {
  setNoCacheHeaders(res);
  res.sendFile(ENTRY_FILE);
});

app.use((_req, res) => {
  setNoCacheHeaders(res);
  res.sendFile(ENTRY_FILE);
});

app.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
