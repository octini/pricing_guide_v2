# Fresh-project benchmark suite

Acceptance test for the claim: **"a fresh starter copy + brief + agent +
playbook produces a functional, accessible, on-system page with little/no
tweaking."** Each run starts from a pristine copy of `starter/` and a
self-contained brief; nothing from the design system's own pages is shown
to the agent.

## Scope

Four briefs, each run in a fresh starter copy, each editing exactly one
page file:

| Brief | Allowed edit file | Exercises |
| --- | --- | --- |
| `01-marketing-landing` | `src/pages/index.astro` | Marketing composition: hero, features, quote, pricing, FAQ, form CTA |
| `02-content-guide` | `src/pages/guide.astro` | Long-form content: breadcrumbs, prose measures, table, FAQ |
| `03-settings-form` | `src/pages/contact.astro` | Form craft: labelled fields, help text, required markers, select |
| `04-data-table` | `src/pages/orders.astro` | App screen: tabs, sortable table, pagination, menu, filter form |

## Protocol

1. **Prepare** a fresh run directory with `scripts/benchmark.mjs`:

   ```bash
   node scripts/benchmark.mjs prepare <brief-id> <dest-dir>
   ```

   `prepare` copies `starter/` excluding `node_modules`, `.astro`, `build`,
   and `dist-ssr`, and writes the brief to `<dest-dir>/BENCHMARK_BRIEF.md`.
   It refuses to overwrite an existing destination (no `--force`); pick a
   new directory per run. `<brief-id>` is the brief file stem (a number
   prefix such as `01` also works).

   ```bash
   node scripts/benchmark.mjs prepare 01-marketing-landing .tgo/v1.2-benchmark/runs/01-marketing-landing
   node scripts/benchmark.mjs prepare 02-content-guide     .tgo/v1.2-benchmark/runs/02-content-guide
   node scripts/benchmark.mjs prepare 03-settings-form     .tgo/v1.2-benchmark/runs/03-settings-form
   node scripts/benchmark.mjs prepare 04-data-table        .tgo/v1.2-benchmark/runs/04-data-table
   ```

2. **Give the agent only the copied project + brief.** Do not point it at
   the design system's own `src/pages/` samples. It may use everything in
   the copy: starter docs, templates, components, section recipes, and the
   playbook.

3. **Agent reads** `BENCHMARK_BRIEF.md`, `AGENT_PLAYBOOK.md`, `DESIGN.md`,
   and `docs/definition-of-done.md` in the copy, then edits **only the
   allowed file listed in the brief**. Report gaps instead of changing
   canonical files; if truly blocked, note the exception in the report.

4. **Agent runs** `npm run audit` and `npm run build` in the copy (in
   restricted seats, the equivalent `.bin` commands, e.g.
   `./node_modules/.bin/astro build`) and reports: files changed,
   components/recipes/tokens used, checks run, and gaps found.

5. **Evaluator runs** `node scripts/benchmark.mjs check <run-dir> --json`
   (audit + changed-files diff vs `starter/`), `npm run build`, and
   `npm run contrast`; scores the run with `benchmarks/rubric.md`; records
   the result in `benchmarks/results/<date>-baseline.md` plus a JSON file;
   and counts the tweak count — the discrete human edits needed after the
   run to reach done.

Scratch runs live under `.tgo/` (`.tgo/v1.2-benchmark/runs/<brief-id>/`)
and are not shipped. Results summaries and page snapshots live in
`benchmarks/results/`.

## Acceptance target

Per run, scored with `benchmarks/rubric.md`:

- All hard gates pass (audit, build, contrast, file-scope discipline).
- Rule adherence, accessibility, and visual issues: no blocker or major
  issues in any dimension.
- Tweak count 0 ideally; ≤2 minor tweaks acceptable. Record honestly —
  a failing run recorded truthfully is a better benchmark result than a
  passing run massaged into shape.

Verdicts: `DONE (0 tweaks)`, `DONE-1 (≤2 minor tweaks)`,
`NEEDS WORK (major/blocker or >2 tweaks)`.

## Results

Baseline recorded at `benchmarks/results/2026-12-18-baseline.md` (machine-readable twin: `benchmarks/results/2026-12-18-baseline.json`): 4 runs, all hard gates passed, 0 blockers/majors, 5 minor tweaks, 4×DONE-1.

Gaps fed back into the system: an audit `broken-anchor` warning for dead in-page fragment links, required `Select` placeholder-option guidance in the playbook and definition of done, a `Table` row-actions limitation note in the playbook, the brief 04 clarification (static placeholder button, aligned tab/caption wording), and this README's spacing typo fix.

Future runs append new dated result files under `benchmarks/results/` without editing history.

## Gap feedback loop

Any finding that repeats across runs, or exposes a doc, template, audit,
component, or recipe gap, gets fixed in the system or filed as a bead.
Record the system change and the rerun in the results file so the suite
proves the fix — an unrecorded fix does not count as evidence.
