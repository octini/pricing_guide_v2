// Sync canonical design-system files into starter/.
//
// The starter kit is a self-contained copy-out: every canonical file
// below is copied byte-for-byte from this repo root to starter/<same
// path> — including the ui and pattern components, the section
// recipes under src/sections/, the single files, and the generated
// catalog cards under docs/components/. Starter-unique files are
// package.json, .gitignore, and README.md, plus the three starter
// pages (src/pages/index.astro, src/pages/guide.astro,
// src/pages/contact.astro) — never touched by this script; edit them
// directly in starter/. The marketing landing template is synced, not
// starter-unique: src/pages/templates/marketing.astro (under
// src/pages/templates) and its docs card ride in SINGLE_FILES. Edit
// canonical sources here, then re-run this script.
//
// Usage:
//   node scripts/sync-starter.mjs           copy canonical files into starter/
//   node scripts/sync-starter.mjs --check   verify copies match (no writes)
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const SINGLE_FILES = [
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
  'docs/forms.md',
  'docs/loading.md',
  'docs/alerts.md',
  'docs/theming.md',
  'docs/navigation.md',
  'docs/table.md',
  'docs/imagery.md',
  'docs/content-primitives.md',
  'docs/data-viz.md',
  'docs/changelog.md',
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
  'docs/brand.md',
  'public/favicon.svg',
  'public/favicon.ico',
  'public/apple-touch-icon.png',
  'public/icon-192.png',
  'public/icon-512.png',
  'public/icon-maskable-512.png',
  'public/site.webmanifest',
  'public/og-card.svg',
  'public/og-card.png',
];

export const COMPONENT_DIRS = ['src/components/ui', 'src/components/patterns', 'src/sections'];

export const CATALOG_DIR = 'docs/components';

const repoRoot = fileURLToPath(new URL('../', import.meta.url));
const starterRoot = fileURLToPath(new URL('../starter/', import.meta.url));

function collectFiles(dirAbs, dirRel, out) {
  for (const entry of readdirSync(dirAbs, { withFileTypes: true }).sort((a, b) =>
    a.name.localeCompare(b.name),
  )) {
    const rel = `${dirRel}/${entry.name}`;
    if (entry.isDirectory()) collectFiles(join(dirAbs, entry.name), rel, out);
    else if (entry.isFile()) out.push(rel);
  }
  return out;
}

const componentFiles = COMPONENT_DIRS.flatMap((dir) =>
  collectFiles(join(repoRoot, dir), dir, []),
);

const catalogDirAbs = join(repoRoot, CATALOG_DIR);
const catalogFiles = existsSync(catalogDirAbs) ? collectFiles(catalogDirAbs, CATALOG_DIR, []) : [];

export const MANIFEST = [...SINGLE_FILES, ...componentFiles, ...catalogFiles];

const check = process.argv.includes('--check');

if (check) {
  const mismatches = [];
  for (const rel of MANIFEST) {
    const canonicalPath = join(repoRoot, rel);
    const starterPath = join(starterRoot, rel);
    if (!existsSync(starterPath)) {
      mismatches.push(`missing: starter/${rel}`);
      continue;
    }
    const canonical = readFileSync(canonicalPath);
    const copy = readFileSync(starterPath);
    if (!canonical.equals(copy)) mismatches.push(`differs: starter/${rel}`);
  }
  if (mismatches.length > 0) {
    console.log(`starter: out of sync (${mismatches.length} of ${MANIFEST.length} files differ)`);
    for (const line of mismatches) console.log(`  ${line}`);
    process.exitCode = 1;
  } else {
    console.log(`starter: in sync (${MANIFEST.length} files)`);
  }
} else {
  for (const rel of MANIFEST) {
    const canonicalPath = join(repoRoot, rel);
    const starterPath = join(starterRoot, rel);
    mkdirSync(dirname(starterPath), { recursive: true });
    writeFileSync(starterPath, readFileSync(canonicalPath));
  }
  console.log(`starter sync: copied/updated ${MANIFEST.length} files`);
  console.log(`  ${SINGLE_FILES.length} single files`);
  for (const dir of COMPONENT_DIRS) {
    const count = componentFiles.filter((rel) => rel.startsWith(`${dir}/`)).length;
    console.log(`  ${count} files in ${dir}/`);
  }
  console.log(`  ${catalogFiles.length} files in ${CATALOG_DIR}/`);
}
