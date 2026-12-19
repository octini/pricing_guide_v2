import { readFileSync } from 'node:fs';

// WCAG 2.x relative-luminance contrast checks, computed from the
// DTCG source so drift between tokens.json and docs fails loudly.
// 80 checks: every semantic foreground/background pair components render,
// resting + hover in both modes — incl. muted/accent-strong on
// paper-raised, inverse paper on ink (homepage band, tooltip), paper on
// status-error-strong (danger-solid hover), and the status pairs — plus
// 32 chart pairs: the 8 data roles (data-1, data-2, data-3, data-neutral,
// data-seq-1..4) on paper and paper-raised in both modes, gated at a
// minimum 3:1 for non-text chart marks (WCAG 1.4.11).
// No transient exceptions: hover must pass.
const tokens = JSON.parse(readFileSync(new URL('../tokens/tokens.json', import.meta.url), 'utf8'));

const prim = (path) => path.split('.').reduce((o, k) => o[k], tokens).$value;
const sem = (mode, name) => {
  const alias = tokens.semantic[mode][name].$value.replace(/[{}]/g, '');
  return prim(alias);
};

const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) =>
    c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const pairs = [
  ['light ink on paper', sem('light', 'ink'), sem('light', 'paper'), 4.5],
  ['dark ink on paper', sem('dark', 'ink'), sem('dark', 'paper'), 4.5],
  ['light ink on paper-raised', sem('light', 'ink'), sem('light', 'paper-raised'), 4.5],
  ['dark ink on paper-raised', sem('dark', 'ink'), sem('dark', 'paper-raised'), 4.5],
  ['light muted on paper', sem('light', 'muted'), sem('light', 'paper'), 4.5],
  ['dark muted on paper', sem('dark', 'muted'), sem('dark', 'paper'), 4.5],
  ['light accent-ink on accent (resting CTA)', sem('light', 'accent-ink'), sem('light', 'accent'), 4.5],
  ['dark accent-ink on accent (resting CTA)', sem('dark', 'accent-ink'), sem('dark', 'accent'), 4.5],
  ['light paper on accent-strong (hover CTA)', sem('light', 'paper'), sem('light', 'accent-strong'), 4.5],
  ['dark paper on accent-strong (hover CTA)', sem('dark', 'paper'), sem('dark', 'accent-strong'), 4.5],
  ['light accent-strong on paper (text, focus, error)', sem('light', 'accent-strong'), sem('light', 'paper'), 4.5],
  ['dark accent-strong on paper (text, focus, error)', sem('dark', 'accent-strong'), sem('dark', 'paper'), 4.5],
  ['light accent-strong on accent-soft (badge, error chip)', sem('light', 'accent-strong'), sem('light', 'accent-soft'), 4.5],
  ['dark accent-strong on accent-soft (badge, error chip)', sem('dark', 'accent-strong'), sem('dark', 'accent-soft'), 4.5],
  ['light accent-ink on support-1', sem('light', 'accent-ink'), sem('light', 'support-1'), 4.5],
  ['dark accent-ink on support-1', sem('dark', 'accent-ink'), sem('dark', 'support-1'), 4.5],
  ['light accent-ink on support-2', sem('light', 'accent-ink'), sem('light', 'support-2'), 4.5],
  ['dark accent-ink on support-2', sem('dark', 'accent-ink'), sem('dark', 'support-2'), 4.5],
  ['light accent-ink on support-1-soft', sem('light', 'accent-ink'), sem('light', 'support-1-soft'), 4.5],
  ['dark accent-ink on support-1-soft', sem('dark', 'accent-ink'), sem('dark', 'support-1-soft'), 4.5],
  ['light accent-ink on support-2-soft', sem('light', 'accent-ink'), sem('light', 'support-2-soft'), 4.5],
  ['dark accent-ink on support-2-soft', sem('dark', 'accent-ink'), sem('dark', 'support-2-soft'), 4.5],
  ['light status-error-strong on paper', sem('light', 'status-error-strong'), sem('light', 'paper'), 4.5],
  ['dark status-error-strong on paper', sem('dark', 'status-error-strong'), sem('dark', 'paper'), 4.5],
  ['light status-error-strong on paper-raised', sem('light', 'status-error-strong'), sem('light', 'paper-raised'), 4.5],
  ['dark status-error-strong on paper-raised', sem('dark', 'status-error-strong'), sem('dark', 'paper-raised'), 4.5],
  ['light status-error-strong on status-error-soft', sem('light', 'status-error-strong'), sem('light', 'status-error-soft'), 4.5],
  ['dark status-error-strong on status-error-soft', sem('dark', 'status-error-strong'), sem('dark', 'status-error-soft'), 4.5],
  ['light paper on status-error (danger-solid)', sem('light', 'paper'), sem('light', 'status-error'), 4.5],
  ['dark paper on status-error (danger-solid)', sem('dark', 'paper'), sem('dark', 'status-error'), 4.5],
  ['light status-warning-strong on paper', sem('light', 'status-warning-strong'), sem('light', 'paper'), 4.5],
  ['dark status-warning-strong on paper', sem('dark', 'status-warning-strong'), sem('dark', 'paper'), 4.5],
  ['light status-warning-strong on paper-raised', sem('light', 'status-warning-strong'), sem('light', 'paper-raised'), 4.5],
  ['dark status-warning-strong on paper-raised', sem('dark', 'status-warning-strong'), sem('dark', 'paper-raised'), 4.5],
  ['light status-warning-strong on status-warning-soft', sem('light', 'status-warning-strong'), sem('light', 'status-warning-soft'), 4.5],
  ['dark status-warning-strong on status-warning-soft', sem('dark', 'status-warning-strong'), sem('dark', 'status-warning-soft'), 4.5],
  ['light accent-ink on status-success-soft', sem('light', 'accent-ink'), sem('light', 'status-success-soft'), 4.5],
  ['dark accent-ink on status-success-soft', sem('dark', 'accent-ink'), sem('dark', 'status-success-soft'), 4.5],
  ['light accent-ink on status-info-soft', sem('light', 'accent-ink'), sem('light', 'status-info-soft'), 4.5],
  ['dark accent-ink on status-info-soft', sem('dark', 'accent-ink'), sem('dark', 'status-info-soft'), 4.5],
  ['light muted on paper-raised', sem('light', 'muted'), sem('light', 'paper-raised'), 4.5],
  ['dark muted on paper-raised', sem('dark', 'muted'), sem('dark', 'paper-raised'), 4.5],
  ['light accent-strong on paper-raised', sem('light', 'accent-strong'), sem('light', 'paper-raised'), 4.5],
  ['dark accent-strong on paper-raised', sem('dark', 'accent-strong'), sem('dark', 'paper-raised'), 4.5],
  ['light paper on ink (inverse band, tooltip)', sem('light', 'paper'), sem('light', 'ink'), 4.5],
  ['dark paper on ink (inverse band, tooltip)', sem('dark', 'paper'), sem('dark', 'ink'), 4.5],
  ['light paper on status-error-strong (danger-solid hover)', sem('light', 'paper'), sem('light', 'status-error-strong'), 4.5],
  ['dark paper on status-error-strong (danger-solid hover)', sem('dark', 'paper'), sem('dark', 'status-error-strong'), 4.5],
];

// Chart data roles: non-text marks need at least 3:1 on paper and
// paper-raised in both modes (WCAG 1.4.11). 8 tokens x 2 surfaces x 2 modes.
for (const mode of ['light', 'dark']) {
  for (const name of ['data-1', 'data-2', 'data-3', 'data-neutral', 'data-seq-1', 'data-seq-2', 'data-seq-3', 'data-seq-4']) {
    pairs.push([`${mode} ${name} on paper`, sem(mode, name), sem(mode, 'paper'), 3]);
    pairs.push([`${mode} ${name} on paper-raised`, sem(mode, name), sem(mode, 'paper-raised'), 3]);
  }
}

let failed = 0;
for (const [name, fg, bg, min] of pairs) {
  const r = ratio(fg, bg);
  const ok = r >= min;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}: ${fg} on ${bg} = ${r.toFixed(2)}:1 (min ${min})`);
  if (!ok) failed += 1;
}
if (failed > 0) process.exit(1);
console.log(`contrast: all ${pairs.length} spot-checks pass AA`);
