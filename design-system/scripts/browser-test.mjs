#!/usr/bin/env node
// Zero-dependency browser test harness (Node builtins only).
// Drives system Chrome via the Chrome DevTools Protocol over the
// global WebSocket (Node >= 22). Serves ./build over a local static
// server, runs every tests/browser/*.test.mjs module in an isolated
// browser context, and compares screenshots byte-for-byte against
// baselines in tests/browser/snapshots/.
//
// Usage:
//   node scripts/browser-test.mjs [--filter <substring>] [--update-snapshots]
// Test modules export `default function register({ test })` and call
// test(name, async (page) => { ... }) with the page helpers below:
// goto, eval/evaluate, evalString, waitFor, click, hover, focus,
// press, typeText, fill, emulate, viewport, screenshot, active.
import { spawn, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import * as fs from 'node:fs';
import * as http from 'node:http';
import * as os from 'node:os';
import * as path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const buildDir = path.join(rootDir, 'build');
const testsDir = path.join(rootDir, 'tests', 'browser');
const snapshotsDir = path.join(testsDir, 'snapshots');

const args = process.argv.slice(2);
let filter = null;
let updateSnapshots = process.env.UPDATE_SNAPSHOTS === '1';
for (let i = 0; i < args.length; i += 1) {
  const a = args[i];
  if (a === '--update-snapshots') updateSnapshots = true;
  else if (a === '--filter') { filter = args[i + 1] ?? null; i += 1; }
  else if (a.startsWith('--filter=')) filter = a.slice('--filter='.length);
  else if (a === '--help' || a === '-h') {
    console.log('Usage: node scripts/browser-test.mjs [--filter <substring>] [--update-snapshots]');
    process.exit(0);
  } else {
    console.error(`Unknown argument: ${a}`);
    process.exit(1);
  }
}

if (!fs.existsSync(buildDir) || !fs.statSync(buildDir).isDirectory()) {
  console.error(`Missing built output in ${buildDir}. Run npm run build first.`);
  process.exit(1);
}
if (typeof WebSocket !== 'function') {
  console.error('This harness requires the global WebSocket available in Node 22+ (process.version=' + process.version + ').');
  process.exit(1);
}

const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.ico': 'image/x-icon', '.json': 'application/json',
  '.webmanifest': 'application/manifest+json', '.xml': 'application/xml',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.avif': 'image/avif',
  '.txt': 'text/plain; charset=utf-8', '.map': 'application/json',
};

function startServer() {
  const server = http.createServer((req, res) => {
    try {
      const url = new URL(req.url || '/', 'http://127.0.0.1');
      let pathname = decodeURIComponent(url.pathname);
      const resolved = path.resolve(buildDir, '.' + (pathname === '/' ? '/index.html' : pathname));
      if (!resolved.startsWith(buildDir + path.sep) && resolved !== buildDir) {
        res.writeHead(403).end('Forbidden');
        return;
      }
      let file = null;
      const candidates = [];
      if (fs.existsSync(resolved) && fs.statSync(resolved).isDirectory()) candidates.push(path.join(resolved, 'index.html'));
      candidates.push(resolved, resolved + '.html', path.join(resolved, 'index.html'));
      for (const c of candidates) {
        if (fs.existsSync(c) && fs.statSync(c).isFile()) { file = c; break; }
      }
      if (!file) { res.writeHead(404).end('Not found'); return; }
      const ext = path.extname(file).toLowerCase();
      res.writeHead(200, { 'content-type': MIME[ext] || 'application/octet-stream', 'cache-control': 'no-store' });
      fs.createReadStream(file).pipe(res);
    } catch (err) {
      res.writeHead(500).end(String(err && err.message || err));
    }
  });
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port }));
  });
}

function findChrome() {
  const envPath = process.env.CHROME_PATH;
  if (envPath) {
    if (fs.existsSync(envPath)) return envPath;
    throw new Error(`CHROME_PATH is set to "${envPath}" but that file does not exist.`);
  }
  const candidates = [];
  if (process.platform === 'darwin') {
    candidates.push(
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Chromium.app/Contents/MacOS/Chromium',
      '/Applications/Microsoft Edge.app/Contents/Microsoft Edge',
      '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
    );
  } else if (process.platform === 'linux') {
    for (const name of ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser']) {
      candidates.push(`/usr/bin/${name}`, `/usr/local/bin/${name}`, `/opt/google/chrome/chrome`);
    }
  } else if (process.platform === 'win32') {
    const local = process.env.LOCALAPPDATA || '';
    candidates.push(
      path.join(process.env['ProgramFiles'] || 'C:\\Program Files', 'Google\\Chrome\\Application\\chrome.exe'),
      path.join(process.env['ProgramFiles(x86)'] || 'C:\\Program Files (x86)', 'Google\\Chrome\\Application\\chrome.exe'),
      path.join(local, 'Google\\Chrome\\Application\\chrome.exe'),
    );
  }
  for (const c of candidates) if (fs.existsSync(c)) return c;
  if (process.platform === 'linux') {
    for (const name of ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser']) {
      const r = spawnSync('which', [name], { encoding: 'utf8' });
      const p = (r.stdout || '').trim().split('\n')[0];
      if (p && fs.existsSync(p)) return p;
    }
  }
  throw new Error('No Chrome/Chromium executable found. Install Chrome or set CHROME_PATH to a Chrome/Chromium binary.');
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const sha256 = (buf) => createHash('sha256').update(buf).digest('hex');

class CdpClient {
  constructor(ws) {
    this.ws = ws;
    this.nextId = 1;
    this.pending = new Map();
    this.eventHandlers = [];
    ws.addEventListener('message', (ev) => {
      let msg;
      try { msg = JSON.parse(ev.data); } catch { return; }
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(`${msg.error.message || 'CDP error'} (${JSON.stringify(msg.error)})`));
        else resolve(msg.result || {});
      } else if (msg.method) {
        for (const h of this.eventHandlers) { try { h(msg); } catch { /* ignore handler errors */ } }
      }
    });
  }
  onEvent(handler) { this.eventHandlers.push(handler); }
  send(method, params = {}, sessionId = undefined, timeoutMs = 30000) {
    const id = this.nextId++;
    const payload = { id, method, params };
    if (sessionId) payload.sessionId = sessionId;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`CDP command timed out after ${timeoutMs}ms: ${method}`));
      }, timeoutMs);
      this.pending.set(id, {
        resolve: (v) => { clearTimeout(timer); resolve(v); },
        reject: (e) => { clearTimeout(timer); reject(e); },
      });
      try { this.ws.send(JSON.stringify(payload)); }
      catch (err) { clearTimeout(timer); this.pending.delete(id); reject(err); }
    });
  }
}

const KEY_TABLE = {
  Tab: { key: 'Tab', code: 'Tab', vk: 9 },
  Escape: { key: 'Escape', code: 'Escape', vk: 27 },
  Enter: { key: 'Enter', code: 'Enter', vk: 13 },
  ' ': { key: ' ', code: 'Space', vk: 32 },
  Space: { key: ' ', code: 'Space', vk: 32 },
  ArrowLeft: { key: 'ArrowLeft', code: 'ArrowLeft', vk: 37 },
  ArrowUp: { key: 'ArrowUp', code: 'ArrowUp', vk: 38 },
  ArrowRight: { key: 'ArrowRight', code: 'ArrowRight', vk: 39 },
  ArrowDown: { key: 'ArrowDown', code: 'ArrowDown', vk: 40 },
  Home: { key: 'Home', code: 'Home', vk: 36 },
  End: { key: 'End', code: 'End', vk: 35 },
  Backspace: { key: 'Backspace', code: 'Backspace', vk: 8 },
  Delete: { key: 'Delete', code: 'Delete', vk: 46 },
  PageUp: { key: 'PageUp', code: 'PageUp', vk: 33 },
  PageDown: { key: 'PageDown', code: 'PageDown', vk: 34 },
};
function keyDescriptor(rawKey, modifiers) {
  let key = rawKey;
  let mods = modifiers || 0;
  if (rawKey.includes('+')) {
    const parts = rawKey.split('+');
    key = parts.pop();
    for (const p of parts) {
      const lower = p.toLowerCase();
      if (lower === 'shift') mods |= 8;
      else if (lower === 'ctrl' || lower === 'control') mods |= 2;
      else if (lower === 'alt') mods |= 1;
      else if (lower === 'meta' || lower === 'cmd' || lower === 'command') mods |= 4;
    }
  }
  if (KEY_TABLE[key]) return { ...KEY_TABLE[key], modifiers: mods, named: key };
  if (key.length === 1) {
    const upper = key.toUpperCase();
    const isLetter = /^[a-zA-Z]$/.test(key);
    const isDigit = /^[0-9]$/.test(key);
    return {
      key, modifiers: mods, named: key,
      code: isLetter ? `Key${upper}` : isDigit ? `Digit${key}` : 'Space',
      vk: upper.charCodeAt(0),
    };
  }
  return { key, code: key, vk: 0, modifiers: mods, named: key };
}

let chromeMajor = 0;
let screenshotTotal = 0;
const updatedSnapshots = [];
const sessionExceptions = new Map(); // sessionId -> string[]

function makePage(client, sessionId, baseUrl) {
  const state = {
    focused: false,
    emulation: { colorScheme: 'light', reducedMotion: 'no-preference' },
    viewportSize: { width: 1280, height: 900 },
  };
  const send = (method, params = {}) => client.send(method, params, sessionId);

  async function evalString(expression) {
    const resp = await send('Runtime.evaluate', {
      expression, returnByValue: true, awaitPromise: true, userGesture: true,
    });
    if (resp.exceptionDetails) {
      const d = resp.exceptionDetails;
      const text = d.exception?.description || d.exception?.value || d.text || 'Runtime.evaluate failed';
      throw new Error(`Page.evaluate failed: ${text}\nExpression: ${String(expression).slice(0, 400)}`);
    }
    return resp.result ? resp.result.value : undefined;
  }
  async function evalFn(fn, ...fnArgs) {
    const argExpr = fnArgs.map((a) => {
      const s = JSON.stringify(a);
      return s === undefined ? 'undefined' : s;
    }).join(',');
    return evalString(`(${fn.toString()})(${argExpr})`);
  }
  async function evaluate(fnOrExpr, ...fnArgs) {
    if (typeof fnOrExpr === 'function') return evalFn(fnOrExpr, ...fnArgs);
    return evalString(String(fnOrExpr));
  }

  const page = {
    baseUrl,
    sessionId,
    chromeMajor,
    get exceptions() { return sessionExceptions.get(sessionId) || []; },

    async goto(targetPath) {
      const url = targetPath.startsWith('http') ? targetPath : baseUrl + (targetPath.startsWith('/') ? targetPath : '/' + targetPath);
      await send('Page.bringToFront').catch(() => {});
      if (!state.focused) {
        await send('Emulation.setFocusEmulationEnabled', { enabled: true }).catch(() => {});
        state.focused = true;
      }
      await send('Page.navigate', { url });
      const deadline = Date.now() + 10000;
      let lastUrl = '';
      for (;;) {
        const info = await evaluate(() => ({ ready: document.readyState, href: location.href })).catch(() => null);
        if (info) {
          lastUrl = info.href;
          if (info.ready === 'complete') break;
        }
        if (Date.now() > deadline) throw new Error(`goto ${url}: timed out waiting for document.readyState === 'complete' (last href=${lastUrl})`);
        await sleep(40);
      }
      // Wait for fonts and images (best-effort race, no long sleeps).
      await evaluate(async () => {
        const timeout = new Promise((r) => setTimeout(() => r('timeout'), 5000));
        const work = (async () => {
          if (document.fonts && document.fonts.ready) { try { await document.fonts.ready; } catch { /* ignore */ } }
          await Promise.allSettled([...document.images].map(async (img) => {
            try { if (!img.complete) await img.decode(); } catch { /* best effort */ }
            if (img.complete && img.naturalWidth > 0) { try { await img.decode(); } catch { /* ignore */ } }
          }));
          return 'done';
        })();
        return Promise.race([work, timeout]);
      }).catch(() => {});
      return page;
    },

    eval: evaluate,
    evaluate,
    evalString,

    async waitFor(fnOrExpr, { timeout = 3000, interval = 40, label } = {}) {
      const deadline = Date.now() + timeout;
      let last;
      let lastErr = '';
      for (;;) {
        try {
          last = typeof fnOrExpr === 'function' ? await evalFn(fnOrExpr) : await evalString(String(fnOrExpr));
          if (last) return last;
        } catch (err) { lastErr = err.message; }
        if (Date.now() >= deadline) {
          const what = label || (typeof fnOrExpr === 'function' ? fnOrExpr.toString() : String(fnOrExpr));
          throw new Error(`waitFor timed out after ${timeout}ms: ${what.slice(0, 300)}${lastErr ? ' (last error: ' + lastErr.slice(0, 200) + ')' : ''}`);
        }
        await sleep(interval);
      }
    },

    async _centerOf(selector) {
      const found = await evaluate((sel) => {
        const el = document.querySelector(sel);
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        return {
          x: rect.x + rect.width / 2, y: rect.y + rect.height / 2,
          left: rect.left, top: rect.top, width: rect.width, height: rect.height,
          display: cs.display, visibility: cs.visibility, opacity: cs.opacity,
        };
      }, selector);
      if (!found) throw new Error(`No element matches selector: ${selector}`);
      return found;
    },

    async click(selector) {
      await page.waitFor(`(() => { const el = document.querySelector(${JSON.stringify(selector)}); if (!el) return false; const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.display !== 'none' && cs.visibility !== 'hidden'; })()`, { label: `visible: ${selector}` });
      await evaluate((sel) => {
        const el = document.querySelector(sel);
        if (el) el.scrollIntoView({ block: 'center', inline: 'center' });
        return !!el;
      }, selector).catch(() => {});
      const c = await page._centerOf(selector);
      const mouse = (type, extra = {}) => send('Input.dispatchMouseEvent', {
        type, x: c.x, y: c.y, modifiers: 0, ...extra,
      });
      await mouse('mouseMoved', { button: 'none' });
      await mouse('mousePressed', { button: 'left', clickCount: 1 });
      await mouse('mouseReleased', { button: 'left', clickCount: 1 });
      return page;
    },

    async hover(selector) {
      await evaluate((sel) => {
        const el = document.querySelector(sel);
        if (el) el.scrollIntoView({ block: 'center', inline: 'center' });
        return !!el;
      }, selector).catch(() => {});
      const c = await page._centerOf(selector);
      await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: c.x, y: c.y, button: 'none', modifiers: 0 });
      return page;
    },

    async focus(selector) {
      const ok = await evaluate((sel) => {
        const el = document.querySelector(sel);
        if (!el) return false;
        try { el.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch { /* ignore */ }
        el.focus();
        return document.activeElement === el;
      }, selector);
      if (!ok) throw new Error(`focus(): could not focus selector (no match or not focusable): ${selector}`);
      return page;
    },

    async press(rawKey, { modifiers = 0 } = {}) {
      const d = keyDescriptor(String(rawKey), modifiers);
      const base = {
        key: d.key, code: d.code, windowsVirtualKeyCode: d.vk,
        nativeVirtualKeyCode: d.vk, modifiers: d.modifiers,
      };
      const down = async (type, extra = {}) => send('Input.dispatchKeyEvent', { type, ...base, ...extra });
      if (d.named === 'Enter') {
        await down('keyDown', { text: '\r', unmodifiedText: '\r' });
        await send('Input.dispatchKeyEvent', { type: 'keyUp', ...base });
      } else if (d.named === ' ' || d.named === 'Space') {
        await down('keyDown', { text: ' ', unmodifiedText: ' ' });
        await send('Input.dispatchKeyEvent', { type: 'char', ...base, text: ' ', unmodifiedText: ' ' }).catch(() => {});
        await send('Input.dispatchKeyEvent', { type: 'keyUp', ...base });
      } else if (d.key.length === 1) {
        await down('keyDown', { text: d.key, unmodifiedText: d.key });
        await send('Input.dispatchKeyEvent', { type: 'char', ...base, text: d.key, unmodifiedText: d.key });
        await send('Input.dispatchKeyEvent', { type: 'keyUp', ...base });
      } else if (d.named === 'Tab') {
        // Tab gets its text explicitly: headless Chrome's sequential
        // focus navigation for CDP key events keys off the text.
        await down('keyDown', { text: '\t', unmodifiedText: '\t' });
        await send('Input.dispatchKeyEvent', { type: 'keyUp', ...base });
      } else {
        // Escape, arrows, Home/End, Backspace, ... : a plain keyDown
        // (no text) so the browser performs the native default action
        // and page keydown listeners still fire.
        await down('keyDown');
        await send('Input.dispatchKeyEvent', { type: 'keyUp', ...base });
      }
      return page;
    },

    async typeText(text) {
      await send('Input.insertText', { text: String(text) });
      return page;
    },

    async fill(selector, text) {
      await page.focus(selector);
      await evaluate((sel) => {
        const el = document.querySelector(sel);
        if (el && typeof el.select === 'function') { try { el.select(); } catch { /* ignore */ } }
        return !!el;
      }, selector).catch(() => {});
      await page.press('Backspace').catch(() => {});
      await page.typeText(text);
      return page;
    },

    async emulate({ colorScheme, reducedMotion } = {}) {
      if (colorScheme) state.emulation.colorScheme = colorScheme;
      if (reducedMotion) state.emulation.reducedMotion = reducedMotion;
      await send('Emulation.setEmulatedMedia', {
        media: 'screen',
        features: [
          { name: 'prefers-color-scheme', value: state.emulation.colorScheme },
          { name: 'prefers-reduced-motion', value: state.emulation.reducedMotion },
        ],
      });
      return page;
    },

    async viewport(width, height) {
      state.viewportSize = { width, height };
      await send('Emulation.setDeviceMetricsOverride', {
        width, height, deviceScaleFactor: 1, mobile: false,
      });
      return page;
    },

    async active() {
      return evaluate(() => {
        const el = document.activeElement;
        if (!el || el === document.body) {
          return { tag: el ? el.tagName : null, id: '', className: '', role: null, ariaLabel: null, text: '' };
        }
        return {
          tag: el.tagName,
          id: el.id || '',
          className: String(el.className || ''),
          role: el.getAttribute('role'),
          ariaLabel: el.getAttribute('aria-label'),
          text: (el.textContent || '').trim().slice(0, 200),
        };
      });
    },

    async screenshot(name, { selector } = {}) {
      screenshotTotal += 1;
      // Stable rendering: reduced motion, no transitions/animations/caret,
      // fonts + images settled, two animation frames.
      await page.emulate({ reducedMotion: 'reduce' }).catch(() => {});
      await evaluate(() => {
        let style = document.getElementById('ds-browser-test-style');
        if (!style) {
          style = document.createElement('style');
          style.id = 'ds-browser-test-style';
          style.textContent = '*,*::before,*::after{transition:none!important;animation:none!important;caret-color:transparent!important}';
          document.head.appendChild(style);
        }
        return true;
      }).catch(() => {});
      await evaluate(async () => {
        // Bounded settle: lazy below-fold images may never decode until
        // scrolled near, and rAF can stall in headless — never hang.
        const settle = (async () => {
          if (document.fonts && document.fonts.ready) { try { await document.fonts.ready; } catch { /* ignore */ } }
          await Promise.allSettled([...document.images].map(async (img) => {
            try { if (!img.complete) await img.decode(); } catch { /* ignore */ }
          }));
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
          return 'settled';
        })();
        return Promise.race([settle, new Promise((r) => setTimeout(() => r('timeout'), 4000))]);
      }).catch(() => {});

      let params;
      if (selector) {
        const rect = await evaluate((sel) => {
          const el = document.querySelector(sel);
          if (!el) return null;
          el.scrollIntoView({ block: 'start', inline: 'nearest' });
          const r = el.getBoundingClientRect();
          return {
            x: r.x + window.scrollX, y: r.y + window.scrollY,
            width: r.width, height: r.height,
            scrollX: window.scrollX, scrollY: window.scrollY,
          };
        }, selector);
        if (!rect) throw new Error(`screenshot: no element matches selector: ${selector}`);
        await evaluate(async () => {
          await Promise.race([
            new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))),
            new Promise((r) => setTimeout(r, 2000)),
          ]);
          return true;
        }).catch(() => {});
        // Recompute after settling frames (scroll may have shifted).
        const rect2 = await evaluate((sel) => {
          const el = document.querySelector(sel);
          if (!el) return null;
          const r = el.getBoundingClientRect();
          return { x: r.x + window.scrollX, y: r.y + window.scrollY, width: r.width, height: r.height };
        }, selector);
        const use = rect2 || rect;
        params = {
          format: 'png', fromSurface: true, captureBeyondViewport: true,
          clip: {
            x: Math.floor(use.x), y: Math.floor(use.y),
            width: Math.ceil(use.width), height: Math.ceil(use.height), scale: 1,
          },
        };
      } else {
        await evaluate(() => { window.scrollTo(0, 0); return true; }).catch(() => {});
        await evaluate(async () => {
          await Promise.race([
            new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))),
            new Promise((r) => setTimeout(r, 2000)),
          ]);
          return true;
        }).catch(() => {});
        params = { format: 'png', fromSurface: true, captureBeyondViewport: false };
      }
      const shot = await send('Page.captureScreenshot', params);
      if (!shot.data) throw new Error('screenshot: Page.captureScreenshot returned no data');
      const buf = Buffer.from(shot.data, 'base64');
      const fileName = `${name}-${process.platform}-chrome${chromeMajor}.png`;
      const filePath = path.join(snapshotsDir, fileName);
      if (updateSnapshots) {
        fs.mkdirSync(snapshotsDir, { recursive: true });
        fs.writeFileSync(filePath, buf);
        updatedSnapshots.push({ fileName, bytes: buf.length, sha256: sha256(buf) });
        console.log(`  updated baseline ${fileName} (${buf.length} bytes sha256=${sha256(buf)})`);
        return { filePath, updated: true, bytes: buf.length };
      }
      if (!fs.existsSync(filePath)) {
        throw new Error(`Missing baseline ${path.relative(rootDir, filePath)}; run npm run test:browser:update`);
      }
      const baseline = fs.readFileSync(filePath);
      if (Buffer.compare(baseline, buf) !== 0) {
        const actualPath = path.join(os.tmpdir(), `ds-browser-${fileName.replace(/\.png$/, '')}-actual.png`);
        try { fs.writeFileSync(actualPath, buf); } catch { /* ignore */ }
        throw new Error(
          `Screenshot mismatch for ${fileName}: baseline ${baseline.length} bytes sha256=${sha256(baseline)} vs actual ${buf.length} bytes sha256=${sha256(buf)}. Actual written to ${actualPath}`,
        );
      }
      return { filePath, updated: false, bytes: buf.length };
    },
  };
  return page;
}

async function main() {
  const chromePath = findChrome();
  const { server, port } = await startServer();
  const baseUrl = `http://127.0.0.1:${port}`;
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ds-browser-'));
  let chrome = null;
  let ws = null;
  let client = null;
  let exitCode = 0;

  const cleanup = async () => {
    try { if (ws) ws.close(); } catch { /* ignore */ }
    if (chrome) {
      try { chrome.kill('SIGTERM'); } catch { /* ignore */ }
      await sleep(400);
      try { chrome.kill('SIGKILL'); } catch { /* ignore */ }
    }
    try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch { /* ignore */ }
    await new Promise((r) => { try { server.close(() => r()); } catch { r(); } });
  };
  const onSignal = async (sig) => {
    console.error(`Received ${sig}; cleaning up.`);
    await cleanup();
    process.exit(130);
  };
  process.once('SIGINT', () => { void onSignal('SIGINT'); });
  process.once('SIGTERM', () => { void onSignal('SIGTERM'); });

  try {
    chrome = spawn(chromePath, [
      '--headless=new', '--remote-debugging-port=0',
      `--user-data-dir=${tmpDir}`,
      '--no-first-run', '--no-default-browser-check', '--disable-gpu',
      '--hide-scrollbars', '--disable-extensions', '--disable-background-networking',
      '--disable-sync', '--disable-translate', '--disable-component-update',
      '--disable-default-apps', '--mute-audio', '--window-size=1280,900',
      'about:blank',
    ], { stdio: ['ignore', 'ignore', 'pipe'] });

    const wsUrl = await new Promise((resolve, reject) => {
      let stderrBuf = '';
      const timer = setTimeout(() => reject(new Error(`Timed out waiting for Chrome DevTools endpoint. Stderr so far:\n${stderrBuf}`)), 15000);
      chrome.stderr.on('data', (d) => {
        stderrBuf += d.toString();
        const m = stderrBuf.match(/DevTools listening on (ws:\/\/\S+)/);
        if (m) { clearTimeout(timer); resolve(m[1]); }
      });
      chrome.once('error', (err) => { clearTimeout(timer); reject(err); });
      chrome.once('exit', (code, signal) => {
        clearTimeout(timer);
        reject(new Error(`Chrome exited early (code=${code} signal=${signal}). Stderr:\n${stderrBuf}`));
      });
    });

    ws = new WebSocket(wsUrl);
    await new Promise((resolve, reject) => {
      const t = setTimeout(() => reject(new Error('WebSocket connect timed out')), 10000);
      ws.addEventListener('open', () => { clearTimeout(t); resolve(); }, { once: true });
      ws.addEventListener('error', (e) => { clearTimeout(t); reject(new Error('WebSocket error: ' + String(e && e.message || e))); }, { once: true });
    });
    client = new CdpClient(ws);
    client.onEvent((msg) => {
      if (msg.method === 'Runtime.exceptionThrown' && msg.sessionId) {
        const d = msg.params?.exceptionDetails;
        const text = d?.exception?.description || d?.exception?.value || d?.text || 'uncaught exception';
        const line = d?.location ? ` (${d.location.url || ''}:${d.location.lineNumber}:${d.location.columnNumber})` : '';
        if (!sessionExceptions.has(msg.sessionId)) sessionExceptions.set(msg.sessionId, []);
        sessionExceptions.get(msg.sessionId).push(String(text) + line);
      }
    });

    const version = await client.send('Browser.getVersion', {});
    const product = version.product || '';
    const majorMatch = String(product).match(/\/(\d+)/) || String(product).match(/^(\d+)/);
    chromeMajor = majorMatch ? parseInt(majorMatch[1], 10) : 0;
    console.log(`browser: ${product || 'unknown'} (${chromePath})`);
    console.log(`server: ${baseUrl} serving ${buildDir}`);

    // Load test modules.
    const testFiles = fs.readdirSync(testsDir)
      .filter((f) => f.endsWith('.test.mjs'))
      .sort()
      .map((f) => path.join(testsDir, f));
    if (testFiles.length === 0) throw new Error(`No test modules found in ${testsDir}`);
    const tests = [];
    for (const file of testFiles) {
      const mod = await import(pathToFileURL(file).href);
      const register = mod.default;
      if (typeof register !== 'function') throw new Error(`${file} must export a default register({ test }) function`);
      register({
        test(name, fn) { tests.push({ name, fn, file }); },
      });
    }
    const selected = filter
      ? tests.filter((t) => t.name.toLowerCase().includes(filter.toLowerCase()))
      : tests;
    if (selected.length === 0) {
      console.error(`No tests matched${filter ? ` filter "${filter}"` : ''} (${tests.length} registered).`);
      exitCode = 1;
    }

    let passed = 0;
    let failed = 0;
    for (const t of selected) {
      const started = Date.now();
      let page = null;
      let browserContextId = null;
      let failure = null;
      try {
        const ctx = await client.send('Target.createBrowserContext', { disposeOnDetach: true });
        browserContextId = ctx.browserContextId;
        const target = await client.send('Target.createTarget', { url: 'about:blank', browserContextId });
        const attached = await client.send('Target.attachToTarget', { targetId: target.targetId, flatten: true });
        const sessionId = attached.sessionId;
        sessionExceptions.set(sessionId, []);
        await client.send('Page.enable', {}, sessionId).catch(() => {});
        await client.send('Runtime.enable', {}, sessionId).catch(() => {});
        page = makePage(client, sessionId, baseUrl);
        await page.viewport(1280, 900);
        await page.emulate({ colorScheme: 'light', reducedMotion: 'no-preference' });
        await t.fn(page);
        const exceptions = sessionExceptions.get(sessionId) || [];
        if (exceptions.length > 0) {
          throw new Error(`Uncaught page exceptions (${exceptions.length}):\n${exceptions.map((e) => '  - ' + e).join('\n')}`);
        }
        passed += 1;
        console.log(`PASS ${t.name} (${Date.now() - started}ms)`);
      } catch (err) {
        failed += 1;
        failure = err;
        console.log(`FAIL ${t.name} (${Date.now() - started}ms)`);
        console.log(String(err && err.stack || err).split('\n').map((l) => '  ' + l).join('\n'));
      } finally {
        if (browserContextId) {
          await client.send('Target.disposeBrowserContext', { browserContextId }).catch(() => {});
        }
        if (page) sessionExceptions.delete(page.sessionId);
      }
    }
    console.log(`browser tests: ${passed} passed, ${failed} failed`);
    console.log(`screenshots: ${screenshotTotal} captured${updatedSnapshots.length ? `, ${updatedSnapshots.length} baseline(s) updated` : ''}`);
    for (const u of updatedSnapshots) console.log(`  baseline ${u.fileName} ${u.bytes} bytes sha256=${u.sha256}`);
    if (failed > 0 || selected.length === 0) exitCode = 1;
  } catch (err) {
    console.error(String(err && err.stack || err));
    exitCode = 1;
  } finally {
    await cleanup();
  }
  process.exit(exitCode);
}

main();
