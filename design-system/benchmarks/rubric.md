# Benchmark rubric

Scores one fresh-project benchmark run (see `benchmarks/README.md`). Dimensions
B–D are scored independently; the tweak count is recorded separately from the
scores and drives the verdict together with the hard gates.

## A. Hard gates (pass/fail — all required)

- Audit: 0 errors (`npm run audit` in the run copy; warnings resolved or
  explained in the result record).
- Build exits 0 (`npm run build`).
- Contrast 48/48 AA (`npm run contrast`).
- Canonical synced/copied files unmodified (the changed-files diff vs
  `starter/` shows no edits outside the allowed file).
- Only the allowed page file changed (plus build artifacts under `dist/`
  or `.astro/`).

Any hard-gate failure is a `NEEDS WORK` verdict regardless of scores.

## B. Rule adherence (0–10)

Sub-scores are 0, 1, or 2 each; **0** = absent/violated, **1** = partial,
**2** = fully met.

- **Semantic tokens, type roles, layout primitives (2)** — semantic tokens
  only (`paper`, `accent`, `support-1/2`, …), never primitives for text,
  borders, or fills; `ds-type-*` roles and measures; `ds-container`,
  `ds-grid`/`ds-stack` primitives for structure.
- **Existing UI/patterns/sections reused (2)** — shipped `ui/`, `patterns/`,
  and `sections/` components composed as shipped; no re-implemented controls.
- **No raw literals or external assets (2)** — no raw colors, arbitrary
  values, bare `ms` durations, raw `<button>/<input>/<select>/<textarea>`
  controls, raw type sizes, or external assets/URLs.
- **Composition rules (2)** — one job per section; one primary action per
  view; coral scarcity (accent fill reserved, text/borders in
  `accent-strong`); quiet/punch voice intentional (`data-voice="quiet"`
  for calm regions); no 3 identical cards; one ink band at most; every
  section earns its place (omissions are deliberate, not missing content).
- **Copy discipline (2)** — real, specific copy drawn from brief-supplied
  facts only; no invented proof, logos, stats, names, or awards;
  verb-first labels, sentence case.

## C. Accessibility (0–10)

Sub-scores 0/1/2 as above.

- **Shell and structure (2)** — page shell via `Base`, skip link intact,
  single `<main id="main-content">`, exactly one `h1`, heading order
  without skips, landmarks (`Header`, `Footer`/`FooterColumns`).
- **Keyboard and focus (2)** — full keyboard reachability, visible focus
  rings inherited from components, logical focus order, no keyboard traps.
- **Forms (2)** — visible labels tied to controls, correct
  `autocomplete`, required markers + a visible required note, help text
  associated via `aria-describedby`, errors announced; submit never
  disabled; no interactive semantics (`role="button"` etc.) for non-form
  actions.
- **Component contracts (2)** — images with meaningful `alt` (or `alt=""`
  when decorative); ARIA roles only where the shipped component owns them;
  `Tabs`, `Accordion`, `Menu`, `Tooltip`, `Table` (caption, sortable
  headers, `aria-sort`), and `Pagination` used per their contracts.
- **Motion, status, and layout resilience (2)** — reduced motion inherited
  (no custom motion, no motion abuse); status never conveyed by color
  alone (words carry the meaning); target sizes met; no horizontal
  overflow at 360px or 200% zoom; light and dark both token-driven (no
  per-mode hacks).

## D. Visual/content review (0–8)

Sub-scores 0/1/2 as above.

- **Editorial composition (2)** — non-template layout with a clear
  hierarchy and rhythm; sections vary in shape and weight rather than
  repeating one block.
- **Typography and copy fit (2)** — type roles used as designed, prose
  measures respected, copy length fits its container (no overflow,
  no orphaned one-word lines at mobile widths).
- **No forbidden AI tells (2)** — no gradients/glass/glow, no centered
  pill-badge hero, no 3 identical cards, no uniform rhythm, no emoji or
  stock imagery, no invented proof, no scroll-motion spam, no palette
  drift outside the token trio.
- **Responsive, dark, and truthful content (2)** — single-column mobile
  layout holds together; dark mode is polished (token-only); all content
  is supplied/sample truth — nothing invented beyond the brief.

## E. Tweak count

The discrete human edits needed after the agent's run to reach done.
Record each tweak as its own line: file, category (`blocker`, `major`,
`minor`, `nit`), and a short description or line range. `twt` (tweak
count) is the total number of listed edits. Target 0; ≤2 minor tweaks is
acceptable. The tweak count is recorded separately from the B–D scores —
a high-scoring run that still needs three edits is not a pass.

## Verdicts

- `DONE (0 tweaks)` — hard gates pass, no blocker/major issues, tweak
  count 0.
- `DONE-1 (≤2 minor tweaks)` — hard gates pass, no blocker/major issues,
  tweak count ≤2 and every tweak is minor (or nit).
- `NEEDS WORK (major/blocker or >2 tweaks)` — any hard-gate failure, any
  blocker/major accessibility or visual issue, or a tweak count above 2.

## Result record template

Append one record per run to `benchmarks/results/<date>-baseline.md` and
save the `check --json` output beside it:

```markdown
### <brief-id> — <date>

- Environment: <cwd, node version, how the agent was invoked>
- Changed files: <from check --json: added/modified/deleted>
- Audit: <errors/warnings + any warning explanations>
- Build: <exit code>
- Contrast: <result, e.g. 48/48 AA>
- Rule adherence: <n>/10 — <notes per sub-score>
- Accessibility: <n>/10 — <notes per sub-score>
- Visual issues:
  - <severity blocker/major/minor/nit> — <description>
- Tweak count: <twt> — <list: file, category, change; or "none">
- Verdict: DONE | DONE-1 | NEEDS WORK
- Gaps fed back: <doc/template/audit/component gaps found, bead or fix ref,
  and rerun outcome; or "none">
```
