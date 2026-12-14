// Pre-renders every public page into its own HTML file after `quasar build`,
// so search engines get each page's text, title, description and canonical
// link with status 200 instead of the 404.html app shell.
//
// It serves dist/spa on a local port, opens each page in headless Chrome
// (over the DevTools protocol, so no extra npm package), waits for the
// page's Firestore reads (src/services/prerender.ts), and writes the result
// with scripts/prerender-html.ts. Visitors' browsers then start the app on top
// of that HTML as before, and it reads fresh data.
//
// Pages come from the sitemap's list (scripts/sitemap.ts). A page whose data
// fails to load is left to the app shell, so a deploy never bakes in an error
// message. Environment:
//   BASE_PATH         deploy base, as for quasar build (default "/")
//   CHROME_PATH       Chrome or Chromium binary (default: looked up on PATH)
//   PRERENDER=0       skip this step
//   PRERENDER_STRICT=1  fail the build if Chrome is missing or any page fails
import { spawn, type ChildProcess } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createServer, type Server } from 'node:http';
import { tmpdir } from 'node:os';
import { dirname, extname, join, normalize } from 'node:path';
import { DOC_SHELVES, UNITS } from '../src/data/org.ts';
import { canonicalUrl } from '../src/data/seo.ts';
import type { Snapshot } from '../src/services/prerender.ts';
import { outputFiles, renderPageHtml, type RenderedPage } from './prerender-html.ts';
import { sitemapPages } from './sitemap.ts';

const dist = 'dist/spa';
const base = ('/' + (process.env.BASE_PATH ?? '/').replace(/^\/+|\/+$/g, '') + '/').replace('//', '/');
const strict = process.env.PRERENDER_STRICT === '1';
const PAGE_TIMEOUT_MS = 45_000;
const CONCURRENCY = 4;

function fail(message: string): never {
  console.error(`prerender: ${message}`);
  process.exit(1);
}

function skip(message: string): never {
  if (strict) fail(message);
  console.warn(`prerender: ${message}; pages stay on the app shell`);
  process.exit(0);
}

if (process.env.PRERENDER === '0') skip('PRERENDER=0');
if (!existsSync(`${dist}/index.html`)) fail('dist/spa/index.html not found; run quasar build first');

const template = readFileSync(`${dist}/index.html`, 'utf8');
const paths = sitemapPages({
  units: UNITS.map((u) => u.key),
  shelves: DOC_SHELVES,
  stamps: { settings: null, events: [], documents: [], officers: [] },
}).map((p) => p.path);

// ------------------------------------------------------------ local server

const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
};

/** Serves dist/spa under the base path; anything else gets the app shell. */
function startServer(): Promise<{ server: Server; origin: string }> {
  const server = createServer((req, res) => {
    const url = new URL(req.url ?? '/', 'http://localhost');
    let rel = decodeURIComponent(url.pathname);
    rel = rel.startsWith(base) ? rel.slice(base.length) : rel.replace(/^\/+/, '');
    const file = normalize(join(dist, rel));
    if (rel && file.startsWith(normalize(dist)) && existsSync(file) && statSync(file).isFile()) {
      res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' });
      res.end(readFileSync(file));
      return;
    }
    res.writeHead(200, { 'content-type': TYPES['.html'] });
    res.end(template);
  });
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      const port = typeof addr === 'object' && addr ? addr.port : 0;
      resolve({ server, origin: `http://127.0.0.1:${port}` });
    });
  });
}

// ------------------------------------------------------------ Chrome

function findChrome(): string | null {
  const candidates = [
    process.env.CHROME_PATH,
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  ];
  return candidates.find((c): c is string => !!c && existsSync(c)) ?? null;
}

function launchChrome(binary: string, profile: string): Promise<{ proc: ChildProcess; wsUrl: string }> {
  const args = [
    '--headless=new',
    '--disable-gpu',
    '--disable-dev-shm-usage',
    '--disable-extensions',
    '--no-first-run',
    '--no-default-browser-check',
    '--lang=zh-TW',
    '--remote-debugging-port=0',
    `--user-data-dir=${profile}`,
    'about:blank',
  ];
  // Ubuntu 24.04 runners block the sandbox's user namespaces.
  if (process.env.CI) args.unshift('--no-sandbox');
  const proc = spawn(binary, args, { stdio: ['ignore', 'ignore', 'pipe'] });
  return new Promise((resolve, reject) => {
    let log = '';
    const timer = setTimeout(() => reject(new Error(`Chrome did not start:\n${log}`)), 30_000);
    proc.stderr!.on('data', (chunk: Buffer) => {
      log += chunk.toString();
      const m = /DevTools listening on (ws:\/\/\S+)/.exec(log);
      if (m) {
        clearTimeout(timer);
        resolve({ proc, wsUrl: m[1]! });
      }
    });
    proc.on('exit', (code) => {
      clearTimeout(timer);
      reject(new Error(`Chrome exited with code ${code}:\n${log}`));
    });
  });
}

/** A minimal DevTools protocol client: one socket, sessions by id. */
class Cdp {
  private nextId = 1;
  private waiting = new Map<number, { resolve: (v: unknown) => void; reject: (e: Error) => void }>();
  private listeners = new Set<(msg: { method: string; params: Record<string, unknown>; sessionId?: string }) => void>();

  private ws: WebSocket;

  private constructor(ws: WebSocket) {
    this.ws = ws;
    ws.addEventListener('message', (event) => {
      const msg = JSON.parse(String(event.data));
      if (msg.id) {
        const w = this.waiting.get(msg.id);
        this.waiting.delete(msg.id);
        if (msg.error) w?.reject(new Error(`${msg.error.message} (${msg.error.code})`));
        else w?.resolve(msg.result);
      } else {
        for (const l of this.listeners) l(msg);
      }
    });
  }

  static connect(url: string): Promise<Cdp> {
    const ws = new WebSocket(url);
    return new Promise((resolve, reject) => {
      ws.addEventListener('open', () => resolve(new Cdp(ws)));
      ws.addEventListener('error', () => reject(new Error(`could not connect to ${url}`)));
    });
  }

  send<T = Record<string, unknown>>(method: string, params: Record<string, unknown> = {}, sessionId?: string): Promise<T> {
    const id = this.nextId++;
    this.ws.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }));
    return new Promise((resolve, reject) => this.waiting.set(id, { resolve: resolve as (v: unknown) => void, reject }));
  }

  on(listener: (msg: { method: string; params: Record<string, unknown>; sessionId?: string }) => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  close() {
    this.ws.close();
  }
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function evaluate<T>(cdp: Cdp, sessionId: string, expression: string, awaitPromise = false): Promise<T> {
  const res = await cdp.send<{ result: { value?: T }; exceptionDetails?: { text: string; exception?: { description?: string } } }>(
    'Runtime.evaluate',
    { expression, awaitPromise, returnByValue: true },
    sessionId,
  );
  if (res.exceptionDetails) throw new Error(res.exceptionDetails.exception?.description ?? res.exceptionDetails.text);
  return res.result.value as T;
}

async function renderPage(cdp: Cdp, origin: string, path: string): Promise<RenderedPage> {
  const { targetId } = await cdp.send<{ targetId: string }>('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await cdp.send<{ sessionId: string }>('Target.attachToTarget', { targetId, flatten: true });
  const errors: string[] = [];
  const off = cdp.on((msg) => {
    if (msg.sessionId === sessionId && msg.method === 'Runtime.exceptionThrown') {
      const details = msg.params.exceptionDetails as { text: string; exception?: { description?: string } };
      errors.push(details.exception?.description ?? details.text);
    }
  });
  try {
    await cdp.send('Page.enable', {}, sessionId);
    await cdp.send('Runtime.enable', {}, sessionId);
    // Dates on the page ("today", days to the next event) are Taipei's.
    await cdp.send('Emulation.setTimezoneOverride', { timezoneId: 'Asia/Taipei' }, sessionId);
    await cdp.send('Emulation.setLocaleOverride', { locale: 'zh-TW' }, sessionId);
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false }, sessionId);
    await cdp.send('Page.addScriptToEvaluateOnNewDocument', { source: 'window.__CKSC_PRERENDER__ = true;' }, sessionId);
    await cdp.send('Page.navigate', { url: origin + base.replace(/\/$/, '') + path }, sessionId);

    const deadline = Date.now() + PAGE_TIMEOUT_MS;
    while (!(await evaluate<boolean>(cdp, sessionId, "typeof window.__ckscSnapshot === 'function'").catch(() => false))) {
      if (Date.now() > deadline) throw new Error(`the app did not start${errors.length ? `: ${errors.join('; ')}` : ''}`);
      await sleep(100);
    }
    const snap = await evaluate<Snapshot>(cdp, sessionId, 'window.__ckscSnapshot()', true);
    if (snap.failed) throw new Error('a Firestore read failed');
    if (snap.meta.canonical !== canonicalUrl(path)) throw new Error(`rendered as ${snap.meta.canonical ?? 'a page that is not indexed'}`);
    if (!snap.html.trim()) throw new Error('the page rendered empty');
    return { path, html: snap.html, meta: snap.meta, links: snap.links };
  } finally {
    off();
    await cdp.send('Target.closeTarget', { targetId }).catch(() => undefined);
  }
}

// ------------------------------------------------------------ run

const binary = findChrome();
if (!binary) skip('Chrome not found (set CHROME_PATH)');

const started = Date.now();
const profile = mkdtempSync(join(tmpdir(), 'cksc-prerender-'));
const { server, origin } = await startServer();
let chrome: ChildProcess | null = null;
let cdp: Cdp | null = null;
const rendered: RenderedPage[] = [];
const failed: string[] = [];

try {
  const launched = await launchChrome(binary, profile);
  chrome = launched.proc;
  cdp = await Cdp.connect(launched.wsUrl);
  const queue = [...paths];
  const worker = async () => {
    for (let path = queue.shift(); path !== undefined; path = queue.shift()) {
      try {
        rendered.push(await renderPage(cdp!, origin, path));
      } catch (err) {
        failed.push(path);
        console.warn(`prerender: ${path} skipped (${err instanceof Error ? err.message : String(err)})`);
      }
    }
  };
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
} catch (err) {
  console.error(err);
} finally {
  cdp?.close();
  chrome?.kill();
  server.close();
  await sleep(200);
  rmSync(profile, { recursive: true, force: true });
}

if (!rendered.length) skip('no page could be rendered');

rendered.sort((a, b) => paths.indexOf(a.path) - paths.indexOf(b.path));
for (const page of rendered) {
  const html = renderPageHtml(template, page);
  for (const file of outputFiles(page.path, paths)) {
    const target = join(dist, file);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, html);
  }
  const text = page.html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  console.log(`prerender: ${page.path} -> ${outputFiles(page.path, paths).join(', ')}: "${page.meta.title}", ${text.length} chars of text`);
}
console.log(
  `prerender: wrote ${rendered.length} of ${paths.length} pages in ${Math.round((Date.now() - started) / 1000)}s` +
    (failed.length ? `; left on the app shell: ${failed.join(', ')}` : ''),
);
if (strict && failed.length) fail(`${failed.length} pages failed`);
process.exit(0);
