# Definition of done — generated sites

Nothing is done until the automated gates pass and the manual accessibility and visual checks below are completed. Run the audit loop until it is clean, and report the exact outputs (commands run, exit results, finding counts). Any check that was not run — a gate, a manual pass, a viewport, a mode — must be named as a gap in the final report, never silently skipped. A site with failing or unrun checks is not done, however finished it looks.

## Portable audit

`scripts/audit.mjs` is a zero-dependency Node ESM script (builtins only) that scans `src/` (`.astro`, `.css`, `.js`, `.mjs`, `.ts`) for Trio + Punch violations: hard-coded colors, arbitrary values, bare motion durations, raw type, raw controls, missing image alt text, unresolved imports, and broken page structure (Base layout, title, landmarks, main, single h1), plus a missing reduced-motion guard, a dense-card quiet-wrapper hint, and broken in-page fragment links. It is portable by design: copy `scripts/audit.mjs` into any new project or starter (the starter ships it) and run it there unchanged.

Usage in a new project or starter:

```bash
npm run audit                      # human-readable findings, exit 1 on errors
npm run audit -- --json            # machine-readable JSON only
npm run audit -- --strict          # warnings also fail the run
node scripts/audit.mjs --root <dir>  # scan another project root
```

In the design-system repo: `npm run audit` audits this repo, and `npm run audit:starter` audits `starter/` against the same rules. Zero errors are required to ship; warnings must be fixed or explicitly explained in the report. Deterministic output: findings are sorted by file, line, and rule, in both text and `--json` modes.

The lab page `src/pages/design.astro` is intentionally excluded from the disk scan — it demonstrates literal token values and raw demo controls on purpose. (The quarantined Breakout demo under `src/components/demo/` is likewise never copied to consuming projects and is excluded from the scan.) Every other file under `src/` is in scope.

| Rule | Severity | What it catches |
|---|---|---|
| `hard-coded-color` | error | Hex colors and `rgb()`/`hsl()`/`oklch()` literals — use semantic tokens |
| `arbitrary-value` | error | Tailwind arbitrary values (`ds:p-[13px]`, `w-[200px]`) — use token-backed utilities |
| `bare-ms` | error | Literal durations (`200ms`, `0.3s`) in transition/animation declarations — use `var(--motion-duration-*)` |
| `raw-type` | error | `font-size`/`line-height`/`letter-spacing` without `var(--type-*)` |
| `raw-control` | error | Raw `<button>`/`<input>`/`<select>`/`<textarea>` in pages — use system UI components |
| `image-alt` | error | `<img>`/`<Image>` without an `alt` attribute (`alt=""` allowed when decorative) |
| `unresolved-import` | error | Relative imports in `.astro` files that resolve to no file under the root |
| `page-base` | error | Page does not import and render `<Base>` |
| `page-title` | error | `<Base>` opening tag without a `title=` prop |
| `page-landmarks` | error | Page missing `<Header>` and `<Footer>`/`<FooterColumns>` landmarks |
| `page-main` | error | `<main>` without `id="main-content"` and `tabindex="-1"` |
| `page-h1` | error | Page without exactly one h1 source (`<h1>`, `<PageHeader>`, hero at `headingLevel` 1, or `ErrorState` at `headingLevel` 1) |
| `base-shell` | error | `src/layouts/Base.astro` missing or lacking skip link, theme import, `<html lang>`, or `<slot>` |
| `reduced-motion` | error | Transition/animation declared with no `prefers-reduced-motion` guard in the file |
| `quiet-wrapper` | warning | Page renders 3+ cards with no `data-voice="quiet"` wrapper for a calm group |
| `broken-anchor` | warning | Page fragment links (`href="#id"`) whose target id does not exist in the page source — catches dead in-page links and placeholder anchors; resolve or explain |

The exportable API is `auditFiles({ root, files })` (pure, no disk access) and `audit({ root })` (collects `src/` from disk); gates and tests may call either.

## Automated gate sequence

Run these in order. After every fix, rerun the affected gates (step 7) — a fix in tokens invalidates contrast and audit results downstream of it.

1. **Tokens (only when tokens changed).** Edit `tokens/tokens.json`, then run `npm run tokens:build` and `node scripts/contrast.mjs` (in a consuming project or starter: `npm run contrast`). Contrast must report 80/80 AA pairs passing — 48 text pairs at 4.5:1 plus 32 chart pairs at 3:1, resting and hover, light and dark. Never hand-edit the generated `dist/tokens.css`.
2. **Audit.** `npm run audit` — zero errors required; resolve or explain every warning. `npm run audit -- --strict` for the strictest pass. Capture the `--json` output when a machine-readable record is needed.
3. **Build.** `npm run build` must exit 0 with no errors.
4. **Browser tests (design-system repo only).** `npm run test:browser` — 23/23 (15 interactions + 8 visual baselines; zero-dependency Chrome/CDP harness in `scripts/browser-test.mjs`, see `docs/browser-tests.md`; Node 22+ and Chrome/Chromium required, set `CHROME_PATH` if needed). Baselines are platform/Chrome-major specific (`tests/browser/snapshots/`): update deliberately with `npm run test:browser:update` and review every diff. The known CDP native-dialog wrap limitation does not replace manual keyboard/AT checks. Skip this step in consuming projects that lack the harness, and say so in the report.
5. **Design-system repo only.** `npm run smoke`, `npm run catalog:check`, `npm run starter:check`, and `npm run doctor` (the impeccable doctor) must all pass. Skip this step in consuming projects that lack these scripts, and say so in the report.
6. **Impeccable review (when available).** Run `npx impeccable detect` and an Impeccable review in the consuming project to catch anti-patterns and drift the rule audit cannot see. If impeccable is unavailable there, note it as an unrun check rather than implying coverage.
7. **Rerun after every fix.** Any edit to tokens, components, pages, or styles invalidates earlier results: rerun the affected gates above and re-inspect the rendered result before claiming done.

## Manual accessibility checklist

- [ ] Keyboard-only traversal works end to end: Tab / Shift+Tab move forward and back logically, Enter and Space activate, Escape closes overlays and menus, arrow keys behave per pattern for Tabs, Accordion, Menu, Modal, Tooltip, and Breadcrumbs.
- [ ] Focus is always visible (2px accent-strong ring) and moves in reading order; no focus is lost after activating, dismissing, or submitting.
- [ ] The skip link is the first Tab stop and jumps straight to `#main-content`.
- [ ] Landmarks read correctly: one header, nav, main, and footer; exactly one h1 translated to a heading outline with no skipped levels (title the page through Base, one h1 source per the audit's `page-h1` rule — never a second visible or visually-hidden h1).
- [ ] Images: informative images carry real `alt` text; decorative images use `alt=""` (or `aria-hidden`) and are not announced.
- [ ] Forms: every field has a visible, persistent label (never placeholder-only), correct `required` and `autocomplete`, errors linked with `aria-invalid`/`aria-describedby`, an error summary that receives focus on failed submit, and the submit button is never disabled as the only feedback. Required selects start with an empty-value placeholder option (e.g. `{ value: '', label: 'Choose a topic' }`) so no real choice is preselected and `required` enforces a choice.
- [ ] Overlays and menus return focus to their trigger on close, trap focus while open (Modal), and dismiss with Escape.
- [ ] `prefers-reduced-motion` is verified: with reduced motion enabled, transitions and animations become instant or static and nothing essential depends on motion.
- [ ] At 360px width and at 200% zoom there is no horizontal scrolling and no clipped or overlapping content.
- [ ] Light and dark modes both meet AA contrast for every text/background token pair (`.dark` on `<html>`; no hard-coded overrides).
- [ ] Target sizes are at least 24×24px (AA minimum), aiming for 44×44px where the layout allows.
- [ ] Status is never color-only: every status color is paired with an icon and a visible word; no meaning is carried by color alone anywhere.
- [ ] ARIA does not override native semantics: no redundant roles on native elements, no `role` that contradicts the element's built-in behavior.
- [ ] Tables expose sort and pagination semantics correctly (sort state announced, table headers scoped, pagination controls labelled).
- [ ] Tooltips are plain text, reachable and dismissible by keyboard without hover.
- [ ] No content auto-moves, auto-updates, or times out without a user control to pause, stop, or hide it.

## Manual visual + content checklist

- [ ] Only semantic tokens, type roles (`--type-*`), and layout primitives are used; no raw visual literals (colors, durations, type sizes) anywhere in page or component styles — the audit's `hard-coded-color`, `bare-ms`, and `raw-type` rules are the floor, not the ceiling.
- [ ] Voice is intentional: punch is the default (2px ink borders, hard offset shadows); calm or dense regions opt into quiet with `data-voice="quiet"` — one voice per region, never mixed inside a region.
- [ ] Coral is scarce: one primary action and one focal element per view; supports stay supporting.
- [ ] Status roles are semantic only; the danger outline treatment is the default and danger-solid appears only on a final confirm action.
- [ ] No AI tells: no gradients, glass, or glow; no centered pill-badge over a giant hero headline; no three identical cards; no uniform section rhythm on every band; no emoji or stock-icon decoration; no invented logos, stats, testimonials, or names; no scroll-triggered animation on every section; no purple/blue palette drift away from the trio.
- [ ] Copy is plain and direct: verb-first buttons, sentence-case headings, real specifics (real numbers, real names, real dates) instead of filler.
- [ ] Sample copy is visibly labelled as sample and is replaced with real content before launch (remove the template sample notice only once the content is real).
- [ ] Auth and password flows return generic errors that do not reveal whether an account or credential was the problem.
- [ ] Every image has real `alt` text (or an explicit decorative `alt=""`), and imagery is real rather than placeholder blocks.
- [ ] Responsive behavior is verified mobile-first at 360px before desktop widths.
- [ ] Dark mode flips cleanly via `.dark` and semantic tokens with no hard-coded color overrides.
- [ ] At most one ink band per page; the footer stays quiet and structural.
- [ ] No dead fragment links (`href="#…"` targets exist); explain any placeholder anchor.
- [ ] In the design-system repo, visit `/design` and compare the page's components and tokens against the live lab before shipping.

## AI audit loop

1. Run the automated gate sequence above and capture the exact output for each command (including `npm run build` and `npm run contrast` results).
2. Fix every audit error, then every warning — or record in the report why a specific warning is accepted. Never bypass a rule to make output green.
3. Inspect the rendered pages: 320px and 360px widths, desktop, light and dark mode, 200% zoom, keyboard-only traversal, and reduced-motion emulation. Where available, also run the browser harness (`npm run test:browser`, see `docs/browser-tests.md`) and capture its result.
4. Compare each page against the Forbidden AI tells and the section-composition rules in the manual visual checklist — drift the audit cannot detect is still drift.
5. Record findings and decisions in the final report: files changed, components and tokens used, commands run with their exact results, manual checks completed, and every gap or unrun check named explicitly.
6. If a rule gap is found (a violation the audit should have caught but did not), extend `scripts/audit.mjs`, the rule table above, and the smoke fixture — never bypass the audit, and never mark the work done with failing or unrun checks outstanding.
