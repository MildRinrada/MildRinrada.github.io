// Prints cv.html to assets/Rinrada-Laiad-Resume.pdf (English, one A4 page) with headless Chrome or Edge.
// Run it from anywhere after changing data/town.js:
//   node tools/make-cv.mjs
// Needs Node 18+ and Chrome, Edge or Chromium. Set CHROME=/path/to/chrome if it isn't found.
// The fonts load from Google Fonts, so it needs the internet.

import { createServer } from 'node:http';
import { readFile, mkdtemp, rm, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { join, extname, resolve, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = 'assets/Rinrada-Laiad-Resume.pdf';
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.pdf': 'application/pdf' };

function findChrome() {
  if (process.env.CHROME) return process.env.CHROME;
  const local = process.env.LOCALAPPDATA ?? '';
  const candidates = [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    join(local, 'Google/Chrome/Application/chrome.exe'),
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ];
  return candidates.find((p) => existsSync(p));
}

// a small static server over the site folder, on 127.0.0.1 only
function serve() {
  const server = createServer(async (req, res) => {
    try {
      const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      const file = resolve(root, `.${path.endsWith('/') ? `${path}index.html` : path}`);
      if (!file.startsWith(root)) throw new Error('outside');
      const body = await readFile(file);
      res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' });
      res.end(body);
    } catch {
      res.writeHead(404).end();
    }
  });
  return new Promise((ok) => server.listen(0, '127.0.0.1', () => ok(server)));
}

function print(chrome, url, out, profile) {
  const args = ['--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', `--user-data-dir=${profile}`, '--no-pdf-header-footer', '--virtual-time-budget=10000', `--print-to-pdf=${out}`, url];
  return new Promise((ok, fail) => {
    const p = spawn(chrome, args, { stdio: 'ignore' });
    p.on('error', fail);
    p.on('exit', (code) => (code === 0 ? ok() : fail(new Error(`Chrome exited with ${code}`))));
  });
}

const chrome = findChrome();
if (!chrome) {
  console.error('Chrome, Edge or Chromium not found. Set CHROME=/path/to/chrome and run again.');
  process.exit(1);
}
const server = await serve();
const { port } = server.address();
const profile = await mkdtemp(join(tmpdir(), 'make-cv-'));
try {
  const out = join(root, OUT);
  await print(chrome, `http://127.0.0.1:${port}/cv.html`, out, profile);
  const pdf = await readFile(out);
  const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) ?? []).length;
  console.log(`${OUT}  ${pages} page${pages === 1 ? '' : 's'}, ${Math.round((await stat(out)).size / 1024)} KB`);
  if (pages > 1) console.warn('More than one page: shorten the CV text in data/town.js.');
} finally {
  server.close();
  await rm(profile, { recursive: true, force: true });
}
