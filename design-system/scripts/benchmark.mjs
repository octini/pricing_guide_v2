// Fresh-project benchmark harness — prepare a scratch run from starter/ + a
// brief, and check a run (audit + changed-files diff vs starter/). Pure Node
// builtins only; no dependencies, no spawning.
//
// Usage:
//   node scripts/benchmark.mjs prepare <brief-id> <dest-dir>
//   node scripts/benchmark.mjs check <run-dir> [--json]
//   node scripts/benchmark.mjs --help
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
} from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { audit } from './audit.mjs';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const COPY_EXCLUDE = new Set(['node_modules', '.astro', 'build', 'dist-ssr', '.git']);
const CHECK_EXCLUDE = new Set(['node_modules', '.astro', 'build', 'dist-ssr', '.git']);

function toPosix(p) {
  return p.split('/').join('/').replaceAll('\\', '/');
}

function walkRelFiles(rootAbs, { exclude = CHECK_EXCLUDE, rootOnlyExclude = null } = {}) {
  const out = [];
  function walk(dirAbs, relDir) {
    let entries;
    try {
      entries = readdirSync(dirAbs, { withFileTypes: true });
    } catch {
      return;
    }
    entries.sort((a, b) => a.name.localeCompare(b.name));
    for (const entry of entries) {
      const rel = relDir ? `${relDir}/${entry.name}` : entry.name;
      if (entry.isDirectory()) {
        if (exclude.has(entry.name)) continue;
        walk(join(dirAbs, entry.name), rel);
      } else if (entry.isFile()) {
        if (exclude.has(entry.name)) continue;
        if (rootOnlyExclude && rel === rootOnlyExclude) continue;
        out.push(rel);
      }
    }
  }
  walk(rootAbs, '');
  return out.sort();
}

function copyTree(srcAbs, destAbs) {
  mkdirSync(destAbs, { recursive: true });
  for (const entry of readdirSync(srcAbs, { withFileTypes: true })) {
    if (COPY_EXCLUDE.has(entry.name)) continue;
    const src = join(srcAbs, entry.name);
    const dest = join(destAbs, entry.name);
    if (entry.isDirectory()) copyTree(src, dest);
    else if (entry.isFile()) copyFileSync(src, dest);
  }
}

function resolveBrief(briefId, briefsDirAbs) {
  let files;
  try {
    files = readdirSync(briefsDirAbs).filter((f) => f.endsWith('.md')).sort();
  } catch {
    throw new Error(`Briefs directory not found: ${briefsDirAbs}`);
  }
  const stems = files.map((f) => f.slice(0, -3));
  const matches = stems.includes(briefId)
    ? [briefId]
    : stems.filter((s) => s.startsWith(`${briefId}-`));
  if (matches.length === 0) {
    throw new Error(
      `Brief "${briefId}" not found in ${briefsDirAbs}. Available: ${stems.join(', ')}`,
    );
  }
  if (matches.length > 1) {
    throw new Error(
      `Brief id "${briefId}" is ambiguous (matches: ${matches.join(', ')}). Use the full id.`,
    );
  }
  const stem = matches[0];
  return { stem, path: join(briefsDirAbs, `${stem}.md`) };
}

function parseAllowedEditFile(content) {
  const m = /\*\*Allowed edit file:\*\*\s*`([^`]+)`/.exec(content);
  return m ? m[1] : null;
}

function normPrepare(a, b) {
  return typeof a === 'string' ? { briefId: a, destDir: b } : (a ?? {});
}

function normRun(a, b) {
  return typeof a === 'string' ? { runDir: a } : (a ?? {});
}

export function prepare(a, b) {
  const { briefId, destDir, root = REPO_ROOT } = normPrepare(a, b);
  if (!briefId || !destDir) {
    throw new Error('prepare requires a brief id and a destination directory.');
  }
  const rootAbs = resolve(root);
  const starterDirAbs = join(rootAbs, 'starter');
  if (!existsSync(starterDirAbs)) {
    throw new Error(`Starter not found: ${starterDirAbs}`);
  }
  const brief = resolveBrief(briefId, join(rootAbs, 'benchmarks', 'briefs'));
  const destAbs = resolve(destDir);
  if (existsSync(destAbs)) {
    throw new Error(
      `Destination already exists: ${destAbs} — refusing to overwrite. Pick a fresh directory.`,
    );
  }
  mkdirSync(destAbs, { recursive: true });
  copyTree(starterDirAbs, destAbs);
  const briefContent = readFileSync(brief.path, 'utf8');
  const briefFileAbs = join(destAbs, 'BENCHMARK_BRIEF.md');
  copyFileSync(brief.path, briefFileAbs);
  return {
    destDir: destAbs,
    briefId: brief.stem,
    briefPath: brief.path,
    briefFile: briefFileAbs,
    allowedEditFile: parseAllowedEditFile(briefContent),
  };
}

export function diffStarter(a, b) {
  const { runDir, root = REPO_ROOT } = normRun(a, b);
  if (!runDir) throw new Error('diffStarter requires a run directory.');
  const rootAbs = resolve(root);
  const starterAbs = join(rootAbs, 'starter');
  const runAbs = resolve(runDir);
  const starterFiles = new Set(walkRelFiles(starterAbs));
  const runFiles = new Set(
    walkRelFiles(runAbs, { rootOnlyExclude: 'BENCHMARK_BRIEF.md' }),
  );
  const addedFiles = [];
  const modifiedFiles = [];
  const deletedFiles = [];
  for (const rel of runFiles) {
    if (!starterFiles.has(rel)) {
      addedFiles.push(rel);
    } else {
      const before = readFileSync(join(starterAbs, rel));
      const after = readFileSync(join(runAbs, rel));
      if (!before.equals(after)) modifiedFiles.push(rel);
    }
  }
  for (const rel of starterFiles) {
    if (!runFiles.has(rel)) deletedFiles.push(rel);
  }
  return {
    addedFiles: addedFiles.sort(),
    modifiedFiles: modifiedFiles.sort(),
    deletedFiles: deletedFiles.sort(),
  };
}

export function checkRun(a, b) {
  const { runDir, root = REPO_ROOT } = normRun(a, b);
  if (!runDir) throw new Error('checkRun requires a run directory.');
  const rootAbs = resolve(root);
  const runAbs = resolve(runDir);
  if (!existsSync(runAbs)) {
    throw new Error(`Run directory not found: ${runAbs}`);
  }
  const auditResult = audit({ root: runAbs });
  const diff = diffStarter({ runDir: runAbs, root: rootAbs });
  let brief = null;
  const briefFileAbs = join(runAbs, 'BENCHMARK_BRIEF.md');
  if (existsSync(briefFileAbs)) {
    const heading = /^#\s+(.+)$/m.exec(readFileSync(briefFileAbs, 'utf8'));
    brief = heading ? heading[1].trim() : null;
  }
  const changedFiles = [...diff.addedFiles, ...diff.modifiedFiles].sort();
  return {
    ok: auditResult.summary.errors === 0,
    brief,
    runDir: runAbs,
    audit: {
      filesScanned: auditResult.filesScanned,
      errors: auditResult.summary.errors,
      warnings: auditResult.summary.warnings,
      findings: auditResult.findings,
    },
    changedFiles,
    addedFiles: diff.addedFiles,
    modifiedFiles: diff.modifiedFiles,
    deletedFiles: diff.deletedFiles,
  };
}

// ---------- CLI (only when invoked directly) ----------

const USAGE = `Usage: node scripts/benchmark.mjs <command> [options]

Fresh-project benchmark harness: prepare a scratch run from starter/ + a
brief, then check a run (audit + changed-files diff vs starter/).

Commands:
  prepare <brief-id> <dest-dir>   Copy starter/ (excluding node_modules,
                                  .astro, build, dist-ssr) to <dest-dir> and
                                  write <dest-dir>/BENCHMARK_BRIEF.md.
                                  Refuses to overwrite an existing <dest-dir>.
                                  <brief-id> is the brief file stem under
                                  benchmarks/briefs/ (a number prefix such as
                                  01 also works).
  check <run-dir> [--json]        Audit <run-dir> and diff its files against
                                  starter/ (BENCHMARK_BRIEF.md ignored).
                                  --json prints only pretty JSON.
  --help                          Show this usage and exit 0`;

function printList(label, files) {
  console.log(`${label}: ${files.length ? '' : '(none)'}`);
  for (const f of files) console.log(`  ${f}`);
}

function main(argv) {
  const [command, ...rest] = argv;
  if (command === '--help' || command === '-h') {
    console.log(USAGE);
    return 0;
  }
  if (command === 'prepare') {
    if (rest.length !== 2 || rest.some((x) => x.startsWith('--'))) {
      console.error('Expected: prepare <brief-id> <dest-dir>');
      console.error(USAGE);
      return 2;
    }
    const [briefId, destDir] = rest;
    try {
      const result = prepare({ briefId, destDir });
      console.log(`Prepared benchmark run: ${result.destDir}`);
      console.log(`Brief: ${result.briefPath}`);
      console.log(`Brief copy: ${result.briefFile}`);
      console.log(
        `Allowed edit file: ${result.allowedEditFile ?? '(not parsed from brief)'}`,
      );
      console.log('Next steps:');
      console.log(`  cd ${destDir}`);
      console.log('  npm install   (if the copy has no node_modules yet)');
      console.log(
        '  Read BENCHMARK_BRIEF.md, AGENT_PLAYBOOK.md, DESIGN.md, and docs/definition-of-done.md',
      );
      console.log(`  Edit only: ${result.allowedEditFile ?? '<allowed edit file from the brief>'}`);
      console.log('  npm run audit && npm run build');
      return 0;
    } catch (err) {
      console.error(`Error: ${err.message}`);
      return 1;
    }
  }
  if (command === 'check') {
    let json = false;
    const positional = [];
    for (const arg of rest) {
      if (arg === '--json') json = true;
      else if (arg === '--help' || arg === '-h') {
        console.log(USAGE);
        return 0;
      } else if (arg.startsWith('--')) {
        console.error(`Unknown argument: ${arg}`);
        console.error(USAGE);
        return 2;
      } else positional.push(arg);
    }
    if (positional.length !== 1) {
      console.error('Expected: check <run-dir> [--json]');
      console.error(USAGE);
      return 2;
    }
    try {
      const result = checkRun({ runDir: positional[0] });
      if (json) {
        console.log(JSON.stringify(result, null, 2));
      } else {
        console.log(`Benchmark check · ${result.runDir}`);
        console.log(
          `Brief: ${result.brief ?? '(no BENCHMARK_BRIEF.md heading found)'}`,
        );
        console.log(
          `Audit: ${result.audit.filesScanned} files scanned, ${result.audit.errors} error(s), ${result.audit.warnings} warning(s) — ${result.ok ? 'PASS' : 'FAIL'}`,
        );
        for (const f of result.audit.findings) {
          const label = (f.severity === 'error' ? 'ERROR' : 'WARN').padEnd(5);
          console.log(`${label}  ${f.file}:${f.line}  [${f.rule}] ${f.message}`);
        }
        printList('Added files vs starter/', result.addedFiles);
        printList('Modified files vs starter/', result.modifiedFiles);
        printList('Deleted files vs starter/', result.deletedFiles);
      }
      return result.ok ? 0 : 1;
    } catch (err) {
      console.error(`Error: ${err.message}`);
      return 1;
    }
  }
  console.error(command ? `Unknown command: ${command}` : 'Missing command.');
  console.error(USAGE);
  return 2;
}

const invokedDirectly =
  process.argv[1] &&
  pathToFileURL(resolve(process.argv[1])).href === import.meta.url;

if (invokedDirectly) {
  process.exitCode = main(process.argv.slice(2));
}
