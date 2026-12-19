# Changelog

## Unreleased

- **Font token fix.** `tokens/tokens.json` now uses the Fontsource variable family names `Bricolage Grotesque Variable` and `Inter Variable` so headings and body render in the bundled fonts instead of system fallbacks. Added browser assertions in `skip link/focus order`, tightened the smoke font check, rebuilt `dist/tokens.css`, synced the starter, and regenerated the 8 visual baselines.
- **CI + Pages follow-ups.** CI builds before running smoke (smoke inspects `build/design/index.html`); `deploy.yml` no longer attempts to create the Pages site with a workflow token, and README documents enabling Pages once in Settings → Pages → Source: GitHub Actions.

## v1.3.0 — 2026-12-18

First public release. `v1.1` and `v1.2` were internal pre-public
iterations; version stamps are now `1.3.0`. This release publishes the
accumulated components, tokens, docs, templates, governance, and
browser-test work.

GitHub Pages deployment: `.github/workflows/deploy.yml` builds with
`DS_SITE=https://octini.github.io` / `DS_BASE=/trio-and-punch` and deploys
`build/` to `https://octini.github.io/trio-and-punch/`; `astro.config.mjs`
gains the deploy-base rewrite hook (root-relative links/assets + manifest,
no effect when the env vars are unset). See README "GitHub Pages deployment".

Browser tests (included in v1.3.0):

- **Browser harness.** Zero-dependency Chrome/CDP harness at `scripts/browser-test.mjs` driving system Chrome/Chromium over the Chrome DevTools Protocol (`CDP`) via the global WebSocket (Node 22+; `CHROME_PATH` override). No Playwright or Puppeteer dependency and no browser download. Scripts: `npm run test:browser` and `npm run test:browser:update`. Tests live in `tests/browser/interactions.test.mjs` (15 interactions) and `tests/browser/visual.test.mjs` (8 visual baselines in `tests/browser/snapshots/`, named `<name>-<platform>-chrome<major>.png`; current `darwin-chrome159` set), each test in an isolated `Target.createBrowserContext` context. Visual captures emulate `prefers-reduced-motion: reduce` and byte-compare PNGs.
- **Guide + docs wiring.** New `docs/browser-tests.md` (coverage table for the 15 interactions and 8 visual baselines, run commands, harness behaviour, snapshot rules, known limitations including the headless CDP native-dialog Tab-wrap behaviour in Chrome 159, and a portable recipe for generated sites) is synced to the starter. README, `AGENT_PLAYBOOK.md`, `starter/README.md`, DESIGN.md, `docs/definition-of-done.md`, and `docs/governance.md` updated with the 23/23 result and new counts; the harness and `tests/browser/` stay root-only and are not synced.
- **Catalog + starter.** Catalog stays 44 components / 45 files; starter sync 137 -> 138 files (49 -> 50 single incl. `docs/browser-tests.md`, 27 UI, 7 patterns, 10 sections, 44 cards).
- **Gates:** browser tests 23/23 PASS twice (15 interactions + 8 visual baselines; Node v26.0.0 / Chrome 159.0.8154.113; known dialog CDP wrap limitation), smoke 186 -> 190 (+4 checks: browser harness contract / browser interaction coverage / browser visual snapshots / browser docs and starter sync), catalog in sync (44 components, 45 files), starter sync 138 files (50 single, 27 UI, 7 patterns, 10 sections, 44 cards), contrast 80/80 unchanged, root audit PASS (53 files, 0/0), starter audit PASS (54 files, 0/0), root build 8 pages, starter build 8 pages, `impeccable doctor` clean; shipped in v1.3.0.

Governance and lifecycle (included in v1.3.0):

- **Governance guide.** New `docs/governance.md` (236 lines): SemVer change classes (`MAJOR`/`MINOR`/`PATCH` with version stamps `VERSION`/`package.json`/`DESIGN.md`/`docs/changelog.md` dated heading/`components.json` `systemVersion`, and `Unreleased` discipline), release cadence with the full gate checklist (release when useful, no empty bumps), Stable/Deprecated/Proposed maturity (Stable default, Proposed in beads only, no experimental/beta tiers), deprecation policy including the legacy motion aliases `--motion-duration` → `var(--motion-duration-base)` and `--motion-ease` → `var(--motion-ease-out)` deprecated through `v1.x` with removal no earlier than `v2.0.0`, the bead change-proposal checklist with clickable mockups for visual decisions, ownership and decision records, and the local exceptions register template (`docs/local-exceptions.md` fields with owner, expiry, review, and migration plan; WCAG AA and audit non-waivable). No code, tokens, or components changed.
- **Docs wiring.** README, `AGENT_PLAYBOOK.md` (read-first addition, Governance and lifecycle hard rule), `starter/README.md`, and DESIGN.md (new `## Governance and lifecycle` section, updated current-state counts, tooling list, recorded verification) point at the guide. `docs/accessibility.md` unchanged.
- **Catalog + starter.** Catalog stays 44 components / 45 files; starter sync 136 -> 137 files (48 -> 49 single incl. `docs/governance.md`, 27 UI, 7 patterns, 10 sections, 44 cards).
- **Gates:** smoke 182 -> 186 (+4 checks: governance versioning and semver / governance maturity and deprecation / governance proposal and exceptions / governance docs and starter sync), catalog in sync (44 components, 45 files), starter sync 137 files (49 single, 27 UI, 7 patterns, 10 sections, 44 cards), contrast 80/80 unchanged, root audit PASS (53 files, 0/0), starter audit PASS (54 files, 0/0), `--json` ok, root build 8 pages, starter build 8 pages, homepage 27 primitives unchanged, `impeccable doctor` clean; shipped in v1.3.0.

Content primitives (included in v1.3.0):

- **Components.** New `src/components/ui/Avatar.astro` (quiet hairline circle/square identity, sm/md/lg/xl 24/32/40/48px, initials on accent-soft/accent-strong `aria-hidden`, photo `object-fit: cover` with `is-fallback` initials on error, standalone `role="img"` + `aria-label` vs `decorative` `aria-hidden`), `Divider.astro` (1px `var(--border)` hairline, horizontal native `<hr>`, vertical `role="separator"` + `aria-orientation="vertical"`, decorative `aria-hidden`; no labels/margins), and `Figure.astro` (required `src`/`alt`/`width`/`height`, ratio 16x9/2x1/3x2/4x3/1x1, `fit` cover default/contain, caption + `Photo: {credit}` credit below, `loading="lazy"`/`decoding="async"` defaults, `srcset`/`sizes`).
- **CSS utilities.** `src/styles/theme.css` adds `.ds-link` (always underlined `accent-strong`, 2px hover/focus underline, 2px focus ring offset 2px, `visited` same color) and `.ds-figure`/`.ds-media` quiet frames (1px hairline `var(--border)`, `radius-card`, no shadow, ratio + contain classes, `.ds-figure__caption`). New guide `docs/content-primitives.md`; lab `#lab-content` (`data-lab="content-primitives"`) + component-index link; `docs/accessibility.md` gains `## Content primitives`. No new tokens, hues, or assets.
- **Catalog + starter.** Catalog 41 -> 44 components / 42 -> 45 files (cards `avatar`/`divider`/`figure`); starter sync 129 -> 136 files (47 -> 48 single incl. `docs/content-primitives.md`, 24 -> 27 UI, 7 patterns, 10 sections, 44 cards).
- **Docs wiring.** README, `AGENT_PLAYBOOK.md` (read-first addition, Identity + Content media/separators chooser rows, Content primitives hard rule), `starter/README.md`, and DESIGN.md (new `## Content primitives` section, updated current-state counts, tooling list, recorded verification) point at the guide and components.
- **Gates:** smoke 178 -> 182 (+4 checks: avatar and divider contract / link and figure styles / content primitives lab and docs / content primitives catalog and starter sync), catalog in sync (44 components, 45 files), starter sync 136 files (48 single, 27 UI, 44 cards), contrast 80/80 unchanged, root audit PASS (53 files, 0/0), starter audit PASS (54 files, 0/0), `--json` ok, root build 8 pages, starter build 8 pages, built `/design` verified with the content-primitives markers (lab section + index link, `ds-avatar` role/aria-label, vertical `ds-divider` aria-orientation, `.ds-link`, `ds-media--16x9` + `ds-figure` + `Photo: Trio + Punch share art`, built CSS utilities), homepage 24 -> 27 primitives, `impeccable doctor` clean; shipped in v1.3.0.

Imagery + data visualization (included in v1.3.0):

- **Data tokens.** 4 new primitives (`primitive.data.deep-periwinkle` `#3f57b8`, `light-periwinkle` `#a9bbff`, `deep-mint` `#0e6a55`, `light-mint` `#7fe6cb`) and 8 semantic data roles — categorical `data-1` (`#7a0e35` / dark `#ffb3c6`), `data-2` (`#3f57b8` / `#a9bbff`), `data-3` (`#0e6a55` / `#7fe6cb`), `data-neutral` (`#6b5a78` / `#c4b3cc`), sequential `data-seq-1` (`#b81f4d` / `#f06085`) to `data-seq-4` (`#57233a` / `#ffdbe4`) low to high — in `tokens/tokens.json`; `dist/tokens.css` rebuilt; `src/styles/theme.css` maps `--color-data-*` (all 8) so `ds:bg-data-*` / `ds:fill-data-*` / `ds:stroke-data-*` compile.
- **Contrast.** `scripts/contrast.mjs` 48 -> 80 checks (+32 chart pairs: the 8 data roles on paper and paper-raised, light and dark, gated at 3:1; lowest 4.59:1 dark `data-seq-1` on paper-raised); homepage 48 -> 80 contrast checks in 3 places (24 primitives unchanged).
- **Guides.** New `docs/imagery.md` (228 lines: evidence over decoration, sourcing, five aspect ratios, quiet hairline framing, alt text/captions, performance, dark mode) and `docs/data-viz.md` (224 lines: chart chooser and rules, data roles + sequential scale, max 3 series + Other, direct labels, accessible data table alternative); `docs/accessibility.md` updated to 80/80 with a `### Data visualization` contrast subsection and an `## Imagery and data visualization` section.
- **Lab.** New `#lab-imagery` (`data-lab="imagery"`) and `#lab-data-viz` (`data-lab="data-viz"`) lab sections with component-index links; sample bar chart New 12 / Quoted 8 / Won 6 / Closed 4; no new components or image assets.
- **Catalog + starter.** Catalog stays 41 components / 42 files; starter sync 127 -> 129 files (45 -> 47 single incl. `docs/imagery.md` + `docs/data-viz.md`, 24 UI, 7 patterns, 10 sections, 41 cards).
- **Docs wiring.** README, `AGENT_PLAYBOOK.md` (read-first additions, Figures / charts chooser row, Imagery and data hard rule), `starter/README.md`, and DESIGN.md (new `## Imagery and data visualization` section, updated current-state counts, recorded verification) point at the guides and the `data-1` roles.
- **Gates:** smoke 174 -> 178 (+4 checks: imagery policy and ratios / data-viz tokens and contrast / chart accessibility and table alternative / imagery and data-viz docs and starter sync), catalog in sync (41 components, 42 files), starter sync 129 files (47 single), contrast 80/80, root audit PASS (50 files, 0/0), starter audit PASS (51 files, 0/0), `--json` ok, root build 8 pages, starter build 8 pages, homepage 24 primitives unchanged, `impeccable doctor` clean; shipped in v1.3.0.

Content voice expansion (included in v1.3.0):

- **Content voice guide.** `docs/content-voice.md` expanded from 18 lines to a 261-line comprehensive guide: voice (plain, direct, unhurried, quietly warm) and tone-by-context matrix, mechanics (sentence case, punctuation, numerals/dates/currency), message formulas (error, empty, loading, success, confirmations, warnings, 404), component and page-template copy from shipped strings, AI-tell blocklist, copy bank, and QA checklist. No code, tokens, or templates changed; no new files.
- **Docs wiring.** README, `AGENT_PLAYBOOK.md` (expanded read-first item and Voice and copy hard rule), `starter/README.md`, DESIGN.md (new `## Content voice` section, tooling list, and recorded verification), and `docs/accessibility.md` (new `## Content voice and accessibility` section) point at the guide and the copy bank.
- **Catalog + starter.** Catalog stays 41 components / 42 files; starter sync stays 127 files (45 single incl. the expanded `docs/content-voice.md`).
- **Gates:** smoke 170 -> 174 (+4 checks: content voice guide sections and mechanics / content voice formulas and canonical examples / content blocklist and copy bank / content voice starter sync and docs links), catalog in sync (41 components, 42 files), starter sync 127 files (45 single), contrast 48/48, root audit PASS (50 files, 0/0), starter audit PASS (51 files, 0/0), `--json` ok, root build 8 pages, starter build 8 pages, homepage 24 primitives unchanged, `impeccable doctor` clean; shipped in v1.3.0.

Brand assets + Base metadata (included in v1.3.0):

- **Brand assets.** 9 new local files in `public/`: `favicon.svg` (adaptive punch dot tile favicon — light tile `#fbf8f5` with `#30203a` keyline and `#ff708f` coral dot; dark tile `#241a2e` with paper keyline via `prefers-color-scheme: dark`), `favicon.ico` (32, legacy fallback), `apple-touch-icon.png` (180×180 solid paper), `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` (mark inside the maskable safe zone), `site.webmanifest`, `og-card.svg` (1200×630 editorial paper master), and `og-card.png` (1200×630 raster). No external references beyond the SVG xmlns; no new tokens, colors, or fonts.
- **Base metadata defaults.** `src/layouts/Base.astro` props now include `title` (default `Trio + Punch — Design system`), `description`, `lang` (`en`, rendered `<html lang={lang}>`), `canonical`, `image` (default `/og-card.png`), `imageAlt`, `siteName` (`Trio + Punch`), `type` (`website`), `themeColorLight`/`themeColorDark` (token-derived from `tokens/tokens.json`, no literal hex in Base), `imageWidth` 1200, `imageHeight` 630, and the legacy `dark` seed. An absolute-only `absoluteUrl` resolver uses `new URL(value, Astro.site)` when a site is configured and accepts only http/https; unresolvable relative values emit no canonical/image tags (never relative or localhost). Head order: charset, viewport, color-scheme, the unchanged pre-paint script, title, description, conditional canonical, theme-color light/dark, favicon/manifest icons, OG tags, and conditional image/Twitter tags (`og:image`, `twitter:card` `summary_large_image`, alt text) only when the image resolves.
- **Brand guide.** New `docs/brand.md`: mark geometry/palette, clear space and minimum sizes, the 9 asset paths/sizes/purposes, the 1200×630 share-card spec, Base props/defaults and absolute-URL policy, tag order, adaptation checklist, and accessibility/theming notes.
- **Catalog + starter.** Catalog stays 41 components / 42 files; starter sync 117 -> 127 files (35 -> 45 single incl. `docs/brand.md` + the 9 `public/` assets, 24 UI, 41 cards).
- **Lab + homepage.** New `id="lab-brand"` `data-lab="brand"` lab section showing the favicon/apple/manifest icons and the OG card, with a component-index entry; homepage 24 primitives unchanged.
- **Docs wiring.** README, `AGENT_PLAYBOOK.md`, `starter/README.md`, DESIGN.md (new `## Brand assets and Base metadata` section, updated current-state counts, recorded verification), and `docs/accessibility.md` (new `## Brand assets and metadata` section) point at the guide and the Base metadata defaults.
- **Gates:** smoke 166 -> 170 (+4 checks: brand assets complete and local / base metadata defaults and no-fouc / brand guide and lab showcase / brand assets and starter sync), catalog in sync (41 components, 42 files), starter sync 127 files (45 single), contrast 48/48, root audit PASS (50 files, 0/0), starter audit PASS (51 files, 0/0), `--json` ok, root build 8 pages, starter build 8 pages, built `/design` verified (`<html lang="en">`, default description, theme-color `#fbf8f5`/`#241a2e`, favicon/manifest links, OG tags, no `og:image`/`twitter:card` without site config, `data-lab="brand"`), all 9 assets copied to both builds, `impeccable doctor` clean; shipped in v1.3.0.

Table enhancements (included in v1.3.0):

- **Table enhancements.** `src/components/ui/Table.astro` now renders inside a labelled focusable scroll region (`role=region`, `tabindex=0`, `aria-labelledby` the caption id, fallback `aria-label`); `Column` gains `align: 'start' | 'end'` and `tabular`; sorting sets active-only `aria-sort` (`ascending`/`descending`, no initial sort attribute, no live region on the table) with a hidden polite sort status (`Sorted by ...`); optional `selectable` adds native row selection (`rowIdKey`/`selected`, `Select all rows` / `Select row <id>` labels, indeterminate select-all, 2.75rem targets, live count, selected pair `accent-strong` on `accent-soft`, bubbling `ds:table-select` `{ selectedIds, count }`); optional `rowActions` adds a trailing quiet Menu per row (proxied as bubbling `ds:table-action` `{ rowId, actionId, label }`); loading/empty/error states compose around the table (`Skeleton`/`EmptyState`/`ErrorState`), documented in the new guide, with no card reflow and no sticky header by default.
- **Tables guide.** New `docs/table.md`: scroll-region and mobile contract, Column options, sorting, selection, row actions, state composition, density and content notes, accessibility, do/don't, and verification.
- **Catalog + starter.** Catalog stays 41 components / 42 files (Table metadata and the `docs/components/table.md` card regenerated); starter sync 116 -> 117 files (34 -> 35 single incl. `docs/table.md`, 24 UI, 41 cards).
- **Lab + homepage.** The existing `data-lab="table"` lab section (`#lab-table`) gains the enhanced selectable/row-actions demo plus its index link; homepage 24 primitives unchanged.
- **Docs wiring.** README, `AGENT_PLAYBOOK.md`, `starter/README.md`, DESIGN.md (new `## Table enhancements` section, updated Table component row and current-state counts, recorded verification), and `docs/accessibility.md` (new `## Table enhancements` section) point at the guide.
- **Gates:** smoke 162 -> 166 (+4 checks: table scroll region and column props / table selection contract / table row actions and sort status / table docs, catalog and starter sync), catalog in sync (41 components, 42 files), starter sync 117 files, contrast 48/48, root audit PASS (50 files, 0/0), starter audit PASS (51 files, 0/0), `--json` ok, root build 8 pages, starter build 8 pages, built `/design` verified with the table markers, `impeccable doctor` clean; shipped in v1.3.0.

Mobile navigation (included in v1.3.0):

- **Responsive Header disclosure.** `src/components/patterns/Header.astro` collapses
  below 56rem into a non-modal in-flow mobile navigation disclosure: optional
  `navLabel` (default `Primary`); a quiet hairline Menu/Close toggle button
  (`min-height: 2.75rem`, 44px) with `aria-expanded`/`aria-controls`, visible
  Menu/Close labels, and decorative menu/close icons (`aria-hidden`); an in-flow
  `.ds-sitehead__panel` (`data-ds-nav-panel`) wrapping `<Nav>` plus the conditional
  actions slot (`Astro.slots.has('actions')`), so the actions form a row below the
  stacked links on narrow screens while the desktop inline row at or above 56rem
  is unchanged. No-JS fallback keeps the toggle hidden and links/actions visible.
  The panel closes on Escape (focus returns to the toggle), outside click,
  focusout leaving the header, link activation, and crossing the breakpoint —
  with no focus trap, no scroll lock, no backdrop, no `role="menu"` (site nav
  stays ordinary nav/list/anchors; the action Menu is separate), and no
  animations or transitions.
- **Navigation guide.** New `docs/navigation.md`: site navigation vs action
  Menu, the responsive disclosure contract, the no-JS fallback, keyboard and
  dismissal rules, and accessibility/layout notes.
- **Catalog + starter.** Catalog stays 41 components / 42 files (Header
  metadata and the `docs/components/header.md` card regenerated for the
  disclosure); starter sync 115 -> 116 files (33 -> 34 single incl.
  `docs/navigation.md`, 24 UI, 41 cards).
- **Lab + homepage.** New `data-lab="mobile-nav"` lab section
  (`#lab-mobile-nav`) with a component-index entry; homepage 24 primitives
  unchanged.
- **Docs wiring.** README, `AGENT_PLAYBOOK.md`, `starter/README.md`,
  DESIGN.md (new `## Mobile navigation` section, updated current-state
  counts, and recorded verification), and `docs/accessibility.md` (new
  `## Mobile navigation` section) point at the disclosure and the guide.
- **Gates:** smoke 158 -> 162 (+4 checks: mobile nav disclosure contract /
  mobile nav script and responsive css / navigation docs and lab / mobile
  nav catalog and starter sync), catalog in sync (41 components, 42 files),
  starter sync 116 files, contrast 48/48, root audit PASS (50 files, 0/0),
  starter audit PASS (51 files, 0/0), `--json` ok, root build 8 pages,
  starter build 8 pages, built `/design` verified with the mobile-nav
  markers, `impeccable doctor` clean; shipped in v1.3.0.

Icons (included in v1.3.0):

- **Icon set expansion.** `src/components/ui/Icon.astro` expanded
  17 -> 60 semantic names in six job groups (Navigation 12,
  Actions & controls 21, Content & media 6, Connection & account
  10, Status & feedback 7, Data & commerce 4; 43 new), via
  explicit static Phosphor imports and a fixed map. Props are
  unchanged (`name`, `size` default 20, `label`); colour is
  `currentColor` through semantic tokens in a single Regular
  weight, size ladder 14/16/18/20/24 (plus dense 12 in Badge/Table
  contexts), decorative `aria-hidden="true"` by default and
  `label` giving `role="img"` + `aria-label` retained. Phosphor
  2.1.0, MIT (`SPDX-License-Identifier: MIT`); no new tokens,
  colors, or fonts.
- **Icons guide.** New `docs/icons.md`: the semantic->Phosphor
  mapping table for all 60 names, the size ladder, colour/weight
  rules, the accessibility contract (decorative default, labelled
  standalone icons, icon-only controls naming the owning control
  with `ariaLabel`/`triggerLabel` + `Tooltip` + 44px targets,
  status icon + visible word, never colour or icon alone), and
  the icon-vs-text chooser.
- **Catalog + starter.** Catalog stays 41 components / 42 files
  (Icon metadata and the `docs/components/icon.md` card
  regenerated for the 60-name set); starter sync 114 -> 115
  files (32 -> 33 single incl. `docs/icons.md`, 24 UI, 41 cards).
- **Lab + homepage.** New `data-lab="icons"` lab section
  (`#lab-icons`) with the 60-tile gallery in six groups and an
  index entry; homepage 24 primitives unchanged.
- **Docs wiring.** README, `AGENT_PLAYBOOK.md`,
  `starter/README.md`, DESIGN.md (new `## Icons` section,
  updated current-state counts, recorded verification), and
  `docs/accessibility.md` (new `## Icons` section) point at the
  60-name set and the guide.
- **Gates:** smoke 154 -> 158 (+4 checks: icon set bounded and
  registered / icon accessibility contract / icon docs and lab
  gallery / icons catalog and starter sync), catalog in sync
  (41 components, 42 files), starter sync 115 files, contrast
  48/48, root audit PASS (50 files, 0/0), starter audit PASS
  (51 files, 0/0), `--json` ok, root build 8 pages, starter
  build 8 pages, built `/design` verified with the icons
  markers, `impeccable doctor` clean; shipped in v1.3.0.

Theming (included in v1.3.0):

- **ThemeToggle.** New `src/components/ui/ThemeToggle.astro`: an
  optional three-state theme control (System default / Light / Dark)
  rendered as a fixed quiet hairline segmented group in both voices
  (never a punch component) — root `role="group"` with `aria-label`
  (`label` prop, default `Theme`), three native buttons carrying
  `data-theme-option` + `aria-pressed` (never `role="switch"` for three
  states), `min-height: 2.75rem` targets, and a 2px `accent-strong`
  focus ring. System follows `prefers-color-scheme` and listens for
  `matchMedia` change events while active; Light/Dark persist in
  `localStorage` key `ds-theme` (choosing System removes the key, all
  storage access try/catch guarded); a `storage` event syncs tabs, and
  each change emits a bubbling `ds:theme-change` CustomEvent
  (`{ mode, theme }`) while updating `html.dark`, `data-theme-mode`,
  and the meta color-scheme content. No transitions or animations.
- **No-FOUC Base shell.** `Base.astro` now renders
  `<meta name="color-scheme" content="light dark" />` followed
  immediately by a blocking inline (`is:inline`) pre-paint script that
  validates the stored `ds-theme` value, resolves System against
  `prefers-color-scheme`, sets `data-theme-mode`, toggles `.dark`, and
  updates the meta content — before the body/first paint, so returning
  dark-mode visits never flash. The legacy `dark` prop still seeds the
  server class but is unused by pages and overridden by the script.
- **Native color-scheme mapping.** `theme.css` adds
  `:root { color-scheme: light dark }` plus `:has()` rules keyed on the
  meta content (`dark`/`light`) in `@layer base`, so native controls
  and scrollbars follow the token theme; token flipping still happens
  only via `.dark`. No new tokens, colors, or fonts.
- **Theming guide.** New `docs/theming.md`: resolution model, the
  no-flash head script, the ThemeToggle contract, dark mode for pages
  and images (semantic tokens only, paired raster assets via `.dark`
  CSS, `picture` media caveat, identical alt text), accessibility, and
  verification steps.
- **Catalog + starter.** Catalog 40 → 41 components / 41 → 42 files
  (card `docs/components/theme-toggle.md`); starter sync 111 → 114
  files (31 → 32 single incl. `docs/theming.md`, 23 → 24 UI,
  40 → 41 cards).
- **Lab + homepage.** New `data-lab="theming"` lab section
  (`#lab-theming`) with the live toggle and an index entry
  (`ThemeToggle — ui/ThemeToggle.astro`); homepage facts now read
  24 primitives (7 patterns, 48 contrast checks pass AA).
- **Docs wiring.** README, `AGENT_PLAYBOOK.md`, `starter/README.md`,
  DESIGN.md (new `## Theming` section, updated current-state counts,
  and a recorded verification section), and
  `docs/accessibility.md` (new `## Theming` section) point at
  ThemeToggle and the guide.
- **Gates:** smoke 150 → 154 (+4 checks: theme toggle component
  contract / base no-fouc theming / theming lab and docs / theming
  catalog and starter sync), catalog in sync (41 components, 42 files),
  starter sync 114 files, contrast 48/48, root audit PASS (50 files,
  0/0), starter audit PASS (51 files, 0/0), `--json` ok, root build
  8 pages, starter build 8 pages, built `/design` verified with the
  theming markers, `impeccable doctor` clean; shipped in v1.3.0.

Alert component (included in v1.3.0):

- **Alert.** New `src/components/ui/Alert.astro`: a persistent inline
  alert/banner with four semantic tones (info/success/warning/error),
  punch paper frame + tinted status chip (icon + visible words, never
  color-only), optional body, `actions` slot (one primary max), and an
  opt-in dismissible 44px icon button (`aria-label` `Dismiss alert`)
  whose inline script hides the alert, dispatches a bubbling
  `ds:alert-dismiss` CustomEvent, and moves focus to the next focusable
  element or the `main` fallback. `role` is opt-in only (`status` for
  dynamic info/success, `alert` for dynamic error/urgent warning;
  static alerts omit `role`), with no auto-dismiss, timers,
  transitions, or animations. Theme quiet override
  `[data-voice="quiet"] .ds-alert` (hairline, `radius-card`, no shadow)
  added to the quiet block, whose comment now names Alert.
- **Alerts guide.** New `docs/alerts.md`: choose Alert vs Toast vs
  ErrorState vs form error summary, tones, live semantics, dismiss,
  and layout/accessibility notes.
- **Catalog + starter.** Catalog 39 → 40 components / 40 → 41 files
  (card `docs/components/alert.md`); starter sync 108 → 111 files
  (30 → 31 single incl. `docs/alerts.md`, 22 → 23 UI, 39 → 40 cards).
- **Lab + homepage.** New `data-lab="alert"` lab section (four tones,
  actions, dismissible, quiet wrapper) with index entry and a quiet
  Alert demo in the quiet-voice lab; homepage facts now read
  23 primitives (7 patterns, 48 contrast checks pass AA).
- **Docs wiring.** README, `AGENT_PLAYBOOK.md`, `starter/README.md`,
  DESIGN.md (new `## Alerts` section, updated current-state counts,
  and a recorded verification section), and
  `docs/accessibility.md` (new `## Alerts` section) point at Alert
  and the guide.
- **Gates:** smoke 146 → 150 (+4 checks: alert component contract /
  alert tones and dismissal / alert lab and docs / alert catalog and
  starter sync), catalog in sync (40 components, 41 files), starter
  sync 111 files, contrast 48/48, root audit PASS (49 files, 0/0),
  starter audit PASS (50 files, 0/0), `--json` ok, root build
  8 pages, starter build 8 pages, built `/design` verified with the
  alert markers, `impeccable doctor` clean; shipped in v1.3.0.

Loading states (included in v1.3.0):

- **Button loading + Spinner / Skeleton / Progress.** `Button` gains a
  `loading` prop that preserves the visible label and accessible name,
  replaces the leading icon with a `currentColor` spinner, sets
  `aria-busy="true"`, and applies the effective disabled state
  (`disabled || loading`; an `href` link coerces to a disabled button).
  New quiet UI primitives: `Spinner` (sm/md/lg ring, decorative or
  `role="status"` with a label), `Skeleton` (static text/block/circle
  placeholders, no shimmer ever), and `Progress` (labelled
  `role="progressbar"`, determinate 0–100 or indeterminate, no live
  region). Spin/slide durations derive from
  `calc(var(--motion-duration-slow) * 4)` / `* 8` and stop under
  `prefers-reduced-motion`.
- **Loading guide.** New `docs/loading.md`: indicator chooser, motion
  and reduced-motion stops, announcements, and composition.
- **Catalog + starter.** Catalog 36 → 39 components / 37 → 40 files
  (cards `docs/components/spinner.md`, `skeleton.md`, `progress.md`;
  button card updated); starter sync 101 → 108 files (29 → 30 single,
  19 → 22 UI, includes `docs/loading.md`).
- **Lab + homepage.** New `data-lab="loading"` lab section (index entry
  Loading states) with Button loading, Spinner, Skeleton, and Progress
  demos; homepage facts line now reads 22 primitives (7 patterns,
  48 contrast checks pass AA).
- **Docs wiring.** README, `AGENT_PLAYBOOK.md`, `starter/README.md`,
  DESIGN.md (new `## Loading states` section + updated current-state
  counts), and `docs/accessibility.md` (new `## Loading states`
  section) point at the indicators and guide.
- **Gates:** smoke 142 → 146 (+4 checks: loading components contract /
  button loading state / loading lab and docs / loading catalog and
  starter sync), catalog in sync (39 components, 40 files), starter
  sync 108 files, contrast 48/48, root audit PASS (48 files, 0/0),
  starter audit PASS (49 files, 0/0), `--json` ok, root build
  8 pages, starter build 8 pages, built `/design` verified with the
  loading markers, `impeccable doctor` clean; shipped in v1.3.0.

Form controls (included in v1.3.0):

- **Checkbox / RadioGroup / Switch.** New quiet native UI controls in
  `src/components/ui/Checkbox.astro`, `RadioGroup.astro`, and
  `Switch.astro`: Checkbox is a native checkbox (native
  `input.indeterminate` mixed state via a small initializer script)
  for multi-select/consent; RadioGroup is native radios in a
  `fieldset`/`legend` for one-of-few choices with optional per-option
  descriptions; Switch is a native checkbox with `role="switch"`
  (label left, toggle right) for immediate settings only. All three
  use full-row 44px label targets, help/error linking via
  `aria-invalid`/`aria-describedby` (error replaces help,
  `status-error-strong` text/borders), no transitions or animations,
  and no JavaScript except the Checkbox indeterminate initializer.
- **Forms guide.** New `docs/forms.md`: control chooser,
  grouping/layout, validation + error summary pattern (reused from
  the form template/AuthForm), and native semantics/accessibility.
- **Catalog + starter.** Catalog 33 → 36 components / 34 → 37 files
  (cards `docs/components/checkbox.md`, `radio-group.md`,
  `switch.md`); starter sync 94 → 101 files (28 → 29 single,
  16 → 19 UI, 33 → 36 cards, includes `docs/forms.md`).
- **Lab.** New `data-lab="form-controls"` section (index entry
  `Checkbox / RadioGroup / Switch`) with help, error, disabled,
  indeterminate, described, and switch demos.
- **Docs wiring.** README, `AGENT_PLAYBOOK.md`, `starter/README.md`,
  DESIGN.md (new `## Form controls` section + updated current-state
  counts), and `docs/accessibility.md` (new `## Form controls`
  section) point at the controls and guide.
- **Gates:** smoke 138 → 142 (+4 checks: form controls components
  contract / form controls states and accessibility / form controls
  lab and docs / form controls catalog and starter sync), catalog in
  sync (36 components, 37 files), starter sync 101 files, contrast
  48/48, root audit PASS (45 files, 0/0), starter audit PASS
  (46 files, 0/0), `--json` ok, root build 8 pages, starter build
  8 pages, built `/design` verified with the form-controls markers,
  `impeccable doctor` clean; shipped in v1.3.0.

404 / error page template (included in v1.3.0):

- **ErrorState headingLevel.** `headingLevel` widened to 1|2|3|4
  (default still 2) in `src/components/patterns/ErrorState.astro` —
  source, cast, comment, catalog meta, and the generated
  `docs/components/error-state.md` card updated; the catalog stays
  33 components / 34 files. Level 1 is for a standalone error/404
  page carrying the single h1; levels 2–4 are for panels nested
  below an existing h1. `live` stays opt-in (inner message only) and
  static error pages leave it off.
- **404 page template.** New copyable route `/templates/404`
  (`src/pages/templates/404.astro`, synced to the starter — sync now
  94 files, 28 single) with agent card `docs/templates/404-guide.md`:
  fictional Alder & Ash Woodworking sample, visibly labelled with a
  `data-template-note` notice; centered quiet `ErrorState` at
  `headingLevel={1}` as the single h1, primary home path + secondary
  quote task + quiet recovery links, small `Error 404` caption, and
  no custom JS. Copy to `src/pages/404.astro` (adjusting imports)
  for a site 404; replace copy, links, and metadata and remove the
  notice before publishing.
- **Audit.** The `page-h1` rule now recognizes `ErrorState` at
  `headingLevel` 1 as an h1 source (`scripts/audit.mjs`), and the
  `docs/definition-of-done.md` `page-h1` row says the same.
- **Docs wiring.** README, `AGENT_PLAYBOOK.md`, `starter/README.md`,
  DESIGN.md (new `## 404 / error page template` section + updated
  current-state counts), and `docs/accessibility.md` (new
  `## 404 / error page template` section) point at the route/card.
- **Gates:** smoke 135 → 138 (+3 checks: 404 template composed /
  404 recovery links and responsive styles / 404 docs and starter
  sync), starter sync 94 files, catalog in sync (33 components,
  34 files), contrast 48/48, root audit PASS (42 files, 0/0),
  starter audit PASS (43 files, 0/0), `--json` ok, root build
  8 pages, starter build 8 pages, built `/templates/404` verified in
  both builds, `impeccable doctor` clean; shipped in v1.3.0.

Data-list page template (included in v1.3.0):

- **Data-list page template.** New copyable route `/templates/data-list`
  (`src/pages/templates/data-list.astro`, synced to the starter —
  sync now 92 files, 26 single) with agent card
  `docs/templates/data-list-guide.md`: fictional Alder & Ash
  Woodworking "Project requests" sample, visibly labelled with a
  `data-template-note` notice; quiet filter toolbar (search form,
  Status select), sortable Table with caption and tabular numeric
  alignment, Pagination, quiet Tabs sample states (populated /
  loading / empty / error), PageHeader primary `New request` +
  overflow `Menu`, and no custom page JS. Table rows are plain
  strings with no per-row actions — that limitation is noted in the
  guide. Replace sample data, filters, links, endpoints, and state
  handling before publishing; render one real state instead of the
  sample preview Tabs and remove the notice once real.
- **Docs wiring.** README, `AGENT_PLAYBOOK.md`, `starter/README.md`,
  DESIGN.md (new `## Data-list page template` section + updated
  current-state counts), and `docs/accessibility.md` (new
  `## Data-list page template` section) point at the route/card.
- **Gates:** smoke 135/135 (+3 checks: data list template composed /
  data list result states and styles / data list docs and starter
  sync), starter sync 92 files, catalog in sync (33 components,
  34 files), contrast 48/48, root audit PASS (41 files, 0/0),
  starter audit PASS (42 files, 0/0), `--json` ok, root build
  7 pages, starter build 7 pages, built `/templates/data-list`
  verified in both builds, `impeccable doctor` clean; shipped in v1.3.0.

Form page template (included in v1.3.0):

- **Form page template.** New copyable route `/templates/form`
  (`src/pages/templates/form.astro`, synced to the starter — sync now
  90 files) with agent card `docs/templates/form-guide.md`: fictional
  Alder & Ash Woodworking sample, visibly labelled with a
  `data-template-note` notice; single quiet Card in the narrow
  container, two fieldsets (About you, Your project), field
  components only, a progressive inline validation script
  (submit-only native constraints, accessible error summary with
  linked inline errors and clear-on-edit, persistent success status),
  and the required-asterisk + visible required note, `(optional)`
  labels, and empty-value Select placeholder conventions. Replace
  copy, fields, options, and endpoint before publishing; remove the
  notice once real.
- **Docs wiring.** README, `AGENT_PLAYBOOK.md`, `starter/README.md`,
  DESIGN.md (new `## Form page template` section + updated
  current-state counts), and `docs/accessibility.md` (new
  `## Form page template` section) point at the route/card.
- **Gates:** smoke 132/132 (+3 checks: form template composed / form
  feedback script and styles / form template docs + starter sync),
  starter sync 90 files, catalog in sync (33 components, 34 files),
  contrast 48/48, root audit PASS (40 files, 0/0), starter audit PASS
  (41 files, 0/0), `--json` ok, root build 6 pages, starter build
  6 pages, built `/templates/form` verified in both builds,
  `impeccable doctor` clean; shipped in v1.3.0.

Prose + content template (included in v1.3.0):

- **Prose read mode.** New `.ds-prose` styles in `src/styles/theme.css`
  (`@layer components`): a fixed quiet editorial read mode in both
  voices — 65ch measure for text children, wide `pre`/`figure`/
  `.ds-tablewrap`/raw `table`, h2/h3 type roles (h4 display face +
  body-role vars), heading `scroll-margin-top: 5rem`, underlined
  `accent-strong` links with 2px focus rings, inline code at 0.9em
  on `paper-raised`, focusable horizontally scrolling `pre` regions,
  hairline blockquote/`hr`/table rules, muted `figcaption`, and the
  system monospace stack for code only. No new tokens, colours,
  fonts, motion, or smooth scrolling.
- **Content/docs page template.** New copyable route
  `/templates/content` (`src/pages/templates/content.astro`, synced
  to the starter — sync now 88 files) with agent card
  `docs/templates/content-guide.md`: fictional Fieldnote guide,
  visibly labelled with a `data-template-note` sample notice;
  `Header`/`Breadcrumbs`/`PageHeader` (single h1) + sample notice +
  contents rail (`aria-label="On this page"`) + `.ds-prose` article
  (heading ids, lists, inline code, focusable `pre`, blockquote,
  CSS figure with `figcaption`, `Table` component, `hr`) +
  `FooterColumns`. Replace copy, examples, links, and metadata
  before publishing; remove the notice once real.
- **Audit fix.** `hard-coded-color` no longer false-positives on
  fragment/anchor attribute values such as `href="#add-…"` (quoted
  `href`/`src`/`xlink:href` values starting with `#`, incl. braced
  forms, are masked before the colour scan; real hex/function
  colours still flag, line numbers preserved). Regression-tested in
  smoke via a synthetic `auditFiles` fixture.
- **Docs wiring.** README, `AGENT_PLAYBOOK.md`, `starter/README.md`,
  DESIGN.md (new `## Prose + content template` section + updated
  current-state counts), and `docs/accessibility.md` (new
  `## Prose + content template` section) point at the route/card.
- **Gates:** smoke 129/129 (+3 checks: content template composed /
  prose styles in theme / content template docs + starter sync),
  root audit PASS (39 files, 0/0), starter audit PASS (40 files,
  0/0), `--json` ok, starter sync 88 files, catalog in sync
  (33 components, 34 files), contrast 48/48, root build 5 pages,
  starter build 5 pages, built `/templates/content` verified,
  `impeccable doctor` clean; shipped in v1.3.0.

Fresh-project benchmark suite (included in v1.3.0):

- **Benchmark suite.** New repo-only suite — `benchmarks/README.md`
  (protocol), `benchmarks/rubric.md` (hard gates, rule adherence
  0–10, accessibility 0–10, visual 0–8, visual issues, tweak count,
  DONE/DONE-1/NEEDS WORK verdicts), 4 briefs in `benchmarks/briefs/`
  (each editing exactly one page file), and `scripts/benchmark.mjs`
  (`prepare` copies `starter/` fresh excluding `node_modules`,
  `.astro`, `build`, `dist-ssr` and writes `BENCHMARK_BRIEF.md`;
  `check <run-dir> --json` audits + diffs vs `starter/`), wired as the
  root `npm run benchmark` script. The suite is not copied into the
  starter; the starter sync stays 86 files.
- **Baseline results.** `benchmarks/results/2026-12-18-baseline.md`
  + `.json`: 4 runs (01 marketing 9/10/7, 02 content 9/10/7,
  03 form 9/9/7, 04 data table 8/9/6 for rule adherence /
  accessibility / visual), all hard gates pass, 0 blockers, 0 majors,
  5 minor tweaks, 4 DONE-1. Manual browser/keyboard visual passes
  were not run (source/HTML review only; contrast inherited 48/48
  from unchanged tokens) — recorded as unrun in the results.
- **Gap feedback.** Broken-anchor audit warning: new `broken-anchor`
  warning rule in `scripts/audit.mjs` (16 rules now: 14 errors +
  2 warnings, `quiet-wrapper` and `broken-anchor`) with the smoke
  fixture and the definition-of-done rule table updated — post-
  feedback run 04 flags its `#new-order` fragment link. Playbook:
  required `Select` fields prepend an empty-value placeholder option
  so `required` enforces a real choice, and a `Table` row-actions
  limitation note (rows have no per-row action/cell slots). Brief 04
  clarified (All orders/Archive wording aligned, static placeholder
  `New order` button with no dead `#` href). Benchmark README typo
  fixed. Follow-ups: `Select` placeholder-prop enhancement and
  `Table` row-action support (candidate beads).
- **Gates:** smoke 126/126 (+2 benchmark checks: benchmark suite
  complete / benchmark baseline results recorded), root audit PASS
  (38 files, 0/0), starter audit PASS (39 files, 0/0), `--json` ok,
  starter sync 86 files, catalog in sync (33 components, 34 files),
  contrast 48/48, root build 4 pages, starter build 4 pages,
  benchmark run builds 4/4/4/5 pages exit 0, `impeccable doctor`
  clean; shipped in v1.3.0.

Portable audit + definition of done (included in v1.3.0):

- **Portable audit script.** New `scripts/audit.mjs` — a
  zero-dependency Node ESM source audit (builtins only) scanning
  `src/` for 15 rules (14 errors: hard-coded colours, arbitrary
  values, bare motion durations, raw type, raw controls, missing
  image alt, unresolved imports, page Base/title/landmarks/main/h1,
  Base shell, missing reduced-motion guard; 1 warning: dense-card
  `quiet-wrapper`). Human/`--json`/`--strict` CLI plus exported
  `audit({ root })` / `auditFiles({ root, files })` APIs. Root
  scripts `npm run audit` / `npm run audit:starter`; starter script
  `npm run audit`. Zero errors required to ship.
- **Definition of done.** New `docs/definition-of-done.md` — the
  automated gate sequence (tokens/contrast, audit, build, repo
  smoke/catalog/starter/doctor, impeccable detect when available,
  rerun after fixes), manual accessibility and visual/content
  checklists, and the AI audit loop (run gates → fix → inspect
  rendered pages → compare against tells → record report; extend
  rule + smoke fixture on gaps; unrun checks named, never done).
- **Docs wiring.** README, `AGENT_PLAYBOOK.md`, `starter/README.md`,
  DESIGN.md (new Audit + definition of done section), and
  `docs/accessibility.md` point at the audit and checklist.
- **Gates:** root audit PASS (38 files, 0 errors / 0 warnings),
  starter audit PASS (39 files, 0/0), `--json` ok, starter sync
  86 files (20 single incl. audit script + checklist), catalog in
  sync (33 components, 34 files), smoke 124/124 (+3 audit checks:
  portable+wired / root+starter clean / synthetic fixture covering
  every rule), contrast 48/48, root build 4 pages, starter build
  4 pages, `impeccable doctor` clean; shipped in v1.3.0.

Marketing landing page template (included in v1.3.0):

- **Page template.** New copyable route `/templates/marketing`
  (`src/pages/templates/marketing.astro`, synced to the starter)
  built only from the shell, section recipes, components, and
  semantic tokens — no new tokens, components, colours, fonts,
  motion, custom JavaScript, or external assets. Sample content is
  the fictional Harborline Bicycle Works (Halifax neighbourhood
  repair shop), visibly labelled with a `data-template-note` sample
  notice; replace copy, prices, quote, FAQ answers, links, and the
  form action before publishing and remove the notice once real.
- **7-band lineup.** `Base` → `Header` → `HeroSplit` (single h1,
  quiet service-menu Card visual) → `FeatureRows` (3 rows) →
  `QuoteSection` (labelled sample testimonial) → `PricingPlans`
  (3 plans, Season care recommended) → `FaqSection` + `Accordion`
  (5 questions) → `FormCta` → `FooterColumns`. `StatsStrip`,
  `CtaBand`, and `HeroStatement` stay in the library for campaign
  pages; the template keeps one conversion point (the form).
- **Docs card.** `docs/templates/marketing-landing.md` (synced)
  records the section order, why-choices, numbered adaptation
  steps, and accessibility checklist. README, `AGENT_PLAYBOOK.md`,
  `starter/README.md`, and DESIGN.md (new Page templates section)
  point at the route/card.
- **Gates:** catalog unchanged (33 components, 34 files), starter
  sync 84 files (18 single incl. the template + its docs card),
  smoke 121/121 (+2 marketing checks), contrast 48/48 unchanged,
  root build exit 0 with 4 pages, starter build exit 0 with
  4 pages, `impeccable doctor` clean; shipped in v1.3.0.

Section recipes (included in v1.3.0):

- **Section recipe library.** 10 new components in `src/sections/` per
  approved Option A decisions — `HeroSplit`/`HeroStatement` hero pair,
  `FeatureRows`, `QuoteSection`, `StatsStrip`, `PricingPlans`,
  `FaqSection`, `FormCta`, `CtaBand`, `FooterColumns` — built only
  from existing UI/patterns/tokens (no new tokens, colors, fonts, or
  motion; static server-rendered recipes, reduced motion inherited).
  Each carries a `data-recipe` marker and composes existing
  primitives (Button, Card, Badge, Input, Textarea, Accordion).
- **Showcase route.** `/sections` (`src/pages/sections.astro`)
  composes all 10 recipes on one page with clearly labelled fictional
  Tidewater Books sample copy (replace facts, quotes, numbers,
  prices, and plans before publishing); one h1 (`headingLevel={1}` on
  the hero).
- **Catalog + starter.** The catalog extends to 33 components
  (16 UI + 7 patterns + 10 section recipes) with 33
  `docs/components/` cards; the starter sync now includes
  `src/sections/` (82 synced files).
- **Smoke coverage.** `scripts/smoke.mjs` gains three checks (section
  recipes contracts + token-only / sections showcase composed /
  section recipes catalog + docs/starter), extending 116 → 119 checks.
- **Gates:** `catalog:check` in sync (33 components, 34 files), smoke
  119/119, contrast 48/48 unchanged, root `astro build` exit 0 with
  3 pages (`/`, `/design`, `/sections`), starter build exit 0 with
  3 pages, `impeccable doctor` clean; shipped in v1.3.0, tokens
  untouched.

Starter kit + root README (included in v1.3.0):

- **Self-contained starter.** `starter/` is a copy-out new-project kit
  at system 1.3.0: its own `package.json` (`trio-punch-starter` 1.0.0,
  minimal deps, no impeccable), `.gitignore`, and `README.md`, plus
  copied tokens, theme, components, patterns, Base layout, playbook,
  DESIGN.md, VERSION, and docs. Three starter pages (`/` overview,
  `/guide` with Breadcrumbs/Table/Accordion, `/contact` with a plain
  labelled Input/Select/Textarea/Button form posting to `#`) each
  render through Base/Header/PageHeader/Footer with one h1 and
  semantic tokens only.
- **Sync script.** `scripts/sync-starter.mjs` (pure Node ESM, run via
  jiti) copies the 15 canonical single files plus every file in
  `src/components/ui/` (16) and `src/components/patterns/` (7) — 38
  files — byte-for-byte into `starter/`; `--check` verifies parity
  with no writes. Root scripts `npm run starter:sync` /
  `npm run starter:check` wrap it. Edit canonical sources, then sync;
  never hand-edit synced copies in `starter/`.
- **Root README.** `README.md` added: system identity, repo quick
  start (dev `/`, lab `/design`, tokens/build/smoke/contrast/doctor),
  the numbered five-minute new-project path from `starter/`, the
  update workflow, the copy-in set, and a repo map.
- **Playbook fix.** The Toast chooser row status union pipes in
  `AGENT_PLAYBOOK.md` are escaped (`\|`) so the table cell renders
  intact; nothing else changed.
- **Smoke coverage.** `scripts/smoke.mjs` gains four checks (starter
  canonical copies in sync / starter files + package scripts /
  starter pages obey shell + token rules / root README new-project
  path), extending 108 → 112 checks; DESIGN.md docs list, Overview,
  and Tooling updated, with a `Verification — starter kit (recorded
  2026-12-18)` section. Historical snapshots untouched.
- **Gates:** smoke 112/112, contrast 48/48 unchanged, root
  `astro build` exit 0 with 2 pages, starter build
  (`astro build --root starter`) exit 0 with 3 pages
  (`/`, `/guide`, `/contact` each with main target + one h1),
  `starter:check` in sync (38 files), `impeccable doctor` clean;
  shipped in v1.3.0, tokens untouched.

Component catalog (included in v1.3.0):

- **Machine-readable catalog.** `components.json` at the repo root is
  generated by `scripts/build-catalog.mjs` (pure Node ESM) from the
  curated `catalog/components.meta.json` (all 23 components: 16 UI
  primitives + 7 patterns, with summary, variants, states, events,
  semantic tokens, accessibility, use-for, avoid-instead with a
  replacement, slots, and a real example) joined with the Props
  parsed from each Astro source (brace-balanced; index signatures
  skipped). Commands: `npm run catalog:build` /
  `npm run catalog:check`.
- **Agent cards.** `docs/components/{slug}.md` — one compact card per
  component (23 cards) with import, props table, slots, variants,
  states, events (`ds:toast` detail for Toast, `ds:menu-select` for
  Menu), tokens, accessibility, use-for, avoid-instead, and example.
  Generated outputs are never hand-edited; update the meta or the
  component source, then rebuild.
- **Docs + starter sync.** README, `AGENT_PLAYBOOK.md` (Read first +
  chooser pointer), DESIGN.md (new Component catalog section, tooling
  count, recorded verification), and `starter/README.md` name the
  catalog; `scripts/sync-starter.mjs` now also copies
  `components.json` and `docs/components/` into the starter
  (62 synced files: 16 single + 16 UI + 7 patterns + 23 cards), so a
  copied-out starter keeps the catalog. The meta source and build
  script stay in the system repo.
- **Smoke coverage.** `scripts/smoke.mjs` gains four checks (catalog
  manifest structure + source coverage / catalog props match source /
  catalog generated cards complete / catalog linked in docs/starter),
  extending 112 → 116 checks; the starter parity manifest now
  includes `components.json` and the cards.
- **Gates:** `catalog:check` in sync (23 components, 24 files), smoke
  116/116, contrast 48/48 unchanged, root `astro build` exit 0 with
  2 pages, starter build (`astro build --root starter`) exit 0 with
  3 pages, `starter:check` in sync (62 files), `impeccable doctor`
  clean; shipped in v1.3.0, tokens and component sources untouched.

Agent playbook:

- **Agent operating guide.** `AGENT_PLAYBOOK.md` condensed to 115 lines
  (limit 240) with all required content preserved: read-first order,
  new-project workflow, component chooser (16 UI primitives + 7
  patterns + layout primitives `.ds-container` / `.ds-section` /
  `.ds-grid` / `.ds-stack`), contract keywords (`aria-describedby`,
  `danger-solid`, `ds:toast`, `ds:menu-select`, `AuthForm`), hard
  rules, forbidden AI tells, 4 example prompts, done checklist, and
  the missing-system procedure; no TODO/TBD, no upstream brand
  references.
- **Smoke coverage.** `scripts/smoke.mjs` gains two checks (agent
  playbook sections present / agent playbook component map complete),
  extending 106 → 108 checks; all prior checks still pass.
- **Docs.** DESIGN.md top docs list + overview now name
  `AGENT_PLAYBOOK.md` as the agent-facing operating guide; Tooling
  smoke count updated 106 → 108; a `Verification — agent playbook
  (recorded 2026-12-18)` section records the gates. Historical
  snapshots untouched.
- **Gates:** `smoke.mjs` 108/108, `contrast.mjs` 48/48 unchanged,
  `astro build` exit 0 with 2 pages, `impeccable doctor` clean (all
  via `.bin` equivalents); shipped in v1.3.0.
- **AGENTS.md pointer.** Unchanged in this change — it still requires
  a manual edit due to the protected floor.

Contrast matrix + docs fidelity (included in v1.3.0):

AuthForm rebuild (included in v1.3.0):

- **Unique ids + email prop.** `patterns/AuthForm.astro` generates a
  unique form id when `id` is omitted (random suffix) and derives
  unique summary/field/error ids from it; the new optional `email`
  prop repopulates the submitted email after a server-side failed
  submit (password never repopulated).
- **Error summary, single announcement channel.** The top-of-Card
  summary is a labelled group (`role=group`, `aria-labelledby`,
  `tabindex=-1`) headed “There is a problem” with a linked error list
  — no live-alert role; focus moves to the summary once on invalid
  submit (and on a visible server error), and summary links focus
  their fields.
- **Submit-only validation.** `novalidate` + native constraints
  (`checkValidity`/`willValidate`, incl. the `typeMismatch` format
  message); nothing validates before submit. Per-field inline errors
  link via `aria-invalid` + `aria-describedby` (merging existing
  tokens) + the error class, and clear on edit once valid;
  summary/inline wording is identical.
- **Labels + generic server failure.** “Email address”/“Password”
  with the required asterisk + “All fields are required.” note and
  autocomplete tokens; server failures pass one generic message via
  `error` — never reveal whether the email exists.
- **Lab + docs + smoke.** The lab auth note + component index entry
  are rewritten to the new contract; DESIGN.md row/Do's/Don'ts/
  Tooling updated; the `docs/accessibility.md` AuthForm bullet
  rewritten; `smoke.mjs` gains three checks (auth form unique ids +
  labels / auth form summary semantics / auth form inline errors +
  validation).
- **Gates:** `smoke.mjs` 106/106, `contrast.mjs` 48/48 unchanged,
  `astro build` exit 0 with 2 pages, `impeccable doctor` clean (all
  via `.bin` equivalents); shipped in v1.3.0.

- **Contrast matrix expanded 40 → 48 AA pairs.** `scripts/contrast.mjs`
  gains muted on paper-raised, accent-strong on paper-raised, paper on
  ink (inverse band/tooltip), and paper on status-error-strong
  (danger-solid hover), each in light + dark; all 48 pass AA.
- **Toast dark-mode fix.** Success/info chips now use `accent-ink` on
  `status-success-soft`/`status-info-soft` (was `var(--ink)` — light
  cream on light mint/periwinkle in dark mode, low contrast); a smoke
  check (`toast success/info chips use accent-ink`) guards the rule.
- **Docs reconciled.** `docs/accessibility.md` table updated to 48/48
  with the new pairs + Toast notes; homepage + current-state counts
  40 → 48; historical verification ratios in DESIGN.md labeled as
  snapshots with current equivalents (tokens.json description already
  current — untouched).
- **Gates:** `smoke.mjs` 100/100, `contrast.mjs` 48/48, `astro build`
  exit 0 with 2 pages, `impeccable doctor` clean (all via `.bin`
  equivalents); shipped in v1.3.0.

Tooltip trigger rebuild (included in v1.3.0):

- **Real interactive triggers only.** `ui/Tooltip.astro` rewritten: the
  wrapper is non-focusable (no `tabindex`, no tab stop) around a real
  interactive trigger in the slot (Button/link/icon button with its own
  accessible name); the inline script finds the first focusable
  descendant and merges the bubble id into its `aria-describedby`
  (preserving existing ids). No static-text `tabindex` fallback and no
  nested tab stop.
- **Bubble behavior.** Plain-text-only `role="tooltip"` bubble, never
  focusable/interactive; wraps at max-width 18rem
  (`min(18rem, calc(100vw - 2rem))`, `white-space: normal`,
  `overflow-wrap: anywhere`) with a 0.375rem hover bridge so the
  pointer can move onto it; persistent with no timers; hover/
  focus-within reveal on slow/ease-out, instant under reduced motion.
  Escape dismisses without moving focus (dismissed state, no blur
  call; clears on focus/blur/focusout/pointer leave). Paper on ink
  contrast 14.24:1/15.72:1 unchanged.
- **Lab + smoke + docs.** Lab demos now use Button triggers ("Hover or
  focus me" + a long-text wrapping "Copy share link" demo; obsolete
  `.ds-lab__tiptext` removed) with an updated index contract;
  `smoke.mjs` extended 100 → 103 checks (tooltip trigger contract,
  bubble wraps/hoverable/dismissed/reduced-motion, lab real trigger +
  index); DESIGN.md component row/Do's/Don'ts/Tooling/Lab + a recorded
  verification section and `docs/accessibility.md` Tooltip bullet
  rewritten.
- **Gates:** `smoke.mjs` 103/103, `contrast.mjs` 48/48 (unchanged),
  `astro build` exit 0 with 2 pages and the Button-trigger tooltip
  demos + inline merge script in output, `impeccable doctor` clean
  (all via `.bin` equivalents); shipped in v1.3.0.

Quiet scope (included in v1.3.0):

- **Quiet covers Menu + Pagination.** `theme.css` quiet block gains a
  Menu trigger override (hairline/no shadow, active-press reset)
  and a Pagination current-page override (calm accent-soft /
  accent-strong hairline pill, still bold + `aria-current` — tint +
  weight, not color-only), joining Button/Card/Badge/Tabs/Accordion.
  Overlay panel, other Pagination pills, fields, tables, and nav
  stay hairline in both voices (no visual change there).
- **Scope contract documented.** Quiet is a component-voice override
  (border width/shadow/radius only, plus active Pagination tint/
  text), not a theme/mode/tokens change; it inherits to descendants,
  nested quiet wrappers are harmless no-ops, there is no nested
  un-quiet reset, and there is one voice per region (place a punch
  child outside the wrapper). Fixed punch exceptions: Toast
  (page-level singleton) and the skip link (focus pill). New
  punch-framed components must join the quiet block + lab + smoke or
  be documented as fixed exceptions. Updated in the theme comment,
  Menu/Pagination header comments, homepage voice copy, lab quiet
  section + component index, DESIGN.md, principles, and
  accessibility docs.
- **Lab + smoke.** The lab quiet-voice section now demos a quiet
  Menu trigger ("Quiet actions") and quiet Pagination (current 5
  of 20); `smoke.mjs` extends 96 → 99 checks (quiet covers menu +
  pagination, quiet scope excludes fixed exceptions, quiet lab
  covers menu + pagination).
- **Gates:** `smoke.mjs` 99/99, `contrast.mjs` 40/40 (unchanged;
  accent-strong on accent-soft already in the 40), `astro build`
  exit 0 with 2 pages and the quiet Menu/Pagination demos + CSS in
  output, `impeccable doctor` clean (all via `.bin` equivalents).

Layout foundations (included in v1.3.0):

- **Layout tokens.** New `layout.*` group in `tokens/tokens.json`:
  content-driven breakpoints (`sm` 40rem / `md` 56rem / `lg` 72rem),
  container widths (page 72rem / narrow 44rem / form 28rem), fluid
  gutter `clamp(1rem, 3vw, 2rem)`, and section rhythm (`clamp(2.5rem,
  6vw, 4rem)` / compact `clamp(1.5rem, 3vw, 2.5rem)`) as generated
  `--layout-*` vars. Measure tokens stay under typography.
- **Theme primitives + migration.** `theme.css` maps breakpoints to
  Tailwind v4 responsive utilities (verified syntax `ds:md:col-span-8`;
  literal rem values in `@theme` because custom properties cannot be
  used in media queries) and adds `.ds-container` / `.ds-section` /
  `.ds-grid` / `.ds-stack` primitives. Header, Footer, PageHeader,
  AuthForm, Modal, homepage, and lab now consume layout tokens instead
  of hardcoded widths.
- **Lab + smoke + docs.** New `data-lab="layout"` lab section (token
  chips, container/grid/section/stack demos) and index entry;
  `smoke.mjs` extended 90 → 96 checks (layout tokens, theme mappings +
  primitives, responsive + grid-cols-12 utilities, migration, lab);
  DESIGN.md Layout section rewritten, principles/accessibility/
  changelog updated.
- **Gates:** tokens rebuild clean (all 9 layout vars verified),
  `smoke.mjs` 96/96, `contrast.mjs` 40/40, `astro build` exit 0 with
  2 pages and `data-lab="layout"` in output, `impeccable doctor`
  clean (all via `.bin` equivalents).

Typography foundation (included in v1.3.0):

- **Role-based type tokens.** New `type.*` group in `tokens/tokens.json`:
  8 roles (display, h1, h2, h3, body, body-sm, caption, eyebrow) bundling
  weight, size, leading, and tracking as generated `--type-<role>-*`
  vars. Display/h1/h2 sizes are fluid `clamp()` values; h3 and the body
  roles are fixed rem (body stays 16px). New `measure.*` group:
  `--measure-prose: 65ch`, `--measure-lede: 55ch`.
- **Theme access.** `theme.css` maps the roles to `ds:text-<role>`
  utilities and the measures to `ds:max-w-prose` / `ds:max-w-lede`;
  base `h1`–`h3` / `.ds-display` styles take their role vars
  (`text-wrap: balance` on headings); semantic `.ds-type-*` role
  classes and `.ds-measure-*` classes are available in the components
  layer.
- **Component/page/lab migration.** Every `ui/` and `patterns/`
  component, the homepage, and the lab now consume role vars — no raw
  `font-size` / `line-height` / `letter-spacing` literals remain in
  components (the homepage keeps one documented inline-code `0.9em`
  exception). The lab type-scale section shows the 8 roles on
  non-heading elements plus measure demos, and the component index
  gains a Typography entry.
- **Smoke + docs.** `smoke.mjs` extended 80 → 86 checks (role tokens,
  role/container utilities, role classes + measures, raw-literal scan,
  lab type scale). DESIGN.md Typography section rewritten;
  principles, accessibility, and changelog updated.
- **Gates:** tokens rebuild clean (all type + measure vars verified),
  `smoke.mjs` 86/86, `contrast.mjs` 22/22, `astro build` exit 0 with
  2 pages and the lab type-scale section in output,
  `impeccable doctor` clean (all via `.bin` equivalents).

Color semantics (included in v1.3.0):

- **Semantic status tokens.** New `primitive.status` ramps + semantic
  light/dark mappings for `status-error-soft`, `status-error-strong`,
  `status-error`, `status-warning-soft`, `status-warning-strong`,
  `status-success-soft` (aliases support-2-soft), and `status-info-soft`
  (aliases support-1-soft). The trio remains closed for brand/surfaces/
  action; status hues are semantic-only (meaning, never decorative).
- **Button danger variants.** `danger` (outline/`status-error-strong`,
  soft on hover) is the destructive default; `danger-solid` (solid
  `status-error`, paper text) is reserved for the final confirmation
  step only. Both share the press rule and keep the accent-strong focus
  ring; quiet overrides carried in `theme.css`.
- **Component migration.** Input/Textarea/Select error border/text +
  error hover/focus now use `status-error-strong` (asterisk + focus ring
  stay `accent-strong`); AuthForm summary, ErrorState chip/title use
  `status-error-soft`/`status-error-strong`; Toast chips use
  `status-success-soft` / `status-info-soft` / `status-error-soft` with
  `status-error-strong` title/persist badge; Menu danger items use
  `status-error-strong` text on `status-error-soft` hover/focus. Theme
  exposes `ds:bg-status-*` / `ds:text-status-*` utilities.
- **Lab + docs.** New `data-lab="status-color"` section (paper card +
  tinted chip recipes), danger buttons in the Buttons lab, and updated
  index/docs (DESIGN.md Status colors, principles, accessibility,
  content-voice).
- **Gates:** token rebuild clean (status vars in light + dark, no
  self-alias), `contrast.mjs` 22 → 40 pairs all AA, `smoke.mjs`
  86 → 90 checks, `astro build` exit 0 with 2 pages built,
  `impeccable doctor` clean (all via `.bin` equivalents).

## v1.2.0 — 2026-12-17

Release stamp: VERSION/package.json 1.2.0; v1.2 batch in this section.

- **Motion token scale.** `primitive.motion` restructures from one
  duration/ease pair into a bounded scale: durations fast 100ms / base
  150ms / slow 250ms, ease-out `cubic-bezier(0.2, 0, 0, 1)` and ease-in
  `cubic-bezier(0.3, 0, 1, 1)` (exits only). Generated vars:
  `--motion-duration-fast/base/slow`, `--motion-ease-out/in`.
- **Legacy aliases.** `--motion-duration` → `var(--motion-duration-base)`
  and `--motion-ease` → `var(--motion-ease-out)` ship in `:root`,
  deprecated through v1.x.
- **Component migration.** Micro color/border/focus transitions use
  fast + ease-out; lift/press (Button, Card, `.ds-lift`) uses base +
  ease-out; Tooltip reveal uses slow + ease-out. Per-component
  reduced-motion guards unchanged; no bare ms durations remain in
  `src/components`.
- **Lab + theme.** New Motion lab section (`data-lab="motion"`, static
  swatches + hover/click-to-replay samples, no auto-looping) and a
  `theme.css` reduced-motion safety net zeroing the duration tokens.
- **Docs/smoke.** DESIGN.md motion section, accessibility update, and
  `smoke.mjs` extended 14 → 25 checks (scale tokens, aliases, mappings,
  safety net, bare-ms scan).
- **Gates:** tokens rebuild clean (all 5 vars + 2 aliases verified),
  `smoke.mjs` 25/25, `contrast.mjs` 22/22, `astro build` exit 0 with
  `data-lab="motion"` in output, `impeccable doctor` clean. Version
  strings were staged for the v1.2.0 release.

- **Skip-link + focus-order pattern.** `Base.astro` renders
  `ds-skip-link` (href `#main-content`) as the first element in
  `<body>`; pages provide `<main id="main-content" tabindex="-1">`.
  `theme.css` adds `html { scroll-padding-top: 5rem; }` (WCAG 2.4.11 /
  C43 sticky-header clearance), `#main-content:focus { outline: none; }`,
  and the punch-pill skip-link rule (transform-hidden, never
  `display: none`) placed before the quiet block. Lab gains a
  `data-lab="focus-order"` section (static focused-pill sample + rules);
  accessibility docs rewritten for focus order.
- **Density position note.** No compact mode, no density tokens, no
  component size variants — Tailwind default 4px spacing stays. Dense
  regions use the recipe: `data-voice="quiet"` for dense
  Card/Button/Badge clusters, tabular numerals (`ds:tabular-nums`)
  right-aligned with consistent decimals, targets ≥24×24 AA / 44×44
  touch aim. Lab gains a `data-lab="density"` section (quiet dense
  panel + numeric table); DESIGN.md gains a Density section with
  research rationale; accessibility gains a Target size section.
- **Docs/smoke (this wave).** DESIGN.md Layout/Density/Do's–Don'ts/Lab/
  Tooling + new verification section; `smoke.mjs` extended 25 → 34
  checks (tabular-nums utility, skip-link-first, main target, theme
  skip-link rules, both lab sections).
- **Gates:** `smoke.mjs` 34/34, `contrast.mjs` 22/22, `astro build`
  exit 0 with `data-lab="focus-order"` + `data-lab="density"` in
  output, `impeccable doctor` clean (all via `.bin` equivalents).
  Version strings were staged for the v1.2.0 release; no token rebuild
  (tokens untouched).

- **Tabs component.** New `ui/Tabs.astro`: APG tablist/tab/tabpanel
  semantics with automatic activation, roving tabindex, arrow/Home/End
  keys with wrap, and static named-slot panels. Punch default (active
  pill + punch panel); the quiet wrapper restores a hairline active tab
  and the quiet card. The tab row never wraps — it scrolls horizontally
  on narrow screens with the active tab auto-scrolled into view. Lab
  gains `data-lab="tabs"` (punch, quiet, and narrow-frame demos);
  DESIGN.md/accessibility docs updated; `smoke.mjs` extended 34 → 40
  checks (tabs roles, keyboard, slot render, quiet overrides, lab,
  no hard hex).
- **Gates:** `smoke.mjs` 40/40, `contrast.mjs` 22/22, `astro build`
  exit 0 with `data-lab="tabs"` + tablist/tab/tabpanel roles in output,
  `impeccable doctor` clean (all via `.bin` equivalents). Version
  strings were staged for the v1.2.0 release; no token rebuild (tokens
  untouched).

- **Accordion component.** New `ui/Accordion.astro`: APG heading + real
  button disclosure (`aria-expanded`/`aria-controls`, labelled region
  panels) with independent panels — multiple open, all collapsed
  initially, never disabled, no arrow-key overrides. Punch slabs by
  default; the quiet wrapper restores hairline slabs. Panel height
  animates via `grid-template-rows` on slow/ease-out with the caret on
  fast/ease-out — height animation was the user-chosen option, with the
  mandatory instant fallback under `prefers-reduced-motion` (CSS guard
  plus a `matchMedia` branch in the script). Lab gains
  `data-lab="accordion"` (punch + quiet demos); DESIGN.md/accessibility
  docs updated; `smoke.mjs` extended 40 → 47 checks (APG roles/attrs,
  animated height, reduced-motion fallback, independent/no-arrow,
  quiet overrides, lab, no hard hex).
- **Gates:** `smoke.mjs` 47/47, `contrast.mjs` 22/22, `astro build`
  exit 0 with `data-lab="accordion"` + region/`aria-expanded` in output,
  `impeccable doctor` clean (all via `.bin` equivalents). Version
  strings were staged for the v1.2.0 release; no token rebuild (tokens
  untouched).

- **Breadcrumbs component.** New `patterns/Breadcrumbs.astro`: secondary
  nav for deep hierarchies — a hierarchy path ending in the unlinked
  current page (`aria-current="page"`) as a quiet chevron trail
  (decorative `arrow-right` separators, single line that never wraps).
  Deep trails and narrow widths collapse middle ancestors into an
  accessible ellipsis disclosure (`aria-expanded`/`aria-controls`;
  Escape closes and returns focus, outside click closes) measured via
  ResizeObserver, the `maxVisible` prop (default 4), and
  `document.fonts.ready`; root + parent + current always stay visible
  and there are no arrow-key handlers. Lab gains `data-lab="breadcrumbs"`
  (a default trail plus a deep trail in a narrow frame); DESIGN.md/
  accessibility docs updated; `smoke.mjs` extended 47 → 53 checks
  (APG markup, overflow disclosure, no arrow-key handlers, props, lab,
  no hard hex).
- **Gates:** `smoke.mjs` 53/53, `contrast.mjs` 22/22, `astro build`
  exit 0 with `data-lab="breadcrumbs"` + `aria-current="page"` in
  output, `impeccable doctor` clean (all via `.bin` equivalents).
  Version strings were staged for the v1.2.0 release; no token rebuild
  (tokens untouched).

- **Pagination component.** New `ui/Pagination.astro`: data-table
  companion with server-rendered real `<a href>` links via `hrefForPage`
  (no JS); `nav` landmark (`aria-label="Pagination"`) + ordered list;
  current page is a non-link span with `aria-current="page"` and a
  punch accent pill (accent fill, 2px ink border, hard shadow, bold);
  anchored 7-slot truncation with a decorative non-interactive
  ellipsis (first/last always visible, current ±1, never hiding a
  single stray page); unavailable Previous hidden on page 1 and Next
  hidden on the last page; quiet 40px pills. `arrow-left` added to the
  Icon bounded set (Phosphor `ArrowLeft`). Lab gains
  `data-lab="pagination"` (first-page, middle-of-20 double-ellipsis,
  and last-page demos); DESIGN.md/accessibility docs updated;
  `smoke.mjs` extended 53 → 59 checks (APG markup, truncation rules,
  edge hiding + no script, arrow-left wiring, lab section, no hard hex).
- **Gates:** `smoke.mjs` 59/59, `contrast.mjs` 22/22, `astro build`
  exit 0 with `data-lab="pagination"` + `aria-current="page"` in
  output, `impeccable doctor` clean (all via `.bin` equivalents).
  Version strings were staged for the v1.2.0 release; no token rebuild
  (tokens untouched).

- **Toast / status component.** New `ui/Toast.astro`: a singleton
  region rendered once per page stacking paper punch toasts (2px ink
  border, 3px hard shadow) with tinted status chips — success mint
  (`support-2-soft`) + check, info periwinkle (`support-1-soft`) +
  info, error coral (`accent-soft` chip, `accent-strong` title +
  warning icon, coral reserved for errors only). Persistent sr-only
  announcers (polite `role=status` for success/info, assertive
  `role=alert` for errors only) announce while focus never moves into
  the toast; routine success/info auto-dismiss after 5s, pausable on
  hover/focus, while errors persist until dismissed ("Stays until
  dismissed" badge) and the close button is always present. API is
  the `ds:toast` CustomEvent (`{ status, title, message, duration? }`,
  0 persists). Motion: entry slow/ease-out, exit slow/ease-in
  (ease-in's first consumer), instant under `prefers-reduced-motion`.
  Lab gains `data-lab="toast"` (three trigger buttons against the
  rendered singleton); DESIGN.md/accessibility docs updated;
  `smoke.mjs` extended 59 → 66 checks (persistent live regions,
  statuses/icons/close, timing/pause/API, motion tokens/reduced
  motion, global style, lab section, no hard hex).
- **Gates:** `smoke.mjs` 66/66, `contrast.mjs` 22/22, `astro build`
  exit 0 with `data-lab="toast"` + `data-ds-toasts` + status/alert
  announcers + templates in output and global `.ds-toast` CSS for the
  dynamic markup, `impeccable doctor` clean (all via `.bin`
  equivalents). Version strings were staged for the v1.2.0 release; no token
  rebuild (tokens untouched).

- **Menu / dropdown component.** New `ui/Menu.astro`: APG Menu Button
  action menu (table-row overflow, toolbar-more, account/action lists —
  never site-navigation link lists, which use disclosure/nav) with a
  punch pill trigger (caret rotates when open) or an icon-only square
  trigger, and a quiet hairline overlay panel (hairline border,
  `radius-card`, soft shadow). Semantics: `aria-haspopup="menu"` /
  `aria-expanded` / `aria-controls` trigger, `role=menu` labelled by
  the trigger, `role=menuitem` buttons at `tabindex=-1`,
  `role=separator` dividers, `aria-disabled` disabled items (focusable
  but not activatable, muted), danger items in `accent-strong`, and
  roving real DOM focus (no `aria-activedescendant`). Keys: click/
  Enter/Space/ArrowDown open-focus-first, ArrowUp open-focus-last,
  arrows wrap, Home/End, letter typeahead, Enter/Space activates an
  enabled item (closes, returns focus to the trigger, dispatches
  `ds:menu-select` with `{ id, label }`), Escape closes + returns
  focus, Tab closes and moves on, outside click closes; opening one
  menu closes others; flat lists only (no submenus in v1.2). The
  `dots-three` icon (Phosphor `DotsThree`) joins the bounded Icon set
  for the icon-only trigger. Motion: open slow/ease-out, close
  slow/ease-in, instant under `prefers-reduced-motion`. Lab gains
  `data-lab="menu"` (text Actions trigger + icon-only overflow demo +
  selection status); DESIGN.md/accessibility docs updated; `smoke.mjs`
  extended 66 → 73 checks (APG markup, keyboard/event contract, motion/
  reduced motion, props/trigger API, dots-three wiring, lab section,
  no hard hex).
- **Gates:** `smoke.mjs` 73/73, `contrast.mjs` 22/22, `astro build`
  exit 0 with `data-lab="menu"` + menu/menuitem/separator roles +
  `aria-disabled` in output, `impeccable doctor` clean (all via `.bin`
  equivalents). Version strings were staged for the v1.2.0 release; no token
  rebuild (tokens untouched).

- **Homepage route.** New `src/pages/index.astro` (route `/`): split
  specimen hero (`#top` — h1, lede, CTAs to `/design`/`#start`, facts
  line, hairline-grid specimen panel with Bricolage type card, five
  palette swatches, and punch controls), editorial Identity strip
  (`#identity` — palette/type/voice rows, token-name chips, punch vs
  quiet voice samples), full-bleed ink quick-start band (`#start` —
  `var(--ink)`/`var(--paper)` inverse pair, labelled keyboard-focusable
  command `<pre>`, copy-in set, facts list), Browse index (`#index` —
  numbered real-link rows to `/design#lab-color`/`lab-index`/`lab-focus`),
  and Why essay (`#why`). Existing components/tokens only (Base,
  Header, Footer, Button, Badge, Icon) — no new JS, tokens, colors,
  external assets, or auto-playing motion. DESIGN.md/accessibility docs
  updated; `smoke.mjs` extended 73 → 79 checks (homepage route/layout,
  hero/specimen, proof sections, voices/ink band, motion/reduced
  motion, no hard hex/gradients/assets).
- **Gates:** `smoke.mjs` 79/79, `contrast.mjs` 22/22, `astro build`
  exit 0 with 2 pages built (`/` + `/design`) and the homepage strings
  verified in output, `impeccable doctor` clean (all via `.bin`
  equivalents). Version strings were staged for the v1.2.0 release; no token
  rebuild (tokens untouched).

## v1.1.0 — 2026-09-10 — Trio + punch lock-in (Wave 5)

The Wave 4 verdict, locked into the base. Decision-support artifacts are
deleted; the single-knob discipline returns.

- **Color: portfolio trio becomes base tokens.** Coral `#ff708f` is the
  primary accent (8-step coral ramp, the amp/tone knob), periwinkle
  `#7894ed` is support-1, mint `#66dfbf` is support-2 (both fixed),
  on cream paper `#fbf8f5` + plum ink `#30203a`. Purple/yellow never
  entered the token set. The Wave 4 `happy-*` vibrant/pastel aliases
  collapse into the 3 fills (accent, support-1, support-2 + softs);
  every fill ships light + dark and passes AA with its ink.
- **Voice reversed: punch is the default, quiet is opt-in.** Button,
  Card, and Badge ship 2px ink borders with a small hard offset shadow
  (3px buttons/cards, 2px badges, 12px punch card radius) exactly where
  the Wave 4 punch strip had them. Wrap any section in
  `data-voice="quiet"` to restore hairlines + soft shadow for the
  Button, Card, and Badge inside it. Fields, overlays, tables, and nav
  keep hairline precision in both voices.
- **Hover-contrast fix, no exceptions.** Light `accent-strong` deepens to
  `#7a0e35` and primary-button hover pairs the strong fill with `paper`
  text, so resting (5.72:1 / 6.31:1) and hover (10.22:1 / 9.92:1) both
  pass AA in light and dark. Text, borders, and focus rings use
  `accent-strong` throughout; the coral fill is fills-only.
- **Dark mode** carries the derived trio values forward (deep plum paper,
  pale-pink strong, plum-rose soft).
- **Deleted:** `src/components/demo/ColorVoice.astro` + its lab section,
  `src/pages/design-preview.astro`, `src/pages/design-preview-punch.astro`,
  `src/layouts/PreviewTrio.astro`, `src/styles/preview-trio.css`.
  The `/design` lab gains color-trio swatches + a quiet-voice demo section.
- **Gates:** `contrast.mjs` 22/22 (resting + hover, light + dark),
  `smoke.mjs` 14/14 (support utilities, punch defaults sampled, quiet
  block clean), `astro build` 0, `impeccable doctor` clean.

## Wave 4 prototype (decision-support, not lock-in — superseded by v1.1.0)

- **Color question, shown not asked:** three supporting happy hues
  (pink, blue, green) added to `tokens/tokens.json` alongside the
  cream paper and warm accent, which stay as one option. Two demo
  themes render side by side in the `/design` lab: VIBRANT (saturated
  fills, white/espresso accent-ink text) and PASTEL (soft fills, dark
  happy-ink text in both modes). Every new fill ships a light+dark
  pair and every pair passes AA at 4.5:1 or better.
- **Voice dial, middle ground:** a punch strip in the lab shows core
  `Button`, `Card`, and `Badge` at a middle setting (2px ink borders,
  3px hard offset shadow, 12px card radius) between quiet core
  (hairline, soft shadow) and quarantined breakout (3px+ borders,
  6px/4px shadows). Core defaults are untouched; all punch styling is
  scoped overrides in `src/components/demo/ColorVoice.astro`.
- **Trio preview, quiet + punch (decision-support, not lock-in):** two
  preview-only pages reuse every lab section in the proposed portfolio
  trio (paper `#fbf8f5`, ink `#30203a`, coral `#ff708f` primary,
  periwinkle `#7894ed` support-1, mint `#66dfbf` support-2; purple/yellow
  excluded). `/design-preview` re-skins the full lab in the trio with the
  quiet core voice (hairlines, soft shadow); `/design-preview-punch` is
  identical content with the punch wrapper page-wide (2px ink borders,
  small hard offset shadow). Trio values live only in the scoped preview
  theme (`src/styles/preview-trio.css` under `[data-theme="trio"]` via
  `src/layouts/PreviewTrio.astro`); base tokens, theme, components, and
  the `/design` lab are untouched. Vibrant-vs-pastel resolution: trio
  fills render at full saturation (Wave 4 chip slots remap to the exact
  trio hexes); CTA/body fill pairs pass AA in light and the dark band.
- **How the winner locks in (Wave 5):** the user picks one color theme
  and one voice in the lab. The winner becomes the base (tokens and
  component defaults rewritten to it), the loser is deleted from
  tokens, theme, lab, and changelog. No second hue and no second
  voice ship together; the single-knob discipline returns after the
  pick.

## v1.0.0 — 2026-09-09

Comprehensive v1 close (Waves 1–3).

- **Wave 1 foundation:** DTCG tokens (`tokens/tokens.json`), generated
  `dist/tokens.css`, Tailwind v4 CSS-first theme entry
  (`src/styles/theme.css`), Bricolage Grotesque + Inter, single
  vermilion accent ramp with the amp/tone knob.
- **Wave 2 components:** 11 primitives (`Button`, `Card`, `Badge`,
  `Icon`, `Input`, `Textarea`, `Select`, `Nav`, `Table`, `Modal`,
  `Tooltip`), 6 patterns (`PageHeader`, `Header`, `Footer`,
  `AuthForm`, `EmptyState`, `ErrorState`), quarantined `Breakout`
  demo behind `PUBLIC_DS_BREAKOUT`. Phosphor icons (MIT) only.
- **Wave 3 close:** `src/pages/design.astro` lab (all components,
  variants, states, type/spacing scales, dark band, gated breakout,
  component index), `docs/` (principles, accessibility,
  content-voice, changelog), copy-in stamp (`VERSION`, AGENTS.md
  usage), full gate suite green.
