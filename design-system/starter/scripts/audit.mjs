// Trio + Punch audit — portable, zero-dependency (Node builtins only).
//
// Scans generated-site sources under src/ (.astro/.css/.js/.mjs/.ts)
// for hard-coded visual literals, raw controls, broken page landmarks,
// broken in-page fragment links, unresolved imports, and motion/
// type-token drift. Pure and portable:
// copy this file into any project and run `node scripts/audit.mjs`.
//
// Disk collection (audit()) skips src/pages/design.astro exactly — the
// design-system lab intentionally shows literal token values and raw
// demo controls — and src/components/demo/ (the quarantined, flag-gated
// Breakout demo, never copied to consuming projects). auditFiles()
// audits whatever files it is given, with no disk access.
//
// Usage:
//   node scripts/audit.mjs [--root <dir>] [--json] [--strict]
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const SOURCE_EXTS = new Set(['.astro', '.css', '.js', '.mjs', '.ts']);
const IGNORED_SEGMENTS = new Set(['node_modules', 'dist', 'build']);
const LAB_PATH = 'src/pages/design.astro';
const DEMO_PREFIX = 'src/components/demo/';
const BASE_PATH = 'src/layouts/Base.astro';

// ---------- path / line helpers (POSIX relative paths throughout) ----------

function toPosix(p) {
  return p.replace(/\\/g, '/');
}

function normalizePath(p) {
  const parts = [];
  for (const seg of p.split('/')) {
    if (seg === '' || seg === '.') continue;
    if (seg === '..') parts.pop();
    else parts.push(seg);
  }
  return parts.join('/');
}

function posixDirname(p) {
  const i = p.lastIndexOf('/');
  return i === -1 ? '' : p.slice(0, i);
}

function lineAt(content, index) {
  let line = 1;
  for (let i = 0; i < index && i < content.length; i++) {
    if (content[i] === '\n') line++;
  }
  return line;
}

// Replace block/HTML comments with spaces (offsets/newlines preserved)
// so declaration scans do not match prose inside comments.
function maskComments(content) {
  return content.replace(/\/\*[\s\S]*?\*\//g, (g) => g.replace(/[^\n]/g, ' '));
}

// Mask fragment attribute values (href="#add-…" and friends, incl.
// braced href={"#…"} / href={'#…'} forms) with same-length spaces so a
// fragment whose first segment looks like a 3-digit hex is not flagged
// as a hard-coded colour. Offsets and line numbers are preserved.
function maskFragmentAttributes(content) {
  return content.replace(
    /\b(?:xlink:href|href|src)\s*=\s*(?:\{\s*)?(["'`])#[\s\S]*?\1(?:\s*\})?/g,
    (g) => g.replace(/[^\n]/g, ' '),
  );
}

function extOf(p) {
  const m = /\.[^./]+$/.exec(p);
  return m ? m[0] : '';
}

// Scan the opening tag starting at `start` (index of '<'), balancing
// braces and quotes so a '>' inside an attribute value does not end it.
function scanOpeningTag(content, start) {
  let quote = null;
  let depth = 0;
  for (let i = start; i < content.length; i++) {
    const ch = content[i];
    if (quote) {
      if (ch === quote && content[i - 1] !== '\\') quote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') quote = ch;
    else if (ch === '{') depth++;
    else if (ch === '}') depth = Math.max(0, depth - 1);
    else if (ch === '>' && depth === 0) return content.slice(start, i + 1);
  }
  return content.slice(start);
}

function findOpeningTags(content, namePattern) {
  const tags = [];
  const re = new RegExp(`<${namePattern}\\b`, 'g');
  let m;
  while ((m = re.exec(content))) {
    tags.push({ text: scanOpeningTag(content, m.index), index: m.index });
    re.lastIndex = m.index + 1;
  }
  return tags;
}

// String literals inside a braced class expression (class:list arrays etc.).
function stringLiterals(expr) {
  const out = [];
  const re = /'([^'\\]*)'|"([^"\\]*)"|`([^`\\]*)`/g;
  let m;
  while ((m = re.exec(expr))) out.push(m[1] ?? m[2] ?? m[3] ?? '');
  return out;
}

// Raw strings assigned to class / className / class:list attributes.
function classAttributeStrings(content) {
  const out = [];
  const re = /(?:class:list|className|class)\s*=\s*/g;
  let m;
  while ((m = re.exec(content))) {
    const i = re.lastIndex;
    const ch = content[i];
    if (ch === '"' || ch === "'" || ch === '`') {
      const end = content.indexOf(ch, i + 1);
      if (end === -1) continue;
      out.push({ value: content.slice(i + 1, end), index: i });
      re.lastIndex = end + 1;
    } else if (ch === '{') {
      let quote = null;
      let depth = 0;
      let end = -1;
      for (let j = i; j < content.length; j++) {
        const c = content[j];
        if (quote) {
          if (c === quote && content[j - 1] !== '\\') quote = null;
        } else if (c === '"' || c === "'" || c === '`') quote = c;
        else if (c === '{') depth++;
        else if (c === '}') {
          depth--;
          if (depth === 0) { end = j; break; }
        }
      }
      if (end === -1) continue;
      const inner = content.slice(i + 1, end);
      for (const lit of stringLiterals(inner)) out.push({ value: lit, index: i });
      re.lastIndex = end + 1;
    }
  }
  return out;
}

// ---------- auditFiles: pure, no disk access ----------

export function auditFiles({ root = process.cwd(), files } = {}) {
  const findings = [];
  const list = (files ?? []).map((f) => ({
    path: normalizePath(toPosix(String(f.path)).replace(/^\.\//, '')),
    content: String(f.content ?? ''),
  }));
  const fileSet = new Set(list.map((f) => f.path));
  const seen = new Set();

  function add(severity, rule, file, index, message) {
    const line = index == null ? 1 : lineAt(file.content, index);
    const key = [severity, rule, file.path, line, message].join('|');
    if (seen.has(key)) return;
    seen.add(key);
    findings.push({ severity, rule, file: file.path, line, message });
  }

  for (const file of list) {
    const { path, content } = file;
    const ext = extOf(path);
    const isPage = path.startsWith('src/pages/') && ext === '.astro';
    const masked = maskComments(content);

    // hard-coded-color (fragment attribute values masked first, so
    // href="#add-…" does not false-positive as a hex colour)
    const colorScan = maskFragmentAttributes(content);
    for (const m of colorScan.matchAll(/#[0-9a-fA-F]{3,8}\b/g)) {
      add('error', 'hard-coded-color', file, m.index,
        `Hard-coded color "${m[0]}" — use semantic tokens (e.g. var(--paper), var(--accent)).`);
    }
    for (const m of colorScan.matchAll(/\b(?:rgba?|hsla?|oklch|oklab)\s*\(/g)) {
      add('error', 'hard-coded-color', file, m.index,
        `Hard-coded color function "${m[0].trim()}" — use semantic tokens.`);
    }

    // arbitrary-value: bracket tokens in class values + any ds: arbitrary token
    for (const { value, index } of classAttributeStrings(content)) {
      for (const token of value.split(/\s+/)) {
        if (token.includes('[') && token.includes(']')) {
          add('error', 'arbitrary-value', file, index,
            `Arbitrary value class "${token}" — use token-backed utilities/classes.`);
        }
      }
    }
    for (const m of content.matchAll(/ds:[a-z0-9-]+-\[[^\]\s"'`}]+\]/g)) {
      add('error', 'arbitrary-value', file, m.index,
        `Arbitrary value "${m[0]}" — use token-backed utilities/classes.`);
    }

    // bare-ms: literal durations in transition/animation declarations
    for (const m of masked.matchAll(/\b(?:transition-duration|transition|animation-duration|animation)\s*:\s*([^;]+)/g)) {
      const value = m[1];
      for (const d of value.matchAll(/\b(\d+(?:\.\d+)?)(ms|s)\b/g)) {
        if (parseFloat(d[1]) > 0) {
          add('error', 'bare-ms', file, m.index,
            `Literal duration "${d[0]}" in "${m[0].split(':')[0].trim()}" — use var(--motion-duration-fast|base|slow).`);
        }
      }
    }

    // raw-type: font-size/line-height/letter-spacing without a type token var
    // (relative scaling/keyword values are allowed; absolute px/rem etc. are not)
    for (const m of masked.matchAll(/(font-size|line-height|letter-spacing)\s*:\s*([^;}\n]+)/g)) {
      if (!m[2].includes('var(--type-') && !/^\s*([\d.]+(?:em|%)|inherit|normal|unset|initial|smaller|larger)\s*$/.test(m[2])) {
        add('error', 'raw-type', file, m.index,
          `"${m[1]}: ${m[2].trim()}" does not use a type token — use var(--type-*).`);
      }
    }

    // reduced-motion: transition/animation without a reduced-motion guard
    if ((ext === '.astro' || ext === '.css') && !content.includes('prefers-reduced-motion')) {
      const m = /\b(?:transition-property|transition-duration|transition|animation-duration|animation)\s*:/.exec(masked);
      if (m) {
        add('error', 'reduced-motion', file, m.index,
          `Motion declared without a prefers-reduced-motion guard in this file — add @media (prefers-reduced-motion: reduce).`);
      }
    }

    // image-alt: every <img>/<Image> needs an alt attribute (alt="" = decorative)
    if (ext === '.astro') {
      for (const tag of findOpeningTags(content, '(?:img|Image)')) {
        if (!/\balt\s*=/.test(tag.text)) {
          add('error', 'image-alt', file, tag.index,
            `<${/(img|Image)/.exec(tag.text)[1]}> without alt — add descriptive alt, or alt="" for decorative.`);
        }
      }
    }

    // unresolved-import: relative imports in .astro files must resolve
    if (ext === '.astro') {
      const re = /import\s+(?:[^'";]+?\s+from\s+)?['"](\.[^'"]+)['"]/g;
      let m;
      while ((m = re.exec(content))) {
        const spec = m[1];
        const target = normalizePath(`${posixDirname(path)}/${spec}`);
        const candidates = [target, `${target}.astro`, `${target}.css`, `${target}.js`,
          `${target}.mjs`, `${target}.ts`, `${target}/index.astro`];
        if (!candidates.some((c) => fileSet.has(c))) {
          add('error', 'unresolved-import', file, m.index,
            `Unresolved import "${spec}" (resolves to ${target}) — point it at an existing file under src/.`);
        }
      }
    }

    // page rules
    if (isPage) {
      for (const m of content.matchAll(/<(button|input|select|textarea)\b/g)) {
        add('error', 'raw-control', file, m.index,
          `Raw <${m[1]}> control in a page — use the system UI components (Button/Input/Select/Textarea).`);
      }

      const hasBaseImport = /import\s+Base\b/.test(content);
      const baseTags = findOpeningTags(content, 'Base');
      if (!hasBaseImport || baseTags.length === 0) {
        add('error', 'page-base', file, baseTags[0]?.index ?? 0,
          `Page must import Base and render <Base … title="…"> via src/layouts/Base.astro.`);
      } else {
        const tag = baseTags[0].text;
        if (!/\btitle\s*=/.test(tag)) {
          add('error', 'page-title', file, baseTags[0].index,
            `<Base> without a title — pass a unique title to Base (title="…").`);
        }
      }

      const missingLandmarks = [];
      if (!/<Header\b/.test(content)) missingLandmarks.push('<Header>');
      if (!/<Footer(?:Columns)?\b/.test(content)) missingLandmarks.push('<Footer> or <FooterColumns>');
      if (missingLandmarks.length > 0) {
        add('error', 'page-landmarks', file, 0,
          `Page is missing landmark(s): ${missingLandmarks.join(', ')} — include Header and Footer landmarks.`);
      }

      const mains = findOpeningTags(content, 'main');
      const goodMain = mains.some((t) =>
        /\bid\s*=\s*["']main-content["']/.test(t.text) && /\btabindex\s*=\s*["']-1["']/.test(t.text));
      if (!goodMain) {
        add('error', 'page-main', file, mains[0]?.index ?? 0,
          `Page <main> must have id="main-content" and tabindex="-1".`);
      }

      let h1Count = 0;
      const h1Index = content.search(/<h1\b/);
      h1Count += (content.match(/<h1\b/g) ?? []).length;
      h1Count += (content.match(/<PageHeader\b/g) ?? []).length;
      for (const hero of findOpeningTags(content, '(?:HeroSplit|HeroStatement)')) {
        const lvl = /headingLevel\s*=\s*(?:\{\s*(\d+)\s*\}|["'](\d+)["']|(\d+))/.exec(hero.text);
        const value = lvl ? Number(lvl[1] ?? lvl[2] ?? lvl[3]) : null;
        if (value !== 2 && value !== 3) h1Count++;
      }
      for (const err of findOpeningTags(content, 'ErrorState')) {
        const lvl = /headingLevel\s*=\s*(?:\{\s*(\d+)\s*\}|["'](\d+)["']|(\d+))/.exec(err.text);
        const value = lvl ? Number(lvl[1] ?? lvl[2] ?? lvl[3]) : null;
        if (value === 1) h1Count++;
      }
      if (h1Count !== 1) {
        add('error', 'page-h1', file, h1Index === -1 ? 0 : h1Index,
          `Page must have exactly one h1 source (<h1>, <PageHeader>, a hero at headingLevel 1, or ErrorState at headingLevel 1); found ${h1Count}.`);
      }

      const cardCount = (content.match(/<Card\b/g) ?? []).length;
      if (cardCount >= 3 && !/data-voice\s*=\s*["']quiet["']/.test(content)) {
        add('warning', 'quiet-wrapper', file, content.search(/<Card\b/),
          `Page renders ${cardCount} <Card> elements with no data-voice="quiet" — wrap calm/dense card groups in data-voice="quiet".`);
      }

      // broken-anchor: static fragment links (href="#id") must have a
      // matching id in the same page source (component props included);
      // one warning per missing fragment. Plain href="#" and dynamic
      // href expressions are ignored.
      const pageIds = new Set();
      for (const m of content.matchAll(/\bid\s*=\s*(["'])([^"'\s]+)\1/g)) pageIds.add(m[2]);
      for (const m of content.matchAll(/\bid\s*=\s*\{\s*(["'`])([^"'`]+)\1\s*\}/g)) pageIds.add(m[2]);
      const reportedFragments = new Set();
      for (const m of content.matchAll(/\bhref\s*=\s*(["'])#([A-Za-z][\w:-]*)\1/g)) {
        const fragment = m[2];
        if (pageIds.has(fragment) || reportedFragments.has(fragment)) continue;
        reportedFragments.add(fragment);
        add('warning', 'broken-anchor', file, m.index,
          `Fragment link "#${fragment}" has no matching id in this page.`);
      }
    }
  }

  // base-shell: the layout every page renders through
  const base = list.find((f) => f.path === BASE_PATH);
  if (!base) {
    findings.push({
      severity: 'error', rule: 'base-shell', file: BASE_PATH, line: 1,
      message: `Missing ${BASE_PATH} — every page must render through Base.`,
    });
  } else {
    const checks = [
      ['ds-skip-link', base.content.includes('ds-skip-link'), 'skip link (ds-skip-link)'],
      ['href="#main-content"', /href\s*=\s*["']#main-content["']/.test(base.content), 'skip link href="#main-content"'],
      ['theme.css import', base.content.includes('theme.css'), 'theme.css import'],
      ['<html lang=>', /<html\b[^>]*\blang\s*=/.test(base.content), '<html> with lang='],
      ['<slot', /<slot\b/.test(base.content), '<slot>'],
    ];
    for (const [, ok, label] of checks) {
      if (!ok) {
        findings.push({
          severity: 'error', rule: 'base-shell', file: BASE_PATH, line: 1,
          message: `Base.astro is missing its ${label}.`,
        });
      }
    }
  }

  findings.sort((a, b) =>
    a.file.localeCompare(b.file) || a.line - b.line ||
    a.rule.localeCompare(b.rule) || a.message.localeCompare(b.message));

  const byRule = {};
  let errors = 0;
  let warnings = 0;
  for (const f of findings) {
    byRule[f.rule] = (byRule[f.rule] ?? 0) + 1;
    if (f.severity === 'error') errors++;
    else warnings++;
  }

  return {
    ok: errors === 0,
    root: resolve(root),
    filesScanned: list.length,
    findings,
    summary: { errors, warnings, byRule },
  };
}

// ---------- audit: collect sources from disk under <root>/src ----------

function collectFiles(dirAbs, dirRel, out) {
  let entries;
  try {
    entries = readdirSync(dirAbs, { withFileTypes: true });
  } catch {
    return out;
  }
  entries.sort((a, b) => a.name.localeCompare(b.name));
  for (const entry of entries) {
    if (IGNORED_SEGMENTS.has(entry.name)) continue;
    const rel = `${dirRel}/${entry.name}`;
    if (entry.isDirectory()) collectFiles(join(dirAbs, entry.name), rel, out);
    else if (entry.isFile() && SOURCE_EXTS.has(extOf(entry.name))) out.push(rel);
  }
  return out;
}

export function audit({ root = process.cwd() } = {}) {
  const rootAbs = resolve(root);
  const collected = collectFiles(join(rootAbs, 'src'), 'src', [])
    .filter((p) => p !== LAB_PATH && !p.startsWith(DEMO_PREFIX))
    .sort();
  const files = collected.map((p) => ({
    path: p,
    content: readFileSync(join(rootAbs, p), 'utf8'),
  }));
  return auditFiles({ root: rootAbs, files });
}

// ---------- CLI (only when invoked directly) ----------

const USAGE = `Usage: node scripts/audit.mjs [options]

Trio + Punch audit: token, landmark, import, and motion checks over src/.

Options:
  --root <dir>   Project root to scan (default: current directory)
  --root=<dir>   Same, equals form
  --json         Print only pretty JSON
  --strict       Warnings also fail (exit 1)
  --help         Show this usage and exit 0`;

function main(argv) {
  let root = process.cwd();
  let json = false;
  let strict = false;
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      console.log(USAGE);
      return 0;
    } else if (arg === '--json') json = true;
    else if (arg === '--strict') strict = true;
    else if (arg === '--root') {
      const next = argv[i + 1];
      if (!next || next.startsWith('--')) {
        console.error('Missing value for --root');
        console.error(USAGE);
        return 2;
      }
      root = next;
      i++;
    } else if (arg.startsWith('--root=')) {
      root = arg.slice('--root='.length);
      if (!root) {
        console.error('Missing value for --root');
        console.error(USAGE);
        return 2;
      }
    } else {
      console.error(`Unknown argument: ${arg}`);
      console.error(USAGE);
      return 2;
    }
  }

  const result = audit({ root });
  const failed = result.summary.errors > 0 || (strict && result.summary.warnings > 0);

  if (json) {
    console.log(JSON.stringify(result, null, 2));
  } else {
    console.log(`Trio + Punch audit · ${result.root}`);
    console.log(`Scanned ${result.filesScanned} files under src`);
    for (const f of result.findings) {
      const label = (f.severity === 'error' ? 'ERROR' : 'WARN').padEnd(5);
      console.log(`${label}  ${f.file}:${f.line}  [${f.rule}] ${f.message}`);
    }
    console.log(
      `${result.summary.errors} error(s), ${result.summary.warnings} warning(s) in ${result.filesScanned} files — ${failed ? 'FAIL' : 'PASS'}`,
    );
  }
  return failed ? 1 : 0;
}

const invokedDirectly =
  process.argv[1] &&
  pathToFileURL(resolve(process.argv[1])).href === import.meta.url;

if (invokedDirectly) {
  process.exitCode = main(process.argv.slice(2));
}
