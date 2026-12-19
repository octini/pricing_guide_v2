import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { compile } from 'tailwindcss';
import { audit, auditFiles } from './audit.mjs';

// Fresh-import smoke: compiles src/styles/theme.css exactly as a Layout
// would import it and asserts the token-mapped utilities materialize,
// including the trio support fills and both component voices. Also
// asserts the v1.2 motion scale in dist/tokens.css, the theme.css
// reduced-motion safety net, and no bare ms durations in components.
const require = createRequire(import.meta.url);
const entry = require.resolve('./src/styles/theme.css'.replace('./', '../'));
const base = dirname(entry);
const css = readFileSync(entry, 'utf8');

async function loadStylesheet(id, from) {
  const specifier = id === 'tailwindcss' ? 'tailwindcss/index.css' : id;
  const path = specifier.startsWith('.') ? resolve(from, specifier) : require.resolve(specifier, { paths: [from] });
  return { content: readFileSync(path, 'utf8'), base: dirname(path), path };
}

const { build } = await compile(css, { base, loadStylesheet });
const out = build([
  'ds:bg-paper',
  'ds:text-ink',
  'ds:bg-accent',
  'ds:bg-support-1',
  'ds:bg-support-2',
  'ds:rounded-card',
  'ds:rounded-punch',
  'ds:shadow-soft',
  'ds:font-display',
  'ds:border-border',
  'ds:tabular-nums',
  'ds:text-display',
  'ds:text-h1',
  'ds:text-h2',
  'ds:text-h3',
  'ds:text-body',
  'ds:text-body-sm',
  'ds:text-caption',
  'ds:text-eyebrow',
  'ds:max-w-prose',
  'ds:max-w-lede',
  'ds:bg-status-error-soft',
  'ds:text-status-error-strong',
  'ds:bg-status-warning-soft',
  'ds:bg-status-success-soft',
  'ds:bg-status-info-soft',
  'ds:md:col-span-8',
  'ds:grid-cols-12',
  'ds:bg-data-1',
  'ds:bg-data-2',
  'ds:bg-data-3',
  'ds:bg-data-neutral',
  'ds:bg-data-seq-1',
  'ds:bg-data-seq-4',
  'ds:fill-data-2',
  'ds:stroke-data-3',
]);

const bs = String.fromCharCode(92);
const buttonSrc = readFileSync(new URL('../src/components/ui/Button.astro', import.meta.url), 'utf8');
const cardSrc = readFileSync(new URL('../src/components/ui/Card.astro', import.meta.url), 'utf8');
const badgeSrc = readFileSync(new URL('../src/components/ui/Badge.astro', import.meta.url), 'utf8');
const baseSrc = readFileSync(new URL('../src/layouts/Base.astro', import.meta.url), 'utf8');
const designSrc = readFileSync(new URL('../src/pages/design.astro', import.meta.url), 'utf8');
const homepageSrc = readFileSync(new URL('../src/pages/index.astro', import.meta.url), 'utf8');
const tabsSrc = readFileSync(new URL('../src/components/ui/Tabs.astro', import.meta.url), 'utf8');
const accordionSrc = readFileSync(new URL('../src/components/ui/Accordion.astro', import.meta.url), 'utf8');
const breadcrumbsSrc = readFileSync(new URL('../src/components/patterns/Breadcrumbs.astro', import.meta.url), 'utf8');
const paginationSrc = readFileSync(new URL('../src/components/ui/Pagination.astro', import.meta.url), 'utf8');
const toastSrc = readFileSync(new URL('../src/components/ui/Toast.astro', import.meta.url), 'utf8');
const menuSrc = readFileSync(new URL('../src/components/ui/Menu.astro', import.meta.url), 'utf8');
const inputSrc = readFileSync(new URL('../src/components/ui/Input.astro', import.meta.url), 'utf8');
const textareaSrc = readFileSync(new URL('../src/components/ui/Textarea.astro', import.meta.url), 'utf8');
const selectSrc = readFileSync(new URL('../src/components/ui/Select.astro', import.meta.url), 'utf8');
const authSrc = readFileSync(new URL('../src/components/patterns/AuthForm.astro', import.meta.url), 'utf8');
const headerSrc = readFileSync(new URL('../src/components/patterns/Header.astro', import.meta.url), 'utf8');
const footerSrc = readFileSync(new URL('../src/components/patterns/Footer.astro', import.meta.url), 'utf8');
const pageHeaderSrc = readFileSync(new URL('../src/components/patterns/PageHeader.astro', import.meta.url), 'utf8');
const modalSrc = readFileSync(new URL('../src/components/ui/Modal.astro', import.meta.url), 'utf8');
const errorStateSrc = readFileSync(new URL('../src/components/patterns/ErrorState.astro', import.meta.url), 'utf8');
const iconSrc = readFileSync(new URL('../src/components/ui/Icon.astro', import.meta.url), 'utf8');
const tooltipSrc = readFileSync(new URL('../src/components/ui/Tooltip.astro', import.meta.url), 'utf8');
const playbookSrc = readFileSync(new URL('../AGENT_PLAYBOOK.md', import.meta.url), 'utf8');
// Hidden skip-link rule = from the .ds-skip-link selector up to its :focus rule.
const skipRule = css.slice(css.indexOf('.ds-skip-link'), css.indexOf('.ds-skip-link:focus'));
// Quiet block = everything from the first [data-voice selector to the end
// of the components layer. It must carry zero punch tokens.
const quietBlock = css.slice(css.indexOf('[data-voice="quiet"]'));
const punchTokens = ['3px 3px 0', '2px 2px 0', 'solid var(--ink)'];
const quietStart = designSrc.indexOf('data-lab="quiet-voice"');
const quietEnd = quietStart >= 0 ? designSrc.indexOf('</section>', quietStart) : -1;
const quietSection = quietStart >= 0 && quietEnd > quietStart ? designSrc.slice(quietStart, quietEnd) : '';
const tokensCss = readFileSync(new URL('../dist/tokens.css', import.meta.url), 'utf8');
const rmIndex = css.indexOf('@media (prefers-reduced-motion: reduce)');
const rmBlock = rmIndex >= 0 ? css.slice(rmIndex) : '';
const componentFiles = [];
function collect(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = new URL(entry.name, dir);
    if (entry.isDirectory()) collect(p);
    else if (entry.name.endsWith('.astro')) componentFiles.push(p);
  }
}
collect(new URL('../src/components/ui/', import.meta.url));
collect(new URL('../src/components/patterns/', import.meta.url));
const bareMsRe = /transition(?:-duration)?\s*:[^;]*\d+(?:\.\d+)?ms/;
const noBareMs = componentFiles.every((f) => !bareMsRe.test(readFileSync(f, 'utf8')));
const rawTypeDecl = /(?:font-size|line-height|letter-spacing):\s*([^\s;]+)/g;
const noRawType = componentFiles.every((f) => {
  const src = readFileSync(f, 'utf8');
  return [...src.matchAll(rawTypeDecl)].every((m) => m[1].startsWith('var(--type-'));
});

// Starter kit: canonical copies in starter/ must match byte-for-byte.
// Manifest mirrors scripts/sync-starter.mjs (50 single files + every
// file under src/components/ui, src/components/patterns, and
// src/sections plus the generated docs/components agent cards).
const repoRootUrl = new URL('../', import.meta.url);
const starterRootUrl = new URL('../starter/', import.meta.url);
function readRepo(rel) {
  return readFileSync(new URL(rel, repoRootUrl));
}
function readStarter(rel) {
  return readFileSync(new URL(rel, starterRootUrl));
}
const starterSingleFiles = [
  'tokens/tokens.json',
  'dist/tokens.css',
  'sd.config.js',
  'astro.config.mjs',
  'scripts/assemble-tokens.mjs',
  'scripts/contrast.mjs',
  'scripts/audit.mjs',
  'docs/definition-of-done.md',
  'docs/governance.md',
  'docs/browser-tests.md',
  'src/styles/theme.css',
  'src/layouts/Base.astro',
  'components.json',
  'AGENT_PLAYBOOK.md',
  'DESIGN.md',
  'VERSION',
  'docs/principles.md',
  'docs/accessibility.md',
  'docs/content-voice.md',
  'docs/icons.md',
  'docs/navigation.md',
  'docs/table.md',
  'docs/brand.md',
  'docs/imagery.md',
  'docs/data-viz.md',
  'public/favicon.svg',
  'public/favicon.ico',
  'public/apple-touch-icon.png',
  'public/icon-192.png',
  'public/icon-512.png',
  'public/icon-maskable-512.png',
  'public/site.webmanifest',
  'public/og-card.svg',
  'public/og-card.png',
  'docs/changelog.md',
  'docs/forms.md',
  'docs/loading.md',
  'docs/alerts.md',
  'docs/theming.md',
  'src/pages/templates/marketing.astro',
  'docs/templates/marketing-landing.md',
  'src/pages/templates/content.astro',
  'docs/templates/content-guide.md',
  'src/pages/templates/form.astro',
  'docs/templates/form-guide.md',
  'src/pages/templates/data-list.astro',
  'docs/templates/data-list-guide.md',
  'src/pages/templates/404.astro',
  'docs/templates/404-guide.md',
  'docs/content-primitives.md',
];
const starterComponentFiles = [];
function collectStarterComponents(dirRel) {
  for (const entry of readdirSync(new URL(`${dirRel}/`, repoRootUrl), { withFileTypes: true })) {
    const rel = `${dirRel}/${entry.name}`;
    if (entry.isDirectory()) collectStarterComponents(rel);
    else if (entry.isFile()) starterComponentFiles.push(rel);
  }
}
collectStarterComponents('src/components/ui');
collectStarterComponents('src/components/patterns');
collectStarterComponents('src/sections');
collectStarterComponents('docs/components');
const starterManifest = [...starterSingleFiles, ...starterComponentFiles];
const starterParityOk = starterManifest.every((rel) => {
  try {
    return readRepo(rel).equals(readStarter(rel));
  } catch {
    return false;
  }
});
const starterPkg = JSON.parse(readStarter('package.json').toString('utf8'));
const starterPkgDeps = { ...starterPkg.dependencies, ...starterPkg.devDependencies };
const starterRequiredFiles = [
  'README.md',
  '.gitignore',
  'package.json',
  'src/pages/index.astro',
  'src/pages/guide.astro',
  'src/pages/contact.astro',
  'docs/principles.md',
  'docs/accessibility.md',
  'docs/content-voice.md',
  'docs/governance.md',
  'docs/browser-tests.md',
  'docs/icons.md',
  'docs/navigation.md',
  'docs/table.md',
  'docs/components/table.md',
  'docs/changelog.md',
  'docs/forms.md',
  'AGENT_PLAYBOOK.md',
  'DESIGN.md',
  'VERSION',
  'tokens/tokens.json',
  'dist/tokens.css',
  'components.json',
  'src/components/ui/Checkbox.astro',
  'src/components/ui/RadioGroup.astro',
  'src/components/ui/Switch.astro',
  'src/components/ui/Spinner.astro',
  'src/components/ui/Skeleton.astro',
  'src/components/ui/Progress.astro',
  'docs/loading.md',
  'src/components/ui/Alert.astro',
  'src/components/ui/ThemeToggle.astro',
  'docs/theming.md',
  'docs/components/theme-toggle.md',
  'docs/alerts.md',
  'docs/components/alert.md',
  'docs/components/button.md',
  'docs/components/header.md',
  'docs/components/icon.md',
  'docs/components/checkbox.md',
  'docs/components/radio-group.md',
  'docs/components/switch.md',
  'docs/components/spinner.md',
  'docs/components/skeleton.md',
  'docs/components/progress.md',
  'src/sections/HeroSplit.astro',
  'docs/components/hero-split.md',
  'src/pages/templates/marketing.astro',
  'docs/templates/marketing-landing.md',
  'src/pages/templates/content.astro',
  'docs/templates/content-guide.md',
  'src/pages/templates/form.astro',
  'docs/templates/form-guide.md',
  'src/pages/templates/data-list.astro',
  'docs/templates/data-list-guide.md',
  'src/pages/templates/404.astro',
  'docs/templates/404-guide.md',
  'scripts/audit.mjs',
  'docs/definition-of-done.md',
  'docs/brand.md',
  'docs/imagery.md',
  'docs/data-viz.md',
  'public/favicon.svg',
  'public/favicon.ico',
  'public/apple-touch-icon.png',
  'public/icon-192.png',
  'public/icon-512.png',
  'public/icon-maskable-512.png',
  'public/site.webmanifest',
  'public/og-card.svg',
  'public/og-card.png',
  'docs/content-primitives.md',
  'src/components/ui/Avatar.astro',
  'src/components/ui/Divider.astro',
  'src/components/ui/Figure.astro',
];
const starterFilesOk = starterRequiredFiles.every((rel) => existsSync(new URL(rel, starterRootUrl)));
const starterPageSrcs = ['src/pages/index.astro', 'src/pages/guide.astro', 'src/pages/contact.astro'].map((rel) =>
  readStarter(rel).toString('utf8'),
);
const starterPagesOk = starterPageSrcs.every((src) => {
  return (
    src.includes('import Base') &&
    src.includes('import Header') &&
    src.includes('import Footer') &&
    src.includes('import PageHeader') &&
    src.includes('id="main-content"') &&
    src.includes('tabindex="-1"') &&
    !src.includes('data-lab') &&
    !src.includes('components/demo') &&
    !src.includes('src/pages/design') &&
    !src.includes('http://') &&
    !src.includes('https://') &&
    !/#[0-9a-fA-F]{3,8}\b/.test(src) &&
    !/(?:font-size|line-height|letter-spacing)\s*:/.test(src) &&
    !bareMsRe.test(src) &&
    /ds-container|ds-section|ds-grid|ds-stack/.test(src)
  );
});
const rootReadmeSrc = readRepo('README.md').toString('utf8');
const starterReadmeSrc = readStarter('README.md').toString('utf8');

// Component catalog: components.json is generated from
// catalog/components.meta.json + the Props parsed out of each Astro
// source by scripts/build-catalog.mjs. These helpers re-parse the
// sources independently so the manifest cannot drift from the code.
const catalog = JSON.parse(readRepo('components.json').toString('utf8'));
const catalogCategoryDirs = { ui: 'src/components/ui', pattern: 'src/components/patterns', section: 'src/sections' };
function catalogSlug(name) {
  return name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2').toLowerCase();
}
function parseSourceProps(srcText) {
  const m = /export\s+interface\s+Props\s*\{/.exec(srcText);
  if (!m) return [];
  let depth = 0;
  let start = -1;
  let body = null;
  for (let i = m.index; i < srcText.length; i += 1) {
    const ch = srcText[i];
    const next = srcText[i + 1] ?? '';
    if (ch === '/' && next === '/') { const e = srcText.indexOf('\n', i); i = e === -1 ? srcText.length : e; continue; }
    if (ch === '/' && next === '*') { const e = srcText.indexOf('*/', i + 2); i = e === -1 ? srcText.length : e + 1; continue; }
    if (ch === "'" || ch === '"' || ch === '`') { i += 1; while (i < srcText.length && srcText[i] !== ch) { if (srcText[i] === '\\') i += 1; i += 1; } continue; }
    if (ch === '{') { if (depth === 0) start = i; depth += 1; }
    else if (ch === '}') { depth -= 1; if (depth === 0) { body = srcText.slice(start + 1, i); break; } }
  }
  if (body === null) return [];
  const members = [];
  let current = '';
  let d = 0;
  for (let i = 0; i < body.length; i += 1) {
    const ch = body[i];
    const next = body[i + 1] ?? '';
    if (ch === '/' && next === '/') { const e = body.indexOf('\n', i); i = e === -1 ? body.length : e; current += '\n'; continue; }
    if (ch === '/' && next === '*') { const e = body.indexOf('*/', i + 2); i = e === -1 ? body.length : e + 1; current += ' '; continue; }
    if (ch === "'" || ch === '"' || ch === '`') { current += ch; i += 1; while (i < body.length && body[i] !== ch) { if (body[i] === '\\') { current += body[i]; i += 1; } current += body[i] ?? ''; i += 1; } current += ch; continue; }
    if (ch === '{' || ch === '[' || ch === '(') d += 1;
    if (ch === '}' || ch === ']' || ch === ')') d -= 1;
    if (ch === ';' && d === 0) { if (current.trim()) members.push(current); current = ''; continue; }
    current += ch;
  }
  if (current.trim()) members.push(current);
  const props = [];
  for (const member of members) {
    const text = member.trim();
    if (!text || text.startsWith('[')) continue;
    const pm = /^([A-Za-z_$][\w$]*)(\?)?\s*:\s*([\s\S]+)$/.exec(text);
    if (!pm) continue;
    props.push({ name: pm[1], type: pm[3].trim().replace(/\s+/g, ' '), required: !pm[2] });
  }
  return props;
}
const catalogSourceNames = new Set();
for (const dir of ['src/components/ui', 'src/components/patterns', 'src/sections']) {
  for (const f of readdirSync(new URL(`${dir}/`, repoRootUrl))) {
    if (f.endsWith('.astro')) catalogSourceNames.add(f.slice(0, -'.astro'.length));
  }
}
const catalogEntries = Array.isArray(catalog.components) ? catalog.components : [];
const catalogNames = new Set(catalogEntries.map((c) => c.name));
const catalogCoverageOk =
  catalog.schemaVersion === 1 &&
  catalog.system === 'Trio + Punch' &&
  catalog.systemVersion === readRepo('VERSION').toString('utf8').trim() &&
  catalogEntries.length === 44 &&
  catalogEntries.length === catalogSourceNames.size &&
  [...catalogSourceNames].every((n) => catalogNames.has(n)) &&
  [...catalogNames].every((n) => catalogSourceNames.has(n));
const catalogStructureOk = catalogEntries.every((c) => {
  const dir = catalogCategoryDirs[c.category];
  if (!dir || !c.slug || c.slug !== catalogSlug(c.name)) return false;
  const relDir = dir.replace(/^src\//, '');
  if (c.importPath !== `${dir}/${c.name}.astro`) return false;
  if (c.importStatement !== `import ${c.name} from '../${relDir}/${c.name}.astro';`) return false;
  if (typeof c.summary !== 'string' || !c.summary.trim()) return false;
  if (!Array.isArray(c.props)) return false;
  for (const key of ['slots', 'events', 'variants', 'states', 'tokens', 'accessibility', 'useFor', 'avoid']) {
    if (!Array.isArray(c[key])) return false;
  }
  if (c.variants.length === 0 || c.states.length === 0 || c.tokens.length === 0 || c.accessibility.length === 0 || c.useFor.length === 0 || c.avoid.length === 0) return false;
  if (!c.avoid.every((a) => typeof a.instead === 'string' && a.instead && typeof a.reason === 'string' && a.reason)) return false;
  if (c.tokens.some((t) => typeof t !== 'string' || !t || t.includes('#'))) return false;
  if (typeof c.example !== 'string' || !c.example.includes(`../${relDir}/${c.name}.astro`)) return false;
  if (c.agentCard !== `docs/components/${c.slug}.md`) return false;
  try {
    const card = readRepo(c.agentCard).toString('utf8');
    return card.includes(`# ${c.name}`) && card.includes(c.importPath) && card.includes('## Props') && card.includes('## Avoid') && card.includes('## Example');
  } catch { return false; }
});
const catalogPropsOk = catalogEntries.every((c) => {
  try {
    const expected = parseSourceProps(readRepo(c.importPath).toString('utf8'));
    return JSON.stringify(expected) === JSON.stringify(c.props);
  } catch { return false; }
});
const catalogCardHeadings = ['## Props', '## Slots', '## Variants', '## States', '## Events', '## Tokens', '## Accessibility', '## Use for', '## Avoid — use instead', '## Example'];
const catalogCardFiles = readdirSync(new URL('docs/components/', repoRootUrl)).filter((f) => f.endsWith('.md')).sort();
const catalogCardsOk =
  catalogCardFiles.length === 44 &&
  JSON.stringify(catalogCardFiles) === JSON.stringify(catalogEntries.map((c) => `${c.slug}.md`).sort()) &&
  catalogEntries.every((c) => {
    try {
      const card = readRepo(c.agentCard).toString('utf8');
      return catalogCardHeadings.every((h) => card.includes(h)) && !card.includes('TODO') && !card.includes('TBD') && !/lorem/i.test(card);
    } catch { return false; }
  }) &&
  (catalogEntries.find((c) => c.name === 'Toast')?.events ?? []).join(' ').includes('ds:toast') &&
  (catalogEntries.find((c) => c.name === 'Menu')?.events ?? []).join(' ').includes('ds:menu-select') &&
  (catalogEntries.find((c) => c.name === 'Tooltip')?.accessibility ?? []).join(' ').includes('aria-describedby');
const catalogDocsOk =
  ['components.json', 'docs/components', 'catalog:build', 'catalog:check'].every((s) => rootReadmeSrc.includes(s)) &&
  playbookSrc.includes('components.json') && playbookSrc.includes('docs/components') &&
  starterReadmeSrc.includes('components.json') && starterReadmeSrc.includes('docs/components');

// Section recipes: 10 static compositions in src/sections/ built only
// from existing primitives/tokens. Each carries a data-recipe marker;
// none may carry its own JS, images, external URLs, hard hex, raw type
// declarations, bare ms durations, or custom animation.
const sectionNames = ['HeroSplit', 'HeroStatement', 'FeatureRows', 'QuoteSection', 'StatsStrip', 'PricingPlans', 'FaqSection', 'FormCta', 'CtaBand', 'FooterColumns'];
const sectionRecipes = Object.fromEntries(sectionNames.map((name) => {
  try { return [name, readRepo(`src/sections/${name}.astro`).toString('utf8')]; } catch { return [name, '']; }
}));
const sectionRecipeIds = { HeroSplit: 'hero-split', HeroStatement: 'hero-statement', FeatureRows: 'feature-rows', QuoteSection: 'quote-section', StatsStrip: 'stats-strip', PricingPlans: 'pricing-plans', FaqSection: 'faq-section', FormCta: 'form-cta', CtaBand: 'cta-band', FooterColumns: 'footer-columns' };
const sectionKeywords = {
  HeroSplit: ['<slot name="visual" />', 'headingLevel', 'Button', 'ds-type-display'],
  HeroStatement: ['facts', 'Button', 'ds-hero-statement'],
  FeatureRows: ['FeatureItem', 'ds-features__row', '<h3', 'items'],
  QuoteSection: ['<blockquote', '<figcaption', 'quote'],
  StatsStrip: ['tabular-nums', 'StatItem', 'items'],
  PricingPlans: ['data-voice', 'recommended', 'Badge', 'Card', 'tabular-nums', 'Recommended'],
  FaqSection: ["voice === 'quiet'", 'data-voice', '<slot'],
  FormCta: ['Input', 'Textarea', 'Button', 'action', 'method="post"', 'label="Email address"', 'required', 'type="submit"'],
  CtaBand: ['var(--ink)', 'var(--paper)', 'outline-color: var(--paper)', 'primaryLabel', 'secondaryLabel'],
  FooterColumns: ['<footer', 'columns', 'aria-label={column.title}', 'links'],
};
const sectionRecipesOk = sectionNames.every((name) => {
  const src = sectionRecipes[name];
  return src.length > 0 &&
    src.includes(`data-recipe="${sectionRecipeIds[name]}"`) &&
    sectionKeywords[name].every((k) => src.includes(k)) &&
    !/#[0-9a-fA-F]{3,8}\b/.test(src) &&
    !/(?:font-size|line-height|letter-spacing)\s*:/.test(src) &&
    !bareMsRe.test(src) &&
    !src.includes('http://') && !src.includes('https://') &&
    !src.includes('<img') && !src.includes('<script') &&
    !src.includes('@keyframes') && !src.includes('animation:');
});
let sectionsShowcaseSrc = '';
try { sectionsShowcaseSrc = readRepo('src/pages/sections.astro').toString('utf8'); } catch { sectionsShowcaseSrc = ''; }
const sectionsShowcaseOk = sectionsShowcaseSrc.length > 0 &&
  ['import Base', 'import Header', 'import FooterColumns', 'import HeroSplit', 'import HeroStatement', 'import FeatureRows', 'import QuoteSection', 'import StatsStrip', 'import PricingPlans', 'import FaqSection', 'import FormCta', 'import CtaBand', 'import Accordion', 'import Card'].every((s) => sectionsShowcaseSrc.includes(s)) &&
  ['id="main-content"', 'tabindex="-1"', 'data-sections-note', 'Sample content', 'headingLevel={1}', '<HeroStatement', '<Accordion', '<FooterColumns', '<HeroSplit', '<FeatureRows', '<QuoteSection', '<StatsStrip', '<PricingPlans', '<FaqSection', '<FormCta', '<CtaBand'].every((s) => sectionsShowcaseSrc.includes(s)) &&
  !sectionsShowcaseSrc.includes('data-lab') && !sectionsShowcaseSrc.includes('components/demo') && !sectionsShowcaseSrc.includes('http://') && !sectionsShowcaseSrc.includes('https://') && !sectionsShowcaseSrc.includes('<img') &&
  !/#[0-9a-fA-F]{3,8}\b/.test(sectionsShowcaseSrc) &&
  !/(?:font-size|line-height|letter-spacing)\s*:/.test(sectionsShowcaseSrc) &&
  !bareMsRe.test(sectionsShowcaseSrc) &&
  sectionsShowcaseSrc.includes('.ds-sections-note') && sectionsShowcaseSrc.includes('var(--paper-raised)') && sectionsShowcaseSrc.includes('var(--muted)') && sectionsShowcaseSrc.includes('var(--border)');
let designDocSrc = '';
try { designDocSrc = readRepo('DESIGN.md').toString('utf8'); } catch { designDocSrc = ''; }
const sectionEntries = catalogEntries.filter((c) => c.category === 'section');
const sectionCatalogOk =
  sectionEntries.length === 10 &&
  sectionNames.every((n) => sectionEntries.some((c) => c.name === n)) &&
  sectionEntries.every((c) => c.importPath.startsWith('src/sections/') && existsSync(new URL(c.agentCard, repoRootUrl))) &&
  readRepo('components.json').toString('utf8').includes('src/sections/HeroSplit.astro') &&
  rootReadmeSrc.includes('/sections') && rootReadmeSrc.includes('src/sections') &&
  playbookSrc.includes('src/sections') && playbookSrc.includes('/sections') && playbookSrc.includes('HeroSplit') &&
  starterReadmeSrc.includes('src/sections') &&
  designDocSrc.includes('## Section recipes') && designDocSrc.includes('HeroSplit') && designDocSrc.includes('PricingPlans') &&
  existsSync(new URL('src/sections/HeroSplit.astro', starterRootUrl));

// Marketing landing template: a copyable page route composed only from
// the shell, section recipes, components, and semantic tokens (no
// HeroStatement/StatsStrip/CtaBand, no custom JS/assets/root hrefs).
let marketingTemplateSrc = '';
try { marketingTemplateSrc = readRepo('src/pages/templates/marketing.astro').toString('utf8'); } catch { marketingTemplateSrc = ''; }
let marketingTemplateDoc = '';
try { marketingTemplateDoc = readRepo('docs/templates/marketing-landing.md').toString('utf8'); } catch { marketingTemplateDoc = ''; }
const marketingTemplateIds = [...marketingTemplateSrc.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
const marketingTemplateIdsOk = marketingTemplateIds.length > 0 && new Set(marketingTemplateIds).size === marketingTemplateIds.length && marketingTemplateSrc.includes('id="request"') && marketingTemplateSrc.includes('id="quote"');
const marketingTemplateOk = marketingTemplateIdsOk && marketingTemplateSrc.length > 0 &&
  ['import Base', 'import Header', 'import Button', 'import Card', 'import Badge', 'import Accordion', 'import HeroSplit', 'import FeatureRows', 'import QuoteSection', 'import PricingPlans', 'import FaqSection', 'import FormCta', 'import FooterColumns'].every((s) => marketingTemplateSrc.includes(s)) &&
  ['<Base', 'title="Harborline Bicycle Works — sample landing template"', '<Header', 'brandLabel="Harborline"', 'brandHref="#top"', 'id="main-content"', 'tabindex="-1"', 'data-template="marketing"', 'data-template-note', 'Sample landing page template', '<HeroSplit', '<FeatureRows', '<QuoteSection', '<PricingPlans', '<FaqSection', '<Accordion', '<FormCta', '<FooterColumns', 'Sample testimonial', 'Season care', 'recommended: true', 'slot="dropoff"', 'slot="turnaround"', 'slot="parts"', 'slot="ebikes"', 'slot="payment"'].every((s) => marketingTemplateSrc.includes(s)) &&
  (marketingTemplateSrc.match(/headingLevel=\{1\}/g) || []).length === 1 &&
  !marketingTemplateSrc.includes('<h1') &&
  !marketingTemplateSrc.includes('HeroStatement') && !marketingTemplateSrc.includes('StatsStrip') && !marketingTemplateSrc.includes('CtaBand') &&
  !marketingTemplateSrc.includes('data-lab') && !marketingTemplateSrc.includes('components/demo') &&
  !marketingTemplateSrc.includes('http://') && !marketingTemplateSrc.includes('https://') && !marketingTemplateSrc.includes('<img') &&
  !marketingTemplateSrc.includes('href="/') && !marketingTemplateSrc.includes("href='/" ) && !marketingTemplateSrc.includes('<script') &&
  !/#[0-9a-fA-F]{3,8}\b/.test(marketingTemplateSrc) &&
  !/(?:font-size|line-height|letter-spacing)\s*:/.test(marketingTemplateSrc) &&
  !bareMsRe.test(marketingTemplateSrc) &&
  marketingTemplateSrc.includes('.ds-template-note') && marketingTemplateSrc.includes('var(--paper-raised)') && marketingTemplateSrc.includes('var(--muted)') && marketingTemplateSrc.includes('var(--border)') && marketingTemplateSrc.includes('var(--radius-card)') && marketingTemplateSrc.includes('var(--measure-prose)');
const marketingDocsOk = marketingTemplateDoc.length > 0 &&
  ['# Marketing landing page template', '/templates/marketing', 'src/pages/templates/marketing.astro', 'Harborline', 'Base', 'HeroSplit', 'FeatureRows', 'QuoteSection', 'PricingPlans', 'FaqSection', 'FormCta', 'FooterColumns', 'Accordion', 'replace', 'npm run build'].every((s) => marketingTemplateDoc.includes(s)) &&
  /accessibility/i.test(marketingTemplateDoc) &&
  !marketingTemplateDoc.includes('TODO') && !marketingTemplateDoc.includes('TBD') && !/lorem/i.test(marketingTemplateDoc) &&
  rootReadmeSrc.includes('/templates/marketing') && rootReadmeSrc.includes('docs/templates/marketing-landing.md') &&
  playbookSrc.includes('/templates/marketing') && playbookSrc.includes('docs/templates') &&
  starterReadmeSrc.includes('/templates/marketing') &&
  designDocSrc.includes('## Page templates') && designDocSrc.includes('Harborline') && designDocSrc.includes('src/pages/templates/marketing.astro') &&
  existsSync(new URL('src/pages/templates/marketing.astro', starterRootUrl)) &&
  existsSync(new URL('docs/templates/marketing-landing.md', starterRootUrl)) &&
  starterParityOk && catalogEntries.length === 44;

// Content/docs template + .ds-prose read mode: a copyable long-form
// page composed only from the shell, patterns/components, .ds-prose,
// and semantic tokens (fragment hrefs masked for the hex scan, since
// href="#add-…" looks like a 3-digit hex colour).
let contentTemplateSrc = '';
try { contentTemplateSrc = readRepo('src/pages/templates/content.astro').toString('utf8'); } catch { contentTemplateSrc = ''; }
let contentTemplateDoc = '';
try { contentTemplateDoc = readRepo('docs/templates/content-guide.md').toString('utf8'); } catch { contentTemplateDoc = ''; }
const contentTemplateIds = [...contentTemplateSrc.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
const contentTemplateIdsOk = contentTemplateIds.length > 0 && new Set(contentTemplateIds).size === contentTemplateIds.length;
const contentTemplateSrcNoFragments = contentTemplateSrc.replace(/\b(?:xlink:href|href|src)\s*[:=]\s*(?:\{\s*)?(["'`])#[\s\S]*?\1(?:\s*\})?/g, (g) => g.replace(/[^\n]/g, ' '));
const contentTemplateOk = contentTemplateIdsOk && contentTemplateSrc.length > 0 &&
  ['import Base', 'import Header', "import FooterColumns from '../../sections/FooterColumns.astro'", 'import Breadcrumbs', 'import PageHeader', 'import Table', 'import Button'].every((s) => contentTemplateSrc.includes(s)) &&
  ['data-template="content"', 'data-template-note', 'Sample content template', '<Base', 'title="Publishing your first guide — Fieldnote sample content template"', '<Header', 'brandLabel="Fieldnote"', 'id="main-content"', 'tabindex="-1"', '<Breadcrumbs', '<PageHeader', 'class="ds-prose', '<nav class="ds-template-rail" aria-label="On this page"', "'before-you-start'", "'write-in-plain-structure'", "'add-code-media-and-tables'", "'check-and-publish'", 'id="before-you-start"', 'id="write-in-plain-structure"', 'id="add-code-media-and-tables"', 'id="check-and-publish"', 'id="write-headings-a-reader-can-scan"', 'id="keep-paragraphs-short"', '<pre tabindex="0" role="region" aria-label=', '<figure', 'role="img"', '<figcaption>', '<Table', '<blockquote', '<code>', '<hr', '<FooterColumns', '<Button slot="actions"', 'brandHref="#top"', 'id="top"'].every((s) => contentTemplateSrc.includes(s)) &&
  !contentTemplateSrc.includes('<h1') &&
  !contentTemplateSrc.includes('HeroSplit') && !contentTemplateSrc.includes('HeroStatement') &&
  !contentTemplateSrc.includes('<button') && !contentTemplateSrc.includes('<input') && !contentTemplateSrc.includes('<select') && !contentTemplateSrc.includes('<textarea') && !contentTemplateSrc.includes('<table') &&
  !contentTemplateSrc.includes('http://') && !contentTemplateSrc.includes('https://') && !contentTemplateSrc.includes('<img') && !contentTemplateSrc.includes('<script') &&
  !contentTemplateSrc.includes('data-lab') && !contentTemplateSrc.includes('components/demo') &&
  !/#[0-9a-fA-F]{3,8}\b/.test(contentTemplateSrcNoFragments) &&
  !/(?:font-size|line-height|letter-spacing)\s*:/.test(contentTemplateSrc) &&
  !bareMsRe.test(contentTemplateSrc) &&
  contentTemplateSrc.includes('.ds-template-note') && contentTemplateSrc.includes('var(--paper-raised)') && contentTemplateSrc.includes('var(--muted)') && contentTemplateSrc.includes('var(--border)') && contentTemplateSrc.includes('var(--radius-card)') && contentTemplateSrc.includes('var(--measure-prose)');
const proseStart = css.indexOf('.ds-prose {');
const proseEnd = proseStart >= 0 ? css.indexOf('.ds-skip-link', proseStart) : -1;
const proseSegment = proseStart >= 0 ? css.slice(proseStart, proseEnd > proseStart ? proseEnd : undefined) : '';
const proseStylesOk = proseStart >= 0 && css.indexOf('@layer components') >= 0 && proseStart > css.indexOf('@layer components') && proseSegment.length > 0 &&
  ['.ds-prose {', 'var(--measure-prose)', ':is(pre, figure, .ds-tablewrap, table)', 'max-width: 100%', 'scroll-margin-top: 5rem', 'overflow-x: auto', 'pre:focus-visible', 'var(--accent-strong)', 'var(--paper-raised)', 'border-inline-start', 'figcaption', 'var(--type-h2-size)', 'var(--type-body-sm-size)', '0.9em', 'text-decoration: underline', 'pre code', '.ds-prose table', 'monospace'].every((s) => proseSegment.includes(s)) &&
  !/#[0-9a-fA-F]{3,8}\b/.test(proseSegment) &&
  !bareMsRe.test(proseSegment);
const contentDocsOk = contentTemplateDoc.length > 0 &&
  ['# Content', '/templates/content', 'src/pages/templates/content.astro', 'Fieldnote', '.ds-prose', 'Breadcrumbs', 'PageHeader', 'Table', 'FooterColumns', 'Replace', 'npm run build'].every((s) => contentTemplateDoc.includes(s)) &&
  /accessibility/i.test(contentTemplateDoc) &&
  !contentTemplateDoc.includes('TODO') && !contentTemplateDoc.includes('TBD') && !/lorem/i.test(contentTemplateDoc) &&
  rootReadmeSrc.includes('/templates/content') && rootReadmeSrc.includes('docs/templates/content-guide.md') && rootReadmeSrc.includes('src/pages/templates/content.astro') &&
  playbookSrc.includes('/templates/content') && playbookSrc.includes('docs/templates/content-guide.md') && playbookSrc.includes('.ds-prose') &&
  starterReadmeSrc.includes('/templates/content') && starterReadmeSrc.includes('docs/templates/content-guide.md') && starterReadmeSrc.includes('.ds-prose') &&
  designDocSrc.includes('## Prose + content template') && designDocSrc.includes('src/pages/templates/content.astro') && designDocSrc.includes('.ds-prose') &&
  existsSync(new URL('src/pages/templates/content.astro', starterRootUrl)) &&
  existsSync(new URL('docs/templates/content-guide.md', starterRootUrl)) &&
  starterParityOk && catalogEntries.length === 44;

// Form page template: a copyable single-column settings/contact form
// composed only from the shell, field components, and semantic tokens
// (quiet Card, two fieldsets, accessible validation summary + inline
// errors + persistent success status; fragment hrefs masked for the
// hex scan, since href="#top" looks like a 3-digit hex colour).
let formTemplateSrc = '';
try { formTemplateSrc = readRepo('src/pages/templates/form.astro').toString('utf8'); } catch { formTemplateSrc = ''; }
let formTemplateDoc = '';
try { formTemplateDoc = readRepo('docs/templates/form-guide.md').toString('utf8'); } catch { formTemplateDoc = ''; }
let accessibilityDocSrc = '';
try { accessibilityDocSrc = readRepo('docs/accessibility.md').toString('utf8'); } catch { accessibilityDocSrc = ''; }
const formTemplateIds = [...formTemplateSrc.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
const formTemplateIdsOk = formTemplateIds.length > 0 && new Set(formTemplateIds).size === formTemplateIds.length && formTemplateIds.includes('main-content') && formTemplateIds.includes('top') && formTemplateIds.includes('request');
const formTemplateSrcNoFragments = formTemplateSrc.replace(/\b(?:xlink:href|href|src)\s*[:=]\s*(?:\{\s*)?(["'`])#[\s\S]*?\1(?:\s*\})?/g, (g) => g.replace(/[^\n]/g, ' '));
const formStyleStart = formTemplateSrc.indexOf('<style>');
const formStyleEnd = formStyleStart >= 0 ? formTemplateSrc.indexOf('</style>', formStyleStart) : -1;
const formStyleSegment = formStyleStart >= 0 && formStyleEnd > formStyleStart ? formTemplateSrc.slice(formStyleStart, formStyleEnd) : '';
const formTemplateOk = formTemplateIdsOk && formTemplateSrc.length > 0 &&
  ["import Base from '../../layouts/Base.astro';", "import Header from '../../components/patterns/Header.astro'", "import Footer from '../../components/patterns/Footer.astro'", "import PageHeader from '../../components/patterns/PageHeader.astro'", 'import Button', 'import Card', 'import Input', 'import Select', 'import Textarea', 'import Icon', '<Base', '<Header', '<Footer', '<PageHeader', '<Card', '<form', '<fieldset', '<legend'].every((s) => formTemplateSrc.includes(s)) &&
  ['data-template="form"', 'data-template-note', 'Sample form template for a fictional studio (Alder &amp; Ash Woodworking)', 'brandLabel="Alder & Ash Woodworking"', 'title="Request a quote', 'id="main-content"', 'tabindex="-1"', 'id="top"', 'href="#top"', 'eyebrow="Contact"', 'data-voice="quiet"', 'ds-container--narrow', 'novalidate', 'action="#"', 'method="post"', "const formId = 'form-template'", 'id={formId}', 'About you', 'Your project', 'label="Name"', 'name="name"', 'autocomplete="name"', 'label="Email address"', 'type="email"', 'autocomplete="email"', 'label="Phone (optional)"', 'type="tel"', 'autocomplete="tel"', 'help="Only if you prefer a call."', 'label="Topic"', 'options={topicOptions}', 'help="Pick the closest match."', 'Choose a topic', 'Built-in furniture', 'Tables and seating', 'Repairs', 'Something else', 'label="Budget (optional)"', 'Select a range (optional)', 'Under $500', '$500–1,500', 'Over $1,500', 'Not sure yet', 'label="Message"', 'name="message"', 'rows={6}', 'help="Size, quantity, wood species, and deadline help us quote faster."', 'Send request', 'variant="secondary"', 'Email us instead', 'mailto:hello@alderandash.example', 'Fields marked', '(optional)', '2218 Gottingen Street', '(902) 555-0198', 'hello@alderandash.example', 'Mon–Fri 9–5', 'data-form-summary', 'data-form-summary-list', 'data-form-success', 'role="status"', 'role="group"', 'aria-labelledby', 'aria-live="polite"', 'There is a problem', 'Request received', 'This sample template has no endpoint', 'hidden'].every((s) => formTemplateSrc.includes(s)) &&
  formTemplateSrc.includes('required') &&
  !formTemplateSrc.includes('<h1') &&
  !formTemplateSrc.includes('HeroSplit') && !formTemplateSrc.includes('HeroStatement') &&
  !formTemplateSrc.includes('<input') && !formTemplateSrc.includes('<select') && !formTemplateSrc.includes('<textarea') && !formTemplateSrc.includes('<table') && !formTemplateSrc.includes('<button') &&
  !formTemplateSrc.includes('http://') && !formTemplateSrc.includes('https://') && !formTemplateSrc.includes('<img') &&
  !/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(formTemplateSrc) &&
  !/#[0-9a-fA-F]{3,8}\b/.test(formTemplateSrcNoFragments) &&
  !bareMsRe.test(formTemplateSrc) &&
  !/(?:font-size|line-height|letter-spacing)\s*:/.test(formTemplateSrc) &&
  !formTemplateSrc.includes('role="alert"');
const formFeedbackOk = formTemplateSrc.length > 0 && formStyleSegment.length > 0 &&
  ['<script define:vars={{ formId }}>', 'document.getElementById', "querySelector('[data-form-summary-list]')", 'document.getElementById(`${formId}-success`)', ".addEventListener('submit'", 'event.preventDefault()', '.checkValidity()', 'validity.valueMissing', 'validity.typeMismatch', 'Enter your name.', 'Enter an email address.', 'Enter an email address in the format name@example.com.', 'Choose a topic.', 'Enter a message about your project.', "setAttribute('aria-invalid', 'true')", "removeAttribute('aria-invalid')", "setAttribute('aria-describedby', tokens.join(' '))", "getAttribute('aria-describedby')", "classList.add('ds-field__control--error')", "classList.remove('ds-field__control--error')", 'summary.focus()', 'success.hidden = false', 'form.reset()', "addEventListener('input'", "addEventListener('change'", 'field.control.focus()', 'hidden data-form-summary', 'hidden data-form-success', 'ds-form-template__error', 'hidden></p>'].every((s) => formTemplateSrc.includes(s)) &&
  !formTemplateSrc.includes('.blur(') &&
  !formTemplateSrc.includes('role="alert"') &&
  ['status-error-strong', 'status-error-soft', 'status-success-soft', 'accent-ink', 'accent-strong', 'ds-container--narrow', 'var(--border-hairline)', 'var(--border-punch)', 'var(--'].every((s) => formTemplateSrc.includes(s)) &&
  !/#[0-9a-fA-F]{3,8}\b/.test(formStyleSegment) &&
  !/(?:rgb|hsl|oklch)\s*\(/i.test(formStyleSegment) &&
  !bareMsRe.test(formStyleSegment) &&
  !/(?:transition|animation)\s*:/.test(formStyleSegment) &&
  !/(?:font-size|line-height|letter-spacing)\s*:/.test(formStyleSegment);
const formDocsOk = formTemplateDoc.length > 0 &&
  ['# Form page template', '/templates/form', 'src/pages/templates/form.astro', 'docs/templates/form-guide.md', 'Alder & Ash', 'data-template-note', 'aria-labelledby', 'aria-describedby', 'role="status"', 'There is a problem', 'Choose a topic', '(optional)', 'quiet Card', 'npm run build', 'npm run audit', 'fieldset', 'legend', 'placeholder'].every((s) => formTemplateDoc.includes(s)) &&
  /accessibility/i.test(formTemplateDoc) &&
  !formTemplateDoc.includes('TODO') && !formTemplateDoc.includes('TBD') && !/lorem/i.test(formTemplateDoc) &&
  rootReadmeSrc.includes('/templates/form') && rootReadmeSrc.includes('src/pages/templates/form.astro') && rootReadmeSrc.includes('docs/templates/form-guide.md') &&
  playbookSrc.includes('/templates/form') && playbookSrc.includes('docs/templates/form-guide.md') &&
  starterReadmeSrc.includes('/templates/form') && starterReadmeSrc.includes('src/pages/templates/form.astro') && starterReadmeSrc.includes('docs/templates/form-guide.md') && starterReadmeSrc.includes('Alder & Ash') &&
  designDocSrc.includes('## Form page template') && designDocSrc.includes('src/pages/templates/form.astro') &&
  accessibilityDocSrc.includes('## Form page template') &&
  existsSync(new URL('src/pages/templates/form.astro', starterRootUrl)) &&
  existsSync(new URL('docs/templates/form-guide.md', starterRootUrl)) &&
  starterParityOk && catalogEntries.length === 44;

// Data-list page template: a copyable admin/data-list composed only
// from the shell, PageHeader actions, filter components, Table,
// Pagination, quiet Tabs state previews, and semantic tokens (no
// custom page JS; fragment hrefs masked for the hex scan).
let dataListTemplateSrc = '';
try { dataListTemplateSrc = readRepo('src/pages/templates/data-list.astro').toString('utf8'); } catch { dataListTemplateSrc = ''; }
let dataListGuideDoc = '';
try { dataListGuideDoc = readRepo('docs/templates/data-list-guide.md').toString('utf8'); } catch { dataListGuideDoc = ''; }
const dataListTemplateIds = [...dataListTemplateSrc.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
const dataListTemplateIdsOk = dataListTemplateIds.length > 0 && new Set(dataListTemplateIds).size === dataListTemplateIds.length && dataListTemplateIds.includes('main-content') && dataListTemplateIds.includes('top') && dataListTemplateIds.includes('request-list');
const dataListTemplateSrcNoFragments = dataListTemplateSrc.replace(/\b(?:xlink:href|href|src)\s*[:=]\s*(?:\{\s*)?(["'`])#[\s\S]*?\1(?:\s*\})?/g, (g) => g.replace(/[^\n]/g, ' '));
const dataListStyleStart = dataListTemplateSrc.indexOf('<style>');
const dataListStyleEnd = dataListStyleStart >= 0 ? dataListTemplateSrc.indexOf('</style>', dataListStyleStart) : -1;
const dataListStyleSegment = dataListStyleStart >= 0 && dataListStyleEnd > dataListStyleStart ? dataListTemplateSrc.slice(dataListStyleStart, dataListStyleEnd) : '';
const dataListPageHeaderStart = dataListTemplateSrc.indexOf('<PageHeader');
const dataListPageHeaderEnd = dataListPageHeaderStart >= 0 ? dataListTemplateSrc.indexOf('</PageHeader>', dataListPageHeaderStart) : -1;
const dataListPageHeaderSegment = dataListPageHeaderStart >= 0 && dataListPageHeaderEnd > dataListPageHeaderStart ? dataListTemplateSrc.slice(dataListPageHeaderStart, dataListPageHeaderEnd) : '';
const dataListWrapperStart = dataListTemplateSrc.indexOf('class="dl-layout" data-voice="quiet"');
const dataListToolbarStart = dataListTemplateSrc.indexOf('class="dl-toolbar"');
const dataListTabsStart = dataListTemplateSrc.indexOf('<Tabs');
const dataListTabsEnd = dataListTemplateSrc.indexOf('</Tabs>', dataListTabsStart);
const dataListWrapperOk = dataListWrapperStart >= 0 && dataListToolbarStart > dataListWrapperStart && dataListTabsStart > dataListToolbarStart && dataListTabsEnd > dataListTabsStart;
const dataListTemplateOk = dataListTemplateIdsOk && dataListTemplateSrc.length > 0 &&
  ["import Base from '../../layouts/Base.astro';", "import Header from '../../components/patterns/Header.astro';", "import Footer from '../../components/patterns/Footer.astro';", "import PageHeader from '../../components/patterns/PageHeader.astro';", "import Button from '../../components/ui/Button.astro';", "import Input from '../../components/ui/Input.astro';", "import Select from '../../components/ui/Select.astro';", "import Table from '../../components/ui/Table.astro';", "import Pagination from '../../components/ui/Pagination.astro';", "import Tabs from '../../components/ui/Tabs.astro';", "import Menu from '../../components/ui/Menu.astro';", "import EmptyState from '../../components/patterns/EmptyState.astro';", "import ErrorState from '../../components/patterns/ErrorState.astro';", '<Base', '<Header', '<Footer', '<PageHeader', '<Button', '<Input', '<Select', '<Table', '<Pagination', '<Tabs', '<Menu', '<EmptyState', '<ErrorState'].every((s) => dataListTemplateSrc.includes(s)) &&
  ['data-template="data-list"', 'data-template-note', 'Sample data-list template for a fictional studio (Alder &amp; Ash Woodworking)', 'brandLabel="Alder & Ash Woodworking"', 'title="Project requests — Alder & Ash Woodworking sample data-list template"', 'id="main-content"', 'tabindex="-1"', 'id="top"', 'id="request-list"', 'href="#top"', "'#request-list'", 'eyebrow="Shop admin"', 'title="Project requests"', 'lede="Review new enquiries, estimates, and jobs on the bench."', '<Button slot="actions" href="/templates/form">New request</Button>', '<Menu slot="actions" triggerLabel="More request actions" iconOnly items={menuItems}', 'Export CSV', 'Print summary', 'Archive closed requests', 'separatorBefore', 'data-voice="quiet"', 'role="search"', 'aria-label="Filter requests"', 'action="/templates/data-list"', 'method="get"', 'label="Search requests"', 'name="q"', 'type="search"', 'placeholder="Reference or client"', 'autocomplete="off"', 'label="Status"', 'name="status"', 'options={statusOptions}', 'value="all"', 'All statuses', 'New', 'Quoted', 'Won', 'Closed', 'Apply filters', 'Clear filters', 'ariaLabel="Sample result states"', 'tabs={stateTabs}', 'All requests', 'Loading', 'No results', 'Error', 'slot="all"', 'slot="loading"', 'slot="empty"', 'slot="error"', 'Showing 6 of 42 requests · Page 2 of 7', '<Table caption="Project requests"', 'columns={columns}', 'rows={rows}', 'currentPage={2}', 'totalPages={7}', '/templates/data-list?page=${page}', 'ariaLabel="Request list pagination"', 'headingLevel={2}', 'title="No requests match these filters"', 'Try a different reference, client, or status. Clearing the filters will show all requests for Alder & Ash.', '<Button variant="secondary" href="/templates/data-list">Clear filters</Button>', 'title="We couldn’t load requests"', 'Check your connection and try again. If the problem continues, contact the shop administrator.', 'Try again', '<Footer note=', 'Back to top', 'AA-1042', 'AA-1041', 'AA-1040', 'AA-1039', 'AA-1038', 'AA-1037', 'Maple & Main Café', 'Harbourview Dental', 'North End Bakery', 'Larkspur Press', 'Kettle & Crumb', 'Atkinson Dental', 'Built-in furniture', 'Tables and seating', 'Repairs', "'4820'", "'640'", "'2140'", "'5600'", "'1850'", "'980'", '2026-12-18', '2026-12-17', '2026-12-22', '2026-12-19', '2026-12-16', '2026-12-12', "label: 'Reference'", "label: 'Client'", "label: 'Service'", "label: 'Estimate (CAD)'", "label: 'Status'", "label: 'Due'"].every((s) => dataListTemplateSrc.includes(s)) &&
  dataListTemplateSrc.includes('<Header brandLabel="Alder & Ash Woodworking" brandHref="#top" items={navItems} />') &&
  (dataListTemplateSrc.match(/<Button slot="actions"/g) || []).length === 1 &&
  dataListPageHeaderSegment.includes('<Button slot="actions"') && dataListPageHeaderSegment.includes('<Menu slot="actions"') &&
  (dataListTemplateSrc.match(/>New request<\/Button>/g) || []).length === 1 &&
  !dataListTemplateSrc.includes('<h1') &&
  !dataListTemplateSrc.includes('Breadcrumbs') &&
  !dataListTemplateSrc.includes('<input') && !dataListTemplateSrc.includes('<select') && !dataListTemplateSrc.includes('<textarea') && !dataListTemplateSrc.includes('<button') && !dataListTemplateSrc.includes('<table') && !dataListTemplateSrc.includes('<script') &&
  !dataListTemplateSrc.includes('http://') && !dataListTemplateSrc.includes('https://') && !dataListTemplateSrc.includes('<img') &&
  !/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(dataListTemplateSrc) &&
  !/#[0-9a-fA-F]{3,8}\b/.test(dataListTemplateSrcNoFragments) &&
  !bareMsRe.test(dataListTemplateSrc) &&
  !/(?:font-size|line-height|letter-spacing)\s*:/.test(dataListTemplateSrc);
const dataListStylesOk = dataListTemplateSrc.length > 0 && dataListStyleSegment.length > 0 &&
  ['role="status"', 'aria-live="polite"', 'aria-busy="true"', 'Loading requests…', 'dl-state--loading', 'dl-skeleton', 'aria-hidden="true"', 'skeletonRows.map', 'dl-skeleton__bar', 'tabular-nums', 'text-align: right', 'data-key="estimate"', 'data-key="due"', ':global(table.ds-table', '.dl-toolbar', '40rem', '56rem', '--border-hairline', '--radius-card', '--paper-raised', '--paper', '--muted', '.dl-toolbar__form', 'grid-template-columns: minmax(0, 1fr) minmax(10rem, 12rem)', 'grid-template-columns: minmax(0, 1fr) minmax(10rem, 12rem) auto'].every((s) => dataListTemplateSrc.includes(s)) &&
  !dataListTemplateSrc.includes('animation:') && !dataListTemplateSrc.includes('@keyframes') && !dataListTemplateSrc.includes('transition:') && !dataListTemplateSrc.includes('shimmer') && !dataListTemplateSrc.includes('pulse') &&
  !dataListTemplateSrc.includes('role="alert"') &&
  (dataListTemplateSrc.match(/headingLevel=\{2\}/g) || []).length === 2 &&
  dataListWrapperOk &&
  (dataListTemplateSrc.match(/<Menu/g) || []).length === 1 && dataListPageHeaderSegment.includes('<Menu slot="actions"') &&
  new Set(['Loading requests…', 'No requests match these filters', 'We couldn’t load requests']).size === 3 &&
  ['Loading requests…', 'No requests match these filters', 'We couldn’t load requests'].every((s) => dataListTemplateSrc.includes(s)) &&
  !/[#][0-9a-fA-F]{3,8}\b/.test(dataListStyleSegment) &&
  !/(?:rgb|hsl|oklch)\s*\(/i.test(dataListStyleSegment) &&
  !bareMsRe.test(dataListStyleSegment) &&
  [...dataListStyleSegment.matchAll(/(?:font-size|line-height|letter-spacing):\s*([^\s;]+)/g)].every((m) => m[1].startsWith('var(--type-')) &&
  !dataListTemplateSrc.includes('<table');
const dataListDocsOk = dataListGuideDoc.length > 0 &&
  ['# Data-list page template', '/templates/data-list', 'src/pages/templates/data-list.astro', 'docs/templates/data-list-guide.md', 'Alder & Ash', 'data-template-note', 'Project requests', 'Request list pagination', 'Loading requests', 'We couldn’t load requests', 'Sample result states', 'Tabs', 'Table', 'Pagination', 'EmptyState', 'ErrorState', 'Menu', 'aria-busy', 'aria-live', 'npm run build', 'npm run audit'].every((s) => dataListGuideDoc.includes(s)) && dataListGuideDoc.replace(/\s+/g, ' ').includes('No requests match these filters') &&
  /row/i.test(dataListGuideDoc) && /accessibility/i.test(dataListGuideDoc) && /placeholder/i.test(dataListGuideDoc) &&
  !dataListGuideDoc.includes('TODO') && !dataListGuideDoc.includes('TBD') && !/lorem/i.test(dataListGuideDoc) &&
  rootReadmeSrc.includes('/templates/data-list') && rootReadmeSrc.includes('src/pages/templates/data-list.astro') && rootReadmeSrc.includes('docs/templates/data-list-guide.md') &&
  playbookSrc.includes('/templates/data-list') && playbookSrc.includes('docs/templates/data-list-guide.md') &&
  starterReadmeSrc.includes('/templates/data-list') && starterReadmeSrc.includes('src/pages/templates/data-list.astro') && starterReadmeSrc.includes('docs/templates/data-list-guide.md') &&
  designDocSrc.includes('## Data-list page template') && designDocSrc.includes('src/pages/templates/data-list.astro') &&
  accessibilityDocSrc.includes('## Data-list page template') &&
  existsSync(new URL('src/pages/templates/data-list.astro', starterRootUrl)) &&
  existsSync(new URL('docs/templates/data-list-guide.md', starterRootUrl)) &&
  starterParityOk && catalogEntries.length === 44;

const dodDocSrc = readRepo('docs/definition-of-done.md').toString('utf8');
const auditScriptSrc = readRepo('scripts/audit.mjs').toString('utf8');
const rootPkg = JSON.parse(readRepo('package.json').toString('utf8'));
const repoRootAbs = fileURLToPath(repoRootUrl);
const starterRootAbs = fileURLToPath(starterRootUrl);
const rootAudit = audit({ root: repoRootAbs });
const starterAudit = audit({ root: starterRootAbs });
const auditRuleIds = ['hard-coded-color', 'arbitrary-value', 'bare-ms', 'raw-type', 'raw-control', 'image-alt', 'unresolved-import', 'page-base', 'page-title', 'page-landmarks', 'page-main', 'page-h1', 'base-shell', 'reduced-motion', 'quiet-wrapper', 'broken-anchor'];
const auditFixtureFiles = [
  { path: 'src/layouts/Base.astro', content: '<html><body><slot /></body></html>' },
  {
    path: 'src/pages/bad.astro',
    content: `import Nope from '../components/Nope.astro';
---
<html>
<body>
<h1>One</h1>
<h1>Two</h1>
<button type="button">Raw</button>
<input name="x" />
<img src="/x.png" />
<a href="#missing-target">Missing target</a>
<div class="ds:p-[13px]">x</div>
<Card />
<Card />
<Card />
<style>
.x { color: #ff0000; transition: color 200ms; font-size: 16px; }
.y { transition: color 100ms; }
</style>
</body>
</html>`,
  },
  {
    path: 'src/pages/no-title.astro',
    content: `import Base from '../layouts/Base.astro';
---
<Base>
<Header />
<main id="main-content" tabindex="-1"><h1>Title</h1></main>
<Footer />
</Base>`,
  },
];
const auditFixture = auditFiles({ root: '/fixture', files: auditFixtureFiles });
const fragmentAudit = auditFiles({ root: '/fixture', files: [{ path: 'src/pages/frag.astro', content: '<a href="#add-code-media-and-tables">x</a>' }] });
const fragmentAuditOk = !fragmentAudit.findings.some((f) => f.rule === 'hard-coded-color');
const auditFixtureRules = new Set(auditFixture.findings.map((f) => f.rule));
const auditPortableOk =
  ['node:fs', 'node:path', 'node:url', 'export function auditFiles', 'export function audit', '--root', '--json', '--strict'].every((s) => auditScriptSrc.includes(s)) &&
  auditRuleIds.every((s) => auditScriptSrc.includes(s)) &&
  rootPkg.scripts?.audit === 'node scripts/audit.mjs' &&
  rootPkg.scripts?.['audit:starter'] === 'node scripts/audit.mjs --root starter' &&
  starterPkg.scripts?.audit === 'node scripts/audit.mjs' &&
  dodDocSrc.length > 0 &&
  ['scripts/audit.mjs', 'npm run audit', '--json', '--strict', 'npm run build', 'impeccable detect', 'npm run doctor', 'prefers-reduced-motion', '360px', '200%', 'data-voice="quiet"', 'tokens/tokens.json', '## Portable audit', '## Automated gate sequence', '## Manual accessibility checklist', '## Manual visual', '## AI audit loop'].every((s) => dodDocSrc.includes(s)) &&
  auditRuleIds.every((s) => dodDocSrc.includes(s)) &&
  !dodDocSrc.includes('TODO') && !dodDocSrc.includes('TBD') && !/lorem/i.test(dodDocSrc) &&
  rootReadmeSrc.includes('npm run audit') && rootReadmeSrc.includes('docs/definition-of-done.md') &&
  playbookSrc.includes('docs/definition-of-done.md') && playbookSrc.includes('npm run audit') &&
  starterReadmeSrc.includes('npm run audit') && starterReadmeSrc.includes('docs/definition-of-done.md') &&
  designDocSrc.includes('## Audit') && designDocSrc.includes('scripts/audit.mjs') &&
  existsSync(new URL('scripts/audit.mjs', starterRootUrl)) && existsSync(new URL('docs/definition-of-done.md', starterRootUrl));

// Fresh-project benchmark suite: protocol, rubric, briefs, harness, and
// the recorded 2026-12-18 baseline. The suite is repo-only (not synced to
// the starter); the starter sync stays 111 files.
function readRepoTextOr(rel) {
  try { return readRepo(rel).toString('utf8'); } catch { return ''; }
}
const benchmarkReadmeSrc = readRepoTextOr('benchmarks/README.md');
const benchmarkRubricSrc = readRepoTextOr('benchmarks/rubric.md');
const benchmarkBriefFiles = [
  ['01-marketing-landing', 'src/pages/index.astro'],
  ['02-content-guide', 'src/pages/guide.astro'],
  ['03-settings-form', 'src/pages/contact.astro'],
  ['04-data-table', 'src/pages/orders.astro'],
];
const benchmarkBriefSrcs = Object.fromEntries(benchmarkBriefFiles.map(([id]) => [id, readRepoTextOr(`benchmarks/briefs/${id}.md`)]));
const benchmarkScriptSrc = readRepoTextOr('scripts/benchmark.mjs');
const benchmarkSuiteOk =
  rootPkg.scripts?.benchmark === 'node scripts/benchmark.mjs' &&
  ['scripts/benchmark.mjs', 'prepare', 'check', '--json', 'benchmarks/rubric.md', 'tweak count', 'Rule adherence', 'visual issues', 'accessibility', '01-marketing-landing', '02-content-guide', '03-settings-form', '04-data-table', 'BENCHMARK_BRIEF.md', 'AGENT_PLAYBOOK.md', 'DESIGN.md', 'docs/definition-of-done.md', 'npm run audit', 'npm run build', 'npm run contrast', 'gaps', '2026-12-18-baseline', 'DONE-1', 'Gaps fed back'].every((s) => benchmarkReadmeSrc.includes(s)) &&
  ['Hard gates', 'Rule adherence', 'accessibility', 'Visual issues', 'tweak count', 'DONE', 'DONE-1', 'NEEDS WORK', 'gaps'].every((s) => benchmarkRubricSrc.includes(s)) &&
  benchmarkBriefFiles.every(([id, allowed]) => { const src = benchmarkBriefSrcs[id]; return src.includes('**Scenario ID:**') && src.includes('**Allowed edit file:**') && src.includes('**Task:**') && src.includes(id) && src.includes(allowed); }) &&
  ['export function prepare', 'export function checkRun', 'export function diffStarter', 'BENCHMARK_BRIEF.md', '--json', '--help', 'prepare', 'check', 'node:fs', 'node:path'].every((s) => benchmarkScriptSrc.includes(s)) &&
  rootReadmeSrc.includes('benchmarks/') && rootReadmeSrc.includes('npm run benchmark') && rootReadmeSrc.includes('scripts/benchmark.mjs') &&
  designDocSrc.includes('## Benchmark') && designDocSrc.includes('scripts/benchmark.mjs') && designDocSrc.includes('benchmarks/results/2026-12-18-baseline.md') &&
  [benchmarkReadmeSrc, benchmarkRubricSrc, ...Object.values(benchmarkBriefSrcs)].every((src) => !src.includes('TODO') && !src.includes('TBD') && !/lorem/i.test(src));
let benchmarkBaseline = null;
try { benchmarkBaseline = JSON.parse(readRepoTextOr('benchmarks/results/2026-12-18-baseline.json')); } catch { benchmarkBaseline = null; }
const benchmarkBaselineMdSrc = readRepoTextOr('benchmarks/results/2026-12-18-baseline.md');
const benchmarkBaselineRuns = Array.isArray(benchmarkBaseline?.runs) ? benchmarkBaseline.runs : [];
const benchmarkBaselineOk =
  benchmarkBaseline !== null &&
  benchmarkBaseline.date === '2026-12-18' &&
  benchmarkBaseline.starterVersion === '1.2.0' &&
  benchmarkBaselineRuns.length === 4 &&
  JSON.stringify(benchmarkBaselineRuns.map((r) => r.id)) === JSON.stringify(['01-marketing-landing', '02-content-guide', '03-settings-form', '04-data-table']) &&
  benchmarkBaselineRuns.every((run) =>
    run.hardGates?.auditErrors === 0 &&
    typeof run.hardGates?.build === 'string' && run.hardGates.build.includes('pass') &&
    typeof run.hardGates?.contrast === 'string' && run.hardGates.contrast.includes('pass') &&
    typeof run.hardGates?.scope === 'string' && run.hardGates.scope.includes('pass') &&
    typeof run.scores?.ruleAdherence === 'number' && run.scores.ruleAdherence <= (run.scores.max?.ruleAdherence ?? 10) &&
    typeof run.scores?.accessibility === 'number' && run.scores.accessibility <= (run.scores.max?.accessibility ?? 10) &&
    typeof run.scores?.visual === 'number' && run.scores.visual <= (run.scores.max?.visual ?? 8) &&
    typeof run.tweakCount === 'number' &&
    run.verdict === 'DONE-1') &&
  benchmarkBaseline.summary?.runs === 4 &&
  benchmarkBaseline.summary?.hardGatePasses === 4 &&
  benchmarkBaseline.summary?.blockers === 0 &&
  benchmarkBaseline.summary?.majors === 0 &&
  benchmarkBaseline.summary?.minorTweaks === 5 &&
  Array.isArray(benchmarkBaseline.gapsFedBack) && benchmarkBaseline.gapsFedBack.length > 0 &&
  ['01-marketing-landing', '02-content-guide', '03-settings-form', '04-data-table', 'rule adherence', 'accessibility', 'visual issues', 'tweak count', 'DONE-1', 'gaps fed back', '2026-12-18-baseline'].every((s) => benchmarkBaselineMdSrc.includes(s)) &&
  !benchmarkBaselineMdSrc.includes('TODO') && !benchmarkBaselineMdSrc.includes('TBD') && !/lorem/i.test(benchmarkBaselineMdSrc);

// 404/error page template: a copyable standalone error page composed
// only from Base/Header/Footer/ErrorState/Button, with ErrorState at
// headingLevel 1 as the single h1, quiet recovery links, and no custom
// JS (fragment hrefs masked for the hex scan).
let error404TemplateSrc = '';
try { error404TemplateSrc = readRepo('src/pages/templates/404.astro').toString('utf8'); } catch { error404TemplateSrc = ''; }
let error404GuideDoc = '';
try { error404GuideDoc = readRepo('docs/templates/404-guide.md').toString('utf8'); } catch { error404GuideDoc = ''; }
let error404CatalogMetaSrc = '';
try { error404CatalogMetaSrc = readRepo('catalog/components.meta.json').toString('utf8'); } catch { error404CatalogMetaSrc = ''; }
let error404ErrorStateCardSrc = '';
try { error404ErrorStateCardSrc = readRepo('docs/components/error-state.md').toString('utf8'); } catch { error404ErrorStateCardSrc = ''; }
const error404TemplateIds = [...error404TemplateSrc.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
const error404TemplateIdsOk = error404TemplateIds.length > 0 && new Set(error404TemplateIds).size === error404TemplateIds.length && error404TemplateIds.includes('main-content') && error404TemplateIds.includes('top');
const error404TemplateSrcNoFragments = error404TemplateSrc.replace(/\b(?:xlink:href|href|src)\s*[:=]\s*(?:\{\s*)?(["'`])#[\s\S]*?\1(?:\s*\})?/g, (g) => g.replace(/[^\n]/g, ' '));
const error404StyleStart = error404TemplateSrc.indexOf('<style>');
const error404StyleEnd = error404StyleStart >= 0 ? error404TemplateSrc.indexOf('</style>', error404StyleStart) : -1;
const error404StyleSegment = error404StyleStart >= 0 && error404StyleEnd > error404StyleStart ? error404TemplateSrc.slice(error404StyleStart, error404StyleEnd) : '';
const error404HeaderStart = error404TemplateSrc.indexOf('<Header');
const error404HeaderEnd = error404HeaderStart >= 0 ? error404TemplateSrc.indexOf('/>', error404HeaderStart) : -1;
const error404HeaderSegment = error404HeaderStart >= 0 && error404HeaderEnd > error404HeaderStart ? error404TemplateSrc.slice(error404HeaderStart, error404HeaderEnd + 2) : '';
const error404TemplateOk = error404TemplateIdsOk && error404TemplateSrc.length > 0 &&
  ["import Base from '../../layouts/Base.astro';", "import Header from '../../components/patterns/Header.astro';", "import Footer from '../../components/patterns/Footer.astro';", "import ErrorState from '../../components/patterns/ErrorState.astro';", "import Button from '../../components/ui/Button.astro';", '<Base', '<Header', '<Footer', '<ErrorState', '<Button'].every((s) => error404TemplateSrc.includes(s)) &&
  ['data-template="404"', 'data-template-note', 'Sample 404 page template for a fictional studio (Alder &amp; Ash Woodworking)', 'brandLabel="Alder & Ash Woodworking"', 'title="Page not found — Alder & Ash Woodworking sample 404 template"', 'id="main-content"', 'tabindex="-1"', 'id="top"', '<Header brandLabel="Alder & Ash Woodworking" brandHref="#top" items={navItems} />', "{ href: '/', label: 'Home' }", "{ href: '/templates/form', label: 'Request form' }", "{ href: '/templates/data-list', label: 'Project requests' }", 'headingLevel={1}', 'title="Page not found"', 'The page you asked for is not here. The address may have a typo, or the page may have moved. Go back to the home page, send a quote request, or check the project list.', '<Button href="/">Go to the homepage</Button>', '<Button variant="secondary" href="/templates/form">Request a quote</Button>', '<Footer note=', 'Alder & Ash Woodworking sample 404 template — replace copy, links, and metadata before publishing.', 'href="#top"', 'Back to top', 'Request form', 'aria-label="Template sample notice"'].every((s) => error404TemplateSrc.includes(s)) &&
  error404HeaderSegment.includes('/>') && !error404HeaderSegment.includes('slot="actions"') && !error404HeaderSegment.includes('<Button') &&
  (error404TemplateSrc.match(/<ErrorState/g) || []).length === 1 &&
  error404TemplateSrc.includes('href="#top"') && error404TemplateIds.includes('top') &&
  !error404TemplateSrc.includes('<h1') &&
  !error404TemplateSrc.includes('<PageHeader') &&
  !error404TemplateSrc.includes('<input') && !error404TemplateSrc.includes('<select') && !error404TemplateSrc.includes('<textarea') && !error404TemplateSrc.includes('<button') && !error404TemplateSrc.includes('<table') && !error404TemplateSrc.includes('<script') &&
  !error404TemplateSrc.includes('http://') && !error404TemplateSrc.includes('https://') && !error404TemplateSrc.includes('<img') &&
  !/#[0-9a-fA-F]{3,8}\b/.test(error404TemplateSrcNoFragments) &&
  !bareMsRe.test(error404TemplateSrc) &&
  !error404TemplateSrc.includes('role="alert"');
const error404RecoveryOk = error404TemplateSrc.length > 0 && error404StyleSegment.length > 0 &&
  ['data-voice="quiet"', 'class="error-shell"', 'ds-container--narrow', '<section class="ds-section error-page" aria-label="Requested page not found"', '<nav class="error-recovery" aria-label="Recovery links">', 'Or try one of these pages', 'href="/templates/data-list"', 'Project requests', 'href="mailto:hello@alderandash.example"', 'Email Alder &amp; Ash', 'error-code', 'Error 404', 'ds-type-caption'].every((s) => error404TemplateSrc.includes(s)) &&
  ['min-height: 2.75rem', 'text-decoration: underline', 'text-decoration-thickness: 2px', 'outline: 2px solid var(--accent-strong)', 'flex-wrap: wrap', 'justify-content: center', '--border-hairline', '--radius-card', '--paper-raised', '--muted', '--accent-strong', '--radius-sm', '.error-recovery__list a:hover', '.error-recovery__list a:focus-visible'].every((s) => error404StyleSegment.includes(s)) &&
  !/#[0-9a-fA-F]{3,8}\b/.test(error404StyleSegment) &&
  !/(?:rgb|hsl|oklch)\s*\(/i.test(error404StyleSegment) &&
  !bareMsRe.test(error404StyleSegment) &&
  [...error404StyleSegment.matchAll(/(?:font-size|line-height|letter-spacing):\s*([^\s;]+)/g)].every((m) => m[1].startsWith('var(--type-')) &&
  !error404TemplateSrc.includes('transition:') && !error404TemplateSrc.includes('animation:') && !error404TemplateSrc.includes('@keyframes') &&
  !error404TemplateSrc.includes('role="alert"') && !error404TemplateSrc.includes('live={') &&
  !error404TemplateSrc.includes('<script') &&
  errorStateSrc.includes('headingLevel?: 1 | 2 | 3 | 4') && errorStateSrc.includes("'h1' | 'h2' | 'h3' | 'h4'") &&
  error404CatalogMetaSrc.includes('headingLevel 1/2/3/4 (default 2)') &&
  error404ErrorStateCardSrc.includes('headingLevel 1/2/3/4') && error404ErrorStateCardSrc.includes('1 \\| 2 \\| 3 \\| 4') &&
  dodDocSrc.includes('ErrorState') && dodDocSrc.includes('headingLevel') && dodDocSrc.includes('`ErrorState` at `headingLevel` 1') &&
  auditScriptSrc.includes("findOpeningTags(content, 'ErrorState')") && auditScriptSrc.includes('ErrorState at headingLevel 1');
const error404DocsOk = error404GuideDoc.length > 0 &&
  ['# 404 / error page template', '/templates/404', 'src/pages/templates/404.astro', 'docs/templates/404-guide.md', 'ErrorState', 'headingLevel', 'Alder & Ash', 'data-template-note', 'Page not found', 'Go to the homepage', 'Request a quote', 'Recovery links', 'Or try one of these pages', 'Project requests', 'Email Alder & Ash', 'Error 404', '404.astro', 'live', 'npm run build', 'npm run audit'].every((s) => error404GuideDoc.includes(s)) &&
  /accessibility/i.test(error404GuideDoc) &&
  !error404GuideDoc.includes('TODO') && !error404GuideDoc.includes('TBD') && !/lorem/i.test(error404GuideDoc) &&
  rootReadmeSrc.includes('/templates/404') && rootReadmeSrc.includes('src/pages/templates/404.astro') && rootReadmeSrc.includes('docs/templates/404-guide.md') &&
  playbookSrc.includes('/templates/404') && playbookSrc.includes('docs/templates/404-guide.md') &&
  starterReadmeSrc.includes('/templates/404') && starterReadmeSrc.includes('src/pages/templates/404.astro') && starterReadmeSrc.includes('docs/templates/404-guide.md') &&
  designDocSrc.includes('## 404 / error page template') && designDocSrc.includes('src/pages/templates/404.astro') && designDocSrc.includes('ErrorState headingLevel={1}') &&
  accessibilityDocSrc.includes('## 404 / error page template') &&
  existsSync(new URL('src/pages/templates/404.astro', starterRootUrl)) &&
  existsSync(new URL('docs/templates/404-guide.md', starterRootUrl)) &&
  starterParityOk && catalogEntries.length === 44;

// Form controls: quiet native Checkbox / RadioGroup / Switch (44px
// rows, help/error linking) plus the forms guide, lab section,
// catalog cards, and starter sync.
const checkboxSrc = readRepo('src/components/ui/Checkbox.astro').toString('utf8');
const radioGroupSrc = readRepo('src/components/ui/RadioGroup.astro').toString('utf8');
const switchSrc = readRepo('src/components/ui/Switch.astro').toString('utf8');
const formsDocSrc = readRepo('docs/forms.md').toString('utf8');
const formControlSrcs = [checkboxSrc, radioGroupSrc, switchSrc];
const noRawTypeIn = (s) => [...s.matchAll(/(?:font-size|line-height|letter-spacing):\s*([^\s;]+)/g)].every((m) => m[1].startsWith('var(--type-'));
const noFormControlStyleViolations = formControlSrcs.every((s) =>
  !/#[0-9a-fA-F]{3,8}\b/.test(s) &&
  !/(?:rgb|hsl|oklch)\s*\(/i.test(s) &&
  !bareMsRe.test(s) &&
  !s.includes('transition:') && !s.includes('animation:') && !s.includes('@keyframes') &&
  !s.includes('role="alert"') && !s.includes('--border-punch') && !s.includes('box-shadow') &&
  noRawTypeIn(s));
const formControlsContractOk =
  ['label: string', 'name: string', 'indeterminate?: boolean', 'help?: string', 'error?: string', 'class?: string', '[key: string]: unknown', '<input', 'type="checkbox"', 'data-indeterminate', 'aria-invalid', 'aria-describedby', 'ds-check__input', 'ds-check__box', 'ds-check__text', 'ds-check__help', 'ds-check__error', 'input.indeterminate = true'].every((s) => checkboxSrc.includes(s)) &&
  !checkboxSrc.includes('<button') &&
  ['export interface RadioOption', 'legend: string', 'name: string', 'options: RadioOption[]', 'description?: string', 'disabled?: boolean', '<fieldset', '<legend', 'type="radio"', 'name={name}', 'aria-invalid', 'aria-describedby', 'ds-radio-group__dot', 'ds-radio-group__description', 'ds-radio-group__help', 'ds-radio-group__error'].every((s) => radioGroupSrc.includes(s)) &&
  !radioGroupSrc.includes('<script') &&
  ['label: string', 'name: string', 'checked?: boolean', 'disabled?: boolean', 'help?: string', 'error?: string', '<input', 'type="checkbox"', 'role="switch"', 'ds-switch__input', 'ds-switch__track', 'ds-switch__thumb', 'ds-switch__help', 'ds-switch__error'].every((s) => switchSrc.includes(s)) &&
  !switchSrc.includes('<script') && !switchSrc.includes('<button') &&
  !switchSrc.replace(/\/\/.*$/gm, '').includes('role="button"') &&
  !switchSrc.includes('aria-checked=') &&
  noFormControlStyleViolations;
const formControlsStatesOk =
  formControlSrcs.every((s) =>
    ['min-height: 2.75rem', 'outline: 2px solid var(--accent-strong)', ':focus-visible', ':checked', 'status-error-strong', 'aria-describedby', 'aria-invalid', 'help && !error', 'error && <p class', 'aria-hidden="true"'].every((t) => s.includes(t)) &&
    (s.includes(':disabled') || s.includes('--disabled'))) &&
  ['var(--paper)', 'var(--accent)', 'var(--accent-ink)', 'var(--accent-strong)', 'var(--border)', 'var(--muted)', 'var(--ink)', 'var(--status-error-strong)'].every((t) => formControlSrcs.some((s) => s.includes(t))) &&
  checkboxSrc.includes(':indeterminate') && checkboxSrc.includes('data-indeterminate') &&
  radioGroupSrc.includes('<fieldset') && radioGroupSrc.includes('<legend') && radioGroupSrc.includes('ds-radio-group__description') && radioGroupSrc.includes('name={name}') && radioGroupSrc.includes("aria-invalid={error ? 'true' : undefined}") &&
  switchSrc.includes('role="switch"') && switchSrc.includes('width: 2.75rem; height: 1.5rem') && switchSrc.includes('translate(1.25rem, -50%)') &&
  noFormControlStyleViolations;
const formControlsLabDocsOk =
  ['import Checkbox', 'import RadioGroup', 'import Switch', 'data-lab="form-controls"', 'id="lab-form-controls"', '<Checkbox', 'indeterminate', '<RadioGroup', '<Switch', 'Email me a copy', 'Select all updates', 'Confirm the privacy note', 'How should we reply?', 'Billing period', 'Reply within two working days', 'Weekly workshop notes', '#lab-form-controls', 'Checkbox / RadioGroup / Switch'].every((s) => designSrc.includes(s)) &&
  ['# Forms', 'Checkbox', 'RadioGroup', 'Switch', 'indeterminate', 'fieldset', 'legend', 'There is a problem', 'role="status"', 'aria-describedby', 'aria-invalid', 'docs/templates/form-guide.md', 'AuthForm', 'npm run audit'].every((s) => formsDocSrc.includes(s)) &&
  !formsDocSrc.includes('TODO') && !formsDocSrc.includes('TBD') && !/lorem/i.test(formsDocSrc) &&
  ['docs/forms.md', 'Checkbox', 'RadioGroup', 'Switch'].every((s) => rootReadmeSrc.includes(s)) &&
  ['docs/forms.md', 'Checkbox', 'RadioGroup', 'Switch'].every((s) => playbookSrc.includes(s)) &&
  ['docs/forms.md', 'Checkbox', 'RadioGroup', 'Switch'].every((s) => starterReadmeSrc.includes(s)) &&
  designDocSrc.includes('docs/forms.md') && designDocSrc.includes('## Form controls') &&
  accessibilityDocSrc.includes('Form controls') &&
  readRepo('docs/changelog.md').toString('utf8').includes('Checkbox');
const formControlsCatalogMeta = JSON.parse(readRepo('catalog/components.meta.json').toString('utf8'));
const formControlsCatalogOk =
  catalogEntries.length === 44 &&
  ['Checkbox', 'RadioGroup', 'Switch'].every((n) => catalogEntries.some((c) => c.name === n && c.category === 'ui')) &&
  [[ 'Checkbox', 'checkbox.md', ['indeterminate'] ], [ 'RadioGroup', 'radio-group.md', ['options', 'legend'] ], [ 'Switch', 'switch.md', ['checked'] ]].every(([name, card, keys]) => {
    const cardPath = `docs/components/${card}`;
    if (!existsSync(new URL(cardPath, repoRootUrl))) return false;
    const text = readRepo(cardPath).toString('utf8');
    return text.includes('## Props') && text.includes('## Accessibility') && text.includes('44px') && keys.every((k) => text.includes(k)) &&
      (name !== 'Switch' || text.includes('role=switch') || text.includes('role="switch"'));
  }) &&
  ['Checkbox', 'RadioGroup', 'Switch'].every((n) => (formControlsCatalogMeta.components || []).some((c) => c.name === n)) &&
  ['src/components/ui/Checkbox.astro', 'src/components/ui/RadioGroup.astro', 'src/components/ui/Switch.astro', 'docs/forms.md', 'docs/components/checkbox.md', 'docs/components/radio-group.md', 'docs/components/switch.md'].every((rel) => existsSync(new URL(rel, starterRootUrl))) &&
  starterParityOk && starterSingleFiles.length === 50 && starterSingleFiles.includes('docs/forms.md') &&
  starterManifest.length === 138 &&
  starterComponentFiles.filter((rel) => rel.startsWith('src/components/ui/')).length === 27 &&
  starterComponentFiles.filter((rel) => rel.startsWith('docs/components/')).length === 44;
// Loading states: Button loading plus Spinner / Skeleton / Progress
// (quiet token-only indicators), the lab/docs wiring, and the
// catalog + starter sync for the new primitives.
const spinnerSrc = readRepo('src/components/ui/Spinner.astro').toString('utf8');
const skeletonSrc = readRepo('src/components/ui/Skeleton.astro').toString('utf8');
const skeletonStyleSrc = skeletonSrc.slice(skeletonSrc.indexOf('<style>'));
const progressSrc = readRepo('src/components/ui/Progress.astro').toString('utf8');
const loadingButtonCardSrc = readRepo('docs/components/button.md').toString('utf8');
const loadingDocSrc = readRepo('docs/loading.md').toString('utf8');
const loadingCatalogMeta = JSON.parse(readRepo('catalog/components.meta.json').toString('utf8'));
const noLoadingHardValues = (s) => !/#[0-9a-fA-F]{3,8}\b/.test(s) && !/(?:rgb|hsl|oklch)\s*\(/i.test(s) && !bareMsRe.test(s) && noRawTypeIn(s);
const loadingComponentsOk =
  ["size?: 'sm' | 'md' | 'lg'", 'label?: string', 'class?: string', '<span', "role={label ? 'status' : undefined}", "aria-hidden={label ? undefined : 'true'}", 'ds-spinner__ring', 'ds-spinner__label', 'aria-hidden="true"', "size = 'md'", '.ds-spinner__ring', 'border: 2px solid var(--border)', 'border-top-color: var(--accent-strong)', 'animation: ds-spinner-spin calc(var(--motion-duration-slow) * 4) linear infinite', '@keyframes ds-spinner-spin', 'prefers-reduced-motion: reduce', 'animation: none', 'width: 1rem', 'width: 1.5rem', 'width: 2rem'].every((s) => spinnerSrc.includes(s)) &&
  !spinnerSrc.includes('<script') && noLoadingHardValues(spinnerSrc) &&
  ["variant?: 'text' | 'block' | 'circle'", 'lines?: number', 'label?: string', 'class?: string', 'ds-skeleton', 'ds-skeleton__lines', 'ds-skeleton__line', 'ds-skeleton__shape', "role={label ? 'status' : undefined}", "aria-hidden={label ? undefined : 'true'}", 'aria-hidden="true"', 'Array.from({ length: lineCount })', 'var(--paper-raised)', 'var(--border)', 'var(--radius-pill)', 'var(--radius-card)'].every((s) => skeletonSrc.includes(s)) &&
  !skeletonSrc.includes('<script') && !skeletonStyleSrc.includes('animation:') && !skeletonStyleSrc.includes('@keyframes') && !skeletonStyleSrc.includes('transition:') && !skeletonStyleSrc.includes('shimmer') && !skeletonStyleSrc.includes('pulse') && noLoadingHardValues(skeletonSrc) &&
  ['label: string', 'value?: number', 'showValue?: boolean', 'class?: string', 'role="progressbar"', 'aria-labelledby={labelId}', 'aria-valuemin={isIndeterminate ? undefined : 0}', 'aria-valuemax={isIndeterminate ? undefined : 100}', 'aria-valuenow={isIndeterminate ? undefined : clamped}', 'isIndeterminate', '--ds-progress-value', 'ds-progress__track', 'ds-progress__fill', 'transition: width var(--motion-duration-slow) var(--motion-ease-out)', 'animation: ds-progress-slide calc(var(--motion-duration-slow) * 8) var(--motion-ease-out) infinite', '@keyframes ds-progress-slide', 'prefers-reduced-motion: reduce', 'transition: none', 'animation: none', 'translateX(30%)'].every((s) => progressSrc.includes(s)) &&
  !progressSrc.includes('aria-live') && !progressSrc.includes('role="status"') && !progressSrc.includes('role="alert"') && !progressSrc.includes('<script') && noLoadingHardValues(progressSrc);
const buttonLoadingOk =
  ['loading?: boolean;', 'loading = false', 'isDisabled = disabled || loading', "aria-busy={loading ? 'true' : undefined}", "disabled={Tag === 'button' ? isDisabled : undefined}", "href && !isDisabled ? 'a'", 'ds-btn--loading', '{loading && <span class="ds-btn__spinner" aria-hidden="true"></span>}', '!loading && icon', '.ds-btn__spinner', 'width: 1em', 'height: 1em', 'border: var(--border-punch) solid currentColor', 'border-top-color: transparent', 'border-radius: var(--radius-pill)', 'animation: ds-btn-spin calc(var(--motion-duration-slow) * 4) linear infinite', '@keyframes ds-btn-spin', 'prefers-reduced-motion: reduce', '.ds-btn__spinner { animation: none; }'].every((s) => buttonSrc.includes(s)) &&
  noLoadingHardValues(buttonSrc) && loadingButtonCardSrc.includes('loading');
const loadingLabDocsOk =
  ['import Spinner', 'import Skeleton', 'import Progress', 'data-lab="loading"', 'id="lab-loading"', '<Button loading', 'data-voice="quiet"', '<Spinner', '<Skeleton', '<Progress', 'label="Uploading photos"', 'value={60}', 'label="Checking availability"', 'lines={3}', '#lab-loading', 'Loading states'].every((s) => designSrc.includes(s)) &&
  ['# Loading states', 'Spinner', 'Skeleton', 'Progress', 'Button loading', 'aria-busy', 'role="status"', 'progressbar', 'aria-valuenow', 'indeterminate', 'prefers-reduced-motion', 'calc(var(--motion-duration-slow)', 'aria-labelledby', 'aria-hidden'].every((s) => loadingDocSrc.includes(s)) &&
  !loadingDocSrc.includes('TODO') && !loadingDocSrc.includes('TBD') && !/lorem/i.test(loadingDocSrc) &&
  ['docs/loading.md', 'Spinner', 'Skeleton', 'Progress', 'loading'].every((s) => rootReadmeSrc.includes(s)) &&
  ['docs/loading.md', 'Spinner', 'Skeleton', 'Progress'].every((s) => playbookSrc.includes(s)) &&
  ['docs/loading.md', 'Spinner', 'Skeleton', 'Progress'].every((s) => starterReadmeSrc.includes(s)) &&
  designDocSrc.includes('## Loading states') && designDocSrc.includes('docs/loading.md') && designDocSrc.includes('Progress') && designDocSrc.includes('Spinner') && designDocSrc.includes('Skeleton') &&
  accessibilityDocSrc.includes('Loading states') &&
  ['Spinner', 'Skeleton', 'Progress'].every((s) => readRepo('docs/changelog.md').toString('utf8').includes(s));
const loadingCatalogOk =
  catalogEntries.length === 44 &&
  ['Spinner', 'Skeleton', 'Progress'].every((n) => catalogEntries.some((c) => c.name === n && c.category === 'ui')) &&
  (catalogEntries.find((c) => c.name === 'Button')?.props ?? []).some((p) => p.name === 'loading') && loadingButtonCardSrc.includes('loading') &&
  [['Spinner', 'spinner.md', ['# Spinner', 'role=status', 'prefers-reduced-motion']], ['Skeleton', 'skeleton.md', ['# Skeleton', 'role=status', 'reduced-motion']], ['Progress', 'progress.md', ['# Progress', 'role=progressbar', 'prefers-reduced-motion']]].every(([name, card, keys]) => {
    const cardPath = `docs/components/${card}`;
    if (!existsSync(new URL(cardPath, repoRootUrl))) return false;
    const text = readRepo(cardPath).toString('utf8');
    return text.includes('## Props') && text.includes('## Accessibility') && text.includes(name) && keys.every((k) => text.includes(k));
  }) &&
  ['Spinner', 'Skeleton', 'Progress'].every((n) => (loadingCatalogMeta.components || []).some((c) => c.name === n)) &&
  ['src/components/ui/Spinner.astro', 'src/components/ui/Skeleton.astro', 'src/components/ui/Progress.astro', 'docs/loading.md', 'docs/components/spinner.md', 'docs/components/skeleton.md', 'docs/components/progress.md'].every((rel) => existsSync(new URL(rel, starterRootUrl))) &&
  starterParityOk && starterManifest.includes('docs/loading.md') && starterSingleFiles.length === 50 && starterManifest.length === 138;
// Alert: persistent inline status (four tones, punch paper frame,
// status chip, actions slot, opt-in dismissible + live role).
const alertSrc = readRepo('src/components/ui/Alert.astro').toString('utf8');
const alertsDocSrc = readRepo('docs/alerts.md').toString('utf8');
const alertCardSrc = readRepo('docs/components/alert.md').toString('utf8');
const alertCatalogMeta = JSON.parse(readRepo('catalog/components.meta.json').toString('utf8'));
const alertSrcNoComments = alertSrc.replace(/\/\/.*$/gm, '');
const alertComponentContractOk =
  ["tone?: 'info' | 'success' | 'warning' | 'error'", 'title: string', 'headingLevel?: 2 | 3 | 4', 'body?: string', "role?: 'status' | 'alert'", 'dismissible?: boolean', 'dismissLabel?: string', 'id?: string', 'class?: string', "tone = 'info'", 'headingLevel = 3', 'dismissible = false', "dismissLabel = 'Dismiss alert'", '<section', 'aria-labelledby={titleId}', 'role={role}', 'ds-alert', '`ds-alert--${tone}`', 'data-alert', '<Heading class="ds-alert__title" id={titleId}>{title}</Heading>', '{body && <p class="ds-alert__body">{body}</p>}', "Astro.slots.has('actions')", 'ds-alert__actions', '<slot name="actions"', '{dismissible &&', 'ds-alert__dismiss', 'aria-label={dismissLabel}', 'data-alert-dismiss', '<Icon name="close" size={16} />', "'check'", "'info'", "'warning'", '<Icon name={chipIcon} size={18} />', '.ds-alert[hidden] { display: none; }'].every((s) => alertSrc.includes(s)) &&
  !alertSrcNoComments.includes('role="alert"') &&
  !alertSrc.includes('<a') && !alertSrc.includes('<img') && !alertSrc.includes('http://') && !alertSrc.includes('https://') &&
  !alertSrc.includes('transition:') && !alertSrc.includes('animation:') && !alertSrc.includes('@keyframes') &&
  !/#[0-9a-fA-F]{3,8}\b/.test(alertSrc) && !bareMsRe.test(alertSrc) && noRawTypeIn(alertSrc);
const alertTonesOk =
  ['.ds-alert--info .ds-alert__chip { background-color: var(--status-info-soft); color: var(--accent-ink); }', '.ds-alert--success .ds-alert__chip { background-color: var(--status-success-soft); color: var(--accent-ink); }', '.ds-alert--warning .ds-alert__chip { background-color: var(--status-warning-soft); color: var(--status-warning-strong); }', '.ds-alert--error .ds-alert__chip { background-color: var(--status-error-soft); color: var(--status-error-strong); }', '.ds-alert--warning .ds-alert__title { color: var(--status-warning-strong); }', '.ds-alert--error .ds-alert__title { color: var(--status-error-strong); }', 'color: var(--muted)', 'var(--border-punch)', 'var(--radius-punch)', 'box-shadow: 3px 3px 0 var(--ink)', 'width: 2.75rem; height: 2.75rem', '.ds-alert__dismiss:focus-visible { outline: 2px solid var(--accent-strong);', '.ds-alert__dismiss:hover { background-color: var(--paper); color: var(--ink); }', 'aria-hidden="true"', 'ds:alert-dismiss', 'alert.hidden = true', "closest('.ds-alert')", 'CustomEvent', 'bubbles: true', 'compareDocumentPosition', 'main-content', '.focus()'].every((s) => alertSrc.includes(s)) &&
  !alertSrc.includes('setTimeout') && !alertSrc.includes('setInterval') && !alertSrc.includes('transition:') && !alertSrc.includes('animation:') &&
  !alertSrcNoComments.includes('role="alert"') &&
  quietBlock.includes('[data-voice="quiet"] .ds-alert') && quietBlock.includes('border: var(--border-hairline) solid var(--border)') && quietBlock.includes('border-radius: var(--radius-card)') && quietBlock.includes('box-shadow: none') &&
  css.includes('current page, and Alert') &&
  accessibilityDocSrc.includes('## Alerts');
const alertLabDocsOk =
  ['import Alert', 'data-lab="alert"', 'id="lab-alert"', '<Alert', 'tone="info"', 'tone="success"', 'tone="warning"', 'tone="error"', 'New: draft saving is on', 'Request AA-1042 saved', 'Planned maintenance on Saturday', 'Could not save changes', 'Chat message saved', 'dismissible', 'slot="actions"', '#lab-alert', 'Alert'].every((s) => designSrc.includes(s)) &&
  quietSection.includes('<Alert') &&
  ['# Alerts', 'Alert', 'Toast', 'ErrorState', 'role="status"', 'role="alert"', 'aria-labelledby', 'dismissible', 'Dismiss alert', 'ds:alert-dismiss', 'data-voice="quiet"', 'status-warning-strong', 'status-error-strong', 'headingLevel', 'actions', 'auto-dismiss', 'npm run audit'].every((s) => alertsDocSrc.includes(s)) &&
  !alertsDocSrc.includes('TODO') && !alertsDocSrc.includes('TBD') && !/lorem/i.test(alertsDocSrc) &&
  ['docs/alerts.md', 'Alert', 'alerts'].every((s) => rootReadmeSrc.includes(s)) &&
  ['docs/alerts.md', 'Alert'].every((s) => playbookSrc.includes(s)) &&
  ['docs/alerts.md', 'Alert'].every((s) => starterReadmeSrc.includes(s)) &&
  designDocSrc.includes('## Alerts') && designDocSrc.includes('docs/alerts.md') && designDocSrc.includes('Alert') &&
  accessibilityDocSrc.includes('## Alerts') &&
  readRepo('docs/changelog.md').toString('utf8').includes('Alert');
const alertCatalogStarterOk =
  catalogEntries.length === 44 &&
  catalogEntries.some((c) => c.name === 'Alert' && c.category === 'ui') &&
  ['tone', 'title', 'dismissible', 'role', 'body', 'ds:alert-dismiss', '## Accessibility'].every((s) => alertCardSrc.includes(s)) &&
  (alertCatalogMeta.components || []).some((c) => c.name === 'Alert') &&
  ['src/components/ui/Alert.astro', 'docs/components/alert.md', 'docs/alerts.md'].every((rel) => existsSync(new URL(rel, starterRootUrl))) &&
  starterParityOk && starterSingleFiles.includes('docs/alerts.md') && starterSingleFiles.length === 50 && starterManifest.length === 138 &&
  css.includes('[data-voice="quiet"] .ds-alert');
// Theming: ThemeToggle (three-state System/Light/Dark quiet hairline
// segmented group), the Base no-FOUC pre-paint script + meta
// color-scheme + theme.css mapping, the lab/docs wiring, and the
// catalog + starter sync for the new primitive.
const themeToggleSrc = readRepo('src/components/ui/ThemeToggle.astro').toString('utf8');
const themingDocSrc = readRepo('docs/theming.md').toString('utf8');
const themeToggleCardSrc = readRepo('docs/components/theme-toggle.md').toString('utf8');
const themingCatalogMeta = JSON.parse(readRepo('catalog/components.meta.json').toString('utf8'));
const baseMetaIdx = baseSrc.indexOf('<meta name="color-scheme" content="light dark" />');
const baseScriptIdx = baseSrc.indexOf('<script is:inline>');
const baseTitleIdx = baseSrc.indexOf('<title>');
const themeBaseStart = css.indexOf(':root {');
const themeBaseEnd = themeBaseStart >= 0 ? css.indexOf('html {', themeBaseStart) : -1;
const themeBaseSegment = themeBaseStart >= 0 && themeBaseEnd > themeBaseStart ? css.slice(themeBaseStart, themeBaseEnd) : '';
const themeToggleComponentContractOk =
  ['label?: string', 'class?: string', "label = 'Theme'", 'class: className, ...rest', `<div {...rest} class:list={['ds-theme-toggle', className]} role="group" aria-label={label} data-theme-toggle>`, 'data-theme-option="system" aria-pressed="true">System', 'data-theme-option="light" aria-pressed="false">Light', 'data-theme-option="dark" aria-pressed="false">Dark', '<button type="button"', "const STORAGE_KEY = 'ds-theme'", "window.matchMedia('(prefers-color-scheme: dark)')", 'window.localStorage.getItem(STORAGE_KEY)', 'window.localStorage.setItem(STORAGE_KEY, normalized)', 'window.localStorage.removeItem(STORAGE_KEY)', 'catch (error)', "media.addEventListener('change'", "getMode() !== 'system'", "window.addEventListener('storage'", 'event.key === STORAGE_KEY', 'ds:theme-change', "new CustomEvent('ds:theme-change', { bubbles: true, detail: { mode: normalized, theme: resolved } })", "root.classList.toggle('dark', resolved === 'dark')", 'root.dataset.themeMode = normalized', "meta.setAttribute('content', normalized === 'system' ? 'light dark' : normalized)", "button.setAttribute('aria-pressed', active ? 'true' : 'false')", 'dsThemeToggleBound', '.ds-theme-toggle', 'min-height: 2.75rem', 'border: var(--border-hairline) solid var(--border)', 'border-radius: var(--radius-pill)', 'background-color: var(--paper-raised)', '.ds-theme-toggle__option[aria-pressed="true"] { background-color: var(--accent-soft); color: var(--accent-strong); }', '.ds-theme-toggle__option:focus-visible { outline: 2px solid var(--accent-strong); outline-offset: 2px; }', '.ds-theme-toggle__option[aria-pressed="false"]:hover { background-color: var(--paper); color: var(--ink); }'].every((s) => themeToggleSrc.includes(s)) &&
  (themeToggleSrc.match(/<button type="button"/g) || []).length === 3 &&
  !themeToggleSrc.includes('role="switch"') &&
  !themeToggleSrc.includes('transition:') && !themeToggleSrc.includes('animation:') && !themeToggleSrc.includes('@keyframes') &&
  !themeToggleSrc.includes('outline: none') && !themeToggleSrc.includes('outline: 0') &&
  !/#[0-9a-fA-F]{3,8}\b/.test(themeToggleSrc) && !/(?:rgb|hsl|oklch)\s*\(/i.test(themeToggleSrc) && !bareMsRe.test(themeToggleSrc) && noRawTypeIn(themeToggleSrc);
const baseNoFoucThemingOk =
  baseMetaIdx >= 0 && baseScriptIdx > baseMetaIdx && baseTitleIdx > baseScriptIdx &&
  ['<meta name="color-scheme" content="light dark" />', '<script is:inline>', "window.localStorage.getItem('ds-theme')", 'try', 'catch (error)', "if (stored !== 'light' && stored !== 'dark') stored = null;", "window.matchMedia('(prefers-color-scheme: dark)').matches", 'root.dataset.themeMode = mode', "root.classList.toggle('dark', resolvedDark)", 'document.querySelector(\'meta[name="color-scheme"]\')', "meta.setAttribute('content', readStored || 'light dark')", 'document.documentElement', "import '../styles/theme.css'", 'href="#main-content"'].every((s) => baseSrc.includes(s)) &&
  !/<script is:inline[^>]*(src=|type=|defer|async)/.test(baseSrc) && !baseSrc.includes('type="module"') &&
  ['color-scheme: light dark;', ':root:has(> head > meta[name="color-scheme"][content="dark"])', 'color-scheme: dark;', ':root:has(> head > meta[name="color-scheme"][content="light"])', 'color-scheme: light;', '@custom-variant dark', '@theme'].every((s) => css.includes(s)) &&
  themeBaseSegment.length > 0 && css.indexOf('@layer base') >= 0 && themeBaseStart > css.indexOf('@layer base') &&
  !themeBaseSegment.includes('transition:') && !themeBaseSegment.includes('animation:');
const themingLabDocsOk =
  ['import ThemeToggle', 'data-lab="theming"', 'id="lab-theming"', '<ThemeToggle', '<h2>Theming</h2>', '#lab-theming', 'Theming'].every((s) => designSrc.includes(s)) &&
  ['# Theming', 'ThemeToggle', 'System', 'Light', 'Dark', 'ds-theme', 'color-scheme', 'meta', 'prefers-color-scheme', 'localStorage', 'no flash', 'FOUC', 'data-theme-mode', 'ds:theme-change', 'try/catch', 'images', 'color-scheme: light dark', 'npm run build', 'ThemeToggle.astro', '## How theme resolution works', '## No flash before first paint', '## ThemeToggle', '## Dark mode for pages and images', '## Accessibility', '## Verification'].every((s) => themingDocSrc.includes(s)) &&
  !themingDocSrc.includes('TODO') && !themingDocSrc.includes('TBD') && !/lorem/i.test(themingDocSrc) &&
  ['docs/theming.md', 'ThemeToggle', 'theming'].every((s) => rootReadmeSrc.includes(s)) &&
  ['docs/theming.md', 'ThemeToggle'].every((s) => playbookSrc.includes(s)) &&
  ['docs/theming.md', 'ThemeToggle', 'theming'].every((s) => starterReadmeSrc.includes(s)) &&
  designDocSrc.includes('## Theming') && designDocSrc.includes('docs/theming.md') && designDocSrc.includes('ThemeToggle') &&
  accessibilityDocSrc.includes('## Theming') &&
  readRepo('docs/changelog.md').toString('utf8').includes('ThemeToggle') && readRepo('docs/changelog.md').toString('utf8').includes('theming');
const themingCatalogStarterOk =
  catalogEntries.length === 44 &&
  catalogEntries.some((c) => c.name === 'ThemeToggle' && c.category === 'ui') &&
  ['label', 'role=group', 'aria-pressed', 'System', 'Light', 'Dark', 'ds:theme-change', 'ds-theme', '## Accessibility'].every((s) => themeToggleCardSrc.includes(s)) &&
  (themingCatalogMeta.components || []).some((c) => c.name === 'ThemeToggle') &&
  ['src/components/ui/ThemeToggle.astro', 'docs/components/theme-toggle.md', 'docs/theming.md'].every((rel) => existsSync(new URL(rel, starterRootUrl))) &&
  readStarter('src/layouts/Base.astro').toString('utf8').includes('<meta name="color-scheme" content="light dark" />') &&
  readStarter('src/layouts/Base.astro').toString('utf8').includes('<script is:inline>') &&
  readStarter('src/layouts/Base.astro').toString('utf8').includes("window.localStorage.getItem('ds-theme')") &&
  readStarter('src/styles/theme.css').toString('utf8').includes(':root:has(> head > meta[name="color-scheme"][content="dark"])') &&
  starterParityOk && starterManifest.includes('docs/theming.md') && starterSingleFiles.length === 50 && starterManifest.length === 138;
// Icons: curated 60-name Phosphor Regular set (explicit static imports +
// fixed map), the docs/icons.md + catalog accessibility contract, the
// lab #lab-icons gallery and docs wiring, and the catalog/starter sync.
const iconsDocSrc = readRepo('docs/icons.md').toString('utf8');
const iconCardSrc = readRepo('docs/components/icon.md').toString('utf8');
const iconsCatalogMeta = JSON.parse(readRepo('catalog/components.meta.json').toString('utf8'));
const iconEntryMeta = (iconsCatalogMeta.components || []).find((c) => c.name === 'Icon');
const iconEntryCatalog = catalogEntries.find((c) => c.name === 'Icon');
const iconMetaText = iconEntryMeta ? [...(iconEntryMeta.variants || []), ...(iconEntryMeta.accessibility || [])].join(' ') : '';
const iconCatalogText = iconEntryCatalog ? [...(iconEntryCatalog.variants || []), ...(iconEntryCatalog.accessibility || [])].join(' ') : '';
const iconSetNames = ['home', 'menu', 'search', 'arrow-left', 'arrow-right', 'arrow-up', 'arrow-down', 'caret-left', 'caret-right', 'caret-down', 'caret-up', 'external-link', 'plus', 'minus', 'close', 'check', 'edit', 'trash', 'copy', 'download', 'upload', 'share', 'link', 'filter', 'settings', 'refresh', 'print', 'dots-three', 'dots-vertical', 'eye', 'eye-off', 'sun', 'moon', 'file', 'folder', 'image', 'paperclip', 'tag', 'tray', 'envelope', 'phone', 'map-pin', 'globe', 'bell', 'user', 'users', 'sign-in', 'sign-out', 'lock', 'info', 'warning', 'check-circle', 'x-circle', 'question', 'clock', 'calendar', 'sort', 'chart-bar', 'shopping-cart', 'credit-card'];
const iconUnionSegment = iconSrc.slice(iconSrc.indexOf('export type IconName'), iconSrc.indexOf(';', iconSrc.indexOf('export type IconName')));
const iconUnionNames = [...iconUnionSegment.matchAll(/'([^']+)'/g)].map((m) => m[1]);
const iconImportLines = iconSrc.match(/from 'phosphor-astro\/[^']+'/g) || [];
const starterIconSrc = (() => { try { return readStarter('src/components/ui/Icon.astro').toString('utf8'); } catch { return ''; } })();
const accessibilityIconsStart = accessibilityDocSrc.indexOf('## Icons');
const accessibilityIconsEnd = accessibilityIconsStart >= 0 ? accessibilityDocSrc.indexOf('\n## ', accessibilityIconsStart + 1) : -1;
const accessibilityIconsSegment = accessibilityIconsStart >= 0 ? accessibilityDocSrc.slice(accessibilityIconsStart, accessibilityIconsEnd > accessibilityIconsStart ? accessibilityIconsEnd : undefined) : '';
const iconSetOk =
  ['name: IconName', 'size = 20', 'label', "aria-hidden={label ? undefined : 'true'}", "role={label ? 'img' : undefined}", 'aria-label={label}', 'SPDX-License-Identifier: MIT', 'phosphor-astro 2.1.0', 'export type IconName', 'Record<IconName, any>', 'new tokens'].every((s) => iconSrc.includes(s)) &&
  iconSetNames.length === 60 &&
  iconImportLines.length === 60 &&
  iconUnionNames.length === 60 &&
  iconSetNames.every((n) => iconUnionNames.filter((u) => u === n).length === 1) &&
  iconSetNames.every((n) => iconSrc.split(`'${n}':`).length - 1 === 1) &&
  ["'home': House", "'menu': List", "'edit': PencilSimple", "'external-link': ArrowSquareOut", "'close': X", "'check-circle': CheckCircle", "'x-circle': XCircle", "'shopping-cart': ShoppingCart", "'credit-card': CreditCard", "'chart-bar': ChartBar", "'settings': GearSix", "'filter': FunnelSimple", "'download': DownloadSimple", "'upload': UploadSimple", "'share': ShareNetwork", "'link': LinkSimple", "'refresh': ArrowClockwise", "'dots-vertical': DotsThreeVertical", "'calendar': CalendarBlank", "'file': FileText", "'user': UserCircle", "'warning': WarningCircle"].every((s) => iconSrc.includes(s)) &&
  !iconSrc.includes('import(') &&
  !iconSrc.includes('${') &&
  !/(Fill|Bold|Thin|Duotone)/.test(iconSrc) &&
  !iconSrc.includes('<script') && !iconSrc.includes('<style') &&
  !/#[0-9a-fA-F]{3,8}\b/.test(iconSrc) && !bareMsRe.test(iconSrc) && noRawTypeIn(iconSrc);
const iconAccessibilityOk =
  ['# Icons', 'Navigation', 'Actions & controls', 'Content & media', 'Connection & account', 'Status & feedback', 'Data & commerce', 'currentColor', 'aria-hidden="true"', 'role="img"', 'aria-label', 'ariaLabel', 'triggerLabel', 'Tooltip', '44px', '1.4.11', '3:1', '3.2.4', 'Regular', 'Phosphor 2.1.0', 'MIT', 'label', 'default 20', 'no new tokens'].every((s) => iconsDocSrc.includes(s)) &&
  ['| 14 |', '| 16 |', '| 18 |', '| 24 |'].every((s) => iconsDocSrc.includes(s)) &&
  iconSetNames.every((n) => iconsDocSrc.includes(n)) &&
  !iconsDocSrc.includes('TODO') && !iconsDocSrc.includes('TBD') && !/lorem/i.test(iconsDocSrc) &&
  Boolean(iconEntryMeta) && iconEntryMeta.category === 'ui' &&
  iconMetaText.includes('60') && iconMetaText.includes('six groups') && iconMetaText.includes('currentColor') && iconMetaText.includes('aria-hidden') && iconMetaText.includes('role=img') && iconMetaText.includes('Tooltip') && iconMetaText.includes('44px') &&
  ['# Icon', 'IconName', '60', 'six groups', 'currentColor', 'aria-hidden="true"', 'role=img', 'aria-label', 'ariaLabel', 'triggerLabel', 'Tooltip', '44px', '| name |', '| size |', '| label |'].every((s) => iconCardSrc.includes(s)) &&
  accessibilityIconsStart >= 0 &&
  ['## Icons', 'aria-hidden="true"', 'role="img"', 'aria-label', 'ariaLabel', 'triggerLabel', 'Tooltip', '44px', '1.4.11', '3:1', '3.2.4', 'docs/icons.md', '60'].every((s) => accessibilityIconsSegment.includes(s));
const iconLabDocsOk =
  ['type IconName', 'const iconGroups', 'data-lab="icons"', 'id="lab-icons"', '<Icon name={name} size={20} />', 'data-icon={name}', '#lab-icons', 'Icons'].every((s) => designSrc.includes(s)) &&
  iconSetNames.every((n) => designSrc.includes(`'${n}'`)) &&
  ['docs/icons.md', 'Icons', '60'].every((s) => rootReadmeSrc.includes(s)) &&
  ['docs/icons.md', 'Icon', '60'].every((s) => playbookSrc.includes(s)) &&
  ['docs/icons.md', '60'].every((s) => starterReadmeSrc.includes(s)) &&
  designDocSrc.includes('## Icons') && designDocSrc.includes('docs/icons.md') && designDocSrc.includes('60') &&
  readRepo('docs/changelog.md').toString('utf8').includes('60') && readRepo('docs/changelog.md').toString('utf8').includes('icons');
const iconsCatalogStarterOk =
  catalogEntries.length === 44 &&
  Boolean(iconEntryCatalog) && iconEntryCatalog.category === 'ui' &&
  iconCatalogText.includes('60') && iconCatalogText.includes('six') && iconCatalogText.includes('currentColor') && iconCatalogText.includes('aria-hidden') && iconCatalogText.includes('Tooltip') && iconCatalogText.includes('44px') &&
  iconCardSrc.includes('60') && iconCardSrc.includes('six groups') && iconCardSrc.includes('currentColor') &&
  existsSync(new URL('docs/components/icon.md', repoRootUrl)) &&
  ['docs/icons.md', 'src/components/ui/Icon.astro', 'docs/components/icon.md'].every((rel) => existsSync(new URL(rel, starterRootUrl))) &&
  starterParityOk && starterManifest.includes('docs/icons.md') && starterSingleFiles.length === 50 && starterManifest.length === 138 &&
  (starterIconSrc.match(/from 'phosphor-astro\//g) || []).length === 60 &&
  starterIconSrc.includes("'home': House") && starterIconSrc.includes("aria-hidden={label ? undefined : 'true'}");
const navigationDocSrc = readRepo('docs/navigation.md').toString('utf8');
const headerCardSrc = readRepo('docs/components/header.md').toString('utf8');
const headerEntryCatalog = catalogEntries.find((c) => c.name === 'Header');
const headerCatalogText = headerEntryCatalog ? [...(headerEntryCatalog.variants || []), ...(headerEntryCatalog.accessibility || []), ...(headerEntryCatalog.useFor || [])].join(' ') : '';
const starterHeaderSrc = (() => { try { return readStarter('src/components/patterns/Header.astro').toString('utf8'); } catch { return ''; } })();
const headerStyleSegment = headerSrc.slice(headerSrc.indexOf('<style>'));
const changelogSrcForNav = readRepo('docs/changelog.md').toString('utf8');
const mobileNavDisclosureOk =
  ['navLabel?: string', "navLabel = 'Primary'", 'data-ds-sitehead', 'data-ds-nav-toggle', '<button', 'aria-expanded="false"', 'aria-controls={navId}', 'hidden', 'ds-sitehead__toggle', 'ds-sitehead__toggle-label--open', '>Menu<', 'Close', 'name="menu"', 'name="close"', 'aria-hidden="true"', 'ds-sitehead__panel', 'id={navId}', 'data-ds-nav-panel', '<Nav items={items} ariaLabel={navLabel} />', "Astro.slots.has('actions')", 'ds-sitehead__actions', '<slot name="actions" />', 'min-height: 2.75rem', 'border: var(--border-hairline) solid var(--border)', 'border-radius: var(--radius-pill)', 'background-color: var(--paper-raised)', ':focus-visible', 'outline: 2px solid var(--accent-strong)', 'outline-offset: 2px', '@media (max-width: 55.99rem)', 'display: contents', 'is-enhanced', "[aria-expanded='true'] ~ .ds-sitehead__panel", ':global(.ds-nav__list)', ':global(.ds-nav__link)', ":global(.ds-nav__link[aria-current='page'])", 'background-color: var(--accent-soft)', 'color: var(--accent-strong)', 'font-weight: 700', '.ds-sitehead__actions :global(.ds-btn)'].every((s) => headerSrc.includes(s)) &&
  !headerSrc.includes('role="menu"') &&
  !headerSrc.includes('transition:') && !headerSrc.includes('animation:') && !headerSrc.includes('@keyframes') &&
  !bareMsRe.test(headerSrc) && !/#[0-9a-fA-F]{3,8}\b/.test(headerSrc) && noRawTypeIn(headerSrc) &&
  !headerSrc.includes('overflow: hidden') && !headerSrc.includes('body.style.overflow') && !headerSrc.includes('inert') &&
  !headerSrc.includes("event.key === 'Tab'");
const mobileNavScriptOk =
  ["querySelectorAll('[data-ds-sitehead]')", 'dsSiteheadBound', "classList.add('is-enhanced')", 'toggle.hidden = false', "window.matchMedia('(min-width: 56rem)')", 'isOpen', 'setOpen', 'function setOpen(open: boolean, returnFocus: boolean)', 'aria-expanded', 'Escape', 'event.preventDefault()', 'setOpen(false, true)', 'toggle.focus()', 'focusout', 'relatedTarget', 'root.contains(next)', "document.addEventListener('click'", "panel.addEventListener('click'", "closest('a')", "desktop.addEventListener('change'", 'desktop.matches', 'setOpen(false, false)', '.ds-sitehead__toggle { display: none;', '.ds-sitehead__panel { display: contents; }', '.ds-sitehead__panel { display: grid;', '.ds-sitehead.is-enhanced .ds-sitehead__panel { display: none; }', "[aria-expanded='true'] ~ .ds-sitehead__panel { display: grid; }", '.ds-sitehead.is-enhanced .ds-sitehead__toggle { display: inline-flex;'].every((s) => headerSrc.includes(s)) &&
  !headerSrc.includes('setInterval') && !headerSrc.includes('setTimeout') && !headerSrc.includes('requestAnimationFrame') &&
  !headerSrc.includes("overflow = 'hidden'") && !headerSrc.includes('inert') && !headerSrc.includes("event.key === 'Tab'") &&
  !headerStyleSegment.includes('transition:') && !headerStyleSegment.includes('animation:');
const navigationDocsLabOk =
  ['# Navigation', 'Header', 'Nav', 'Menu', 'disclosure', 'aria-expanded', 'aria-controls', '56rem', 'Close', 'Escape', 'outside click', 'focusout', 'link activation', 'breakpoint', 'no focus trap', 'no scroll lock', 'no-JS', 'hidden', 'role="menu"', 'aria-current="page"', '44px', '2.75rem', 'quiet hairline', 'no animations', 'data-lab="mobile-nav"', 'docs/navigation.md'].every((s) => navigationDocSrc.includes(s)) &&
  !navigationDocSrc.includes('TODO') && !navigationDocSrc.includes('TBD') && !/lorem/i.test(navigationDocSrc) &&
  ['data-lab="mobile-nav"', 'id="lab-mobile-nav"', 'href="#lab-mobile-nav"', 'Mobile navigation', '56rem', 'aria-expanded', 'aria-current', 'docs/navigation.md'].every((s) => designSrc.includes(s)) &&
  ['docs/navigation.md', 'Mobile navigation', '56rem', 'disclosure'].every((s) => rootReadmeSrc.includes(s)) &&
  ['docs/navigation.md', 'Header', '56rem', 'disclosure'].every((s) => playbookSrc.includes(s)) &&
  ['docs/navigation.md', '56rem', 'mobile navigation'].every((s) => starterReadmeSrc.includes(s)) &&
  ['## Mobile navigation', 'docs/navigation.md', '56rem'].every((s) => designDocSrc.includes(s)) &&
  accessibilityDocSrc.includes('## Mobile navigation') &&
  ['Mobile navigation', 'mobile navigation', 'Header', '56rem', 'docs/navigation.md'].every((s) => changelogSrcForNav.includes(s));
const mobileNavCatalogOk =
  catalogEntries.length === 44 &&
  Boolean(headerEntryCatalog) && headerEntryCatalog.category === 'pattern' &&
  ['56rem', 'disclosure', 'aria-expanded', 'aria-controls', 'Escape', 'no focus trap', '2.75rem'].every((s) => headerCatalogText.includes(s)) &&
  ['56rem', 'disclosure', 'aria-expanded', 'aria-controls', 'Escape', 'no focus trap', '2.75rem'].every((s) => headerCardSrc.includes(s)) &&
  starterParityOk && starterManifest.includes('docs/navigation.md') && starterSingleFiles.length === 50 && starterManifest.length === 138 &&
  ['docs/navigation.md', 'docs/components/header.md', 'src/components/patterns/Header.astro'].every((rel) => existsSync(new URL(rel, starterRootUrl))) &&
  ['data-ds-sitehead', 'aria-expanded="false"', '55.99rem', '56rem'].every((s) => starterHeaderSrc.includes(s));
// Table enhancements: labelled focusable scroll region + Column
// align/tabular, native selection, quiet row-action Menus, and the
// docs/catalog/starter wiring.
const tableSrc = readRepo('src/components/ui/Table.astro').toString('utf8');
const tableStyleSegment = tableSrc.slice(tableSrc.indexOf('<style>'));
const tableDocsSrc = readRepo('docs/table.md').toString('utf8');
const tableCatalogEntry = catalogEntries.find((c) => c.name === 'Table');
const tableCatalogText = tableCatalogEntry ? [...(tableCatalogEntry.events || []), ...(tableCatalogEntry.variants || []), ...(tableCatalogEntry.accessibility || [])].join(' ') : '';
const tableCardSrc = (() => { try { return readRepo('docs/components/table.md').toString('utf8'); } catch { return ''; } })();
const starterTableSrc = (() => { try { return readStarter('src/components/ui/Table.astro').toString('utf8'); } catch { return ''; } })();
const tableChangelogSrc = readRepo('docs/changelog.md').toString('utf8');
const tableScrollRegionOk =
  ["align?: 'start' | 'end'", 'tabular?: boolean', 'selectable?: boolean', 'rowIdKey?: string', 'selected?: string[]', 'rowActions?: MenuItem[]', 'rowActionsLabel?: string', 'selectable = false', "rowActionsLabel = 'Actions'", 'data-table-region', 'role="region"', 'tabindex="0"', 'aria-labelledby={captionId}', "aria-label={caption ? undefined : 'Scrollable table'}", 'captionId', 'visibleColumns', 'ds-table--wide', 'visibleColumns > 4', '.ds-table--wide { min-width: 40rem; }', '.ds-tablewrap:focus-visible', 'outline: 2px solid var(--accent-strong)', 'outline-offset: 2px', '.ds-table th.ds-table__cell--end', 'text-align: right', '.ds-table__cell--tabular', 'font-variant-numeric: tabular-nums', '.ds-table__sort--end', 'justify-content: flex-end', 'width: 100%', '<caption class="ds-table__caption" id={captionId}>', '<th scope="col"', '.ds-table__actionshead', '.ds-table__sr', 'clip: rect(0, 0, 0, 0)'].every((s) => tableSrc.includes(s)) &&
  !tableSrc.includes('aria-sort={col.sortable') &&
  !tableStyleSegment.includes('position: sticky') && !tableStyleSegment.includes('display: block') &&
  !/#[0-9a-fA-F]{3,8}\b/.test(tableStyleSegment) && !bareMsRe.test(tableStyleSegment) &&
  [...tableStyleSegment.matchAll(/(?:font-size|line-height|letter-spacing):\s*([^\s;]+)/g)].every((m) => m[1].startsWith('var(--type-')) &&
  !tableStyleSegment.includes('transition:') && !tableStyleSegment.includes('animation:') && !tableStyleSegment.includes('@keyframes');
const tableSelectionOk =
  ['selectable &&', '<input type="checkbox" class="ds-table__select" data-table-select-all aria-label="Select all rows"', '<input type="checkbox" class="ds-table__select" data-table-select-row value={rowId} aria-label={`Select row ${rowId}`} checked={initialSelected.has(rowId)}', "class:list={{ 'is-selected': selectable && isSelected }}", 'data-row-id={rowId}', '.ds-table__selectwrap', 'min-width: 2.75rem', 'min-height: 2.75rem', '.ds-table__select', 'accent-color: var(--accent-strong)', '.ds-table tbody tr.is-selected', 'background-color: var(--accent-soft)', 'color: var(--accent-strong)', 'data-table-selection-status', 'role="status" aria-live="polite" aria-atomic="true"', 'syncSelection', 'selectAll.indeterminate = checked.length > 0 && checked.length < rowChecks.length', 'selectAll.checked = checked.length > 0 && checked.length === rowChecks.length', 'ds:table-select', 'selectedIds: checked.map((box) => box.value)', 'count: checked.length', "${checked.length} ${checked.length === 1 ? 'row' : 'rows'} selected", 'rowChecks.forEach', 'box.checked = selectAll.checked'].every((s) => tableSrc.includes(s)) &&
  !tableSrc.includes('role="grid"') &&
  !/<table[^>]*aria-live/.test(tableSrc);
const tableRowActionsSortOk =
  ["import Menu, { type MenuItem } from './Menu.astro';", 'hasRowActions', "rowActionsLabel = 'Actions'", 'data-table-row-actions', 'data-voice="quiet"', '<Menu', 'items={rowActions ?? []}', 'triggerLabel={`${rowActionsLabel} for ${rowLabel}`}', 'iconOnly', 'align="end"', '.ds-table__rowactions :global(.ds-menu__trigger)', 'width: 2.75rem', 'min-height: 2.75rem', 'ds:menu-select', 'ds:table-action', "rowId: tr ? tr.dataset.rowId || '' : ''", "actionId: detail.id || ''", "label: detail.label || ''", 'data-table-sort-status', "btn.closest('th')", '[...headerRow.children].indexOf(th)', 'Number.isNaN(Number(text))', 'localeCompare', 'bodyRows.forEach((r) => tbody.appendChild(r))', "removeAttribute('aria-sort')", "th.setAttribute('aria-sort', state.dir === 1 ? 'ascending' : 'descending')", "Sorted by ${label}, ${state.dir === 1 ? 'ascending' : 'descending'}, ${bodyRows.length} rows", 'btn.textContent || key'].every((s) => tableSrc.includes(s)) &&
  !tableSrc.includes('innerHTML') &&
  !/<table[^>]*aria-live/.test(tableSrc) &&
  !tableSrc.includes('aria-sort={col.sortable');
const tableDocsCatalogOk =
  ['# Tables', 'role="region"', 'tabindex="0"', 'aria-labelledby', '40rem', 'selectable', 'rowIdKey', 'selected', 'Select all rows', 'Select row', 'indeterminate', 'ds:table-select', 'aria-live="polite"', 'rowActions', 'rowActionsLabel', 'ds:table-action', 'align', 'end', 'tabular', 'tabular-nums', 'aria-sort', 'ascending', 'descending', 'Sorted by', 'role="status"', 'sticky', 'card reflow', 'Skeleton', 'EmptyState', 'ErrorState', 'loading', 'empty', 'error', 'Menu', '2.75rem', '44px', 'quiet', 'aria-busy', 'focus-visible', 'docs/table.md'].every((s) => tableDocsSrc.includes(s)) &&
  !tableDocsSrc.includes('TODO') && !tableDocsSrc.includes('TBD') && !/lorem/i.test(tableDocsSrc) &&
  ['data-lab="table"', 'id="lab-table"', 'labTableColumns', 'labTableRows', 'labTableActions', 'selectable', 'rowIdKey="reference"', "selected={['AA-1042']}", 'rowActions', 'rowActionsLabel="Request actions"', "align: 'end'", 'tabular', '#lab-table'].every((s) => designSrc.includes(s)) &&
  ['docs/table.md', 'Tables', 'selection', 'row actions', '138', '190'].every((s) => rootReadmeSrc.includes(s)) &&
  ['docs/table.md', 'Table', 'selectable', 'rowActions'].every((s) => playbookSrc.includes(s)) &&
  ['docs/table.md', 'Tables', '138'].every((s) => starterReadmeSrc.includes(s)) &&
  ['## Table enhancements', 'docs/table.md', '190'].every((s) => designDocSrc.includes(s)) &&
  ['## Table enhancements', 'aria-sort', 'indeterminate', 'ds:table-select', '2.75rem'].every((s) => accessibilityDocSrc.includes(s)) &&
  ['Table', 'ds:table-select', 'ds:table-action'].every((s) => tableChangelogSrc.includes(s)) &&
  catalogEntries.length === 44 && Boolean(tableCatalogEntry) && tableCatalogEntry.category === 'ui' &&
  ['ds:table-select', 'ds:table-action'].every((s) => tableCatalogText.includes(s)) &&
  ['40rem', 'role=region', 'indeterminate', 'Menu', '2.75rem'].every((s) => tableCatalogText.includes(s)) &&
  ['40rem', 'role=region', 'indeterminate', 'Menu', '2.75rem', 'ds:table-select', 'ds:table-action'].every((s) => tableCardSrc.includes(s)) &&
  starterParityOk && starterManifest.includes('docs/table.md') && starterSingleFiles.length === 50 && starterManifest.length === 138 &&
  ['docs/table.md', 'docs/components/table.md', 'src/components/ui/Table.astro'].every((rel) => existsSync(new URL(rel, starterRootUrl))) &&
  ["align?: 'start' | 'end'", 'selectable?: boolean', 'rowActions?: MenuItem[]', 'data-table-region', 'data-table-select-all', 'ds:table-select', 'ds:table-action'].every((s) => starterTableSrc.includes(s)) &&
  existsSync(new URL('docs/table.md', starterRootUrl));
// Brand assets + Base metadata: 9 local public assets (adaptive SVG
// favicon, 32 ICO, PNG icons, manifest, editorial OG card), the Base
// metadata defaults + no-FOUC head order, the brand guide + lab brand
// showcase, and the starter sync of the 10 new files.
const brandPublicFiles = ['public/favicon.svg', 'public/favicon.ico', 'public/apple-touch-icon.png', 'public/icon-192.png', 'public/icon-512.png', 'public/icon-maskable-512.png', 'public/site.webmanifest', 'public/og-card.svg', 'public/og-card.png'];
const pngSignature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
function pngDims(buf) {
  try {
    if (!buf || buf.length < 24 || !pngSignature.every((b, i) => buf[i] === b)) return null;
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  } catch { return null; }
}
function brandBuffer(rel) { try { return readRepo(rel); } catch { return Buffer.alloc(0); } }
const faviconSvgText = readRepoTextOr('public/favicon.svg');
const ogCardSvgText = readRepoTextOr('public/og-card.svg');
const brandManifestText = readRepoTextOr('public/site.webmanifest');
let brandManifest = null;
try { brandManifest = JSON.parse(brandManifestText); } catch { brandManifest = null; }
const faviconIcoBuf = brandBuffer('public/favicon.ico');
const brandGuideSrc = readRepoTextOr('docs/brand.md');
const builtDesignHtml = readRepoTextOr('build/design/index.html');
const starterBaseBrandSrc = (() => { try { return readStarter('src/layouts/Base.astro').toString('utf8'); } catch { return ''; } })();
const starterOgSvgText = (() => { try { return readStarter('public/og-card.svg').toString('utf8'); } catch { return ''; } })();
const brandManifestIcons = Array.isArray(brandManifest?.icons) ? brandManifest.icons : [];
const brandAssetsOk =
  brandPublicFiles.every((rel) => brandBuffer(rel).length > 0) &&
  ['<svg', 'xmlns="http://www.w3.org/2000/svg"', 'viewBox="0 0 64 64"', '#fbf8f5', '#30203a', '#ff708f', 'prefers-color-scheme: dark', '.tile', '#241a2e'].every((s) => faviconSvgText.includes(s)) &&
  !faviconSvgText.replace('xmlns="http://www.w3.org/2000/svg"', '').includes('http') &&
  faviconIcoBuf.length > 22 &&
  faviconIcoBuf.readUInt16LE(0) === 0 && faviconIcoBuf.readUInt16LE(2) === 1 && faviconIcoBuf.readUInt16LE(4) === 1 &&
  faviconIcoBuf[6] === 32 && faviconIcoBuf[7] === 32 &&
  faviconIcoBuf.readUInt32LE(14) > 0 &&
  faviconIcoBuf.readUInt32LE(18) === 22 &&
  pngSignature.every((b, i) => faviconIcoBuf[22 + i] === b) &&
  pngDims(brandBuffer('public/apple-touch-icon.png'))?.width === 180 && pngDims(brandBuffer('public/apple-touch-icon.png'))?.height === 180 &&
  pngDims(brandBuffer('public/icon-192.png'))?.width === 192 && pngDims(brandBuffer('public/icon-192.png'))?.height === 192 &&
  pngDims(brandBuffer('public/icon-512.png'))?.width === 512 && pngDims(brandBuffer('public/icon-512.png'))?.height === 512 &&
  pngDims(brandBuffer('public/icon-maskable-512.png'))?.width === 512 && pngDims(brandBuffer('public/icon-maskable-512.png'))?.height === 512 &&
  pngDims(brandBuffer('public/og-card.png'))?.width === 1200 && pngDims(brandBuffer('public/og-card.png'))?.height === 630 &&
  brandManifest !== null &&
  brandManifest.name === 'Trio + Punch Design System' && brandManifest.short_name === 'Trio + Punch' &&
  brandManifest.start_url === '/' && brandManifest.display === 'browser' &&
  brandManifest.background_color === '#fbf8f5' && brandManifest.theme_color === '#fbf8f5' &&
  brandManifestIcons.some((i) => i.src === '/icon-192.png' && i.sizes === '192x192' && i.purpose === 'any') &&
  brandManifestIcons.some((i) => i.src === '/icon-512.png' && i.sizes === '512x512' && i.purpose === 'any') &&
  brandManifestIcons.some((i) => i.src === '/icon-maskable-512.png' && i.sizes === '512x512' && i.purpose === 'maskable') &&
  brandManifestIcons.every((i) => typeof i.src === 'string' && i.src.startsWith('/') && existsSync(new URL(`public${i.src}`, repoRootUrl))) &&
  !brandManifestText.includes('http') &&
  ['viewBox="0 0 1200 630"', 'Warm paper,', 'plum ink, and', 'a little punch.', 'PORTABLE DESIGN SYSTEM · V1.2', 'Trio + Punch', '#ff708f', '#7894ed', '#66dfbf', '#fbf8f5', '#30203a'].every((s) => ogCardSvgText.includes(s)) &&
  !ogCardSvgText.replace('xmlns="http://www.w3.org/2000/svg"', '').includes('http');
const baseMetadataOk =
  ['title?: string', 'description?: string', 'lang?: string', 'canonical?: string', 'image?: string', 'imageAlt?: string', 'siteName?: string', 'type?: string', 'themeColorLight?: string', 'themeColorDark?: string', 'imageWidth?: number', 'imageHeight?: number', 'dark?: boolean'].every((s) => baseSrc.includes(s)) &&
  ["title = 'Trio + Punch — Design system'", "description = 'Warm paper, plum ink, and a little punch. A portable, accessible design system built on semantic tokens.'", "lang = 'en'", "image = '/og-card.png'", "imageAlt = 'Trio + Punch — warm paper, plum ink, and a little punch.'", "siteName = 'Trio + Punch'", "type = 'website'", 'imageWidth = 1200', 'imageHeight = 630', 'dark = false'].every((s) => baseSrc.includes(s)) &&
  baseSrc.includes('function absoluteUrl(value?: string)') &&
  baseSrc.includes('Astro.site ? new URL(value, Astro.site) : new URL(value)') &&
  baseSrc.includes("parsed.protocol === 'http:'") && baseSrc.includes("parsed.protocol === 'https:'") &&
  baseSrc.includes('const canonicalUrl = absoluteUrl(canonical)') && baseSrc.includes('const imageUrl = absoluteUrl(image)') &&
  ['<html lang={lang}', '<meta name="description" content={description} />', '<link rel="canonical" href={canonicalUrl} />', '<meta name="theme-color" content={themeColorLight} media="(prefers-color-scheme: light)" />', '<meta name="theme-color" content={themeColorDark} media="(prefers-color-scheme: dark)" />', '<link rel="icon" href="/favicon.ico" sizes="32x32" />', '<link rel="icon" href="/favicon.svg" type="image/svg+xml" />', '<link rel="apple-touch-icon" href="/apple-touch-icon.png" />', '<link rel="manifest" href="/site.webmanifest" />'].every((s) => baseSrc.includes(s)) &&
  ['property="og:type"', 'property="og:site_name"', 'property="og:title"', 'property="og:description"', 'property="og:url"', 'property="og:image"', 'property="og:image:width"', 'property="og:image:height"', 'property="og:image:alt"'].every((s) => baseSrc.includes(s)) &&
  ['name="twitter:card"', 'summary_large_image', 'name="twitter:title"', 'name="twitter:description"', 'name="twitter:image"', 'name="twitter:image:alt"'].every((s) => baseSrc.includes(s)) &&
  baseSrc.includes('{imageUrl && <meta property="og:image"') && baseSrc.includes('{imageUrl && <meta name="twitter:card"') && baseSrc.includes('{canonicalUrl && <link rel="canonical"') &&
  baseSrc.indexOf('<meta name="color-scheme"') >= 0 && baseSrc.indexOf('<meta name="color-scheme"') < baseSrc.indexOf('<script is:inline>') && baseSrc.indexOf('<script is:inline>') < baseSrc.indexOf('<title>') &&
  ["window.localStorage.getItem('ds-theme')", 'prefers-color-scheme: dark', "classList.toggle('dark'"].every((s) => baseSrc.includes(s)) &&
  !/#[0-9a-fA-F]{3,8}\b/.test(baseSrc) &&
  baseSrc.includes('tokens/tokens.json') &&
  builtDesignHtml.length > 0 &&
  ['<html lang="en"', 'name="description"', 'content="Warm paper, plum ink, and a little punch.', '<meta name="theme-color" content="#fbf8f5" media="(prefers-color-scheme: light)"', '<meta name="theme-color" content="#241a2e" media="(prefers-color-scheme: dark)"', 'href="/favicon.ico"', 'href="/favicon.svg"', 'href="/apple-touch-icon.png"', 'href="/site.webmanifest"', 'property="og:type" content="website"', 'property="og:site_name"', 'property="og:title"', 'property="og:description"'].every((s) => builtDesignHtml.includes(s)) &&
  !builtDesignHtml.slice(0, builtDesignHtml.indexOf('</head>')).includes('property="og:image"') && !builtDesignHtml.slice(0, builtDesignHtml.indexOf('</head>')).includes('name="twitter:card"') && !builtDesignHtml.slice(0, builtDesignHtml.indexOf('</head>')).includes('localhost') &&
  builtDesignHtml.indexOf('name="color-scheme"') >= 0 && builtDesignHtml.indexOf('name="color-scheme"') < builtDesignHtml.indexOf('<script') && builtDesignHtml.indexOf('<script') < builtDesignHtml.indexOf('<title>');
const brandGuideLabOk =
  brandGuideSrc.length > 0 &&
  ['# Brand', 'Trio + Punch', 'favicon.svg', 'favicon.ico', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'site.webmanifest', 'og-card.svg', 'og-card.png', '1200', '630', 'Base', 'description', 'canonical', 'image', 'imageAlt', 'siteName', 'themeColorLight', 'themeColorDark', 'og:image', 'og:title', 'twitter:card', 'theme-color', 'color-scheme', 'lang', 'no-FOUC', 'Astro.site', 'favicon', 'maskable', 'safe zone', 'docs/brand.md', 'Clear space', '16', '32', '180', '192', '512', 'no external requests', 'absolute'].every((s) => brandGuideSrc.includes(s)) &&
  !brandGuideSrc.includes('TODO') && !brandGuideSrc.includes('TBD') && !/lorem/i.test(brandGuideSrc) &&
  ['data-lab="brand"', 'id="lab-brand"', 'src="/favicon.svg"', 'src="/apple-touch-icon.png"', 'src="/icon-512.png"', 'src="/og-card.png"', 'width="600"', 'height="315"', 'href="#lab-brand"'].every((s) => designSrc.includes(s)) &&
  designSrc.includes('alt="Trio + Punch share card') &&
  ['docs/brand.md', 'Brand', '138', '190', 'favicon', 'og-card'].every((s) => rootReadmeSrc.includes(s)) &&
  ['docs/brand.md', 'Brand', 'Base', 'canonical', 'OG'].every((s) => playbookSrc.includes(s)) &&
  ['docs/brand.md', '138', '50', 'brand'].every((s) => starterReadmeSrc.includes(s)) &&
  ['## Brand assets and Base metadata', 'docs/brand.md', '138', '190'].every((s) => designDocSrc.includes(s)) &&
  ['## Brand assets and metadata', 'og:image', 'alt', 'lang', 'theme-color', 'docs/brand.md'].every((s) => accessibilityDocSrc.includes(s)) &&
  ['Brand', 'og-card', 'Base metadata'].every((s) => readRepoTextOr('docs/changelog.md').includes(s));
const brandStarterSyncOk =
  starterSingleFiles.length === 50 && starterManifest.length === 138 &&
  ['docs/brand.md', ...brandPublicFiles].every((rel) => starterSingleFiles.includes(rel) && starterManifest.includes(rel)) &&
  ['docs/brand.md', ...brandPublicFiles].every((rel) => { try { return readRepo(rel).equals(readStarter(rel)); } catch { return false; } }) &&
  ['description =', 'canonicalUrl', 'theme-color', 'og:site_name', 'twitter:card', 'favicon.svg'].every((s) => starterBaseBrandSrc.includes(s)) &&
  starterOgSvgText.length > 0 && !starterOgSvgText.replace('xmlns="http://www.w3.org/2000/svg"', '').includes('http') &&
  !(() => { try { return readStarter('public/site.webmanifest').toString('utf8'); } catch { return 'http'; } })().includes('http') &&
  catalogEntries.length === 44;
// Content voice expansion: comprehensive guide sections + mechanics,
// message formulas + canonical shipped examples, AI-tell blocklist +
// copy bank, and starter/docs link wiring (170 -> 174 checks).
const contentVoiceSrc = readRepoTextOr('docs/content-voice.md');
const contentVoiceLines = contentVoiceSrc.endsWith('\n') ? contentVoiceSrc.slice(0, -1).split('\n').length : contentVoiceSrc.split('\n').length;
const contentVoiceGuideSectionsOk =
  contentVoiceLines >= 220 && contentVoiceLines <= 280 &&
  ['# Content voice', '## Voice', '## Tone by context', '## Mechanics', '## Message formulas', '## Component copy', '## Page templates', '## AI-tell blocklist', '## Copy bank', '## QA checklist'].every((s) => contentVoiceSrc.includes(s)) &&
  ['Plain', 'Direct', 'Unhurried', 'Quietly warm', 'sentence case', 'exclamation', '…', 'Oxford comma', 'em dash', 'en dash', 'ampersand', 'December 18, 2026', '5:30 p.m.', '$180', '$1,500', '40%', '2–3 days', 'grade 8', '20 words', 'Contractions', 'Click here', 'Loading requests…', 'title separator'].every((s) => contentVoiceSrc.includes(s)) &&
  !contentVoiceSrc.includes('TODO') && !contentVoiceSrc.includes('TBD') && !/lorem/i.test(contentVoiceSrc);
const contentVoiceFormulasOk =
  ['[What happened]. [What to try next].', 'Enter [thing].', 'Enter [thing] in [format].', 'Choose [thing].', '[Thing] must be [constraint].', 'There is a problem', 'Enter your name.', 'Enter your email address.', 'Enter an email address in the format name@example.com.', 'Enter your password.', 'Choose a topic.', 'Enter a message about your project.', 'We could not sign you in with those details.', 'Page not found', 'No requests match these filters', 'Try again', 'Clear filters', 'Loading requests…', 'Changes saved', 'Request received', 'Delete 3 drafts?', 'This cannot be undone.', 'Discard changes?', 'Your edits will be lost.', 'Archive 12 requests?', 'We couldn’t load requests'].every((s) => contentVoiceSrc.includes(s)) &&
  ['Button', 'Input', 'Select', 'Textarea', 'Alert', 'Toast', 'EmptyState', 'ErrorState', 'AuthForm', 'Table', 'Tooltip', 'Menu', 'Modal'].every((s) => contentVoiceSrc.includes(s)) &&
  ['### Homepage and marketing', '### Content and articles', '### Forms', '### Data lists', '### 404 and errors', '### Auth'].every((s) => contentVoiceSrc.includes(s)) &&
  ['Publishing your first guide', 'Project requests', 'Updated December 2026 · 6 minute read', 'Showing 6 of 42 requests', 'Keep your bike on the road, not in the queue.', 'All fields are required.', 'Only if you prefer a call.', 'Pick the closest match.'].every((s) => contentVoiceSrc.includes(s));
const contentBlocklistCopyBankOk =
  ['unleash', 'elevate', 'supercharge', 'revolutionize', 'seamlessly', 'effortlessly', 'next-level', 'cutting-edge', 'game-changing', 'all-in-one solution', "In today's fast-paced world", "Whether you're a", "It's not just", 'Look no further', 'Ready to level up?', 'Trusted by thousands', 'Crafted with passion', 'Built for modern teams', 'Oops', 'Whoops', 'Uh oh', 'Something went wrong', 'Invalid input', 'Please enter', 'An error occurred', 'Click here', 'Learn more'].every((s) => contentVoiceSrc.includes(s)) &&
  ['### Actions', '### Links', '### Labels and help', '### Empty states', '### Loading', '### Success', '### Errors', '### Warnings and info', '### Destructive confirmations', '### 404 and recovery', '### Marketing lines'].every((s) => contentVoiceSrc.includes(s)) &&
  ['Save changes', 'Create account', 'Send request', 'Request a quote', 'New request', 'Discard changes', 'Keep editing', 'No requests yet', 'New requests will appear here.', 'No files added', 'Nothing to review', 'Storage almost full', 'Session expired', 'Unsaved changes', 'Update ready', 'Archive 12 requests?', 'Remove team member?', 'Go to the homepage', 'Email Alder & Ash', 'Warm paper, plum ink, and a little punch.'].every((s) => contentVoiceSrc.includes(s)) &&
  (contentVoiceSrc.match(/^- \[ \]/gm) || []).length >= 10;
const playbookLines = playbookSrc.endsWith('\n') ? playbookSrc.slice(0, -1).split('\n').length : playbookSrc.split('\n').length;
const contentVoiceStarterSyncOk =
  starterSingleFiles.length === 50 && starterManifest.length === 138 && starterSingleFiles.includes('docs/content-voice.md') && starterManifest.includes('docs/content-voice.md') &&
  (() => { try { return readRepo('docs/content-voice.md').equals(readStarter('docs/content-voice.md')); } catch { return false; } })() &&
  ['docs/content-voice.md', 'Content voice', 'copy bank', '190'].every((s) => rootReadmeSrc.includes(s)) &&
  ['docs/content-voice.md', 'copy bank', 'sentence case', 'no exclamation', 'Loading [thing]…'].every((s) => playbookSrc.includes(s)) && playbookLines <= 240 &&
  ['Content voice', 'copy bank'].every((s) => starterReadmeSrc.includes(s)) &&
  ['## Content voice', 'docs/content-voice.md', '190', 'content voice guide sections and mechanics', 'content voice formulas and canonical examples', 'content blocklist and copy bank', 'content voice starter sync and docs links', 'Verification — content voice expansion'].every((s) => designDocSrc.includes(s)) &&
  ['## Content voice and accessibility', 'WCAG 3.1.5', 'docs/content-voice.md'].every((s) => accessibilityDocSrc.includes(s)) &&
  ['Content voice', 'copy bank', '190', String(contentVoiceLines)].every((s) => readRepoTextOr('docs/changelog.md').includes(s));
// Imagery + data visualization: the imagery policy guide (evidence over
// decoration, quiet hairline frames, five ratios, alt/caption/credit,
// performance + dark mode), the semantic data roles (8 roles x light/dark
// resolved from tokens.json, gated at 3:1 in contrast.mjs), the chart
// accessibility contract + data-table alternative, and the docs/starter
// sync at 138 files (50 single) with smoke at 190 checks.
const imageryDocSrc = readRepoTextOr('docs/imagery.md');
const dataVizDocSrc = readRepoTextOr('docs/data-viz.md');
const imageryLines = imageryDocSrc.endsWith('\n') ? imageryDocSrc.slice(0, -1).split('\n').length : imageryDocSrc.split('\n').length;
const imageryPolicyOk =
  imageryLines >= 150 && imageryLines <= 260 &&
  ['# Imagery', 'Evidence over decoration', 'type', 'color', 'structure', 'authentic', 'stock', 'AI', 'gradient', 'emoji', 'clip art', 'people', 'text baked', 'watermark', '16:9', '2:1', '3:2', '4:3', '1:1', 'quiet', 'hairline', 'radius-card', 'no punch shadow', 'caption', 'credit', 'alt=""', 'Image of', 'decorative', 'loading="lazy"', 'decoding="async"', 'width', 'height', 'aspect-ratio', 'srcset', 'sizes', 'AVIF', 'WebP', '500 KB', 'dark', 'figure', 'figcaption', 'docs/imagery.md'].every((s) => imageryDocSrc.includes(s)) &&
  !imageryDocSrc.includes('TODO') && !imageryDocSrc.includes('TBD') && !/lorem/i.test(imageryDocSrc);
const dataTokensJson = JSON.parse(readRepo('tokens/tokens.json').toString('utf8'));
const dataPrim = (path) => path.split('.').reduce((o, k) => o[k], dataTokensJson).$value;
const dataSemHex = (mode, name) => dataPrim(dataTokensJson.semantic[mode][name].$value.replace(/[{}]/g, ''));
const expectedDataHexes = {
  light: { 'data-1': '#7a0e35', 'data-2': '#3f57b8', 'data-3': '#0e6a55', 'data-neutral': '#6b5a78', 'data-seq-1': '#b81f4d', 'data-seq-2': '#9c1743', 'data-seq-3': '#7a0e35', 'data-seq-4': '#57233a' },
  dark: { 'data-1': '#ffb3c6', 'data-2': '#a9bbff', 'data-3': '#7fe6cb', 'data-neutral': '#c4b3cc', 'data-seq-1': '#f06085', 'data-seq-2': '#ff708f', 'data-seq-3': '#ffb3c6', 'data-seq-4': '#ffdbe4' },
};
const dataRoleNames = ['data-1', 'data-2', 'data-3', 'data-neutral', 'data-seq-1', 'data-seq-2', 'data-seq-3', 'data-seq-4'];
const contrastScriptSrc = readRepoTextOr('scripts/contrast.mjs');
const dataVizTokensOk =
  Object.entries(expectedDataHexes).every(([mode, roles]) => Object.entries(roles).every(([name, hex]) => String(dataSemHex(mode, name)).toLowerCase() === hex)) &&
  dataRoleNames.every((n) => tokensCss.split(`--${n}:`).length - 1 >= 2) &&
  tokensCss.includes('--data-deep-periwinkle: #3f57b8') && tokensCss.includes('--data-light-periwinkle: #a9bbff') && tokensCss.includes('--data-deep-mint: #0e6a55') && tokensCss.includes('--data-light-mint: #7fe6cb') &&
  dataRoleNames.every((n) => css.includes(`--color-${n}: var(--${n});`)) &&
  dataRoleNames.every((n) => contrastScriptSrc.includes(`'${n}'`)) &&
  contrastScriptSrc.includes('`${mode} ${name} on paper`') && contrastScriptSrc.includes('`${mode} ${name} on paper-raised`') && contrastScriptSrc.includes(', 3]') &&
  homepageSrc.includes('80 contrast checks pass AA') && !homepageSrc.includes('48 contrast checks') &&
  accessibilityDocSrc.includes('80/80') && accessibilityDocSrc.includes('data-seq-4') && accessibilityDocSrc.includes('### Data visualization') &&
  designSrc.includes('data-lab="data-viz"') && designSrc.includes('id="lab-data-viz"') && designSrc.includes('New 12') && designSrc.includes('Quoted 8') && designSrc.includes('Won 6') && designSrc.includes('Closed 4') &&
  out.includes('.ds\\:bg-data-1') && out.includes('.ds\\:bg-data-2') && out.includes('.ds\\:bg-data-3') && out.includes('.ds\\:bg-data-neutral') && out.includes('.ds\\:bg-data-seq-1') && out.includes('.ds\\:bg-data-seq-4') && out.includes('.ds\\:fill-data-2') && out.includes('.ds\\:stroke-data-3');
const chartAccessibilityOk =
  ['# Data visualization', 'data-1', 'data-2', 'data-3', 'data-neutral', 'data-seq-1', 'data-seq-2', 'data-seq-3', 'data-seq-4', '#7a0e35', '#3f57b8', '#0e6a55', '#6b5a78', '#b81f4d', '#9c1743', '#57233a', '#ffb3c6', '#a9bbff', '#7fe6cb', '#c4b3cc', '#f06085', '#ff708f', '#ffdbe4', '3:1', '4.5:1', '1.4.1', '1.4.11', '1.1.1', 'max 3', 'Other', 'fixed order', 'cycle', 'status', 'reserved', 'paper gap', 'direct labels', 'pattern', 'dash', 'markers', 'tabular', 'baseline', 'zero', 'pie', '3D', 'gradient', 'shadow', 'dual y-axis', 'animation', 'title', 'takeaway', 'data table', 'role="img"', 'aria-labelledby', 'aria-describedby', '<title>', '<desc>', 'caption', 'th scope', 'keyboard', 'focus', 'hover', 'tooltip', 'reduced motion', 'download', 'grayscale', 'sequential', 'categorical', 'low', 'high'].every((s) => dataVizDocSrc.includes(s)) &&
  /small/i.test(dataVizDocSrc) &&
  !dataVizDocSrc.includes('TODO') && !dataVizDocSrc.includes('TBD') && !/lorem/i.test(dataVizDocSrc) &&
  ['data-lab="imagery"', 'id="lab-imagery"', 'data-lab="data-viz"', 'id="lab-data-viz"', 'href="#lab-imagery"', 'href="#lab-data-viz"', 'New 12', 'Quoted 8', 'Won 6', 'Closed 4'].every((s) => designSrc.includes(s));
const imageryAndDataVizDocsSyncOk =
  starterManifest.length === 138 && starterSingleFiles.length === 50 &&
  starterSingleFiles.includes('docs/imagery.md') && starterSingleFiles.includes('docs/data-viz.md') &&
  starterManifest.includes('docs/imagery.md') && starterManifest.includes('docs/data-viz.md') &&
  (() => { try { return readRepo('docs/imagery.md').equals(readStarter('docs/imagery.md')) && readRepo('docs/data-viz.md').equals(readStarter('docs/data-viz.md')); } catch { return false; } })() &&
  ['docs/imagery.md', 'docs/data-viz.md', 'Imagery', 'Data visualization', '80', '190', '138', '50', 'data-1'].every((s) => rootReadmeSrc.includes(s)) &&
  ['docs/imagery.md', 'docs/data-viz.md', 'Imagery', 'Data visualization', 'data-1', 'data table', 'Evidence', '16:9', 'alt=""', 'loading="lazy"', '500 KB'].every((s) => playbookSrc.includes(s)) &&
  ['docs/imagery.md', 'docs/data-viz.md', '138', '50', 'Imagery', 'Data visualization'].every((s) => starterReadmeSrc.includes(s)) &&
  ['## Imagery and data visualization', 'docs/imagery.md', 'docs/data-viz.md', '190', '138', '80', 'imagery policy and ratios', 'data-viz tokens and contrast', 'chart accessibility and table alternative', 'imagery and data-viz docs and starter sync', 'Verification \u2014 imagery + data visualization'].every((s) => designDocSrc.includes(s)) &&
  ['## Imagery and data visualization', '80/80', 'data-1', 'docs/imagery.md', 'docs/data-viz.md'].every((s) => accessibilityDocSrc.includes(s)) &&
  ['Imagery', 'Data visualization', '190', '80', '138'].every((s) => readRepoTextOr('docs/changelog.md').includes(s)) &&
  playbookLines <= 240 && starterParityOk;
// Content primitives: Avatar (quiet hairline circle/square, initials
// accent-soft/accent-strong, photo cover + is-fallback) and Divider
// (1px hairline hr / vertical separator) component contracts, the
// .ds-link / .ds-figure / .ds-media theme utilities + Figure contract,
// the lab + guide + accessibility docs, and the catalog (44) / starter
// sync (137) wiring. Assertions follow the shipped expressions.
const avatarSrc = readRepoTextOr('src/components/ui/Avatar.astro');
const dividerSrc = readRepoTextOr('src/components/ui/Divider.astro');
const figureSrc = readRepoTextOr('src/components/ui/Figure.astro');
const avatarAndDividerOk =
  ['name: string', 'src?: string', 'alt?: string', 'decorative?: boolean', "size?: 'sm' | 'md' | 'lg' | 'xl'", "shape?: 'circle' | 'square'", 'class?: string', 'decorative = false', "size = 'md'", "shape = 'circle'", 'split(', 'toUpperCase', 'ds-avatar__initials', 'aria-hidden="true"', "!decorative && !src ? 'img'", '!decorative && !src ? name', "decorative ? '' : (alt ?? name)", 'loading="lazy"', 'decoding="async"', 'object-fit: cover', 'is-fallback', 'data-ds-avatar-img', "addEventListener('error'", 'dataset.dsAvatarBound', '.ds-avatar--sm { width: 1.5rem;', '.ds-avatar--md { width: 2rem;', '.ds-avatar--lg { width: 2.5rem;', '.ds-avatar--xl { width: 3rem;', 'var(--accent-soft)', 'var(--accent-strong)', 'border: 1px solid var(--border)'].every((s) => avatarSrc.includes(s)) &&
  ["orientation?: 'horizontal' | 'vertical'", 'decorative?: boolean', 'class?: string', "orientation = 'horizontal'", 'decorative = false', '<hr', "decorative ? undefined : 'separator'", "aria-orientation={decorative ? undefined : 'vertical'}", 'aria-hidden', 'ds-divider--vertical', '1px solid var(--border)', 'min-height'].every((s) => dividerSrc.includes(s)) &&
  !dividerSrc.includes('<span') && !/(?:transition|animation)\s*:/.test(avatarSrc) && !/(?:transition|animation)\s*:/.test(dividerSrc);
const linkAndFigureStylesOk =
  ['.ds-link', 'var(--accent-strong)', 'text-decoration-line: underline', 'text-underline-offset', ':visited', ':hover', 'text-decoration-thickness: 2px', ':focus-visible', 'outline: 2px solid var(--accent-strong)', 'outline-offset: 2px', '.ds-figure', '.ds-figure__caption', '.ds-media', '.ds-media--16x9', '.ds-media--2x1', '.ds-media--3x2', '.ds-media--4x3', '.ds-media--1x1', '.ds-media--contain', '.ds-media__img', 'aspect-ratio', 'object-fit: cover', 'object-fit: contain', 'var(--radius-card)', 'var(--border)', 'overflow: hidden', 'var(--type-caption-size)'].every((s) => css.includes(s)) &&
  ['src: string', 'alt: string', 'width: number', 'height: number', "ratio?: '16x9' | '2x1' | '3x2' | '4x3' | '1x1'", "fit?: 'cover' | 'contain'", 'caption?: string', 'credit?: string', "loading?: 'lazy' | 'eager'", "decoding?: 'async' | 'sync'", 'sizes?: string', 'srcset?: string', 'class?: string', "fit = 'cover'", "loading = 'lazy'", "decoding = 'async'", '<figure', '<figcaption', '<img', 'alt={alt}', 'width={width}', 'height={height}', 'loading={loading}', 'decoding={decoding}', 'srcset={srcset}', 'sizes={sizes}', 'Photo: {credit}', 'ds-media__img', 'ds-media--${ratio}'].every((s) => figureSrc.includes(s)) &&
  !/(?:transition|animation)\s*:/.test(figureSrc);
const contentPrimitivesDocSrc = readRepoTextOr('docs/content-primitives.md');
const contentPrimitivesLines = contentPrimitivesDocSrc.endsWith('\n') ? contentPrimitivesDocSrc.slice(0, -1).split('\n').length : contentPrimitivesDocSrc.split('\n').length;
const contentPrimitivesLabDocsOk =
  contentPrimitivesLines >= 150 &&
  ['# Content primitives', '## Avatar', '## Divider', '## Links', '## Figures and media', '## Accessibility', '## Do and do not', '## Verification', 'docs/content-primitives.md', 'Avatar.astro', 'Divider.astro', 'Figure.astro', '.ds-link', '.ds-figure', '.ds-media', '.ds-media--16x9', '.ds-media--2x1', '.ds-media--3x2', '.ds-media--4x3', '.ds-media--1x1', '.ds-media--contain', '.ds-figure__caption', 'name', 'src', 'alt', 'decorative', 'size', 'sm', 'md', 'lg', 'xl', '24', '32', '40', '48', 'circle', 'square', 'initials', 'accent-soft', 'accent-strong', 'aria-hidden', 'role="img"', 'aria-label', 'Photo:', 'fallback', 'is-fallback', 'orientation', 'horizontal', 'vertical', 'aria-orientation="vertical"', '<hr>', 'role="separator"', '1px', 'var(--border)', 'spacing', 'border', 'underline', '2px', ':focus-visible', 'outline-offset', 'Click here', 'Learn more', 'visited', 'same window', 'external-link', 'width', 'height', 'ratio', '16x9', '2x1', '3x2', '4x3', '1x1', 'fit', 'contain', 'caption', 'credit', 'figcaption', 'loading="lazy"', 'decoding="async"', 'loading="eager"', 'srcset', 'sizes', 'alt=""', 'hairline', 'radius-card', 'no shadow', 'docs/imagery.md', 'docs/content-voice.md'].every((s) => contentPrimitivesDocSrc.includes(s)) &&
  !contentPrimitivesDocSrc.includes('TODO') && !contentPrimitivesDocSrc.includes('TBD') && !/lorem/i.test(contentPrimitivesDocSrc) &&
  ['## Content primitives', 'Avatar', 'Divider', '.ds-link', 'Figure', 'role="img"', 'aria-hidden', 'aria-orientation="vertical"', 'aria-label', 'alt=""', 'figcaption', 'loading="lazy"', 'decoding="async"', '1.4.1', '1.4.11', '1.1.1', '2.4.7'].every((s) => accessibilityDocSrc.includes(s)) &&
  ['id="lab-content"', 'data-lab="content-primitives"', '<Avatar', '<Divider', '<Figure', 'ds-link', 'href="#lab-content"'].every((s) => designSrc.includes(s));
const contentPrimitivesCatalogSyncOk =
  catalog.schemaVersion === 1 && catalogEntries.length === 44 && ['Avatar', 'Divider', 'Figure'].every((n) => catalogNames.has(n)) &&
  ['docs/components/avatar.md', 'docs/components/divider.md', 'docs/components/figure.md'].every((rel) => existsSync(new URL(rel, repoRootUrl))) &&
  starterManifest.length === 138 && starterSingleFiles.length === 50 &&
  starterComponentFiles.filter((rel) => rel.startsWith('src/components/ui/')).length === 27 &&
  starterComponentFiles.filter((rel) => rel.startsWith('docs/components/')).length === 44 &&
  ['src/components/ui/Avatar.astro', 'src/components/ui/Divider.astro', 'src/components/ui/Figure.astro', 'docs/content-primitives.md', 'docs/components/avatar.md', 'docs/components/divider.md', 'docs/components/figure.md'].every((rel) => existsSync(new URL(rel, starterRootUrl))) &&
  ['docs/content-primitives.md', 'src/components/ui/Avatar.astro', 'src/components/ui/Divider.astro', 'src/components/ui/Figure.astro'].every((rel) => { try { return readRepo(rel).equals(readStarter(rel)); } catch { return false; } }) &&
  ['docs/content-primitives.md', 'Avatar', 'Divider', 'Figure', '138', '50', '27', '190', '44', '45'].every((s) => rootReadmeSrc.includes(s)) &&
  ['docs/content-primitives.md', 'Avatar', 'Divider', 'Figure', '.ds-link', 'decorative', 'initials', 'caption', 'alt=""', 'loading="lazy"', 'decoding="async"', 'width', 'height', 'ratio', 'Photo:', 'figcaption'].every((s) => playbookSrc.includes(s)) && playbookLines <= 240 &&
  ['docs/content-primitives.md', '138', '50', '27', '44', 'Avatar', 'Figure'].every((s) => starterReadmeSrc.includes(s)) &&
  ['## Content primitives', 'docs/content-primitives.md', '190', '138', '44', 'avatar and divider contract', 'link and figure styles', 'content primitives lab and docs', 'content primitives catalog and starter sync', 'Verification \u2014 content primitives'].every((s) => designDocSrc.includes(s)) &&
  ['Content primitives', 'Avatar', 'Divider', 'Figure', '190', '138', '44'].every((s) => readRepoTextOr('docs/changelog.md').includes(s)) &&
  starterParityOk;
// Governance and lifecycle: SemVer versioning + release
// cadence, Stable/Deprecated/Proposed maturity + deprecation
// policy, bead proposals/ownership + local exceptions register,
// and the docs/starter sync wiring (182 -> 186 checks).
const governanceDocSrc = readRepoTextOr('docs/governance.md');
const governanceLines = governanceDocSrc.endsWith('\n') ? governanceDocSrc.slice(0, -1).split('\n').length : governanceDocSrc.split('\n').length;
const governanceVersioningOk =
  governanceLines >= 200 && governanceLines <= 260 &&
  ['# Governance', '## Versioning', '## Release cadence', '## Component maturity', '## Deprecation', '## Change proposals', '## Ownership and decisions', '## Local exceptions', '## Do and do not', '## Verification'].every((s) => governanceDocSrc.includes(s)) &&
  ['SemVer', 'Semantic Versioning', 'MAJOR.MINOR.PATCH', 'MAJOR', 'MINOR', 'PATCH', '1.3.0', 'VERSION', 'package.json', 'DESIGN.md', 'docs/changelog.md', 'components.json', 'systemVersion', 'Unreleased', 'migration note', 'ships when the change is useful', '80/80', '190/190', '23/23', '44 components / 45 files', '138 files', '50 single', '53', '54', '8 pages', '27 primitives \u00b7 7 patterns \u00b7 80 contrast checks pass AA'].every((s) => governanceDocSrc.includes(s)) &&
  !governanceDocSrc.includes('TODO') && !governanceDocSrc.includes('TBD') && !/lorem/i.test(governanceDocSrc) && !governanceDocSrc.includes('!') &&
  ['docs/governance.md', 'SemVer', '138', '190', '50'].every((s) => rootReadmeSrc.includes(s)) &&
  ['## Governance and lifecycle', 'SemVer', '1.3.0', '190', '138'].every((s) => designDocSrc.includes(s));
const governanceMaturityOk =
  ['Stable', 'Deprecated', 'Proposed', 'docs/definition-of-done.md', 'definition of done', 'alias', 'v1.x', 'v2.0.0', '--motion-duration', '--motion-duration-base', '--motion-ease', '--motion-ease-out', 'no earlier than `v2.0.0`', 'only in the next `MAJOR`', 'at least one `MINOR`', 'Marked in docs, the catalog card', 'no experimental or beta package channels', 'deprecated through `v1.x`'].every((s) => governanceDocSrc.includes(s)) &&
  ['docs/governance.md', 'SemVer', 'MAJOR', 'MINOR', 'PATCH', 'Stable', 'Deprecated', 'Proposed', 'docs/local-exceptions.md', '1.3.0', 'v2.0.0', 'definition-of-done.md'].every((s) => playbookSrc.includes(s)) && playbookLines <= 240;
const governanceProposalOk =
  ['## Change proposals', '## Ownership and decisions', '## Local exceptions', 'bead', 'clickable mockup', 'Option A', 'Option B', 'Decision record', 'docs/local-exceptions.md', 'Reason and affected users', 'Alternatives tried', 'Compensating behavior and accessibility check', 'Owner:', 'Review or expiry date', 'Migration plan', 'WCAG AA', 'cannot be waived', 'design-system owner', 'local exception'].every((s) => governanceDocSrc.includes(s)) &&
  ['## Governance and lifecycle', 'docs/local-exceptions.md', 'WCAG AA', 'mockup'].every((s) => designDocSrc.includes(s)) &&
  ['local exceptions', 'docs/governance.md'].every((s) => rootReadmeSrc.includes(s)) &&
  ['local exceptions', 'docs/governance.md', 'Governance'].every((s) => starterReadmeSrc.includes(s));
const governanceDocsSyncOk =
  starterManifest.length === 138 && starterSingleFiles.length === 50 &&
  starterComponentFiles.filter((rel) => rel.startsWith('src/components/ui/')).length === 27 &&
  starterComponentFiles.filter((rel) => rel.startsWith('src/components/patterns/')).length === 7 &&
  starterComponentFiles.filter((rel) => rel.startsWith('src/sections/')).length === 10 &&
  starterComponentFiles.filter((rel) => rel.startsWith('docs/components/')).length === 44 &&
  starterSingleFiles.includes('docs/governance.md') && starterManifest.includes('docs/governance.md') && starterRequiredFiles.includes('docs/governance.md') &&
  (() => { try { return readRepo('docs/governance.md').equals(readStarter('docs/governance.md')); } catch { return false; } })() &&
  catalogEntries.length === 44 &&
  ['190', '138', '50', 'docs/governance.md', 'Governance', 'SemVer', 'Stable', 'Deprecated'].every((s) => rootReadmeSrc.includes(s)) &&
  ['138', '50', 'docs/governance.md', 'Governance', 'SemVer', 'Stable', 'Deprecated'].every((s) => starterReadmeSrc.includes(s)) &&
  ['## Verification \u2014 governance and lifecycle', '190', '138', '50 single', '44 components / 45 files', '80/80', '1.3.0'].every((s) => designDocSrc.includes(s)) &&
  ['Governance', '190', '138', '50', 'governance versioning and semver', 'governance maturity and deprecation', 'governance proposal and exceptions', 'governance docs and starter sync'].every((s) => readRepoTextOr('docs/changelog.md').includes(s)) &&
  ['docs/governance.md', 'SemVer', 'Stable', 'Deprecated', 'Proposed', 'docs/local-exceptions.md', '1.3.0', 'v2.0.0', 'definition-of-done.md'].every((s) => playbookSrc.includes(s)) && playbookLines <= 240 &&
  starterParityOk;
// Browser tests: zero-dependency Chrome/CDP harness contract,
// interaction + visual coverage, and docs/starter sync wiring
// (186 -> 190 checks). Baselines are platform/Chrome-major specific,
// so snapshot checks accept any platform suffix.
const browserHarnessSrc = readRepoTextOr('scripts/browser-test.mjs');
const browserRootPkg = JSON.parse(readRepo('package.json').toString('utf8'));
const browserRootPkgDeps = { ...browserRootPkg.dependencies, ...browserRootPkg.devDependencies };
const browserHarnessOk =
  browserHarnessSrc.length > 0 &&
  ['CHROME_PATH', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '--headless=new', '--remote-debugging-port=0', 'WebSocket', 'Target.createBrowserContext', 'Target.createTarget', 'Target.attachToTarget', '--update-snapshots', '--filter', 'tests/browser', 'snapshots', 'process.platform', 'createServer', '30000'].every((s) => browserHarnessSrc.includes(s)) &&
  typeof browserRootPkg.scripts?.['test:browser'] === 'string' && browserRootPkg.scripts['test:browser'].includes('scripts/browser-test.mjs') &&
  typeof browserRootPkg.scripts?.['test:browser:update'] === 'string' && browserRootPkg.scripts['test:browser:update'].includes('scripts/browser-test.mjs') &&
  !Object.keys(browserRootPkgDeps).some((k) => /playwright|puppeteer/i.test(k)) &&
  !/from\s+['"][^'"]*(playwright|puppeteer)/i.test(browserHarnessSrc);
const browserInteractionsSrc = readRepoTextOr('tests/browser/interactions.test.mjs');
const browserInteractionTestCount = (browserInteractionsSrc.match(/^\s*test\(/gm) || []).length;
const browserInteractionOk =
  browserInteractionTestCount === 15 &&
  ['skip link/focus order', 'theme toggle & no-FOUC', 'tabs keyboard & click', 'accordion independent panels', 'menu keyboard & typeahead', 'modal focus trap & escape', 'tooltip hover/focus & dismissed', 'table sort', 'table selection', 'table row actions', 'breadcrumbs overflow disclosure', 'pagination landmarks', 'toast announcements & pause', 'auth form validation', 'reduced motion'].every((s) => browserInteractionsSrc.includes(s)) &&
  ['ds-skip-link', 'main-content', 'data-theme-toggle', 'Project views', 'ArrowRight', 'data-acc-trigger', 'data-ds-menu-trigger', 'ds-lab-modal', 'tooltip', 'dismissed', 'Sorted by Reference, ascending, 4 rows', 'data-table-select', 'ds:table-select', 'ds:table-action', 'data-crumbs-overflow-btn', 'Pagination demo', 'data-toast-demo', 'Dismiss notification', 'data-auth-summary', 'There is a problem', 'Enter an email address in the format name@example.com.', 'prefers-reduced-motion: reduce', 'Skip to main content'].every((s) => browserInteractionsSrc.includes(s));
const browserVisualSrc = readRepoTextOr('tests/browser/visual.test.mjs');
const browserVisualTestCount = (browserVisualSrc.match(/^\s*test\(/gm) || []).length;
const browserSnapshotBases = ['home-light', 'home-dark', 'home-mobile-light', 'lab-tabs-light', 'lab-tabs-dark', 'lab-table-light', 'form-template-light', 'form-template-dark'];
const browserSnapshotFiles = (() => { try { return readdirSync(new URL('tests/browser/snapshots/', repoRootUrl)).filter((f) => f.endsWith('.png')); } catch { return []; } })();
const browserSnapshotOkFor = (base) => {
  const file = browserSnapshotFiles.find((f) => f.startsWith(`${base}-`) && f.endsWith('.png'));
  if (!file) return false;
  try {
    const buf = readRepo(`tests/browser/snapshots/${file}`);
    const magic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
    return magic.every((v, i) => buf[i] === v) && buf.readUInt32BE(16) > 0 && buf.readUInt32BE(20) > 0;
  } catch { return false; }
};
const browserVisualOk =
  browserVisualTestCount === 8 &&
  browserSnapshotBases.every((b) => browserVisualSrc.includes(`screenshot('${b}'`)) &&
  browserVisualSrc.includes("reducedMotion: 'reduce'") &&
  browserVisualSrc.includes('screenshot(') &&
  browserSnapshotFiles.length >= 8 &&
  browserSnapshotBases.every((b) => browserSnapshotOkFor(b));
const browserDocSrc = readRepoTextOr('docs/browser-tests.md');
const browserDocLines = browserDocSrc.endsWith('\n') ? browserDocSrc.slice(0, -1).split('\n').length : browserDocSrc.split('\n').length;
const browserDodSrc = readRepoTextOr('docs/definition-of-done.md');
const browserDocsSyncOk =
  browserDocLines >= 180 && browserDocLines <= 240 &&
  ['# Browser tests', '## Coverage', '## Run it', '## Harness', '## Visual snapshots', '## Known limitations', '## Portable recipe for generated sites', '## Do and do not', '## Verification'].every((s) => browserDocSrc.includes(s)) &&
  ['scripts/browser-test.mjs', 'tests/browser/interactions.test.mjs', 'tests/browser/visual.test.mjs', 'tests/browser/snapshots/', 'Chrome DevTools Protocol', 'CHROME_PATH', 'Node 22+', 'npm run test:browser', 'npm run test:browser:update', 'Target.createBrowserContext', 'home-light', 'home-dark', 'home-mobile-light', 'lab-tabs-light', 'lab-tabs-dark', 'lab-table-light', 'form-template-light', 'form-template-dark', 'darwin-chrome159', '23/23', '15 interactions', '8 visual', 'Playwright', 'prefers-reduced-motion: reduce', 'ds:menu-select', 'ds:table-select', 'ds:table-action', 'ds:toast', 'There is a problem', 'Enter an email address in the format name@example.com.', 'Skip to main content', 'main-content', '--headless=new', '--remote-debugging-port=0', 'WebSocket', 'CDP', 'Google Chrome', 'Chromium', '1.3.0'].every((s) => browserDocSrc.includes(s)) &&
  !browserDocSrc.includes('TODO') && !browserDocSrc.includes('TBD') && !/lorem/i.test(browserDocSrc) &&
  starterManifest.length === 138 && starterSingleFiles.length === 50 &&
  starterSingleFiles.includes('docs/browser-tests.md') && starterManifest.includes('docs/browser-tests.md') && starterRequiredFiles.includes('docs/browser-tests.md') &&
  (() => { try { return readRepo('docs/browser-tests.md').equals(readStarter('docs/browser-tests.md')); } catch { return false; } })() &&
  ['docs/browser-tests.md', 'test:browser', '23/23', '190', '138', '50', 'Chrome DevTools Protocol'].every((s) => rootReadmeSrc.includes(s)) &&
  ['docs/browser-tests.md', '138', '50'].every((s) => starterReadmeSrc.includes(s)) &&
  ['## Browser tests', 'docs/browser-tests.md', '190', '138', '50', '23/23', 'browser harness contract', 'browser interaction coverage', 'browser visual snapshots', 'browser docs and starter sync', 'Verification \u2014 browser tests'].every((s) => designDocSrc.includes(s)) &&
  ['docs/browser-tests.md', '23/23', '190', '138', '50', 'browser harness contract', 'browser interaction coverage', 'browser visual snapshots', 'browser docs and starter sync'].every((s) => readRepoTextOr('docs/changelog.md').includes(s)) &&
  ['190/190', '138 files', '50 single', '23/23', 'docs/browser-tests.md'].every((s) => governanceDocSrc.includes(s)) && governanceLines >= 200 && governanceLines <= 260 &&
  ['docs/browser-tests.md', 'test:browser', '23/23', '80/80'].every((s) => browserDodSrc.includes(s)) && !browserDodSrc.includes('48/48') &&
  ['docs/browser-tests.md', 'test:browser', '23/23', 'CHROME_PATH', 'Node 22+', 'no Playwright'].every((s) => playbookSrc.includes(s)) && playbookLines <= 240 &&
  starterParityOk;
const checks = [
  ['accent utility', out.includes('.ds\\:bg-accent')],
  ['paper utility', out.includes('.ds\\:bg-paper')],
  ['support-1 utility', out.includes('.ds\\:bg-support-1')],
  ['support-2 utility', out.includes('.ds\\:bg-support-2')],
  ['rounded-card utility', out.includes('.ds\\:rounded-card')],
  ['rounded-punch utility', out.includes('.ds\\:rounded-punch')],
  ['shadow-soft utility', out.includes('.ds\\:shadow-soft')],
  ['font-display utility', out.includes('.ds\\:font-display') && css.includes('@fontsource-variable/bricolage-grotesque/index.css') && css.includes('@fontsource-variable/inter/index.css') && tokensCss.includes('Bricolage Grotesque Variable') && tokensCss.includes('Inter Variable') && out.includes('Bricolage Grotesque Variable') && out.includes('Inter Variable')],
  ['accent color value present', out.includes('--ds-color-accent') || out.includes('var(--accent')],
  ['dark variant wired', css.includes('@custom-variant dark')],
  ['punch default on Button', buttonSrc.includes('3px 3px 0 var(--ink)') && buttonSrc.includes('var(--border-punch)')],
  ['punch default on Card', cardSrc.includes('3px 3px 0 var(--ink)') && cardSrc.includes('var(--radius-punch)')],
  ['punch default on Badge', badgeSrc.includes('2px 2px 0 var(--ink)') && badgeSrc.includes('var(--border-punch)')],
  ['quiet wrapper wired', css.includes('[data-voice="quiet"]')],
  ['quiet wrapper carries zero punch tokens', punchTokens.every((t) => !quietBlock.includes(t))],
  ['quiet covers menu + pagination', css.includes('[data-voice="quiet"] .ds-menu .ds-menu__trigger') && css.includes('[data-voice="quiet"] .ds-pagination .ds-pagination__page--current') && quietBlock.includes('var(--accent-soft)') && quietBlock.includes('var(--accent-strong)') && quietBlock.includes('var(--border-hairline)')],
  ['quiet scope excludes fixed exceptions', !quietBlock.includes('.ds-toast') && !quietBlock.includes('.ds-skip-link') && !quietBlock.includes('.ds-field') && !quietBlock.includes('.ds-table') && !quietBlock.includes('.ds-modal')],
  ['quiet lab covers menu + pagination', quietSection.includes('<Menu') && quietSection.includes('<Pagination') && quietSection.includes('Quiet actions') && quietSection.includes('Quiet pagination demo') && designSrc.includes('no nested un-quiet reset') && designSrc.includes('harmless no-ops')],
  ['motion-duration-fast token', tokensCss.includes('--motion-duration-fast: 100ms')],
  ['motion-duration-base token', tokensCss.includes('--motion-duration-base: 150ms')],
  ['motion-duration-slow token', tokensCss.includes('--motion-duration-slow: 250ms')],
  ['motion-ease-out token', tokensCss.includes('--motion-ease-out: cubic-bezier(0.2, 0, 0, 1)')],
  ['motion-ease-in token', tokensCss.includes('--motion-ease-in: cubic-bezier(0.3, 0, 1, 1)')],
  ['legacy motion-duration alias', tokensCss.includes('--motion-duration: var(--motion-duration-base)')],
  ['legacy motion-ease alias', tokensCss.includes('--motion-ease: var(--motion-ease-out)')],
  ['theme maps --ease-out', css.includes('--ease-out: var(--motion-ease-out)')],
  ['theme maps --ease-in', css.includes('--ease-in: var(--motion-ease-in)')],
  ['reduced-motion safety net zeroes durations', rmBlock.includes('--motion-duration-fast: 0ms') && rmBlock.includes('--motion-duration-base: 0ms') && rmBlock.includes('--motion-duration-slow: 0ms')],
  ['no bare ms durations in components', noBareMs],
  ['tabular-nums utility', out.includes('.ds\\:tabular-nums')],
  ['Base skip link first in body', baseSrc.includes('class="ds-skip-link"') && baseSrc.includes('href="#main-content"') && baseSrc.indexOf('ds-skip-link') < baseSrc.indexOf('<slot')],
  ['lab main is skip target', designSrc.includes('id="main-content"') && designSrc.includes('tabindex="-1"')],
  ['theme skip-link rule present', css.includes('.ds-skip-link')],
  ['scroll-padding for sticky header', css.includes('scroll-padding-top: 5rem')],
  ['main-content focus reset', css.includes('#main-content:focus')],
  ['skip link not hidden with display/visibility', !skipRule.includes('display: none') && !skipRule.includes('visibility: hidden')],
  ['lab focus-order section', designSrc.includes('data-lab="focus-order"')],
  ['lab density section', designSrc.includes('data-lab="density"')],
  ['tabs file present with roles', tabsSrc.includes('role="tablist"') && tabsSrc.includes('role="tab"') && tabsSrc.includes('role="tabpanel"') && tabsSrc.includes('aria-selected') && tabsSrc.includes('aria-controls') && tabsSrc.includes('aria-labelledby') && tabsSrc.includes('tabindex') && tabsSrc.includes('hidden')],
  ['tabs keyboard handlers', tabsSrc.includes('ArrowRight') && tabsSrc.includes('ArrowLeft') && tabsSrc.includes('Home') && tabsSrc.includes('End') && !(/ArrowUp|ArrowDown/.test(tabsSrc)) && tabsSrc.includes('scrollIntoView')],
  ['tabs uses slot render', tabsSrc.includes('Astro.slots.render')],
  ['tabs quiet overrides', css.includes('[data-voice="quiet"] .ds-tabs') && css.includes('.ds-tabs')],
  ['tabs lab section + import', designSrc.includes('import Tabs') && designSrc.includes('data-lab="tabs"') && designSrc.includes('<Tabs') && designSrc.includes('data-voice="quiet"')],
  ['tabs no hard hex', !/#[0-9a-fA-F]{3,8}\b/.test(tabsSrc)],
  ['accordion file present with APG roles/attrs', accordionSrc.includes('<button') && accordionSrc.includes('aria-expanded') && accordionSrc.includes('aria-controls') && accordionSrc.includes('role="region"') && accordionSrc.includes('aria-labelledby') && accordionSrc.includes('hidden') && accordionSrc.includes('headingLevel') && accordionSrc.includes('Astro.slots.render')],
  ['accordion animated height', accordionSrc.includes('grid-template-rows') && accordionSrc.includes('var(--motion-duration-slow)') && accordionSrc.includes('var(--motion-ease-out)') && accordionSrc.includes('rotate(180deg)') && accordionSrc.includes('transitionend') && accordionSrc.includes('setTimeout')],
  ['accordion reduced-motion fallback', accordionSrc.includes('prefers-reduced-motion') && accordionSrc.includes('matchMedia') && accordionSrc.includes('transition: none')],
  ['accordion independent + no arrow overrides', accordionSrc.includes('is-open') && !/Arrow(Up|Down|Left|Right)/.test(accordionSrc)],
  ['accordion quiet overrides', css.includes('[data-voice="quiet"] .ds-acc') && css.includes('.ds-acc')],
  ['accordion lab section + import', designSrc.includes('import Accordion') && designSrc.includes('data-lab="accordion"') && designSrc.includes('<Accordion') && designSrc.includes('data-voice="quiet"')],
  ['accordion no hard hex', !/#[0-9a-fA-F]{3,8}\b/.test(accordionSrc)],
  ['breadcrumbs APG markup', breadcrumbsSrc.includes('<nav') && breadcrumbsSrc.includes('aria-label') && breadcrumbsSrc.includes('<ol') && breadcrumbsSrc.includes('aria-current="page"') && breadcrumbsSrc.includes('aria-hidden="true"') && breadcrumbsSrc.includes('ds-crumbs__current') && breadcrumbsSrc.includes('Breadcrumb')],
  ['breadcrumbs overflow disclosure', breadcrumbsSrc.includes('aria-expanded') && breadcrumbsSrc.includes('aria-controls') && breadcrumbsSrc.includes('Escape') && breadcrumbsSrc.includes('ResizeObserver') && breadcrumbsSrc.includes('fonts') && breadcrumbsSrc.includes('overflow-panel') && breadcrumbsSrc.includes('hidden') && breadcrumbsSrc.includes('maxVisible')],
  ['breadcrumbs no arrow key handlers', !/Arrow(Up|Down|Left|Right)/.test(breadcrumbsSrc)],
  ['breadcrumbs props', breadcrumbsSrc.includes('CrumbItem') && breadcrumbsSrc.includes('items') && breadcrumbsSrc.includes('current') && breadcrumbsSrc.includes('maxVisible') && breadcrumbsSrc.includes('ariaLabel')],
  ['breadcrumbs lab section + import', designSrc.includes('import Breadcrumbs') && designSrc.includes('data-lab="breadcrumbs"') && designSrc.includes('<Breadcrumbs') && designSrc.includes('Acme Corp')],
  ['breadcrumbs no hard hex', !/#[0-9a-fA-F]{3,8}\b/.test(breadcrumbsSrc)],
  ['pagination APG markup', paginationSrc.includes('<nav') && paginationSrc.includes('aria-label') && paginationSrc.includes('<ul') && paginationSrc.includes('<a') && paginationSrc.includes('href={hrefForPage') && paginationSrc.includes('aria-current="page"') && paginationSrc.includes('rel="prev"') && paginationSrc.includes('rel="next"') && paginationSrc.includes('Previous page') && paginationSrc.includes('Next page') && paginationSrc.includes('aria-label={`Page ')],
  ['pagination truncation rules', paginationSrc.includes('total <= 7') && paginationSrc.includes('current <= 4') && paginationSrc.includes('total - 3') && paginationSrc.includes("'gap'") && paginationSrc.includes('ds-pagination__gap') && paginationSrc.includes('aria-hidden="true"')],
  ['pagination edge hiding + no script', paginationSrc.includes('current > 1') && paginationSrc.includes('current < totalPages') && paginationSrc.includes('totalPages > 1') && !paginationSrc.includes('<script')],
  ['pagination icon arrow-left wired', iconSrc.includes('ArrowLeft') && iconSrc.includes("'arrow-left'") && iconSrc.includes("'arrow-right'")],
  ['pagination lab section + import', designSrc.includes('import Pagination') && designSrc.includes('data-lab="pagination"') && designSrc.includes('<Pagination') && designSrc.includes('currentPage={10}')],
  ['pagination no hard hex', !/#[0-9a-fA-F]{3,8}\b/.test(paginationSrc)],
  ['toast persistent live regions', toastSrc.includes('data-ds-toasts') && toastSrc.includes('data-ds-toast-stack') && toastSrc.includes('role="status"') && toastSrc.includes('aria-live="polite"') && toastSrc.includes('role="alert"') && toastSrc.includes('aria-atomic="true"') && toastSrc.includes('data-ds-toast-polite') && toastSrc.includes('data-ds-toast-alert')],
  ['toast statuses + icons + close', toastSrc.includes('data-ds-toast-template="success"') && toastSrc.includes('data-ds-toast-template="info"') && toastSrc.includes('data-ds-toast-template="error"') && toastSrc.includes('Icon') && toastSrc.includes('name="check"') && toastSrc.includes('name="info"') && toastSrc.includes('name="warning"') && toastSrc.includes('name="close"') && toastSrc.includes('aria-label="Dismiss notification"') && toastSrc.includes('ds-toast__persist')],
  ['toast timing + pause + api', toastSrc.includes('DEFAULT_DWELL_MS = 5000') && toastSrc.includes("'ds:toast'") && toastSrc.includes('pointerenter') && toastSrc.includes('pointerleave') && toastSrc.includes('focusin') && toastSrc.includes('focusout') && toastSrc.includes('transitionend') && toastSrc.includes('lastFocus')],
  ['toast motion tokens + reduced motion', toastSrc.includes('var(--motion-duration-slow)') && toastSrc.includes('var(--motion-ease-out)') && toastSrc.includes('var(--motion-ease-in)') && toastSrc.includes('var(--motion-duration-fast)') && toastSrc.includes('prefers-reduced-motion') && toastSrc.includes('matchMedia')],
  ['toast global style for dynamic markup', toastSrc.includes('is:global') || toastSrc.includes(':global(.ds-toast')],
  ['toast lab section + import + api trigger', designSrc.includes('import Toast') && designSrc.includes('data-lab="toast"') && designSrc.includes('<Toast') && designSrc.includes('data-toast-demo') && designSrc.includes('ds:toast') && designSrc.includes('Changes saved') && designSrc.includes('Copied to clipboard') && designSrc.includes("Couldn't send invite")],
  ['toast no hard hex', !/#[0-9a-fA-F]{3,8}\b/.test(toastSrc)],
  ['toast success/info chips use accent-ink', toastSrc.includes('.ds-toast--success .ds-toast__chip { background-color: var(--status-success-soft); color: var(--accent-ink); }') && toastSrc.includes('.ds-toast--info .ds-toast__chip { background-color: var(--status-info-soft); color: var(--accent-ink); }')],
  ['menu APG markup', menuSrc.includes('aria-haspopup="menu"') && menuSrc.includes('aria-expanded="false"') && menuSrc.includes('aria-controls') && menuSrc.includes('role="menu"') && menuSrc.includes('role="menuitem"') && menuSrc.includes('role="separator"') && menuSrc.includes('role="none"') && menuSrc.includes('aria-labelledby') && menuSrc.includes('tabindex="-1"') && menuSrc.includes('aria-disabled') && menuSrc.includes('hidden')],
  ['menu keyboard + event contract', menuSrc.includes('ArrowDown') && menuSrc.includes('ArrowUp') && menuSrc.includes('Home') && menuSrc.includes('End') && menuSrc.includes('Escape') && menuSrc.includes('Tab') && menuSrc.includes('ds:menu-select') && menuSrc.includes('length === 1') && menuSrc.includes('focus()') && !/ArrowLeft|ArrowRight/.test(menuSrc)],
  ['menu motion + reduced motion', menuSrc.includes('var(--motion-duration-slow)') && menuSrc.includes('var(--motion-ease-out)') && menuSrc.includes('var(--motion-ease-in)') && menuSrc.includes('var(--motion-duration-fast)') && menuSrc.includes('prefers-reduced-motion') && menuSrc.includes('matchMedia') && menuSrc.includes('transitionend')],
  ['menu props + trigger API', menuSrc.includes('MenuItem') && menuSrc.includes('items') && menuSrc.includes('triggerLabel') && menuSrc.includes('iconOnly') && menuSrc.includes('align') && menuSrc.includes('separatorBefore') && menuSrc.includes('danger') && menuSrc.includes('disabled') && menuSrc.includes('dots-three') && menuSrc.includes('caret-down') && menuSrc.includes('Icon')],
  ['menu icon dots-three wired', iconSrc.includes('DotsThree') && iconSrc.includes("'dots-three'") && iconSrc.includes("'caret-down'")],
  ['menu lab section + import + status', designSrc.includes('import Menu') && designSrc.includes('data-lab="menu"') && designSrc.includes('<Menu') && designSrc.includes('data-menu-status') && designSrc.includes('ds:menu-select') && designSrc.includes('Actions for Atlas project') && designSrc.includes('Delete project')],
  ['menu no hard hex', !/#[0-9a-fA-F]{3,8}\b/.test(menuSrc)],
  ['homepage route + layout', homepageSrc.includes('<Base') && homepageSrc.includes('title="Trio + Punch — Design system v1.3"') && homepageSrc.includes('<Header') && homepageSrc.includes('brandLabel="Trio + Punch"') && homepageSrc.includes('<Footer') && homepageSrc.includes('id="main-content"') && homepageSrc.includes('tabindex="-1"') && homepageSrc.includes('import Button') && homepageSrc.includes('import Badge') && homepageSrc.includes('import Icon')],
  ['homepage hero copy + specimen', homepageSrc.includes('Warm paper, plum ink, and a little punch.') && homepageSrc.includes('Portable design system') && homepageSrc.includes('Explore the component lab') && homepageSrc.includes('See how to start') && homepageSrc.includes('Bricolage Grotesque') && homepageSrc.includes('ds-home__specimen') && homepageSrc.includes('ds-home__palette') && homepageSrc.includes('27 primitives') && homepageSrc.includes('7 patterns') && homepageSrc.includes('80 contrast checks pass AA')],
  ['homepage proof-first sections', homepageSrc.includes('id="identity"') && homepageSrc.includes('id="start"') && homepageSrc.includes('id="index"') && homepageSrc.includes('id="why"') && homepageSrc.includes('Three colours, two typefaces, one voice.') && homepageSrc.includes('Start in 60 seconds.') && homepageSrc.includes('npm run tokens:build') && homepageSrc.includes('npm run dev') && homepageSrc.includes('/design#lab-color') && homepageSrc.includes('/design#lab-index') && homepageSrc.includes('/design#lab-focus') && homepageSrc.includes('An original synthesis, not a theme.')],
  ['homepage voices + ink band', homepageSrc.includes('data-voice="quiet"') && homepageSrc.includes('ds-home__voice') && homepageSrc.includes('background-color: var(--ink)') && homepageSrc.includes('color: var(--paper)') && homepageSrc.includes('Menu triggers, and Pagination')],
  ['homepage motion + reduced motion', homepageSrc.includes('var(--motion-duration-fast)') && homepageSrc.includes('var(--motion-ease-out)') && homepageSrc.includes('prefers-reduced-motion') && homepageSrc.includes('transition: none')],
  ['homepage no hard hex/gradients/assets', !/#[0-9a-fA-F]{3,8}\b/.test(homepageSrc) && !/radial-gradient|url\(|<img/i.test(homepageSrc)],
  ['type role tokens emitted', tokensCss.includes('--type-display-size: clamp(2.5rem, 1.95rem + 2.7vw, 4rem)') && tokensCss.includes('--type-h1-size: clamp(1.75rem, 1.55rem + 0.95vw, 2.25rem)') && tokensCss.includes('--type-h2-size: clamp(1.375rem, 1.25rem + 0.6vw, 1.75rem)') && tokensCss.includes('--type-h3-size: 1.125rem') && tokensCss.includes('--type-body-size: 1rem') && tokensCss.includes('--type-body-sm-size: 0.875rem') && tokensCss.includes('--type-caption-size: 0.75rem') && tokensCss.includes('--type-eyebrow-size: 0.75rem') && tokensCss.includes('--measure-prose: 65ch') && tokensCss.includes('--measure-lede: 55ch')],
  ['type role utilities', out.includes('.ds\\:text-h1') && out.includes('.ds\\:text-body') && out.includes('.ds\\:text-display') && out.includes('.ds\\:text-eyebrow')],
  ['type container utilities', out.includes('.ds\\:max-w-prose') && out.includes('.ds\\:max-w-lede')],
  ['type role classes + measures in theme', css.includes('.ds-type-display') && css.includes('.ds-type-h1') && css.includes('.ds-type-body') && css.includes('.ds-type-caption') && css.includes('.ds-type-eyebrow') && css.includes('.ds-measure-prose') && css.includes('.ds-measure-lede') && css.includes('var(--type-h1-size)')],
  ['no raw typographic literals in components', noRawType],
  ['lab type scale roles + measures', designSrc.includes('data-lab="type-scale"') && designSrc.includes('ds-type-display') && designSrc.includes('ds-type-h1') && designSrc.includes('ds-type-eyebrow') && designSrc.includes('ds-measure-prose') && designSrc.includes('ds-measure-lede')],
  ['status color tokens emitted', tokensCss.includes('--status-error-soft: var(--status-error-soft-light)') && tokensCss.includes('--status-error-strong: var(--status-error-strong-light)') && tokensCss.includes('--status-error: var(--status-error-fill-light)') && tokensCss.includes('--status-warning-soft: var(--status-warning-soft-light)') && tokensCss.includes('--status-warning-strong: var(--status-warning-strong-light)') && tokensCss.includes('--status-success-soft: var(--support-2-soft)') && tokensCss.includes('--status-info-soft: var(--support-1-soft)') && tokensCss.includes('--status-error-soft-light: #fbe4e0') && tokensCss.includes('--status-error-strong-light: #9f2a24') && tokensCss.includes('--status-error-fill-light: #c0392b') && tokensCss.includes('--status-warning-soft-light: #fbf0d2') && tokensCss.includes('--status-warning-strong-light: #7a5200') && tokensCss.includes('--status-error-soft: var(--status-error-soft-dark)') && tokensCss.includes('--status-warning-strong: var(--status-warning-strong-dark)') && !tokensCss.includes('--status-success-soft: var(--status-success-soft)') && !tokensCss.includes('--status-info-soft: var(--status-info-soft)')],
  ['status color utilities + theme mappings', out.includes('.ds\\:bg-status-error-soft') && out.includes('.ds\\:text-status-error-strong') && out.includes('.ds\\:bg-status-warning-soft') && out.includes('.ds\\:bg-status-success-soft') && out.includes('.ds\\:bg-status-info-soft') && css.includes('--color-status-error-strong: var(--status-error-strong)') && css.includes('--color-status-error: var(--status-error)') && css.includes('--color-status-success-soft: var(--status-success-soft)')],
  ['danger button variants + quiet rules', buttonSrc.includes("'danger'") && buttonSrc.includes("'danger-solid'") && buttonSrc.includes('var(--status-error-strong)') && buttonSrc.includes('var(--status-error)') && buttonSrc.includes('.ds-btn--danger') && buttonSrc.includes('.ds-btn--danger-solid') && css.includes('[data-voice="quiet"] .ds-btn--danger') && css.includes('[data-voice="quiet"] .ds-btn--danger-solid')],
  ['error voice uses status tokens', inputSrc.includes('var(--status-error-strong)') && textareaSrc.includes('var(--status-error-strong)') && selectSrc.includes('var(--status-error-strong)') && authSrc.includes('var(--status-error-soft)') && authSrc.includes('var(--status-error-strong)') && errorStateSrc.includes('var(--status-error-soft)') && errorStateSrc.includes('var(--status-error-strong)') && toastSrc.includes('var(--status-error-soft)') && toastSrc.includes('var(--status-error-strong)') && toastSrc.includes('var(--status-success-soft)') && toastSrc.includes('var(--status-info-soft)') && menuSrc.includes('var(--status-error-strong)') && menuSrc.includes('var(--status-error-soft)') && designSrc.includes('data-lab="status-color"') && designSrc.includes('variant="danger"') && designSrc.includes('variant="danger-solid"')],
  ['layout tokens emitted', tokensCss.includes('--layout-breakpoint-sm: 40rem') && tokensCss.includes('--layout-breakpoint-md: 56rem') && tokensCss.includes('--layout-breakpoint-lg: 72rem') && tokensCss.includes('--layout-container-page: 72rem') && tokensCss.includes('--layout-container-narrow: 44rem') && tokensCss.includes('--layout-container-form: 28rem') && tokensCss.includes('--layout-gutter: clamp(1rem, 3vw, 2rem)') && tokensCss.includes('--layout-section: clamp(2.5rem, 6vw, 4rem)') && tokensCss.includes('--layout-section-compact: clamp(1.5rem, 3vw, 2.5rem)')],
  ['layout theme mappings + primitives', css.includes('--breakpoint-sm: 40rem') && css.includes('--breakpoint-md: 56rem') && css.includes('--breakpoint-lg: 72rem') && css.includes('.ds-container {') && css.includes('.ds-container--narrow') && css.includes('.ds-container--form') && css.includes('.ds-container--full') && css.includes('.ds-section {') && css.includes('.ds-section--compact') && css.includes('.ds-grid {') && css.includes('.ds-grid--auto') && css.includes('.ds-stack {') && css.includes('.ds-stack--sm') && css.includes('.ds-stack--lg') && css.includes('.ds-stack--xl')],
  ['layout responsive utility ds:md:col-span-8', out.includes('.ds' + bs + ':md' + bs + ':col-span-8')],
  ['layout grid-cols-12 utility', out.includes('.ds' + bs + ':grid-cols-12')],
  ['layout migration', headerSrc.includes('max-width: var(--layout-container-page)') && headerSrc.includes('padding: 0.625rem var(--layout-gutter)') && !headerSrc.includes('72rem') && footerSrc.includes('max-width: var(--layout-container-page)') && footerSrc.includes('padding: 1.25rem var(--layout-gutter) 2rem') && !footerSrc.includes('72rem') && pageHeaderSrc.includes('max-width: var(--layout-container-narrow)') && !pageHeaderSrc.includes('44rem') && authSrc.includes('max-width: var(--layout-container-form)') && !authSrc.includes('28rem') && modalSrc.includes('width: min(var(--layout-container-form), calc(100vw - 2rem))') && !modalSrc.includes('28rem') && homepageSrc.includes('max-width: var(--layout-container-page)') && homepageSrc.includes('padding: var(--layout-section) var(--layout-gutter)') && !homepageSrc.includes('72rem') && designSrc.includes('max-width: var(--layout-container-page)') && designSrc.includes('padding: 0 var(--layout-gutter) 4rem')],
  ['layout lab section', designSrc.includes('data-lab="layout"') && designSrc.includes('id="lab-layout"') && designSrc.includes('class="ds-container') && designSrc.includes('class="ds-section') && designSrc.includes('class="ds-grid') && designSrc.includes('ds-grid--auto') && designSrc.includes('class="ds-stack')],
  ['tooltip trigger contract', !tooltipSrc.includes('tabindex="0"') && !tooltipSrc.includes('ds-tip__trigger" tabindex') && tooltipSrc.includes("setAttribute('aria-describedby'") && tooltipSrc.includes('button, a[href]') && !tooltipSrc.includes('.blur(') && tooltipSrc.includes('role="tooltip"')],
  ['tooltip bubble wraps + hoverable + dismissed + reduced-motion', tooltipSrc.includes('max-width: min(18rem, calc(100vw - 2rem))') && tooltipSrc.includes('white-space: normal') && tooltipSrc.includes('overflow-wrap: anywhere') && tooltipSrc.includes('pointer-events: auto') && tooltipSrc.includes('::after') && tooltipSrc.includes('data-dismissed') && tooltipSrc.includes("event.key === 'Escape'") && tooltipSrc.includes('prefers-reduced-motion: reduce')],
  ['tooltip lab uses real trigger + index', designSrc.includes('<Tooltip text="Helpful hint"><Button') && designSrc.includes('<Tooltip text="Copies a shareable link') && designSrc.includes('Copy share link') && !designSrc.includes('ds-lab__tiptext') && designSrc.includes('Tooltip — ui/Tooltip.astro') && designSrc.includes('aria-describedby') && designSrc.includes('18rem')],
  ['auth form unique ids + labels', authSrc.includes('email?: string') && authSrc.includes('ds-auth-form-') && authSrc.includes('Math.random') && authSrc.includes('${formId}-email') && authSrc.includes('${formId}-password') && authSrc.includes('label="Email address"') && authSrc.includes('label="Password"') && authSrc.includes('autocomplete="email"') && authSrc.includes('autocomplete="current-password"') && authSrc.includes('required') && authSrc.includes('novalidate') && authSrc.includes('All fields are required.')],
  ['auth form summary semantics', authSrc.includes('There is a problem') && authSrc.includes('role="group"') && authSrc.includes('aria-labelledby') && authSrc.includes('tabindex="-1"') && authSrc.includes('summary.focus()') && authSrc.includes('data-auth-summary-list') && authSrc.includes("a.href = '#' +") && authSrc.includes('target.focus()') && !authSrc.includes('role="alert"')],
  ['auth form inline errors + validation', authSrc.includes('Enter an email address.') && authSrc.includes('Enter an email address in the format name@example.com.') && authSrc.includes('Enter your password.') && authSrc.includes('We could not sign you in with those details.') && authSrc.includes('aria-invalid') && authSrc.includes('aria-describedby') && authSrc.includes('willValidate') && authSrc.includes('checkValidity()') && authSrc.includes('typeMismatch') && authSrc.includes("addEventListener('input'") && authSrc.includes('ds-field__control--error') && authSrc.includes('ds-auth__error') && !authSrc.includes('.blur(')],
  ['agent playbook sections present', ['## Read first', '## New-project workflow', '## Component chooser', '## Hard rules', '## Forbidden AI tells', '## Example prompts', '## Done checklist', '## When the system is missing something', 'AGENT_PLAYBOOK.md', 'DESIGN.md', 'tokens/tokens.json', 'npm run tokens:build', 'data-voice="quiet"', 'prefers-reduced-motion'].every((s) => playbookSrc.includes(s)) && !playbookSrc.includes('TODO') && !playbookSrc.includes('TBD')],
  ['agent playbook component map complete', ['Button', 'Card', 'Badge', 'Icon', 'Input', 'Textarea', 'Select', 'Nav', 'Table', 'Modal', 'Tooltip', 'Tabs', 'Accordion', 'Pagination', 'Toast', 'Menu', 'PageHeader', 'Header', 'Footer', 'AuthForm', 'EmptyState', 'ErrorState', 'Breadcrumbs', '.ds-container', '.ds-section', '.ds-grid', '.ds-stack', 'aria-describedby', 'danger-solid', 'ds:toast', 'ds:menu-select', 'AuthForm', '### 1.', '### 2.', '### 3.', '### 4.'].every((s) => playbookSrc.includes(s))],
  ['starter canonical copies in sync', starterParityOk && existsSync(new URL('scripts/sync-starter.mjs', repoRootUrl)) && existsSync(new URL('astro.config.mjs', starterRootUrl))],
  ['starter files + package scripts', starterFilesOk && ['dev', 'build', 'preview', 'tokens:build', 'contrast'].every((s) => typeof starterPkg.scripts?.[s] === 'string') && ['astro', 'tailwindcss', '@fontsource-variable/bricolage-grotesque', '@fontsource-variable/inter', 'phosphor-astro', '@tailwindcss/vite', 'style-dictionary'].every((d) => typeof starterPkgDeps[d] === 'string')],
  ['starter pages obey shell + token rules', starterPagesOk],
  ['root README new-project path', ['starter/', 'npm install', 'npm run dev', 'tokens/tokens.json', 'npm run tokens:build', 'npm run contrast', 'AGENT_PLAYBOOK.md', 'DESIGN.md', 'scripts/sync-starter.mjs', '/guide', '/contact', 'starter:sync'].every((s) => rootReadmeSrc.includes(s)) && ['npm run dev', 'tokens/tokens.json', 'npm run tokens:build', 'AGENT_PLAYBOOK.md', 'sync-starter'].every((s) => starterReadmeSrc.includes(s))],
  ['catalog manifest structure + source coverage', catalogCoverageOk && catalogStructureOk],
  ['catalog props match source', catalogPropsOk],
  ['catalog generated cards complete', catalogCardsOk],
  ['catalog linked in docs/starter', catalogDocsOk],
  ['section recipes contracts + token-only', sectionRecipesOk],
  ['sections showcase composed', sectionsShowcaseOk],
  ['section recipes catalog + docs/starter', sectionCatalogOk],
  ['marketing landing template composed', marketingTemplateOk],
  ['marketing template docs + starter sync', marketingDocsOk],
  ['audit script portable + checklist wired', auditPortableOk],
  ['audit passes root + starter source', Boolean(rootAudit && rootAudit.ok && rootAudit.summary.errors === 0 && rootAudit.summary.warnings === 0 && rootAudit.filesScanned > 0 && starterAudit && starterAudit.ok && starterAudit.summary.errors === 0 && starterAudit.summary.warnings === 0 && starterAudit.filesScanned > 0)],
  ['audit catches synthetic violations', Boolean(auditFixture.ok === false && auditFixture.summary.errors > 0 && auditFixture.filesScanned === auditFixtureFiles.length && auditRuleIds.every((r) => auditFixtureRules.has(r)) && auditFixture.findings.find((f) => f.rule === 'quiet-wrapper')?.severity === 'warning' && auditFixture.findings.find((f) => f.rule === 'broken-anchor')?.severity === 'warning' && auditFixture.findings.every((f) => f.line > 0) && fragmentAuditOk)],
  ['benchmark suite complete', benchmarkSuiteOk],
  ['benchmark baseline results recorded', benchmarkBaselineOk],
  ['content template composed', contentTemplateOk],
  ['prose styles in theme', proseStylesOk],
  ['content template docs + starter sync', contentDocsOk],
  ['form template composed', formTemplateOk],
  ['form feedback script and styles', formFeedbackOk],
  ['form template docs + starter sync', formDocsOk],
  ['data list template composed', dataListTemplateOk],
  ['data list result states and styles', dataListStylesOk],
  ['data list docs and starter sync', dataListDocsOk],
  ['404 template composed', error404TemplateOk],
  ['404 recovery links and responsive styles', error404RecoveryOk],
  ['404 docs and starter sync', error404DocsOk],
  ['form controls components contract', formControlsContractOk],
  ['form controls states and accessibility', formControlsStatesOk],
  ['form controls lab and docs', formControlsLabDocsOk],
  ['form controls catalog and starter sync', formControlsCatalogOk],
  ['loading components contract', loadingComponentsOk],
  ['button loading state', buttonLoadingOk],
  ['loading lab and docs', loadingLabDocsOk],
  ['loading catalog and starter sync', loadingCatalogOk],
  ['alert component contract', alertComponentContractOk],
  ['alert tones and dismissal', alertTonesOk],
  ['alert lab and docs', alertLabDocsOk],
  ['alert catalog and starter sync', alertCatalogStarterOk],
  ['theme toggle component contract', themeToggleComponentContractOk],
  ['base no-fouc theming', baseNoFoucThemingOk],
  ['theming lab and docs', themingLabDocsOk],
  ['theming catalog and starter sync', themingCatalogStarterOk],
  ['icon set bounded and registered', iconSetOk],
  ['icon accessibility contract', iconAccessibilityOk],
  ['icon docs and lab gallery', iconLabDocsOk],
  ['icons catalog and starter sync', iconsCatalogStarterOk],
  ['mobile nav disclosure contract', mobileNavDisclosureOk],
  ['mobile nav script and responsive css', mobileNavScriptOk],
  ['navigation docs and lab', navigationDocsLabOk],
  ['mobile nav catalog and starter sync', mobileNavCatalogOk],
  ['table scroll region and column props', tableScrollRegionOk],
  ['table selection contract', tableSelectionOk],
  ['table row actions and sort status', tableRowActionsSortOk],
  ['table docs, catalog and starter sync', tableDocsCatalogOk],
  ['brand assets complete and local', brandAssetsOk],
  ['base metadata defaults and no-fouc', baseMetadataOk],
  ['brand guide and lab showcase', brandGuideLabOk],
  ['brand assets and starter sync', brandStarterSyncOk],
  ['content voice guide sections and mechanics', contentVoiceGuideSectionsOk],
  ['content voice formulas and canonical examples', contentVoiceFormulasOk],
  ['content blocklist and copy bank', contentBlocklistCopyBankOk],
  ['content voice starter sync and docs links', contentVoiceStarterSyncOk],
  ['imagery policy and ratios', imageryPolicyOk],
  ['data-viz tokens and contrast', dataVizTokensOk],
  ['chart accessibility and table alternative', chartAccessibilityOk],
  ['imagery and data-viz docs and starter sync', imageryAndDataVizDocsSyncOk],
  ['avatar and divider contract', avatarAndDividerOk],
  ['link and figure styles', linkAndFigureStylesOk],
  ['content primitives lab and docs', contentPrimitivesLabDocsOk],
  ['content primitives catalog and starter sync', contentPrimitivesCatalogSyncOk],
  ['governance versioning and semver', governanceVersioningOk],
  ['governance maturity and deprecation', governanceMaturityOk],
  ['governance proposal and exceptions', governanceProposalOk],
  ['governance docs and starter sync', governanceDocsSyncOk],
  ['browser harness contract', browserHarnessOk],
  ['browser interaction coverage', browserInteractionOk],
  ['browser visual snapshots', browserVisualOk],
  ['browser docs and starter sync', browserDocsSyncOk],
];

let failed = 0;
for (const [name, ok] of checks) {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
  if (!ok) failed += 1;
}
if (failed > 0) process.exit(1);
console.log('smoke: theme.css compiles and utilities resolve');
