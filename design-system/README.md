# Trio + Punch — portable design system

An original, portable design system: warm cream paper, plum ink, one
coral accent, fixed periwinkle and mint supports, Bricolage Grotesque +
Inter, a punch voice by default with a quiet opt-in, and native-first
accessible components. Everything is driven by one token source, so the
whole kit — pages, components, docs, and agent playbook — copies into a
new project without dragging a framework along.

Current release: v1.3.0 (first public release).

## Quick start (this repo)

```sh
npm install
npm run dev
```

- `/` — homepage: identity, quick start, and a browse index.
- `/design` — the live lab and component index: every component with
  variants, states, and do/don't notes.
- `/sections` — section recipes showcase: the 10 `src/sections/`
  recipes composed on one page with labelled fictional Tidewater
  Books sample copy (replace facts, quotes, numbers, prices, and
  plans with real content before publishing).
- `/templates/marketing` — marketing landing page template: a
  copyable service-business landing page (`src/pages/templates/
  marketing.astro`) built from the shell, section recipes, and
  components, with labelled fictional Harborline Bicycle Works
  sample copy (replace copy, prices, quote, FAQ answers, links,
  and the form action before publishing; remove the sample notice).
- `/templates/content` — content/docs page template with `.ds-prose`
  (Fieldnote sample; copy `src/pages/templates/content.astro`, replace
  copy/examples/links/metadata, remove sample notice; docs card
  `docs/templates/content-guide.md`).
- `/templates/form` — single-column settings/contact form template
  (Alder & Ash sample) with quiet Card, fieldset groups, validation
  summary, inline errors, and success status; copy
  `src/pages/templates/form.astro`, replace copy/fields/options/
  endpoint, remove sample notice; docs card
  `docs/templates/form-guide.md`.
- `/templates/data-list` — data-list/admin table template (Alder & Ash
  project requests): quiet filter toolbar, sortable Table, numeric
  alignment, Pagination, all result states; copy
  `src/pages/templates/data-list.astro`, replace sample
  data/filters/links/endpoints/state handling, remove sample notice;
  docs `docs/templates/data-list-guide.md`.
- `/templates/404` — 404/error recovery page template (Alder & Ash
  sample): Header/Footer, quiet `ErrorState` as the page h1
  (`headingLevel` 1 for a standalone error/404 page), primary home
  path + secondary task + recovery links, small `Error 404` caption;
  copy `src/pages/templates/404.astro` (or to `src/pages/404.astro`
  for a site 404 and adjust imports), replace copy/links/metadata,
  remove sample notice; docs `docs/templates/404-guide.md`. The audit
  `page-h1` rule recognizes `ErrorState` at `headingLevel` 1 as an h1
  source.

Other commands:

```sh
npm run tokens:build   # regenerate dist/tokens.css from tokens/tokens.json
npm run build          # production build
npm run smoke          # theme compile + component/doc contract checks (190)
npm run catalog:build  # regenerate components.json + docs/components/ cards
npm run catalog:check  # verify the generated catalog is in sync (no writes)
npm run audit          # portable source audit; 0 errors required
npm run audit:starter  # audit the starter copy against the same rules
npm run benchmark -- --help  # fresh-project benchmark harness (prepare/check)
node scripts/contrast.mjs  # 80 colour pairs vs AA (48 text at 4.5:1 + 32 chart pairs at 3:1), light + dark
npm run doctor         # impeccable drift check
npm run test:browser   # Chrome CDP browser tests, 23/23: 15 interactions + 8 visual baselines
npm run test:browser:update  # regenerate visual baselines; review diffs deliberately
```

`tokens/tokens.json` (DTCG) is the only source of truth. Never
hand-edit `dist/tokens.css`; rebuild it. After any token change, run
`npm run tokens:build` and `npm run contrast`. CI
(`.github/workflows/ci.yml`) runs the static gates on push and
pull_request; browser tests stay local per `docs/browser-tests.md`.

## GitHub Pages deployment

The public site deploys from `main` via `.github/workflows/deploy.yml`
to `https://octini.github.io/trio-and-punch/`. The workflow sets
`DS_SITE=https://octini.github.io` and `DS_BASE=/trio-and-punch`, builds
with `npm run build`, and deploys `build/` with the official GitHub Pages
actions. Before the first deploy, enable Pages once in
**Settings → Pages → Source: GitHub Actions** — a workflow token cannot
create the Pages site itself. After enabling, run the workflow (or push
to `main`) to publish.

`astro.config.mjs` reads those optional variables. With neither set,
`site` stays unset and `base` is `/`, so local dev, smoke checks, and
browser snapshots are unchanged. Under a subpath base, its build hook
prefixes root-relative `href`/`src`/`action`/`content`/`srcset` values,
same-origin `DS_SITE` absolute URLs (share image/canonical), and
`site.webmanifest` URLs in the built output.

Reproduce the production build locally:

```sh
DS_SITE=https://octini.github.io DS_BASE=/trio-and-punch npm run build
```

## Five-minute new-project path

1. Copy the starter out of this repo:
   `cp -R starter ~/projects/my-site && cd ~/projects/my-site`
2. `npm install`
3. `npm run dev` and open `/`, `/guide`, and `/contact`.
4. Read `AGENT_PLAYBOOK.md` first, then `DESIGN.md`, then
   `docs/definition-of-done.md`; replace the starter copy and pages
   with your own content.
5. Change tokens in `tokens/tokens.json`, then run
   `npm run tokens:build` and `npm run contrast`.
6. Run `npm run audit` and `npm run build` before shipping (also run
   `npm run contrast` after any colour change).

The starter is self-contained: its own `package.json`, token source,
theme, components, patterns, section recipes, docs, playbook, and
three starter-unique pages (`/`, `/guide`, `/contact`) plus five
synced template routes (`/templates/marketing`, `/templates/content`,
`/templates/form`, `/templates/data-list`, `/templates/404`), cards
`docs/templates/marketing-landing.md`,
`docs/templates/content-guide.md`,
`docs/templates/form-guide.md`,
`docs/templates/data-list-guide.md`, and
`docs/templates/404-guide.md` — eight routes in all (`/`,
`/guide`, `/contact`, `/templates/marketing`, `/templates/content`,
`/templates/form`, `/templates/data-list`, `/templates/404`). It also ships the portable
audit (`scripts/audit.mjs`) and the definition-of-done checklist
(`docs/definition-of-done.md`) and the forms guide (`docs/forms.md`,
covering Checkbox, RadioGroup, and Switch) and the loading guide
(`docs/loading.md`, covering Button loading, Spinner, Skeleton, and
Progress) and the alerts guide (`docs/alerts.md`, covering Alert
persistent inline status) and the theming guide (`docs/theming.md`
— Base blocking inline pre-paint script + `meta[name="color-scheme"]`
+ CSS mapping with no flash, ThemeToggle System/Light/Dark
persistence, and pages/images dark setup) and the icons guide (`docs/icons.md`, covering the 60 curated Phosphor names) and the mobile navigation guide (`docs/navigation.md` — responsive site header mobile navigation: 56rem breakpoint, quiet hairline Menu/Close toggle, aria-expanded/aria-controls, in-flow panel, actions move into the panel on narrow, no-JS fallback, Escape/outside/focusout/link/breakpoint close, no focus trap/scroll lock/role=menu/animations, site nav vs action Menu) and the tables guide (`docs/table.md` — Tables: labelled focusable scroll region, Column align/tabular, sorting announcements, native selection with selectable checkboxes + indeterminate + `ds:table-select`, row actions quiet Menu + `ds:table-action`, state composition with Skeleton/EmptyState/ErrorState, no card reflow/no sticky default) and the imagery guide (`docs/imagery.md` — Imagery: evidence over decoration, real photos/screenshots/flat diagrams, quiet hairline frames, ratios 16:9/2:1/3:2/4:3/1:1, alt/captions, performance/dark mode) and the data visualization guide (`docs/data-viz.md` — Data visualization: chart chooser and rules, `data-1`/`data-2`/`data-3`/`data-neutral`/sequential roles at 3:1, max 3 series + Other, direct labels, accessible data table) and the content primitives guide (`docs/content-primitives.md` — Avatar quiet hairline circle/square with initials/photo/fallback, Divider hairline `<hr>`/vertical separator decorative, `.ds-link` always underlined, Figure/`.ds-media` quiet frame ratios/alt/caption/credit/lazy/async) and the governance guide (`docs/governance.md` — Governance: SemVer change classes, release cadence and gate checklist, Stable/Deprecated/Proposed maturity, deprecation including legacy motion aliases, proposal checklist and ownership, local exceptions register) and the browser tests guide (`docs/browser-tests.md` — zero-dependency Chrome DevTools Protocol harness, root-only `scripts/browser-test.mjs` + `tests/browser/`, 23/23 = 15 interactions + 8 visual baselines, Node 22+ and Chrome/Chromium, `CHROME_PATH` override, portable recipe for generated sites; the starter ships the guide only) — 138 synced files in
total (50 single files; 27 UI components; 7 patterns; 10 sections; 44 catalog cards). It has no
runtime dependency on this repo.

## Updating the starter from this repo

Most of `starter/` is a byte-for-byte copy of canonical files in this
repo, synced by `scripts/sync-starter.mjs`:

- Edit the canonical files in the repo root (tokens, theme, components,
  docs, playbook, configs).
- Run `npm run starter:sync` (or `node scripts/sync-starter.mjs`) to copy
  them into `starter/`.
- Run `npm run starter:check` to verify the copies are in sync; the
  smoke suite asserts the same parity on every run.

Never hand-edit the synced copies inside `starter/` — a later sync will
overwrite them. Starter-unique files (`starter/package.json`,
`starter/.gitignore`, `starter/README.md`, and `starter/src/pages/*`)
are edited in place. Once a starter copy lives in a new project, that
project edits its own `tokens/tokens.json` and rebuilds there.

## Fresh-project benchmark

`benchmarks/` is a repo-only acceptance suite — it is **not** copied into
the starter. The starter copy-in set stays 138 files (50 single) and includes
`scripts/audit.mjs` plus `docs/definition-of-done.md`, but no benchmark
files.

- `benchmarks/README.md` — protocol + rubric + 4 briefs overview
- `benchmarks/rubric.md` — scoring rubric (hard gates, rule adherence,
  accessibility, visual issues, tweak count, verdicts)
- `benchmarks/briefs/` — the 4 briefs (`01-marketing-landing`,
  `02-content-guide`, `03-settings-form`, `04-data-table`)
- `scripts/benchmark.mjs` — harness: `npm run benchmark -- prepare <brief-id> <dest-dir>`
  copies `starter/` fresh (excluding `node_modules`, `.astro`, `build`,
  `dist-ssr`) and writes `BENCHMARK_BRIEF.md`;
  `npm run benchmark -- check <run-dir> --json` audits the run and diffs
  it against `starter/`
- `benchmarks/results/2026-12-18-baseline.md` + `.json` — baseline:
  4 runs, all hard gates pass, 0 blockers/majors, 5 minor tweaks,
  4 DONE-1; gaps fed back into the audit, playbook, and brief 04

Run `npm run benchmark -- --help` for usage.

## Copy-in set and repo map

Copy-in set (the portable core):

- `tokens/tokens.json` — token source of truth
- `sd.config.js`, `scripts/assemble-tokens.mjs`, `scripts/contrast.mjs`
  — token build and verification
- `scripts/audit.mjs` — portable source audit (zero dependencies;
  `npm run audit` in any copied project)
- `docs/definition-of-done.md` — automated gates, manual
  accessibility + visual checklists, and the AI audit loop
- `dist/tokens.css` — generated token sheet (rebuild, never hand-edit)
- `src/styles/theme.css` — single global theme entry (incl. the
  `.ds-prose` prose styles)
- `src/components/ui/` — primitives (Button (with loading state), Card,
  fields, overlays, Checkbox, RadioGroup, Switch, Spinner, Skeleton,
  Progress, Alert, Theme toggle (`ThemeToggle`), Icon (60 curated names), Avatar, Divider, Figure, …)
- `src/components/patterns/` — patterns (Header, Footer, PageHeader, …)
- `src/sections/` — section recipes (HeroSplit, HeroStatement,
  FeatureRows, QuoteSection, StatsStrip, PricingPlans, FaqSection,
  FormCta, CtaBand, FooterColumns), built only from the existing
  components and tokens above
- `src/layouts/Base.astro` — page shell with the skip link, the
  `meta[name="color-scheme"]` tag, and a blocking inline pre-paint
  script that resolves the stored/system theme before first paint
  (no flash; see `docs/theming.md`); Base also ships metadata defaults
  (title/description/`lang`, icons + manifest, light/dark theme-color,
  OG/Twitter tags — see `docs/brand.md`)
- `public/` — the 9 local brand assets (`favicon.svg`/`favicon.ico`,
  apple touch icon, manifest icons, `og-card.svg`/`og-card.png`
  1200×630 share card); `Brand` mark: the Trio + Punch punch dot tile
- `AGENT_PLAYBOOK.md` — agent operating guide
- `DESIGN.md` — the design contract
- `components.json` — generated machine-readable component catalog
  (44 components / 45 catalog files: 27 UI + 7 patterns + 10 section recipes; props
  parsed from the Astro sources, curated agent
  guidance from `catalog/components.meta.json`); never hand-edit it,
  rebuild with `npm run catalog:build`
- `docs/components/` — generated per-component agent cards (one per
  component covering UI, patterns, and section recipes, with import,
  props, slots, variants, states, events,
  tokens, accessibility, use-for, avoid-instead, and an example)
- `src/pages/templates/marketing.astro` — the copyable marketing
  landing template route (`/templates/marketing`), synced into the
  starter
- `docs/templates/marketing-landing.md` — the template's agent card:
  section order, adaptation steps, and accessibility checklist
- `src/pages/templates/content.astro` — the copyable content/docs page
  template route (`/templates/content`), synced into the starter
- `docs/templates/content-guide.md` — the template's agent card:
  the `.ds-prose` contract, adaptation steps, and accessibility
  checklist
- `src/pages/templates/form.astro` — the copyable single-column
  settings/contact form template route (`/templates/form`), synced
  into the starter
- `docs/templates/form-guide.md` — the template's agent card:
  validation summary, inline errors, success status, adaptation
  steps, and accessibility checklist
- `src/pages/templates/data-list.astro` — the copyable data-list/admin
  table template route (`/templates/data-list`), synced into the
  starter
- `docs/templates/data-list-guide.md` — the template's agent card:
  filter toolbar, Table/Pagination, result states, adaptation steps,
  and accessibility checklist
- `src/pages/templates/404.astro` — the copyable 404/error recovery
  template route (`/templates/404`), synced into the starter
- `docs/templates/404-guide.md` — the template's agent card: quiet
  `ErrorState` at `headingLevel` 1, recovery links, adaptation steps,
  and accessibility checklist
- `docs/forms.md` — forms guide: control chooser, grouping/layout,
  validation + error summary pattern, native semantics/accessibility
  for Checkbox, RadioGroup, and Switch
- `docs/loading.md` — loading states guide: Button loading, Spinner,
  Skeleton, Progress; motion tokens, reduced-motion stops, and
  announcements (`aria-busy`, `role="status"`, progressbar)
- `docs/alerts.md` — alerts guide: Alert persistent inline status
  (tones info/success/warning/error, punch paper frame with status
  chip, choose vs Toast/ErrorState/form summary, live roles
  `role="status"`/`role="alert"` opt-in only, optional dismissible
  44px button, no auto-dismiss)
- `docs/theming.md` — theming guide: Base pre-paint script, meta
  color-scheme and CSS mapping, no flash before first paint,
  ThemeToggle System/Light/Dark persistence (storage key `ds-theme`),
  and dark mode for pages and images (semantic tokens only, paired
  raster assets via `.dark` CSS)
- `docs/icons.md` — Icons (icon catalog: 60 curated Phosphor Regular names in six job groups, semantic mapping table, size ladder, currentColor/weight, accessibility: decorative aria-hidden default, label role=img, icon-only controls ariaLabel/triggerLabel + Tooltip + 44px, never color/icon alone, icon vs text chooser)
- `docs/navigation.md` — Mobile navigation guide: responsive site header mobile navigation disclosure below the 56rem breakpoint — quiet hairline Menu/Close toggle (aria-expanded/aria-controls), in-flow panel with actions moving into it on narrow, no-JS fallback, Escape/outside/focusout/link/breakpoint close, no focus trap/scroll lock/role=menu/animations, site navigation vs action Menu
- `docs/table.md` — Tables guide: labelled focusable scroll region, Column align/tabular, sorting announcements, selectable native selection + indeterminate + `ds:table-select`, row actions quiet Menu + `ds:table-action`, state composition with Skeleton/EmptyState/ErrorState, mobile/no card reflow/no sticky default, accessibility
- `docs/imagery.md` — Imagery guide: evidence over decoration (type, color, and structure led), real photos/screenshots/flat diagrams only, quiet hairline frames (`radius-card`, no punch shadow), aspect ratios 16:9/2:1/3:2/4:3/1:1, alt text by purpose (`alt=""` decorative), captions/credit, performance (AVIF/WebP, srcset/sizes, lazy, under 500 KB) and dark mode
- `docs/data-viz.md` — Data visualization guide: chart chooser and rules (zero baseline, direct labels, paper gap, no 3D/gradient/dual-axis/animation), trio-derived data roles (`data-1`, `data-2`, `data-3`, `data-neutral`, `data-seq-1` to `data-seq-4`) at 3:1 on paper/paper-raised (80 contrast checks: 48 text + 32 chart), max 3 series + Other in fixed order with status colors reserved, and the accessible data table alternative
- `docs/content-primitives.md` — Content primitives guide: Avatar (quiet hairline circle/square, initials accent-soft/accent-strong, photo cover + is-fallback, decorative vs `role="img"`/`aria-label`), Divider (1px hairline horizontal `<hr>` / vertical `role="separator"` `aria-orientation="vertical"`, decorative), `.ds-link` (always underlined `accent-strong`, 2px hover/focus, descriptive labels), Figure/`.ds-media` (quiet frame `radius-card` no shadow, ratios 16x9/2x1/3x2/4x3/1x1, `fit` cover/contain, required `alt`/`width`/`height`, caption/`Photo:` credit, `loading="lazy"`/`decoding="async"` defaults)
- `docs/brand.md` — Brand guide: punch dot mark tile/favicon set, 9 local public assets, 1200×630 editorial OG card (`og-card`), Base metadata defaults props/tags, absolute-only canonical/image via `Astro.site`, no-FOUC order, icons/manifest/theme-color
- `docs/content-voice.md` — Content voice: the comprehensive voice and copy playbook (voice traits plain, direct, unhurried, quietly warm; tone-by-context matrix; mechanics for sentence case, punctuation, numbers, and dates; message formulas for errors, empty, loading, success, confirmations, warnings, and 404; component and page-template copy; AI-tell blocklist; copy bank; QA checklist)
- `docs/governance.md` — Governance guide: lightweight governance with SemVer change classes (MAJOR/MINOR/PATCH), release cadence and gate checklist, Stable/Deprecated/Proposed maturity, deprecation including legacy motion aliases through v1.x with removal no earlier than v2.0.0, proposal checklist and ownership, and the local exceptions register (`docs/local-exceptions.md` in consuming projects)
- `docs/browser-tests.md` — Browser tests guide: zero-dependency Chrome DevTools Protocol (CDP) harness coverage (15 interactions + 8 visual baselines = 23/23), run commands (`npm run test:browser`, `npm run test:browser:update`), harness behaviour, snapshot naming, known limitations, a portable recipe for generated sites, and do/don't rules. The harness itself (`scripts/browser-test.mjs` + `tests/browser/`) is root-only and is not synced to the starter; generated sites copy it in using the recipe
- `docs/` — principles, accessibility, changelog,
  definition of done (`docs/definition-of-done.md`)

Repo map:

- `src/pages/index.astro` — homepage (`/`)
- `src/pages/design.astro` — lab + component index (`/design`)
- `src/pages/sections.astro` — section recipes showcase (`/sections`;
  labelled Tidewater Books sample copy)
- `src/pages/templates/marketing.astro` — marketing landing page
  template (`/templates/marketing`; labelled fictional Harborline
  Bicycle Works sample copy — see `docs/templates/marketing-landing.md`)
- `src/pages/templates/content.astro` — content/docs page template
  (`/templates/content`; `.ds-prose` read mode; labelled fictional
  Fieldnote sample copy — see `docs/templates/content-guide.md`)
- `src/pages/templates/form.astro` — single-column form page template
  (`/templates/form`; labelled fictional Alder & Ash sample copy —
  see `docs/templates/form-guide.md`)
- `src/pages/templates/data-list.astro` — data-list/admin table page
  template (`/templates/data-list`; labelled fictional Alder & Ash
  project-requests sample copy — see
  `docs/templates/data-list-guide.md`)
- `src/pages/templates/404.astro` — 404/error recovery page template
  (`/templates/404`; labelled fictional Alder & Ash sample copy —
  see `docs/templates/404-guide.md`)
- `src/sections/` — the 10 section recipes built from existing
  components/tokens (see the copy-in set above)
- `src/components/ui/Checkbox.astro`,
  `src/components/ui/RadioGroup.astro`, and
  `src/components/ui/Switch.astro` — quiet native form controls
  (44px rows, help/error linking; see `docs/forms.md`)
- `docs/forms.md` — forms guide synced into the starter
- `src/components/ui/Spinner.astro`, `Skeleton.astro`, and
  `Progress.astro` — quiet loading indicators: Button loading for
  in-flight actions, Spinner, Skeleton, and Progress for content
  waits (see `docs/loading.md`)
- `docs/loading.md` — loading states guide synced into the starter
- `src/components/ui/Alert.astro` — persistent inline Alert (four
  semantic tones, status chip, actions slot, opt-in dismissible
  44px button; see `docs/alerts.md`)
- `docs/alerts.md` — alerts guide synced into the starter
- `src/components/ui/ThemeToggle.astro` — optional three-state theme
  control (System/Light/Dark quiet hairline segmented group,
  `role="group"` + `aria-pressed`; see `docs/theming.md`)
- `docs/theming.md` — theming guide synced into the starter (Base
  pre-paint script/meta color-scheme/CSS mapping, no flash,
  ThemeToggle persistence, pages/images dark setup)
- `src/components/ui/Icon.astro` — curated 60-name Phosphor Regular set (`Icon` / `Icons`; see `docs/icons.md`)
- `docs/icons.md` — icon catalog synced into the starter (60 names, six groups)
- `docs/navigation.md` — Mobile navigation guide synced into the starter (responsive Header disclosure below 56rem: Menu/Close toggle, in-flow panel, no-JS fallback)
- `docs/table.md` — Tables guide synced into the starter (Tables: labelled focusable scroll region, Column align/tabular, selectable selection + row actions, `ds:table-select`/`ds:table-action`)
- `docs/imagery.md` — Imagery guide synced into the starter (evidence over decoration, quiet hairline frames, ratios 16:9/2:1/3:2/4:3/1:1, alt/captions, performance/dark mode)
- `docs/data-viz.md` — Data visualization guide synced into the starter (`data-1` to `data-seq-4` roles at 3:1, max 3 series + Other, direct labels, accessible data table)
- `docs/content-primitives.md` — Content primitives guide synced into the starter (Avatar quiet hairline circle/square initials/photo/fallback; Divider hairline hr/vertical decorative; `.ds-link` underlined; Figure/`.ds-media` quiet frame ratios/alt/caption/credit/lazy/async)
- `docs/governance.md` — Governance guide synced into the starter (SemVer change classes, release cadence and gates, Stable/Deprecated/Proposed maturity, deprecation, proposals, local exceptions)
- `src/components/ui/Avatar.astro`, `Divider.astro`, and `Figure.astro` — quiet content primitives (see `docs/content-primitives.md`)
- `src/pages/` otherwise, `scripts/smoke.mjs`, and
  `scripts/sync-starter.mjs` — repo-only verification and packaging
- `scripts/audit.mjs` — portable source audit (also synced to the
  starter; `npm run audit` / `npm run audit:starter`)
- `docs/definition-of-done.md` — automated gate sequence, manual
  accessibility + visual checklists, AI audit loop (also synced)
- `docs/browser-tests.md` — browser tests guide synced into the starter (guide only; the `scripts/browser-test.mjs` harness and `tests/browser/` are root-only, not synced; portable recipe inside the guide)
- `scripts/browser-test.mjs` + `tests/browser/` — root-only browser test harness and tests (`npm run test:browser`, 23/23); never synced to the starter
- `catalog/components.meta.json` — curated catalog source (summaries,
  variants, states, events, tokens, accessibility, use-for,
  avoid-instead, examples); `scripts/build-catalog.mjs` joins it with
  the Props parsed from each component source to generate
  `components.json` and the `docs/components/` cards
- `starter/` — the self-contained new-project kit described above;
  it includes synced copies of `components.json` and
  `docs/components/` (the build script and meta source stay in this
  repo)
- `benchmarks/` — fresh-project benchmark suite (repo-only, not synced
  to the starter): `benchmarks/README.md`, `benchmarks/rubric.md`,
  `benchmarks/briefs/` (4 briefs), `scripts/benchmark.mjs`
  (`npm run benchmark -- prepare <brief-id> <dest-dir>` and
  `check <run-dir> --json`), and
  `benchmarks/results/2026-12-18-baseline.md` + `.json` (baseline:
  4 runs, all hard gates pass, 0 blockers/majors, 5 minor tweaks,
  4 DONE-1; gaps fed back)

## License

MIT License — see `LICENSE`. Third-party notices, including dependency
and font licenses, are in `THIRD_PARTY_NOTICES.md`. Icons are Phosphor
(MIT) via `phosphor-astro`; fonts are Bricolage Grotesque and Inter via
Fontsource variable packages (SIL Open Font License 1.1).

## Verification

```sh
npm run tokens:build
npm run smoke
npm run catalog:check
npm run audit
npm run audit:starter
node scripts/contrast.mjs
npm run build
npm run starter:check
npm run doctor
```

Read `AGENT_PLAYBOOK.md` before building UI with this system, and
`DESIGN.md` for the full contract.
