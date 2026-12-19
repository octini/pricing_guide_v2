// Build the machine-readable component catalog from curated agent
// metadata plus the Astro component sources.
//
// Sources of truth:
//   catalog/components.meta.json  curated agent guidance per component
//   src/components/ui/*.astro     Props interfaces (parsed, never copied by hand)
//   src/components/patterns/*.astro
//   src/sections/*.astro          section recipes (same Props parsing)
// Generated outputs (never hand-edit):
//   components.json               deterministic machine manifest
//   docs/components/{slug}.md     one agent card per component
//
// Usage:
//   node scripts/build-catalog.mjs           write components.json + cards
//   node scripts/build-catalog.mjs --check   verify outputs match (no writes)
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = fileURLToPath(new URL('../', import.meta.url));
const check = process.argv.includes('--check');

const CATEGORY_DIRS = { ui: 'src/components/ui', pattern: 'src/components/patterns', section: 'src/sections' };

function slugify(name) {
  return name
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
    .toLowerCase();
}

// Extract the body of `export interface Props { ... }` with brace balancing,
// skipping strings and comments so braces inside them do not affect depth.
function extractPropsBody(src) {
  const match = /export\s+interface\s+Props\s*\{/.exec(src);
  if (!match) return null;
  let depth = 0;
  let start = -1;
  for (let i = match.index; i < src.length; i += 1) {
    const ch = src[i];
    const next = src[i + 1] ?? '';
    if (ch === '/' && next === '/') {
      const end = src.indexOf('\n', i);
      i = end === -1 ? src.length : end;
      continue;
    }
    if (ch === '/' && next === '*') {
      const end = src.indexOf('*/', i + 2);
      i = end === -1 ? src.length : end + 1;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === '`') {
      i += 1;
      while (i < src.length && src[i] !== ch) {
        if (src[i] === '\\') i += 1;
        i += 1;
      }
      continue;
    }
    if (ch === '{') {
      if (depth === 0) start = i;
      depth += 1;
    } else if (ch === '}') {
      depth -= 1;
      if (depth === 0) return src.slice(start + 1, i);
    }
  }
  return null;
}

// Split an interface body on top-level semicolons (or newlines for
// semicolon-free members), respecting nested {}, [], () and strings.
function splitMembers(body) {
  const members = [];
  let current = '';
  let depth = 0;
  for (let i = 0; i < body.length; i += 1) {
    const ch = body[i];
    const next = body[i + 1] ?? '';
    if (ch === '/' && next === '/') {
      const end = body.indexOf('\n', i);
      i = end === -1 ? body.length : end;
      current += '\n';
      continue;
    }
    if (ch === '/' && next === '*') {
      const end = body.indexOf('*/', i + 2);
      i = end === -1 ? body.length : end + 1;
      current += ' ';
      continue;
    }
    if (ch === "'" || ch === '"' || ch === '`') {
      current += ch;
      i += 1;
      while (i < body.length && body[i] !== ch) {
        if (body[i] === '\\') {
          current += body[i];
          i += 1;
        }
        current += body[i] ?? '';
        i += 1;
      }
      current += ch;
      continue;
    }
    if (ch === '{' || ch === '[' || ch === '(') depth += 1;
    if (ch === '}' || ch === ']' || ch === ')') depth -= 1;
    if (ch === ';' && depth === 0) {
      if (current.trim()) members.push(current);
      current = '';
      continue;
    }
    current += ch;
  }
  if (current.trim()) members.push(current);
  return members;
}

function parseProps(src) {
  const body = extractPropsBody(src);
  if (body === null) return [];
  const props = [];
  for (const member of splitMembers(body)) {
    const text = member.trim();
    if (!text) continue;
    if (text.startsWith('[')) continue; // index signature, e.g. [key: string]: unknown
    const m = /^([A-Za-z_$][\w$]*)(\?)?\s*:\s*([\s\S]+)$/.exec(text);
    if (!m) continue;
    props.push({
      name: m[1],
      type: m[3].trim().replace(/\s+/g, ' '),
      required: !m[2],
    });
  }
  return props;
}

function escapeTableType(type) {
  return type.replace(/\|/g, '\\|');
}

function renderCard(entry) {
  const lines = [];
  lines.push(`# ${entry.name}`);
  lines.push('');
  lines.push(`> ${entry.summary}`);
  lines.push('');
  lines.push(`**Import:** \`${entry.importStatement}\` (source: \`${entry.importPath}\`)`);
  lines.push('');
  lines.push('## Props');
  lines.push('');
  if (entry.props.length === 0) {
    lines.push('No documented props.');
  } else {
    lines.push('| Prop | Type | Required |');
    lines.push('| --- | --- | --- |');
    for (const prop of entry.props) {
      lines.push(`| ${prop.name} | \`${escapeTableType(prop.type)}\` | ${prop.required ? 'yes' : 'no'} |`);
    }
  }
  lines.push('');
  lines.push('## Slots');
  lines.push('');
  if (entry.slots.length === 0) lines.push('- None.');
  else for (const slot of entry.slots) lines.push(`- \`${slot}\``);
  lines.push('');
  lines.push('## Variants');
  lines.push('');
  for (const variant of entry.variants) lines.push(`- ${variant}`);
  lines.push('');
  lines.push('## States');
  lines.push('');
  for (const state of entry.states) lines.push(`- ${state}`);
  lines.push('');
  lines.push('## Events');
  lines.push('');
  if (entry.events.length === 0) lines.push('- None.');
  else for (const event of entry.events) lines.push(`- ${event}`);
  lines.push('');
  lines.push('## Tokens');
  lines.push('');
  for (const token of entry.tokens) lines.push(`- \`${token}\``);
  lines.push('');
  lines.push('## Accessibility');
  lines.push('');
  for (const item of entry.accessibility) lines.push(`- ${item}`);
  lines.push('');
  lines.push('## Use for');
  lines.push('');
  for (const item of entry.useFor) lines.push(`- ${item}`);
  lines.push('');
  lines.push('## Avoid — use instead');
  lines.push('');
  for (const item of entry.avoid) lines.push(`- **${item.instead}** — ${item.reason}`);
  lines.push('');
  lines.push('## Example');
  lines.push('');
  lines.push(entry.example);
  lines.push('');
  return lines.join('\n');
}

const meta = JSON.parse(readFileSync(join(repoRoot, 'catalog/components.meta.json'), 'utf8'));
const metaComponents = meta.components ?? [];

const sourceFiles = new Map(); // name -> { category, importPath, props }
for (const [category, dir] of Object.entries(CATEGORY_DIRS)) {
  const absDir = join(repoRoot, dir);
  for (const file of readdirSync(absDir).sort()) {
    if (!file.endsWith('.astro')) continue;
    const name = file.slice(0, -'.astro'.length);
    const importPath = `${dir}/${file}`;
    sourceFiles.set(name, {
      category,
      importPath,
      props: parseProps(readFileSync(join(repoRoot, importPath), 'utf8')),
    });
  }
}

const errors = [];
const metaNames = new Set();
for (const entry of metaComponents) {
  if (metaNames.has(entry.name)) errors.push(`duplicate catalog entry: ${entry.name}`);
  metaNames.add(entry.name);
  const source = sourceFiles.get(entry.name);
  if (!source) {
    errors.push(`catalog entry has no source file: ${entry.name}`);
    continue;
  }
  if (source.category !== entry.category) {
    errors.push(`catalog category mismatch for ${entry.name}: meta says ${entry.category}, source is ${source.category}`);
  }
}
for (const name of sourceFiles.keys()) {
  if (!metaNames.has(name)) errors.push(`source file has no catalog entry: ${name}`);
}
if (errors.length > 0) {
  console.log(`catalog: ${errors.length} problem(s)`);
  for (const line of errors) console.log(`  ${line}`);
  process.exitCode = 1;
} else {
  const categoryRank = { ui: 0, pattern: 1, section: 2 };
  const sorted = [...metaComponents].sort((a, b) => {
    const rank = (categoryRank[a.category] ?? 9) - (categoryRank[b.category] ?? 9);
    return rank !== 0 ? rank : a.name.localeCompare(b.name);
  });

  const versionPath = join(repoRoot, 'VERSION');
  const systemVersion = existsSync(versionPath) ? readFileSync(versionPath, 'utf8').trim() || '1.3.0' : '1.3.0';

  const components = sorted.map((entry) => {
    const slug = slugify(entry.name);
    const source = sourceFiles.get(entry.name);
    const dir = CATEGORY_DIRS[entry.category];
    const relDir = dir.replace(/^src\//, '');
    return {
      name: entry.name,
      slug,
      category: entry.category,
      importPath: source.importPath,
      importStatement: `import ${entry.name} from '../${relDir}/${entry.name}.astro';`,
      summary: entry.summary,
      props: source.props,
      slots: entry.slots,
      events: entry.events,
      variants: entry.variants,
      states: entry.states,
      tokens: entry.tokens,
      accessibility: entry.accessibility,
      useFor: entry.useFor,
      avoid: entry.avoid,
      example: entry.example,
      agentCard: `docs/components/${slug}.md`,
    };
  });

  const manifest = {
    schemaVersion: 1,
    system: 'Trio + Punch',
    systemVersion,
    generatedFrom: ['catalog/components.meta.json', 'src/components/ui/*.astro', 'src/components/patterns/*.astro', 'src/sections/*.astro'],
    components,
  };

  const expected = new Map();
  expected.set('components.json', `${JSON.stringify(manifest, null, 2)}\n`);
  for (const entry of components) expected.set(entry.agentCard, renderCard(entry));

  if (check) {
    const mismatches = [];
    for (const [rel, content] of expected) {
      const abs = join(repoRoot, rel);
      if (!existsSync(abs)) mismatches.push(`missing: ${rel}`);
      else if (readFileSync(abs, 'utf8') !== content) mismatches.push(`differs: ${rel}`);
    }
    const cardsDir = join(repoRoot, 'docs/components');
    if (existsSync(cardsDir)) {
      for (const file of readdirSync(cardsDir).sort()) {
        if (!file.endsWith('.md')) continue;
        const rel = `docs/components/${file}`;
        if (!expected.has(rel)) mismatches.push(`stale: ${rel}`);
      }
    }
    if (mismatches.length > 0) {
      console.log(`catalog: out of sync (${mismatches.length} of ${expected.size} files differ)`);
      for (const line of mismatches) console.log(`  ${line}`);
      process.exitCode = 1;
    } else {
      console.log(`catalog: in sync (${components.length} components, ${expected.size} files)`);
    }
  } else {
    mkdirSync(join(repoRoot, 'docs/components'), { recursive: true });
    for (const [rel, content] of expected) {
      const abs = join(repoRoot, rel);
      mkdirSync(dirname(abs), { recursive: true });
      writeFileSync(abs, content);
    }
    const cardsDir = join(repoRoot, 'docs/components');
    for (const file of readdirSync(cardsDir)) {
      if (!file.endsWith('.md')) continue;
      const rel = `docs/components/${file}`;
      if (!expected.has(rel)) rmSync(join(repoRoot, rel));
    }
    console.log(`catalog: wrote components.json + ${components.length} cards`);
  }
}
