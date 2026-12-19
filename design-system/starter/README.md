# Trio + Punch — starter kit

A minimal, self-contained starter for the Trio + Punch design system:
cream paper, plum ink, one coral accent, fixed periwinkle and mint
supports, Bricolage Grotesque + Inter, punch by default with a quiet
opt-in, and native-first accessible components. Copy this folder into a
new project and start building; nothing here reaches back to the
design-system repo at runtime.

## Quick start

```sh
npm install
npm run dev
```

Then open the eight starter routes:

- `/` — overview: PageHeader, layout primitives, Button/Card/Badge.
- `/guide` — how the starter fits together, with a table and accordion.
- `/contact` — a plain labelled form (Input, Select, Textarea, Button).
- `/templates/marketing` — the sample marketing landing template
  (fictional Harborline Bicycle Works): copy
  `src/pages/templates/marketing.astro` to your target route,
  replace the copy, prices, quote, FAQ answers, links, and form
  action, and remove the visible sample notice once real content is
  in place. Keep the form labels and accessibility contract; see
  `docs/templates/marketing-landing.md`.
- `/templates/content` — the sample content/docs template
  (fictional Fieldnote): copy `src/pages/templates/content.astro` to
  your target route, replace copy/examples/links/metadata, keep the
  `.ds-prose` reading contract, and remove the visible sample notice
  once real content is in place; see `docs/templates/content-guide.md`.
- `/templates/form` — single-column contact form sample (Alder & Ash):
  copy `src/pages/templates/form.astro` to your target route, replace
  copy fields/options/endpoint, and remove the visible sample notice
  once real content is in place; see `docs/templates/form-guide.md`.
- `/templates/data-list` — data-list/admin table sample (Alder & Ash
  project requests): copy `src/pages/templates/data-list.astro` to
  your target route, replace sample data/filters/links/state
  handling, and remove the visible sample notice once real content is
  in place; see `docs/templates/data-list-guide.md`.
- `/templates/404` — 404/error recovery sample (Alder & Ash): copy
  `src/pages/templates/404.astro` to your target route (or to
  `src/pages/404.astro` for a site 404 and adjust imports), replace
  copy/links/metadata, and remove the visible sample notice once real
  content is in place; see `docs/templates/404-guide.md`.

Form actions and links in the starter are placeholders for your project:
the contact form posts to the current page (`action="#"`) until you
point it at your endpoint.

## Structure

- `tokens/tokens.json` — the single source of truth for every token
  (DTCG). Edit values here and nowhere else.
- `npm run tokens:build` — regenerates `dist/tokens.css` from the token
  source via Style Dictionary + the assemble step. Never hand-edit the
  generated sheet; `dist/` is committed because the sheet ships copied.
- `npm run contrast` — verifies every colour pair still passes AA in
  light and dark, resting and hover (80 checks: 48 text pairs at 4.5:1 +
  32 chart pairs at 3:1, including the `data-1` to `data-seq-4` roles).
  Run it after any token change.
- `npm run build` — production build (`astro build`, output in `build/`).
- `npm run audit` — portable source audit (`scripts/audit.mjs`) checks
  colours, arbitrary values, bare motion durations, type, raw controls,
  image alt text, imports, page shell/landmarks/headings, and
  reduced-motion guards; zero errors required (warnings resolved or
  explained).
- `docs/definition-of-done.md` — automated gate sequence, manual
  accessibility + visual checklists, and the AI audit loop; run
  `npm run audit` before shipping.
- `src/styles/theme.css` — the single global theme entry, imported once
  per layout by `src/layouts/Base.astro`: token mappings, type roles,
  layout primitives, the `.ds-prose` prose styles, the quiet block,
  reduced-motion safety net.
- `src/components/ui/` and `src/components/patterns/` — the shipped
  primitives and patterns, including the Checkbox, RadioGroup, and
  Switch form controls, the Spinner, Skeleton, and Progress loading
  indicators, Alert for persistent inline status, Avatar, Divider, and Figure content primitives, ThemeToggle for an
  optional three-state System/Light/Dark theme control, and Button loading for in-flight actions. Read the props at the top of a component file
  before using it; compose, do not rebuild.
- `src/sections/` — the 10 shipped section recipes (`HeroSplit`,
  `HeroStatement`, `FeatureRows`, `QuoteSection`, `StatsStrip`,
  `PricingPlans`, `FaqSection`, `FormCta`, `CtaBand`,
  `FooterColumns`), built from the components and tokens above. The
  three starter-unique pages do not use the recipes yet; the synced
  `/templates/marketing` page does — import a recipe where a page
  needs it (for example `../sections/HeroSplit.astro` from
  `src/pages/`).
- `src/layouts/Base.astro` — page shell: skip link first, theme import,
  `meta[name="color-scheme"]`, and a blocking inline pre-paint script
  resolving the stored/system theme before first paint (no flash;
  theming — see `docs/theming.md`). Base ships metadata defaults
  (title/description/`lang`, theme-color light/dark, OG/Twitter) and
  `public/` holds the local brand assets (favicon set, manifest icons,
  `og-card.png`).
- `public/` — local brand assets: `favicon.svg`/`favicon.ico`, apple
  touch icon, manifest icons (192/512 + maskable), `site.webmanifest`,
  and the 1200×630 `og-card.svg`/`og-card.png` share card (see
  `docs/brand.md`).
- `src/pages/` — starter-unique pages; add new routes beside them.
- `src/pages/templates/marketing.astro` — synced marketing landing
  template (`/templates/marketing`); its agent card is
  `docs/templates/marketing-landing.md` (adaptation steps,
  section order, accessibility checklist).
- `src/pages/templates/content.astro` — synced content/docs template
  (`/templates/content`); its agent card is
  `docs/templates/content-guide.md` (`.ds-prose` contract,
  adaptation steps, accessibility checklist).
- `src/pages/templates/form.astro` — synced single-column form
  template (`/templates/form`, Alder & Ash sample); its agent card is
  `docs/templates/form-guide.md` (validation summary, inline errors,
  success status, adaptation steps, accessibility checklist).
- `src/pages/templates/data-list.astro` — synced data-list/admin
  table template (`/templates/data-list`, Alder & Ash project
  requests sample); its agent card is
  `docs/templates/data-list-guide.md` (filter toolbar, Table sorting
  and caption, Pagination, loading/empty/error state panels,
  adaptation steps, accessibility checklist).
- `src/pages/templates/404.astro` — synced 404/error recovery
  template (`/templates/404`, Alder & Ash sample; quiet `ErrorState`
  at `headingLevel` 1 provides the page's single h1); its agent card
  is `docs/templates/404-guide.md` (recovery links, adaptation steps,
  accessibility checklist).
- `docs/forms.md` — forms guide: control chooser, grouping/layout,
  validation + error summary pattern, and native
  semantics/accessibility for Checkbox, RadioGroup, and Switch.
- `docs/loading.md` — loading states guide: Button loading, Spinner,
  Skeleton, Progress; motion tokens, reduced-motion stops, and
  announcements.
- `docs/alerts.md` — alerts guide: Alert persistent inline status
  (tones, live roles, dismiss) — see also `src/components/ui/Alert.astro`.
- `docs/theming.md` — theming guide: Base pre-paint script + meta
  color-scheme + CSS mapping (no flash), ThemeToggle System/Light/Dark
  persistence (storage key `ds-theme`), and dark mode for pages and
  images (semantic tokens only, paired assets via `.dark` CSS).
- `docs/icons.md` — Icons guide: 60 curated Phosphor Regular names in six groups, semantic mapping table, size ladder, currentColor/weight, and accessibility (decorative aria-hidden default, label role=img, icon-only ariaLabel/triggerLabel + Tooltip + 44px).
- `docs/navigation.md` — mobile navigation guide: responsive Header disclosure below 56rem (quiet hairline Menu/Close toggle, aria-expanded/aria-controls, stacked 44px links, actions move into the panel on narrow, no-JS fallback, no focus trap/scroll lock/animations).
- `docs/table.md` — Tables guide: labelled focusable scroll region, Column align/tabular, sorting announcements, selection (selectable native checkboxes, indeterminate select-all, `ds:table-select`), row actions (quiet Menu per row, `ds:table-action`), state composition with Skeleton/EmptyState/ErrorState, no card reflow/no sticky default.
- `docs/brand.md` — Brand guide: punch dot mark, favicon set, manifest icons, `og-card` 1200×630 share card, and Base metadata defaults (description/canonical/image/OG/theme-color); configure `site` or pass absolute URLs.
- `docs/imagery.md` — Imagery guide: evidence over decoration, real photos/screenshots/flat diagrams only, quiet hairline frames, ratios 16:9/2:1/3:2/4:3/1:1, alt text by purpose, captions/credit, performance and dark mode.
- `docs/data-viz.md` — Data visualization guide: chart chooser and rules, `data-1` to `data-seq-4` roles at 3:1 (80 contrast checks), max 3 series + Other, direct labels, accessible data table alternative.
- `docs/content-primitives.md` — Content primitives guide: Avatar (quiet hairline circle/square, initials accent-soft/accent-strong aria-hidden, photo cover + is-fallback, decorative vs role="img" aria-label), Divider (1px hairline hr/vertical separator aria-orientation="vertical", decorative aria-hidden), `.ds-link` (always underlined accent-strong, 2px hover/focus ring), Figure/`.ds-media` (quiet hairline radius-card frame no shadow, ratios 16x9/2x1/3x2/4x3/1x1, fit cover/contain, required alt/width/height, caption + Photo: credit in figcaption, loading="lazy" decoding="async" defaults). Homepage facts: 27 primitives, 80 contrast checks pass AA; catalog 44 components / 45 files.
- `docs/content-voice.md` — Content voice: the comprehensive voice and copy playbook (voice plain, direct, unhurried, quietly warm; mechanics for sentence case, punctuation, numbers, and dates; message formulas; component and page-template copy; AI-tell blocklist; copy bank; QA checklist). This starter stays 138 files in total (50 single files).
- `docs/governance.md` — Governance guide: SemVer change classes, release cadence and gate checklist, Stable/Deprecated/Proposed maturity, deprecation including legacy motion aliases, change proposals and ownership, and the local exceptions register for consuming projects.
- `docs/browser-tests.md` — Browser tests guide: zero-dependency Chrome/CDP harness (root-repo-only `scripts/browser-test.mjs` + `tests/browser/`; 23/23 = 15 interactions + 8 visual baselines, Node 22+ and Chrome/Chromium, `CHROME_PATH` override), coverage, snapshots, known limitations, and the portable recipe for generated sites. The starter ships this guide only; generated sites copy the harness in themselves.
- `docs/` (`principles.md`, `accessibility.md`,
  `changelog.md`, `definition-of-done.md`) — why the system looks and
  behaves this way, plus the done criteria.
- `scripts/audit.mjs` — the portable audit script behind
  `npm run audit` (zero dependencies, Node builtins only).
- `components.json` — machine-readable component catalog (all 44
  components / 45 catalog files — UI primitives, patterns, and section recipes — with
  props, slots, variants, states, events, tokens, accessibility,
  use-for, avoid-instead, and examples), copied from
  the design-system repo by its sync script.
- `docs/components/` — generated per-component agent cards, one per
  component covering UI, patterns, and section recipes (for example
  `docs/components/button.md`), also copied
  from the system. The catalog source (`catalog/components.meta.json`)
  and its build script stay in the system repo; rebuild there with
  `npm run catalog:build` / `npm run catalog:check` and re-sync.
- `AGENT_PLAYBOOK.md` — the agent operating guide: workflow, component
  chooser, hard rules, forbidden tells, done checklist.
- `DESIGN.md` — the human contract for tokens, components, and voice.
- `VERSION` — the design-system version these copies were synced from.

## Updating the starter

Most files here are copies of canonical files in the design-system
repo, synced by `scripts/sync-starter.mjs` (also in the repo root) —
138 synced files in total (50 single-file copies — 27 UI components, 7 patterns, 10 sections,
and 44 catalog cards included — plus every file under
the component, pattern, and section directories and the generated
catalog cards).
When developing in that repo: edit the canonical sources there, run
the sync, and never hand-edit the synced copies inside `starter/`. The
starter-unique files (`package.json`, `.gitignore`, this README, and
`src/pages/*`) are edited here directly.

Once you have copied the starter into your own project, it is yours:
edit its `tokens/tokens.json`, rebuild with `npm run tokens:build`,
verify with `npm run contrast`, and change pages and components in
place. There is no runtime dependency on the design-system repo.

## Read next

1. `AGENT_PLAYBOOK.md` — before styling anything.
2. `DESIGN.md` — the contract behind the playbook.
3. `docs/principles.md`, `docs/accessibility.md`, and
   `docs/content-voice.md` — rationale, contrast/focus/motion rules,
   and copy voice.
4. `docs/definition-of-done.md` — automated gates (`npm run audit`,
   build, contrast), manual accessibility + visual checklists, and
   the AI audit loop; use it before calling work done.
