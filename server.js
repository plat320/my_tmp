import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const ENTRY_FILE = path.join(__dirname, 'dsr_simulator.html');

app.get('/favicon.ico', (_req, res) => {
  res.status(204).end();
});

app.get(['/', '/index.html', '/dsr_simulator.html'], (_req, res) => {
  res.sendFile(ENTRY_FILE);
});

app.use((_req, res) => {
  res.sendFile(ENTRY_FILE);
});

app.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
